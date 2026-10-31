import 'server-only';
import { db } from '../db';

export async function getTracks() {
  return db.track.findMany({ orderBy: { order: 'asc' } });
}

export async function getTrackTree(slug: string) {
  return db.track.findUnique({
    where: { slug },
    include: {
      units: {
        orderBy: { order: 'asc' },
        include: {
          topics: {
            orderBy: { order: 'asc' },
            include: {
              skills: {
                orderBy: { order: 'asc' },
                include: { _count: { select: { questions: true } } },
              },
            },
          },
        },
      },
    },
  });
}

export async function getSkill(id: string) {
  return db.skill.findUnique({
    where: { id },
    include: { topic: { include: { unit: { include: { track: true } } } } },
  });
}

export async function getMasteryMap(userId: string) {
  const rows = await db.skillMastery.findMany({ where: { userId } });
  return new Map(rows.map((r) => [r.skillId, r]));
}
