'use server';

import { getLocale } from 'next-intl/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { isProgram } from '@/lib/services/curriculum';
import { AuthError, setPassword } from '@/lib/auth/session';
import { createChildAccount, isParentOf } from '@/lib/services/family';

const schema = z.object({
  displayName: z.string().trim().min(1).max(80),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_.]{3,30}$/),
  password: z.string().min(6).max(100),
  birthYear: z.coerce.number().int().min(2000).max(2030),
  grade: z.coerce.number().int().min(1).max(11).optional(),
  trackSlug: z.string().min(1).max(40),
});

export interface AddChildState {
  error?: string;
  ok?: boolean;
}

export async function addChildAction(_prev: AddChildState, form: FormData): Promise<AddChildState> {
  const user = await requireUser(['parent', 'teacher', 'center_admin']);
  const parsed = schema.safeParse({
    ...Object.fromEntries(form.entries()),
    grade: form.get('grade') || undefined,
  });
  if (!parsed.success || !(await isProgram(parsed.data.trackSlug))) return { error: 'invalid' };
  try {
    await createChildAccount(user.id, { ...parsed.data, locale: await getLocale() });
  } catch (e) {
    if (e instanceof AuthError) return { error: 'exists' };
    throw e;
  }
  revalidatePath(`/${await getLocale()}/parent`);
  return { ok: true };
}

export interface ChildPasswordState {
  error?: string;
  ok?: boolean;
}

/** A parent sets a new password for their child's account (children have no email or Telegram to reset with). */
export async function setChildPasswordAction(
  childId: string,
  _prev: ChildPasswordState,
  form: FormData,
): Promise<ChildPasswordState> {
  const user = await requireUser(['parent', 'teacher', 'center_admin']);
  if (!(await isParentOf(user.id, childId))) return { error: 'forbidden' };
  const password = String(form.get('password') ?? '');
  if (password.length < 6 || password.length > 100) return { error: 'short' };
  await setPassword(childId, password);
  return { ok: true };
}
