import type { ReactNode } from "react";

// Explains what is missing. Point the field's aria-describedby at the same id,
// so a screen reader reads this out when focus moves to the field.
export const Problem = ({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) => {
  return (
    <p id={id} className="font-semibold text-burgundy">
      {children}
    </p>
  );
};
