import type { PlanTier } from '@prisma/client';

export type LessonLevel = 'basic' | 'full' | 'deep';
export const LESSON_LEVELS: LessonLevel[] = ['basic', 'full', 'deep'];

/**
 * What each tariff may spend on AI (SPEC-4 economics). Generated lessons are shared through the cache, so showing
 * them is free; what costs money is (a) creating a lesson that does not exist yet and (b) live AI (questions,
 * tutor, board help). Limits keep the AI cost of every plan well below its price; the free plan uses no live AI.
 */
export interface PlanPolicy {
  /** live AI requests per day (questions in lessons, tutor, board help) */
  aiRequestsPerDay: number;
  /** hard cap of one student's live AI cost per 30 days, USD */
  aiUsdPerMonth: number;
  /** deepest lesson level available */
  lessonLevel: LessonLevel;
  /** lessons that do not exist yet that this student may cause to be written per month */
  newLessonsPerMonth: number;
  mockTestsPerMonth: number;
}

export const PLAN_POLICY: Record<PlanTier, PlanPolicy> = {
  free: {
    aiRequestsPerDay: 0,
    aiUsdPerMonth: 0,
    lessonLevel: 'basic',
    newLessonsPerMonth: 0,
    mockTestsPerMonth: 1,
  },
  plus: {
    aiRequestsPerDay: 40,
    aiUsdPerMonth: 1.5,
    lessonLevel: 'full',
    newLessonsPerMonth: 10,
    mockTestsPerMonth: 4,
  },
  pro: {
    aiRequestsPerDay: 150,
    aiUsdPerMonth: 5,
    lessonLevel: 'deep',
    newLessonsPerMonth: 30,
    mockTestsPerMonth: 20,
  },
  center: {
    aiRequestsPerDay: 150,
    aiUsdPerMonth: 5,
    lessonLevel: 'deep',
    newLessonsPerMonth: 30,
    mockTestsPerMonth: 20,
  },
};

/** Kept for existing callers (mock-test limits). */
export const PLAN_LIMITS = PLAN_POLICY;

export function planPolicy(tier: PlanTier | undefined): PlanPolicy {
  return PLAN_POLICY[tier ?? 'free'];
}

export function aiLimitFor(tier: PlanTier | undefined, role?: string): number {
  if (role === 'admin') return Number.POSITIVE_INFINITY;
  return planPolicy(tier).aiRequestsPerDay;
}

const RANK: Record<LessonLevel, number> = { basic: 0, full: 1, deep: 2 };

/** Can a plan open a lesson of this level (showcase lessons are open to everyone)? */
export function levelAllowed(plan: LessonLevel, lesson: LessonLevel): boolean {
  return RANK[lesson] <= RANK[plan];
}

/** Lowest tier whose plan includes a level (for "available in …" prompts). */
export function tierForLevel(level: LessonLevel): PlanTier {
  return level === 'deep' ? 'pro' : level === 'full' ? 'plus' : 'free';
}

/** The tier a subscription gives right now: a paid tier whose period has ended counts as free. */
export function effectiveTier(
  sub: { tier: PlanTier; validUntil: Date | null } | null | undefined,
  now = new Date(),
): PlanTier {
  if (!sub) return 'free';
  if (sub.tier !== 'free' && sub.validUntil && sub.validUntil <= now) return 'free';
  return sub.tier;
}
