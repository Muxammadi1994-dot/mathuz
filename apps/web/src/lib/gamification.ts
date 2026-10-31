/** XP earned for an answer. Only correct answers earn XP; first-try and harder questions earn more. */
export function xpForAnswer(opts: {
  correct: boolean;
  attemptNo: number;
  difficulty: number;
  hintsUsed: number;
}): number {
  if (!opts.correct) return 0;
  const base = opts.attemptNo === 1 ? 10 : 5;
  const bonus = Math.max(0, opts.difficulty - 2) * 2;
  const hintPenalty = Math.min(opts.hintsUsed, 3) * 2;
  return Math.max(1, base + bonus - hintPenalty);
}

const DAY = 24 * 60 * 60 * 1000;

/** Daily streak: same day keeps it, next day increments, a gap resets to 1. Dates are UTC days. */
export function nextStreak(current: number, lastActive: Date | null, today: Date): number {
  if (!lastActive) return 1;
  const diff = Math.round(
    (Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) -
      lastActive.getTime()) /
      DAY,
  );
  if (diff <= 0) return Math.max(current, 1);
  if (diff === 1) return current + 1;
  return 1;
}
