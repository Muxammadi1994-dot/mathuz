import type { Figure } from '../../figure';
import { draftToQuestion, type GeneratedQuestion } from '../../gen/build';
import { Rng } from '../../gen/rng';
import type { Draft, Level } from '../../gen/types';

/**
 * One question of a past attestation session. The mathematics (numbers, condition) is the exam's; the wording,
 * the drawing, the solution and the hints are ours. Never paste text or pictures of other authors.
 */
export interface PastItem {
  /** number inside the session's archive (order of our source; the real papers differ per person) */
  no: number;
  /** id from attestation/meta.ts */
  skill: string;
  /** 2 easy · 3 medium · 4 hard · 5 very hard */
  difficulty: 2 | 3 | 4 | 5;
  draft: Draft & { verify?: string; verifyTarget?: string };
  figure?: Figure;
  /** other sessions in which the same task (possibly with other numbers) appeared */
  also?: string[];
}

export const past = (
  no: number,
  skill: string,
  difficulty: PastItem['difficulty'],
  draft: PastItem['draft'],
  extra: Pick<PastItem, 'figure' | 'also'> = {},
): PastItem => ({ no, skill, difficulty, draft, ...extra });

const LEVEL: Record<number, Level> = { 2: 'easy', 3: 'medium', 4: 'hard', 5: 'hard' };

export function pastQuestions(session: string, items: PastItem[]): GeneratedQuestion[] {
  return items.map((it) => {
    const id = `att-${session}-${String(it.no).padStart(3, '0')}`;
    const q = draftToQuestion(
      { ...it.draft, figure: it.figure ?? it.draft.figure },
      it.skill,
      LEVEL[it.difficulty]!,
      0,
      new Rng(id),
    );
    return {
      ...q,
      id,
      difficulty: it.difficulty,
      tags: [
        ...q.tags,
        `past:${session}`,
        `no:${it.no}`,
        ...(it.also ?? []).map((x) => `past:${x}`),
      ],
      source: 'manual' as const,
    };
  });
}
