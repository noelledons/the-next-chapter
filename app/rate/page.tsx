import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { ScoreSliders } from "@/components/score-sliders";
import { SetupScreen } from "@/components/setup-screen";

const heading = "How is each part of your life going?";

export const metadata: Metadata = { title: heading };

export default function RatePage() {
  return (
    <SetupScreen
      step={1}
      heading={heading}
      text="Slide to a number from 1 to 10. This is how it feels to you, not how it looks to anyone else."
    >
      <ScoreSliders />
      <div>
        <ButtonLink href="/focus">Choose my two areas</ButtonLink>
      </div>
    </SetupScreen>
  );
}
