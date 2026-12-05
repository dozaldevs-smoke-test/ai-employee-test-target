import { describe, it, expect } from "vitest";
import { formatDate, formatTime } from "./index.js";

describe("formatDate", () => {
  it("formats a date as YYYY-MM-DD", () => {
    expect(formatDate(new Date("2024-03-15"))).toBe("2024-03-15");
  });

  it("handles end-of-month dates", () => {
    expect(formatDate(new Date("2024-01-31"))).toBe("2024-01-31");
  });

  it("handles leap year dates", () => {
    expect(formatDate(new Date("2024-02-29"))).toBe("2024-02-29");
  });
});

describe("formatTime", () => {
  it("formats a date as zero-padded HH:MM in UTC", () => {
    expect(formatTime(new Date("2026-01-02T03:04:05Z"))).toBe("03:04");
  });

  it("handles midnight", () => {
    expect(formatTime(new Date("2026-01-02T00:00:00Z"))).toBe("00:00");
  });

  it("uses the 24-hour clock", () => {
    expect(formatTime(new Date("2026-01-02T23:59:59Z"))).toBe("23:59");
  });

  it("uses UTC regardless of the local time zone", () => {
    expect(formatTime(new Date("2026-01-02T03:04:05+05:00"))).toBe("22:04");
  });
});
