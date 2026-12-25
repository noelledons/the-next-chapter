import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Progress } from "@/components/Progress/Progress";

test.each([1, 2, 3, 4] as const)("fills %i of the 4 bars", (current) => {
  const { container } = render(<Progress current={current} />);

  expect(screen.getByText(`${current} of 4`)).toBeInTheDocument();
  expect(container.querySelectorAll(".bg-burgundy")).toHaveLength(current);
  expect(container.querySelectorAll(".bg-pink")).toHaveLength(4 - current);
});
