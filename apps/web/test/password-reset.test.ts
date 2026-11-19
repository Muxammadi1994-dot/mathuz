import { beforeEach, describe, expect, it, vi } from 'vitest';

type Row = {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  usedAt: Date | null;
  createdById: string | null;
};
const rows: Row[] = [];
const sent: { chatId: string; text: string }[] = [];
const passwords: { userId: string; password: string; signInAs?: boolean }[] = [];
const users = [
  { id: 'u1', email: 'a@x.uz', username: null, passwordHash: 'h', profile: { locale: 'ru' } },
  { id: 'u2', email: null, username: 'kid', passwordHash: 'h', profile: { locale: 'uz' } },
];
const chats: Record<string, string> = { u1: '777' };

vi.mock('../src/lib/telegram/api', () => ({
  sendMessage: vi.fn(async (chatId: string, text: string) => void sent.push({ chatId, text })),
}));
vi.mock('../src/lib/auth/session', () => ({
  setPassword: vi.fn(async (userId: string, password: string, o?: { signInAs?: boolean }) => {
    passwords.push({ userId, password, signInAs: o?.signInAs });
    return 'student';
  }),
}));
vi.mock('../src/lib/db', () => ({
  db: {
    $transaction: vi.fn(async (ops: Promise<unknown>[]) => Promise.all(ops)),
    passwordReset: {
      updateMany: vi.fn(async ({ where, data }: { where: Partial<Row>; data: Partial<Row> }) => {
        let count = 0;
        for (const r of rows)
          if (
            (where.id === undefined || r.id === where.id) &&
            (where.userId === undefined || r.userId === where.userId) &&
            r.usedAt === null
          ) {
            Object.assign(r, data);
            count++;
          }
        return { count };
      }),
      create: vi.fn(async ({ data }: { data: Omit<Row, 'id' | 'usedAt'> }) => {
        const r = { id: `r${rows.length}`, usedAt: null, ...data };
        rows.push(r);
        return r;
      }),
      findUnique: vi.fn(
        async ({ where }: { where: { tokenHash: string } }) =>
          rows.find((r) => r.tokenHash === where.tokenHash) ?? null,
      ),
    },
    user: {
      findFirst: vi.fn(
        async ({ where }: { where: { email?: string; username?: string } }) =>
          users.find((u) =>
            where.email ? u.email === where.email : u.username === where.username,
          ) ?? null,
      ),
    },
    telegramLink: {
      findUnique: vi.fn(async ({ where }: { where: { userId: string } }) =>
        chats[where.userId] ? { userId: where.userId, chatId: chats[where.userId] } : null,
      ),
    },
  },
}));

import {
  createResetToken,
  hashToken,
  requestResetByTelegram,
  resetPassword,
  validReset,
} from '../src/lib/services/password-reset';

beforeEach(() => {
  rows.length = 0;
  sent.length = 0;
  passwords.length = 0;
});

const now = new Date('2026-11-20T10:00:00Z');

describe('password reset links', () => {
  it('stores only a hash of the token; a new link cancels the old one', async () => {
    const a = await createResetToken('u1', { ttlMin: 30, now });
    expect(rows[0]!.tokenHash).toBe(hashToken(a));
    expect(rows[0]!.tokenHash).not.toContain(a);
    const b = await createResetToken('u1', { ttlMin: 30, now });
    expect(await validReset(a, now)).toBeNull();
    expect(await validReset(b, now)).not.toBeNull();
  });

  it('expires and works only once', async () => {
    const t = await createResetToken('u1', { ttlMin: 30, now });
    expect(await validReset(t, new Date(now.getTime() + 31 * 60_000))).toBeNull();
    expect(await resetPassword(t, 'new-password-1', now)).toBe('student');
    expect(passwords).toEqual([{ userId: 'u1', password: 'new-password-1', signInAs: true }]);
    expect(await resetPassword(t, 'another-pass', now)).toBeNull();
    expect(passwords).toHaveLength(1);
  });

  it('rejects malformed and unknown tokens', async () => {
    expect(await validReset('../../etc', now)).toBeNull();
    expect(await validReset('x'.repeat(32), now)).toBeNull();
  });
});

describe('forgot password through Telegram', () => {
  it('sends a link in the account language to the linked chat', async () => {
    expect(await requestResetByTelegram(' A@X.uz ', now)).toBe(true);
    expect(sent).toHaveLength(1);
    expect(sent[0]!.chatId).toBe('777');
    expect(sent[0]!.text).toContain('/ru/reset/');
    const token = sent[0]!.text.match(/\/reset\/([A-Za-z0-9_-]+)/)![1]!;
    expect(await validReset(token, now)).not.toBeNull();
  });

  it('sends nothing for an account without Telegram or an unknown login', async () => {
    expect(await requestResetByTelegram('kid', now)).toBe(false);
    expect(await requestResetByTelegram('nobody@x.uz', now)).toBe(false);
    expect(sent).toHaveLength(0);
    expect(rows).toHaveLength(0);
  });
});
