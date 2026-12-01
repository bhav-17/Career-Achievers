
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createHash, randomBytes } from "node:crypto";
import { sendCareerEmail } from "../../../lib/mailer";

export const runtime = "nodejs";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const allowedRoles = [
  "Subject Teacher",
  "Academic Coordinator",
  "Administrative Staff",
  "Other",
];

const EXPIRY_DAYS = 7;
const MAX_RESUME_SIZE = 5 * 1024 * 1024;
const RESUME_BUCKET = "career-resumes";
const SIGNED_URL_EXPIRY = 7 * 24 * 60 * 60;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

export async function POST(request: Request) {
  let uploadedResumePath: string | null = null;
  let applicationId: string | null = null;

  try {
    const formData = await request.formData();

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const role = String(formData.get("role") || "").trim();
    const note = String(formData.get("note") || "").trim();
    const resume = formData.get("resume");

    if (!name || !email || !role) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (name.length > 100 || email.length > 254) {
      return NextResponse.json(
        { error: "Some fields exceed the allowed length." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!allowedRoles.includes(role)) {
      return NextResponse.json(
        { error: "Please select a valid role." },
        { status: 400 }
      );
    }

    if (note.length > 2000) {
      return NextResponse.json(
        { error: "Your introduction exceeds the allowed length." },
        { status: 400 }
      );
    }

    // Resume is mandatory.
    if (!(resume instanceof File) || resume.size === 0) {
      return NextResponse.json(
        { error: "Please upload your resume in PDF format." },
        { status: 400 }
      );
    }

    if (resume.size > MAX_RESUME_SIZE) {
      return NextResponse.json(
        { error: "Your resume must not exceed 5 MB." },
        { status: 400 }
      );
    }

    if (
      !resume.name.toLowerCase().endsWith(".pdf") ||
      (resume.type && resume.type !== "application/pdf")
    ) {
      return NextResponse.json(
        { error: "Only PDF resumes are accepted." },
        { status: 400 }
      );
    }

    // Check the actual file signature instead of trusting its extension.
    const resumeBuffer = Buffer.from(await resume.arrayBuffer());
    const pdfSignature = resumeBuffer.subarray(0, 5).toString("ascii");

    if (pdfSignature !== "%PDF-") {
      return NextResponse.json(
        { error: "The uploaded file is not a valid PDF." },
        { status: 400 }
      );
    }

    if (!process.env.ENQUIRY_EMAIL) {
      console.error("ENQUIRY_EMAIL is not configured.");

      return NextResponse.json(
        { error: "Unable to submit your application right now." },
        { status: 500 }
      );
    }

    // Upload the resume to private Supabase Storage.
    uploadedResumePath = `applications/${randomBytes(16).toString("hex")}.pdf`;

    const { error: uploadError } = await supabase.storage
      .from(RESUME_BUCKET)
      .upload(uploadedResumePath, resumeBuffer, {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) {
      console.error("Resume upload error:", uploadError);
      uploadedResumePath = null;

      return NextResponse.json(
        { error: "Unable to upload your resume. Please try again." },
        { status: 500 }
      );
    }

    // Create a temporary private download link for the admin.
    const { data: signedUrlData, error: signedUrlError } =
      await supabase.storage
        .from(RESUME_BUCKET)
        .createSignedUrl(uploadedResumePath, SIGNED_URL_EXPIRY);

    if (signedUrlError || !signedUrlData?.signedUrl) {
      console.error("Resume signed URL error:", signedUrlError);

      await supabase.storage
        .from(RESUME_BUCKET)
        .remove([uploadedResumePath]);

      uploadedResumePath = null;

      return NextResponse.json(
        { error: "Unable to process your resume. Please try again." },
        { status: 500 }
      );
    }

    const resumeDownloadUrl = signedUrlData.signedUrl;

    const decisionToken = randomBytes(32).toString("hex");

    const decisionTokenHash = createHash("sha256")
      .update(decisionToken)
      .digest("hex");

    const expiresAt = new Date(
      Date.now() + EXPIRY_DAYS * 24 * 60 * 60 * 1000
    ).toISOString();

    // Save the application and private storage path.
    const { data: application, error: databaseError } = await supabase
      .from("career_applications")
      .insert({
        name,
        email,
        role,
        resume_link: uploadedResumePath,
        introduction: note || null,
        status: "pending",
        decision_token_hash: decisionTokenHash,
        expires_at: expiresAt,
      })
      .select("id")
      .single();

    if (databaseError || !application) {
      console.error("Career application database error:", databaseError);

      await supabase.storage
        .from(RESUME_BUCKET)
        .remove([uploadedResumePath]);

      uploadedResumePath = null;

      return NextResponse.json(
        { error: "Unable to submit your application right now." },
        { status: 500 }
      );
    }

    applicationId = application.id;

    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    ).replace(/\/$/, "");

    const approveUrl = `${siteUrl}/career-decision?token=${decisionToken}&intent=approve`;
    const rejectUrl = `${siteUrl}/career-decision?token=${decisionToken}&intent=reject`;

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeRole = escapeHtml(role);
    const safeNote = escapeHtml(note);
    const safeResumeUrl = escapeHtml(resumeDownloadUrl);

    // 1. Send the application notification to the admin.
    try {
      await sendCareerEmail({
        to: process.env.ENQUIRY_EMAIL,
        replyTo: email,
        subject: `New Career Application - ${name}`,

        text: `
New Career Application

Name: ${name}
Email: ${email}
Role: ${role}
Resume: ${resumeDownloadUrl}
Introduction: ${note || "Not provided"}

Approve: ${approveUrl}
Reject: ${rejectUrl}

The resume download link expires in ${EXPIRY_DAYS} days.
These decision links also expire in ${EXPIRY_DAYS} days.
Opening a decision link does not make a decision; confirmation is required.
        `,

        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#1e293b;">
            <h2>New Career Application</h2>

            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Role:</strong> ${safeRole}</p>

            <p>
              <strong>Resume:</strong>
              <a href="${safeResumeUrl}">Download Resume (PDF)</a>
            </p>

            ${
              note
                ? `<p><strong>Introduction:</strong><br />
                     ${safeNote.replace(/\n/g, "<br />")}
                   </p>`
                : ""
            }

            <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0;" />

            <h3>Review this application</h3>
            <p>Choose an action to open the confirmation page.</p>

            <a
              href="${approveUrl}"
              style="display:inline-block;background:#059669;color:white;text-decoration:none;padding:12px 22px;border-radius:6px;margin-right:10px;"
            >
              Approve
            </a>

            <a
              href="${rejectUrl}"
              style="display:inline-block;background:#dc2626;color:white;text-decoration:none;padding:12px 22px;border-radius:6px;"
            >
              Reject
            </a>

            <p style="font-size:13px;color:#64748b;margin-top:24px;">
              Resume download and decision links expire in ${EXPIRY_DAYS} days.
              Opening a decision link will not make a decision.
              You must confirm your choice on the next page.
            </p>
          </div>
        `,
      });
    } catch (emailError) {
      console.error("Admin application email error:", emailError);

      await supabase
        .from("career_applications")
        .delete()
        .eq("id", application.id);

      await supabase.storage
        .from(RESUME_BUCKET)
        .remove([uploadedResumePath]);

      uploadedResumePath = null;
      applicationId = null;

      return NextResponse.json(
        { error: "Your application could not be forwarded. Please try again." },
        { status: 500 }
      );
    }

    // 2. Send the applicant acknowledgement email.
    // Failure here does not undo the application.
    try {
      await sendCareerEmail({
        to: email,
        replyTo: process.env.ENQUIRY_EMAIL,
        subject: "We received your application | Career Achievers",

        text: `
Dear ${name},

Thank you for your interest in joining Career Achievers.

We have successfully received your application for the position of ${role}.

Our team will review the information you submitted. If your profile is shortlisted, we will contact you using the email address provided.

Thank you for considering Career Achievers.

Regards,
Career Achievers
        `,

        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:28px;color:#1e293b;background:#ffffff;">
            <div style="border-bottom:3px solid #eab308;padding-bottom:16px;">
              <h2 style="margin:0;color:#111827;">CAREER ACHIEVERS</h2>
              <p style="margin:6px 0 0;color:#64748b;font-size:13px;">
                Application Acknowledgement
              </p>
            </div>

            <div style="padding:24px 0;">
              <h2 style="color:#111827;">Thank you, ${safeName}!</h2>

              <p style="line-height:1.7;color:#475569;">
                We have successfully received your application.
                Thank you for your interest in becoming a part of Career Achievers.
              </p>

              <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:18px;margin:22px 0;">
                <p style="margin:0 0 8px;color:#64748b;font-size:13px;">
                  POSITION APPLIED FOR
                </p>
                <p style="margin:0;font-weight:bold;color:#111827;">
                  ${safeRole}
                </p>
              </div>

              <p style="line-height:1.7;color:#475569;">
                Our team will review the information you submitted.
                If your profile is shortlisted, we will contact you using
                the email address provided.
              </p>

              <p style="line-height:1.7;color:#475569;">
                Thank you for considering Career Achievers.
              </p>
            </div>

            <div style="border-top:1px solid #e2e8f0;padding-top:16px;">
              <p style="margin:0;color:#111827;font-weight:bold;">
                Regards,<br />
                Career Achievers
              </p>
            </div>
          </div>
        `,
      });
    } catch (applicantEmailError) {
      console.error(
        "Applicant confirmation email failed:",
        applicantEmailError
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Career application error:", error);

    // Best-effort cleanup if an unexpected error occurs.
    if (applicationId) {
      await supabase
        .from("career_applications")
        .delete()
        .eq("id", applicationId);
    }

    if (uploadedResumePath) {
      await supabase.storage
        .from(RESUME_BUCKET)
        .remove([uploadedResumePath]);
    }

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
