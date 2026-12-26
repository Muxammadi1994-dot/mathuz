import { describe, expect, it } from 'vitest';
import { OFFER, REFUND } from '@/content/legal-offer';
import { PRIVACY, TERMS } from '@/content/legal';
import { NO_OPERATOR, missingToPublish, operatorSchema } from '@/lib/legal-operator';
import { CANCEL_REFUND_HOURS, PERIOD_DAYS } from '@/lib/booking';

const LOCALES = ['uz', 'ru', 'en'] as const;

describe('legal texts', () => {
  it('are complete in every language', () => {
    for (const s of [...PRIVACY, ...TERMS, ...OFFER, ...REFUND])
      for (const x of [s.title, ...s.body])
        for (const l of LOCALES) expect(x[l].trim().length, x.en).toBeGreaterThan(3);
  });
  it('state the same period and cancellation time as the code', () => {
    for (const l of LOCALES) {
      const all = OFFER.flatMap((s) => s.body.map((b) => b[l])).join(' ');
      expect(all).toMatch(new RegExp(`\\b${PERIOD_DAYS} (kun|дней|days)`));
      expect(all).toMatch(new RegExp(`\\b${CANCEL_REFUND_HOURS} (soat|часов|hours)`));
    }
  });
});

describe('operator details', () => {
  const ok = {
    ...NO_OPERATOR,
    name: 'YaTT Test',
    inn: '123 456 789',
    address: 'Toshkent',
    phone: '+998 90 123 45 67',
  };
  it('cleans numbers and accepts empty fields', () => {
    expect(operatorSchema.parse(ok).inn).toBe('123456789');
    expect(operatorSchema.safeParse(NO_OPERATOR).success).toBe(true);
    expect(
      operatorSchema.parse({ ...ok, account: '2020 8000 1234 5678 9012' }).account,
    ).toHaveLength(20);
  });
  it('rejects wrong tax numbers, accounts and e-mails', () => {
    for (const bad of [
      { inn: '12345' },
      { account: '1' },
      { mfo: '1234' },
      { email: 'x' },
      { phone: 'abc' },
    ])
      expect(operatorSchema.safeParse({ ...ok, ...bad }).success, JSON.stringify(bad)).toBe(false);
  });
  it('names what is missing before the offer can be published', () => {
    expect(missingToPublish(operatorSchema.parse(ok))).toEqual([]);
    expect(missingToPublish(NO_OPERATOR)).toEqual(['name', 'inn', 'address', 'phone']);
  });
});
