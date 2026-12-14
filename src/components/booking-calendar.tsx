import { useEffect, useState } from "react";
import Cal from "@calcom/embed-react";
import { ArrowUpRight, CalendarCheck } from "lucide-react";

import { calLink, calUrl } from "@/lib/portfolio-data";

type Theme = "light" | "dark";

const readTheme = (): Theme =>
  document.documentElement.dataset["theme"] === "dark" ? "dark" : "light";

export function BookingCalendar() {
  const [theme, setTheme] = useState<Theme | null>(null);

  // Render the embed only in the browser, and keep it in step with the site's theme toggle.
  useEffect(() => {
    setTheme(readTheme());
    const observer = new MutationObserver(() => setTheme(readTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="contact-form">
      <div className="flex items-center gap-3">
        <span className="contact-icon !mb-0">
          <CalendarCheck aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-semibold">Book a discovery call</h3>
          <p className="text-sm text-muted-foreground">
            Pick a time that suits you. It is a 30-minute video call, confirmed instantly.
          </p>
        </div>
      </div>

      <div className="cal-embed">
        {theme ? (
          <Cal
            key={theme}
            namespace="discovery-call"
            calLink={calLink}
            style={{ width: "100%", height: "100%", overflow: "auto" }}
            config={{ layout: "month_view", theme }}
          />
        ) : (
          <div className="booking-placeholder" aria-hidden="true" />
        )}
      </div>

      <p className="contact-form-note">
        Calendar not loading?{" "}
        <a
          className="text-primary underline"
          href={calUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open the booking page <ArrowUpRight className="inline size-3" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}
