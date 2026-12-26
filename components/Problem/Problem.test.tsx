import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Problem } from "@/components/Problem/Problem";

test("can describe a field through its id", () => {
  render(
    <>
      <Problem id="name-problem">Write your name.</Problem>
      <input aria-label="Name" aria-describedby="name-problem" />
    </>,
  );

  expect(screen.getByLabelText("Name")).toHaveAccessibleDescription(
    "Write your name.",
  );
});
