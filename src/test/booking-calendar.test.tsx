import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const calProps = vi.fn();
vi.mock("@calcom/embed-react", () => ({
  default: (props: Record<string, unknown>) => {
    calProps(props);
    return <div data-testid="cal-embed" />;
  },
}));

import { BookingCalendar } from "@/components/booking-calendar";

describe("BookingCalendar", () => {
  it("embeds the Cal.com event and offers a fallback link", async () => {
    render(<BookingCalendar />);

    expect(await screen.findByTestId("cal-embed")).toBeTruthy();
    expect(calProps).toHaveBeenCalledWith(expect.objectContaining({ calLink: "arnold-roy/30min" }));

    const fallback = screen.getByRole("link", { name: /open the booking page/i });
    expect(fallback.getAttribute("href")).toBe("https://cal.com/arnold-roy/30min");
  });
});
