import { describe, expect, it } from 'vitest';
import uz from '../messages/uz.json';
import ru from '../messages/ru.json';
import en from '../messages/en.json';

function keys(obj: unknown, prefix = ''): string[] {
  if (typeof obj !== 'object' || obj === null) return [prefix];
  return Object.entries(obj).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

describe('i18n messages', () => {
  it('uz, ru and en have identical key sets', () => {
    const base = keys(uz).sort();
    expect(keys(ru).sort()).toEqual(base);
    expect(keys(en).sort()).toEqual(base);
  });
  it('has no empty strings', () => {
    for (const m of [uz, ru, en]) {
      for (const k of keys(m)) {
        const v = k.split('.').reduce<unknown>((o, p) => (o as Record<string, unknown>)[p], m);
        expect(v, k).not.toBe('');
      }
    }
  });
});
