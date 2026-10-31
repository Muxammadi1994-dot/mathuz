import { describe, expect, it } from 'vitest';
import { buildCurriculum, buildSatMockTests } from '../src';

describe('SAT mock tests', () => {
  const { questions } = buildCurriculum();
  const mocks = buildSatMockTests(questions);
  it('has module 1 and two routed module-2 versions of 22 questions each', () => {
    expect(mocks).toHaveLength(2);
    for (const m of mocks) {
      expect(m.sections.map((s) => s.id)).toEqual(['m1', 'm2-hard', 'm2-easy']);
      for (const s of m.sections) expect(s.questionIds).toHaveLength(22);
    }
  });
  it('never repeats a question within a mock and only uses SAT questions', () => {
    for (const m of mocks) {
      const ids = m.sections.flatMap((s) => s.questionIds);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.every((id) => id.startsWith('sat-'))).toBe(true);
    }
  });
  it('makes the hard module harder than the easy one', () => {
    const byId = new Map(questions.map((q) => [q.id, q.difficulty]));
    const avg = (ids: string[]) => ids.reduce((a, id) => a + byId.get(id)!, 0) / ids.length;
    const m = mocks[0]!;
    expect(avg(m.sections[1]!.questionIds)).toBeGreaterThan(avg(m.sections[2]!.questionIds));
  });
});
