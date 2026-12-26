const STEPS = [1, 2, 3, 4] as const;

export type Step = (typeof STEPS)[number];

export const Progress = ({ current }: { current: Step }) => {
  return (
    <div className="flex items-center gap-3">
      {/* Hidden from screen readers, because the text beside it says the same thing. */}
      <div aria-hidden="true" className="flex gap-1">
        {STEPS.map((step) => (
          <span
            key={step}
            className={`h-1.5 w-[50px] rounded-full ${
              step <= current ? "bg-burgundy" : "bg-pink"
            }`}
          />
        ))}
      </div>
      <p className="text-[14px] text-ink-quiet">
        {current} of {STEPS.length}
      </p>
    </div>
  );
};
