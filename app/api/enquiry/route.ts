
import { Resend } from "resend";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const courses = [
  "JEE Preparation",
  "NEET Preparation",
  "Foundation Course",
  "Other",
];

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    if (!process.env.RESEND_API_KEY || !process.env.ENQUIRY_EMAIL) {
      console.error("Missing email configuration.");
      return NextResponse.json(
        { error: "Email service is not configured yet." },
        { status: 500 },
      );
    }

    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const course = typeof body.course === "string" ? body.course.trim() : "";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (!name || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid full name." },
        { status: 400 },
      );
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 },
      );
    }

    if (
      email.length > 254 ||
      (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    ) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (!courses.includes(course)) {
      return NextResponse.json(
        { error: "Please select a valid course." },
        { status: 400 },
      );
    }

    if (message.length > 3000) {
      return NextResponse.json(
        { error: "Message is too long." },
        { status: 400 },
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const safeEmail = escapeHtml(email || "Not provided");
    const safeCourse = escapeHtml(course);
    const safeMessage = escapeHtml(message || "No message provided.");

    const { error } = await resend.emails.send({
      from: "Career Achievers <onboarding@resend.dev>",
      to: process.env.ENQUIRY_EMAIL,
      subject: `New Student Enquiry - ${name}`,
      replyTo: email || undefined,

      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px; color: #1e293b;">
          <h2 style="color: #15803d;">New Student Enquiry</h2>

          <p>You have received a new enquiry through the Career Achievers website.</p>

          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;"><strong>Full Name</strong></td>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;"><strong>Mobile Number</strong></td>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;"><strong>Email Address</strong></td>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;"><strong>Course</strong></td>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0;">${safeCourse}</td>
            </tr>
          </table>

          <h3 style="margin-top: 24px;">Message</h3>
          <p style="background: #f8fafc; padding: 16px; border-radius: 8px; white-space: pre-wrap;">${safeMessage}</p>

          <p style="margin-top: 30px; color: #64748b; font-size: 12px;">
            This enquiry was submitted through the Career Achievers website.
          </p>
        </div>
      `,

      text: `
New Student Enquiry - Career Achievers

Full Name: ${name}
Mobile Number: ${phone}
Email Address: ${email || "Not provided"}
Course: ${course}

Message:
${message || "No message provided."}
      `,
    });

    if (error) {
      console.error("Resend email error:", error);

      return NextResponse.json(
        { error: "Unable to send your enquiry right now. Please try again later." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully.",
    });
  } catch (error) {
    console.error("Enquiry API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
