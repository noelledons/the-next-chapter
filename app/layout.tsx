import type { Metadata } from "next";
import { Figtree, Gloock } from "next/font/google";
import "./globals.css";

const gloock = Gloock({
  variable: "--font-gloock",
  subsets: ["latin"],
  weight: "400",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "The Next Chapter",
    template: "%s | The Next Chapter",
  },
  description:
    "Rate how life is going, choose two areas to grow in, and lay the foundations one day at a time for 30 days.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${gloock.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
