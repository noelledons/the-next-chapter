export const PathIllustration = ({ className }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 780 520"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="A woman walking along a path that rises from the pages of an open book towards the sun"
    >
      <rect width="780" height="520" fill="#f6bfd0" />
      <circle cx="545" cy="180" r="98" fill="#fff4f7" />
      <path
        d="M0 270C140 210 250 262 390 238s220-60 390-16v298H0z"
        fill="#eb93ad"
      />
      <path
        d="M0 336c130-52 250-14 390-36s240-34 390-10v230H0z"
        fill="#c4476f"
      />
      <path
        d="M0 400c120-40 240-24 390-34s240-26 390-6v160H0z"
        fill="#7a1233"
      />
      <path
        d="M560 284c-52 12-14 26 22 36s26 32-52 50-128 42-106 76h132c-26-32 10-48 74-70s64-52 4-68-58-16-46-24z"
        fill="#fff4f7"
      />
      <path
        d="M0 476c130-26 260-22 390 14 130-36 260-40 390-14v44H0z"
        fill="#4a0a20"
      />
      <path
        d="M390 488C310 432 180 424 60 446l-22 54c140-18 262-12 352 18zM390 488C470 432 600 424 720 446l22 54c-140-18-262-12-352 18z"
        fill="#fff4f7"
      />
      <path
        d="M390 488c-28-22-62-36-104-46 44 22 78 42 104 76 26-34 60-54 104-76-42 10-76 24-104 46z"
        fill="#e9c3cf"
      />
      <path
        d="M106 456c60-7 118-6 172 6M100 472c64-7 126-5 184 8"
        stroke="#c4476f"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity=".6"
      />
      <g transform="translate(494 322)">
        <path d="M-9 62l-7 42h9l9-40zM5 62l10 38h9L15 60z" fill="#2f0815" />
        <path
          d="M-4 14C-18 18-20 44-24 72c16 8 36 8 50 0C22 46 20 18 8 14z"
          fill="#f7a8bf"
        />
        <path
          d="M8 14C2 30 4 54 8 77c8-1 14-3 18-5C22 46 20 18 8 14z"
          fill="#de7896"
        />
        <path
          d="M-10 20c-14 12-16 26-10 40l6-3c-3-12 0-20 8-28zM12 20c12 10 18 22 16 36l-7-1c0-12-5-20-13-26z"
          fill="#ee8fab"
        />
        <circle cx="2" cy="2" r="12" fill="#7b4030" />
        <path
          d="M-11 4C-12-14 14-16 15 2c0 8-4 12-12 12S-10 12-11 4z"
          fill="#2f0815"
        />
        <circle cy="-14" r="7" fill="#2f0815" />
      </g>
    </svg>
  );
};
