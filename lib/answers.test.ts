import { describe, expect, test } from "vitest";
import {
  EMPTY_ANSWERS,
  finishedAnswersSchema,
  firstUnfinishedScreen,
  focusSchema,
  goalSchema,
  isTooEarly,
  keepChosenGoals,
  parseSavedAnswers,
  scoreSchema,
  scoresSchema,
  sortByScore,
  toggleFocus,
  type Answers,
} from "@/lib/answers";

const scores = {
  career: 7,
  wellbeing: 4,
  faith: 6,
  relationships: 8,
  finances: 3,
};

const finished: Answers = {
  scores,
  focus: ["finances", "wellbeing"],
  goals: { finances: "Save more", wellbeing: "Sleep better" },
  startDate: "2027-01-05",
};

describe("scores", () => {
  test.each([1, 5, 10])("accepts %s", (score) => {
    expect(scoreSchema.safeParse(score).success).toBe(true);
  });

  test.each([0, 11, -1, 5.5, NaN, "5", null])("rejects %s", (score) => {
    expect(scoreSchema.safeParse(score).success).toBe(false);
  });

  test("needs all five areas", () => {
    const four: Partial<typeof scores> = { ...scores };
    delete four.faith;
    expect(scoresSchema.safeParse(scores).success).toBe(true);
    expect(scoresSchema.safeParse(four).success).toBe(false);
  });
});

describe("sortByScore", () => {
  test("puts the lowest score first", () => {
    expect(sortByScore(scores).map((area) => area.id)).toEqual([
      "finances",
      "wellbeing",
      "faith",
      "career",
      "relationships",
    ]);
  });

  test("keeps the usual order for equal scores", () => {
    const equal = { ...scores, career: 5, faith: 5, finances: 5, wellbeing: 9 };
    expect(sortByScore(equal).map((area) => area.id)).toEqual([
      "career",
      "faith",
      "finances",
      "relationships",
      "wellbeing",
    ]);
  });
});

describe("choosing two areas", () => {
  test("adds, ignores a third, and removes", () => {
    expect(toggleFocus([], "faith")).toEqual(["faith"]);
    expect(toggleFocus(["faith"], "career")).toEqual(["faith", "career"]);
    expect(toggleFocus(["faith", "career"], "finances")).toEqual([
      "faith",
      "career",
    ]);
    expect(toggleFocus(["faith", "career"], "faith")).toEqual(["career"]);
  });

  test.each([
    [[], false],
    [["faith"], false],
    [["faith", "faith"], false],
    [["faith", "unknown"], false],
    [["faith", "career", "finances"], false],
    [["faith", "career"], true],
  ])("%j is valid: %s", (focus, valid) => {
    expect(focusSchema.safeParse(focus).success).toBe(valid);
  });

  test("changing an area keeps the goal of the one that stayed", () => {
    const changed = keepChosenGoals({
      ...finished,
      focus: ["finances", "career"],
    });
    expect(changed.goals).toEqual({ finances: "Save more" });
  });
});

describe("goals", () => {
  test.each([
    ["", false],
    ["   \n ", false],
    ["a", true],
    ["a".repeat(300), true],
    ["a".repeat(301), false],
    [`  ${"a".repeat(300)}  `, true],
  ])("checks the length without outer spaces (case %#)", (goal, valid) => {
    expect(goalSchema.safeParse(goal).success).toBe(valid);
  });

  test("removes the outer spaces", () => {
    expect(goalSchema.parse("  Save more ")).toBe("Save more");
  });
});

describe("finished answers", () => {
  const schema = finishedAnswersSchema("2027-01-04");

  test("accepts a full set", () => {
    expect(schema.safeParse(finished).success).toBe(true);
  });

  test("needs a goal for each chosen area", () => {
    const goals = { finances: "Save more" };
    expect(schema.safeParse({ ...finished, goals }).success).toBe(false);
  });

  test.each(["2027-01-03", "2027-01-11", "2027-02-30", "tomorrow"])(
    "rejects the start date %s",
    (startDate) => {
      expect(schema.safeParse({ ...finished, startDate }).success).toBe(false);
    },
  );
});

describe("reading saved answers", () => {
  test("reads back what was saved", () => {
    expect(parseSavedAnswers(JSON.stringify(finished))).toEqual(finished);
  });

  test.each([null, "", "not json", "null", "[]", "42"])(
    "treats %j as nothing saved",
    (saved) => {
      expect(parseSavedAnswers(saved)).toEqual(EMPTY_ANSWERS);
    },
  );

  test("drops only the part that is not valid", () => {
    const saved = JSON.stringify({ ...finished, focus: ["faith", "faith"] });
    expect(parseSavedAnswers(saved)).toEqual({ ...finished, focus: [] });
  });
});

describe("the first unfinished screen", () => {
  test.each<[string, Partial<Answers>]>([
    ["/rate", { scores: null }],
    ["/focus", { focus: ["finances"] }],
    ["/goals", { goals: { finances: "Save more", wellbeing: "  " } }],
    ["/start", { startDate: null }],
    ["/calendar", {}],
  ])("is %s", (screen, change) => {
    expect(firstUnfinishedScreen({ ...finished, ...change })).toBe(screen);
  });

  test("allows going back but not skipping ahead", () => {
    const halfway = { ...finished, goals: {} };
    expect(isTooEarly("/rate", halfway)).toBe(false);
    expect(isTooEarly("/goals", halfway)).toBe(false);
    expect(isTooEarly("/start", halfway)).toBe(true);
  });
});
