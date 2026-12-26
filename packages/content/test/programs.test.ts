import { describe, expect, it } from 'vitest';
import { PROGRAMS, examMaxPoints, scoreExam } from '../src';
import { generateSkillQuestions } from '../src/gen/build';
import { programSkills } from '../src/programs';

const by = (slug: string) => PROGRAMS.find((p) => p.slug === slug)!.exam!;

describe('exam programs', () => {
  it('match the published task counts and maximum scores', () => {
    expect(by('ege-profil').parts.flatMap((p) => p.tasks)).toHaveLength(19);
    expect(examMaxPoints(by('ege-profil'))).toBe(32);
    expect(by('ege-baza').parts[0]!.tasks).toHaveLength(21);
    expect(by('oge').parts.flatMap((p) => p.tasks)).toHaveLength(25);
    expect(examMaxPoints(by('oge'))).toBe(31);
    expect(examMaxPoints(by('abituriyent'))).toBe(93);
  });
  it('converts EGE primary scores with the table and the minimum threshold 7 → 40', () => {
    expect(scoreExam(by('ege-profil'), 7).value).toBe(40);
    expect(scoreExam(by('ege-profil'), 32).value).toBe(100);
  });
  it('grades OGE and EGE basic on the 5-point scale', () => {
    expect(scoreExam(by('oge'), 7).value).toBe('2');
    expect(scoreExam(by('oge'), 15).value).toBe('4');
    expect(scoreExam(by('ege-baza'), 17).value).toBe('5');
  });
  it('maps the national certificate to levels', () => {
    const f = by('milliy-sertifikat');
    expect(scoreExam(f, examMaxPoints(f)).value).toBe('75 (A+)');
    expect(String(scoreExam(f, examMaxPoints(f) * 0.6).value)).toBe('45');
  });
  it('program ids are unique', () => {
    const ids = PROGRAMS.flatMap((p) => [
      p.slug,
      ...p.stages.flatMap((s) => [s.id, ...s.topics.map((t) => t.id)]),
    ]);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Milliy sertifikat 33–35: matching sets', () => {
  const skill = programSkills.find((s) => s.id === 'ms-solid-sets')!;
  const qs = generateSkillQuestions(skill);
  const sets = new Map<string, typeof qs>();
  for (const q of qs) {
    const tag = q.tags.find((t) => t.startsWith('set:'))!;
    sets.set(tag, [...(sets.get(tag) ?? []), q]);
  }
  it('stores 60 sets of three questions with one list of six answers', () => {
    expect(sets.size).toBe(60);
    for (const set of sets.values()) {
      expect(set.map((q) => q.tags.find((t) => t.startsWith('item:')))).toEqual([
        'item:1',
        'item:2',
        'item:3',
      ]);
      for (const q of set) {
        expect(q.choices!.map((c) => c.id)).toEqual(['A', 'B', 'C', 'D', 'E', 'F']);
        expect(q.choices).toEqual(set[0]!.choices);
      }
      // three different right answers, three extra ones
      expect(new Set(set.map((q) => q.answer)).size).toBe(3);
    }
  });
  it('has 32 closed tasks, one matching set and 10 paired open tasks in the exam', () => {
    const tasks = by('milliy-sertifikat').parts.flatMap((p) => p.tasks);
    expect(tasks.filter((t) => t.set).map((t) => t.no)).toEqual(['33', '34', '35']);
    expect(new Set(tasks.map((t) => t.no.replace(/[ab]$/, ''))).size).toBe(45);
    expect(tasks).toHaveLength(55);
  });
});
