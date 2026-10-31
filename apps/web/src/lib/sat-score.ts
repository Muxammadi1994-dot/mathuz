/**
 * Digital SAT Math-style mock test: two 22-question modules (35 min each); module 2 is routed to a harder or
 * easier version depending on module 1 performance. The scaled score (200–800) is an ESTIMATE.
 */
export const SAT_MODULE_QUESTIONS = 22;
export const SAT_MODULE_MINUTES = 35;
/** Module-1 correct answers needed to be routed to the harder module 2. */
export const SAT_ROUTING_THRESHOLD = 14;

export function routeModule2(module1Correct: number): 'hard' | 'easy' {
  return module1Correct >= SAT_ROUTING_THRESHOLD ? 'hard' : 'easy';
}

/**
 * Estimated scaled score. Raw total (0..44) is mapped on a slightly concave curve; the easy route caps
 * around 650, mirroring how the adaptive SAT limits the top score for students routed to the easier module.
 */
export function estimateSatScore(
  module1Correct: number,
  module2Correct: number,
  route: 'hard' | 'easy',
): number {
  const raw = Math.max(0, Math.min(44, module1Correct + module2Correct));
  const frac = raw / 44;
  const curve = Math.pow(frac, 0.9);
  const top = route === 'hard' ? 800 : 650;
  const score = 200 + (top - 200) * curve;
  return Math.max(200, Math.min(800, Math.round(score / 10) * 10));
}
