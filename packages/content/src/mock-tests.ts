import { Rng } from './gen/rng';
import type { Question } from './schema';

export interface MockSection {
  id: 'm1' | 'm2-hard' | 'm2-easy';
  minutes: number;
  questionIds: string[];
}

export interface MockTestDef {
  id: string;
  trackSlug: 'sat';
  title: string;
  sections: MockSection[];
}

type SectionId = MockSection['id'];
type Item = Pick<Question, 'id' | 'skillId' | 'difficulty' | 'type' | 'tags'>;

export const SAT_MOCK_COUNT = 8;
const PER_MODULE = 22;
/** Student-produced responses per module (about a quarter of the section, as on the test). */
const NUMERIC = { odd: 5, even: 6 };

/** Questions per domain in a module: two modules give 15 / 15 / 7 / 7 of 44 (Digital SAT Math blueprint). */
const DOMAIN_MIX: Record<SectionId, [prefix: string, count: number][]> = {
  m1: [
    ['sat-alg-', 8],
    ['sat-adv-', 7],
    ['sat-psda-', 4],
    ['sat-geo-', 3],
  ],
  'm2-hard': [
    ['sat-alg-', 7],
    ['sat-adv-', 8],
    ['sat-psda-', 3],
    ['sat-geo-', 4],
  ],
  'm2-easy': [
    ['sat-alg-', 7],
    ['sat-adv-', 8],
    ['sat-psda-', 3],
    ['sat-geo-', 4],
  ],
};

const LEVEL_MIX: Record<SectionId, Record<number, number>> = {
  m1: { 2: 7, 3: 8, 4: 7 },
  'm2-hard': { 2: 1, 3: 7, 4: 14 },
  'm2-easy': { 2: 11, 3: 9, 4: 2 },
};

/** Questions of one kind differ only in numbers: never two of them in the same test. */
const kindOf = (q: Item) =>
  `${q.skillId}:${q.tags.find((t) => t.startsWith('kind:')) ?? `base${q.difficulty}`}`;

/**
 * SAT-style mock tests from the question bank: module 1 + harder/easier module 2. Deterministic.
 * Inside one test no question and (as far as the bank allows) no task kind repeats; between the tests a
 * question comes back only when the unused ones have run out. A module goes from easy to hard, like the exam.
 */
export function buildSatMockTests(questions: Item[], count = SAT_MOCK_COUNT): MockTestDef[] {
  // the exam has only multiple choice and number entry
  const sat = questions.filter((q) => q.skillId.startsWith('sat-') && q.type !== 'expression');
  const usage = new Map<string, number>();
  const used = Array.from({ length: count }, () => new Set<string>());
  const kinds = Array.from({ length: count }, () => new Map<string, number>());
  const sections = Array.from({ length: count }, () => ({}) as Record<SectionId, string[]>);

  const fill = (n: number, id: SectionId) => {
    const rng = new Rng(`sat-mock-${n + 1}-${id}`);
    const pool = rng.shuffle(sat);
    const level = { ...LEVEL_MIX[id] };
    let numeric = n % 2 === (id === 'm1' ? 0 : 1) ? NUMERIC.odd : NUMERIC.even;
    let choice = PER_MODULE - numeric;
    const skills = new Map<string, number>();
    const picked: Item[] = [];
    // the scarcest domains first, so that they get the levels they need
    const slots = rng.shuffle(DOMAIN_MIX[id].flatMap(([p, k]) => Array<string>(k).fill(p)));
    for (const prefix of slots) {
      let best: Item | undefined;
      let bestCost = Infinity;
      for (const q of pool) {
        if (!q.skillId.startsWith(prefix) || used[n]!.has(q.id)) continue;
        const cost =
          (kinds[n]!.get(kindOf(q)) ?? 0) * 1000 +
          (usage.get(q.id) ?? 0) * 90 +
          ((level[q.difficulty] ?? 0) > 0 ? 0 : 100) +
          ((q.type === 'multiple_choice' ? choice : numeric) > 0 ? 0 : 100) +
          (skills.get(q.skillId) ?? 0) * 8;
        if (cost < bestCost) {
          bestCost = cost;
          best = q;
        }
      }
      if (!best) continue;
      picked.push(best);
      used[n]!.add(best.id);
      usage.set(best.id, (usage.get(best.id) ?? 0) + 1);
      kinds[n]!.set(kindOf(best), (kinds[n]!.get(kindOf(best)) ?? 0) + 1);
      skills.set(best.skillId, (skills.get(best.skillId) ?? 0) + 1);
      level[best.difficulty] = (level[best.difficulty] ?? 0) - 1;
      if (best.type === 'multiple_choice') choice--;
      else numeric--;
    }
    sections[n]![id] = rng
      .shuffle(picked)
      .sort((a, b) => a.difficulty - b.difficulty)
      .map((q) => q.id);
  };
  // the parts everybody on the way to 750 sees come first; the easier module takes what is left
  for (const id of ['m1', 'm2-hard', 'm2-easy'] as const)
    for (let n = 0; n < count; n++) fill(n, id);

  return sections.map((s, n) => ({
    id: `sat-mock-${n + 1}`,
    trackSlug: 'sat',
    title: `SAT Math Mock Test ${n + 1}`,
    sections: (['m1', 'm2-hard', 'm2-easy'] as const).map((id) => ({
      id,
      minutes: 35,
      questionIds: s[id],
    })),
  }));
}
