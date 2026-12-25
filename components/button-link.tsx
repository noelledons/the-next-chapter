import Link from "next/link";
import type { ComponentProps } from "react";

// Looks like a button but is a link, because it takes you to another page.
export function ButtonLink({
  href,
  children,
}: Pick<ComponentProps<typeof Link>, "href" | "children">) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[52px] items-center rounded-full bg-burgundy px-7 text-body font-semibold text-white hover:bg-burgundy-dark motion-safe:transition-colors"
    >
      {children}
    </Link>
  );
}
