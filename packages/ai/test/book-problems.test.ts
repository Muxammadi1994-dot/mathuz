import { describe, expect, it } from 'vitest';
import { bookProblemsSchema, findNumberedExercises, mockBookProblems } from '../src';

describe('book problems', () => {
  it('finds numbered exercises but not section headings', () => {
    const pages = [
      '[3] 1. Vektorlar',
      'Vektor - yo`nalishga ega kesma.',
      '[4] Mashqlar',
      '1) AB vektorning uzunligini toping.',
      '№ 2. Tenglamani yeching',
      '3.4. Ikki vektor qachon teng bo`ladi?',
      '1. Vektorlar ........ 1',
    ].join('\n');
    expect(findNumberedExercises(pages)).toEqual([
      { label: '1', page: 4, text: 'AB vektorning uzunligini toping.' },
      { label: '2', page: 4, text: 'Tenglamani yeching' },
      { label: '3.4', page: 4, text: 'Ikki vektor qachon teng bo`ladi?' },
    ]);
  });

  it('demo solutions match the schema', () => {
    const r = mockBookProblems({
      bookTitle: 'B',
      locale: 'ru',
      lessonTitle: 'L',
      pages: '[7] 5) Найдите x, если 2x = 6.',
    });
    expect(bookProblemsSchema.parse(r).problems).toHaveLength(1);
    expect(r.problems[0]!.page).toBe(7);
  });
});
