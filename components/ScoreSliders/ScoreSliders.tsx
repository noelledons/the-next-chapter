"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/Button/Button";
import type { Scores } from "@/lib/answers";
import { AREAS, type Area } from "@/lib/areas";
import { updateAnswers, useAnswers } from "@/lib/use-answers";

const START_SCORES: Scores = {
  career: 5,
  wellbeing: 5,
  faith: 5,
  relationships: 5,
  finances: 5,
};

export const ScoreSliders = () => {
  const router = useRouter();
  // Until something is saved, every slider starts at 5.
  const scores = useAnswers()?.scores ?? START_SCORES;

  const saveScores = (newScores: Scores) => {
    updateAnswers((current) => ({ ...current, scores: newScores }));
  };

  return (
    <>
      <div>
        {AREAS.map((area) => (
          <ScoreRow
            key={area.id}
            area={area}
            score={scores[area.id]}
            onChange={(score) => saveScores({ ...scores, [area.id]: score })}
          />
        ))}
      </div>
      <div>
        <Button
          onClick={() => {
            // Saves the scores even if every slider was left at 5.
            saveScores(scores);
            router.push("/focus");
          }}
        >
          Choose my two areas
        </Button>
      </div>
    </>
  );
};

type ScoreRowProps = {
  area: Area;
  score: number;
  onChange: (score: number) => void;
};

const ScoreRow = ({ area, score, onChange }: ScoreRowProps) => {
  const sliderId = `score-${area.id}`;
  const descriptionId = `${sliderId}-description`;

  return (
    <div className="grid grid-cols-[1fr_auto] gap-x-4 border-t-[1.5px] border-pink py-[18px] lg:grid-cols-[1fr_44px_2fr] lg:gap-x-10">
      <div className="lg:pt-2.5">
        <label
          htmlFor={sliderId}
          className="block text-[19px] leading-[1.3] font-bold"
        >
          {area.name}
        </label>
        <p
          id={descriptionId}
          className="text-[15px] leading-[1.3] text-ink-quiet"
        >
          {area.description}
        </p>
      </div>

      {/* The slider already tells screen readers its value, so this copy is hidden from them. */}
      <span
        aria-hidden="true"
        data-testid={sliderId}
        className="text-right font-display text-[38px] leading-[50px] text-burgundy lg:leading-[56px]"
      >
        {score}
      </span>

      <div className="col-span-2 lg:col-span-1">
        <input
          id={sliderId}
          type="range"
          min={1}
          max={10}
          step={1}
          value={score}
          onChange={(event) => onChange(event.target.valueAsNumber)}
          aria-describedby={descriptionId}
          className="score-slider"
        />
        <div className="flex justify-between text-[14px] text-ink-quiet">
          <span>1, struggling</span>
          <span>10, thriving</span>
        </div>
      </div>
    </div>
  );
};
