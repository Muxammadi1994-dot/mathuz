'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { AuthError, createAccount, signIn, signOut } from '@/lib/auth/session';
import { rateLimit } from '@/lib/rate-limit';
import {
  canSelfRegister,
  homePathForRole,
  SELF_REGISTER_ROLES,
  type AppRole,
} from '@/lib/auth/roles';

export interface FormState {
  error?: string;
}

const registerSchema = z.object({
  displayName: z.string().trim().min(1).max(80),
  email: z.string().trim().email(),
  password: z.string().min(8),
  role: z.enum(SELF_REGISTER_ROLES as [AppRole, ...AppRole[]]),
  birthYear: z.coerce.number().int().min(1900).max(2100).optional(),
});

export async function registerAction(_prev: FormState, form: FormData): Promise<FormState> {
  const locale = await getLocale();
  const parsed = registerSchema.safeParse({
    displayName: form.get('displayName'),
    email: form.get('email'),
    password: form.get('password'),
    role: form.get('role'),
    birthYear: form.get('birthYear') || undefined,
  });
  if (!parsed.success) {
    const pw = parsed.error.issues.some((i) => i.path[0] === 'password');
    return { error: pw ? 'weakPassword' : 'invalid' };
  }
  const d = parsed.data;
  if (!canSelfRegister(d.role, d.birthYear)) return { error: 'under13' };
  try {
    await createAccount({ ...d, locale }, { startSession: true });
  } catch (e) {
    if (e instanceof AuthError) return { error: e.code === 'exists' ? 'exists' : 'invalid' };
    throw e;
  }
  redirect(`/${locale}${d.role === 'student' ? '/onboarding' : homePathForRole(d.role)}`);
}

export async function loginAction(_prev: FormState, form: FormData): Promise<FormState> {
  const locale = await getLocale();
  const login = String(form.get('login') ?? '')
    .trim()
    .toLowerCase();
  if (!rateLimit(`login:${login}`, 10, 60_000)) return { error: 'tooMany' };
  let role: string;
  try {
    role = await signIn(String(form.get('login') ?? ''), String(form.get('password') ?? ''));
  } catch (e) {
    if (e instanceof AuthError) return { error: 'invalid' };
    throw e;
  }
  redirect(`/${locale}${homePathForRole(role)}`);
}

export async function logoutAction() {
  const locale = await getLocale();
  await signOut();
  redirect(`/${locale}`);
}
