import { expect, test } from '@playwright/test';
import { login } from './helpers';

test('landing page renders in three languages', async ({ page }) => {
  for (const l of ['uz', 'ru', 'en']) {
    await page.goto(`/${l}`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('AI');
  }
});

test('demo student can log in and reach dashboard', async ({ page }) => {
  await login(page, 'student@onlinemath.uz');
  await expect(page).toHaveURL(/\/uz\/dashboard/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Aziza');
});

test('wrong password shows an error', async ({ page }) => {
  await page.goto('/en/login');
  await page.locator('#login').fill('student@onlinemath.uz');
  await page.locator('#password').fill('nope-nope');
  await page.locator('main form button[type=submit]').click();
  await expect(page.locator('form [role=alert]')).toBeVisible();
});

test('student under 13 cannot self-register', async ({ page }) => {
  await page.goto('/en/register');
  await page.locator('#displayName').fill('Kid');
  await page.locator('#birthYear').fill(String(new Date().getFullYear() - 9));
  await page.locator('#email').fill(`kid${Date.now()}@example.com`);
  await page.locator('#password').fill('password123');
  await page.locator('main form button[type=submit]').click();
  await expect(page.locator('form [role=alert]')).toContainText('under 13');
});

test('teacher is redirected to teacher area and blocked from admin', async ({ page }) => {
  await login(page, 'teacher@onlinemath.uz');
  await expect(page).toHaveURL(/\/uz\/teacher/);
  await page.goto('/uz/admin');
  await expect(page).toHaveURL(/forbidden/);
});
