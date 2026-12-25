import Link from "next/link";
import type { ReactNode } from "react";

// `children` is whatever belongs on the right: a link, the progress bars or nothing.
export const Header = ({ children }: { children?: ReactNode }) => {
  return (
    <header className="page-gutter relative z-10 flex min-h-[68px] flex-wrap items-center justify-between gap-x-6 py-3">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center font-display text-[22px] text-burgundy-dark"
      >
        The Next Chapter
      </Link>
      {children}
    </header>
  );
};
