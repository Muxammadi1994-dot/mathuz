import 'server-only';
import type { Prisma } from '@prisma/client';
import { db } from './db';
import { env } from './env';

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const row = await db.appSetting.findUnique({ where: { key } });
  return row ? (row.value as T) : fallback;
}

export async function setSetting(key: string, value: unknown) {
  await db.appSetting.upsert({
    where: { key },
    update: { value: value as Prisma.InputJsonValue },
    create: { key, value: value as Prisma.InputJsonValue },
  });
}

export const monthlyBudgetUsd = () =>
  getSetting<number>('ai.monthlyBudgetUsd', env().AI_MONTHLY_BUDGET_USD);

/** Where to pay and whom to write to while plans are confirmed by hand (the admin edits it on /admin/products). */
export interface PaymentContact {
  card: string;
  holder: string;
  telegram: string;
  phone: string;
}

const NO_CONTACT: PaymentContact = { card: '', holder: '', telegram: '', phone: '' };

export async function paymentContact(): Promise<PaymentContact> {
  return { ...NO_CONTACT, ...(await getSetting<Partial<PaymentContact>>('payment.contact', {})) };
}

export const savePaymentContact = (c: PaymentContact) => setSetting('payment.contact', c);
