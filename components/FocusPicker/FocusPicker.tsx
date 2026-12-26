"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/Button/Button";
import { Problem } from "@/components/Problem/Problem";
import { ToggleCard } from "@/components/ToggleCard/ToggleCard";
import {
  FOCUS_COUNT,
  keepChosenGoals,
  sortByScore,
  toggleFocus,
} from "@/lib/answers";
import { updateAnswers, useAnswersFor } from "@/lib/use-answers";

const PROBLEM_ID = "focus-problem";

export const FocusPicker = () => {
  const router = useRouter();
  const answers = useAnswersFor("/focus");
  const listRef = useRef<HTMLDivElement>(null);
  const [triedToContinue, setTriedToContinue] = useState(false);

  if (!answers?.scores) return null;

  const { scores, focus } = answers;
  const missing = FOCUS_COUNT - focus.length;
  const showProblem = triedToContinue && missing > 0;

  const handleContinue = () => {
    if (missing > 0) {
      // flushSync puts the message on the page before focus moves, so a screen
      // reader finds it when it reads out the button.
      flushSync(() => setTriedToContinue(true));
      listRef.current
        ?.querySelector<HTMLButtonElement>('[aria-pressed="false"]')
        ?.focus();
      return;
    }
    setTriedToContinue(false);
    updateAnswers(keepChosenGoals);
    router.push("/goals");
  };

  return (
    <>
      <div ref={listRef} className="flex max-w-[820px] flex-col gap-2">
        {showProblem ? (
          <Problem id={PROBLEM_ID}>
            {missing === 1
              ? "Choose one more area to continue."
              : "Choose two areas to continue."}
          </Problem>
        ) : null}
        {sortByScore(scores).map((area) => {
          const pressed = focus.includes(area.id);
          return (
            <ToggleCard
              key={area.id}
              pressed={pressed}
              describedBy={showProblem ? PROBLEM_ID : undefined}
              onClick={() =>
                updateAnswers((current) => ({
                  ...current,
                  focus: toggleFocus(current.focus, area.id),
                }))
              }
              className="grid min-h-16 grid-cols-[5fr_4fr_24px] items-center gap-2.5 min-[360px]:gap-4 px-[18px] py-2 font-bold"
            >
              <span className="leading-[1.3]">{area.name}</span>
              <ScoreBar score={scores[area.id]} pressed={pressed} />
              <span className="text-right">{scores[area.id]}</span>
            </ToggleCard>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
        <Button onClick={handleContinue}>Continue</Button>
        {/* role="status" makes screen readers read the count when it changes. */}
        <p role="status" className="text-[16px] text-ink-quiet">
          {focus.length} of {FOCUS_COUNT} chosen
          {missing === 0 ? ". Tap one to swap it." : null}
        </p>
      </div>
    </>
  );
};

const ScoreBar = ({ score, pressed }: { score: number; pressed: boolean }) => {
  return (
    <span
      aria-hidden="true"
      className={`h-3 overflow-hidden rounded-full ${
        pressed ? "bg-selected-track" : "bg-pink"
      }`}
    >
      <span
        className={`block h-full rounded-full ${
          pressed ? "bg-white" : "bg-burgundy"
        }`}
        style={{ width: `${score * 10}%` }}
      />
    </span>
  );
};
