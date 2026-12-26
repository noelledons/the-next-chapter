import Link from "next/link";
import type { ComponentProps } from "react";
import { mainButtonClass } from "@/components/Button/Button";

// Looks like a button but is a link, because all it does is open another page.
export const ButtonLink = ({
  href,
  children,
}: Pick<ComponentProps<typeof Link>, "href" | "children">) => {
  return (
    <Link href={href} className={mainButtonClass}>
      {children}
    </Link>
  );
};
