import { describe, expect, it } from 'vitest';
import { addDays, qualityFor, sm2 } from '@/lib/spaced-repetition';
import { buildDailyPlan, type SkillInfo } from '@/lib/study-plan';
import { estimateSatScore, routeModule2 } from '@/lib/sat-score';

describe('SM-2', () => {
  it('grows the interval on successful reviews', () => {
    let s = { easiness: 2.5, intervalDays: 0, repetitions: 0 };
    s = sm2(s, 5);
    expect(s.intervalDays).toBe(1);
    s = sm2(s, 5);
    expect(s.intervalDays).toBe(6);
    s = sm2(s, 4);
    expect(s.intervalDays).toBeGreaterThan(6);
  });
  it('resets after a failed recall and keeps easiness >= 1.3', () => {
    let s = { easiness: 1.4, intervalDays: 20, repetitions: 4 };
    s = sm2(s, 1);
    expect(s).toMatchObject({ intervalDays: 1, repetitions: 0 });
    expect(s.easiness).toBeGreaterThanOrEqual(1.3);
  });
  it('maps outcomes to quality', () => {
    expect(qualityFor(true, 0)).toBe(5);
    expect(qualityFor(true, 2)).toBe(3);
    expect(qualityFor(false, 0)).toBe(1);
  });
});

describe('daily plan', () => {
  const now = new Date('2026-05-10T08:00:00Z');
  const skills: SkillInfo[] = [
    { skillId: 'a', topicId: 'ta', order: 0, pKnown: 0.9, attempts: 5, dueAt: addDays(now, -1) },
    { skillId: 'b', topicId: 'tb', order: 1, pKnown: 0.4, attempts: 3 },
    { skillId: 'c', topicId: 'tc', order: 2, pKnown: 0.2, attempts: 2 },
    { skillId: 'd', topicId: 'td', order: 3 },
    { skillId: 'e', topicId: 'te', order: 4, pKnown: 0.95, attempts: 9, dueAt: addDays(now, 5) },
  ];
  it('focuses on the two weakest diagnosed skills and adds due reviews', () => {
    const p = buildDailyPlan(skills, now);
    expect(p.items.map((i) => `${i.kind}:${i.skillId}`)).toEqual([
      'lesson:c',
      'practice:b',
      'review:a',
    ]);
    expect(p.minutes).toBeGreaterThanOrEqual(13);
    expect(p.minutes).toBeLessThanOrEqual(17);
  });
  it('starts new learners with lessons in curriculum order', () => {
    const p = buildDailyPlan(
      [
        { skillId: 'x', topicId: 't', order: 2 },
        { skillId: 'y', topicId: 't', order: 1 },
      ],
      now,
    );
    expect(p.items.map((i) => i.skillId)).toEqual(['y', 'x']);
    expect(p.items.every((i) => i.kind === 'lesson')).toBe(true);
  });
});

describe('SAT score estimate', () => {
  it('routes by module 1 performance', () => {
    expect(routeModule2(20)).toBe('hard');
    expect(routeModule2(5)).toBe('easy');
  });
  it('maps raw scores into 200..800 in steps of 10', () => {
    expect(estimateSatScore(0, 0, 'easy')).toBe(200);
    expect(estimateSatScore(22, 22, 'hard')).toBe(800);
    const mid = estimateSatScore(15, 10, 'hard');
    expect(mid % 10).toBe(0);
    expect(mid).toBeGreaterThan(400);
    expect(estimateSatScore(13, 22, 'easy')).toBeLessThanOrEqual(650);
  });
  it('is monotonic in raw score', () => {
    let prev = 0;
    for (let r = 0; r <= 22; r++) {
      const s = estimateSatScore(22, r, 'hard');
      expect(s).toBeGreaterThanOrEqual(prev);
      prev = s;
    }
  });
});
