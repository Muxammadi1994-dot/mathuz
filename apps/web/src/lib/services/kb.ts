import 'server-only';
import type { Prisma } from '@prisma/client';
import { db } from '../db';
import { createsCycle } from '../kb/graph';

export const AREAS = [
  'arithmetic',
  'algebra',
  'functions',
  'geometry',
  'trigonometry',
  'calculus',
  'probability',
  'statistics',
  'combinatorics',
  'logic',
  'sets',
  'pedagogy',
] as const;

export interface ConceptFilter {
  q?: string;
  area?: string;
  grade?: number;
  status?: string;
}

export async function listConcepts(f: ConceptFilter, take = 50, skip = 0) {
  const where: Prisma.SkillWhereInput = {
    ...(f.area ? { area: f.area } : {}),
    ...(f.status ? { status: f.status } : {}),
    ...(f.grade
      ? { gradeFrom: { lte: f.grade }, OR: [{ gradeTo: null }, { gradeTo: { gte: f.grade } }] }
      : {}),
    ...(f.q
      ? {
          OR: [
            { id: { contains: f.q, mode: 'insensitive' } },
            { aliases: { has: f.q } },
            { title: { path: ['uz'], string_contains: f.q } },
            { title: { path: ['ru'], string_contains: f.q } },
            { title: { path: ['en'], string_contains: f.q } },
          ],
        }
      : {}),
  };
  const [items, total] = await Promise.all([
    db.skill.findMany({
      where,
      orderBy: [{ gradeFrom: 'asc' }, { area: 'asc' }, { id: 'asc' }],
      take,
      skip,
      include: { _count: { select: { questions: true, requires: true, items: true } } },
    }),
    db.skill.count({ where }),
  ]);
  return { items, total };
}

export async function getConcept(id: string) {
  return db.skill.findUnique({
    where: { id },
    include: {
      topic: { include: { unit: { include: { track: true } } } },
      inTopics: { include: { topic: { include: { unit: { include: { track: true } } } } } },
      requires: { include: { from: { select: { id: true, title: true } } } },
      prereqOf: { include: { to: { select: { id: true, title: true } } } },
      items: {
        orderBy: [{ type: 'asc' }, { createdAt: 'asc' }],
        include: { track: { select: { slug: true } } },
      },
      bookLinks: { include: { book: { select: { id: true, title: true } } } },
      _count: { select: { questions: true } },
    },
  });
}

export async function updateConcept(
  id: string,
  d: {
    title: Record<string, string>;
    aliases: string[];
    area?: string;
    gradeFrom?: number;
    gradeTo?: number;
    status: string;
  },
) {
  await db.skill.update({
    where: { id },
    data: {
      title: d.title,
      aliases: d.aliases,
      area: d.area || null,
      gradeFrom: d.gradeFrom ?? null,
      gradeTo: d.gradeTo ?? null,
      status: d.status,
    },
  });
}

export class CycleError extends Error {}

/** Adds "fromId is a prerequisite of toId", refusing edges that would create a cycle. */
export async function addPrerequisite(fromId: string, toId: string) {
  const edges = await db.skillEdge.findMany({
    where: { kind: 'prerequisite' },
    select: { fromId: true, toId: true },
  });
  if (createsCycle(fromId, toId, edges)) throw new CycleError(`${fromId} → ${toId}`);
  await db.skillEdge.upsert({
    where: { fromId_toId_kind: { fromId, toId, kind: 'prerequisite' } },
    update: {},
    create: { fromId, toId, kind: 'prerequisite' },
  });
}

export async function removePrerequisite(fromId: string, toId: string) {
  await db.skillEdge.deleteMany({ where: { fromId, toId, kind: 'prerequisite' } });
}

export async function addItem(
  skillId: string,
  d: {
    type: string;
    content: Record<string, string>;
    trackId?: string;
    source?: string;
    sourceRef?: string;
    status?: string;
  },
) {
  return db.kbItem.create({
    data: {
      skillId,
      type: d.type,
      content: d.content,
      trackId: d.trackId || null,
      source: d.source ?? 'manual',
      sourceRef: d.sourceRef,
      status: d.status ?? 'published',
    },
  });
}

/** Moves a program-specific item into the common base (SPEC-3 §2: general knowledge flows back to the base). */
export async function promoteItem(itemId: string) {
  await db.kbItem.update({ where: { id: itemId }, data: { trackId: null } });
}

export async function deleteItem(itemId: string) {
  await db.kbItem.delete({ where: { id: itemId } });
}

/** Reuses a base concept inside a program topic. */
export async function linkToTopic(skillId: string, topicId: string) {
  const max = await db.topicSkill.aggregate({ where: { topicId }, _max: { order: true } });
  await db.topicSkill.upsert({
    where: { topicId_skillId: { topicId, skillId } },
    update: {},
    create: { topicId, skillId, order: (max._max.order ?? 0) + 1 },
  });
}

export async function kbStats() {
  const [concepts, published, drafts, edges, items, questions] = await Promise.all([
    db.skill.count(),
    db.skill.count({ where: { status: 'published' } }),
    db.skill.count({ where: { status: { in: ['draft', 'review'] } } }),
    db.skillEdge.count(),
    db.kbItem.count(),
    db.question.count(),
  ]);
  return { concepts, published, drafts, edges, items, questions };
}
