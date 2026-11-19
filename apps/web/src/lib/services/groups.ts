import 'server-only';
import { randomBytes } from 'node:crypto';
import type { Prisma } from '@prisma/client';
import type { AnswerCheck, Question as ContentQuestion } from '@mathuz/content';
import { freshTemplateQuestions } from '@mathuz/content';
import { generateQuestions, getAiProvider } from '@mathuz/ai';
import { db } from '../db';
import { verifyResponses } from '../verifier';
import { AiLimitError, assertTeacherGenerate, recordUsage } from '../ai/usage';
import { env } from '../env';
import { localizeGenerated } from './ai-questions';
import { PUBLISHED, touchActivity, updateMastery } from './practice';
import { noteMissed, studentAssignmentWhere } from './review';

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function inviteCode(len = 6): string {
  const bytes = randomBytes(len);
  return Array.from(bytes, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join('');
}

/** Teachers see groups they own; center admins also see every group of their organizations. */
export async function teacherGroupFilter(
  userId: string,
  role: string,
): Promise<Prisma.GroupWhereInput> {
  if (role === 'admin') return {};
  if (role === 'center_admin') {
    const orgs = await db.organizationMember.findMany({
      where: { userId },
      select: { orgId: true },
    });
    return { OR: [{ ownerId: userId }, { orgId: { in: orgs.map((o) => o.orgId) } }] };
  }
  return { ownerId: userId };
}

export async function getTeacherGroup(userId: string, role: string, groupId: string) {
  return db.group.findFirst({
    where: { AND: [{ id: groupId }, await teacherGroupFilter(userId, role)] },
  });
}

export async function createGroup(
  ownerId: string,
  name: string,
  trackSlug: string,
  orgId?: string,
) {
  for (let i = 0; i < 5; i++) {
    try {
      return await db.group.create({
        data: {
          name: name.slice(0, 80),
          trackSlug,
          ownerId,
          orgId,
          inviteCode: inviteCode(),
          members: { create: { userId: ownerId, role: 'teacher' } },
        },
      });
    } catch (e) {
      if (i === 4) throw e; // invite code collision → retry
    }
  }
  throw new Error('unreachable');
}

/** Plans that include a live teacher; one of them is needed to be in a teacher's group. */
export const TEACHER_PLAN_MODES = ['group', 'small_group', 'individual'];

/** Of these users, the ones with an active plan that includes a teacher. */
export async function withTeacherPlan(userIds: string[], now = new Date()) {
  if (!userIds.length) return new Set<string>();
  const rows = await db.userProduct.findMany({
    where: {
      userId: { in: userIds },
      status: 'active',
      validUntil: { gt: now },
      product: { mode: { in: TEACHER_PLAN_MODES } },
    },
    select: { userId: true },
  });
  return new Set(rows.map((r) => r.userId));
}

export class JoinError extends Error {
  constructor(
    public code: 'invalid' | 'needs_plan',
    public groupName?: string,
  ) {
    super(code);
  }
}

/**
 * Joins a group by its invite code. Teachers are platform staff, so (unless GROUP_REQUIRES_PLAN=false) the
 * student needs an active plan with a teacher; someone already in the group can always come back.
 */
export async function joinGroup(userId: string, code: string) {
  const g = await db.group.findUnique({ where: { inviteCode: code.trim().toUpperCase() } });
  if (!g) throw new JoinError('invalid');
  const member = await db.groupMember.findUnique({
    where: { groupId_userId: { groupId: g.id, userId } },
  });
  if (!member && env().GROUP_REQUIRES_PLAN === 'true' && !(await withTeacherPlan([userId])).size)
    throw new JoinError('needs_plan', g.name);
  await db.groupMember.upsert({
    where: { groupId_userId: { groupId: g.id, userId } },
    update: {},
    create: { groupId: g.id, userId, role: 'student' },
  });
  return g;
}

/** Picks published questions from the bank for a skill (mixed difficulty unless one is given). */
export async function pickBankQuestions(skillId: string, count: number, difficulty?: number) {
  const qs = await db.question.findMany({
    where: { skillId, reviewStatus: { in: [...PUBLISHED] }, ...(difficulty ? { difficulty } : {}) },
    select: { id: true },
  });
  return qs
    .sort(() => Math.random() - 0.5)
    .slice(0, count)
    .map((q) => q.id);
}

/**
 * "AI creates the homework": Claude writes new questions, each answer is re-computed by the verifier.
 * In MOCK_AI mode fresh template questions are used instead. New questions also enter the admin review queue.
 */
export async function generateAssignmentQuestions(
  teacherId: string,
  skillId: string,
  count: number,
  difficulty: number,
): Promise<string[]> {
  const ai = getAiProvider();
  const seed = Date.now().toString(36);
  let questions: ContentQuestion[];
  if (!ai.isMock) {
    // quota / budget reached: the homework is still made, from the verified bank
    try {
      await assertTeacherGenerate(teacherId);
    } catch (e) {
      if (e instanceof AiLimitError) return pickBankQuestions(skillId, count, difficulty);
      throw e;
    }
  }
  if (ai.isMock) {
    questions = freshTemplateQuestions(skillId, count, difficulty, seed);
  } else {
    const skill = await db.skill.findUniqueOrThrow({ where: { id: skillId } });
    const res = await generateQuestions(ai, {
      skillId,
      skillTitle: (skill.title as { en: string }).en,
      track: skillId.startsWith('sat') ? 'SAT Math' : 'School math',
      count,
      difficulty,
      mockSample: () => [],
    });
    await recordUsage(teacherId, res.usage);
    questions = [];
    for (const [i, q] of res.data.questions.entries()) {
      const expected =
        q.type === 'multiple_choice'
          ? q.choices?.find((c) => c.id === q.answer)?.text.replace(/\$/g, '')
          : q.answer;
      let verified = q.type === 'expression';
      if (!verified && expected && env().VERIFIER_URL) {
        try {
          const r = await fetch(`${env().VERIFIER_URL}/verify`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ verify: q.verify, expected, tolerance: 1e-3 }),
            signal: AbortSignal.timeout(3000),
          });
          verified = r.ok && ((await r.json()) as { match: boolean }).match;
        } catch {
          verified = false;
        }
      }
      if (!verified) continue; // mismatching answers are discarded (SPEC 4)
      const num = Number(
        q.answer.includes('/')
          ? Number(q.answer.split('/')[0]) / Number(q.answer.split('/')[1])
          : q.answer,
      );
      questions.push({
        id: `${skillId}-hw-${seed}-${i}`,
        skillId,
        difficulty: q.difficulty,
        type: q.type,
        ...localizeGenerated(q),
        answer: q.answer,
        answerCheck:
          q.type === 'multiple_choice'
            ? { kind: 'choice', value: q.answer }
            : q.type === 'expression'
              ? { kind: 'expression', value: q.answer, variables: ['x'] }
              : { kind: 'numeric', value: num, tolerance: 0.001 },
        tags: ['homework', 'ai'],
        source: 'generated',
        reviewStatus: 'auto_verified',
      });
    }
  }
  for (const q of questions) {
    await db.question.create({
      data: {
        id: q.id,
        skillId: q.skillId,
        difficulty: q.difficulty,
        type: q.type,
        stem: q.stem as Prisma.InputJsonValue,
        choices: (q.choices ?? undefined) as Prisma.InputJsonValue | undefined,
        answer: q.answer,
        answerCheck: q.answerCheck as Prisma.InputJsonValue,
        solutionSteps: q.solutionSteps as Prisma.InputJsonValue,
        hints: q.hints as Prisma.InputJsonValue,
        tags: q.tags,
        source: 'generated',
        reviewStatus: 'auto_verified',
      },
    });
  }
  return questions.map((q) => q.id);
}

export async function createAssignment(
  createdById: string,
  groupId: string,
  title: string,
  questionIds: string[],
  dueAt?: Date,
  lessonHref?: string,
) {
  return db.assignment.create({
    data: { groupId, createdById, title: title.slice(0, 120), questionIds, dueAt, lessonHref },
  });
}

/** Auto-grades a homework submission deterministically (SPEC 6: avtomatik tekshirilgan natijalar). */
export async function submitAssignment(
  userId: string,
  assignmentId: string,
  answers: Record<string, string>,
  locale = 'uz',
) {
  const a = await db.assignment.findFirstOrThrow({
    where: { id: assignmentId, ...studentAssignmentWhere(userId) },
  });
  const existing = await db.assignmentSubmission.findUnique({
    where: { assignmentId_userId: { assignmentId, userId } },
  });
  if (existing) return existing;
  const qs = await db.question.findMany({ where: { id: { in: a.questionIds } } });
  const responses = qs.map((q) => (answers[q.id] ?? '').slice(0, 300));
  const oks = await verifyResponses(
    qs.map((q, i) => ({
      check: q.answerCheck as unknown as AnswerCheck,
      response: responses[i]!,
    })),
  );
  const graded: Record<string, { response: string; correct: boolean }> = {};
  let correct = 0;
  qs.forEach((q, i) => {
    graded[q.id] = { response: responses[i]!, correct: !!oks[i] };
    if (oks[i]) correct++;
  });
  const answered = qs
    .map((q, i) => ({ q, ok: !!oks[i], response: responses[i]! }))
    .filter((a) => a.response);
  await db.attempt.createMany({
    data: answered.map(({ q, ok, response }) => ({
      userId,
      questionId: q.id,
      response,
      correct: ok,
      context: 'assignment',
      contextId: assignmentId,
    })),
  });
  for (const { q, ok } of answered)
    await updateMastery(userId, q.skillId, {
      correct: ok,
      firstAttempt: true,
      mc: q.type === 'multiple_choice',
    });
  const score = qs.length ? correct / qs.length : 0;
  await touchActivity(userId, Math.round(score * 30));
  // wrong answers come back at the start of the next lessons until solved
  await noteMissed(
    userId,
    qs.filter((q) => !graded[q.id]?.correct),
    locale,
  );
  return db.assignmentSubmission.create({
    data: { assignmentId, userId, answers: graded as Prisma.InputJsonValue, score },
  });
}

/** Group analytics: per-student scores and the hardest skills (lowest accuracy across members' attempts). */
export async function groupAnalytics(groupId: string) {
  const members = await db.groupMember.findMany({
    where: { groupId, role: 'student' },
    include: { user: { include: { profile: true } } },
  });
  const assignments = await db.assignment.findMany({
    where: { groupId },
    orderBy: { createdAt: 'desc' },
    include: { submissions: true },
  });
  const ids = members.map((m) => m.userId);
  const attempts = await db.attempt.findMany({
    where: {
      userId: { in: ids },
      createdAt: { gte: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) },
    },
    select: {
      correct: true,
      question: { select: { skillId: true, skill: { select: { title: true } } } },
    },
  });
  const bySkill = new Map<string, { title: unknown; correct: number; total: number }>();
  for (const a of attempts) {
    const s = bySkill.get(a.question.skillId) ?? {
      title: a.question.skill.title,
      correct: 0,
      total: 0,
    };
    s.total++;
    if (a.correct) s.correct++;
    bySkill.set(a.question.skillId, s);
  }
  const hardest = [...bySkill.entries()]
    .filter(([, s]) => s.total >= 3)
    .map(([skillId, s]) => ({
      skillId,
      title: s.title,
      accuracy: s.correct / s.total,
      total: s.total,
    }))
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 5);
  return { members, assignments, hardest };
}
