import 'server-only';
import { db } from '../db';

/** Answers needed before a question's difficulty is trusted to the data. */
export const CALIBRATION_MIN_N = 30;

/**
 * Difficulty 1-5 from the share of students who solved it on the first try (the scale the bank uses:
 * 1 very easy … 5 very hard).
 */
export function difficultyFromRate(rate: number): number {
  if (rate >= 0.85) return 1;
  if (rate >= 0.7) return 2;
  if (rate >= 0.5) return 3;
  if (rate >= 0.3) return 4;
  return 5;
}

/**
 * Re-computes difficulty from first attempts (practice, diagnostics, mocks, homework) for questions with enough
 * answers. Runs in the worker; returns how many questions changed.
 */
export async function calibrateDifficulty(minN = CALIBRATION_MIN_N) {
  const rows = await db.$queryRaw<{ question_id: string; n: bigint; correct: bigint }[]>`
    SELECT question_id, count(*) AS n, count(*) FILTER (WHERE correct) AS correct
    FROM attempts
    WHERE attempt_no = 1
    GROUP BY question_id
    HAVING count(*) >= ${minN}`;
  let changed = 0;
  for (const r of rows) {
    const n = Number(r.n);
    const rate = Number(r.correct) / n;
    const difficulty = difficultyFromRate(rate);
    const q = await db.question.findUnique({
      where: { id: r.question_id },
      select: { difficulty: true },
    });
    if (!q) continue;
    await db.question.update({
      where: { id: r.question_id },
      data: { difficulty, calibrated: true, calibN: n, calibRate: rate },
    });
    if (q.difficulty !== difficulty) changed++;
  }
  return { checked: rows.length, changed };
}
