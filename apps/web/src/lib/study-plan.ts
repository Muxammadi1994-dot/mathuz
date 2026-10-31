import { MASTERY_THRESHOLD } from './mastery';

export interface SkillInfo {
  skillId: string;
  topicId: string;
  order: number;
  pKnown?: number;
  attempts?: number;
  dueAt?: Date | null;
}

export interface PlanItem {
  kind: 'lesson' | 'practice' | 'review';
  skillId: string;
  topicId: string;
  minutes: number;
}

export interface DailyPlan {
  minutes: number;
  items: PlanItem[];
}

/**
 * Builds today's plan (SPEC 5.3: "Bugun: 15 daqiqa, 2 mavzu").
 * - up to `focusCount` weakest unmastered skills (diagnosed/attempted first, lowest mastery first;
 *   then new skills in curriculum order): a lesson for new/very weak skills, otherwise practice;
 * - plus due spaced-repetition reviews of mastered skills (max 2).
 */
export function buildDailyPlan(
  skills: SkillInfo[],
  now: Date,
  opts: { minutes?: number; focusCount?: number } = {},
): DailyPlan {
  const budget = opts.minutes ?? 15;
  const focusCount = opts.focusCount ?? 2;
  const reviews = skills
    .filter(
      (s) => (s.pKnown ?? 0) >= MASTERY_THRESHOLD && s.dueAt && s.dueAt.getTime() <= now.getTime(),
    )
    .sort((a, b) => a.dueAt!.getTime() - b.dueAt!.getTime())
    .slice(0, 2);
  const unmastered = skills.filter((s) => (s.pKnown ?? 0) < MASTERY_THRESHOLD);
  const seen = unmastered
    .filter((s) => (s.attempts ?? 0) > 0)
    .sort((a, b) => (a.pKnown ?? 0) - (b.pKnown ?? 0));
  const fresh = unmastered.filter((s) => (s.attempts ?? 0) === 0).sort((a, b) => a.order - b.order);
  const focus = [...seen, ...fresh].slice(0, focusCount);

  const reviewMinutes = reviews.length * 3;
  const focusMinutes = Math.max(5, budget - reviewMinutes);
  const per = focus.length ? Math.max(5, Math.round(focusMinutes / focus.length)) : 0;
  const items: PlanItem[] = [
    ...focus.map(
      (s): PlanItem => ({
        kind: (s.attempts ?? 0) === 0 || (s.pKnown ?? 0) < 0.3 ? 'lesson' : 'practice',
        skillId: s.skillId,
        topicId: s.topicId,
        minutes: per,
      }),
    ),
    ...reviews.map(
      (s): PlanItem => ({ kind: 'review', skillId: s.skillId, topicId: s.topicId, minutes: 3 }),
    ),
  ];
  return { minutes: items.reduce((a, i) => a + i.minutes, 0), items };
}
