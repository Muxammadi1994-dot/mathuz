import type { Page } from '@playwright/test';

export const DEMO_PASSWORD = 'demo12345';

export async function login(page: Page, email: string, locale = 'uz') {
  await page.goto(`/${locale}/login`);
  await page.locator('#login').fill(email);
  await page.locator('#password').fill(DEMO_PASSWORD);
  await page.locator('form button[type=submit]').click();
  await page.waitForURL((url) => !url.pathname.endsWith('/login'));
}
