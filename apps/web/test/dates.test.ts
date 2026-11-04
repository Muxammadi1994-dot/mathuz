import { describe, expect, it } from 'vitest';
import { formatDate } from '../src/lib/dates';

describe('dates', () => {
  const d = new Date('2026-11-27T04:10:00Z'); // 09:10 in Tashkent, a Friday
  it('Uzbek is written by hand in the school time zone', () => {
    expect(formatDate(d, 'uz')).toBe('27-noyabr, 2026');
    expect(formatDate(d, 'uz', 'dateTime')).toBe('27-noyabr, 2026, 09:10');
    expect(formatDate(d, 'uz', 'weekdayTime')).toBe('Juma, 27-noyabr, 09:10');
  });
  it('other languages use Intl in the same zone', () => {
    expect(formatDate(d, 'en', 'weekdayTime')).toMatch(/Fri.*Nov.*27.*09:10/);
    expect(formatDate(d, 'ru')).toMatch(/27/);
  });
});
