/** Open pages for teachers: sample questions shown before signing up (all of them multiple choice). */
export const ATT_SAMPLES = [
  'att-2026-autumn-024',
  'att-2026-autumn-014',
  'att-2026-autumn-017',
  'att-2026-spring-030',
  'att-methodics-h3',
];
export const SAT_SAMPLES = [
  'sat-geo-circles-m10',
  'sat-psda-percent-h12',
  'sat-adv-equivalent-h6',
  'sat-psda-inference-h13',
];

/** Where a visitor of an open page goes after signing up (?next=…): only these sections. */
export const AFTER_SIGN_UP = {
  attestatsiya: '/attestatsiya',
  sat: '/sat',
};
export type LandingId = keyof typeof AFTER_SIGN_UP;
export const landingId = (x: unknown): LandingId | undefined =>
  typeof x === 'string' && Object.hasOwn(AFTER_SIGN_UP, x) ? (x as LandingId) : undefined;
