import { expect, test } from '@playwright/test';
import { login } from './helpers';

test('admin manages the knowledge base: search, prerequisites with cycle protection, program-layer items promoted to the base', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await login(page, 'admin@onlinemath.uz', 'en');
  await page.goto('/en/admin/kb');
  await expect(page.getByTestId('kb-stats')).toContainText('Concepts:');
  await page.getByTestId('kb-q').fill('sat-alg-systems');
  await page.getByRole('button', { name: 'Filter' }).click();
  await page.getByTestId('kb-table').getByRole('link').first().click();
  await expect(page.getByTestId('concept-title')).toContainText('Systems');
  await expect(page.getByTestId('prereq-list')).toContainText('Linear equations in two variables');

  // a cycle is refused: systems → linear-eq-2 while linear-eq-2 → systems exists
  await page.goto('/en/admin/kb/sat-alg-linear-eq-2');
  await page.getByTestId('prereq-input').fill('sat-alg-systems');
  await page.getByTestId('prereq-add').click();
  await expect(page.locator('main [role=alert]')).toContainText('cycle');

  // a SAT-specific strategy becomes part of the common base
  await page.goto('/en/admin/kb/sat-alg-systems');
  const before = await page.getByTestId('kb-item').count();
  await page.locator('#it-type').selectOption('strategy');
  await page.locator('#it-track').selectOption({ label: 'sat' });
  for (const l of ['uz', 'ru', 'en'])
    await page.getByTestId(`item-${l}`).fill(`Elimination first (${l})`);
  await page.getByTestId('item-add').click();
  await expect(page.getByTestId('kb-item')).toHaveCount(before + 1);
  const item = page.getByTestId('kb-item').last();
  await expect(item).toContainText('Program layer: sat');
  await item.getByRole('button', { name: 'Move to base' }).click();
  await expect(page.getByTestId('kb-item').last()).toContainText('Common base');
});

test('admin queues AI content generation for a concept; the job queue processes it', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await login(page, 'admin@onlinemath.uz', 'en');
  await page.goto('/en/admin/kb/g8-vieta');
  const items = await page.getByTestId('kb-item').count();
  await page.getByTestId('ai-fill').click();
  await expect(page).toHaveURL(/admin\/jobs/);
  await expect(page.getByTestId('jobs-queued')).toBeVisible();
  await page.getByTestId('process-now').click();
  await expect(page.getByTestId('jobs-table')).toContainText('kb.generate_content');
  await expect(page.getByTestId('jobs-table').locator('tr').nth(1)).toContainText('Done');
  await page.goto('/en/admin/kb/g8-vieta');
  await expect(page.getByTestId('kb-item')).toHaveCount(items + 1);
});
