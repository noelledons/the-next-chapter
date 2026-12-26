import { expect, test, type Page } from "@playwright/test";

const FINANCES_GOAL = "I want to save for my own place.";
const WELLBEING_GOAL = "I want to sleep better.";

const heading = (page: Page, name: string) =>
  page.getByRole("heading", { level: 1, name });
const button = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name });
const financesBox = (page: Page) =>
  page.getByLabel("What would you like to change about your finances?");
const wellbeingBox = (page: Page) =>
  page.getByLabel("What would you like to change about your wellbeing?");

// Every test starts on Monday 4 January 2027, so the dates never change.
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-01-04T09:00:00Z"));
});

const rateAndPick = async (page: Page) => {
  await page.goto("/rate");
  await page.getByRole("slider", { name: "Finances" }).fill("3");
  await page.getByRole("slider", { name: "Wellbeing" }).fill("4");
  await button(page, "Choose my two areas").click();
  await button(page, /Finances/).click();
  await button(page, /Wellbeing/).click();
  await button(page, "Continue").click();
  await expect(page).toHaveURL("/goals");
};

const writeGoalsAndContinue = async (page: Page) => {
  await financesBox(page).fill(FINANCES_GOAL);
  await wellbeingBox(page).fill(WELLBEING_GOAL);
  await button(page, "Continue").click();
  await expect(page).toHaveURL("/start");
};

test("someone completes the whole journey and refreshes halfway", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    requests.push(decodeURIComponent(request.url()) + request.postData());
  });

  await page.goto("/");
  await page.getByRole("link", { name: "Set my goals" }).click();
  await page.getByRole("slider", { name: "Finances" }).fill("3");
  await page.getByRole("slider", { name: "Wellbeing" }).fill("4");
  await button(page, "Choose my two areas").click();

  await expect(heading(page, "Pick two areas to focus on")).toBeVisible();
  // Lowest first, then the usual order for the areas still on 5.
  await expect(page.getByRole("button", { pressed: false })).toHaveText([
    /Finances/,
    /Wellbeing/,
    /Career/,
    /Faith & Spirituality/,
    /Relationships/,
    // Playwright counts an ordinary button as "not pressed" too.
    "Continue",
  ]);
  const count = page.getByRole("status");
  await expect(count).toHaveText("0 of 2 chosen");
  await button(page, /Finances/).click();
  await expect(count).toHaveText("1 of 2 chosen");
  await button(page, /Wellbeing/).click();
  await expect(count).toHaveText("2 of 2 chosen. Tap one to swap it.");
  // A third tap does nothing.
  await button(page, /Career/).click();
  await expect(button(page, /Career/)).toHaveAttribute("aria-pressed", "false");
  await button(page, "Continue").click();

  await expect(heading(page, "How do you want to grow?")).toBeVisible();
  await expect(page.getByText("You scored it 3")).toBeVisible();
  await expect(financesBox(page)).toHaveValue("");
  await financesBox(page).fill(FINANCES_GOAL);
  await wellbeingBox(page).fill(WELLBEING_GOAL);

  await page.reload();
  await expect(financesBox(page)).toHaveValue(FINANCES_GOAL);
  await expect(wellbeingBox(page)).toHaveValue(WELLBEING_GOAL);
  await button(page, "Continue").click();

  await expect(heading(page, "When do you want to start?")).toBeVisible();
  const day1 = page.getByRole("status");
  await expect(day1).toHaveText("Day 1 is today, Monday 4 January.");
  await button(page, /Tuesday/).click();
  await expect(day1).toHaveText("Day 1 is Tuesday 5 January.");
  await button(page, "Create my calendar").click();

  await expect(page).toHaveURL("/calendar");
  await expect(
    heading(page, "Your answers are saved on this device"),
  ).toBeVisible();

  // Goals are private, so they must never leave the browser.
  expect(requests.length).toBeGreaterThan(0);
  expect(requests.filter((r) => /my own place|sleep better/.test(r))).toEqual(
    [],
  );

  await button(page, "Clear my answers").click();
  await expect(page).toHaveURL("/rate");
  await expect(page.getByTestId("score-finances")).toHaveText("5");
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});

test("skipping ahead leads to the first unfinished screen", async ({
  page,
}) => {
  for (const path of ["/focus", "/goals", "/start", "/calendar"]) {
    await page.goto(path);
    await expect(page).toHaveURL("/rate");
  }

  await rateAndPick(page);
  for (const path of ["/start", "/calendar"]) {
    await page.goto(path);
    await expect(page).toHaveURL("/goals");
  }
});

test("missing answers are explained and get focus", async ({ page }) => {
  await page.goto("/rate");
  await button(page, "Choose my two areas").click();

  await button(page, "Continue").click();
  await expect(page.getByText("Choose two areas to continue.")).toBeVisible();
  await expect(button(page, /Career/)).toBeFocused();
  await expect(button(page, /Career/)).toHaveAccessibleDescription(
    "Choose two areas to continue.",
  );
  await expect(page).toHaveURL("/focus");
  await button(page, /Finances/).click();
  await button(page, /Wellbeing/).click();
  await button(page, "Continue").click();

  await financesBox(page).fill("   ");
  await wellbeingBox(page).fill(WELLBEING_GOAL);
  await button(page, "Continue").click();
  await expect(financesBox(page)).toBeFocused();
  await expect(financesBox(page)).toHaveAccessibleDescription(
    "Write a sentence or two about your finances to continue.",
  );
  await expect(page).toHaveURL("/goals");
});

test("swapping an area keeps the goal of the one that stayed", async ({
  page,
}) => {
  await rateAndPick(page);
  await writeGoalsAndContinue(page);

  await page.goBack();
  await expect(financesBox(page)).toHaveValue(FINANCES_GOAL);
  await page.goBack();
  await expect(page).toHaveURL("/focus");
  await button(page, /Wellbeing/).click();
  await button(page, /Faith/).click();
  await button(page, "Continue").click();

  await expect(financesBox(page)).toHaveValue(FINANCES_GOAL);
  await expect(
    page.getByLabel(
      "What would you like to change about your faith and spirituality?",
    ),
  ).toHaveValue("");
});

test("a start date that has passed goes back to today", async ({ page }) => {
  await rateAndPick(page);
  await writeGoalsAndContinue(page);
  await button(page, /Tuesday/).click();
  await page.reload();
  await expect(button(page, /Tuesday/)).toHaveAttribute("aria-pressed", "true");

  await page.clock.setFixedTime(new Date("2027-01-07T09:00:00Z"));
  await page.reload();
  await expect(page.getByRole("status")).toHaveText(
    "Day 1 is today, Thursday 7 January.",
  );
});
