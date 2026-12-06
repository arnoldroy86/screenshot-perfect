import { useState, type FormEvent } from "react";
import { ArrowUpRight, Loader2, Mail, Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactEmail, projectTypes, siteLinks } from "@/lib/portfolio-data";
import { contactSchema, submitContact } from "@/lib/server-fns";

type Errors = Partial<Record<"name" | "email" | "projectType" | "message", string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [draftHref, setDraftHref] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const parsed = contactSchema.safeParse(raw);

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setLoading(true);

    const { name, email, projectType, message } = parsed.data;
    const draft = `mailto:${contactEmail}?subject=${encodeURIComponent(`${projectType} enquiry from ${name}`)}&body=${encodeURIComponent(`From: ${name}\nReply to: ${email}\n\n${message}`)}`;

    try {
      const result = await submitContact({ data: parsed.data });
      if (result.status === "sent") {
        setDone(true);
        setDraftHref("");
        form.reset();
        toast.success("Message sent. Arnold will reply by email.");
      } else if (result.status === "not_configured") {
        setDraftHref(draft);
        toast.info("Online sending isn't set up yet. Use the email draft below.");
      } else {
        setDraftHref(draft);
        toast.error("The message didn't send. Try again, or use the email draft.");
      }
    } catch {
      setDraftHref(draft);
      toast.error("The message didn't send. Try again, or use the email draft.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="contact-form-wrap">
      <form className="contact-form" onSubmit={onSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="form-field">
            <Label htmlFor="contact-name">Full name</Label>
            <Input id="contact-name" name="name" autoComplete="name" aria-invalid={!!errors.name} />
            {errors.name ? <p className="form-field-error">{errors.name}</p> : null}
          </div>
          <div className="form-field">
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
            />
            {errors.email ? <p className="form-field-error">{errors.email}</p> : null}
          </div>
        </div>
        <div className="form-field">
          <Label htmlFor="contact-type">Project type</Label>
          <select
            id="contact-type"
            name="projectType"
            defaultValue=""
            className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
            aria-invalid={!!errors.projectType}
          >
            <option value="" disabled>
              Choose one
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type} className="bg-card">
                {type}
              </option>
            ))}
          </select>
          {errors.projectType ? <p className="form-field-error">{errors.projectType}</p> : null}
        </div>
        <div className="form-field">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            id="contact-message"
            name="message"
            rows={6}
            placeholder="Tell Arnold about the process or challenge."
            aria-invalid={!!errors.message}
          />
          {errors.message ? <p className="form-field-error">{errors.message}</p> : null}
        </div>
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={loading}>
          {loading ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <Send aria-hidden="true" />
          )}
          {loading ? "Sending…" : "Send message"}
        </Button>
        <div role="status" aria-live="polite">
          {done ? (
            <div className="contact-success">
              <p>Message sent. Arnold will reply to the email you gave.</p>
            </div>
          ) : draftHref ? (
            <div className="contact-success">
              <p>
                Online sending isn’t available right now. Open this draft in your email app to send
                it to {contactEmail}.
              </p>
              <Button asChild variant="outline" className="mt-3">
                <a href={draftHref}>
                  Open email draft <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          ) : (
            <p className="contact-form-note">
              Your message goes straight to Arnold. No email app opens.
            </p>
          )}
        </div>
      </form>
      <div className="contact-form-aside">
        <span className="contact-icon">
          <Mail aria-hidden="true" />
        </span>
        <p className="section-eyebrow">Prefer email?</p>
        <a href={`mailto:${contactEmail}`} className="contact-email-link">
          {contactEmail}
          <ArrowUpRight aria-hidden="true" />
        </a>
        <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">
          {siteLinks.linkedin ? (
            <li>
              <a className="footer-link" href={siteLinks.linkedin}>
                LinkedIn
              </a>
            </li>
          ) : null}
          {siteLinks.github ? (
            <li>
              <a className="footer-link" href={siteLinks.github}>
                GitHub
              </a>
            </li>
          ) : null}
          {siteLinks.whatsapp ? (
            <li>
              <a className="footer-link" href={siteLinks.whatsapp}>
                WhatsApp
              </a>
            </li>
          ) : null}
        </ul>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Nairobi, Kenya · Remote · UAE opportunities
        </p>
      </div>
    </div>
  );
}
