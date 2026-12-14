import { describe, expect, it } from "vitest";

import { getSlots, type BookingConfig } from "@/lib/booking";

const config: BookingConfig = {
  utcOffsetHours: 3,
  weekdays: [1, 2, 3, 4, 5],
  startHour: 9,
  endHour: 17,
  slotMinutes: 30,
  daysAhead: 45,
  noticeHours: 2,
};
const longAgo = new Date(Date.UTC(2026, 11, 1, 0, 0));

describe("getSlots", () => {
  it("returns no slots on weekends", () => {
    // 20 December 2026 is a Sunday
    expect(getSlots(2026, 11, 20, longAgo, config)).toEqual([]);
  });

  it("offers 16 half-hour slots from 09:00 to 16:30 on a weekday", () => {
    const slots = getSlots(2026, 11, 16, longAgo, config); // Wednesday
    expect(slots).toHaveLength(16);
    expect(slots[0]?.label).toBe("09:00");
    expect(slots.at(-1)?.label).toBe("16:30");
  });

  it("converts Nairobi time to the correct moment (09:00 EAT = 06:00 UTC)", () => {
    const first = getSlots(2026, 11, 16, longAgo, config)[0];
    expect(first?.instant.toISOString()).toBe("2026-12-16T06:00:00.000Z");
  });

  it("drops slots inside the notice period", () => {
    // 07:00 UTC = 10:00 EAT; with 2h notice the first slot is 12:00 EAT
    const now = new Date(Date.UTC(2026, 11, 16, 7, 0));
    expect(getSlots(2026, 11, 16, now, config)[0]?.label).toBe("12:00");
  });

  it("offers nothing beyond the booking window", () => {
    expect(getSlots(2027, 2, 1, longAgo, config)).toEqual([]);
  });
});
