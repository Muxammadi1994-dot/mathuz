'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { normalizeCode } from '@/lib/pricing';

const schema = z.object({
  code: z.string().transform(normalizeCode).pipe(z.string().min(3).max(32)),
  percent: z.coerce.number().int().min(1).max(100),
  maxUses: z.coerce.number().int().min(1).max(1_000_000).optional(),
  validUntil: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  note: z.string().trim().max(200).optional(),
});

export async function createPromoAction(form: FormData) {
  await requireUser(['admin']);
  const locale = await getLocale();
  const raw = Object.fromEntries([...form.entries()].filter(([, v]) => v !== ''));
  const d = schema.safeParse(raw);
  if (!d.success) redirect(`/${locale}/admin/promo?error=invalid`);
  const products = form.getAll('products').map(String).filter(Boolean);
  try {
    await db.promoCode.create({
      data: {
        code: d.data.code,
        percent: d.data.percent,
        maxUses: d.data.maxUses ?? null,
        // valid through the whole chosen day in Tashkent (UTC+5)
        validUntil: d.data.validUntil
          ? new Date(new Date(`${d.data.validUntil}T00:00:00Z`).getTime() + 19 * 3_600_000)
          : null,
        products,
        note: d.data.note ?? null,
      },
    });
  } catch {
    redirect(`/${locale}/admin/promo?error=exists`);
  }
  revalidatePath(`/${locale}/admin/promo`);
}

export async function togglePromoAction(id: string) {
  await requireUser(['admin']);
  const p = await db.promoCode.findUniqueOrThrow({ where: { id } });
  await db.promoCode.update({ where: { id }, data: { active: !p.active } });
  revalidatePath(`/${await getLocale()}/admin/promo`);
}
