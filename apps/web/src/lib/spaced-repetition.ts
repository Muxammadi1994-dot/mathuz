/** SM-2 spaced repetition for mastered skills (SPEC 5.3). quality: 0..5 (≥3 = successful recall). */
export interface SrState {
  easiness: number;
  intervalDays: number;
  repetitions: number;
}

export function sm2(state: SrState, quality: number): SrState {
  const q = Math.max(0, Math.min(5, Math.round(quality)));
  const easiness = Math.max(1.3, state.easiness + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  if (q < 3) return { easiness, intervalDays: 1, repetitions: 0 };
  const repetitions = state.repetitions + 1;
  const intervalDays =
    repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.round(state.intervalDays * easiness);
  return { easiness, intervalDays, repetitions };
}

/** Maps a practice outcome to SM-2 quality. */
export function qualityFor(correct: boolean, hintsUsed: number): number {
  if (!correct) return 1;
  return hintsUsed === 0 ? 5 : 3;
}

export function addDays(d: Date, days: number): Date {
  return new Date(d.getTime() + days * 24 * 60 * 60 * 1000);
}
