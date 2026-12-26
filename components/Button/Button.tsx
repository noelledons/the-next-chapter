import type { ReactNode } from "react";

export const mainButtonClass =
  "inline-flex min-h-[52px] items-center rounded-full bg-burgundy px-7 text-body font-semibold text-white hover:bg-burgundy-dark motion-safe:transition-colors";

type ButtonProps = {
  onClick: () => void;
  children: ReactNode;
};

// For actions that do something first, such as checking or saving answers.
export const Button = ({ onClick, children }: ButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${mainButtonClass} cursor-pointer`}
    >
      {children}
    </button>
  );
};
