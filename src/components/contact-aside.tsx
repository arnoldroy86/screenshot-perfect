import { ArrowUpRight, Mail } from "lucide-react";

import { contactEmail, siteLinks } from "@/lib/portfolio-data";

export function ContactAside() {
  return (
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
            <a
              className="footer-link"
              href={siteLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </li>
        ) : null}
      </ul>
    </div>
  );
}
