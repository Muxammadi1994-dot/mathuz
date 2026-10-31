/**
 * Skill mastery model — Bayesian Knowledge Tracing (BKT) with standard parameters.
 * pKnown is the probability the student has mastered the skill (0..1).
 */
export interface BktParams {
  pInit: number;
  pTransit: number;
  pSlip: number;
  pGuess: number;
}

export const DEFAULT_BKT: BktParams = { pInit: 0.2, pTransit: 0.12, pSlip: 0.1, pGuess: 0.2 };
/** Multiple-choice questions are easier to guess. */
export const MC_BKT: BktParams = { ...DEFAULT_BKT, pGuess: 0.25 };
export const MASTERY_THRESHOLD = 0.85;

export function bktUpdate(pKnown: number, correct: boolean, p: BktParams = DEFAULT_BKT): number {
  const posterior = correct
    ? (pKnown * (1 - p.pSlip)) / (pKnown * (1 - p.pSlip) + (1 - pKnown) * p.pGuess)
    : (pKnown * p.pSlip) / (pKnown * p.pSlip + (1 - pKnown) * (1 - p.pGuess));
  const next = posterior + (1 - posterior) * p.pTransit;
  return Math.min(0.999, Math.max(0.001, next));
}

/** Target difficulty (1..5) for the next practice question given mastery. */
export function targetDifficulty(pKnown: number): number {
  if (pKnown < 0.35) return 2;
  if (pKnown < 0.7) return 3;
  return 4;
}

export type MasteryLevel = 'new' | 'learning' | 'practiced' | 'mastered';

export function masteryLevel(pKnown: number | undefined, attempts = 0): MasteryLevel {
  if (pKnown === undefined || attempts === 0) return 'new';
  if (pKnown >= MASTERY_THRESHOLD) return 'mastered';
  if (pKnown >= 0.55) return 'practiced';
  return 'learning';
}
