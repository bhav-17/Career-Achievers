
import nodemailer from "nodemailer";

type EmailOptions = {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
};

export async function sendCareerEmail({
  to,
  subject,
  text,
  html,
  replyTo,
}: EmailOptions) {
  const user = process.env.GMAIL_USER;
  const password = process.env.GMAIL_APP_PASSWORD;

  if (!user || !password) {
    throw new Error("Gmail SMTP credentials are not configured.");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user,
      pass: password.replace(/\s/g, ""),
    },
  });

  return transporter.sendMail({
  from: user,
  to,
  replyTo,
  subject,
  text,
  html,
});
}
