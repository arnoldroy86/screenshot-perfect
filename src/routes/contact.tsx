import { createFileRoute } from "@tanstack/react-router";

import { BookingCalendar } from "@/components/booking-calendar";
import { ContactAside } from "@/components/contact-aside";
import { SectionHeading } from "@/components/portfolio-layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Arnold Roy" },
      {
        name: "description",
        content: "Send Arnold Roy a message about an AI agent, automation or integration project.",
      },
      { property: "og:title", content: "Contact Arnold Roy" },
      {
        property: "og:description",
        content: "Tell Arnold about the process you want to automate.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="page-section">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something smart together."
          detail="Book a discovery call to talk through the process you want to automate."
        />
        <div className="contact-form-wrap">
          <BookingCalendar />
          <ContactAside />
        </div>
      </div>
    </div>
  );
}
