/**
 * The "prove that…" bank: original proof tasks for grades 5–11 and the exam / olympiad level,
 * each tied to an existing curriculum concept. Graded by the AI against the rubric and model proof.
 */
import { ALGEBRA_PROOFS } from './algebra';
import { GEOMETRY_PROOFS } from './geometry';
import { NUMBER_THEORY_PROOFS } from './number-theory';
import type { ProofTask } from './types';

export const PROOF_TASKS: ProofTask[] = [
  ...NUMBER_THEORY_PROOFS,
  ...ALGEBRA_PROOFS,
  ...GEOMETRY_PROOFS,
].sort((a, b) => a.grade - b.grade || a.difficulty - b.difficulty || a.id.localeCompare(b.id));

const BY_ID = new Map(PROOF_TASKS.map((t) => [t.id, t]));

/** A proof task by its id (undefined if unknown). */
export const getProofTask = (id: string): ProofTask | undefined => BY_ID.get(id);

/** Proof tasks attached to one concept, easiest first. */
export const proofTasksForSkill = (skillId: string): ProofTask[] =>
  PROOF_TASKS.filter((t) => t.skillId === skillId);
