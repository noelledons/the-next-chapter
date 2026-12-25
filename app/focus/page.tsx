import type { Metadata } from "next";
import { FocusPicker } from "@/components/focus-picker";
import { SetupScreen } from "@/components/setup-screen";

const heading = "Pick two areas to focus on";

export const metadata: Metadata = { title: heading };

export default function FocusPage() {
  return (
    <SetupScreen
      step={2}
      heading={heading}
      text="These get your attention for the next 30 days. Your lowest scores are at the top, but the choice is yours."
    >
      <FocusPicker />
    </SetupScreen>
  );
}
