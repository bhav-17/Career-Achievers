
import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { sendCareerEmail } from "../../../lib/mailer";

export const runtime = "nodejs";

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
  try {
    const {
      ENQUIRY_EMAIL,
      SUPABASE_URL,
      SUPABASE_SERVICE_ROLE_KEY,
    } = process.env;

    if (!ENQUIRY_EMAIL || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        { error: "Decision service is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const token = typeof body.token === "string" ? body.token : "";
    const action = body.action;

    if (!/^[a-f0-9]{64}$/.test(token)) {
      return NextResponse.json(
        { error: "Invalid decision link." },
        { status: 400 }
      );
    }

    if (action !== "approve" && action !== "reject") {
      return NextResponse.json(
        { error: "Invalid decision." },
        { status: 400 }
      );
    }

    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    const baseUrl = SUPABASE_URL.replace(/\/$/, "");
    const expectedStatus =
      action === "approve" ? "approved" : "rejected";

    const headers = {
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    };

    const now = new Date().toISOString();

    // First attempt: process a new, pending application.
    const updateResponse = await fetch(
      `${baseUrl}/rest/v1/career_applications?decision_token_hash=eq.${tokenHash}&status=eq.pending&expires_at=gt.${encodeURIComponent(now)}`,
      {
        method: "PATCH",
        headers,
        body: JSON.stringify({
          status: expectedStatus,
          decided_at: now,
        }),
        cache: "no-store",
      }
    );

    if (!updateResponse.ok) {
      console.error(
        "Supabase decision error:",
        await updateResponse.text()
      );

      return NextResponse.json(
        { error: "Unable to process the decision. Please try again." },
        { status: 500 }
      );
    }

    const updatedApplications = await updateResponse.json();

    let applicant: {
      name: string;
      email: string;
      role: string;
      status: string;
      notification_sent: boolean;
    };

    if (
      Array.isArray(updatedApplications) &&
      updatedApplications.length === 1
    ) {
      applicant = updatedApplications[0];
    } else {
      // The application may already have been decided.
      // Allow retrying its email if the previous notification failed.
      const existingResponse = await fetch(
        `${baseUrl}/rest/v1/career_applications?decision_token_hash=eq.${tokenHash}&select=name,email,role,status,notification_sent`,
        {
          method: "GET",
          headers: {
            apikey: SUPABASE_SERVICE_ROLE_KEY,
            Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
          },
          cache: "no-store",
        }
      );

      if (!existingResponse.ok) {
        console.error(
          "Supabase application lookup error:",
          await existingResponse.text()
        );

        return NextResponse.json(
          { error: "Unable to verify this application." },
          { status: 500 }
        );
      }

      const existingApplications = await existingResponse.json();

      if (
        !Array.isArray(existingApplications) ||
        existingApplications.length !== 1
      ) {
        return NextResponse.json(
          { error: "This application link is invalid." },
          { status: 404 }
        );
      }

      applicant = existingApplications[0];

      if (applicant.status !== expectedStatus) {
        return NextResponse.json(
          {
            error:
              "This application has already been processed with a different decision.",
          },
          { status: 409 }
        );
      }

      if (applicant.notification_sent) {
        return NextResponse.json({
          success: true,
          notificationSent: true,
          message: "This decision has already been processed and the applicant notified.",
        });
      }

      // Existing decision, but notification_sent is false.
      // Continue below to retry the notification.
    }

    const approved = action === "approve";

    const subject = approved
      ? "Your application has been shortlisted - Career Achievers"
      : "Update on your application - Career Achievers";

    const message = approved
      ? `Congratulations! Your application for the ${applicant.role} position at Career Achievers has been shortlisted. Our team will contact you regarding the next steps.`
      : `Thank you for your interest in Career Achievers. After reviewing your application for the ${applicant.role} position, we regret to inform you that we will not be proceeding with your application at this time. We wish you the best in your future endeavours.`;

    try {
      await sendCareerEmail({
        to: applicant.email,
        replyTo: ENQUIRY_EMAIL,
        subject,

        text: `Dear ${applicant.name},

${message}

Regards,
Career Achievers`,

        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:24px;color:#1e293b;">
            <h2 style="color:${approved ? "#15803d" : "#334155"};">
              ${approved ? "Application Shortlisted" : "Application Update"}
            </h2>

            <p>Dear ${escapeHtml(applicant.name)},</p>

            <p>${escapeHtml(message)}</p>

            <p style="margin-top:28px;">
              Regards,<br/>
              <strong>Career Achievers</strong>
            </p>
          </div>
        `,
      });
    } catch (emailError) {
      console.error("Decision email delivery error:", emailError);

      return NextResponse.json(
        {
          success: true,
          notificationSent: false,
          message:
            "The decision was recorded, but the applicant email could not be sent. You can retry this notification using the same decision link.",
        },
        { status: 200 }
      );
    }

    // Mark the notification as sent only after Gmail accepts the email.
    const notificationUpdate = await fetch(
      `${baseUrl}/rest/v1/career_applications?decision_token_hash=eq.${tokenHash}&status=eq.${expectedStatus}`,
      {
        method: "PATCH",
        headers: {
          ...headers,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          notification_sent: true,
        }),
        cache: "no-store",
      }
    );

    if (!notificationUpdate.ok) {
      console.error(
        "Notification tracking error:",
        await notificationUpdate.text()
      );
    }

    return NextResponse.json({
      success: true,
      notificationSent: true,
      message: approved
        ? "Application approved and applicant notified."
        : "Application rejected and applicant notified.",
    });
  } catch (error) {
    console.error("Decision API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
