import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { ButtonLink } from "@/components/ButtonLink/ButtonLink";

test("is a link to the page it is given", () => {
  render(<ButtonLink href="/rate">Set my goals</ButtonLink>);

  expect(screen.getByRole("link", { name: "Set my goals" })).toHaveAttribute(
    "href",
    "/rate",
  );
});
