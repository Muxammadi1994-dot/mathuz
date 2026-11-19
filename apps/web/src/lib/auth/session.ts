import 'server-only';
import { cookies } from 'next/headers';
import { cache } from 'react';
import { db } from '../db';
import { env } from '../env';
import { authSecret } from './secret';
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession, verifySession } from './token';
import { supabaseServer } from './supabase';
import { hashPassword, verifyPassword } from './password';
import type { AppRole } from './roles';

export interface CurrentUser {
  id: string;
  email: string | null;
  role: AppRole;
  displayName: string;
  locale: string;
  onboarded: boolean;
  trackSlug: string | null;
  grade: number | null;
  goal: string | null;
  xp: number;
  streak: number;
  /** false for a self-registered teacher/centre until an admin approves it */
  approved: boolean;
}

async function setLocalSession(uid: string, role: string) {
  const u = await db.user.findUnique({ where: { id: uid }, select: { sessionVersion: true } });
  const token = await signSession({ uid, role, v: u?.sessionVersion ?? 0 }, authSecret());
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    // HTTPS-only cookie whenever the site is served over HTTPS (a plain-IP demo over HTTP still works)
    secure: env().NEXT_PUBLIC_APP_URL.startsWith('https://'),
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
}

/** The signed-in user id and, for local sessions, the cookie's session version. */
async function resolveUserId(): Promise<{ id: string; v?: number } | null> {
  if (env().AUTH_PROVIDER === 'supabase') {
    // Child accounts (username login) always use the local session, even in supabase mode.
    const local = await verifySession((await cookies()).get(SESSION_COOKIE)?.value, authSecret());
    if (local) return { id: local.uid, v: local.v };
    const sb = await supabaseServer();
    const { data } = await sb.auth.getUser();
    if (!data.user) return null;
    const u = await db.user.findUnique({ where: { authId: data.user.id }, select: { id: true } });
    return u ? { id: u.id } : null;
  }
  const s = await verifySession((await cookies()).get(SESSION_COOKIE)?.value, authSecret());
  return s ? { id: s.uid, v: s.v } : null;
}

export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const who = await resolveUserId();
  if (!who) return null;
  const u = await db.user.findUnique({ where: { id: who.id }, include: { profile: true } });
  if (!u || !u.profile) return null;
  // a cookie issued before a password change / "log out everywhere" is no longer valid
  if (who.v !== undefined && who.v !== u.sessionVersion) return null;
  return {
    id: u.id,
    email: u.email,
    role: u.profile.role as AppRole,
    displayName: u.profile.displayName,
    locale: u.profile.locale,
    onboarded: u.profile.onboarded,
    trackSlug: u.profile.trackSlug,
    grade: u.profile.grade,
    goal: u.profile.goal,
    xp: u.profile.xp,
    streak: u.profile.streak,
    approved: u.profile.approved,
  };
});

export interface RegisterInput {
  email?: string;
  username?: string;
  password: string;
  displayName: string;
  role: AppRole;
  locale: string;
  birthYear?: number;
  grade?: number;
}

export class AuthError extends Error {
  constructor(public code: 'exists' | 'invalid' | 'provider') {
    super(code);
  }
}

/** Creates the user row + profile. In supabase mode the auth identity is created in Supabase first. */
export async function createAccount(input: RegisterInput, opts: { startSession: boolean }) {
  const email = input.email?.trim().toLowerCase() || null;
  const username = input.username?.trim().toLowerCase() || null;
  if (email && (await db.user.findUnique({ where: { email } }))) throw new AuthError('exists');
  if (username && (await db.user.findUnique({ where: { username } })))
    throw new AuthError('exists');

  let authId: string | null = null;
  const useSupabase = env().AUTH_PROVIDER === 'supabase' && email && opts.startSession;
  if (useSupabase) {
    const sb = await supabaseServer();
    const { data, error } = await sb.auth.signUp({ email: email!, password: input.password });
    if (error || !data.user) throw new AuthError('provider');
    authId = data.user.id;
  }

  const user = await db.user.create({
    data: {
      email,
      username,
      authId,
      passwordHash: useSupabase ? null : await hashPassword(input.password),
      profile: {
        create: {
          displayName: input.displayName,
          role: input.role,
          locale: input.locale,
          birthYear: input.birthYear,
          grade: input.grade,
          // teachers and centres work with children: an admin approves them first
          approved: input.role !== 'teacher' && input.role !== 'center_admin',
        },
      },
      subscription: { create: { tier: 'free' } },
    },
  });
  if (opts.startSession && !useSupabase) await setLocalSession(user.id, input.role);
  return user;
}

/** Logs in by email (or child username) + password. */
export async function signIn(login: string, password: string): Promise<string> {
  const key = login.trim().toLowerCase();
  const isEmail = key.includes('@');
  if (env().AUTH_PROVIDER === 'supabase' && isEmail) {
    const sb = await supabaseServer();
    const { data, error } = await sb.auth.signInWithPassword({ email: key, password });
    if (error || !data.user) throw new AuthError('invalid');
    const u = await db.user.findUnique({
      where: { authId: data.user.id },
      include: { profile: true },
    });
    if (!u?.profile) throw new AuthError('invalid');
    return u.profile.role;
  }
  const u = await db.user.findUnique({
    where: isEmail ? { email: key } : { username: key },
    include: { profile: true },
  });
  if (!u?.profile || !(await verifyPassword(password, u.passwordHash)))
    throw new AuthError('invalid');
  await setLocalSession(u.id, u.profile.role);
  return u.profile.role;
}

export async function signOut() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  if (env().AUTH_PROVIDER === 'supabase') {
    try {
      await (await supabaseServer()).auth.signOut();
    } catch {
      // ignore
    }
  }
}

/** Changes the password of a local account and signs out every other session (SPEC: account security). */
export async function changePassword(userId: string, current: string, next: string) {
  const u = await db.user.findUniqueOrThrow({ where: { id: userId }, include: { profile: true } });
  if (!u.passwordHash || !(await verifyPassword(current, u.passwordHash)))
    throw new AuthError('invalid');
  const updated = await db.user.update({
    where: { id: userId },
    data: { passwordHash: await hashPassword(next), sessionVersion: { increment: 1 } },
  });
  await setLocalSession(updated.id, u.profile?.role ?? 'student');
}

/**
 * Sets a new password without the old one (reset link, a parent for their child's account) and signs out every
 * session of that account; `signInAs` then starts a fresh session in this browser.
 */
export async function setPassword(userId: string, next: string, opts: { signInAs?: boolean } = {}) {
  const updated = await db.user.update({
    where: { id: userId },
    data: { passwordHash: await hashPassword(next), sessionVersion: { increment: 1 } },
    include: { profile: true },
  });
  if (opts.signInAs) await setLocalSession(updated.id, updated.profile?.role ?? 'student');
  return updated.profile?.role ?? 'student';
}
