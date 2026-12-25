import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { StartDatePicker } from "@/components/StartDatePicker/StartDatePicker";
import type { Answers } from "@/lib/answers";
import { updateAnswers } from "@/lib/use-answers";

// There is no Next.js router in these tests, so this stands in for it and
// records where the component tries to go.
const router = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

beforeEach(() => {
  vi.clearAllMocks();
  // Makes today Monday 4 January 2027. Only the date is fake, not the timers.
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(2027, 0, 4, 9) });
});

afterEach(() => {
  vi.useRealTimers();
});

const finished: Answers = {
  scores: { career: 7, wellbeing: 4, faith: 6, relationships: 8, finances: 3 },
  focus: ["finances", "wellbeing"],
  goals: { finances: "Save more", wellbeing: "Sleep better" },
  startDate: null,
};

const renderWithDate = (startDate: string | null) => {
  updateAnswers(() => ({ ...finished, startDate }));
  render(<StartDatePicker />);
};

test("offers today and the next six days, with today chosen", () => {
  renderWithDate(null);

  const names = screen.getAllByRole("button").map((item) => item.textContent);
  expect(names).toEqual([
    "Today4 Jan",
    "Tuesday5 Jan",
    "Wednesday6 Jan",
    "Thursday7 Jan",
    "Friday8 Jan",
    "Saturday9 Jan",
    "Sunday10 Jan",
    "Create my calendar",
  ]);
  expect(screen.getByRole("button", { pressed: true })).toHaveTextContent(
    "Today",
  );
  expect(screen.getByRole("status")).toHaveTextContent(
    "Day 1 is today, Monday 4 January.",
  );
});

test("announces another day when it is chosen", async () => {
  renderWithDate(null);

  await userEvent.click(screen.getByRole("button", { name: /Tuesday/ }));

  expect(screen.getByRole("status")).toHaveTextContent(
    "Day 1 is Tuesday 5 January.",
  );
});

test("goes back to today when the saved date has passed", () => {
  renderWithDate("2027-01-03");

  expect(screen.getByRole("status")).toHaveTextContent("Day 1 is today");
});

test("goes to /calendar", async () => {
  renderWithDate(null);

  await userEvent.click(
    screen.getByRole("button", { name: "Create my calendar" }),
  );

  expect(router.push).toHaveBeenCalledWith("/calendar");
});
