import { L } from '../gen/text';
import type { SkillDef, UnitDef } from '../gen/types';
import { algebraSkills } from './algebra';
import { advancedSkills } from './advanced';
import { dataSkills } from './data';
import { geometrySkills } from './geometry';

/** In the SAT track every topic holds exactly one skill (topic id = skill id + '-t'). */
const asTopics = (skills: SkillDef[]) =>
  skills.map((s) => ({ id: `${s.id}-t`, title: s.title, skills: [s] }));

export const satUnits: UnitDef[] = [
  { id: 'sat-algebra', title: L('Algebra', 'Алгебра', 'Algebra'), topics: asTopics(algebraSkills) },
  {
    id: 'sat-advanced',
    title: L('Yuqori matematika', 'Продвинутая математика', 'Advanced Math'),
    topics: asTopics(advancedSkills),
  },
  {
    id: 'sat-data',
    title: L(
      "Masalalar yechish va ma'lumotlar tahlili",
      'Решение задач и анализ данных',
      'Problem-Solving and Data Analysis',
    ),
    topics: asTopics(dataSkills),
  },
  {
    id: 'sat-geometry',
    title: L(
      'Geometriya va trigonometriya',
      'Геометрия и тригонометрия',
      'Geometry and Trigonometry',
    ),
    topics: asTopics(geometrySkills),
  },
];

export const allSatSkills: SkillDef[] = satUnits.flatMap((u) => u.topics.flatMap((t) => t.skills));
