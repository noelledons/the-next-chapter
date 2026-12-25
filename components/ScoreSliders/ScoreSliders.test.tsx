import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { ScoreSliders } from "@/components/ScoreSliders/ScoreSliders";

// There is no Next.js router in these tests, so this stands in for it and
// records where the component tries to go.
const router = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

beforeEach(() => {
  vi.clearAllMocks();
});

test("starts all five sliders at 5", () => {
  render(<ScoreSliders />);

  const sliders = screen.getAllByRole("slider");
  expect(sliders).toHaveLength(5);
  sliders.forEach((slider) => expect(slider).toHaveValue("5"));
});

test("changes only the score of the slider that moved", () => {
  render(<ScoreSliders />);

  fireEvent.change(screen.getByRole("slider", { name: "Career" }), {
    target: { value: "8" },
  });

  expect(screen.getByTestId("score-career")).toHaveTextContent("8");
  expect(screen.getByTestId("score-finances")).toHaveTextContent("5");
});

test("saves the scores and goes to /focus, even if nothing moved", async () => {
  render(<ScoreSliders />);

  await userEvent.click(
    screen.getByRole("button", { name: "Choose my two areas" }),
  );

  expect(router.push).toHaveBeenCalledWith("/focus");
  expect(localStorage).toHaveLength(1);
});
