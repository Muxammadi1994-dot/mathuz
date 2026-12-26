import { z } from 'zod';

/** What the admin types on the payment details form; every field may be empty. */
export const contactSchema = z.object({
  /** 16 digits, stored in groups of four as printed on the card */
  card: z
    .string()
    .transform((s) => s.replace(/[\s-]/g, ''))
    .refine((s) => s === '' || /^\d{16}$/.test(s))
    .transform((s) => s.replace(/(\d{4})(?=\d)/g, '$1 ')),
  holder: z.string().trim().max(80),
  /** @name, name or a t.me link → name */
  telegram: z
    .string()
    .trim()
    .transform((s) => s.replace(/^(https?:\/\/)?t\.me\//i, '').replace(/^@/, ''))
    .refine((s) => s === '' || /^[A-Za-z0-9_]{5,32}$/.test(s)),
  phone: z
    .string()
    .trim()
    .refine((s) => s === '' || /^\+?[\d\s()-]{7,20}$/.test(s)),
});
