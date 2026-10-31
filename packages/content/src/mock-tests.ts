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

/** Questions per domain in a 22-question module (Digital SAT Math blueprint, rounded). */
const DOMAIN_MIX: [prefix: string, count: number][] = [
  ['sat-alg-', 8],
  ['sat-adv-', 7],
  ['sat-psda-', 4],
  ['sat-geo-', 3],
];

const MIX: Record<MockSection['id'], Record<number, number>> = {
  m1: { 2: 7, 3: 8, 4: 7 },
  'm2-hard': { 2: 3, 3: 8, 4: 11 },
  'm2-easy': { 2: 11, 3: 8, 4: 3 },
};

/**
 * Builds SAT-style mock tests from the question bank: module 1 + harder/easier module 2.
 * No question repeats inside one mock test. Deterministic.
 */
export function buildSatMockTests(
  questions: Pick<Question, 'id' | 'skillId' | 'difficulty'>[],
  count = 2,
): MockTestDef[] {
  const sat = questions.filter((q) => q.skillId.startsWith('sat-'));
  return Array.from({ length: count }, (_, n) => {
    const rng = new Rng(`sat-mock-${n + 1}`);
    const used = new Set<string>();
    const pool = rng.shuffle(sat);
    const sections = (['m1', 'm2-hard', 'm2-easy'] as const).map((id): MockSection => {
      const want = { ...MIX[id] };
      const picked: string[] = [];
      for (const [prefix, k] of DOMAIN_MIX) {
        let need = k;
        for (const q of pool) {
          if (need === 0) break;
          if (!q.skillId.startsWith(prefix) || used.has(q.id) || (want[q.difficulty] ?? 0) <= 0)
            continue;
          picked.push(q.id);
          used.add(q.id);
          want[q.difficulty]!--;
          need--;
        }
        // relax the difficulty mix if a domain ran short
        for (const q of pool) {
          if (need === 0) break;
          if (!q.skillId.startsWith(prefix) || used.has(q.id)) continue;
          picked.push(q.id);
          used.add(q.id);
          need--;
        }
      }
      return { id, minutes: 35, questionIds: rng.shuffle(picked) };
    });
    return {
      id: `sat-mock-${n + 1}`,
      trackSlug: 'sat',
      title: `SAT Math Mock Test ${n + 1}`,
      sections,
    };
  });
}
