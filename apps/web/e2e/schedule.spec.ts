import { expect, test } from '@playwright/test';
import { login, registerStudent } from './helpers';

test('subscriptions and live lessons: teacher opens a slot, student needs a plan, books it, attendance and live room', async ({
  browser,
}) => {
  test.setTimeout(90_000);
  const teacher = await (await browser.newContext()).newPage();
  const student = await (await browser.newContext()).newPage();
  const topic = `Individual ${Date.now()}`;

  await login(teacher, 'teacher@onlinemath.uz', 'en');
  await teacher.goto('/en/teacher/schedule');
  // a free time (the teacher cannot have two lessons at once): try random times until one is accepted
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
  await expect(teacher.getByTestId('teacher-slots')).toContainText(topic);

  await registerStudent(student);
  await student.goto('/en/schedule');
  const row = student.getByTestId('open-slots').locator('li', { hasText: topic });
  await row.getByTestId('slot-book').click();
  await expect(student.getByTestId('schedule-error')).toContainText('needs a subscription');

  await student.goto('/en/plans');
  await student.getByTestId('subscribe-individual').click();
  await expect(student.getByTestId('my-subscriptions')).toContainText('Lessons left: 8');

  await student.goto('/en/schedule');
  await student
    .getByTestId('open-slots')
    .locator('li', { hasText: topic })
    .getByTestId('slot-book')
    .click();
  await expect(student.getByTestId('my-bookings')).toContainText(topic);
  await expect(student.getByTestId('lessons-left')).toContainText('Lessons left: 7');
  // the slot is full now (individual = 1 seat) and no longer offered
  await expect(student.getByTestId('open-slots').locator('li', { hasText: topic })).toHaveCount(0);

  // teacher starts the live room; the booked student can join it
  await teacher.reload();
  const tslot = teacher.getByTestId('teacher-slots').locator('li', { hasText: topic });
  await expect(tslot).toContainText('Test Student');
  await tslot.getByRole('checkbox').check();
  await tslot.getByTestId('slot-attendance').click();
  await expect(
    teacher.getByTestId('teacher-slots').locator('li', { hasText: topic }).getByRole('checkbox'),
  ).toBeChecked();
  await teacher
    .getByTestId('teacher-slots')
    .locator('li', { hasText: topic })
    .getByTestId('slot-start-live')
    .click();
  await teacher.waitForURL(/\/live\//);
  const roomUrl = new URL(teacher.url()).pathname;

  await student.goto('/en/schedule');
  await expect(student.getByTestId('my-bookings')).toContainText('attended');
  await student
    .getByTestId('my-bookings')
    .locator('li', { hasText: topic })
    .getByRole('link')
    .click();
  await student.waitForURL((u) => u.pathname === roomUrl);
  await expect(student.getByTestId('live-title')).toContainText(topic);
});

test('admin edits a product price; students see it', async ({ page }) => {
  await login(page, 'admin@onlinemath.uz', 'en');
  await page.goto('/en/admin/products');
  await page.getByTestId('product-edit-small-group').click();
  const form = page.getByTestId('product-form-small-group');
  await form.getByTestId('product-price').fill('459000');
  // leaving the page before the save request is answered would cancel it
  const saved = () => page.waitForResponse((r) => r.request().method() === 'POST' && r.ok());
  await Promise.all([saved(), form.getByTestId('product-save').click()]);
  await page.goto('/en/plans');
  await expect(page.getByTestId('product-small-group')).toContainText('459,000');
  // restore
  await page.goto('/en/admin/products');
  await page.getByTestId('product-edit-small-group').click();
  await page.getByTestId('product-form-small-group').getByTestId('product-price').fill('449000');
  await Promise.all([
    saved(),
    page.getByTestId('product-form-small-group').getByTestId('product-save').click(),
  ]);
});
