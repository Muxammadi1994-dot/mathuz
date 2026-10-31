import { describe, expect, it } from 'vitest';
import { bktUpdate, masteryLevel, targetDifficulty } from '@/lib/mastery';
import { nextStreak, xpForAnswer } from '@/lib/gamification';

describe('BKT', () => {
  it('increases on correct and decreases on incorrect', () => {
    const p = 0.4;
    expect(bktUpdate(p, true)).toBeGreaterThan(p);
    expect(bktUpdate(p, false)).toBeLessThan(p);
  });
  it('converges to mastery after a run of correct answers', () => {
    let p = 0.2;
    for (let i = 0; i < 6; i++) p = bktUpdate(p, true);
    expect(masteryLevel(p, 6)).toBe('mastered');
  });
  it('stays within (0,1)', () => {
    let p = 0.5;
    for (let i = 0; i < 50; i++) p = bktUpdate(p, i % 2 === 0);
    expect(p).toBeGreaterThan(0);
    expect(p).toBeLessThan(1);
  });
  it('picks harder questions as mastery grows', () => {
    expect(targetDifficulty(0.1)).toBe(2);
    expect(targetDifficulty(0.5)).toBe(3);
    expect(targetDifficulty(0.9)).toBe(4);
  });
});

describe('gamification', () => {
  it('awards xp only for correct answers', () => {
    expect(xpForAnswer({ correct: false, attemptNo: 1, difficulty: 4, hintsUsed: 0 })).toBe(0);
    expect(xpForAnswer({ correct: true, attemptNo: 1, difficulty: 4, hintsUsed: 0 })).toBe(14);
    expect(xpForAnswer({ correct: true, attemptNo: 2, difficulty: 2, hintsUsed: 3 })).toBe(1);
  });
  it('computes streaks', () => {
    const today = new Date('2026-05-10T15:00:00Z');
    expect(nextStreak(0, null, today)).toBe(1);
    expect(nextStreak(4, new Date('2026-05-10T00:00:00Z'), today)).toBe(4);
    expect(nextStreak(4, new Date('2026-05-09T00:00:00Z'), today)).toBe(5);
    expect(nextStreak(4, new Date('2026-05-07T00:00:00Z'), today)).toBe(1);
  });
});
