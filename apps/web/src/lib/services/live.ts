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
  const room = await db.liveRoom.findUnique({ where: { id: roomId }, include: { group: true } });
  if (!room) return null;
  if (room.hostId === userId) return { room, isHost: true };
  const member = await db.groupMember.findUnique({
    where: { groupId_userId: { groupId: room.groupId, userId } },
  });
  return member ? { room, isHost: false } : null;
}

export async function activeRoomsForStudent(userId: string) {
  return db.liveRoom.findMany({
    where: { endedAt: null, group: { members: { some: { userId } } } },
    include: { group: true },
  });
}

async function liveBoard(roomId: string) {
  return db.whiteboard.findFirstOrThrow({ where: { liveRoomId: roomId } });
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
      return next.rev;
    },
    { isolationLevel: 'Serializable' },
  );
}
