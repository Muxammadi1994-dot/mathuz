import { describe, expect, it } from 'vitest';
import { resolvePool } from '@/lib/services/exam';

describe('exam task pools', () => {
  const skills = [
    { id: 'a', gradeFrom: 5, area: 'arithmetic' },
    { id: 'b', gradeFrom: 8, area: 'algebra' },
    { id: 'c', gradeFrom: 10, area: 'geometry' },
  ];
  it('resolves grade, area and explicit selectors', () => {
    expect(
      [...resolvePool({ no: '1', points: 1, type: 'mc', pool: ['grade:5-8'] }, skills)].sort(),
    ).toEqual(['a', 'b']);
    expect(
      [
        ...resolvePool({ no: '1', points: 1, type: 'mc', pool: ['area:geometry', 'x'] }, skills),
      ].sort(),
    ).toEqual(['c', 'x']);
  });
});
