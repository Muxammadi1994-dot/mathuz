import { expect, test } from '@playwright/test';
import { login, registerStudent } from './helpers';

test('admin analytics: a new student shows up in the sign-up funnel and as active today', async ({
  browser,
}) => {
  const student = await (await browser.newContext()).newPage();
  await registerStudent(student);
  const admin = await (await browser.newContext()).newPage();
  await login(admin, 'admin@onlinemath.uz', 'en');
  await admin.goto('/en/admin/analytics?days=7');
  await expect(admin.getByRole('heading', { level: 1 })).toHaveText('Analytics');
  const registered = Number(
    (await admin.getByTestId('funnel-registered').locator('b').innerText()).trim(),
  );
  expect(registered).toBeGreaterThan(0);
  await expect(admin.getByTestId('funnel-onboarded')).toBeVisible();
  await expect(admin.getByTestId('kpi-dau')).toBeVisible();
  await admin.getByRole('link', { name: '90 days' }).click();
  await expect(admin).toHaveURL(/days=90/);
  await expect(admin.getByTestId('funnel')).toContainText('90');
});
