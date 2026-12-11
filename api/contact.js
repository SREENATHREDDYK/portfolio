// Vercel serverless function: POST /api/contact
// Needs EMAIL_USER and EMAIL_PASS (Gmail app password) set in the Vercel project settings.
import nodemailer from "nodemailer";
import { z } from "zod";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address").max(320),
  message: z.string().trim().min(1, "Message is required").max(5000),
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const input = contactSchema.parse(body);

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS?.replace(/\s+/g, "");
    if (!emailUser || !emailPass) {
      return res.status(500).json({ message: "Email service is not configured." });
    }

    const transporter = nodemailer.createTransport({ service: "gmail", auth: { user: emailUser, pass: emailPass } });

    await transporter.sendMail({
      from: `"Sreenath Portfolio" <${emailUser}>`,
      to: emailUser,
      replyTo: input.email,
      subject: `New Portfolio Contact from ${input.name.replace(/[\r\n]+/g, " ")}`,
      text: ["New Contact Message", "", `Name: ${input.name}`, `Email: ${input.email}`, "", "Message:", input.message].join("\n"),
      html: `
        <div style="line-height:1.6;">
          <h2 style="color:#ff1b2d;">New Portfolio Contact</h2>
          <p><strong>Name:</strong> ${esc(input.name)}</p>
          <p><strong>Email:</strong> <a href="mailto:${esc(input.email)}">${esc(input.email)}</a></p>
          <hr />
          <p><strong>Message:</strong></p>
          <div style="background:#f3f4f6;padding:12px;border-radius:6px;white-space:pre-wrap;">${esc(input.message)}</div>
          <p style="font-size:12px;color:#6b7280;margin-top:10px;">Received At: ${new Date().toUTCString()}</p>
        </div>`,
    });

    return res.status(201).json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: error.errors[0].message, field: error.errors[0].path.join(".") });
    }
    console.error("Contact function error:", error);
    return res.status(500).json({ message: "Failed to process contact request" });
  }
}
