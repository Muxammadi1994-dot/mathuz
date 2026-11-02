import { expect, test } from '@playwright/test';
import { login } from './helpers';

test('golden lessons are seeded, marked in the admin list and open without AI work', async ({
  page,
}) => {
  await login(page, 'admin@onlinemath.uz', 'en');
  await page.goto('/en/admin/lessons?kind=golden');
  const row = page.getByTestId('lesson-row').filter({ has: page.getByTestId('golden-badge') });
  await expect(row.first()).toBeVisible();
  await row.first().getByTestId('view-lesson').click();
  await page.waitForURL(/\?lesson=/);
  const parts = page.getByTestId('stage-segments').getByRole('button');
  await expect(parts.nth(5)).toBeVisible({ timeout: 30_000 }); // a full lesson: 6+ parts
  // (on phones the material sits in its own tab) — the textbook page has rendered formulas
  await expect
    .poll(() => page.getByTestId('stage-material').locator('.katex').count())
    .toBeGreaterThan(3);
});
