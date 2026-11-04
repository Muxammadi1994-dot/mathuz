import type { Localized } from '../schema';
import type { LocalizedSteps, ProofTask } from './types';

/** Raw strings keep LaTeX readable: r`\angle A` instead of '\\angle A'. */
export const r = String.raw;

export const L = (uz: string, ru: string, en: string): Localized => ({ uz, ru, en });

/** One rubric milestone worth `points`. */
export const pt = (
  points: number,
  uz: string,
  ru: string,
  en: string,
): ProofTask['rubric'][number] => ({ criterion: L(uz, ru, en), points });

/** The model proof: the same logical steps in each language. */
export const steps = (uz: string[], ru: string[], en: string[]): LocalizedSteps => ({ uz, ru, en });
