'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { isProgram } from '@/lib/services/curriculum';
import { db } from '@/lib/db';
import {
  createAssignment,
  createGroup,
  generateAssignmentQuestions,
  getTeacherGroup,
  pickBankQuestions,
} from '@/lib/services/groups';
import { logStaff } from '@/lib/services/staff';

const STAFF = ['teacher', 'center_admin'] as const;

export async function createGroupAction(form: FormData) {
  const user = await requireUser([...STAFF]);
  const d = z
    .object({
      name: z.string().trim().min(1).max(80),
      trackSlug: z.string().min(1).max(40),
      orgId: z.string().optional(),
    })
    .parse({
      name: form.get('name'),
      trackSlug: form.get('trackSlug'),
      orgId: form.get('orgId') || undefined,
    });
  if (
    d.orgId &&
    !(await db.organizationMember.findFirst({ where: { orgId: d.orgId, userId: user.id } }))
  )
    throw new Error('forbidden');
  if (!(await isProgram(d.trackSlug))) throw new Error('unknown program');
  const g = await createGroup(user.id, d.name, d.trackSlug, d.orgId);
  await logStaff(user.id, 'group.create', `group:${g.id}`, { name: d.name, track: d.trackSlug });
  redirect(`/${await getLocale()}/teacher/groups/${g.id}`);
}

export async function createOrgAction(form: FormData) {
  const user = await requireUser(['center_admin']);
  const name = z.string().trim().min(1).max(120).parse(form.get('name'));
  const org = await db.organization.create({
    data: { name, members: { create: { userId: user.id, role: 'center_admin' } } },
  });
  await logStaff(user.id, 'org.create', `org:${org.id}`, { name });
  revalidatePath(`/${await getLocale()}/teacher`);
}

const assignmentSchema = z.object({
  groupId: z.string(),
  title: z.string().trim().min(1).max(120),
  skillId: z.string().min(1),
  count: z.coerce.number().int().min(1).max(20),
  difficulty: z.coerce.number().int().min(0).max(5),
  source: z.enum(['bank', 'ai']),
  dueAt: z.string().optional(),
  withLesson: z.string().optional(),
});

export async function createAssignmentAction(form: FormData) {
  const user = await requireUser([...STAFF]);
  const d = assignmentSchema.parse(Object.fromEntries(form.entries()));
  const g = await getTeacherGroup(user.id, user.role, d.groupId);
  if (!g) throw new Error('forbidden');
  const ids =
    d.source === 'ai'
      ? await generateAssignmentQuestions(user.id, d.skillId, d.count, d.difficulty || 3)
      : await pickBankQuestions(d.skillId, d.count, d.difficulty || undefined);
  // "watch the AI lesson first": link the topic lesson of this concept
  const skill = d.withLesson
    ? await db.skill.findUnique({ where: { id: d.skillId }, select: { topicId: true } })
    : null;
  if (ids.length > 0) {
    const a = await createAssignment(
      user.id,
      g.id,
      d.title,
      ids,
      d.dueAt ? new Date(d.dueAt) : undefined,
      skill?.topicId ? `/stage/topic/${skill.topicId}` : undefined,
    );
    await logStaff(user.id, 'assignment.create', `group:${g.id}`, {
      assignment: a.id,
      title: d.title,
      skill: d.skillId,
      questions: ids.length,
      source: d.source,
    });
  }
  revalidatePath(`/${await getLocale()}/teacher/groups/${g.id}`);
}
