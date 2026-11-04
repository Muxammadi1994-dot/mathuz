import 'server-only';
import type { Locale, StageLesson } from '@mathuz/ai';
import { storedTopicStage } from './lesson-engine';

export const STAGE_LEVEL = 'stage';

export type StageSource =
  | { kind: 'topic'; id: string }
  | { kind: 'course'; id: string }
  | { kind: 'concept'; id: string };

type Resolver = (id: string, locale: Locale, userId: string) => Promise<StageLesson | null>;
const resolvers: Partial<Record<StageSource['kind'], Resolver>> = {
  // topic board lessons are written by the lesson engine in the background; questions use the stored one
  topic: (id, locale) => storedTopicStage(id, locale),
};

/** Lets other modules (courses) plug in their own stage lesson source. */
export function registerStageResolver(kind: StageSource['kind'], r: Resolver) {
  resolvers[kind] = r;
}

export async function loadStage(src: StageSource, locale: Locale, userId: string) {
  const r = resolvers[src.kind];
  return r ? r(src.id, locale, userId) : null;
}

/** Plain-text context for in-lesson questions: material (without markup) + the current step. */
export function stageContext(l: StageLesson, step: number): string {
  const material = l.materialLatex
    .replace(/\\[a-zA-Z]+\*?(\[[^\]]*\])?/g, ' ')
    .replace(/[{}]/g, ' ')
    .replace(/\s+/g, ' ');
  const cur = l.steps[Math.max(0, Math.min(l.steps.length - 1, step))];
  return `${l.title}\n${material.slice(0, 5000)}\n\nCurrent step: ${cur?.say ?? ''}`;
}
