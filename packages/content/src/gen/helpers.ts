import type { Localized } from '../schema';
import type { Draft } from './types';
import { fmt, type LocalizedSteps } from './text';

type Hints = [Localized, Localized, Localized];

/** Numeric (grid-in) draft. `answer` may be a plain fraction like "3/4". */
export function numeric(
  stem: Localized,
  value: number,
  stepsL: LocalizedSteps,
  hints: Hints,
  opts: { answer?: string; tolerance?: number; verify?: string } = {},
): Draft & { verify?: string } {
  const isFrac = opts.answer?.includes('/') ?? false;
  return {
    type: 'numeric',
    stem,
    answer: opts.answer ?? fmt(value),
    check: {
      kind: 'numeric',
      value,
      tolerance: opts.tolerance ?? (isFrac || !Number.isInteger(value) ? 0.001 : 1e-6),
    },
    steps: stepsL,
    hints,
    verify: opts.verify,
  };
}

/** Multiple-choice draft; the first option is the correct one (shuffled when built). */
export function choice(
  stem: Localized,
  correct: string,
  distractors: string[],
  stepsL: LocalizedSteps,
  hints: Hints,
  opts: { verify?: string; target?: string } = {},
): Draft & { verify?: string; verifyTarget?: string } {
  const seen = new Set<string>([correct]);
  const opts4: string[] = [correct];
  for (const d of distractors) {
    if (!seen.has(d)) {
      seen.add(d);
      opts4.push(d);
    }
    if (opts4.length === 4) break;
  }
  if (opts4.length < 4) throw new Error(`not enough distinct distractors for ${correct}`);
  return {
    type: 'multiple_choice',
    stem,
    options: opts4,
    answer: correct,
    check: { kind: 'choice', value: correct },
    steps: stepsL,
    hints,
    verify: opts.verify,
    verifyTarget: opts.target,
  };
}

/** Expression-answer draft (checked for symbolic equivalence). */
export function expression(
  stem: Localized,
  answer: string,
  variables: string[],
  stepsL: LocalizedSteps,
  hints: Hints,
): Draft {
  return {
    type: 'expression',
    stem,
    answer,
    check: { kind: 'expression', value: answer, variables },
    steps: stepsL,
    hints,
  };
}

/** Wraps a number as inline LaTeX ($...$). */
export const m = (s: string | number) => `$${s}$`;
