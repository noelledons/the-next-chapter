import type { Metadata } from "next";
import { SetupScreen } from "@/components/setup-screen";
import { StartDatePicker } from "@/components/start-date-picker";

const heading = "When do you want to start?";

export const metadata: Metadata = { title: heading };

export default function StartPage() {
  return (
    <SetupScreen step={4} heading={heading} text="Pick a day in the next week.">
      <StartDatePicker />
    </SetupScreen>
  );
}
