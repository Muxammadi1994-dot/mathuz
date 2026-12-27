import { describe, expect, it } from 'vitest';
import { buildCurriculum, buildSatMockTests } from '../src';

describe('SAT mock tests', () => {
  const { questions } = buildCurriculum();
  const mocks = buildSatMockTests(questions);
  const byId = new Map(questions.map((q) => [q.id, q]));
  const get = (ids: string[]) => ids.map((id) => byId.get(id)!);
  const module = (n: number, id: string) =>
    get(mocks[n]!.sections.find((s) => s.id === id)!.questionIds);

  it('has at least 8 tests with module 1 and two routed module-2 versions of 22 questions', () => {
    expect(mocks.length).toBeGreaterThanOrEqual(8);
    expect(mocks.slice(0, 2).map((m) => m.id)).toEqual(['sat-mock-1', 'sat-mock-2']);
    for (const m of mocks) {
      expect(m.sections.map((s) => s.id)).toEqual(['m1', 'm2-hard', 'm2-easy']);
      for (const s of m.sections) expect(s.questionIds).toHaveLength(22);
    }
  });
  it('never repeats a question within a test and only uses SAT question types', () => {
    for (const m of mocks) {
      const ids = m.sections.flatMap((s) => s.questionIds);
      expect(new Set(ids).size).toBe(ids.length);
      for (const q of get(ids)) {
        expect(q.skillId.startsWith('sat-')).toBe(true);
        expect(q.type).not.toBe('expression');
      }
    }
  });
  it('module 1 and the harder module 2 never repeat between the tests', () => {
    const ids = mocks.flatMap((m) =>
      m.sections.filter((s) => s.id !== 'm2-easy').flatMap((s) => s.questionIds),
    );
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('has about a quarter of number-entry questions and the blueprint shares', () => {
    for (let n = 0; n < mocks.length; n++)
      for (const route of ['m2-hard', 'm2-easy']) {
        const qs = [...module(n, 'm1'), ...module(n, route)];
        const numeric = qs.filter((q) => q.type === 'numeric').length;
        expect(numeric, `mock ${n + 1} ${route}`).toBeGreaterThanOrEqual(9);
        expect(numeric, `mock ${n + 1} ${route}`).toBeLessThanOrEqual(14);
        const share = (p: string) => qs.filter((q) => q.skillId.startsWith(p)).length;
        expect([share('sat-alg'), share('sat-adv'), share('sat-psda'), share('sat-geo')]).toEqual([
          15, 15, 7, 7,
        ]);
      }
  });
  it('goes from easy to hard, and the harder module 2 is much harder', () => {
    const avg = (qs: { difficulty: number }[]) =>
      qs.reduce((a, q) => a + q.difficulty, 0) / qs.length;
    for (let n = 0; n < mocks.length; n++) {
      for (const id of ['m1', 'm2-hard', 'm2-easy']) {
        const d = module(n, id).map((q) => q.difficulty);
        expect(d).toEqual([...d].sort((a, b) => a - b));
      }
      expect(avg(module(n, 'm2-hard')) - avg(module(n, 'm2-easy'))).toBeGreaterThan(0.6);
    }
  });
  it('does not put two variants of one task kind into the part a student sees', () => {
    const kind = (q: { skillId: string; tags: string[]; difficulty: number }) =>
      `${q.skillId}:${q.tags.find((t) => t.startsWith('kind:')) ?? q.difficulty}`;
    for (let n = 0; n < mocks.length; n++) {
      const k = [...module(n, 'm1'), ...module(n, 'm2-hard')].map(kind);
      expect(k.length - new Set(k).size, `mock ${n + 1}`).toBeLessThanOrEqual(2);
    }
  });
});
