import { useEffect, useMemo, useState } from "react";
import { CalendarCheck, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildWhatsAppMessage, getSlots, type Slot } from "@/lib/booking";
import { bookingConfig, siteLinks } from "@/lib/portfolio-data";

export function BookingCalendar() {
  const [now, setNow] = useState<Date | null>(null);
  const [date, setDate] = useState<Date | undefined>();
  const [slot, setSlot] = useState<Slot | null>(null);
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");

  // Set after mount so the server and browser agree on the first render.
  useEffect(() => setNow(new Date()), []);

  const slotsFor = (day: Date) =>
    now ? getSlots(day.getFullYear(), day.getMonth(), day.getDate(), now, bookingConfig) : [];

  const slots = useMemo(() => (date ? slotsFor(date) : []), [date, now]); // eslint-disable-line react-hooks/exhaustive-deps

  const visitorZone = now ? Intl.DateTimeFormat().resolvedOptions().timeZone : "";
  const localTime = (instant: Date) =>
    new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(instant);

  const dateLabel = date
    ? new Intl.DateTimeFormat("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(date)
    : "";

  const ready = Boolean(date && slot && name.trim().length >= 2 && siteLinks.whatsapp);
  const href =
    ready && date && slot && siteLinks.whatsapp
      ? `${siteLinks.whatsapp}?text=${encodeURIComponent(
          buildWhatsAppMessage({
            name: name.trim(),
            dateLabel,
            slotLabel: slot.label,
            timeZoneLabel: bookingConfig.timeZoneLabel,
            visitorTimeZone: visitorZone || "not shared",
            topic: topic.trim(),
          }),
        )}`
      : "";

  return (
    <div className="contact-form">
      <div className="flex items-center gap-3">
        <span className="contact-icon !mb-0">
          <CalendarCheck aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-semibold">Book a discovery call</h3>
          <p className="text-sm text-muted-foreground">
            Pick a day and time, then send the request on WhatsApp. Arnold confirms it there.
          </p>
        </div>
      </div>

      <div className="booking-grid">
        <div>
          {now ? (
            <Calendar
              mode="single"
              selected={date}
              onSelect={(day) => {
                setDate(day);
                setSlot(null);
              }}
              disabled={(day) => slotsFor(day).length === 0}
              defaultMonth={now}
              className="booking-calendar !bg-transparent !p-0"
            />
          ) : (
            <div className="booking-placeholder" aria-hidden="true" />
          )}
        </div>

        <div className="grid content-start gap-4">
          <div>
            <p className="stack-group-title">{date ? dateLabel : "Choose a date"}</p>
            {date ? (
              <>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Available times">
                  {slots.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      className="filter-chip"
                      aria-pressed={slot?.label === s.label}
                      onClick={() => setSlot(s)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Times are in {bookingConfig.timeZoneLabel}.
                  {slot
                    ? ` That is ${localTime(slot.instant)} in your time zone${visitorZone ? ` (${visitorZone})` : ""}.`
                    : ""}
                </p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                Available days are enabled in the calendar.
              </p>
            )}
          </div>

          <div className="form-field">
            <Label htmlFor="booking-name">Your name</Label>
            <Input
              id="booking-name"
              value={name}
              maxLength={100}
              autoComplete="name"
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-field">
            <Label htmlFor="booking-topic">What would you like to discuss? (optional)</Label>
            <Input
              id="booking-topic"
              value={topic}
              maxLength={200}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          {ready ? (
            <Button asChild size="lg" className="w-full sm:w-fit">
              <a href={href} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" /> Send request on WhatsApp
              </a>
            </Button>
          ) : (
            <Button size="lg" className="w-full sm:w-fit" disabled>
              <MessageCircle aria-hidden="true" /> Send request on WhatsApp
            </Button>
          )}
          <p className="contact-form-note">
            Your request opens in WhatsApp with the details filled in. Nothing is booked until
            Arnold replies to confirm.
          </p>
        </div>
      </div>
    </div>
  );
}
