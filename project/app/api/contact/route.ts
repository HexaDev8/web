import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const fullName =
      typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const service =
      typeof body.service === "string" && body.service.trim()
        ? body.service.trim()
        : "General Inquiry";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!phone || !/^\+?[\d\s()-]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please provide a valid phone number." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          error:
            "Please share a brief overview of your project (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;
    const recipientEmail = process.env.RECIPIENT_EMAIL;

    if (!gmailUser || !gmailPass || !recipientEmail) {
      console.error("Missing email environment variables.");
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const refId = `HD-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const safeName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeService = escapeHtml(service);
    const safeMessage = escapeHtml(message);

    const htmlContent = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #d6f4e4; border-radius: 14px; background-color: #ffffff;">
        <div style="border-bottom: 2px solid #00A859; padding-bottom: 16px; margin-bottom: 20px;">
          <p style="margin: 0 0 4px 0; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #007D41;">HexaDev Solutions • ${escapeHtml(refId)}</p>
          <h2 style="color: #132227; margin: 0 0 6px 0; font-size: 22px;">New Project Inquiry</h2>
          <p style="color: #46595F; margin: 0; font-size: 14px;">Submitted from the HexaDev website contact form</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tbody>
            <tr style="border-bottom: 1px solid #eef2f1;">
              <td style="padding: 10px 0; color: #546A70; font-size: 14px; width: 35%; font-weight: 600;">Name</td>
              <td style="padding: 10px 0; color: #132227; font-size: 15px; font-weight: 700;">${safeName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #eef2f1;">
              <td style="padding: 10px 0; color: #546A70; font-size: 14px; font-weight: 600;">Email</td>
              <td style="padding: 10px 0; font-size: 15px;">
                <a href="mailto:${safeEmail}" style="color: #008C4A; text-decoration: none;">${safeEmail}</a>
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #eef2f1;">
              <td style="padding: 10px 0; color: #546A70; font-size: 14px; font-weight: 600;">Phone</td>
              <td style="padding: 10px 0; font-size: 15px; color: #132227;">
                <a href="tel:${safePhone}" style="color: #008C4A; text-decoration: none;">${safePhone}</a>
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #eef2f1;">
              <td style="padding: 10px 0; color: #546A70; font-size: 14px; font-weight: 600;">Solution Needed</td>
              <td style="padding: 10px 0; color: #132227; font-size: 15px;">${safeService}</td>
            </tr>
          </tbody>
        </table>

        <div style="background-color: #F4FBF7; border: 1px solid #d6f4e4; border-radius: 10px; padding: 14px 16px;">
          <h4 style="margin: 0 0 6px 0; color: #007D41; font-size: 12px; letter-spacing: 0.05em; text-transform: uppercase;">Project Brief</h4>
          <p style="margin: 0; color: #132227; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</p>
        </div>
      </div>
    `;

    const textContent = `
New Project Inquiry (${refId})

Name: ${fullName}
Email: ${email}
Phone: ${phone}
Solution Needed: ${service}

Project Brief:
${message}
    `.trim();

    await transporter.sendMail({
      from: `"HexaDev Website" <${gmailUser}>`,
      to: recipientEmail,
      replyTo: email,
      subject: `[HexaDev Inquiry ${refId}] ${service} — ${fullName}`,
      text: textContent,
      html: htmlContent,
    });

    return NextResponse.json({
      success: true,
      refId,
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Error sending email via Nodemailer:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}
