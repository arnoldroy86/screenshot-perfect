import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(200),
  projectType: z.string().trim().min(1, "Choose a project type").max(60),
  message: z.string().trim().min(10, "Write at least 10 characters").max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;

// Stores the enquiry in a Supabase table called `contact_messages`
// (columns: name, email, project_type, message). Credentials stay on the server.
// If Supabase is not configured the client is told, and falls back to an email draft.
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator(contactSchema)
  .handler(async ({ data }): Promise<{ status: "sent" | "not_configured" | "failed" }> => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];
    if (!url || !key) return { status: "not_configured" };

    try {
      const response = await fetch(`${url}/rest/v1/contact_messages`, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          project_type: data.projectType,
          message: data.message,
        }),
      });
      return { status: response.ok ? "sent" : "failed" };
    } catch {
      return { status: "failed" };
    }
  });
