import { describe, expect, it } from 'vitest';
import { difficultyFromRate } from '../src/lib/services/calibration';

describe('difficulty calibration', () => {
  it('maps the first-try success rate to the 1-5 scale', () => {
    expect([0.95, 0.75, 0.6, 0.4, 0.1].map(difficultyFromRate)).toEqual([1, 2, 3, 4, 5]);
    expect(difficultyFromRate(0.85)).toBe(1);
    expect(difficultyFromRate(0.3)).toBe(4);
  });
});
