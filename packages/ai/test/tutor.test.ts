import { describe, expect, it, vi } from 'vitest';
import {
  MockProvider,
  costUsd,
  generateLesson,
  guardNoAnswer,
  lessonSchema,
  sanitizeSchema,
  socraticReply,
  tutorSystemPrompt,
} from '../src';

const ai = new MockProvider();
const base = {
  locale: 'uz' as const,
  topicTitle: 'Chiziqli tenglamalar',
  skills: [{ title: 'Chiziqli tenglamalar', theory: '$ax+b=c$' }],
  examples: [{ problem: '$2x=4$', steps: ['$x=2$'], answer: '2' }],
  checkCandidates: [
    { question: '$x+1=3$?', choices: ['1', '2'], answerIndex: 1, explanation: '$3-1=2$' },
  ],
  level: 'standard',
};

describe('lessons', () => {
  it('mock lesson validates and contains all sections', async () => {
    const r = await generateLesson(ai, { ...base, variant: 0 });
    expect(lessonSchema.parse(r.data).steps.length).toBeGreaterThan(0);
    expect(r.data.checks).toHaveLength(1);
    expect(r.usage.feature).toBe('lesson.generate');
  });
  it('variant lessons are tagged as re-explanations and differ', async () => {
    const a = await generateLesson(ai, { ...base, variant: 0 });
    const b = await generateLesson(ai, { ...base, variant: 1 });
    expect(b.usage.feature).toBe('lesson.reexplain');
    expect(b.data.intro).not.toBe(a.data.intro);
  });
});

describe('socratic helper', () => {
  const input = {
    locale: 'en' as const,
    stem: 'Solve $2x=8$',
    correctAnswer: '4',
    solutionSteps: ['$x=4$'],
    hints: ['What undoes multiplication?', 'Divide both sides by 2.', '$8 \\div 2$'],
    studentAnswer: '-4',
    attemptNo: 1,
    history: [],
  };
  it('detects sign errors and never reveals the answer', async () => {
    const r = await socraticReply(ai, input);
    expect(r.data.errorType).toBe('sign');
    expect(r.data.message).not.toMatch(/(^|[^0-9])4([^0-9]|$)/);
  });
  it('guard replaces a reply that leaks the answer', () => {
    const out = guardNoAnswer({ errorType: 'other', message: 'The answer is 4.' }, '4', 'hint');
    expect(out.message).toBe('hint');
    expect(
      guardNoAnswer({ errorType: 'other', message: 'Try 14 apples' }, '4', 'hint').message,
    ).toBe('Try 14 apples');
    expect(
      guardNoAnswer({ errorType: 'other', message: 'Is it x^2+1?' }, 'x^2 + 8x + 15', 'h').message,
    ).toBe('Is it x^2+1?');
  });
});

describe('prompts & pricing', () => {
  it('system prompt keeps conversations on math and in the student language', () => {
    const p = tutorSystemPrompt('ru');
    expect(p).toContain('Russian');
    expect(p).toMatch(/strictly on mathematics/);
  });
  it('computes cost and ignores mock usage', () => {
    const u = {
      model: 'claude-sonnet-5-5',
      inputTokens: 1_000_000,
      outputTokens: 100_000,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
    };
    expect(costUsd(u)).toBeCloseTo(3);
    expect(costUsd({ ...u, mock: true })).toBe(0);
  });
  it('charges unknown models at the most expensive known rate and warns once', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const u = {
      model: 'claude-unknown-9',
      inputTokens: 1_000_000,
      outputTokens: 1_000_000,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
    };
    // most expensive known: input 4 + output 20 (opus)
    expect(costUsd(u)).toBeCloseTo(24);
    expect(costUsd(u)).toBeCloseTo(24);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
  it('sanitizes schema keywords not supported by structured outputs', () => {
    expect(
      sanitizeSchema({
        type: 'string',
        minLength: 1,
        properties: { a: { maxItems: 2, type: 'array' } },
      }),
    ).toEqual({
      type: 'string',
      properties: { a: { type: 'array' } },
    });
  });
});
