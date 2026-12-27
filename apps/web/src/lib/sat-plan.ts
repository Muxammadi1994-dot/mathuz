/** The accelerated SAT plan: what to do on every day until the exam. Pure functions. */

/** Share of a skill in the 44 questions of the test (approximate, by the published domain ranges). */
export const SAT_SKILL_WEIGHT: Record<string, number> = {
  'sat-alg-linear-eq-1': 3,
  'sat-alg-linear-func': 3.5,
  'sat-alg-linear-eq-2': 3,
  'sat-alg-systems': 3,
  'sat-alg-inequalities': 2,
  'sat-adv-equivalent': 4,
  'sat-adv-nonlinear-eq': 5,
  'sat-adv-nonlinear-func': 6,
  'sat-psda-ratios': 1.5,
  'sat-psda-percent': 1.2,
  'sat-psda-one-var': 1.2,
  'sat-psda-two-var': 1.2,
  'sat-psda-probability': 0.8,
  'sat-psda-inference': 0.6,
  'sat-psda-claims': 0.4,
  'sat-geo-area-volume': 1.6,
  'sat-geo-lines-angles': 2,
  'sat-geo-right-trig': 1.8,
  'sat-geo-circles': 1.6,
};
export const SAT_SKILL_IDS = Object.keys(SAT_SKILL_WEIGHT);

/** Test dates announced by the College Board (math + reading, international), with the regular registration deadline. */
export const SAT_DATES: { on: string; registerBy: string }[] = [
  { on: '2027-03-06', registerBy: '2027-02-19' },
  { on: '2027-05-01', registerBy: '2027-04-16' },
  { on: '2027-06-05', registerBy: '2027-05-21' },
];

export type SatDayKind = 'skill' | 'mock' | 'fix' | 'light';

export interface SatDay {
  /** 1-based */
  day: number;
  /** YYYY-MM-DD */
  date: string;
  kind: SatDayKind;
  skillIds: string[];
  /** new words to learn on this day */
  words: number;
  /** number of the mock test in the plan */
  mock?: number;
  /** practice questions to solve */
  questions: number;
}

export interface SatPlan {
  /** calendar weeks covered (at most 12) */
  weeks: number;
  days: SatDay[];
  /** days until the exam from the start of the plan */
  daysLeft: number;
  /** less than three weeks: only the essentials fit */
  tight: boolean;
}

const DAY = 24 * 60 * 60 * 1000;
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** How many mock tests fit into a plan. */
export const mocksFor = (days: number) => (days >= 70 ? 8 : days >= 42 ? 6 : days >= 21 ? 4 : 2);

export function buildSatPlan(input: {
  start: string;
  exam: string;
  minutesPerDay: number;
  /** pKnown 0..1 per skill; missing = not studied yet */
  mastery: Record<string, number>;
  /** words not learned yet */
  wordsLeft: number;
}): SatPlan {
  const start = Date.parse(input.start);
  const daysLeft = Math.max(1, Math.round((Date.parse(input.exam) - start) / DAY));
  // an exam further away than 12 weeks: the plan covers the first 12 weeks
  const n = Math.min(84, daysLeft);
  const weeks = Math.ceil(n / 7);

  // mock tests: the first on day 1 (where am I now?), the last a few days before the exam
  const mocks = n < 3 ? 1 : mocksFor(n);
  const last = Math.max(0, n - 4);
  const mockDays = new Map<number, number>();
  for (let k = 0; k < mocks; k++) {
    const d = mocks === 1 ? 0 : Math.round((k * last) / (mocks - 1));
    if (!mockDays.has(d)) mockDays.set(d, mockDays.size + 1);
  }

  const kinds: SatDayKind[] = Array.from({ length: n }, (_, d) => {
    if (mockDays.has(d)) return 'mock';
    if (d >= n - 2) return 'light';
    if (mockDays.has(d - 1)) return 'fix';
    return 'skill';
  });

  // skill slots: the weight on the exam × what is not known yet
  const perDay = input.minutesPerDay >= 90 ? 3 : input.minutesPerDay >= 45 ? 2 : 1;
  const slots = kinds.filter((k) => k === 'skill').length * perDay;
  const need = SAT_SKILL_IDS.map((id) => ({
    id,
    w: SAT_SKILL_WEIGHT[id]! * (1.15 - Math.min(1, Math.max(0, input.mastery[id] ?? 0))),
    given: 0,
  }));
  const total = need.reduce((a, x) => a + x.w, 0);
  // first every skill once, in the order of the course (the most valuable ones if there is no time for all) …
  const order = [...need]
    .sort((a, b) => b.w - a.w)
    .slice(0, slots)
    .sort((a, b) => SAT_SKILL_IDS.indexOf(a.id) - SAT_SKILL_IDS.indexOf(b.id))
    .map((x) => {
      x.given = 1;
      return x.id;
    });
  // … then the one with the largest shortage; never the same skill twice in a row
  while (order.length < slots) {
    const recent = order.slice(-Math.max(2, perDay));
    let best = need[0]!;
    let gap = -Infinity;
    for (const x of need) {
      const g = (x.w / total) * slots - x.given;
      if (!recent.includes(x.id) && g > gap) {
        gap = g;
        best = x;
      }
    }
    best.given++;
    order.push(best.id);
  }

  const wordDays = Math.max(1, Math.ceil(n * 0.7));
  const words = Math.min(30, Math.max(5, Math.ceil(input.wordsLeft / wordDays)));
  let left = input.wordsLeft;
  let s = 0;
  const days = kinds.map((kind, d): SatDay => {
    const w = kind === 'mock' || kind === 'light' ? 0 : Math.min(left, words);
    left -= w;
    const skillIds = kind === 'skill' ? order.slice(s, s + perDay) : [];
    s += skillIds.length;
    return {
      day: d + 1,
      date: iso(start + d * DAY),
      kind,
      skillIds,
      words: w,
      questions:
        kind === 'mock'
          ? 44
          : kind === 'light'
            ? 8
            : Math.max(8, Math.round(input.minutesPerDay / 4)),
      ...(mockDays.has(d) ? { mock: mockDays.get(d)! } : {}),
    };
  });
  return { weeks, days, daysLeft, tight: daysLeft < 21 };
}
