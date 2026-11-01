/**
 * Compact authoring helpers for hand-written school content.
 *   num(stem, value, [step, …], [hint1, hint2, hint3], verify, answer?)
 *   mc(stem, correct, [distractor, …], [step, …], [hints…], verify?, target?)
 * Every Localized is T(uz, ru, en). Math goes inside $…$ (KaTeX).
 */
import type { Localized } from '../schema';
import { choice, numeric } from '../gen/helpers';
import { L, steps } from '../gen/text';
import type { Draft } from '../gen/types';

export const T = L;
export type Hints3 = [Localized, Localized, Localized];

export function num(
  stem: Localized,
  value: number,
  stepList: Localized[],
  hints: Hints3,
  verify: string,
  answer?: string,
): Draft {
  return numeric(stem, value, steps(...stepList), hints, { verify, ...(answer ? { answer } : {}) });
}

/** Multiple choice: first option correct. Options are LaTeX/plain strings or JSON.stringify(T(...)). */
export function mc(
  stem: Localized,
  correct: string,
  distractors: string[],
  stepList: Localized[],
  hints: Hints3,
  verify?: string,
  target?: string,
): Draft {
  return choice(stem, correct, distractors, steps(...stepList), hints, {
    ...(verify ? { verify } : {}),
    ...(target ? { target } : {}),
  });
}

/** A localized option for mc(): the same JSON form the builder parses. */
export const opt = (uz: string, ru: string, en: string) => JSON.stringify(L(uz, ru, en));
