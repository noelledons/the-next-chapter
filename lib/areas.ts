// The five areas, in their usual order. Every screen reads from this list,
// so a name or description only ever needs changing here.
export const AREAS = [
  {
    id: "career",
    name: "Career",
    description: "Work, purpose and progress",
  },
  {
    id: "wellbeing",
    name: "Wellbeing",
    description: "Body, mind, rest and energy",
  },
  {
    id: "faith",
    name: "Faith & Spirituality",
    description: "Belief, meaning and inner peace",
  },
  {
    id: "relationships",
    name: "Relationships",
    description: "Love, family and friendships",
  },
  {
    id: "finances",
    name: "Finances",
    description: "Money, security and freedom",
  },
] as const;

export type Area = (typeof AREAS)[number];

// "career" | "wellbeing" | "faith" | "relationships" | "finances"
export type AreaId = Area["id"];
