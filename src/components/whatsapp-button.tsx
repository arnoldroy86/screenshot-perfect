import { MessageCircle } from "lucide-react";

import { siteLinks, whatsappMessage } from "@/lib/portfolio-data";

export function WhatsAppButton() {
  if (!siteLinks.whatsapp) return null;
  return (
    <div className="assistant-dock">
      <a
        className="whatsapp-trigger"
        href={`${siteLinks.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Arnold on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle aria-hidden="true" />
      </a>
    </div>
  );
}
