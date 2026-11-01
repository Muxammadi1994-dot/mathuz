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
