import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BookingCalendar } from "@/components/booking-calendar";

describe("BookingCalendar", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-14T08:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  it("builds a WhatsApp link with the chosen date, time and name", async () => {
    render(<BookingCalendar />);

    // The send button stays disabled until everything is filled in.
    const disabled = screen.getByRole("button", { name: /send request on whatsapp/i });
    expect(disabled).toHaveProperty("disabled", true);

    fireEvent.click(await screen.findByRole("button", { name: /December 16th, 2026/ }));
    fireEvent.click(screen.getByRole("button", { name: "10:00" }));
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Amina" } });
    fireEvent.change(screen.getByLabelText(/What would you like to discuss/), {
      target: { value: "Order automation" },
    });

    const link = screen.getByRole("link", { name: /send request on whatsapp/i });
    const href = link.getAttribute("href") ?? "";
    expect(href.startsWith("https://wa.me/97156755342?text=")).toBe(true);
    const text = decodeURIComponent(href.split("?text=")[1] ?? "");
    expect(text).toContain("Name: Amina");
    expect(text).toContain("Wednesday, 16 December 2026");
    expect(text).toContain("Time: 10:00 Nairobi time");
    expect(text).toContain("About: Order automation");
  });

  it("does not offer weekend days", async () => {
    render(<BookingCalendar />);
    const sunday = await screen.findByRole("button", { name: /December 20th, 2026/ });
    expect(sunday).toHaveProperty("disabled", true);
  });
});
