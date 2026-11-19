'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { revalidatePath } from 'next/cache';
import { freshTemplateQuestions } from '@mathuz/content';
import { getAiProvider, quickExample, type QuickExample } from '@mathuz/ai';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { AiLimitError, assertWithinLimit, recordUsage } from '@/lib/ai/usage';
import { createLiveRoom, getRoomForUser } from '@/lib/services/live';
import { livekitConfigured, startRecording, stopRecording } from '@/lib/live/livekit';
import { loc, locList } from '@/lib/utils';
import { logStaff } from '@/lib/services/staff';

export async function createLiveRoomAction(form: FormData) {
  const user = await requireUser(['teacher', 'center_admin']);
  const room = await createLiveRoom(
    user.id,
    user.role,
    String(form.get('groupId')),
    String(form.get('title') ?? ''),
  );
  await logStaff(user.id, 'live.start', `room:${room.id}`, { group: room.groupId });
  redirect(`/${await getLocale()}/live/${room.id}`);
}

async function hostRoom(roomId: string) {
  const user = await requireUser(['teacher', 'center_admin']);
  const access = await getRoomForUser(user.id, roomId);
  if (!access?.isHost) throw new Error('forbidden');
  return { user, room: access.room };
}

export async function endLiveRoomAction(roomId: string) {
  const { user, room } = await hostRoom(roomId);
  if (room.egressId) await stopRecording(room.egressId).catch(() => {});
  await db.liveRoom.update({
    where: { id: room.id },
    data: { endedAt: new Date(), egressId: null },
  });
  await logStaff(user.id, 'live.end', `room:${room.id}`, {
    slot: room.slotId,
    minutes: Math.round((Date.now() - room.startedAt.getTime()) / 60_000),
  });
  revalidatePath(`/${await getLocale()}/live/${room.id}`);
}

export async function toggleStudentsDrawAction(roomId: string) {
  const { room } = await hostRoom(roomId);
  await db.liveRoom.update({
    where: { id: room.id },
    data: { studentsCanDraw: !room.studentsCanDraw },
  });
  revalidatePath(`/${await getLocale()}/live/${room.id}`);
}

export async function toggleRecordingAction(roomId: string) {
  const { user, room } = await hostRoom(roomId);
  if (!livekitConfigured()) return;
  if (room.egressId) {
    await stopRecording(room.egressId);
    await db.liveRoom.update({ where: { id: room.id }, data: { egressId: null } });
    await logStaff(user.id, 'record.stop', `room:${room.id}`);
  } else {
    const egressId = await startRecording(`mathuz-${room.id}`);
    await db.liveRoom.update({ where: { id: room.id }, data: { egressId, recording: true } });
    await logStaff(user.id, 'record.start', `room:${room.id}`);
  }
  revalidatePath(`/${await getLocale()}/live/${room.id}`);
}

/** Teacher's AI helper: an instant example for a skill (template-based in MOCK_AI mode). */
export async function quickExampleAction(
  roomId: string,
  skillId: string,
  difficulty: number,
): Promise<QuickExample | { error: 'limit'; reason?: string }> {
  const { user } = await hostRoom(roomId);
  const locale = (await getLocale()) as 'uz' | 'ru' | 'en';
  try {
    await assertWithinLimit(user.id);
  } catch (e) {
    if (e instanceof AiLimitError) return { error: 'limit', reason: e.reason };
    throw e;
  }
  const skill = await db.skill.findUniqueOrThrow({ where: { id: skillId } });
  const res = await quickExample(getAiProvider(), {
    locale,
    topic: loc(skill.title, locale),
    difficulty,
    mock: () => {
      const q = freshTemplateQuestions(skillId, 1, difficulty, `live-${Date.now()}`)[0];
      if (!q) return { problem: loc(skill.title, locale), steps: ['—'], answer: '—' };
      const answer =
        q.type === 'multiple_choice'
          ? loc(q.choices?.find((c) => c.id === q.answer)?.text, locale)
          : q.answer;
      return { problem: loc(q.stem, locale), steps: locList(q.solutionSteps, locale), answer };
    },
  });
  await recordUsage(user.id, res.usage);
  return res.data;
}
