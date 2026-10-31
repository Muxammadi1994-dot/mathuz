import 'server-only';
import type { Prisma } from '@prisma/client';
import { db } from '../db';
import { buildDailyPlan, type DailyPlan, type SkillInfo } from '../study-plan';
import { todayUtc } from '../utils';

/** All content-bearing skills of a track (in curriculum order) joined with the student's mastery. */
export async function skillInfos(
  userId: string,
  trackSlug: string,
): Promise<(SkillInfo & { title: unknown; unitTitle: unknown })[]> {
  const skills = await db.skill.findMany({
    where: { topic: { unit: { track: { slug: trackSlug } } }, questions: { some: {} } },
    include: { topic: { include: { unit: true } } },
  });
  const mastery = new Map(
    (await db.skillMastery.findMany({ where: { userId } })).map((m) => [m.skillId, m]),
  );
  return skills
    .sort(
      (a, b) =>
        a.topic.unit.order - b.topic.unit.order ||
        a.topic.order - b.topic.order ||
        a.order - b.order,
    )
    .map((s, i) => {
      const m = mastery.get(s.id);
      return {
        skillId: s.id,
        topicId: s.topicId,
        order: i,
        pKnown: m?.pKnown,
        attempts: m?.attempts,
        dueAt: m?.dueAt ?? null,
        title: s.title,
        unitTitle: s.topic.unit.title,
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
