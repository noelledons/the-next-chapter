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
    "Find direction when life feels unclear. Look at five areas of your life, choose two to grow in, and take one small step a day for 30 days.",
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html lang="en-GB" className={`${gloock.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;
