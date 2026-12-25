import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { Button } from "@/components/Button/Button";

test("shows its text and calls onClick when clicked", async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Continue</Button>);

  await userEvent.click(screen.getByRole("button", { name: "Continue" }));

  expect(onClick).toHaveBeenCalledOnce();
});

test("works with the keyboard", async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Continue</Button>);

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");

  expect(onClick).toHaveBeenCalledOnce();
});
