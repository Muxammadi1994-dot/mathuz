import 'server-only';
import type { Prisma, Question } from '@prisma/client';
import type { AnswerCheck, ExamFormat, ExamTask } from '@mathuz/content';
import { examMaxPoints, scoreExam } from '@mathuz/content';
import { db } from '../db';
import { verifyResponses } from '../verifier';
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

/** A bank question as the exam builder sees it. */
export interface ExamBankQuestion {
  id: string;
  skillId: string;
  type: Question['type'];
  difficulty: number;
  tags: string[];
}

const PAIR_TAG = /^pair:/;

/**
 * Picks one question per task (no repeats within an attempt). Paired open tasks (Milliy sertifikat
 * 36–45: "Na" and "Nb" in the same part) get the two parts of one paired bank item — tags
 * `pair:<id>` + `part:a` / `part:b` — so b) continues a) with the same condition; the a) question is
 * taken from the task's pool when possible, else from any paired skill. Without a pair, both tasks
 * fall back to independent picks. Tasks without such a/b numbering (EGE, OGE, …) are unaffected.
 *
 * Matching tasks (`task.set`, Milliy sertifikat 33–35) get the items of ONE set — tags `set:<id>` +
 * `item:1`, `item:2`, … — in order: one solid, three questions, one list of answers A–F. Set items are
 * never given to ordinary tasks while there is anything else.
 */
export function pickExamTasks(
  format: ExamFormat,
  skills: { id: string; gradeFrom: number | null; area: string | null }[],
  bank: ExamBankQuestion[],
  random: () => number = Math.random,
  /** prefer questions with a tag that starts so ("past:" = past exam questions) within the task's own pool */
  preferTag?: string,
): ExamSection[] {
  const used = new Set<string>();
  // pair id -> its b) question
  const partB = new Map<string, ExamBankQuestion>();
  for (const q of bank)
    if (q.tags.includes('part:b')) {
      const pair = q.tags.find((t) => PAIR_TAG.test(t));
      if (pair) partB.set(pair, q);
    }
  const setOf = (q: ExamBankQuestion) => q.tags.find((t) => t.startsWith('set:'));
  const itemNo = (q: ExamBankQuestion) =>
    Number(q.tags.find((t) => t.startsWith('item:'))?.slice(5) ?? 0);
  const sets = new Map<string, ExamBankQuestion[]>();
  for (const q of bank) {
    const s = setOf(q);
    if (s)
      sets.set(
        s,
        [...(sets.get(s) ?? []), q].sort((a, b) => itemNo(a) - itemNo(b)),
      );
  }
  const pairOf = (q: ExamBankQuestion) => q.tags.find((t) => PAIR_TAG.test(t));
  return format.parts.map((part) => {
    const tasks: ExamSection['tasks'] = [];
    const byNo = new Map(part.tasks.map((t) => [t.no, t]));
    /** task "Nb" -> the partner question chosen together with "Na" */
    const reserved = new Map<string, string>();
    for (const task of part.tasks) {
      const pool = resolvePool(task, skills);
      const score = (q: ExamBankQuestion, difficulty = task.difficulty ?? 3) =>
        (pool.has(q.skillId) ? 0 : 100) +
        (TYPE_MATCH[task.type].includes(q.type) ? 0 : 20) +
        (setOf(q) && !task.set ? 1000 : 0) +
        (preferTag && !q.tags.some((x) => x.startsWith(preferTag)) ? 50 : 0) +
        Math.abs(q.difficulty - difficulty) * 5 +
        random() * 4;
      const best = (qs: ExamBankQuestion[], difficulty?: number) =>
        qs
          .map((q) => ({ q, s: score(q, difficulty) }))
          .sort((a, b) => a.s - b.s)
          .map((x) => x.q)[0];
      const take = (q: ExamBankQuestion) => {
        used.add(q.id);
        tasks.push({ no: task.no, points: task.points, questionId: q.id });
      };
      const pre = reserved.get(task.no);
      if (pre) {
        tasks.push({ no: task.no, points: task.points, questionId: pre });
        continue;
      }
      if (task.set) {
        const group = part.tasks.filter((t) => t.set === task.set && !reserved.has(t.no));
        const first = best(
          [...sets.values()]
            .filter((qs) => qs.length >= group.length && qs.every((q) => !used.has(q.id)))
            .map((qs) => qs[0]!),
        );
        if (first) {
          sets.get(setOf(first)!)!.forEach((q, i) => {
            used.add(q.id);
            if (group[i]) reserved.set(group[i].no, q.id);
          });
          tasks.push({ no: task.no, points: task.points, questionId: first.id });
          continue;
        }
      }
      const m = /^(\d+)a$/.exec(task.no);
      const bTask = m ? byNo.get(`${m[1]}b`) : undefined;
      if (bTask) {
        // one level for the whole pair: between the a) and b) difficulties
        const level = ((task.difficulty ?? 3) + (bTask.difficulty ?? 3)) / 2;
        const a = best(
          bank.filter((q) => {
            if (used.has(q.id) || !q.tags.includes('part:a')) return false;
            const pair = pairOf(q);
            const b = pair ? partB.get(pair) : undefined;
            return !!b && !used.has(b.id);
          }),
          level,
        );
        if (a) {
          const b = partB.get(pairOf(a)!)!;
          take(a);
          used.add(b.id);
          reserved.set(bTask.no, b.id);
          continue;
        }
      }
      const q = best(bank.filter((x) => !used.has(x.id)));
      if (q) take(q);
    }
    // keep the official order (a reserved b) is pushed when its own task comes up)
    return {
      id: part.id,
      title: part.title,
      minutes: format.minutes,
      questionIds: tasks.map((t) => t.questionId),
      tasks,
    };
  });
}

/** Builds a fresh mock exam from the program's format and the question bank (no repeats within an attempt). */
export async function buildExam(slug: string, opts: { preferTag?: string } = {}) {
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
    select: { id: true, skillId: true, type: true, difficulty: true, tags: true },
  });
  const sections = pickExamTasks(format, skills, bank, Math.random, opts.preferTag);
  return { track, format, sections };
}

export async function startExam(userId: string, slug: string, opts: { preferTag?: string } = {}) {
  const sub = await db.subscription.findUnique({ where: { userId } });
  const profile = await db.profile.findUnique({ where: { userId }, select: { role: true } });
  const monthStart = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1));
  const used = await db.mockTestResult.count({ where: { userId, startedAt: { gte: monthStart } } });
  if (profile?.role !== 'admin' && used >= PLAN_LIMITS[effectiveTier(sub)].mockTestsPerMonth)
    throw new MockLimitError();
  const { track, sections } = await buildExam(slug, opts);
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
  const graded = tasks.flatMap((t) => {
    const q = qs.get(t.questionId);
    return q ? [{ t, q, resp: state.responses[q.id] ?? '' }] : [];
  });
  const oks = await verifyResponses(
    graded.map(({ q, resp }) => ({
      check: q.answerCheck as unknown as AnswerCheck,
      response: resp,
    })),
  );
  let raw = 0;
  state.tasks = [];
  graded.forEach(({ t, q }, i) => {
    if (oks[i]) raw += t.points;
    state.tasks!.push({ ...t, skillId: q.skillId, correct: !!oks[i] });
  });
  const answered = graded.map((g, i) => ({ ...g, ok: !!oks[i] })).filter((g) => g.resp);
  await db.attempt.createMany({
    data: answered.map(({ q, resp, ok }) => ({
      userId,
      questionId: q.id,
      response: resp,
      correct: ok,
      context: 'mock',
      contextId: resultId,
    })),
  });
  for (const { q, ok } of answered)
    await updateMastery(userId, q.skillId, {
      correct: ok,
      firstAttempt: true,
      mc: q.type === 'multiple_choice',
    });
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
