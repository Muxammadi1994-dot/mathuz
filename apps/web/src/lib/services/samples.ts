import 'server-only';
import { db } from '../db';
import { getTracks, trackSkillsOrdered } from './curriculum';

/** Programmes that get an open page of sample problems (exams people search for). */
export const SAMPLE_KINDS = ['exam', 'international'];

export async function sampleTracks() {
  return (await getTracks()).filter((t) => SAMPLE_KINDS.includes(t.kind));
}

/**
 * Up to `max` checked problems spread over the whole programme: one per concept, concepts taken evenly
 * from first to last, each at middle difficulty — so the page shows what the exam covers.
 */
export async function sampleProblems(slug: string, max = 24) {
  const ordered = await trackSkillsOrdered(slug, { withQuestions: true });
  if (!ordered.length) return [];
  const step = Math.max(1, ordered.length / max);
  const picked = Array.from(
    new Set(Array.from({ length: Math.min(max, ordered.length) }, (_, i) => Math.floor(i * step))),
  ).map((i) => ordered[i]!);
  const questions = await db.question.findMany({
    where: {
      skillId: { in: picked.map((o) => o.skill.id) },
      reviewStatus: { in: ['approved', 'auto_verified'] },
    },
    orderBy: [{ difficulty: 'asc' }, { id: 'asc' }],
  });
  return picked.flatMap((o) => {
    const qs = questions.filter((q) => q.skillId === o.skill.id);
    // middle difficulty if there is one, otherwise the closest
    const q = qs.sort((a, b) => Math.abs(a.difficulty - 3) - Math.abs(b.difficulty - 3))[0];
    return q ? [{ q, skillTitle: o.skill.title, topicTitle: o.topicTitle }] : [];
  });
}
