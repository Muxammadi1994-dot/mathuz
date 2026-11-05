import { beforeEach, describe, expect, it, vi } from 'vitest';

const sent: { chatId: string; text: string }[] = [];
const links = new Map<string, { userId: string; code: string | null; chatId: string | null }>();

vi.mock('../src/lib/telegram/api', () => ({
  sendMessage: vi.fn(async (chatId: string, text: string) => void sent.push({ chatId, text })),
  getUpdates: vi.fn(),
  TelegramError: class extends Error {},
  botConfigured: () => true,
}));
vi.mock('../src/lib/db', () => ({
  db: {
    telegramLink: {
      findUnique: vi.fn(
        async ({ where }: { where: { code?: string; chatId?: string } }) =>
          [...links.values()].find((l) =>
            where.code ? l.code === where.code : l.chatId === where.chatId,
          ) ?? null,
      ),
      updateMany: vi.fn(
        async ({ where, data }: { where: { chatId: string }; data: { chatId: null } }) => {
          for (const l of links.values()) if (l.chatId === where.chatId) Object.assign(l, data);
        },
      ),
      update: vi.fn(async ({ where, data }: { where: { userId: string }; data: object }) =>
        Object.assign(links.get(where.userId)!, data),
      ),
      deleteMany: vi.fn(async ({ where }: { where: { chatId: string } }) => {
        for (const [k, l] of links) if (l.chatId === where.chatId) links.delete(k);
      }),
    },
    profile: { findUnique: vi.fn(async () => ({ locale: 'uz', displayName: 'Aziza' })) },
  },
}));

const msg = (text: string, chat = 42) => ({ update_id: 1, message: { chat: { id: chat }, text } });

describe('telegram bot', () => {
  beforeEach(() => {
    sent.length = 0;
    links.clear();
    links.set('u1', { userId: 'u1', code: 'abc', chatId: null });
  });

  it('/start <code> links the chat and greets in the user language; the code is used up', async () => {
    const { handleUpdate } = await import('../src/lib/telegram/bot');
    await handleUpdate(msg('/start abc'));
    expect(links.get('u1')).toMatchObject({ chatId: '42', code: null });
    expect(sent[0]!.text).toContain('Aziza');
    await handleUpdate(msg('/start abc', 7));
    expect(sent[1]!.text).toMatch(/eskirgan|expired/);
  });

  it('/stop unlinks; other messages get help', async () => {
    const { handleUpdate } = await import('../src/lib/telegram/bot');
    await handleUpdate(msg('/start abc'));
    await handleUpdate(msg('/stop'));
    expect(links.size).toBe(0);
    await handleUpdate(msg('salom'));
    expect(sent.at(-1)!.text).toMatch(/Profil/);
  });
});

describe('school clock', () => {
  it('uses Tashkent time', async () => {
    const { schoolClock } = await import('../src/lib/telegram/notify');
    // 2026-11-08 is a Sunday; 13:30 UTC = 18:30 in Tashkent
    expect(schoolClock(new Date('2026-11-08T13:30:00Z'))).toEqual({
      hour: 18,
      weekday: 0,
      date: '2026-11-08',
    });
  });
});
