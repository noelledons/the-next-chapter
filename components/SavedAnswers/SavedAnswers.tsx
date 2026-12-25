"use client";

import { Button } from "@/components/Button/Button";
import { clearAnswers, useAnswersFor } from "@/lib/use-answers";

export const SavedAnswers = () => {
  // Once the answers are cleared, this also sends the person back to /rate.
  const answers = useAnswersFor("/calendar");

  if (answers === null) return null;

  return (
    <div>
      <Button onClick={clearAnswers}>Clear my answers</Button>
    </div>
  );
};
