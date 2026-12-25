import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { FocusPicker } from "@/components/FocusPicker/FocusPicker";
import { EMPTY_ANSWERS } from "@/lib/answers";
import { updateAnswers } from "@/lib/use-answers";

// There is no Next.js router in these tests, so this stands in for it and
// records where the component tries to go.
const router = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

beforeEach(() => {
  vi.clearAllMocks();
});

const scores = {
  career: 7,
  wellbeing: 4,
  faith: 6,
  relationships: 8,
  finances: 3,
};

const area = (name: RegExp) => screen.getByRole("button", { name });
const clickContinue = () =>
  userEvent.click(screen.getByRole("button", { name: "Continue" }));

const renderWithScores = () => {
  updateAnswers(() => ({ ...EMPTY_ANSWERS, scores }));
  render(<FocusPicker />);
};

test("lists the lowest score first, with nothing chosen", () => {
  renderWithScores();

  const names = screen.getAllByRole("button").map((item) => item.textContent);
  expect(names).toEqual([
    "Finances3",
    "Wellbeing4",
    "Faith & Spirituality6",
    "Career7",
    "Relationships8",
    "Continue",
  ]);
  expect(screen.getByRole("status")).toHaveTextContent("0 of 2 chosen");
});

test("ignores a third area until one is removed", async () => {
  renderWithScores();

  await userEvent.click(area(/Finances/));
  await userEvent.click(area(/Wellbeing/));
  await userEvent.click(area(/Career/));
  expect(area(/Career/)).toHaveAttribute("aria-pressed", "false");
  expect(screen.getByRole("status")).toHaveTextContent(
    "2 of 2 chosen. Tap one to swap it.",
  );

  await userEvent.click(area(/Wellbeing/));
  await userEvent.click(area(/Career/));
  expect(area(/Career/)).toHaveAttribute("aria-pressed", "true");
});

test("explains what is missing and moves focus to it", async () => {
  renderWithScores();

  await clickContinue();
  expect(area(/Finances/)).toHaveFocus();
  expect(area(/Finances/)).toHaveAccessibleDescription(
    "Choose two areas to continue.",
  );

  await userEvent.click(area(/Finances/));
  expect(
    screen.getByText("Choose one more area to continue."),
  ).toBeInTheDocument();
  expect(router.push).not.toHaveBeenCalled();
});

test("goes to /goals once two are chosen", async () => {
  renderWithScores();

  await userEvent.click(area(/Finances/));
  await userEvent.click(area(/Wellbeing/));
  await clickContinue();

  expect(router.push).toHaveBeenCalledWith("/goals");
});

test("sends someone with no scores back to /rate", () => {
  render(<FocusPicker />);

  expect(router.replace).toHaveBeenCalledWith("/rate");
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});
