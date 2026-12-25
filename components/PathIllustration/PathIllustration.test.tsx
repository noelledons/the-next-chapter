import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { PathIllustration } from "@/components/PathIllustration/PathIllustration";

test("describes the picture to screen readers", () => {
  render(<PathIllustration />);

  expect(screen.getByRole("img")).toHaveAccessibleName(
    "A woman walking along a path that rises from the pages of an open book towards the sun",
  );
});
