import 'server-only';
import type { Prisma } from '@prisma/client';
import { db } from '../db';

export async function getTracks() {
  return db.track.findMany({ where: { status: 'published' }, orderBy: { order: 'asc' } });
}

const skillSelect = {
  include: { _count: { select: { questions: true } } },
} satisfies Prisma.SkillDefaultArgs;
type SkillWithCount = Prisma.SkillGetPayload<typeof skillSelect>;

/**
 * Program tree with each topic's skills = its home concepts + base concepts it reuses from elsewhere
 * (SPEC-3: programs draw the parts they need from the common base). Only published concepts.
 */
export async function getTrackTree(slug: string) {
  const track = await db.track.findUnique({
    where: { slug },
    include: {
      units: {
        orderBy: { order: 'asc' },
        include: {
          topics: {
            orderBy: { order: 'asc' },
            include: {
              skills: { where: { status: 'published' }, orderBy: { order: 'asc' }, ...skillSelect },
              shared: { orderBy: { order: 'asc' }, include: { skill: skillSelect } },
            },
          },
        },
      },
    },
  });
  if (!track) return null;
  return {
    ...track,
    units: track.units.map((u) => ({
      ...u,
      topics: u.topics.map(({ shared, skills, ...t }) => ({
        ...t,
        skills: [
          ...skills,
          ...shared.map((x) => x.skill).filter((s) => s.status === 'published'),
        ] as SkillWithCount[],
      })),
    })),
  };
}

export interface OrderedSkill {
  skill: SkillWithCount;
  topicId: string;
  topicTitle: unknown;
  unitTitle: unknown;
}

/** All concepts of a program in teaching order (home + reused). */
export async function trackSkillsOrdered(
  slug: string,
  opts: { withQuestions?: boolean } = {},
): Promise<OrderedSkill[]> {
  const tree = await getTrackTree(slug);
  if (!tree) return [];
  const seen = new Set<string>();
  const out: OrderedSkill[] = [];
  for (const u of tree.units)
    for (const t of u.topics)
      for (const s of t.skills) {
        if (seen.has(s.id) || (opts.withQuestions && s._count.questions === 0)) continue;
        seen.add(s.id);
        out.push({ skill: s, topicId: t.id, topicTitle: t.title, unitTitle: u.title });
      }
  return out;
}

/** A topic's concepts (home + reused), in order. */
export async function topicSkills(topicId: string) {
  const t = await db.topic.findUnique({
    where: { id: topicId },
    include: {
      skills: { where: { status: 'published' }, orderBy: { order: 'asc' } },
      shared: { orderBy: { order: 'asc' }, include: { skill: true } },
    },
  });
  if (!t) return [];
  return [...t.skills, ...t.shared.map((x) => x.skill).filter((s) => s.status === 'published')];
}

export async function getSkill(id: string) {
  return db.skill.findUnique({
    where: { id },
    include: { topic: { include: { unit: { include: { track: true } } } } },
  });
}

export async function getMasteryMap(userId: string) {
  const rows = await db.skillMastery.findMany({ where: { userId } });
  return new Map(rows.map((r) => [r.skillId, r]));
}

/** Published programs as select options (labels in the given locale). */
export async function programOptions(locale: string) {
  const tracks = await getTracks();
  return tracks.map((t) => ({
    slug: t.slug,
    label: ((t.title as Record<string, string>)[locale] ??
      (t.title as Record<string, string>).uz) as string,
  }));
}

/** Validates a program slug against the database (programs are data, not a fixed enum). */
export async function isProgram(slug: string) {
  return !!(await db.track.findFirst({
    where: { slug, status: 'published' },
    select: { id: true },
  }));
}
