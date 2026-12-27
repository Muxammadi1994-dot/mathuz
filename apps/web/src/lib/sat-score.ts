/**
 * Digital SAT Math-style mock test: two 22-question modules (35 min each); module 2 is routed to a harder or
 * easier version depending on module 1 performance. The scaled score (200–800) is an ESTIMATE.
 */
export const SAT_MODULE_QUESTIONS = 22;
export const SAT_MODULE_MINUTES = 35;
/** Module-1 correct answers needed to be routed to the harder module 2. */
export const SAT_ROUTING_THRESHOLD = 14;
export const SAT_QUESTIONS = 2 * SAT_MODULE_QUESTIONS;
/** Average time for one question, seconds. */
export const SAT_SECONDS_PER_QUESTION = Math.round((2 * SAT_MODULE_MINUTES * 60) / SAT_QUESTIONS);

export type SatRoute = 'hard' | 'easy';

export function routeModule2(module1Correct: number): SatRoute {
  return module1Correct >= SAT_ROUTING_THRESHOLD ? 'hard' : 'easy';
}

/**
 * The digital test has no published conversion table. The nearest official source is the paper form of the
 * practice tests: 54 questions, a lower and an upper section score for every raw score. Below is the average
 * of five of them (practice tests 4, 5, 7, 10 and 11), index = raw score 0..54.
 */
const PAPER: [low: number, high: number][] = [
  [200, 200],
  [206, 214],
  [206, 216],
  [206, 222],
  [208, 230],
  [210, 240],
  [216, 252],
  [226, 266],
  [236, 288],
  [254, 306],
  [274, 324],
  [294, 340],
  [312, 350],
  [322, 360],
  [332, 370],
  [340, 378],
  [348, 386],
  [354, 392],
  [360, 398],
  [370, 408],
  [376, 414],
  [384, 422],
  [388, 426],
  [398, 436],
  [406, 444],
  [416, 454],
  [426, 464],
  [436, 474],
  [446, 484],
  [458, 500],
  [470, 512],
  [480, 522],
  [492, 534],
  [496, 550],
  [510, 564],
  [520, 574],
  [534, 588],
  [544, 598],
  [554, 608],
  [564, 618],
  [578, 632],
  [590, 644],
  [604, 658],
  [614, 668],
  [630, 684],
  [646, 700],
  [660, 714],
  [678, 732],
  [696, 750],
  [712, 766],
  [732, 776],
  [750, 786],
  [768, 798],
  [780, 800],
  [794, 800],
];

const round10 = (x: number) => Math.max(200, Math.min(800, Math.round(x / 10) * 10));

/** Estimated range and middle for a pair of modules. */
export function estimateSatRange(
  module1Correct: number,
  module2Correct: number,
  route: SatRoute,
): { low: number; high: number; mid: number } {
  const raw = Math.max(0, Math.min(SAT_QUESTIONS, module1Correct + module2Correct));
  const x = (raw * (PAPER.length - 1)) / SAT_QUESTIONS;
  const i = Math.min(PAPER.length - 2, Math.floor(x));
  const at = (k: 0 | 1) => PAPER[i]![k] + (x - i) * (PAPER[i + 1]![k] - PAPER[i]![k]);
  // the same number of right answers is worth less in the easier module (how much is not published)
  const less = route === 'easy' ? 40 * (module2Correct / SAT_MODULE_QUESTIONS) ** 2 : 0;
  const cap = route === 'easy' ? 650 : 800;
  const [low, high] = [Math.min(cap, at(0) - less), Math.min(cap, at(1) - less)];
  return { low: round10(low), high: round10(high), mid: round10((low + high) / 2) };
}

/** Estimated scaled score: the middle of the range. */
export function estimateSatScore(
  module1Correct: number,
  module2Correct: number,
  route: SatRoute,
): number {
  return estimateSatRange(module1Correct, module2Correct, route).mid;
}

/** Right answers of 44 (with the harder module 2) that reach a target even by the lower estimate. */
export function rawForTarget(target: number): number {
  for (let raw = 0; raw <= SAT_QUESTIONS; raw++) {
    const m1 = Math.ceil(raw / 2);
    if (estimateSatRange(m1, raw - m1, 'hard').low >= target) return raw;
  }
  return SAT_QUESTIONS;
}

/** What is missing to the target after a mock test. */
export function distanceTo(target: number, raw: number) {
  const need = rawForTarget(target);
  return { need, missing: Math.max(0, need - raw), errorsAllowed: SAT_QUESTIONS - need };
}
