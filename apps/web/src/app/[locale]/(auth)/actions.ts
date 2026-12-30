'use server';

import { recordError } from '@/lib/errors';
import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { AuthError, createAccount, signIn, signOut } from '@/lib/auth/session';
import { requestResetByTelegram, resetPassword } from '@/lib/services/password-reset';
import { attachReferral } from '@/lib/services/referral';
import { headers } from 'next/headers';
import { AFTER_SIGN_UP, landingId } from '@/lib/landing';
import { clientIp, rateLimit } from '@/lib/rate-limit';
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
  // consent to the privacy policy and the terms is required (the checkbox on the form)
  if (form.get('accept') !== 'on') return { error: 'acceptError' };
  if (!canSelfRegister(d.role, d.birthYear)) return { error: 'under13' };
  // mass sign-ups (bots using up the free tier and the AI budget)
  if (!rateLimit(`register:${clientIp(await headers())}`, 60, 3_600_000))
    return { error: 'tooMany' };
  try {
    const u = await createAccount({ ...d, locale }, { startSession: true });
    await attachReferral(u.id, String(form.get('ref') ?? ''));
  } catch (e) {
    if (e instanceof AuthError) return { error: e.code === 'exists' ? 'exists' : 'invalid' };
    throw e;
  }
  // came from an open page for teachers: straight to that section
  const next = d.role === 'teacher' ? landingId(form.get('next')) : undefined;
  redirect(
    `/${locale}${
      d.role === 'student' ? '/onboarding' : next ? AFTER_SIGN_UP[next] : homePathForRole(d.role)
    }`,
  );
}

export async function loginAction(_prev: FormState, form: FormData): Promise<FormState> {
  const locale = await getLocale();
  const login = String(form.get('login') ?? '')
    .trim()
    .toLowerCase();
  // password guessing: per account (minute and day) and per address
  const ip = clientIp(await headers());
  if (
    !rateLimit(`login:${login}`, 10, 60_000) ||
    !rateLimit(`login-day:${login}`, 100, 86_400_000) ||
    !rateLimit(`login-ip:${ip}`, 60, 60_000)
  )
    return { error: 'tooMany' };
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

export interface ForgotState {
  sent?: boolean;
  error?: string;
}

/** "Forgot password": the reset link goes to the account's Telegram chat. The answer never reveals the account. */
export async function forgotAction(_prev: ForgotState, form: FormData): Promise<ForgotState> {
  const login = String(form.get('login') ?? '')
    .trim()
    .toLowerCase()
    .slice(0, 200);
  if (!login) return { error: 'invalid' };
  const ip = clientIp(await headers());
  if (!rateLimit(`forgot-ip:${ip}`, 10, 3_600_000) || !rateLimit(`forgot:${login}`, 3, 3_600_000))
    return { error: 'tooMany' };
  try {
    await requestResetByTelegram(login);
  } catch (e) {
    // Telegram down / chat gone: the same answer, details in the log
    console.error('[forgot]', e instanceof Error ? e.message : e);
    await recordError({ source: 'server', error: e, path: '/forgot' });
  }
  return { sent: true };
}

export async function resetAction(
  token: string,
  _prev: FormState,
  form: FormData,
): Promise<FormState> {
  const locale = await getLocale();
  const password = String(form.get('password') ?? '');
  if (password.length < 8 || password.length > 200) return { error: 'weakPassword' };
  if (password !== String(form.get('confirm') ?? '')) return { error: 'mismatch' };
  if (!rateLimit(`reset-ip:${clientIp(await headers())}`, 20, 3_600_000))
    return { error: 'tooMany' };
  const role = await resetPassword(token, password);
  if (!role) return { error: 'linkExpired' };
  redirect(`/${locale}${homePathForRole(role)}`);
}
