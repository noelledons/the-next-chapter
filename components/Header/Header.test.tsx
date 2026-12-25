import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Header } from "@/components/Header/Header";

test("has a logo that links home", () => {
  render(<Header />);

  expect(
    screen.getByRole("link", { name: "The Next Chapter" }),
  ).toHaveAttribute("href", "/");
});

test("shows what it is given on the right", () => {
  render(
    <Header>
      <p>1 of 4</p>
    </Header>,
  );

  expect(screen.getByRole("banner")).toHaveTextContent("1 of 4");
});
