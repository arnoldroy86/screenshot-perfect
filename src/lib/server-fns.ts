import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { assistantContext, contactEmail } from "@/lib/portfolio-data";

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

const chatSchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(2000) }))
    .min(1)
    .max(20),
});

// Calls Lovable's AI gateway with LOVABLE_API_KEY (server-side only).
export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator(chatSchema)
  .handler(
    async ({
      data,
    }): Promise<{ status: "ok"; reply: string } | { status: "not_configured" | "failed" }> => {
      const key = process.env["LOVABLE_API_KEY"];
      if (!key) return { status: "not_configured" };

      try {
        const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
          method: "POST",
          headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "google/gemini-2.5-flash",
            messages: [
              {
                role: "system",
                content: `You are Arnold's AI Assistant on his portfolio site. Answer only from the facts below, briefly and plainly. If something is not covered, say you don't know and suggest contacting ${contactEmail}. Never invent clients, results or certifications.\n\n${assistantContext}`,
              },
              ...data.messages,
            ],
          }),
        });
        if (!response.ok) return { status: "failed" };
        const json = (await response.json()) as { choices?: { message?: { content?: string } }[] };
        const reply = json.choices?.[0]?.message?.content?.trim();
        return reply ? { status: "ok", reply } : { status: "failed" };
      } catch {
        return { status: "failed" };
      }
    },
  );
