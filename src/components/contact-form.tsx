import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactEmail } from "@/lib/portfolio-data";

export function ContactForm() {
  const [draftHref, setDraftHref] = useState("");

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const senderEmail = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = `From: ${name}\nReply to: ${senderEmail}\n\n${message}`;

    setDraftHref(
      `mailto:${contactEmail}?subject=${encodeURIComponent(subject || `Portfolio enquiry from ${name}`)}&body=${encodeURIComponent(body)}`,
    );
  }

  return (
    <div className="contact-form-wrap">
      <form className="contact-form" onSubmit={prepareMessage}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="form-field">
            <Label htmlFor="contact-name">Your name</Label>
            <Input id="contact-name" name="name" autoComplete="name" placeholder="Name" required />
          </div>
          <div className="form-field">
            <Label htmlFor="contact-email">Your email</Label>
            <Input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </div>
        </div>
        <div className="form-field">
          <Label htmlFor="contact-subject">Project / subject</Label>
          <Input id="contact-subject" name="subject" placeholder="What would you like to build?" required />
        </div>
        <div className="form-field">
          <Label htmlFor="contact-message">Your message</Label>
          <Textarea id="contact-message" name="message" placeholder="Tell Arnold a little about the process or challenge." rows={6} required />
        </div>
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          Prepare message <Send aria-hidden="true" />
        </Button>
        {draftHref ? (
          <div className="contact-success" role="status" aria-live="polite">
            <p>Your message is ready. Open your email app to review and send it to {contactEmail}.</p>
            <Button asChild variant="outline" className="mt-3">
              <a href={draftHref}>Open email draft <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
        ) : (
          <p className="contact-form-note">Your message will open as a draft in your email app for you to review and send.</p>
        )}
      </form>
      <div className="contact-form-aside">
        <span className="contact-icon"><Mail aria-hidden="true" /></span>
        <p className="section-eyebrow">Prefer email?</p>
        <a href={`mailto:${contactEmail}`} className="contact-email-link">{contactEmail}<ArrowUpRight aria-hidden="true" /></a>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Nairobi, Kenya · Remote · UAE opportunities</p>
      </div>
    </div>
  );
}