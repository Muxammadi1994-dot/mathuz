'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { JoinError, joinGroup, submitAssignment } from '@/lib/services/groups';
import { resolveNote, retryMissed } from '@/lib/services/review';

export async function joinGroupAction(form: FormData) {
  const user = await requireUser(['student']);
  const code = String(form.get('code') ?? '');
  let target: string;
  try {
    const g = await joinGroup(user.id, code);
    target = `joined=${encodeURIComponent(g.name)}`;
  } catch (e) {
    if (!(e instanceof JoinError)) throw e;
    target =
      e.code === 'needs_plan' ? `needsPlan=${encodeURIComponent(e.groupName ?? '')}` : 'invalid=1';
  }
  redirect(`/${await getLocale()}/homework?${target}`);
}

export async function submitAssignmentAction(
  assignmentId: string,
  answers: Record<string, string>,
) {
  const user = await requireUser(['student']);
  const parsed = z.record(z.string(), z.string().max(300)).parse(answers);
  await submitAssignment(user.id, assignmentId, parsed, await getLocale());
  redirect(`/${await getLocale()}/homework/${assignmentId}`);
}

/** Review of earlier misunderstandings: retry a missed question. */
export async function retryNoteAction(noteId: string, response: string) {
  const user = await requireUser(['student']);
  return retryMissed(user.id, String(noteId), String(response).slice(0, 300), await getLocale());
}

/** "Now I understand": closes a note. */
export async function resolveNoteAction(noteId: string) {
  const user = await requireUser(['student']);
  await resolveNote(user.id, String(noteId));
}
