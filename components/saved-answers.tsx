"use client";

import { Button } from "@/components/button";
import { clearAnswers, useAnswersFor } from "@/lib/use-answers";

export function SavedAnswers() {
  // Once the answers are cleared, this also sends the person back to /rate.
  const answers = useAnswersFor("/account");

  if (answers === null) return null;

  return (
    <div>
      <Button onClick={clearAnswers}>Clear my answers</Button>
    </div>
  );
}
