import { z } from "zod";
import { AREAS, type Area, type AreaId } from "@/lib/areas";
import { isInStartWindow } from "@/lib/dates";

// The rules for someone's answers. Nothing in this file touches the browser or
// React, so the server can use the same rules later.

export const FOCUS_COUNT = 2;
export const GOAL_MAX_LENGTH = 300;

const areaIdSchema = z.enum(AREAS.map((area) => area.id));

export const scoreSchema = z.number().int().min(1).max(10);

// A record with an enum key needs every area to be there.
export const scoresSchema = z.record(areaIdSchema, scoreSchema);

const differentAreasSchema = z
  .array(areaIdSchema)
  .refine((ids) => new Set(ids).size === ids.length, "Areas must be different");

export const focusSchema = differentAreasSchema.length(FOCUS_COUNT);

// trim() runs first, so a goal made only of spaces counts as empty.
export const goalSchema = z.string().trim().min(1).max(GOAL_MAX_LENGTH);

const dateSchema = z.iso.date();

// A finished set of answers. `today` is passed in because it depends on where
// the person is, and the server's own date may be different.
export const finishedAnswersSchema = (today: string) => {
  return z
    .object({
      scores: scoresSchema,
      focus: focusSchema,
      goals: z.partialRecord(areaIdSchema, goalSchema),
      startDate: dateSchema.refine(
        (date) => isInStartWindow(date, today),
        "Start date must be from today to six days ahead",
      ),
    })
    .refine(({ focus, goals }) => focus.every((id) => goals[id]), {
      message: "Each chosen area needs a goal",
      path: ["goals"],
    });
};

// Answers that may be half finished, as kept in the browser. If one part is not
// valid, .catch() replaces only that part and keeps the rest.
const savedAnswersSchema = z.object({
  scores: scoresSchema.nullable().catch(null),
  focus: differentAreasSchema.max(FOCUS_COUNT).catch([]),
  goals: z
    .partialRecord(areaIdSchema, z.string().max(GOAL_MAX_LENGTH))
    .catch({}),
  startDate: dateSchema.nullable().catch(null),
});

export type Answers = z.infer<typeof savedAnswersSchema>;
export type Scores = z.infer<typeof scoresSchema>;

export const EMPTY_ANSWERS: Answers = {
  scores: null,
  focus: [],
  goals: {},
  startDate: null,
};

export const parseSavedAnswers = (saved: string | null): Answers => {
  if (saved === null) return EMPTY_ANSWERS;
  try {
    const result = savedAnswersSchema.safeParse(JSON.parse(saved));
    return result.success ? result.data : EMPTY_ANSWERS;
  } catch {
    return EMPTY_ANSWERS; // not JSON
  }
};

// Lowest score first. sort() leaves equal scores in their original order.
export const sortByScore = (scores: Scores): Area[] => {
  return [...AREAS].sort((a, b) => scores[a.id] - scores[b.id]);
};

// Removes a chosen area, or adds a new one if there is still room.
export const toggleFocus = (focus: AreaId[], id: AreaId): AreaId[] => {
  if (focus.includes(id)) return focus.filter((chosen) => chosen !== id);
  if (focus.length >= FOCUS_COUNT) return focus;
  return [...focus, id];
};

// Drops the goals of areas that are no longer chosen.
export const keepChosenGoals = (answers: Answers): Answers => {
  const goals: Answers["goals"] = {};
  for (const id of answers.focus) {
    if (answers.goals[id] !== undefined) goals[id] = answers.goals[id];
  }
  return { ...answers, goals };
};

export const isGoalFinished = (goal: string | undefined): boolean => {
  return goalSchema.safeParse(goal).success;
};

export const SCREENS = [
  "/rate",
  "/focus",
  "/goals",
  "/start",
  "/calendar",
] as const;

export type Screen = (typeof SCREENS)[number];

// The furthest screen someone may open: the first one that is not finished.
export const firstUnfinishedScreen = (answers: Answers): Screen => {
  if (answers.scores === null) return "/rate";
  if (!focusSchema.safeParse(answers.focus).success) return "/focus";
  if (!answers.focus.every((id) => isGoalFinished(answers.goals[id]))) {
    return "/goals";
  }
  if (answers.startDate === null) return "/start";
  return "/calendar";
};

export const isTooEarly = (screen: Screen, answers: Answers): boolean => {
  return (
    SCREENS.indexOf(screen) > SCREENS.indexOf(firstUnfinishedScreen(answers))
  );
};
