import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from '@/lib/auth/password';
import { signSession, verifySession } from '@/lib/auth/token';
import { canSelfRegister, homePathForRole } from '@/lib/auth/roles';

describe('password hashing', () => {
  it('verifies the right password and rejects others', async () => {
    const h = await hashPassword('secret-123');
    expect(await verifyPassword('secret-123', h)).toBe(true);
    expect(await verifyPassword('secret-124', h)).toBe(false);
    expect(await verifyPassword('x', null)).toBe(false);
  });
});

describe('session token', () => {
  const secret = 'a'.repeat(40);
  it('round-trips', async () => {
    const tok = await signSession({ uid: 'u1', role: 'teacher' }, secret);
    expect(await verifySession(tok, secret)).toEqual({ uid: 'u1', role: 'teacher', v: 0 });
  });
  it('rejects tampered tokens and wrong secret', async () => {
    const tok = await signSession({ uid: 'u1', role: 'student' }, secret);
    expect(await verifySession(tok + 'x', secret)).toBeNull();
    expect(await verifySession(tok, 'b'.repeat(40))).toBeNull();
    expect(await verifySession(undefined, secret)).toBeNull();
  });
});

describe('roles & child safety', () => {
  const now = new Date('2026-06-01T00:00:00Z');
  it('blocks self-registration of students under 13', () => {
    expect(canSelfRegister('student', 2015, now)).toBe(false);
    expect(canSelfRegister('student', 2012, now)).toBe(true);
    expect(canSelfRegister('student', undefined, now)).toBe(false);
  });
  it('never allows self-registering as admin', () => {
    expect(canSelfRegister('admin', 1980, now)).toBe(false);
    expect(canSelfRegister('teacher', undefined, now)).toBe(true);
  });
  it('maps roles to home paths', () => {
    expect(homePathForRole('student')).toBe('/dashboard');
    expect(homePathForRole('center_admin')).toBe('/teacher');
    expect(homePathForRole('admin')).toBe('/admin');
  });
});
