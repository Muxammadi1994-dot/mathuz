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

  // a golden lesson exists for every school topic: a free student sees its start (and the upgrade offer)
  await page.goto('/en/stage/topic/school-g5-s3');
  await expect(page.getByTestId('stage-teaser')).toBeVisible({ timeout: 30_000 });

  // a board lesson that does not exist yet is not written for a free student
  await page.goto('/en/stage/topic/ms-s2-data');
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

test('showcase and teaser: a free student sees a showcase lesson in full and only the start of others', async ({
  page,
  browser,
}) => {
  test.setTimeout(180_000);
  // the admin opens a topic at the board → the lesson is written once (deep level for the admin)
  const admin = await (
    await browser.newContext({ viewport: { width: 1366, height: 900 } })
  ).newPage();
  await login(admin, 'admin@onlinemath.uz', 'en');
  await admin.goto('/en/stage/topic/school-g6-s1');
  await expect(
    admin.getByTestId('stage-material').locator('section[data-ref]').first(),
  ).toBeVisible({ timeout: 90_000 });

  await page.setViewportSize({ width: 1366, height: 900 });
  await registerStudent(page);
  await page.goto('/en/stage/topic/school-g6-s1');
  await expect(page.getByTestId('stage-teaser')).toBeVisible();
  await expect(page.getByTestId('stage-material').locator('section[data-ref]')).toHaveCount(1);

  await admin.goto('/en/admin/lessons?q=school-g6-s1&l=en');
  const row = admin
    .locator('[data-testid="lesson-row"][data-locale="en"]')
    .filter({ hasText: 'Operations with fractions' })
    .first();
  await row.getByTestId('toggle-showcase').click();
  await expect(admin.getByTestId('lessons-table')).toContainText('Showcase');

  await page.reload();
  await expect(page.getByTestId('stage-showcase')).toBeVisible();
  await expect
    .poll(() => page.getByTestId('stage-material').locator('section[data-ref]').count())
    .toBeGreaterThan(1);

  // leave it as it was (re-runnable)
  await admin.goto('/en/admin/lessons?q=school-g6-s1&l=en');
  await admin
    .locator('[data-testid="lesson-row"][data-locale="en"]')
    .filter({ hasText: 'Operations with fractions' })
    .first()
    .getByTestId('toggle-showcase')
    .click();
  await expect(
    admin
      .locator('[data-testid="lesson-row"][data-locale="en"]')
      .filter({ hasText: 'Operations with fractions' })
      .first(),
  ).not.toContainText('Showcase');
});
