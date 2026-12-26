import { describe, expect, it } from 'vitest';
import type { ExamFormat } from '@mathuz/content';
import { generateSkillQuestions } from '../../../packages/content/src/gen/build';
import { programSkills } from '../../../packages/content/src/programs';
import { splitSet } from '@/lib/matching';
import { pickExamTasks, resolvePool } from '@/lib/services/exam';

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

describe('paired open tasks (Na / Nb)', () => {
  const skills = [
    { id: 'alg', gradeFrom: 8, area: 'algebra' },
    { id: 'ms-open-pairs', gradeFrom: 9, area: 'algebra' },
  ];
  const q = (id: string, skillId: string, tags: string[] = [], difficulty = 3) => ({
    id,
    skillId,
    type: 'numeric' as const,
    difficulty,
    tags,
  });
  const pairQs = (n: number) =>
    Array.from({ length: n }, (_, i) => [
      q(`p${i}a`, 'ms-open-pairs', ['medium', `pair:p${i}`, 'part:a']),
      q(`p${i}b`, 'ms-open-pairs', ['medium', `pair:p${i}`, 'part:b'], 4),
    ]).flat();
  const singles = Array.from({ length: 10 }, (_, i) => q(`s${i}`, 'alg', ['medium']));
  const format = (nos: string[]): ExamFormat => ({
    minutes: 60,
    parts: [
      {
        id: 'p2',
        title: ['', '', ''],
        tasks: nos.map((no, i) => ({
          no,
          points: 1,
          type: 'numeric',
          pool: ['grade:7-9'],
          difficulty: i % 2 ? 4 : 3,
        })),
      },
    ],
    scoring: { kind: 'linear', label: '', multiplier: 1 },
    note: ['', '', ''],
  });
  const rand = () => 0.5;

  it('gives "Nb" the partner of the question picked for "Na"', () => {
    const [sec] = pickExamTasks(
      format(['36a', '36b', '37a', '37b']),
      skills,
      [...singles, ...pairQs(3)],
      rand,
    );
    const ids = sec!.tasks.map((t) => t.questionId);
    expect(sec!.tasks.map((t) => t.no)).toEqual(['36a', '36b', '37a', '37b']);
    for (const k of [0, 2]) {
      expect(ids[k]).toMatch(/^p\d+a$/);
      expect(ids[k + 1]).toBe(ids[k]!.replace(/a$/, 'b'));
    }
    expect(new Set(ids).size).toBe(4);
  });

  it('falls back to independent picks when no pair is left', () => {
    const [sec] = pickExamTasks(
      format(['36a', '36b', '37a', '37b']),
      skills,
      [...singles, ...pairQs(1)],
      rand,
    );
    const ids = sec!.tasks.map((t) => t.questionId);
    expect(ids.slice(0, 2)).toEqual(['p0a', 'p0b']);
    expect(ids).toHaveLength(4);
    expect(new Set(ids).size).toBe(4);
    expect(ids.slice(2).every((id) => !/^p0/.test(id))).toBe(true);
  });

  it('does not pair tasks without a/b numbering', () => {
    const [sec] = pickExamTasks(format(['1', '2', '3']), skills, [...pairQs(3)], rand);
    // plain picks: any question, no partner reservation
    expect(sec!.tasks).toHaveLength(3);
    expect(new Set(sec!.tasks.map((t) => t.questionId)).size).toBe(3);
  });
});

describe('matching tasks (33–35)', () => {
  const skills = [
    { id: 'geo', gradeFrom: 11, area: 'geometry' },
    { id: 'ms-solid-sets', gradeFrom: 11, area: 'geometry' },
  ];
  const mc = (id: string, skillId: string, tags: string[] = [], difficulty = 4) => ({
    id,
    skillId,
    type: 'multiple_choice' as const,
    difficulty,
    tags,
  });
  const set = (id: string) =>
    [2, 1, 3].map((n) => mc(`${id}-${n}`, 'ms-solid-sets', [`set:${id}`, `item:${n}`]));
  const task = (no: string, group?: string) => ({
    no,
    points: 1,
    type: 'mc' as const,
    pool: group ? ['ms-solid-sets'] : ['grade:10-11'],
    difficulty: 4,
    ...(group ? { set: group } : {}),
  });
  const format: ExamFormat = {
    minutes: 150,
    parts: [
      { id: 'p1', title: ['', '', ''], tasks: [task('31'), task('32')] },
      { id: 'pm', title: ['', '', ''], tasks: ['33', '34', '35'].map((n) => task(n, '33-35')) },
    ],
    scoring: { kind: 'linear', label: '', multiplier: 1 },
    note: ['', '', ''],
  };
  const singles = [mc('g1', 'geo', [], 2), mc('g2', 'geo', [], 2), mc('g3', 'geo', [], 2)];

  it('gives the three tasks one set in order and keeps sets out of ordinary tasks', () => {
    for (let k = 0; k < 20; k++) {
      const [p1, pm] = pickExamTasks(format, skills, [...set('s1'), ...set('s2'), ...singles]);
      expect(p1!.tasks.every((t) => t.questionId.startsWith('g'))).toBe(true);
      const ids = pm!.tasks.map((t) => t.questionId);
      expect(ids.map((x) => x.slice(3))).toEqual(['1', '2', '3']);
      expect(new Set(ids.map((x) => x.slice(0, 2))).size).toBe(1);
    }
  });
  it('falls back to ordinary questions when there is no set', () => {
    const [, pm] = pickExamTasks(format, skills, [...singles, mc('g4', 'geo'), mc('g5', 'geo')]);
    expect(pm!.tasks).toHaveLength(3);
  });
  it('splits every stored set into the condition and three questions', () => {
    const qs = generateSkillQuestions(programSkills.find((s) => s.id === 'ms-solid-sets')!);
    for (let i = 0; i < qs.length; i += 3)
      for (const l of ['uz', 'ru', 'en'] as const) {
        const stems = qs.slice(i, i + 3).map((q) => q.stem[l]);
        const { cond, asks } = splitSet(stems);
        expect(cond.length, stems[0]).toBeGreaterThan(15);
        expect(asks.map((a) => `${cond} ${a}`)).toEqual(stems);
        for (const a of asks) expect((a.match(/\$/g) ?? []).length % 2, a).toBe(0);
        expect((cond.match(/\$/g) ?? []).length % 2, cond).toBe(0);
      }
  });
});
