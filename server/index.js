import "dotenv/config";
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import { z } from "zod";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const contactSchema =z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  message: z.string().trim().min(1, "Message is required"),
});

// Same fake in-memory "storage" the Next.js version used (no real database was wired up).
async function createMessage(data) {
  return {
    id: Date.now(),
    ...data,
  };
}

// Comma-separated list of allowed frontend origins, e.g. "http://localhost:3000,https://yourdomain.com"
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim());

const app = express();
app.use(
  cors({
    origin: allowedOrigins,
  })
);
app.use(express.json());

app.post("/api/contact", async (req, res) => {
  try {
    const input = contactSchema.parse(req.body);

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS?.replace(/\s+/g, "");

    if (!emailUser || !emailPass) {
      return res.status(500).json({ message: "Email service is not configured." });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const savedMessage = await createMessage(input);

    await transporter.sendMail({
      from: `"Sreenath Portfolio" <${emailUser}>`,
      to: emailUser,
      replyTo: input.email,
      subject: `New Portfolio Contact from ${input.name}`,
      text: [
        "New Contact Message",
        "",
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        "",
        "Message:",
        input.message,
      ].join("\n"),
      html: `
        <div style=" line-height: 1.6;">
          <h2 style="color:#0ea5e9;">New Portfolio Contact</h2>
          <p><strong>Name:</strong> ${esc(input.name)}</p>
          <p>
            <strong>Email:</strong>
            <a href="mailto:${input.email}" style="color:#0ea5e9; text-decoration:none;">
              ${input.email}
            </a>
          </p>
          <hr />
          <p><strong>Message:</strong></p>
          <div style="background:#f3f4f6;padding:12px;border-radius:6px;">
            ${esc(input.message)}
          </div>
          <p style="font-size:12px;color:#6b7280;margin-top:10px;">
            Received At: ${new Date().toLocaleString()}
          </p>
        </div>
      `,
    });

    res.status(201).json(savedMessage);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: error.errors[0].message,
        field: error.errors[0].path.join("."),
      });
    }

    console.error("Contact route error:", error);
    res.status(500).json({ message: "Failed to process contact request" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Portfolio contact API listening on port ${PORT}`);
});
