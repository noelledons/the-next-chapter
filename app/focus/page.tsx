import type { Metadata } from "next";
import { SetupScreen } from "@/components/setup-screen";

export const metadata: Metadata = { title: "Coming next" };

// Placeholder until stage 2.
export default function FocusPage() {
  return <SetupScreen step={2} heading="Coming next" />;
}
