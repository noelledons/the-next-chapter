import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { SavedAnswers } from "@/components/SavedAnswers/SavedAnswers";
import type { Answers } from "@/lib/answers";
import { updateAnswers } from "@/lib/use-answers";

// There is no Next.js router in these tests, so this stands in for it and
// records where the component tries to go.
const router = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

beforeEach(() => {
  vi.clearAllMocks();
});

const finished: Answers = {
  scores: { career: 7, wellbeing: 4, faith: 6, relationships: 8, finances: 3 },
  focus: ["finances", "wellbeing"],
  goals: { finances: "Save more", wellbeing: "Sleep better" },
  startDate: "2027-01-04",
};

test("clears the answers and goes back to /rate", async () => {
  updateAnswers(() => finished);
  render(<SavedAnswers />);
  expect(localStorage).toHaveLength(1);

  await userEvent.click(
    screen.getByRole("button", { name: "Clear my answers" }),
  );

  expect(localStorage).toHaveLength(0);
  expect(router.replace).toHaveBeenCalledWith("/rate");
});

test("sends someone who is not finished to the right screen", () => {
  updateAnswers(() => ({ ...finished, goals: {} }));
  render(<SavedAnswers />);

  expect(router.replace).toHaveBeenCalledWith("/goals");
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});
