import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildCurriculum, checkAnswer, questionSchema, trackSchema, TRACK_SLUGS } from '../src';

const cur = buildCurriculum();
const satSkills = cur.tracks
  .find((t) => t.slug === 'sat')!
  .units.flatMap((u) => u.topics.flatMap((t) => t.skills));

describe('curriculum tree', () => {
  it('contains all seven tracks and validates', () => {
    expect(cur.tracks.map((t) => t.slug).sort()).toEqual([...TRACK_SLUGS].sort());
    for (const t of cur.tracks) trackSchema.parse(t);
  });
  it('SAT has 4 domains and 19 skills with theory + 3 worked examples', () => {
    const sat = cur.tracks.find((t) => t.slug === 'sat')!;
    expect(sat.units).toHaveLength(4);
    expect(satSkills).toHaveLength(19);
    for (const s of satSkills) {
      expect(s.theory?.uz && s.theory.ru && s.theory.en, s.id).toBeTruthy();
      expect(s.examples, s.id).toHaveLength(3);
    }
  });
  it('school tracks cover grades 1–11 and keep the full grade-6 content', () => {
    const units = ['primary', 'middle', 'high'].flatMap(
      (s) => cur.tracks.find((t) => t.slug === s)!.units,
    );
    expect(units.map((u) => u.id)).toEqual(
      Array.from({ length: 11 }, (_, i) => `school-g${i + 1}`),
    );
    const skills = units.flatMap((u) => u.topics.flatMap((t) => t.skills));
    for (const id of ['g6-frac-add', 'g6-frac-mul', 'g6-ratio'])
      expect(skills.find((s) => s.id === id)?.examples).toHaveLength(3);
    expect(skills.length).toBeGreaterThanOrEqual(85);
  });
  it('knowledge-base edges only reference existing concepts and reuse SAT concepts instead of duplicating', () => {
    const all = new Set(
      cur.tracks.flatMap((t) =>
        t.units.flatMap((u) => u.topics.flatMap((tp) => tp.skills.map((s) => s.id))),
      ),
    );
    for (const [a, b] of cur.edges) {
      expect(all.has(a), a).toBe(true);
      expect(all.has(b), b).toBe(true);
    }
    expect(cur.shared.some((x) => x.skillId === 'sat-alg-linear-eq-1')).toBe(true);
    for (const x of cur.shared) expect(all.has(x.skillId)).toBe(true);
  });
  it('every school concept (grades 1–11) has theory, 3 worked examples and questions', () => {
    const units = ['primary', 'middle', 'high'].flatMap(
      (s) => cur.tracks.find((t) => t.slug === s)!.units,
    );
    const withQ = new Set(cur.questions.map((q) => q.skillId));
    for (const sk of units.flatMap((u) => u.topics.flatMap((t) => t.skills))) {
      expect(sk.theory?.uz, sk.id).toBeTruthy();
      expect(sk.examples, sk.id).toHaveLength(3);
      expect(withQ.has(sk.id), sk.id).toBe(true);
    }
  });
  it('ids are unique', () => {
    const ids = cur.tracks.flatMap((t) =>
      t.units.flatMap((u) => [
        u.id,
        ...u.topics.flatMap((tp) => [tp.id, ...tp.skills.map((s) => s.id)]),
      ]),
    );
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('question bank', () => {
  it('every question is schema-valid and unique', () => {
    for (const q of cur.questions) questionSchema.parse(q);
    expect(new Set(cur.questions.map((q) => q.id)).size).toBe(cur.questions.length);
    expect(new Set(cur.questions.map((q) => q.stem.en)).size).toBe(cur.questions.length);
  });
  it('each content skill has >=15 questions across 3 difficulty levels', () => {
    const bySkill = new Map<string, number[]>();
    for (const q of cur.questions)
      bySkill.set(q.skillId, [...(bySkill.get(q.skillId) ?? []), q.difficulty]);
    // + 12 problem-solving methods concepts (school/ext-ps-*)
    expect(bySkill.size).toBe(22 + 87 + 61 + 12 + 12);
    for (const [id, d] of bySkill) {
      expect(d.length, id).toBeGreaterThanOrEqual(15);
      expect(new Set(d).size, id).toBe(3);
    }
  });
  it('the stored answer passes the deterministic checker (self-consistency)', () => {
    for (const q of cur.questions) {
      const r = checkAnswer(q.answerCheck, q.answer);
      expect(r.correct, `${q.id}: ${q.answer}`).toBe(true);
    }
  });
  it('multiple choice questions have 4 distinct options and a valid key', () => {
    for (const q of cur.questions.filter((x) => x.type === 'multiple_choice')) {
      expect(q.choices).toHaveLength(4);
      expect(q.choices!.map((c) => c.id)).toContain(q.answer);
      const texts = q.choices!.map((c) => JSON.stringify(c.text));
      expect(new Set(texts).size, q.id).toBe(4);
    }
  });
  it('has three hints and solution steps in every language', () => {
    for (const q of cur.questions) {
      expect(q.hints).toHaveLength(3);
      for (const l of ['uz', 'ru', 'en'] as const)
        expect(q.solutionSteps[l].length, q.id).toBeGreaterThan(0);
    }
  });
});

describe('committed data file', () => {
  it('data/curriculum.json is up to date (run `pnpm --filter @mathuz/content build:data`)', () => {
    const file = JSON.parse(readFileSync(join(__dirname, '..', 'data', 'curriculum.json'), 'utf8'));
    expect(file).toEqual(JSON.parse(JSON.stringify(cur)));
  });
});
