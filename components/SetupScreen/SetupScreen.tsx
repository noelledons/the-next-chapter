import type { ReactNode } from "react";
import { Header } from "@/components/Header/Header";
import { Progress, type Step } from "@/components/Progress/Progress";

type SetupScreenProps = {
  heading: string;
  text?: string;
  step?: Step;
  children?: ReactNode;
};

// The shared frame for every screen on a white background.
export const SetupScreen = ({
  heading,
  text,
  step,
  children,
}: SetupScreenProps) => {
  return (
    <>
      <Header>{step ? <Progress current={step} /> : null}</Header>
      <main className="page-gutter flex flex-col gap-7 pt-[clamp(20px,4vw,48px)] pb-12">
        <div>
          <h1 className="font-display text-page-heading text-balance">
            {heading}
          </h1>
          {text ? (
            <p className="mt-3 max-w-[60ch] text-ink-quiet">{text}</p>
          ) : null}
        </div>
        {children}
      </main>
    </>
  );
};
