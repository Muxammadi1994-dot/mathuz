import type { AnswerCheck, Localized, QuestionType } from '../schema';
import type { Rng } from './rng';
import type { LocalizedSteps } from './text';

export type Level = 'easy' | 'medium' | 'hard';
export const LEVEL_DIFFICULTY: Record<Level, number> = { easy: 2, medium: 3, hard: 4 };

export interface Draft {
  type: QuestionType;
  stem: Localized;
  /** For multiple choice: options; the first entry is the correct one (shuffled later). */
  options?: string[];
  answer: string;
  check: AnswerCheck;
  steps: LocalizedSteps;
  hints: [Localized, Localized, Localized];
  tags?: string[];
}

export type Template = (rng: Rng, level: Level) => Draft;

export interface SkillDef {
  id: string;
  title: Localized;
  theory: Localized;
  /** One template per level (easy/medium/hard). */
  templates: Record<Level, Template>;
  /** Practice questions stored per level (default QUESTIONS_PER_LEVEL); larger for exam banks. */
  perLevel?: number;
}

export interface TopicDef {
  id: string;
  title: Localized;
  skills: SkillDef[];
}

export interface UnitDef {
  id: string;
  title: Localized;
  topics: TopicDef[];
}
