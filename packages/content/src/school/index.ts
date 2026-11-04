import type { SkillDef } from '../gen/types';
import { primarySkills } from './primary';
import { grade5Skills } from './g5';
import { grade6Skills } from './g6';
import { grade7Skills } from './g7';
import { grade8Skills } from './g8';
import { grade9Skills } from './g9';
import { grade10Skills } from './g10';
import { grade11Skills } from './g11';
import { ext1_2Skills } from './ext-g1-2';
import { ext3_4Skills } from './ext-g3-4';
import { ext5_6Skills } from './ext-g5-6';
import { ext7_8Skills } from './ext-g7-8';
import { ext9_10Skills } from './ext-g9-10';
import { ext11Skills } from './ext-g11';
import { dts7_8Skills } from './ext-dts-g7-8';
import { dts9Skills } from './ext-dts-g9';
import { dts10Skills } from './ext-dts-g10';
import { dts11Skills } from './ext-dts-g11';
import { ps4_5Skills } from './ext-ps-g4-5';
import { ps6_7Skills } from './ext-ps-g6-7';
import { ps8_9Skills } from './ext-ps-g8-9';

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
  ...ext1_2Skills,
  ...ext3_4Skills,
  ...ext5_6Skills,
  ...ext7_8Skills,
  ...ext9_10Skills,
  ...ext11Skills,
  ...dts7_8Skills,
  ...dts9Skills,
  ...dts10Skills,
  ...dts11Skills,
  ...ps4_5Skills,
  ...ps6_7Skills,
  ...ps8_9Skills,
];
