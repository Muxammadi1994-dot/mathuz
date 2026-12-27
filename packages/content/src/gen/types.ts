import type { Figure } from '../figure';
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
  /** drawing shown under the stem */
  figure?: Figure;
  /**
   * Paired open task (Milliy sertifikat 36–45 a/b): part b) with the same condition. The builder
   * stores the draft as two questions `<id>a` / `<id>b` tagged `pair:<id>` and `part:a` / `part:b`.
   */
  partB?: Draft;
  /** Paired task: the whole statement "condition a) … b) …" (worked examples show it). */
  pairStem?: Localized;
  /**
   * Matching task (Milliy sertifikat 33–35): the other questions about the same condition. All of them
   * list the same options (each with its own correct one first). The builder stores the members as
   * `<id>-1`, `<id>-2`, … tagged `set:<id>` and `item:1`, `item:2`, … with one common option order.
   */
  set?: Draft[];
  /** Matching task: the condition with all its questions (worked examples show it). */
  setStem?: Localized;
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
  /**
   * More task kinds per level, stored after the base questions (`<skill>-e6`, `-e7`, …), so the ids and the
   * content of the first ones never change. Every kind is stored EXTRA_PER_KIND[level] times.
   */
  extra?: Partial<Record<Level, Template[]>>;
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
