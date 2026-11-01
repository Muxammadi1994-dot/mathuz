'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { ScheduleError, bookSlot, cancelBooking } from '@/lib/services/schedule';

async function run(fn: () => Promise<unknown>) {
  const locale = await getLocale();
  try {
    await fn();
  } catch (e) {
    if (e instanceof ScheduleError) redirect(`/${locale}/schedule?error=${e.code}`);
    throw e;
  }
  revalidatePath(`/${locale}/schedule`);
  redirect(`/${locale}/schedule`);
}

export async function bookSlotAction(slotId: string) {
  const user = await requireUser(['student']);
  await run(() => bookSlot(user.id, slotId));
}

export async function cancelBookingAction(bookingId: string) {
  const user = await requireUser(['student']);
  await run(() => cancelBooking(user.id, bookingId));
}
