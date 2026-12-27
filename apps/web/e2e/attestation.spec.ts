import { expect, test } from '@playwright/test';
import { login } from './helpers';

test('a teacher sees the category calculator, solves a past question and opens its solution', async ({
  page,
}) => {
  await login(page, 'teacher@onlinemath.uz', 'en');
  await page.goto('/en/attestatsiya');
  await expect(page.getByTestId('att-forecast')).toContainText('points');
  // the slider works once the page is hydrated
  await expect(async () => {
    await page.getByTestId('att-slider').fill('40');
    await expect(page.getByTestId('att-category')).toContainText('80 points · Highest category', {
      timeout: 500,
    });
  }).toPass();
  await page.getByTestId('att-slider').fill('34');
  await expect(page.getByTestId('att-category')).toContainText('Second category');
  await expect(page.getByTestId('att-plan')).toContainText('mock exams');
  // the wide topic table scrolls inside its card, not the page
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  ).toBeLessThanOrEqual(0);

  await page.getByTestId('session-2025-spring').click();
  await page.waitForURL(/arxiv\?s=2025-spring/);
  const first = page.getByTestId('past-question').first();
  await expect(first).toContainText('Question 1');
  await first.getByTestId('choice-A').click();
  await first.getByRole('button', { name: 'Check' }).click();
  await expect(first.getByRole('status')).toBeVisible();
  const second = page.getByTestId('past-question').nth(1);
  await second.getByTestId('show-solution').click();
  await expect(second.getByTestId('past-solution')).toContainText('Answer');
  await expect(second.getByTestId('past-solution').locator('li').nth(1)).toBeVisible();
});

test('mock from past questions has 50 questions and gives a score out of 100', async ({ page }) => {
  await login(page, 'teacher@onlinemath.uz', 'en');
  await page.goto('/en/attestatsiya');
  await page.getByTestId('att-mock-past').click();
  await page.waitForURL(/\/exam\/run\//);
  const nav = page.getByRole('navigation', { name: 'questions' });
  await expect(nav.getByRole('button')).toHaveCount(50);
  await page.getByTestId('choice-A').click();
  await page.getByTestId('mock-submit').click();
  await page.getByTestId('mock-submit-confirm').click();
  await page.waitForURL(/\/exam\/result\//);
  await expect(page.getByTestId('exam-score')).toBeVisible();
  await expect(page.getByText('100', { exact: false }).first()).toBeVisible();
});

test('the archive is only for signed-in learners', async ({ page }) => {
  await page.goto('/en/attestatsiya/arxiv');
  await page.waitForURL(/\/login/);
  await login(page, 'parent@onlinemath.uz', 'en');
  await page.goto('/en/attestatsiya');
  await page.waitForURL(/\/forbidden/);
});
