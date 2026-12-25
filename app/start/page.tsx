import type { Metadata } from "next";
import { SetupScreen } from "@/components/SetupScreen/SetupScreen";
import { StartDatePicker } from "@/components/StartDatePicker/StartDatePicker";

const heading = "When do you want to start?";

export const metadata: Metadata = { title: heading };

const Start = () => {
  return (
    <SetupScreen step={4} heading={heading} text="Pick a day in the next week.">
      <StartDatePicker />
    </SetupScreen>
  );
};

export default Start;
