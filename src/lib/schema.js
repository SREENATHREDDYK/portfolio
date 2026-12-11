import { z } from "zod";

// Same validation rules the Next.js version derived from the Drizzle "messages" table.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  message: z.string().trim().min(1, "Message is required"),
});

// Backend runs separately from the Vite frontend now, so the API base URL is configurable.
const API_BASE = import.meta.env.VITE_API_URL || "";
export const CONTACT_API_PATH = `${API_BASE}/api/contact`;
