'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { MODES } from '@/lib/booking';
import { saveProduct } from '@/lib/services/subscriptions';
import { contactSchema } from '@/lib/payment-contact';
import { savePaymentContact } from '@/lib/settings';

const s = z.string().trim().min(1).max(300);
const schema = z.object({
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]{2,40}$/),
  order: z.coerce.number().int().min(0).max(999),
  title_uz: s,
  title_ru: s,
  title_en: s,
  desc_uz: z.string().max(1000),
  desc_ru: z.string().max(1000),
  desc_en: z.string().max(1000),
  mode: z.enum(MODES),
  tier: z.enum(['free', 'plus', 'pro', 'center']),
  programs: z.string().max(500),
  lessonsPerPeriod: z.coerce.number().int().min(0).max(100),
  groupSizeMax: z.coerce.number().int().min(1).max(100).optional(),
  price: z.coerce.number().int().min(0).max(100_000_000),
  active: z.boolean(),
});

export async function saveProductAction(id: string | null, form: FormData) {
  await requireUser(['admin']);
  const raw = Object.fromEntries(
    [...form.entries()].filter(([k, v]) => v !== '' && !k.startsWith('_')),
  ) as Record<string, FormDataEntryValue>;
  const d = schema.parse({
    ...raw,
    desc_uz: raw.desc_uz ?? '',
    desc_ru: raw.desc_ru ?? '',
    desc_en: raw.desc_en ?? '',
    programs: raw.programs ?? '',
    active: form.get('active') === 'on',
  });
  await saveProduct(id, {
    slug: d.slug,
    order: d.order,
    title: { uz: d.title_uz, ru: d.title_ru, en: d.title_en },
    description: { uz: d.desc_uz, ru: d.desc_ru, en: d.desc_en },
    mode: d.mode,
    tier: d.tier,
    programs: d.programs
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean),
    lessonsPerPeriod: d.lessonsPerPeriod,
    groupSizeMax: d.groupSizeMax ?? null,
    price: d.price,
    active: d.active,
  });
  revalidatePath(`/${await getLocale()}/admin/products`);
}

/** Card, name and contacts shown to students and parents who asked for a paid plan. */
export async function savePaymentContactAction(form: FormData) {
  await requireUser(['admin']);
  const locale = await getLocale();
  const d = contactSchema.safeParse(
    Object.fromEntries(
      ['card', 'holder', 'telegram', 'phone'].map((k) => [k, String(form.get(k) ?? '')]),
    ),
  );
  if (d.success) await savePaymentContact(d.data);
  redirect(`/${locale}/admin/products?contact=${d.success ? 'saved' : 'error'}`);
}
