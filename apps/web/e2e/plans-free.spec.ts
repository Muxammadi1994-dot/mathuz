import { expect, test } from '@playwright/test';
import { login, registerStudent } from './helpers';

test('free plan: basic lessons from the knowledge base, no live AI, board lessons locked with an upgrade path', async ({
  page,
}) => {
  await registerStudent(page);
  // a topic that has no AI lesson yet → the free plan gets the basic lesson, nothing is generated
  await page.goto('/en/learn/school-g5-s2');
  await expect(page.getByTestId('basic-lesson')).toBeVisible({ timeout: 30_000 });
  await expect(page.getByTestId('basic-lesson').getByRole('link')).toHaveAttribute(
    'href',
    '/en/plans',
  );

  // live AI questions are not part of the free plan
  await page.getByTestId('ask-input').fill('Why?');
  await page.getByTestId('ask-send').click();
  await expect(page.getByTestId('ai-limit')).toContainText('subscription');

  // a board lesson that does not exist yet is not written for a free student
  await page.goto('/en/stage/topic/school-g5-s3');
  await expect(page.getByTestId('lesson-locked')).toBeVisible();
});

test('admin sees the monthly AI budget and can change it', async ({ page }) => {
  await login(page, 'admin@onlinemath.uz', 'en');
  await page.goto('/en/admin/usage');
  await expect(page.getByTestId('budget-card')).toContainText('Spent this month');
  await page.getByTestId('budget-input').fill('55');
  await page.getByTestId('budget-save').click();
  await expect(page.getByTestId('budget-card')).toContainText('$55.00');
  await page.getByTestId('budget-input').fill('40');
  await page.getByTestId('budget-save').click();
  await expect(page.getByTestId('budget-card')).toContainText('$40.00');
});
