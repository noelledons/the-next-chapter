import { describe, expect, test } from "vitest";
import {
  isInStartWindow,
  longDate,
  resolveStartDate,
  shortDate,
  startWindow,
  toDateString,
  weekdayName,
} from "@/lib/dates";

test("the tests run in a time zone where the clocks change", () => {
  const winter = new Date(2027, 0, 1).getTimezoneOffset();
  const summer = new Date(2027, 6, 1).getTimezoneOffset();
  expect(winter).not.toBe(summer);
});

test("uses the local day just after midnight, when UTC is still on yesterday", () => {
  const justAfterMidnight = new Date(2027, 6, 1, 0, 30);
  expect(justAfterMidnight.toISOString().slice(0, 10)).toBe("2027-06-30");
  expect(toDateString(justAfterMidnight)).toBe("2027-07-01");
});

describe("startWindow", () => {
  test("crosses a month end", () => {
    expect(startWindow("2027-02-26")).toEqual([
      "2027-02-26",
      "2027-02-27",
      "2027-02-28",
      "2027-03-01",
      "2027-03-02",
      "2027-03-03",
      "2027-03-04",
    ]);
  });

  test("includes 29 February in a leap year", () => {
    expect(startWindow("2028-02-26")).toContain("2028-02-29");
  });

  test("crosses a year end", () => {
    expect(startWindow("2026-12-29")).toEqual([
      "2026-12-29",
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
      "2027-01-02",
      "2027-01-03",
      "2027-01-04",
    ]);
  });

  test.each([
    ["go forward", "2027-03-26", "2027-03-28", "2027-04-01"],
    ["go back", "2027-10-29", "2027-10-31", "2027-11-04"],
  ])("has seven different days when clocks %s", (_, today, change, last) => {
    const days = startWindow(today);
    expect(new Set(days).size).toBe(7);
    expect(days[2]).toBe(change);
    expect(days[6]).toBe(last);
  });
});

test("accepts today to six days ahead and nothing else", () => {
  const today = "2027-01-04";
  expect(isInStartWindow("2027-01-03", today)).toBe(false);
  expect(isInStartWindow("2027-01-04", today)).toBe(true);
  expect(isInStartWindow("2027-01-10", today)).toBe(true);
  expect(isInStartWindow("2027-01-11", today)).toBe(false);
});

test("a saved date that has passed goes back to today", () => {
  expect(resolveStartDate("2027-01-05", "2027-01-04")).toBe("2027-01-05");
  expect(resolveStartDate("2027-01-03", "2027-01-04")).toBe("2027-01-04");
  expect(resolveStartDate(null, "2027-01-04")).toBe("2027-01-04");
});

test("writes dates the way the screens show them", () => {
  expect(weekdayName("2027-01-05")).toBe("Tuesday");
  expect(shortDate("2027-01-04")).toBe("4 Jan");
  expect(longDate("2027-01-04")).toBe("Monday 4 January");
});
