'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { isPeriod } from '@/lib/payroll';
import { PayoutError, payTeacher, setRate, setStaffApproved } from '@/lib/services/staff';

const money = z.coerce.number().int().min(0).max(100_000_000);

async function back(teacherId: string, period?: string, error?: string) {
  const locale = await getLocale();
  revalidatePath(`/${locale}/admin/teachers`);
  const q = new URLSearchParams();
  if (period) q.set('period', period);
  if (error) q.set('error', error);
  redirect(`/${locale}/admin/teachers/${teacherId}${q.size ? `?${q}` : ''}`);
}

export async function setRateAction(teacherId: string, form: FormData) {
  const admin = await requireUser(['admin']);
  const r = z
    .object({ individual: money, smallGroup: money, group: money, perStudent: money })
    .parse(Object.fromEntries(form.entries()));
  await setRate(admin.id, teacherId, r);
  const period = String(form.get('period') ?? '');
  return back(teacherId, isPeriod(period) ? period : undefined);
}

export async function payTeacherAction(teacherId: string, period: string, form: FormData) {
  const admin = await requireUser(['admin']);
  if (!isPeriod(period)) throw new Error('bad period');
  try {
    await payTeacher(admin.id, teacherId, period, String(form.get('note') ?? '').trim());
  } catch (e) {
    if (e instanceof PayoutError) return back(teacherId, period, e.code);
    throw e;
  }
  return back(teacherId, period);
}

export async function setStaffActiveAction(teacherId: string, active: boolean) {
  const admin = await requireUser(['admin']);
  await setStaffApproved(admin.id, teacherId, active);
  return back(teacherId);
}
