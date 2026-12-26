import { expect, test } from '@playwright/test';
import { login } from './helpers';

test('a parent adds a child and buys a plan for that child', async ({ page }) => {
  await login(page, 'parent@onlinemath.uz', 'en');
  const username = `kid${Date.now()}`;
  await page.locator('#c-name').fill('Plan Kid');
  await page.locator('input[name=username]').fill(username);
  await page.locator('#c-pass').fill('secret12');
  await page.locator('input[name=birthYear]').fill('2016');
  await page.getByTestId('add-child').click();
  const card = page.getByTestId('child-card').filter({ hasText: username });
  await expect(card.getByTestId('child-plan')).toContainText('Free');
  await card.getByTestId('child-plan').getByRole('link').click();
  await expect(page.getByTestId('plans-child').locator('[aria-current=true]')).toHaveText(
    'Plan Kid',
  );
  await page.getByTestId('subscribe-ai').click();
  await expect(page.getByTestId('my-subscriptions')).toBeVisible();
  await page.goto('/en/parent');
  await expect(
    page.getByTestId('child-card').filter({ hasText: username }).getByTestId('child-plan'),
  ).toContainText('until');
});

test('the admin sets where to pay; the contacts appear in the site footer', async ({ page }) => {
  await login(page, 'admin@onlinemath.uz', 'en');
  await page.goto('/en/admin/products');
  const box = page.getByTestId('payment-contact');
  await box.locator('[name=card]').fill('123');
  await page.getByTestId('contact-save').click();
  await expect(box.getByRole('alert')).toBeVisible();
  await box.locator('[name=card]').fill('8600123456789012');
  await box.locator('[name=telegram]').fill('https://t.me/onlinemath_help');
  await page.getByTestId('contact-save').click();
  await expect(box.getByRole('status')).toBeVisible();
  await expect(box.locator('[name=card]')).toHaveValue('8600 1234 5678 9012');
  await page.context().clearCookies();
  await page.goto('/en/pricing');
  await expect(page.getByTestId('support-contacts')).toContainText('@onlinemath_help');
});
