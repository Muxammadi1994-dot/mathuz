import { draftToQuestion, type GeneratedQuestion } from './gen/build';
import { Rng } from './gen/rng';
import type { Level, SkillDef } from './gen/types';
import { allSatSkills } from './sat';
import { grade6Unit } from './tracks/grade6';
import { schoolSkills } from './school';
import { programSkills } from './programs';

export const templateSkills: SkillDef[] = [
  ...allSatSkills,
  ...grade6Unit.topics.flatMap((t) => t.skills),
  ...schoolSkills,
  ...programSkills,
];

export const levelFor = (difficulty: number): Level =>
  difficulty <= 2 ? 'easy' : difficulty >= 4 ? 'hard' : 'medium';

/**
 * Fresh template questions for a skill (new random seed each call). Used as the MOCK_AI stand-in for
 * "AI creates the homework" and as reference examples for the model.
 */
export function freshTemplateQuestions(
  skillId: string,
  count: number,
  difficulty: number,
  seed: string,
): GeneratedQuestion[] {
  const skill = templateSkills.find((s) => s.id === skillId);
  if (!skill) return [];
  const level = levelFor(difficulty);
  const out: GeneratedQuestion[] = [];
  const seen = new Set<string>();
  for (let i = 0; out.length < count && i < count * 20; i++) {
    const rng = new Rng(`${seed}:${i}`);
    const kinds = [skill.templates[level], ...(skill.extra?.[level] ?? [])];
    const d = (kinds.length > 1 ? rng.pick(kinds) : kinds[0]!)(rng, level);
    if (seen.has(d.stem.en)) continue;
    seen.add(d.stem.en);
    const q = draftToQuestion(d, skillId, level, out.length, rng);
    out.push({ ...q, id: `${skillId}-hw-${seed}-${out.length}`, tags: [...q.tags, 'homework'] });
  }
  return out;
}
