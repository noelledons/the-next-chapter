"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/Button/Button";
import { ToggleCard } from "@/components/ToggleCard/ToggleCard";
import {
  longDate,
  resolveStartDate,
  shortDate,
  startWindow,
  weekdayName,
} from "@/lib/dates";
import { updateAnswers, useAnswersFor, useToday } from "@/lib/use-answers";

export const StartDatePicker = () => {
  const router = useRouter();
  const answers = useAnswersFor("/start");
  const today = useToday();

  if (answers === null || today === null) return null;

  const chosen = resolveStartDate(answers.startDate, today);

  const saveStartDate = (startDate: string) => {
    updateAnswers((current) => ({ ...current, startDate }));
  };

  return (
    <>
      <div className="grid gap-2 lg:grid-cols-7">
        {startWindow(today).map((date) => (
          <ToggleCard
            key={date}
            pressed={date === chosen}
            onClick={() => saveStartDate(date)}
            className="flex min-h-[54px] items-center justify-between gap-2 px-[18px] py-2 lg:min-h-[120px] lg:flex-col lg:items-start lg:px-3 lg:py-4 xl:px-4"
          >
            <span className="font-bold">
              {date === today ? "Today" : weekdayName(date)}
            </span>
            <span>{shortDate(date)}</span>
          </ToggleCard>
        ))}
      </div>
      <p role="status">
        Day 1 is {chosen === today ? "today, " : ""}
        {longDate(chosen)}.
      </p>
      <div>
        <Button
          onClick={() => {
            // Saves today if no other day was tapped.
            saveStartDate(chosen);
            router.push("/calendar");
          }}
        >
          Create my calendar
        </Button>
      </div>
    </>
  );
};
