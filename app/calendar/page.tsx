import type { Metadata } from "next";
import { SavedAnswers } from "@/components/SavedAnswers/SavedAnswers";
import { SetupScreen } from "@/components/SetupScreen/SetupScreen";

const heading = "Your answers are saved on this device";

export const metadata: Metadata = { title: heading };

const Calendar = () => {
  return (
    <SetupScreen heading={heading}>
      <SavedAnswers />
    </SetupScreen>
  );
};

export default Calendar;
