import { expect, test } from '@playwright/test';
import { PrismaClient } from '@prisma/client';
import { login } from './helpers';

const db = new PrismaClient();
const reset = () => db.appSetting.deleteMany({ where: { key: 'legal.offer' } });
test.beforeAll(reset);
test.afterAll(async () => {
  await reset();
  await db.$disconnect();
});

test('the offer is a draft until the admin fills in the details and publishes it', async ({
  page,
  browser,
}) => {
  const visitor = await (await browser.newContext()).newPage();
  expect((await visitor.goto('/en/offer'))!.status()).toBe(404);
  await visitor.goto('/en/pricing');
  await expect(visitor.getByTestId('public-footer')).not.toContainText('Public offer');

  await login(page, 'admin@onlinemath.uz');
  await page.goto('/en/offer');
  await expect(page.getByTestId('legal-draft')).toBeVisible();
  await page.goto('/en/admin/legal');
  await expect(page.getByTestId('offer-state')).toHaveText('Draft');
  // publishing without the details is refused
  await page.getByTestId('legal-publish').check();
  await page.getByTestId('legal-save').click();
  await expect(page.getByTestId('legal-missing')).toBeVisible();
  await expect(page.getByTestId('offer-state')).toHaveText('Draft');

  const form = page.getByTestId('legal-form');
  await form.locator('[name=name]').fill('YaTT Test');
  await form.locator('[name=inn]').fill('123456789');
  await form.locator('[name=address]').fill('Toshkent');
  await form.locator('[name=phone]').fill('+998 90 123 45 67');
  await page.getByTestId('legal-publish').check();
  await page.getByTestId('legal-save').click();
  await expect(page.getByTestId('offer-state')).toHaveText('Published');

  for (const p of ['offer', 'refund']) {
    expect((await visitor.goto(`/en/${p}`))!.status()).toBe(200);
    await expect(visitor.getByTestId('legal-operator')).toContainText('123456789');
    await expect(visitor.getByTestId('legal-draft')).toHaveCount(0);
  }
  await visitor.goto('/en/pricing');
  await expect(visitor.getByTestId('public-footer')).toContainText('Public offer');
});
