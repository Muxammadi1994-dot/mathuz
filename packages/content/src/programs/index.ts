import type { SkillDef } from '../gen/types';
import { attestationSkills } from '../attestation/skills';
import { abituriyentSkills } from './abituriyent';
import { egeSkills } from './ege';
import { examSkills } from './exam';
import { nationalAlgebraSkills } from './national-algebra';
import { nationalAnalysisSkills } from './national-analysis';
import { nationalGeometrySkills } from './national-geometry';
import { nationalPairSkills } from './national-pairs';
import { nationalSolidSkills } from './national-solids';
import { nationalWordSkills } from './national-word';

/**
 * Hand-authored content for program-own concepts (exam task types and strategies defined in
 * `base/programs.ts`, plus GRE/GMAT outline task types). Seeded together with the programs.
 * The national-* and abituriyent files hold the Milliy sertifikat / DTM practice banks.
 */
export const programSkills: SkillDef[] = [
  ...egeSkills,
  ...examSkills,
  ...nationalWordSkills,
  ...nationalAlgebraSkills,
  ...nationalGeometrySkills,
  ...nationalAnalysisSkills,
  ...nationalPairSkills,
  ...nationalSolidSkills,
  ...abituriyentSkills,
  ...attestationSkills,
];
