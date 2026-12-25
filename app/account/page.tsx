import type { Metadata } from "next";
import { SetupScreen } from "@/components/setup-screen";

export const metadata: Metadata = { title: "Coming next" };

// Placeholder until stage 2.
export default function AccountPage() {
  return <SetupScreen heading="Coming next" />;
}
