import type { ReactNode } from "react";

type ToggleCardProps = {
  pressed: boolean;
  onClick: () => void;
  className: string;
  describedBy?: string;
  children: ReactNode;
};

// A button that stays on or off. aria-pressed tells screen readers which it is.
export const ToggleCard = ({
  pressed,
  onClick,
  className,
  describedBy,
  children,
}: ToggleCardProps) => {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-describedby={describedBy}
      onClick={onClick}
      className={`cursor-pointer rounded-card border-[1.5px] text-left ${
        pressed
          ? "border-burgundy bg-burgundy text-white"
          : "border-card-border bg-page text-ink"
      } ${className}`}
    >
      {children}
    </button>
  );
};
