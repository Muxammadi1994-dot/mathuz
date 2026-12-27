import { describe, expect, it } from 'vitest';
import { ATT_SKILLS } from '@mathuz/content';
import { SKILL_POINTS, forecast, nextWave, weeklyPlan } from '@/lib/attestation';
import { answersNeeded, categoryFor } from '@/lib/attestation-score';
import { pickExamTasks, type ExamBankQuestion } from '@/lib/services/exam';
import { PROGRAMS } from '@mathuz/content';

const all = (pKnown: number) =>
  Object.fromEntries(ATT_SKILLS.map((s) => [s.id, { pKnown, attempts: 5 }]));

describe('attestation score', () => {
  it('maps scores to categories at the exact thresholds', () => {
    expect([58, 60, 68, 70, 78, 80, 100].map(categoryFor)).toEqual([
      null,
      'second',
      'second',
      'first',
      'first',
      'highest',
      'highest',
    ]);
    expect([60, 70, 80].map(answersNeeded)).toEqual([30, 35, 40]);
  });
  it('gives the skills exactly the 100 points of the exam', () => {
    const v = Object.values(SKILL_POINTS);
    expect(v.reduce((a, b) => a + b, 0)).toBe(100);
    expect(v.every((x) => x > 0)).toBe(true);
    expect(v).toHaveLength(ATT_SKILLS.length);
  });
  it('forecasts a blind guess, full mastery and counts only practised topics', () => {
    expect(forecast({})).toEqual({ score: 24, checked: 0, total: ATT_SKILLS.length });
    expect(forecast(all(1)).score).toBe(100);
    expect(forecast({ 'att-numbers': { pKnown: 0.9, attempts: 0 } }).score).toBe(24);
  });
});

describe('study plan', () => {
  it('finds the next wave', () => {
    expect(nextWave(new Date('2026-12-27')).date.toISOString()).toMatch(/^2027-04-25/);
    expect(nextWave(new Date('2027-05-01')).season).toBe('autumn');
    expect(nextWave(new Date('2027-01-05')).date.getUTCFullYear()).toBe(2027);
  });
  it('covers every week once and every topic once, for any time left', () => {
    for (let w = 1; w <= 30; w++) {
      const plan = weeklyPlan(w, {});
      let next = 1;
      for (const b of plan) {
        expect(b.from).toBe(next);
        expect(b.to).toBeGreaterThanOrEqual(b.from);
        next = b.to + 1;
      }
      expect(next - 1).toBe(Math.min(26, w));
      expect(plan.flatMap((b) => b.skills).sort()).toEqual(ATT_SKILLS.map((s) => s.id).sort());
    }
  });
  it('starts with the topics that can add the most points and drops the mastered ones', () => {
    const plan = weeklyPlan(12, { 'att-pedagogy': { pKnown: 0.99, attempts: 30 } });
    expect(plan.flatMap((b) => b.skills)).not.toContain('att-pedagogy');
    expect(weeklyPlan(12, {})[0]!.skills).toContain('att-pedagogy');
    expect(weeklyPlan(10, all(1)).flatMap((b) => b.skills)).toEqual([]);
  });
});

describe('mock from past questions', () => {
  const exam = PROGRAMS.find((p) => p.slug === 'attestatsiya')!.exam!;
  const skills = ATT_SKILLS.map((s) => ({ id: s.id, gradeFrom: s.grade, area: s.area }));
  const bank: ExamBankQuestion[] = ATT_SKILLS.flatMap((s) =>
    Array.from({ length: 24 }, (_, i) => ({
      id: `${s.id}-${i}`,
      skillId: s.id,
      type: 'multiple_choice' as const,
      difficulty: 2 + (i % 3),
      // past questions exist for mathematics only
      tags: i < 8 && s.area !== 'pedagogy' ? ['past:2026-autumn'] : [],
    })),
  );
  it('fills 50 tasks from their own topics and takes past questions where there are some', () => {
    const tasks = pickExamTasks(exam, skills, bank, Math.random, 'past:').flatMap((p) => p.tasks);
    const byId = new Map(bank.map((q) => [q.id, q]));
    const def = new Map(exam.parts.flatMap((p) => p.tasks).map((t) => [t.no, t]));
    expect(tasks).toHaveLength(50);
    expect(new Set(tasks.map((t) => t.questionId)).size).toBe(50);
    for (const t of tasks) {
      const q = byId.get(t.questionId)!;
      expect(def.get(t.no)!.pool).toContain(q.skillId);
      expect(q.tags.length > 0).toBe(Number(t.no) <= 35);
    }
  });
});
