import type { Metadata } from "next";
import { ScoreSliders } from "@/components/ScoreSliders/ScoreSliders";
import { SetupScreen } from "@/components/SetupScreen/SetupScreen";

const heading = "How is each part of your life going?";

export const metadata: Metadata = { title: heading };

const Rate = () => {
  return (
    <SetupScreen
      step={1}
      heading={heading}
      text="Slide to a number from 1 to 10. This is how it feels to you, not how it looks to anyone else."
    >
      <ScoreSliders />
    </SetupScreen>
  );
};

export default Rate;
