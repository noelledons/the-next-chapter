"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/Button/Button";
import { Problem } from "@/components/Problem/Problem";
import {
  GOAL_MAX_LENGTH,
  isGoalFinished,
  sortByScore,
  type Answers,
} from "@/lib/answers";
import type { Area, AreaId } from "@/lib/areas";
import { updateAnswers, useAnswersFor } from "@/lib/use-answers";

const goalFieldId = (id: AreaId) => `goal-${id}`;

// "finances", or "faith and spirituality"
const nameInSentence = (area: Area) =>
  area.name.toLowerCase().replace("&", "and");

// Removes the spaces at the start and end of each goal.
const trimGoals = (answers: Answers): Answers => {
  const goals = { ...answers.goals };
  for (const id of answers.focus) goals[id] = goals[id]?.trim();
  return { ...answers, goals };
};

export const GoalsEditor = () => {
  const router = useRouter();
  const answers = useAnswersFor("/goals");
  const [triedToContinue, setTriedToContinue] = useState(false);

  if (!answers?.scores) return null;

  const { scores, focus, goals } = answers;
  const chosenAreas = sortByScore(scores).filter((area) =>
    focus.includes(area.id),
  );

  const handleContinue = () => {
    const firstMissing = chosenAreas.find(
      (area) => !isGoalFinished(goals[area.id]),
    );
    if (firstMissing) {
      flushSync(() => setTriedToContinue(true));
      document.getElementById(goalFieldId(firstMissing.id))?.focus();
      return;
    }
    setTriedToContinue(false);
    updateAnswers(trimGoals);
    router.push("/start");
  };

  return (
    <>
      <div className="grid gap-7 lg:grid-cols-2 lg:gap-10">
        {chosenAreas.map((area) => (
          <GoalField
            key={area.id}
            area={area}
            score={scores[area.id]}
            goal={goals[area.id] ?? ""}
            showProblem={triedToContinue && !isGoalFinished(goals[area.id])}
            onChange={(goal) =>
              updateAnswers((current) => ({
                ...current,
                goals: { ...current.goals, [area.id]: goal },
              }))
            }
          />
        ))}
      </div>
      <div>
        <Button onClick={handleContinue}>Continue</Button>
      </div>
    </>
  );
};

type GoalFieldProps = {
  area: Area;
  score: number;
  goal: string;
  showProblem: boolean;
  onChange: (goal: string) => void;
};

const GoalField = ({
  area,
  score,
  goal,
  showProblem,
  onChange,
}: GoalFieldProps) => {
  const fieldId = goalFieldId(area.id);
  const problemId = `${fieldId}-problem`;

  return (
    <section className="flex flex-col gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="font-display text-section-heading">{area.name}</h2>
        <p className="text-[15px] text-ink-quiet">You scored it {score}</p>
      </div>
      <label htmlFor={fieldId} className="font-semibold">
        What would you like to change about your {nameInSentence(area)}?
      </label>
      {showProblem ? (
        <Problem id={problemId}>
          Write a sentence or two about your {nameInSentence(area)} to continue.
        </Problem>
      ) : null}
      <textarea
        id={fieldId}
        rows={5}
        maxLength={GOAL_MAX_LENGTH}
        value={goal}
        onChange={(event) => onChange(event.target.value)}
        aria-required="true"
        aria-invalid={showProblem}
        aria-describedby={showProblem ? problemId : undefined}
        className="block w-full resize-y rounded-card border-[1.5px] border-field-border bg-page p-3.5"
      />
    </section>
  );
};
