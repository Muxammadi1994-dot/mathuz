/**
 * Teachers' attestation: a score forecast from mastery and a week-by-week plan.
 * Pure functions (no database), shared by the /attestatsiya page and its tests.
 */
import { ATT_SKILLS, PROGRAMS } from '@mathuz/content';

export const ATT_SLUG = 'attestatsiya';
/** Points every skill can give in the official structure (a question with two skills is shared). */
export const SKILL_POINTS: Record<string, number> = (() => {
  const out: Record<string, number> = Object.fromEntries(ATT_SKILLS.map((s) => [s.id, 0]));
  const exam = PROGRAMS.find((p) => p.slug === ATT_SLUG)!.exam!;
  for (const t of exam.parts.flatMap((p) => p.tasks))
    for (const id of t.pool) out[id] = (out[id] ?? 0) + t.points / t.pool.length;
  return out;
})();

export interface SkillState {
  pKnown: number;
  attempts: number;
}

/** A blind guess among four options. */
const GUESS = 0.25;

/** Expected score now: known questions are answered, the others are guessed. */
export function forecast(mastery: Record<string, SkillState | undefined>): {
  score: number;
  checked: number;
  total: number;
} {
  let score = 0;
  let checked = 0;
  for (const s of ATT_SKILLS) {
    const m = mastery[s.id];
    const p = m && m.attempts > 0 ? m.pKnown : 0;
    if (m && m.attempts > 0) checked++;
    score += SKILL_POINTS[s.id]! * (p + (1 - p) * GUESS);
  }
  // every answer is worth 2 points, so the score is even
  return { score: 2 * Math.floor(Math.round(score) / 2), checked, total: ATT_SKILLS.length };
}

/** Next expected test wave: late April or early November (the exact day is announced by the ministry). */
export function nextWave(now: Date): { date: Date; season: 'spring' | 'autumn' } {
  const y = now.getUTCFullYear();
  const spring = new Date(Date.UTC(y, 3, 25));
  const autumn = new Date(Date.UTC(y, 9, 27));
  if (now < spring) return { date: spring, season: 'spring' };
  if (now < autumn) return { date: autumn, season: 'autumn' };
  return { date: new Date(Date.UTC(y + 1, 3, 25)), season: 'spring' };
}

export interface PlanWeek {
  from: number;
  to: number;
  kind: 'topics' | 'mock';
  skills: string[];
}

/**
 * Splits the weeks left into study blocks: topics with the most points still to win come first, the last
 * weeks (a quarter, 1 to 4) are for mock exams. At most `blocks` rows, so the plan stays readable.
 */
export function weeklyPlan(
  weeks: number,
  mastery: Record<string, SkillState | undefined>,
  blocks = 6,
): PlanWeek[] {
  const w = Math.max(1, Math.min(26, Math.floor(weeks)));
  const mockWeeks = w === 1 ? 0 : Math.max(1, Math.min(4, Math.round(w / 4)));
  const study = w - mockWeeks;
  const gain = (id: string) => SKILL_POINTS[id]! * (1 - (mastery[id]?.pKnown ?? 0));
  const order = ATT_SKILLS.map((s) => s.id)
    .filter((id) => (mastery[id]?.pKnown ?? 0) < 0.95)
    .sort((a, b) => gain(b) - gain(a));
  const n = Math.min(blocks, study, Math.max(1, order.length));
  const out: PlanWeek[] = [];
  for (let i = 0; i < n; i++)
    out.push({
      from: Math.floor((i * study) / n) + 1,
      to: Math.floor(((i + 1) * study) / n),
      kind: 'topics',
      skills: order.slice(
        Math.floor((i * order.length) / n),
        Math.floor(((i + 1) * order.length) / n),
      ),
    });
  if (mockWeeks) out.push({ from: study + 1, to: w, kind: 'mock', skills: [] });
  return out;
}
