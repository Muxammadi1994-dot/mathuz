import { expect, test } from '@playwright/test';
import { PrismaClient } from '@prisma/client';
import { login } from './helpers';

const db = new PrismaClient();
const MARK = 'e2e-boom';
const clean = () => db.errorEvent.deleteMany({ where: { message: { contains: MARK } } });
test.beforeAll(clean);
test.afterAll(async () => {
  await clean();
  await db.errorEvent.deleteMany({ where: { message: 'Test: error tracking works' } });
  await db.$disconnect();
});

test('an error in a visitor browser reaches the admin page and can be closed', async ({ page }) => {
  await page.goto('/en');
  for (let i = 0; i < 2; i++) {
    await page.evaluate((m) => {
      setTimeout(() => {
        throw new Error(`${m} at a@b.uz`);
      }, 0);
    }, MARK);
    await expect
      .poll(
        async () =>
          (await db.errorEvent.findFirst({ where: { message: { contains: MARK } } }))?.count,
      )
      .toBe(i + 1);
    await page.reload();
  }
  await login(page, 'admin@onlinemath.uz', 'en');
  await page.goto('/en/admin/errors');
  const row = page.getByTestId('error-row').filter({ hasText: MARK });
  await expect(row).toContainText('2 times');
  await expect(row).toContainText('[e-mail]');
  await row.getByTestId('error-resolve').click();
  await expect(row).toHaveCount(0);
  await page.getByTestId('errors-test').click();
  await expect(page.getByText('Test: error tracking works')).toBeVisible();
});
