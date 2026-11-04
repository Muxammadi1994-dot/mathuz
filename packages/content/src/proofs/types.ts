import type { Localized } from '../schema';

/** Steps written per language (the model proof, line by line). */
export type LocalizedSteps = { uz: string[]; ru: string[]; en: string[] };

/**
 * A "prove that…" task. It is not auto-checked like a question: the student writes the proof (or photographs it)
 * and the AI grades it against the rubric, comparing with the model proof.
 */
export interface ProofTask {
  /** stable id, e.g. "proof-g7-isosceles-base-angles" */
  id: string;
  /** the concept it belongs to (an existing skill id) */
  skillId: string;
  grade: number;
  /** 1 easy · 2 standard · 3 hard (exam / olympiad) */
  difficulty: 1 | 2 | 3;
  /** the statement to prove, math in $...$ */
  statement: Localized;
  /** a short description of a figure if the task needs one ("triangle ABC, AB = AC, AM — median") */
  figure?: Localized;
  /** what a complete proof must contain; points add up to the task's maximum (3–6) */
  rubric: { criterion: Localized; points: number }[];
  /** a complete model proof, one logical step per line */
  modelProof: LocalizedSteps;
  /** two hints: the idea, then the key step (never the whole proof) */
  hints: [Localized, Localized];
  /** proof technique taught by the task */
  method:
    | 'direct'
    | 'contradiction'
    | 'induction'
    | 'congruence'
    | 'similarity'
    | 'algebraic'
    | 'counting'
    | 'invariant'
    | 'extremal';
}

export const proofMaxPoints = (t: ProofTask) => t.rubric.reduce((a, r) => a + r.points, 0);
