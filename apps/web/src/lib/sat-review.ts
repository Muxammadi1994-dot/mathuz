import { SAT_SECONDS_PER_QUESTION } from './sat-score';

/** Why a question was lost. The app guesses from the time and the text; the learner corrects the guess. */
export const SAT_ERROR_TYPES = ['language', 'concept', 'calc', 'time'] as const;
export type SatErrorType = (typeof SAT_ERROR_TYPES)[number];

export const isErrorType = (x: string): x is SatErrorType =>
  (SAT_ERROR_TYPES as readonly string[]).includes(x);

/** Words of an English stem without the formulas. */
export const stemWords = (stem: string) =>
  stem
    .replace(/\$[^$]*\$/g, ' ')
    .split(/[^A-Za-z]+/)
    .filter((w) => w.length > 1).length;

export function guessErrorType(q: {
  answered: boolean;
  ms: number;
  words: number;
  difficulty: number;
}): SatErrorType {
  if (!q.answered) return 'time';
  if (q.words >= 40) return 'language';
  // a quick wrong answer to a question of a known kind is a slip
  if (q.ms > 0 && q.ms < 30_000 && q.difficulty <= 3) return 'calc';
  if (q.ms > 2 * SAT_SECONDS_PER_QUESTION * 1000 || q.difficulty >= 4) return 'concept';
  return 'calc';
}
