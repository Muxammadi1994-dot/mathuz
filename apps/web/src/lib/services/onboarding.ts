import 'server-only';
import { db } from '../db';
import { STUDY_CONTEXTS } from './plan';

export const START_HIDDEN_COOKIE = 'om_start_hidden';

export type StartStep = 'program' | 'diagnostic' | 'practice' | 'lesson' | 'exam';

/** "Getting started" checklist for a new student, computed from what they have actually done. */
export async function startChecklist(userId: string) {
  const [enrolled, diag, attempts, stage, mock] = await Promise.all([
    db.programEnrollment.count({ where: { userId } }),
    db.diagnosticSession.count({ where: { userId, completedAt: { not: null } } }),
    // answers in the diagnostic or an exam are not practice
    db.attempt.count({ where: { userId, context: { in: STUDY_CONTEXTS } } }),
    db.userMilestone.count({ where: { userId, key: 'lesson' } }),
    db.mockTestResult.count({ where: { userId } }),
  ]);
  const steps: { id: StartStep; done: boolean; href: string }[] = [
    { id: 'program', done: enrolled > 0, href: '/programs' },
    { id: 'diagnostic', done: diag > 0, href: '/diagnostic' },
    { id: 'lesson', done: stage > 0, href: '/map' },
    { id: 'practice', done: attempts >= 10, href: '/map' },
    { id: 'exam', done: mock > 0, href: '/programs' },
  ];
  return { steps, done: steps.filter((s) => s.done).length };
}

/** Records a first-time action once (no-op afterwards). */
export async function markMilestone(userId: string, key: string) {
  await db.userMilestone.upsert({
    where: { userId_key: { userId, key } },
    update: {},
    create: { userId, key },
  });
}
