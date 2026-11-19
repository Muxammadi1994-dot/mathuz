import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { PrismaClient } from '@prisma/client';
import { login, registerStudent } from './helpers';

/** The test database (CI sets DATABASE_URL; locally it is read from apps/web/.env). */
function dbUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  const env = readFileSync(path.join(__dirname, '..', '.env'), 'utf8');
  return /^DATABASE_URL=["']?([^"'\n]+)/m.exec(env)?.[1];
}

/** Tashkent month of a moment, as the admin pages use it. */
const periodOf = (d: Date) => new Date(d.getTime() + 5 * 3_600_000).toISOString().slice(0, 7);

test('teachers as staff: a held lesson is counted, the admin sets the rate and pays, the lesson locks, activity is logged', async ({
  browser,
}) => {
  test.setTimeout(120_000);
  const db = new PrismaClient({ datasources: { db: { url: dbUrl() } } });
  const teacher = await (await browser.newContext()).newPage();
  const student = await (await browser.newContext()).newPage();
  const admin = await (await browser.newContext()).newPage();
  const topic = `Payroll ${Date.now()}`;
  try {
    await login(teacher, 'teacher@onlinemath.uz', 'en');
    await teacher.goto('/en/teacher/schedule');
    for (let attempt = 0; attempt < 8; attempt++) {
      const d = new Date(Date.now() + (2 + Math.floor(Math.random() * 25)) * 86_400_000);
      const hh = String(8 + Math.floor(Math.random() * 12)).padStart(2, '0');
      const mm = String(Math.floor(Math.random() * 12) * 5).padStart(2, '0');
      const local = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T${hh}:${mm}`;
      await teacher.getByTestId('slot-start').fill(local);
      await teacher.getByTestId('slot-mode').selectOption('individual');
      await teacher.getByTestId('slot-topic').fill(topic);
      await teacher.getByTestId('slot-create').click();
      await teacher.waitForLoadState('networkidle');
      if (await teacher.getByTestId('teacher-slots').getByText(topic).count()) break;
    }
    await registerStudent(student);
    await student.goto('/en/plans');
    await student.getByTestId('subscribe-individual').click();
    await student.getByTestId('my-subscriptions').waitFor();
    await student.goto('/en/schedule');
    await student
      .getByTestId('open-slots')
      .locator('li', { hasText: topic })
      .getByTestId('slot-book')
      .click();
    await expect(student.getByTestId('my-bookings')).toContainText(topic);

    // the teacher holds the lesson: live room on the platform, attendance marked
    await teacher.reload();
    const tslot = () => teacher.getByTestId('teacher-slots').locator('li', { hasText: topic });
    await tslot().getByRole('checkbox').check();
    await tslot().getByTestId('slot-attendance').click();
    await expect(tslot().getByRole('checkbox')).toBeChecked();
    await tslot().getByTestId('slot-start-live').click();
    await teacher.waitForURL(/\/live\//);

    // the lesson took place two hours ago (the schedule only accepts future times)
    const slot = await db.teacherSlot.findFirstOrThrow({ where: { topic } });
    const startsAt = new Date(Date.now() - 3 * 3_600_000);
    const endsAt = new Date(startsAt.getTime() + 60 * 60_000);
    await db.teacherSlot.update({ where: { id: slot.id }, data: { startsAt, endsAt } });
    await db.liveRoom.updateMany({
      where: { slotId: slot.id },
      data: { startedAt: startsAt, endedAt: new Date(endsAt.getTime() - 5 * 60_000) },
    });
    const period = periodOf(startsAt);

    await login(admin, 'admin@onlinemath.uz', 'en');
    await admin.goto(`/en/admin/teachers?period=${period}`);
    await admin
      .getByTestId('teacher-row')
      .filter({ hasText: 'teacher@onlinemath.uz' })
      .getByRole('link')
      .click();
    await admin.waitForURL(/\/admin\/teachers\/[^/?]+/);
    const detail = admin.url().split('?')[0]!;
    await admin.goto(`${detail}?period=${period}`);
    const form = admin.getByTestId('rate-form');
    await form.locator('input[name=individual]').fill('100000');
    await form.locator('input[name=perStudent]').fill('10000');
    await admin.getByTestId('rate-save').click();
    const row = () => admin.getByTestId('lesson-row').filter({ hasText: topic });
    await expect(row()).toHaveAttribute('data-state', 'held');
    await expect(row()).toContainText('110,000');
    await expect(row()).not.toContainText('No live lesson');

    await admin.getByTestId('pay').click();
    await expect(row()).toContainText('paid');
    // the payout covers every held, unpaid lesson of the month (the CI database may hold others)
    await expect(admin.getByTestId('payouts')).toContainText(`${period}:`);
    await expect(admin.getByTestId('due')).toContainText('0');
    await expect(admin.getByTestId('activity')).toContainText('Marked attendance');
    await expect(admin.getByTestId('activity')).toContainText('Payment recorded');

    // paid = settled: the teacher can no longer change attendance; their earnings page shows it
    await teacher.goto('/en/teacher/schedule');
    await expect(tslot().getByTestId('slot-paid')).toBeVisible();
    await expect(tslot().getByTestId('slot-attendance')).toHaveCount(0);
    await teacher.goto(`/en/teacher/earnings?period=${period}`);
    await expect(teacher.getByTestId('lesson-row').filter({ hasText: topic })).toContainText(
      'paid',
    );

    // CSV for the accountant
    const csv = await admin.request.get(`/api/admin/payroll?period=${period}&locale=en`);
    expect(csv.headers()['content-type']).toContain('text/csv');
    expect(await csv.text()).toContain(topic);

    // the admin can switch a teacher off: the teacher pages close
    await admin.getByTestId('toggle-active').click();
    await expect(admin.getByTestId('teacher-status')).toHaveText('Inactive');
    await teacher.goto('/en/teacher');
    await expect(teacher).toHaveURL(/pending/);
    await admin.getByTestId('toggle-active').click();
    await expect(admin.getByTestId('teacher-status')).toHaveText('Active');
  } finally {
    // the demo teacher must stay active for the other tests
    await db.profile.updateMany({
      where: { user: { email: 'teacher@onlinemath.uz' } },
      data: { approved: true },
    });
    await db.$disconnect();
  }
});
