import { describe, expect, it } from 'vitest';
import { conceptSlug, findDuplicate, normalizeTitle, similarity } from '@/lib/kb/dedup';

describe('knowledge-base de-duplication', () => {
  it('normalizes apostrophes, case and stop words', () => {
    expect(normalizeTitle("To'g'ri burchakli uchburchaklar va trigonometriya")).toBe(
      'togri burchakli uchburchaklar trigonometriya',
    );
    expect(normalizeTitle('Квадратные уравнения и неравенства')).toBe(
      'квадратные уравнения неравенства',
    );
  });
  it('scores near-identical titles high and different ones low', () => {
    expect(similarity('Quadratic equations', 'Quadratic equation')).toBeGreaterThan(0.8);
    expect(similarity('Теорема Пифагора', 'теорема пифагора')).toBe(1);
    expect(similarity('Logarithms', 'Similar triangles')).toBeLessThan(0.3);
  });
  it('finds a duplicate across languages via aliases', () => {
    const existing = [
      {
        id: 'g8-pythagoras',
        names: ['Pifagor teoremasi', 'Теорема Пифагора', 'Pythagorean theorem'],
      },
      {
        id: 'g10-logarithms',
        names: ['Logarifm va uning xossalari', 'Логарифм и его свойства', 'Logarithms'],
      },
    ];
    expect(findDuplicate(['The Pythagorean theorem'], existing)).toMatchObject({
      id: 'g8-pythagoras',
      verdict: 'duplicate',
    });
    expect(findDuplicate(['Свойства логарифмов'], existing).verdict).not.toBe('new');
    expect(findDuplicate(['Complex numbers'], existing).verdict).toBe('new');
  });
  it('creates unique slugs', () => {
    expect(conceptSlug('Complex numbers!', new Set())).toBe('kb-complex-numbers');
    expect(conceptSlug('Complex numbers', new Set(['kb-complex-numbers']))).toBe(
      'kb-complex-numbers-2',
    );
  });
});
