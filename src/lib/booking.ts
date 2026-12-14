export interface BookingConfig {
  utcOffsetHours: number;
  weekdays: number[];
  startHour: number;
  endHour: number;
  slotMinutes: number;
  daysAhead: number;
  noticeHours: number;
}

export interface Slot {
  label: string; // wall-clock time in the availability time zone, e.g. "09:30"
  instant: Date; // the same moment as an absolute time
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Open slots for a calendar day (year, zero-based month, day) in the availability time zone. */
export function getSlots(
  year: number,
  month: number,
  day: number,
  now: Date,
  config: BookingConfig,
): Slot[] {
  const weekday = new Date(Date.UTC(year, month, day)).getUTCDay();
  if (!config.weekdays.includes(weekday)) return [];

  const earliest = now.getTime() + config.noticeHours * 3_600_000;
  const latest = now.getTime() + config.daysAhead * 86_400_000;
  const slots: Slot[] = [];

  for (
    let minutes = config.startHour * 60;
    minutes < config.endHour * 60;
    minutes += config.slotMinutes
  ) {
    const hour = Math.floor(minutes / 60);
    const minute = minutes % 60;
    const instant = new Date(Date.UTC(year, month, day, hour - config.utcOffsetHours, minute));
    if (instant.getTime() < earliest || instant.getTime() > latest) continue;
    slots.push({ label: `${pad(hour)}:${pad(minute)}`, instant });
  }
  return slots;
}

export function buildWhatsAppMessage(details: {
  name: string;
  dateLabel: string;
  slotLabel: string;
  timeZoneLabel: string;
  visitorTimeZone: string;
  topic: string;
}): string {
  const lines = [
    "Hi Arnold, I'd like to book a discovery call.",
    `Name: ${details.name}`,
    `Date: ${details.dateLabel}`,
    `Time: ${details.slotLabel} ${details.timeZoneLabel}`,
    `My time zone: ${details.visitorTimeZone}`,
  ];
  if (details.topic) lines.push(`About: ${details.topic}`);
  return lines.join("\n");
}
