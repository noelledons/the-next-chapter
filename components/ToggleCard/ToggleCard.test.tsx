import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { ToggleCard } from "@/components/ToggleCard/ToggleCard";

test.each([true, false])("tells screen readers pressed is %s", (pressed) => {
  render(
    <ToggleCard pressed={pressed} onClick={() => {}} className="">
      Career
    </ToggleCard>,
  );

  expect(screen.getByRole("button", { name: "Career" })).toHaveAttribute(
    "aria-pressed",
    String(pressed),
  );
});

test("calls onClick when clicked", async () => {
  const onClick = vi.fn();
  render(
    <ToggleCard pressed={false} onClick={onClick} className="">
      Career
    </ToggleCard>,
  );

  await userEvent.click(screen.getByRole("button", { name: "Career" }));

  expect(onClick).toHaveBeenCalledOnce();
});
