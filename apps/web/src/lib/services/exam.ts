import 'server-only';
import type { Prisma, Question } from '@prisma/client';
import type { AnswerCheck, ExamFormat, ExamTask } from '@mathuz/content';
import { examMaxPoints, scoreExam } from '@mathuz/content';
import { db } from '../db';
import { verifyAnswer } from '../verifier';
import { PLAN_LIMITS, effectiveTier } from '../plans';
import { PUBLISHED, touchActivity, updateMastery } from './practice';
import { MockLimitError } from './mock';
import { trackSkillsOrdered } from './curriculum';

export interface ExamSection {
  id: string;
  title: unknown;
  minutes: number;
  questionIds: string[];
  tasks: { no: string; points: number; questionId: string }[];
}

export interface ExamState {
  kind: 'exam';
  startedAt: string;
  responses: Record<string, string>;
  done?: boolean;
  raw?: number;
  max?: number;
  result?: { value: number | string; label: string };
  tasks?: { no: string; points: number; questionId: string; skillId: string; correct: boolean }[];
}

const TYPE_MATCH: Record<ExamTask['type'], Question['type'][]> = {
  mc: ['multiple_choice'],
  numeric: ['numeric', 'expression'],
  extended: ['numeric', 'expression', 'multiple_choice'],
};

/** Concept ids a task may draw from: explicit ids, "grade:a-b" and "area:x" selectors (within the program). */
export function resolvePool(
  task: ExamTask,
  programSkills: { id: string; gradeFrom: number | null; area: string | null }[],
): Set<string> {
  const out = new Set<string>();
  for (const sel of task.pool) {
    const g = /^grade:(\d+)-(\d+)$/.exec(sel);
    if (g) {
      for (const s of programSkills)
        if (s.gradeFrom != null && s.gradeFrom >= Number(g[1]) && s.gradeFrom <= Number(g[2]))
          out.add(s.id);
    } else if (sel.startsWith('area:')) {
      for (const s of programSkills) if (s.area === sel.slice(5)) out.add(s.id);
    } else out.add(sel);
  }
  return out;
}

/** Builds a fresh mock exam from the program's format and the question bank (no repeats within an attempt). */
export async function buildExam(slug: string) {
  const track = await db.track.findUniqueOrThrow({ where: { slug } });
  const format = track.examFormat as unknown as ExamFormat | null;
  if (!format) throw new Error('no exam format');
  const skills = (await trackSkillsOrdered(slug)).map((x) => ({
    id: x.skill.id,
    gradeFrom: x.skill.gradeFrom,
    area: x.skill.area,
  }));
  const bank = await db.question.findMany({
    where: { skillId: { in: skills.map((s) => s.id) }, reviewStatus: { in: [...PUBLISHED] } },
    select: { id: true, skillId: true, type: true, difficulty: true },
  });
  const used = new Set<string>();
  const sections: ExamSection[] = format.parts.map((part) => {
    const tasks: ExamSection['tasks'] = [];
    for (const task of part.tasks) {
      const pool = resolvePool(task, skills);
      const score = (q: (typeof bank)[number]) =>
        (pool.has(q.skillId) ? 0 : 100) +
        (TYPE_MATCH[task.type].includes(q.type) ? 0 : 20) +
        Math.abs(q.difficulty - (task.difficulty ?? 3)) * 5 +
        Math.random() * 4;
      const best = bank.filter((q) => !used.has(q.id)).sort((a, b) => score(a) - score(b))[0];
      if (!best) continue;
      used.add(best.id);
      tasks.push({ no: task.no, points: task.points, questionId: best.id });
    }
    return {
      id: part.id,
      title: part.title,
      minutes: format.minutes,
      questionIds: tasks.map((t) => t.questionId),
      tasks,
    };
  });
  return { track, format, sections };
}

export async function startExam(userId: string, slug: string) {
  const sub = await db.subscription.findUnique({ where: { userId } });
  const profile = await db.profile.findUnique({ where: { userId }, select: { role: true } });
  const monthStart = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1));
  const used = await db.mockTestResult.count({ where: { userId, startedAt: { gte: monthStart } } });
  if (profile?.role !== 'admin' && used >= PLAN_LIMITS[effectiveTier(sub)].mockTestsPerMonth)
    throw new MockLimitError();
  const { track, sections } = await buildExam(slug);
  const test = await db.mockTest.create({
    data: {
      id: `exam-${slug}-${Date.now().toString(36)}`,
      trackSlug: slug,
      title: (track.title as { uz: string }).uz,
      sections: sections as unknown as Prisma.InputJsonValue,
    },
  });
  const state: ExamState = { kind: 'exam', startedAt: new Date().toISOString(), responses: {} };
  return db.mockTestResult.create({
    data: { userId, mockTestId: test.id, answers: state as unknown as Prisma.InputJsonValue },
  });
}

export async function loadExam(userId: string, resultId: string) {
  const r = await db.mockTestResult.findFirstOrThrow({
    where: { id: resultId, userId },
    include: { mockTest: true },
  });
  const state = r.answers as unknown as ExamState;
  if (state.kind !== 'exam') throw new Error('not an exam');
  const sections = r.mockTest.sections as unknown as ExamSection[];
  const track = await db.track.findUniqueOrThrow({ where: { slug: r.mockTest.trackSlug } });
  const format = track.examFormat as unknown as ExamFormat;
  const deadline = new Date(state.startedAt).getTime() + format.minutes * 60_000;
  return { result: r, state, sections, track, format, deadline };
}

export async function saveExamAnswer(
  userId: string,
  resultId: string,
  questionId: string,
  response: string,
) {
  const { result, state, sections, deadline } = await loadExam(userId, resultId);
  if (state.done || !sections.some((s) => s.questionIds.includes(questionId)))
    throw new Error('invalid');
  if (Date.now() > deadline + 30_000) throw new Error('time');
  state.responses[questionId] = response.slice(0, 300);
  await db.mockTestResult.update({
    where: { id: result.id },
    data: { answers: state as unknown as Prisma.InputJsonValue },
  });
}

/** Grades the whole exam with the program's scoring (table / grades / levels). */
export async function submitExam(userId: string, resultId: string) {
  const { result, state, sections, format } = await loadExam(userId, resultId);
  if (state.done) return state;
  const tasks = sections.flatMap((s) => s.tasks);
  const qs = new Map(
    (await db.question.findMany({ where: { id: { in: tasks.map((t) => t.questionId) } } })).map(
      (q) => [q.id, q],
    ),
  );
  let raw = 0;
  state.tasks = [];
  for (const t of tasks) {
    const q = qs.get(t.questionId);
    if (!q) continue;
    const resp = state.responses[q.id] ?? '';
    const ok = resp
      ? (await verifyAnswer(q.answerCheck as unknown as AnswerCheck, resp)).correct
      : false;
    if (ok) raw += t.points;
    state.tasks.push({ ...t, skillId: q.skillId, correct: ok });
    if (resp) {
      await db.attempt.create({
        data: {
          userId,
          questionId: q.id,
          response: resp,
          correct: ok,
          context: 'mock',
          contextId: resultId,
        },
      });
      await updateMastery(userId, q.skillId, {
        correct: ok,
        firstAttempt: true,
        mc: q.type === 'multiple_choice',
      });
    }
  }
  state.raw = Math.round(raw * 10) / 10;
  state.max = examMaxPoints(format);
  state.result = scoreExam(format, raw);
  state.done = true;
  await db.mockTestResult.update({
    where: { id: result.id },
    data: {
      answers: state as unknown as Prisma.InputJsonValue,
      rawScore: Math.round(raw),
      scaledScore: typeof state.result.value === 'number' ? Math.round(state.result.value) : null,
      finishedAt: new Date(),
    },
  });
  await touchActivity(userId, 50);
  return state;
}
