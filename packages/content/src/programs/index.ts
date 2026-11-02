import type { SkillDef } from '../gen/types';
import { egeSkills } from './ege';
import { examSkills } from './exam';

/**
 * Hand-authored content for program-own concepts (exam task types and strategies defined in
 * `base/programs.ts`, plus GRE/GMAT outline task types). Seeded together with the programs.
 */
export const programSkills: SkillDef[] = [...egeSkills, ...examSkills];
