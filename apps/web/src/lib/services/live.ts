import 'server-only';
import type { Prisma } from '@prisma/client';
import { db } from '../db';
import { mergeElements, type VersionedElement } from '../live/board-merge';
import { getTeacherGroup } from './groups';

export interface LiveScene {
  rev: number;
  elements: VersionedElement[];
  files: Record<string, unknown>;
}

export async function createLiveRoom(userId: string, role: string, groupId: string, title: string) {
  const g = await getTeacherGroup(userId, role, groupId);
  if (!g) throw new Error('forbidden');
  // only one active lesson per group
  await db.liveRoom.updateMany({
    where: { groupId, endedAt: null },
    data: { endedAt: new Date() },
  });
  const room = await db.liveRoom.create({
    data: { groupId, hostId: userId, title: title.slice(0, 120) || g.name },
  });
  await db.whiteboard.create({
    data: {
      userId,
      title: room.title,
      liveRoomId: room.id,
      scene: { rev: 0, elements: [], files: {} } as Prisma.InputJsonValue,
    },
  });
  return room;
}

/** Host or a member of the room's group may enter. */
export async function getRoomForUser(userId: string, roomId: string) {
  const room = await db.liveRoom.findUnique({
    where: { id: roomId },
    include: { group: true, slot: true },
  });
  if (!room) return null;
  if (room.hostId === userId) return { room, isHost: true };
  const member = room.groupId
    ? await db.groupMember.findUnique({
        where: { groupId_userId: { groupId: room.groupId, userId } },
      })
    : null;
  // scheduled individual / small-group lessons: students with a booking
  const booked = room.slotId
    ? await db.booking.findFirst({
        where: { slotId: room.slotId, studentId: userId, status: { not: 'cancelled' } },
      })
    : null;
  return member || booked ? { room, isHost: false } : null;
}

export async function activeRoomsForStudent(userId: string) {
  return db.liveRoom.findMany({
    where: {
      endedAt: null,
      OR: [
        { group: { members: { some: { userId } } } },
        { slot: { bookings: { some: { studentId: userId, status: { not: 'cancelled' } } } } },
      ],
    },
    include: { group: true },
  });
}

async function liveBoard(roomId: string) {
  return db.whiteboard.findFirstOrThrow({ where: { liveRoomId: roomId } });
}

/**
 * Poll answer for `?rev=since`: when the room's mirrored `board_rev` (already loaded with the room) equals the
 * client's revision, the scene JSON is not read at all; otherwise the scene is loaded and returned.
 */
export async function pollLiveScene(
  room: { id: string; boardRev: number },
  since: number,
): Promise<{ rev: number; scene: LiveScene | null }> {
  if (room.boardRev === since) return { rev: since, scene: null };
  const scene = await readLiveScene(room.id);
  return { rev: scene.rev, scene: scene.rev === since ? null : scene };
}

export async function readLiveScene(roomId: string): Promise<LiveScene> {
  return (await liveBoard(roomId)).scene as unknown as LiveScene;
}

/**
 * Merges an editor's elements into the shared scene (element-level, highest version wins) inside a
 * serializable transaction so concurrent writers don't lose updates. Returns the new revision.
 */
export async function pushLiveScene(
  roomId: string,
  elements: VersionedElement[],
  files: Record<string, unknown>,
): Promise<number> {
  return db.$transaction(
    async (tx) => {
      const b = await tx.whiteboard.findFirstOrThrow({ where: { liveRoomId: roomId } });
      const cur = b.scene as unknown as LiveScene;
      const next: LiveScene = {
        rev: cur.rev + 1,
        elements: mergeElements(cur.elements, elements),
        files: { ...cur.files, ...files },
      };
      if (JSON.stringify(next).length > 4_000_000) throw new Error('scene_too_large');
      await tx.whiteboard.update({
        where: { id: b.id },
        data: { scene: next as unknown as Prisma.InputJsonValue },
      });
      // mirrored so polls can compare the revision without loading the scene
      await tx.liveRoom.update({ where: { id: roomId }, data: { boardRev: next.rev } });
      return next.rev;
    },
    { isolationLevel: 'Serializable' },
  );
}

/** Starts (or re-opens) the live room of a scheduled lesson. */
export async function startSlotRoom(teacherId: string, slotId: string) {
  const slot = await db.teacherSlot.findFirstOrThrow({
    where: { id: slotId, teacherId },
    include: { room: true },
  });
  if (slot.room && !slot.room.endedAt) return slot.room;
  if (slot.room) await db.liveRoom.update({ where: { id: slot.room.id }, data: { slotId: null } });
  const room = await db.liveRoom.create({
    data: {
      slotId,
      groupId: slot.groupId,
      hostId: teacherId,
      title: (slot.topic || 'Live lesson').slice(0, 120),
    },
  });
  await db.whiteboard.create({
    data: {
      userId: teacherId,
      title: room.title,
      liveRoomId: room.id,
      scene: { rev: 0, elements: [], files: {} } as Prisma.InputJsonValue,
    },
  });
  return room;
}
