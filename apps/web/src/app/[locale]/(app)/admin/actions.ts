'use server';

import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { ROLES, type AppRole } from '@/lib/auth/roles';
import { setReviewStatus, setRole } from '@/lib/services/admin';

export async function reviewAction(form: FormData) {
  await requireUser(['admin']);
  const id = z.string().min(1).parse(form.get('id'));
  const status = z.enum(['approved', 'rejected']).parse(form.get('status'));
  await setReviewStatus([id], status);
  revalidatePath(`/${await getLocale()}/admin`);
}

export async function setRoleAction(form: FormData) {
  const me = await requireUser(['admin']);
  const userId = z.string().min(1).parse(form.get('userId'));
  const role = z.enum(ROLES as unknown as [AppRole, ...AppRole[]]).parse(form.get('role'));
  if (userId === me.id) return; // admins cannot demote themselves by accident
  await setRole(userId, role);
  revalidatePath(`/${await getLocale()}/admin/users`);
}
