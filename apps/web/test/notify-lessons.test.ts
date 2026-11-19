import { beforeEach, describe, expect, it, vi } from 'vitest';

const sent: { chatId: string; text: string }[] = [];
const keys = new Set<string>();
let slots: unknown[] = [];

vi.mock('../src/lib/telegram/api', () => ({
  sendMessage: vi.fn(async (chatId: string, text: string) => void sent.push({ chatId, text })),
  TelegramError: class extends Error {},
}));
vi.mock('../src/lib/services/family', () => ({ weeklyReport: vi.fn() }));
vi.mock('../src/lib/env', () => ({
  env: () => ({ NEXT_PUBLIC_APP_URL: 'https://onlinemath.uz' }),
}));
vi.mock('../src/lib/db', () => ({
  db: {
    notificationLog: {
      create: vi.fn(async ({ data }: { data: { key: string } }) => {
        if (keys.has(data.key)) throw new Error('unique');
        keys.add(data.key);
      }),
      delete: vi.fn(),
    },
    telegramLink: {
      findMany: vi.fn(async () => [
        { userId: 't1', chatId: 'T' },
        { userId: 's1', chatId: 'S' },
      ]),
      deleteMany: vi.fn(),
    },
    profile: {
      findMany: vi.fn(async ({ where }: { where: { role: { in: string[] } } }) =>
        [
          { userId: 't1', role: 'teacher', locale: 'uz', displayName: 'T', onboarded: true },
          { userId: 's1', role: 'student', locale: 'en', displayName: 'S', onboarded: true },
        ].filter((p) => where.role.in.includes(p.role)),
      ),
    },
    assignment: { findMany: vi.fn(async () => []) },
    parentChild: { findMany: vi.fn(async () => []) },
    teacherSlot: {
      findMany: vi.fn(async ({ where }: { where: { startsAt?: unknown; endsAt?: unknown } }) =>
        (slots as { kind: string }[]).filter((s) =>
          where.startsAt ? s.kind === 'soon' : s.kind === 'past',
        ),
      ),
    },
  },
}));

import { runNotifications } from '../src/lib/telegram/notify';

beforeEach(() => {
  sent.length = 0;
  keys.clear();
});

describe('lesson reminders', () => {
  it('an hour before: the teacher and the booked student, once each', async () => {
    const now = new Date('2026-11-20T09:00:00Z'); // 14:00 Tashkent
    slots = [
      {
        kind: 'soon',
        id: 'x',
        teacherId: 't1',
        topic: 'Vieta',
        startsAt: new Date('2026-11-20T09:40:00Z'),
        bookings: [{ studentId: 's1' }],
        group: null,
      },
    ];
    const r = await runNotifications(now);
    expect(r.lessonsSoon).toBe(2);
    expect(sent.find((m) => m.chatId === 'T')!.text).toContain('Vieta');
    expect(sent.find((m) => m.chatId === 'S')!.text).toContain('Reminder');
    expect((await runNotifications(now)).lessonsSoon).toBe(0);
  });

  it('attendance not marked: the teacher is reminded in the daytime only', async () => {
    slots = [
      {
        kind: 'past',
        id: 'y',
        teacherId: 't1',
        topic: null,
        startsAt: new Date('2026-11-20T03:00:00Z'),
        group: { name: '7-A' },
      },
    ];
    expect((await runNotifications(new Date('2026-11-20T18:30:00Z'))).unmarked).toBe(0); // 23:30
    const r = await runNotifications(new Date('2026-11-20T06:00:00Z')); // 11:00
    expect(r.unmarked).toBe(1);
    expect(sent.find((m) => m.chatId === 'T')!.text).toContain('7-A');
  });
});
