import type { Metadata } from "next";
import { FocusPicker } from "@/components/FocusPicker/FocusPicker";
import { SetupScreen } from "@/components/SetupScreen/SetupScreen";

const heading = "Pick two areas to focus on";

export const metadata: Metadata = { title: heading };

const Focus = () => {
  return (
    <SetupScreen
      step={2}
      heading={heading}
      text="These get your attention for the next 30 days. Your lowest scores are at the top, but the choice is yours."
    >
      <FocusPicker />
    </SetupScreen>
  );
};

export default Focus;
