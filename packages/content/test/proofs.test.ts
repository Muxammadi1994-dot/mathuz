import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { buildCurriculum, localizeMath, LOCALES, PROOF_TASKS, proofMaxPoints } from '../src';
import type { Localized, ProofTask } from '../src';

const skillIds = new Set(
  buildCurriculum().tracks.flatMap((t) =>
    t.units.flatMap((u) => u.topics.flatMap((tp) => tp.skills.map((s) => s.id))),
  ),
);

const METHODS: ProofTask['method'][] = [
  'direct',
  'contradiction',
  'induction',
  'congruence',
  'similarity',
  'algebraic',
  'counting',
  'invariant',
  'extremal',
];

/** Every localized text of a task, labelled for error messages. */
function texts(t: ProofTask): { where: string; l: Localized }[] {
  const out = [
    { where: 'statement', l: t.statement },
    ...(t.figure ? [{ where: 'figure', l: t.figure }] : []),
    ...t.rubric.map((r, i) => ({ where: `rubric[${i}]`, l: r.criterion })),
    ...t.hints.map((h, i) => ({ where: `hint[${i}]`, l: h })),
  ];
  const n = t.modelProof.en.length;
  for (let i = 0; i < n; i++)
    out.push({
      where: `step[${i}]`,
      l: { uz: t.modelProof.uz[i] ?? '', ru: t.modelProof.ru[i] ?? '', en: t.modelProof.en[i]! },
    });
  return out;
}

/** The $...$ fragments of a string (unescaped dollars only). */
function mathFragments(s: string): string[] {
  return [...s.matchAll(/(?<!\\)\$([^$]*)(?<!\\)\$/g)].map((m) => m[1]!);
}

describe('proof task bank', () => {
  it('has about sixty tasks with unique, well-formed ids', () => {
    expect(PROOF_TASKS.length).toBeGreaterThanOrEqual(55);
    const ids = PROOF_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const t of PROOF_TASKS) {
      expect(t.id, t.id).toMatch(/^proof-g\d{1,2}-[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(t.id.startsWith(`proof-g${t.grade}-`), t.id).toBe(true);
    }
  });

  it('every skillId is an existing curriculum concept, not above the task grade', () => {
    for (const t of PROOF_TASKS) {
      expect(skillIds.has(t.skillId), `${t.id}: ${t.skillId}`).toBe(true);
      const g = /^g(\d+)-/.exec(t.skillId);
      if (g) expect(Number(g[1]), t.id).toBeLessThanOrEqual(t.grade);
    }
  });

  it('grades, difficulties and methods are valid and every method is taught', () => {
    for (const t of PROOF_TASKS) {
      expect(t.grade, t.id).toBeGreaterThanOrEqual(5);
      expect(t.grade, t.id).toBeLessThanOrEqual(11);
      expect([1, 2, 3], t.id).toContain(t.difficulty);
      expect(METHODS, t.id).toContain(t.method);
    }
    for (const m of METHODS)
      expect(
        PROOF_TASKS.some((t) => t.method === m),
        m,
      ).toBe(true);
    for (let g = 5; g <= 11; g++)
      expect(
        PROOF_TASKS.some((t) => t.grade === g),
        `g${g}`,
      ).toBe(true);
  });

  it('rubric points are positive integers summing to 3–6', () => {
    for (const t of PROOF_TASKS) {
      expect(t.rubric.length, t.id).toBeGreaterThanOrEqual(2);
      for (const r of t.rubric) {
        expect(Number.isInteger(r.points) && r.points > 0, t.id).toBe(true);
      }
      const max = proofMaxPoints(t);
      expect(max, t.id).toBeGreaterThanOrEqual(3);
      expect(max, t.id).toBeLessThanOrEqual(6);
    }
  });

  it('all texts are non-empty in every locale, with no stray control characters', () => {
    for (const t of PROOF_TASKS) {
      expect(t.hints, t.id).toHaveLength(2);
      for (const { where, l } of texts(t))
        for (const loc of LOCALES) {
          const s = l[loc];
          expect(s.trim().length, `${t.id} ${where} ${loc}`).toBeGreaterThan(0);
          // a forgotten backslash ("\frac" in a plain string) turns into a control character
          expect(
            [...s].some((ch) => ch.charCodeAt(0) < 32),
            `${t.id} ${where} ${loc}`,
          ).toBe(false);
        }
    }
  });

  it('the model proof has the same number of non-empty steps in every locale', () => {
    for (const t of PROOF_TASKS) {
      const n = t.modelProof.en.length;
      expect(n, t.id).toBeGreaterThanOrEqual(3);
      for (const loc of LOCALES) {
        expect(t.modelProof[loc].length, `${t.id} ${loc}`).toBe(n);
        for (const s of t.modelProof[loc])
          expect(s.trim().length, `${t.id} ${loc}`).toBeGreaterThan(0);
      }
    }
  });

  it('about a third of the tasks describe a figure', () => {
    const share = PROOF_TASKS.filter((t) => t.figure).length / PROOF_TASKS.length;
    expect(share).toBeGreaterThan(0.25);
    expect(share).toBeLessThan(0.45);
  });

  it('every $...$ fragment is balanced and renders with KaTeX (strict: no raw text in math)', () => {
    for (const t of PROOF_TASKS)
      for (const { where, l } of texts(t))
        for (const loc of LOCALES) {
          const s = l[loc];
          const label = `${t.id} ${where} ${loc}`;
          expect((s.match(/(?<!\\)\$/g) ?? []).length % 2, label).toBe(0);
          for (const f of mathFragments(s)) {
            expect(f.trim().length, label).toBeGreaterThan(0);
            expect(
              () => katex.renderToString(f, { throwOnError: true, strict: 'error' }),
              `${label}: $${f}$`,
            ).not.toThrow();
          }
        }
  });

  it('uz/ru texts already follow the school notation (tg/ctg, EKUB/НОД, decimal comma, ";" in tuples)', () => {
    for (const t of PROOF_TASKS)
      for (const { where, l } of texts(t))
        for (const loc of ['uz', 'ru'] as const)
          expect(localizeMath(l[loc], loc), `${t.id} ${where} ${loc}`).toBe(l[loc]);
  });
});
