import type { Metadata } from "next";
import { SavedAnswers } from "@/components/saved-answers";
import { SetupScreen } from "@/components/setup-screen";

const heading = "Your answers are saved on this device";

export const metadata: Metadata = { title: heading };

export default function AccountPage() {
  return (
    <SetupScreen heading={heading}>
      <SavedAnswers />
    </SetupScreen>
  );
}
