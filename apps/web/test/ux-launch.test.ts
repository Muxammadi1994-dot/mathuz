import { describe, expect, it } from 'vitest';
import { mathAnswer } from '@/lib/math-answer';
import { spread } from '@/lib/spread';
import { contactSchema } from '@/lib/payment-contact';
import { navGroupsForRole } from '@/components/layout/nav-items';

describe('mathAnswer', () => {
  it('typesets plain algebra', () => {
    expect(mathAnswer('x^2 + 5x + 6')).toBe('$x^{2} + 5x + 6$');
    expect(mathAnswer('9x - 8')).toBe('$9x - 8$');
    expect(mathAnswer('2x^12')).toBe('$2x^{12}$');
  });
  it('leaves words, choices, numbers and ready math alone', () => {
    for (const s of [
      '(A) acute',
      'a) 4; b) 144',
      '12',
      '3/4',
      '$x+1$',
      'x = 2 yoki x = 3',
      "to'g'ri",
      'a) 5',
    ])
      expect(mathAnswer(s)).toBe(s);
  });
});

describe('payment contact form', () => {
  const ok = { card: '', holder: '', telegram: '', phone: '' };
  it('normalises the card and the Telegram name', () => {
    const r = contactSchema.parse({
      ...ok,
      card: '8600-1234 56789012',
      telegram: 'https://t.me/online_math',
      phone: '+998 90 123 45 67',
    });
    expect(r.card).toBe('8600 1234 5678 9012');
    expect(r.telegram).toBe('online_math');
    expect(contactSchema.parse({ ...ok, telegram: '@online_math' }).telegram).toBe('online_math');
  });
  it('accepts empty fields and rejects typos', () => {
    expect(contactSchema.safeParse(ok).success).toBe(true);
    expect(contactSchema.safeParse({ ...ok, card: '8600 1234' }).success).toBe(false);
    expect(contactSchema.safeParse({ ...ok, telegram: 'a b' }).success).toBe(false);
    expect(contactSchema.safeParse({ ...ok, phone: 'qo‘ng‘iroq' }).success).toBe(false);
  });
});

describe('spread', () => {
  it('covers the whole programme, not only its beginning', () => {
    const l = Array.from({ length: 100 }, (_, i) => i);
    const s = spread(l, 25);
    expect(s).toHaveLength(25);
    expect(new Set(s).size).toBe(25);
    expect([s[0], s[24]]).toEqual([0, 99]);
    expect(spread([1, 2], 25)).toEqual([1, 2]);
  });
});

it('every role can reach its profile (password, Telegram) from the menu', () => {
  for (const r of ['student', 'parent', 'teacher', 'center_admin', 'admin'])
    expect(navGroupsForRole(r).flatMap((g) => g.items.map((i) => i.href))).toContain('/profile');
});
