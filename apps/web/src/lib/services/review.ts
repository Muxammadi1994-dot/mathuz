import 'server-only';
import type { Question } from '@prisma/client';
import type { AnswerCheck } from '@mathuz/content';
import { db } from '../db';
import { verifyAnswer } from '../verifier';
import { loc, locList } from '../utils';
import { PUBLISHED, displayAnswer, toPublic, updateMastery, type PublicQuestion } from './practice';
import type { StageSource } from './stage';
import { topicSkills } from './curriculum';

/**
 * The teacher's loop around a lesson, without AI cost:
 *  - at the end of a lesson the student gets a personal homework on the lesson's concepts;
 *  - what the student did not understand ("I don't get it" in a lesson part, wrong homework answers) is noted
 *    and brought back at the start of the next lessons until it is resolved.
 */

export const LESSON_HOMEWORK_SIZE = 6;
const HOMEWORK_DAYS = 2;

interface LessonInfo {
  title: string;
  skillIds: string[];
  topicId: string | null;
  href: string;
}

async function lessonInfo(source: StageSource, locale: string): Promise<LessonInfo | null> {
  if (source.kind === 'topic') {
    const topic = await db.topic.findUnique({ where: { id: source.id } });
    if (!topic) return null;
    return {
      title: loc(topic.title, locale),
      skillIds: (await topicSkills(topic.id)).map((s) => s.id),
      topicId: topic.id,
      href: `/stage/topic/${topic.id}`,
    };
  }
  if (source.kind === 'concept') {
    const skill = await db.skill.findUnique({ where: { id: source.id } });
    if (!skill) return null;
    return {
      title: loc(skill.title, locale),
      skillIds: [skill.id],
      topicId: skill.topicId,
      href: `/stage/concept/${skill.id}`,
    };
  }
  const lesson = await db.courseLesson.findUnique({ where: { id: source.id } });
  if (!lesson) return null;
  return {
    title: lesson.title,
    skillIds: lesson.skillIds,
    topicId: null,
    href: `/courses/${lesson.courseId}/lesson/${lesson.id}`,
  };
}

/** Picks a graded set: easy → medium → hard, spread over the lesson's concepts, skipping already-solved ones. */
export async function pickLessonQuestions(
  userId: string,
  skillIds: string[],
  size = LESSON_HOMEWORK_SIZE,
): Promise<string[]> {
  if (!skillIds.length) return [];
  const solved = new Set(
    (
      await db.attempt.findMany({
        where: { userId, correct: true, question: { skillId: { in: skillIds } } },
        select: { questionId: true },
      })
    ).map((a) => a.questionId),
  );
  const pool = await db.question.findMany({
    where: { skillId: { in: skillIds }, reviewStatus: { in: [...PUBLISHED] } },
    select: { id: true, skillId: true, difficulty: true },
  });
  const fresh = pool.filter((q) => !solved.has(q.id));
  const source = fresh.length >= size ? fresh : pool;
  // shuffle, then take round-robin over skills, ordered by difficulty
  const shuffled = [...source].sort(() => Math.random() - 0.5);
  const bySkill = new Map<string, typeof shuffled>();
  for (const q of shuffled) bySkill.set(q.skillId, [...(bySkill.get(q.skillId) ?? []), q]);
  for (const list of bySkill.values()) list.sort((a, b) => a.difficulty - b.difficulty);
  // within a skill: one easy, one medium, one hard, … (difficulty ladder)
  for (const [k, list] of bySkill) {
    const levels = [...new Set(list.map((q) => q.difficulty))];
    const ladder: typeof list = [];
    while (ladder.length < list.length)
      for (const d of levels) {
        const i = list.findIndex((q) => q.difficulty === d && !ladder.includes(q));
        if (i >= 0) ladder.push(list[i]!);
      }
    bySkill.set(k, ladder);
  }
  const picked: { id: string; difficulty: number }[] = [];
  const order = skillIds.filter((s) => bySkill.has(s));
  for (let round = 0; picked.length < size && round < size; round++)
    for (const s of order) {
      const q = bySkill.get(s)![round];
      if (q && picked.length < size) picked.push(q);
    }
  return picked.sort((a, b) => a.difficulty - b.difficulty).map((q) => q.id);
}

/** Personal homework at the end of a lesson (idempotent: an open one for the same lesson is reused). */
export async function assignLessonHomework(userId: string, source: StageSource, locale: string) {
  const info = await lessonInfo(source, locale);
  if (!info) return null;
  const open = await db.assignment.findFirst({
    where: {
      assigneeId: userId,
      kind: 'lesson',
      lessonHref: info.href,
      submissions: { none: { userId } },
    },
  });
  if (open) return open;
  const questionIds = await pickLessonQuestions(userId, info.skillIds);
  if (!questionIds.length) return null;
  return db.assignment.create({
    data: {
      kind: 'lesson',
      assigneeId: userId,
      createdById: userId,
      topicId: info.topicId,
      lessonHref: info.href,
      title: info.title.slice(0, 120),
      questionIds,
      dueAt: new Date(Date.now() + HOMEWORK_DAYS * 86_400_000),
    },
  });
}

/** Assignments a student can open: their groups' homework and their personal lesson homework. */
export const studentAssignmentWhere = (userId: string) => ({
  OR: [{ group: { members: { some: { userId } } } }, { assigneeId: userId }],
});

/** "I don't get it" in a lesson part. Re-opens the note if it was resolved before. */
export async function noteConfused(
  userId: string,
  source: StageSource,
  locale: string,
  part: { id: string; title: string; step: number },
) {
  const info = await lessonInfo(source, locale);
  if (!info) return;
  const ref = `${info.href}#${part.id}`.slice(0, 300);
  const data = {
    title: `${info.title}: ${part.title}`.slice(0, 200),
    topicId: info.topicId,
    href: `${info.href}?step=${Math.max(0, part.step)}`,
    resolved: false,
    resolvedAt: null,
  };
  await db.learningNote.upsert({
    where: { userId_kind_ref: { userId, kind: 'confused', ref } },
    update: data,
    create: { userId, kind: 'confused', ref, ...data },
  });
}

/** Wrong homework answers become notes to retry later. */
export async function noteMissed(
  userId: string,
  questions: Pick<Question, 'id' | 'skillId'>[],
  locale: string,
) {
  if (!questions.length) return;
  const skills = await db.skill.findMany({
    where: { id: { in: [...new Set(questions.map((q) => q.skillId))] } },
    select: { id: true, title: true },
  });
  const title = new Map(skills.map((s) => [s.id, loc(s.title, locale)]));
  for (const q of questions) {
    const data = {
      title: (title.get(q.skillId) ?? q.skillId).slice(0, 200),
      href: `/practice/${q.skillId}`,
      resolved: false,
      resolvedAt: null,
    };
    await db.learningNote.upsert({
      where: { userId_kind_ref: { userId, kind: 'missed', ref: q.id } },
      update: data,
      create: { userId, kind: 'missed', ref: q.id, ...data },
    });
  }
}

export interface OpenNote {
  id: string;
  kind: 'confused' | 'missed';
  title: string;
  href: string | null;
  createdAt: string;
  question?: PublicQuestion;
}

/** Unresolved notes, newest first (notes of the given topic first). */
export async function openNotes(
  userId: string,
  locale: string,
  opts: { limit?: number; topicId?: string } = {},
): Promise<OpenNote[]> {
  const notes = await db.learningNote.findMany({
    where: { userId, resolved: false },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });
  const sorted = opts.topicId
    ? [
        ...notes.filter((n) => n.topicId === opts.topicId),
        ...notes.filter((n) => n.topicId !== opts.topicId),
      ]
    : notes;
  const top = sorted.slice(0, opts.limit ?? 5);
  const qs = await db.question.findMany({
    where: { id: { in: top.filter((n) => n.kind === 'missed').map((n) => n.ref) } },
  });
  const byId = new Map(qs.map((q) => [q.id, q]));
  return top.flatMap((n): OpenNote[] => {
    const base = {
      id: n.id,
      kind: n.kind as OpenNote['kind'],
      title: n.title,
      href: n.href,
      createdAt: n.createdAt.toISOString(),
    };
    if (n.kind !== 'missed') return [base];
    const q = byId.get(n.ref);
    return q ? [{ ...base, question: toPublic(q, locale) }] : [];
  });
}

export async function countOpenNotes(userId: string) {
  return db.learningNote.count({ where: { userId, resolved: false } });
}

export async function resolveNote(userId: string, noteId: string) {
  await db.learningNote.updateMany({
    where: { id: noteId, userId },
    data: { resolved: true, resolvedAt: new Date() },
  });
}

/** Retrying a missed question: a correct answer resolves the note; otherwise the solution is shown. */
export async function retryMissed(
  userId: string,
  noteId: string,
  response: string,
  locale: string,
) {
  const note = await db.learningNote.findFirst({ where: { id: noteId, userId, kind: 'missed' } });
  if (!note) return null;
  const q = await db.question.findUnique({ where: { id: note.ref } });
  if (!q) return null;
  const { correct } = await verifyAnswer(q.answerCheck as unknown as AnswerCheck, response);
  await db.attempt.create({
    data: { userId, questionId: q.id, response, correct, context: 'review', contextId: note.id },
  });
  await updateMastery(userId, q.skillId, {
    correct,
    firstAttempt: false,
    mc: q.type === 'multiple_choice',
  });
  if (correct) await resolveNote(userId, noteId);
  return {
    correct,
    answer: displayAnswer(q, locale),
    steps: locList(q.solutionSteps, locale),
  };
}

/** For the teacher: what the group's students still do not understand (to discuss in the next class). */
export async function groupOpenNotes(groupId: string, limit = 8) {
  const members = await db.groupMember.findMany({
    where: { groupId, role: 'student' },
    select: { userId: true },
  });
  const notes = await db.learningNote.findMany({
    where: { userId: { in: members.map((m) => m.userId) }, resolved: false },
    select: { title: true, kind: true, userId: true },
  });
  const byTitle = new Map<
    string,
    { title: string; students: Set<string>; confused: number; missed: number }
  >();
  for (const n of notes) {
    const e = byTitle.get(n.title) ?? {
      title: n.title,
      students: new Set(),
      confused: 0,
      missed: 0,
    };
    e.students.add(n.userId);
    if (n.kind === 'confused') e.confused++;
    else e.missed++;
    byTitle.set(n.title, e);
  }
  return [...byTitle.values()]
    .map((e) => ({
      title: e.title,
      students: e.students.size,
      confused: e.confused,
      missed: e.missed,
    }))
    .sort((a, b) => b.students - a.students || b.missed + b.confused - (a.missed + a.confused))
    .slice(0, limit);
}
