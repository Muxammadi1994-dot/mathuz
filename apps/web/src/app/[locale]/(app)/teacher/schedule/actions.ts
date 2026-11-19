'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { SLOT_MODES } from '@/lib/booking';
import { ScheduleError, cancelSlot, createSlot, markAttendance } from '@/lib/services/schedule';
import { startSlotRoom } from '@/lib/services/live';
import { logStaff } from '@/lib/services/staff';

const ROLES = ['teacher', 'center_admin', 'admin'] as const;

const slotSchema = z.object({
  startsAt: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/),
  tzOffset: z.coerce.number().int().min(-900).max(900).default(0),
  minutes: z.coerce.number().int().min(15).max(240),
  mode: z.enum(SLOT_MODES),
  capacity: z.coerce.number().int().min(1).max(100).default(1),
  trackSlug: z.string().max(40).optional(),
  groupId: z.string().max(40).optional(),
  topic: z.string().trim().max(120).optional(),
});

async function back(error?: string) {
  const locale = await getLocale();
  revalidatePath(`/${locale}/teacher/schedule`);
  redirect(`/${locale}/teacher/schedule${error ? `?error=${error}` : ''}`);
}

export async function createSlotAction(form: FormData) {
  const user = await requireUser([...ROLES]);
  const d = slotSchema.parse(Object.fromEntries([...form.entries()].filter(([, v]) => v !== '')));
  // datetime-local is the teacher's wall clock; getTimezoneOffset() is minutes behind UTC
  const startsAt = new Date(new Date(`${d.startsAt}:00Z`).getTime() + d.tzOffset * 60_000);
  try {
    const slot = await createSlot(user, {
      startsAt,
      minutes: d.minutes,
      mode: d.groupId ? 'group' : d.mode,
      capacity: d.capacity,
      trackSlug: d.trackSlug,
      groupId: d.groupId,
      topic: d.topic,
    });
    await logStaff(user.id, 'slot.create', `slot:${slot.id}`, {
      startsAt: slot.startsAt.toISOString(),
      mode: slot.mode,
      minutes: d.minutes,
      groupId: slot.groupId,
    });
  } catch (e) {
    if (e instanceof ScheduleError) return back(e.code);
    throw e;
  }
  return back();
}

export async function cancelSlotAction(slotId: string) {
  const user = await requireUser([...ROLES]);
  try {
    await cancelSlot(user.id, slotId);
  } catch (e) {
    if (e instanceof ScheduleError) return back(e.code);
    throw e;
  }
  await logStaff(user.id, 'slot.cancel', `slot:${slotId}`);
  return back();
}

export async function attendanceAction(slotId: string, form: FormData) {
  const user = await requireUser([...ROLES]);
  const present = new Set(form.getAll('present').map(String));
  let total = 0;
  try {
    total = await markAttendance(user.id, slotId, present);
  } catch (e) {
    if (e instanceof ScheduleError) return back(e.code);
    throw e;
  }
  await logStaff(user.id, 'attendance.mark', `slot:${slotId}`, { present: present.size, total });
  return back();
}

export async function startSlotLiveAction(slotId: string) {
  const user = await requireUser([...ROLES]);
  const room = await startSlotRoom(user.id, slotId);
  await logStaff(user.id, 'live.start', `slot:${slotId}`, { room: room.id });
  redirect(`/${await getLocale()}/live/${room.id}`);
}
