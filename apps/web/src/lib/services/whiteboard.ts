import 'server-only';
import type { Prisma } from '@prisma/client';
import { db } from '../db';

export interface BoardPage {
  id: string;
  elements: unknown[];
}
export interface BoardScene {
  pages: BoardPage[];
  files: Record<string, unknown>;
}

export const EMPTY_SCENE: BoardScene = { pages: [{ id: 'p1', elements: [] }], files: {} };
/** Max serialized scene size (images included). */
export const MAX_SCENE_BYTES = 4_000_000;

export async function createBoard(
  userId: string,
  title: string,
  context?: { questionId?: string; stem?: string },
  liveRoomId?: string,
) {
  return db.whiteboard.create({
    data: {
      userId,
      title: title.slice(0, 120) || 'Untitled',
      scene: EMPTY_SCENE as unknown as Prisma.InputJsonValue,
      context: context as Prisma.InputJsonValue | undefined,
      liveRoomId,
    },
  });
}

export async function getBoard(userId: string, id: string) {
  return db.whiteboard.findFirst({ where: { id, userId } });
}

export async function saveBoard(userId: string, id: string, scene: BoardScene, title?: string) {
  const size = JSON.stringify(scene).length;
  if (size > MAX_SCENE_BYTES) throw new Error('scene_too_large');
  const res = await db.whiteboard.updateMany({
    where: { id, userId },
    data: {
      scene: scene as unknown as Prisma.InputJsonValue,
      ...(title ? { title: title.slice(0, 120) } : {}),
    },
  });
  if (res.count === 0) throw new Error('not_found');
}

export async function listBoards(userId: string) {
  return db.whiteboard.findMany({
    where: { userId, liveRoomId: null },
    orderBy: { updatedAt: 'desc' },
    select: { id: true, title: true, updatedAt: true },
  });
}
