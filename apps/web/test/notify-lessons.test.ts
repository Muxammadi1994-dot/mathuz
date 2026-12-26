import { beforeEach, describe, expect, it, vi } from 'vitest';

const sent: { chatId: string; text: string }[] = [];
const keys = new Set<string>();
let slots: unknown[] = [];
let requests: unknown[] = [];
let payments: unknown[] = [];
let newStaff: unknown[] = [];

vi.mock('../src/lib/telegram/api', () => ({
  sendMessage: vi.fn(async (chatId: string, text: string) => void sent.push({ chatId, text })),
  TelegramError: class extends Error {},
}));
const reportDays: number[] = [];
vi.mock('../src/lib/services/family', () => ({
  weeklyReport: vi.fn(async (_id: string, _now: Date, days = 7) => {
    reportDays.push(days);
    return { name: 'Aziz', questions: 40, accuracy: 0.8, activeDays: 12 };
  }),
}));
let ending: unknown[] = [];
vi.mock('../src/lib/services/renewals', () => ({
  DAY_MS: 86_400_000,
  endingPlans: vi.fn(async () => ending),
}));
let faults: { id: string; message: string; path: string; count: number }[] = [];
vi.mock('../src/lib/errors', () => ({
  unannouncedErrors: vi.fn(async () => faults),
  markAnnounced: vi.fn(async (ids: string[]) => {
    faults = faults.filter((f) => !ids.includes(f.id));
  }),
}));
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
        { userId: 'p1', chatId: 'P' },
        { userId: 'a1', chatId: 'A' },
      ]),
      deleteMany: vi.fn(),
    },
    profile: {
      findMany: vi.fn(async ({ where }: { where: { role?: { in: string[] } } }) => {
        const role = where.role;
        if (!role) return 'userId' in where ? [{ userId: 's1', displayName: 'Jasur' }] : newStaff;
        return [
          { userId: 't1', role: 'teacher', locale: 'uz', displayName: 'T', onboarded: true },
          { userId: 's1', role: 'student', locale: 'en', displayName: 'S', onboarded: true },
          { userId: 'p1', role: 'parent', locale: 'ru', displayName: 'P', onboarded: true },
          { userId: 'a1', role: 'admin', locale: 'uz', displayName: 'A', onboarded: true },
        ].filter((p) => role.in.includes(p.role));
      }),
    },
    userProduct: { findMany: vi.fn(async () => requests) },
    payment: { findMany: vi.fn(async () => payments) },
    appSetting: { findUnique: vi.fn(async () => null) },
    assignment: { findMany: vi.fn(async () => []) },
    parentChild: { findMany: vi.fn(async () => [{ parentId: 'p1', childId: 's1' }]) },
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
  requests = [];
  payments = [];
  ending = [];
  faults = [];
  newStaff = [];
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

describe('monthly report to parents', () => {
  it('the 1st of the month at 18:00 Tashkent, once, with the last 30 days', async () => {
    slots = [];
    reportDays.length = 0;
    const r = await runNotifications(new Date('2026-12-01T13:30:00Z')); // 18:30 on 1 Dec
    expect(r.monthly).toBe(1);
    expect(reportDays).toContain(30);
    expect(sent.find((m) => m.chatId === 'P')!.text).toContain('за 30 дней');
    expect((await runNotifications(new Date('2026-12-01T13:40:00Z'))).monthly).toBe(0);
    expect((await runNotifications(new Date('2026-12-02T13:30:00Z'))).monthly).toBe(0);
  });
});

describe('administrator', () => {
  it('hears about a plan request and a new teacher once', async () => {
    slots = [];
    requests = [
      {
        id: 'r1',
        pricePaid: 99000,
        product: { title: { uz: "AI o'qituvchi" }, price: 99000 },
        user: { profile: { displayName: 'Jasur' } },
      },
    ];
    newStaff = [{ userId: 't9', displayName: 'Olim' }];
    const now = new Date('2026-11-20T09:00:00Z');
    expect((await runNotifications(now)).admin).toBe(2);
    const texts = sent.filter((m) => m.chatId === 'A').map((m) => m.text);
    expect(texts[0]).toContain('Jasur');
    expect(texts[0]).toContain("AI o'qituvchi");
    expect(texts[1]).toContain('Olim');
    expect(sent.every((m) => m.chatId === 'A')).toBe(true);
    expect((await runNotifications(now)).admin).toBe(0);
  });

  it('hears about an online payment once', async () => {
    slots = [];
    payments = [
      {
        id: 'p1',
        provider: 'payme',
        amount: 49000,
        product: { title: { uz: 'Mustaqil' } },
        user: { profile: { displayName: 'Jasur' } },
      },
    ];
    const now = new Date('2026-11-20T09:00:00Z');
    expect((await runNotifications(now)).admin).toBe(1);
    expect(sent.at(-1)!.text).toMatch(/Payme.*Jasur.*Mustaqil/);
    expect((await runNotifications(now)).admin).toBe(0);
  });
});

describe('errors of the site', () => {
  it('the administrator hears about new ones, at most once an hour', async () => {
    slots = [];
    const fault = (id: string) => ({ id, message: `Boom ${id}`, path: '/uz/map', count: 3 });
    faults = [fault('e1'), fault('e2')];
    expect((await runNotifications(new Date('2026-11-20T09:00:00Z'))).errors).toBe(1);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ chatId: 'A' });
    expect(sent[0]!.text).toMatch(/xatolar: 2\n• Boom e1 \(\/uz\/map\) ×3\n• Boom e2/);
    faults = [fault('e3')];
    expect((await runNotifications(new Date('2026-11-20T09:30:00Z'))).errors).toBe(0);
    expect((await runNotifications(new Date('2026-11-20T10:00:00Z'))).errors).toBe(1);
    expect(sent.at(-1)!.text).toContain('Boom e3');
  });
});

describe('a paid plan about to end', () => {
  const plan = (iso: string, ended = false) => ({
    id: 'up1',
    userId: 's1',
    validUntil: new Date(iso),
    ended,
    product: { title: { uz: 'Mustaqil', ru: 'Самостоятельно', en: 'Self-study' } },
  });
  it('the student and the parent hear once at each stage, in the daytime', async () => {
    slots = [];
    ending = [plan('2026-11-23T09:00:00Z')];
    expect((await runNotifications(new Date('2026-11-20T18:30:00Z'))).planEnding).toBe(0); // 23:30
    const day3 = new Date('2026-11-20T10:00:00Z');
    expect((await runNotifications(day3)).planEnding).toBe(2);
    expect(sent.find((m) => m.chatId === 'S')!.text).toMatch(/^the “Self-study” plan ends on/i);
    expect(sent.find((m) => m.chatId === 'P')!.text).toMatch(/^Jasur: подписка «Самостоятельно»/);
    expect((await runNotifications(new Date('2026-11-21T10:00:00Z'))).planEnding).toBe(0);
    expect((await runNotifications(new Date('2026-11-22T10:00:00Z'))).planEnding).toBe(2);
    ending = [plan('2026-11-23T09:00:00Z', true)];
    expect((await runNotifications(new Date('2026-11-23T10:00:00Z'))).planEnding).toBe(2);
    expect(sent.at(-1)!.text).toContain('закончилась');
    // extended: the new end date starts afresh
    ending = [plan('2026-12-23T09:00:00Z')];
    expect((await runNotifications(new Date('2026-12-21T10:00:00Z'))).planEnding).toBe(2);
  });
  it('an end long past is not news', async () => {
    slots = [];
    ending = [plan('2026-11-15T09:00:00Z', true)];
    expect((await runNotifications(new Date('2026-11-20T10:00:00Z'))).planEnding).toBe(0);
  });
});
