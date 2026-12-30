import 'server-only';
import { ATT_SESSIONS, ATT_SKILLS } from '@mathuz/content';
import type { SampleQuestionData } from '@/components/public/sample-question';
import { db } from '../db';
import { loc, locList } from '../utils';
import { sessionsOf } from './attestation';
import { PUBLISHED, toPublic } from './practice';

const LANGS = ['uz', 'ru', 'en'];

/** Questions of an open page with their answers and solutions, in the given order. */
export async function sampleQuestions(
  ids: string[],
  locale: string,
): Promise<SampleQuestionData[]> {
  const li = Math.max(0, LANGS.indexOf(locale));
  const rows = new Map(
    (
      await db.question.findMany({
        where: { id: { in: ids }, type: 'multiple_choice', reviewStatus: { in: [...PUBLISHED] } },
        include: { skill: { select: { title: true } } },
      })
    ).map((q) => [q.id, q]),
  );
  return ids.flatMap((id) => {
    const row = rows.get(id);
    if (!row) return [];
    const { skill, ...question } = row;
    const q = toPublic(question, locale);
    const session = ATT_SESSIONS.find((s) => sessionsOf(row.tags).includes(s.id));
    return [
      {
        q,
        topic: ATT_SKILLS.find((s) => s.id === row.skillId)?.title[li] ?? loc(skill.title, locale),
        session: session?.title[li],
        answer: row.answer,
        steps: locList(row.solutionSteps, locale),
      },
    ];
  });
}
