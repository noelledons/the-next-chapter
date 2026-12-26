import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { GoalsEditor } from "@/components/GoalsEditor/GoalsEditor";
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

const financesBox = () =>
  screen.getByLabelText("What would you like to change about your finances?");
const faithBox = () =>
  screen.getByLabelText(
    "What would you like to change about your faith and spirituality?",
  );
const clickContinue = () =>
  userEvent.click(screen.getByRole("button", { name: "Continue" }));

const renderWithTwoAreas = () => {
  updateAnswers(() => ({
    ...EMPTY_ANSWERS,
    scores,
    focus: ["faith", "finances"],
  }));
  render(<GoalsEditor />);
};

test("shows an empty box and the real score for each chosen area", () => {
  renderWithTwoAreas();

  expect(financesBox()).toHaveValue("");
  expect(faithBox()).toHaveValue("");
  expect(screen.getByText("You scored it 3")).toBeInTheDocument();
  expect(screen.getByText("You scored it 6")).toBeInTheDocument();
});

test("stops at 300 characters", async () => {
  renderWithTwoAreas();

  await userEvent.click(financesBox());
  await userEvent.paste("a".repeat(301));

  expect(financesBox()).toHaveValue("a".repeat(300));
});

test("does not accept only spaces, and moves focus to that box", async () => {
  renderWithTwoAreas();

  await userEvent.type(financesBox(), "   ");
  await userEvent.type(faithBox(), "Pray more often");
  await clickContinue();

  expect(financesBox()).toHaveFocus();
  expect(financesBox()).toBeInvalid();
  expect(financesBox()).toHaveAccessibleDescription(
    "Write a sentence or two about your finances to continue.",
  );
  expect(faithBox()).toBeValid();
  expect(router.push).not.toHaveBeenCalled();
});

test("removes outer spaces and goes to /start", async () => {
  renderWithTwoAreas();

  await userEvent.type(financesBox(), "  Save more  ");
  await userEvent.type(faithBox(), "Pray more often");
  await clickContinue();

  expect(financesBox()).toHaveValue("Save more");
  expect(router.push).toHaveBeenCalledWith("/start");
});
