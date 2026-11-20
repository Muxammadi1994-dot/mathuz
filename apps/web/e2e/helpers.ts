import type { Page } from '@playwright/test';

export const DEMO_PASSWORD = 'demo12345';

export async function login(page: Page, email: string, locale = 'uz') {
  await page.goto(`/${locale}/login`);
  await page.locator('#login').fill(email);
  await page.locator('#password').fill(DEMO_PASSWORD);
  await page.locator('main form button[type=submit]').click();
  await page.waitForURL((url) => !url.pathname.endsWith('/login'));
}

/** Registers a fresh 16-year-old SAT student and completes onboarding. */
export async function registerStudent(page: Page, locale = 'en', startPath?: string) {
  const email = `s${Date.now()}${Math.floor(Math.random() * 1000)}@example.com`;
  await page.goto(startPath ?? `/${locale}/register`);
  await page.locator('#displayName').fill('Test Student');
  await page.locator('#birthYear').fill(String(new Date().getFullYear() - 16));
  await page.locator('#email').fill(email);
  await page.locator('#password').fill('password123');
  await page.locator('#accept').check();
  await page.locator('main form button[type=submit]').click();
  await page.waitForURL(/onboarding/);
  await page.locator('#trackSlug').selectOption('sat');
  await page.locator('main form button[type=submit]').click();
  await page.waitForURL(/dashboard/);
  return email;
}

/** Subscribes the logged-in student to a product (payment stub activates it immediately). */
export async function subscribe(page: Page, slug = 'ai', locale = 'en') {
  await page.goto(`/${locale}/plans`);
  await page.getByTestId(`subscribe-${slug}`).click();
  await page.getByTestId('my-subscriptions').waitFor();
}
