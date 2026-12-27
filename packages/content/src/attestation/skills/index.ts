import type { SkillDef } from '../../gen/types';
import { attAlgebraSkills } from './algebra';
import { attAnalysisSkills } from './analysis';
import { attGeometrySkills } from './geometry';
import { attProfessionSkills } from './profession';

/** Own skills of the teachers' attestation program, in the order of the specification. */
export const attestationSkills: SkillDef[] = [
  ...attAlgebraSkills,
  ...attAnalysisSkills,
  ...attGeometrySkills,
].map((s): SkillDef => ({ ...s, perLevel: s.perLevel ?? 8 }));
attestationSkills.push(...attProfessionSkills);
