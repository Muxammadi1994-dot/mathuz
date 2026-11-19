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

/** Approves every question shown on the queue page at once. */
export async function bulkReviewAction(form: FormData) {
  await requireUser(['admin']);
  const ids = z
    .string()
    .parse(form.get('ids'))
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)
    .slice(0, 100);
  const status = z.enum(['approved', 'rejected']).parse(form.get('status'));
  if (ids.length) await setReviewStatus(ids, status);
  revalidatePath(`/${await getLocale()}/admin`);
}

/** Every question whose answer SymPy re-computed (auto_verified) becomes approved. */
export async function approveAllVerifiedAction() {
  await requireUser(['admin']);
  const { db } = await import('@/lib/db');
  await db.question.updateMany({
    where: { reviewStatus: 'auto_verified' },
    data: { reviewStatus: 'approved' },
  });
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

/** Payment received (manual mode): the student's plan request becomes active. */
export async function confirmPurchaseAction(id: string) {
  await requireUser(['admin']);
  const { confirmPurchase } = await import('@/lib/services/subscriptions');
  await confirmPurchase(id);
  revalidatePath(`/${await getLocale()}/admin/users`);
}

export async function rejectPurchaseAction(id: string) {
  await requireUser(['admin']);
  const { rejectPurchase } = await import('@/lib/services/subscriptions');
  await rejectPurchase(id);
  revalidatePath(`/${await getLocale()}/admin/users`);
}

/** Approves a self-registered teacher / centre account (it may then work with children). */
export async function approveStaffAction(userId: string) {
  const admin = await requireUser(['admin']);
  const { setStaffApproved } = await import('@/lib/services/staff');
  await setStaffApproved(admin.id, userId, true);
  revalidatePath(`/${await getLocale()}/admin/users`);
}
