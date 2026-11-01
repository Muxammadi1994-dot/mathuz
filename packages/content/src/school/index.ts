import type { SkillDef } from '../gen/types';
import { primarySkills } from './primary';
import { grade5Skills } from './g5';
import { grade6Skills } from './g6';
import { grade7Skills } from './g7';
import { grade8Skills } from './g8';
import { grade9Skills } from './g9';
import { grade10Skills } from './g10';
import { grade11Skills } from './g11';

/**
 * Hand-authored content for the school knowledge-base concepts (grades 1–11): theory, worked
 * examples and question templates with SymPy `verify` expressions. Ids match `base/school.ts`.
 * Concepts listed here are served without any AI cost; the rest are filled by the expansion engine.
 */
export const schoolSkills: SkillDef[] = [
  ...primarySkills,
  ...grade5Skills,
  ...grade6Skills,
  ...grade7Skills,
  ...grade8Skills,
  ...grade9Skills,
  ...grade10Skills,
  ...grade11Skills,
];
