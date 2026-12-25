import type { Metadata } from "next";
import { GoalsEditor } from "@/components/GoalsEditor/GoalsEditor";
import { SetupScreen } from "@/components/SetupScreen/SetupScreen";

const heading = "How do you want to grow?";

export const metadata: Metadata = { title: heading };

const Goals = () => {
  return (
    <SetupScreen
      step={3}
      heading={heading}
      text="Write it in your own words. A sentence or two is enough to build your first steps."
    >
      <GoalsEditor />
    </SetupScreen>
  );
};

export default Goals;
