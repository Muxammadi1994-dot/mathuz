import { describe, expect, it } from 'vitest';
import { buildPath, conceptStatus, type PathConcept } from '@/lib/path';

const c = (
  id: string,
  grade: number,
  order: number,
  extra: Partial<PathConcept> = {},
): PathConcept => ({
  id,
  gradeFrom: grade,
  gradeTo: grade,
  order,
  ready: true,
  ...extra,
});
const today = new Date('2026-09-01T00:00:00Z');

describe('goal → path', () => {
  it('classifies concepts', () => {
    expect(conceptStatus(c('a', 5, 0, { attempts: 4, pKnown: 0.9 }), 7)).toBe('mastered');
    expect(conceptStatus(c('a', 5, 0), 7)).toBe('assumed');
    expect(conceptStatus(c('a', 7, 0), 7)).toBe('todo');
    expect(conceptStatus(c('a', 5, 0, { attempts: 5, pKnown: 0.3 }), 7)).toBe('weak');
    expect(conceptStatus(c('a', 8, 0, { attempts: 1, pKnown: 0.4 }), 7)).toBe('learning');
  });

  it('orders by prerequisites, skips what is known, adds missing foundations and proposes the next concepts', () => {
    const program = [c('g7-eq', 7, 0), c('g8-quad', 8, 1), c('g5-frac', 5, 2), c('g6-neg', 6, 3)];
    const edges = [
      { fromId: 'g6-neg', toId: 'g7-eq' },
      { fromId: 'g7-eq', toId: 'g8-quad' },
      { fromId: 'g4-mult', toId: 'g5-frac' },
    ];
    const p = buildPath(program, edges, {
      currentGrade: 7,
      today,
      weeklyMinutes: 90,
      extra: [c('g4-mult', 4, 0, { attempts: 6, pKnown: 0.2 })],
    });
    expect(p.steps.map((s) => s.id)).toEqual(['g4-mult', 'g5-frac', 'g6-neg', 'g7-eq', 'g8-quad']);
    expect(p.steps[0]).toMatchObject({ status: 'weak', foundation: true });
    // g5-frac's prerequisite is weak → not assumed any more
    expect(p.steps[1]!.status).toBe('todo');
    expect(p.steps[2]!.status).toBe('assumed');
    expect(p.next).toEqual(['g4-mult', 'g7-eq']);
    expect(p.toVerify).toEqual(['g6-neg']);
    expect(p.remaining).toBe(4);
  });

  it('checks the pace against the exam date', () => {
    const program = Array.from({ length: 20 }, (_, i) => c(`k${i}`, 9, i));
    const soon = buildPath(program, [], {
      currentGrade: 9,
      today,
      weeklyMinutes: 90, // 2 concepts / week → 10 weeks
      examDate: new Date('2026-10-01T00:00:00Z'),
    });
    expect(soon.capacityPerWeek).toBe(2);
    expect(soon.onTrack).toBe(false);
    expect(soon.neededPerWeek).toBeGreaterThan(4);
    const later = buildPath(program, [], {
      currentGrade: 9,
      today,
      weeklyMinutes: 90,
      examDate: new Date('2027-05-01T00:00:00Z'),
    });
    expect(later.onTrack).toBe(true);
    expect(later.byGrade).toEqual([{ grade: 9, total: 20, done: 0 }]);
  });
});
