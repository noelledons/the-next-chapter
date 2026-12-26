import { expect, test } from "@playwright/test";

test("someone can go from the home page to rating their life", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Set my goals" }).click();

  await expect(page).toHaveURL("/rate");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "How is each part of your life going?",
    }),
  ).toBeVisible();

  const slider = page.getByRole("slider", { name: "Career" });
  const score = page.getByTestId("score-career");
  await expect(slider).toHaveValue("5");
  await expect(score).toHaveText("5");

  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");

  await expect(slider).toHaveValue("7");
  await expect(score).toHaveText("7");
  // Moving one slider must not move the others.
  await expect(page.getByTestId("score-finances")).toHaveText("5");
});
