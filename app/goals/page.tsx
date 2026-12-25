import type { Metadata } from "next";
import { GoalsEditor } from "@/components/goals-editor";
import { SetupScreen } from "@/components/setup-screen";

const heading = "How do you want to grow?";

export const metadata: Metadata = { title: heading };

export default function GoalsPage() {
  return (
    <SetupScreen
      step={3}
      heading={heading}
      text="Write it in your own words. A sentence or two is enough to build your first steps."
    >
      <GoalsEditor />
    </SetupScreen>
  );
}
