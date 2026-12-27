import { describe, expect, it } from 'vitest';
import { buildSatPlan, mocksFor, SAT_DATES, SAT_SKILL_IDS, SAT_SKILL_WEIGHT } from '@/lib/sat-plan';
import { guessErrorType, stemWords } from '@/lib/sat-review';
import { distanceTo, estimateSatRange, estimateSatScore, rawForTarget } from '@/lib/sat-score';
import { DESMOS_METHODS } from '@/lib/sat-desmos';
import { displayAnswer, toPublic } from '@/lib/services/practice';

describe('SAT score near the top', () => {
  it('750 allows about two mistakes, three are on the edge', () => {
    expect(estimateSatScore(22, 22, 'hard')).toBe(800);
    expect(estimateSatRange(21, 21, 'hard').low).toBeGreaterThanOrEqual(750);
    expect(estimateSatRange(21, 20, 'hard').low).toBeLessThan(750);
    expect(estimateSatRange(21, 20, 'hard').high).toBeGreaterThanOrEqual(750);
    expect(rawForTarget(750)).toBe(42);
    expect(distanceTo(750, 30)).toEqual({ need: 42, missing: 12, errorsAllowed: 2 });
    expect(distanceTo(750, 43).missing).toBe(0);
  });
  it('never falls when more answers are right, on both routes', () => {
    for (const route of ['hard', 'easy'] as const)
      for (let m1 = 0; m1 <= 22; m1++)
        for (let m2 = 1; m2 <= 22; m2++)
          expect(estimateSatScore(m1, m2, route), `${route} ${m1}+${m2}`).toBeGreaterThanOrEqual(
            estimateSatScore(m1, m2 - 1, route),
          );
  });
  it('the easier module gives less for the same number of right answers', () => {
    expect(estimateSatScore(13, 20, 'easy')).toBeLessThan(estimateSatScore(14, 19, 'hard'));
    expect(estimateSatScore(13, 22, 'easy')).toBeLessThanOrEqual(650);
    const r = estimateSatRange(15, 15, 'hard');
    expect(r.low).toBeLessThanOrEqual(r.mid);
    expect(r.mid).toBeLessThanOrEqual(r.high);
  });
});

describe('SAT plan', () => {
  const plan = (exam: string, o: Partial<Parameters<typeof buildSatPlan>[0]> = {}) =>
    buildSatPlan({
      start: '2027-01-04',
      exam,
      minutesPerDay: 60,
      mastery: {},
      wordsLeft: 389,
      ...o,
    });

  it('makes a plan of 4, 8 or 12 weeks (or anything between) with one entry per day', () => {
    expect(plan('2027-02-01')).toMatchObject({ weeks: 4, daysLeft: 28, tight: false });
    expect(plan('2027-03-01').weeks).toBe(8);
    expect(plan('2027-03-29').weeks).toBe(12);
    expect(plan('2027-12-01').days).toHaveLength(84);
    const p = plan('2027-03-01');
    expect(p.days).toHaveLength(56);
    expect(p.days[0]!.date).toBe('2027-01-04');
    expect(p.days.at(-1)!.date).toBe('2027-02-28');
  });
  it('starts with a mock, reviews after every mock and rests before the exam', () => {
    for (const exam of ['2027-02-01', '2027-03-01', '2027-03-29']) {
      const { days } = plan(exam);
      expect(days[0]).toMatchObject({ kind: 'mock', mock: 1 });
      const mocks = days.filter((d) => d.kind === 'mock');
      expect(mocks.map((d) => d.mock)).toEqual(mocks.map((_, i) => i + 1));
      expect(mocks).toHaveLength(mocksFor(days.length));
      expect(mocks.length).toBeLessThanOrEqual(8);
      for (const d of mocks) expect(['fix', 'light']).toContain(days[d.day]!.kind);
      expect(days.slice(-2).every((d) => d.kind === 'light')).toBe(true);
    }
  });
  it('covers all 19 skills and spends more days on weak and heavy ones', () => {
    expect(SAT_SKILL_IDS).toHaveLength(19);
    const p = plan('2027-03-29', { mastery: { 'sat-adv-nonlinear-func': 0.95 } });
    const n = new Map<string, number>();
    for (const id of p.days.flatMap((d) => d.skillIds)) n.set(id, (n.get(id) ?? 0) + 1);
    for (const id of SAT_SKILL_IDS) expect(n.get(id), id).toBeGreaterThan(0);
    expect(n.get('sat-adv-nonlinear-eq')!).toBeGreaterThan(n.get('sat-adv-nonlinear-func')!);
    expect(n.get('sat-adv-nonlinear-eq')!).toBeGreaterThan(n.get('sat-psda-claims')!);
    for (const d of p.days) expect(new Set(d.skillIds).size).toBe(d.skillIds.length);
  });
  it('spreads all the words, at most 30 a day, and none on mock days', () => {
    const { days } = plan('2027-02-01');
    expect(days.reduce((a, d) => a + d.words, 0)).toBe(389);
    for (const d of days) {
      expect(d.words).toBeLessThanOrEqual(30);
      if (d.kind === 'mock') expect(d.words).toBe(0);
    }
  });
  it('works for an exam tomorrow and warns when time is short', () => {
    for (let k = 1; k <= 30; k++) {
      const exam = new Date(Date.UTC(2027, 0, 4 + k)).toISOString().slice(0, 10);
      const p = plan(exam);
      expect(p.days).toHaveLength(k);
      expect(p.tight).toBe(k < 21);
    }
  });
  it('dates are in order and registration closes before the test', () => {
    for (const d of SAT_DATES) expect(d.registerBy < d.on).toBe(true);
    const w = Object.values(SAT_SKILL_WEIGHT).reduce((a, b) => a + b, 0);
    expect(w).toBeGreaterThan(41);
    expect(w).toBeLessThan(47);
  });
});

describe('why a question was lost', () => {
  it('guesses from the time and the text', () => {
    const q = { answered: true, ms: 60_000, words: 12, difficulty: 3 };
    expect(guessErrorType({ ...q, answered: false })).toBe('time');
    expect(guessErrorType({ ...q, words: 50 })).toBe('language');
    expect(guessErrorType({ ...q, ms: 12_000 })).toBe('calc');
    expect(guessErrorType({ ...q, ms: 300_000 })).toBe('concept');
    expect(guessErrorType({ ...q, difficulty: 4 })).toBe('concept');
  });
  it('counts words without formulas', () => {
    expect(stemWords('If $2x + 3 = 7$, what is the value of $x$?')).toBe(6);
  });
});

describe('SAT questions are in English', () => {
  const q = {
    id: 'sat-alg-linear-func-x',
    skillId: 'sat-alg-linear-func',
    type: 'multiple_choice',
    difficulty: 3,
    stem: {
      uz: "To'g'ri chiziqning burchak koeffitsiyenti?",
      ru: 'Угловой коэффициент?',
      en: 'What is the slope of the line?',
    },
    choices: [
      { id: 'A', text: { uz: 'Musbat', ru: 'Положительный', en: 'Positive' } },
      { id: 'B', text: '$2$' },
    ],
    answer: 'A',
    figure: null,
    tags: [],
  } as unknown as Parameters<typeof toPublic>[0];

  it('practice: English stem, translation and words on request', () => {
    const p = toPublic(q, 'uz');
    expect(p.stem).toBe('What is the slope of the line?');
    expect(p.choices![0]!.text).toBe('Positive');
    expect(p.lang).toBe('en');
    expect(p.help!.stem).toContain('burchak koeffitsiyenti');
    expect(p.help!.choices).toEqual({ A: 'Musbat' });
    const slope = p.help!.terms.find((t) => t.en.startsWith('slope'))!;
    expect(p.stem.slice(slope.start, slope.end)).toMatch(/^slope/);
  });
  it('mock: no translation and no words', () => {
    const p = toPublic(q, 'uz', { exam: true });
    expect(p.stem).toBe('What is the slope of the line?');
    expect(p.help).toBeUndefined();
  });
  it('the answer is shown as in the question, other tracks stay in the interface language', () => {
    expect(displayAnswer(q, 'uz')).toBe('A) Positive');
    expect(toPublic({ ...q, skillId: 'ms-x' }, 'uz').stem).toContain('burchak');
  });
});

it('ten Desmos methods, each with a skill of the course', () => {
  expect(DESMOS_METHODS).toHaveLength(10);
  for (const m of DESMOS_METHODS) expect(SAT_SKILL_IDS).toContain(m.skillId);
});
