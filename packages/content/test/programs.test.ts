import { describe, expect, it } from 'vitest';
import { PROGRAMS, examMaxPoints, scoreExam } from '../src';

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
