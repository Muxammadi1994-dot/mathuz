import 'server-only';
import type { Prisma } from '@prisma/client';
import { db } from '../db';
import { buildDailyPlan, type DailyPlan, type SkillInfo } from '../study-plan';
import { todayUtc } from '../utils';
import { studentPath } from './path';

/** Attempts that are studying — not measuring (diagnostic, mock exams). */
export const STUDY_CONTEXTS = ['practice', 'assignment', 'review'];

/**
 * The concepts the daily plan may use, in the student's path order (SPEC-3 §5): only learnable ones (with
 * questions); earlier-grade concepts assumed known are left out until practice or placement shows otherwise.
 */
export async function skillInfos(
  userId: string,
  trackSlug: string,
): Promise<(SkillInfo & { title: unknown; unitTitle: unknown })[]> {
  const { summary, info } = await studentPath(userId, trackSlug);
  const mastery = new Map(
    (await db.skillMastery.findMany({ where: { userId } })).map((m) => [m.skillId, m]),
  );
  return summary.steps
    .filter((s) => s.status !== 'assumed' && info.get(s.id)?.ready && info.get(s.id)?.topicId)
    .map((s, i) => {
      const m = mastery.get(s.id);
      return {
        skillId: s.id,
        topicId: info.get(s.id)!.topicId!,
        order: i,
        pKnown: m?.pKnown,
        attempts: m?.attempts,
        dueAt: m?.dueAt ?? null,
        title: info.get(s.id)!.title,
        unitTitle: info.get(s.id)!.unitTitle,
      };
    });
}

/** Today's plan, built once per day and stored in study_plans. `refresh` rebuilds it (e.g. after diagnostics). */
export async function getTodayPlan(
  userId: string,
  trackSlug: string,
  refresh = false,
): Promise<DailyPlan> {
  const date = todayUtc();
  if (!refresh) {
    const existing = await db.studyPlan.findUnique({ where: { userId_date: { userId, date } } });
    if (existing)
      return { minutes: existing.minutes, items: existing.items as unknown as DailyPlan['items'] };
  }
  const plan = buildDailyPlan(await skillInfos(userId, trackSlug), new Date());
  await db.studyPlan.upsert({
    where: { userId_date: { userId, date } },
    update: { items: plan.items as unknown as Prisma.InputJsonValue, minutes: plan.minutes },
    create: {
      userId,
      date,
      items: plan.items as unknown as Prisma.InputJsonValue,
      minutes: plan.minutes,
    },
  });
  return plan;
}
