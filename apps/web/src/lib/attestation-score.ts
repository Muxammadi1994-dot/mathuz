/** Category scores of the teachers' attestation (100-point scale). Safe for client components. */
export const POINTS_PER_QUESTION = 2;

export const CATEGORIES = [
  { id: 'second', min: 60 },
  { id: 'first', min: 70 },
  { id: 'highest', min: 80 },
] as const;
export type CategoryId = (typeof CATEGORIES)[number]['id'];

export const categoryFor = (score: number): CategoryId | null =>
  [...CATEGORIES].reverse().find((c) => score >= c.min)?.id ?? null;

/** How many of the 50 answers must be right for a score. */
export const answersNeeded = (score: number) => Math.ceil(score / POINTS_PER_QUESTION);
