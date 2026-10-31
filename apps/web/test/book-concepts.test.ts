import { describe, expect, it } from 'vitest';
import { matchLesson, mergeRanges, overlapping, stripNumbering } from '@/lib/books/concepts';

const C = [
  { id: 'g9-vectors', names: ['Vektorlar', 'Векторы', 'Vectors'], gradeFrom: 9, gradeTo: 9 },
  {
    id: 'g5-fractions',
    names: ['Oddiy kasrlar', 'Обыкновенные дроби', 'Fractions'],
    gradeFrom: 5,
    gradeTo: 5,
  },
  {
    id: 'g9-sine-cosine-law',
    names: [
      'Sinuslar va kosinuslar teoremasi',
      'Теоремы синусов и косинусов',
      'Laws of sines and cosines',
    ],
    gradeFrom: 9,
    gradeTo: 9,
  },
];

describe('book ↔ base mapping', () => {
  it('strips lesson numbering', () => {
    expect(stripNumbering('§ 3. Vektorlar')).toBe('Vektorlar');
    expect(stripNumbering('2.1 Векторы')).toBe('Векторы');
    expect(stripNumbering('12) Fractions')).toBe('Fractions');
  });

  it('matches a lesson to concepts by title and by names in the text, within the grade band', () => {
    expect(matchLesson({ title: '1. Vektorlar', text: '' }, C, { grade: 9 })[0]).toEqual({
      id: 'g9-vectors',
      score: 1,
    });
    const m = matchLesson(
      {
        title: 'Uchburchaklarni yechish',
        text: 'Bu darsda sinuslar va kosinuslar teoremasi isbotlanadi.',
      },
      C,
      {
        grade: 9,
      },
    );
    expect(m.map((x) => x.id)).toEqual(['g9-sine-cosine-law']);
    // a grade-5 concept is not linked to a grade-10 book even if the title matches
    expect(matchLesson({ title: 'Oddiy kasrlar', text: '' }, C, { grade: 10 })).toEqual([]);
    expect(matchLesson({ title: 'Logarifmlar', text: 'log' }, C, { grade: 9 })).toEqual([]);
  });

  it('merges page ranges and finds concepts of a course lesson', () => {
    const links = [
      { skillId: 'a', pageFrom: 3, pageTo: 4 },
      { skillId: 'a', pageFrom: 7, pageTo: 8 },
      { skillId: 'b', pageFrom: 5, pageTo: 6 },
    ];
    expect(mergeRanges(links).get('a')).toEqual({ pageFrom: 3, pageTo: 8 });
    expect(overlapping({ pageFrom: 5, pageTo: 5 }, links)).toEqual(['b']);
    expect(overlapping({ pageFrom: null, pageTo: null }, links)).toEqual([]);
  });
});
