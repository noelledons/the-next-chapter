import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { SetupScreen } from "@/components/SetupScreen/SetupScreen";

test("shows the heading, text, progress and content", () => {
  render(
    <SetupScreen heading="Pick two areas" text="The choice is yours." step={2}>
      <p>The content</p>
    </SetupScreen>,
  );

  expect(
    screen.getByRole("heading", { level: 1, name: "Pick two areas" }),
  ).toBeInTheDocument();
  expect(screen.getByText("The choice is yours.")).toBeInTheDocument();
  expect(screen.getByText("2 of 4")).toBeInTheDocument();
  expect(screen.getByRole("main")).toHaveTextContent("The content");
});

test("leaves out the progress when there is no step", () => {
  render(<SetupScreen heading="Saved" />);

  expect(screen.queryByText(/of 4/)).not.toBeInTheDocument();
});
