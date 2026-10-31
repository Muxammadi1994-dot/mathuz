import { expect, test } from '@playwright/test';
import { login } from './helpers';

test('student practices a skill: wrong answer, hints, solution, next', async ({ page }) => {
  await login(page, 'student@mathuz.dev', 'en');
  await page.goto('/en/map?track=sat');
  await expect(page.getByTestId('skill-sat-alg-linear-eq-1')).toBeVisible();
  await page.goto('/en/practice/sat-alg-linear-eq-1');
  await expect(page.getByTestId('question-stem')).toBeVisible();

  // a deliberately wrong answer (choice or number)
  const choice = page.getByTestId('choice-A');
  if (await choice.isVisible().catch(() => false)) {
    await choice.click();
  } else {
    await page.getByTestId('answer-input').fill('123456');
  }
  await page.getByTestId('check-btn').click();
  await expect(page.getByTestId('feedback')).not.toBeEmpty();

  await page.getByTestId('hint-btn').click();
  await expect(page.getByTestId('hints').locator('li')).toHaveCount(1);

  await page.getByTestId('solution-btn').click();
  await expect(page.getByTestId('solution')).toBeVisible();
  await page.getByTestId('next-btn').click();
  await expect(page.getByTestId('solution')).toHaveCount(0);
});

test('skill page shows theory and three worked examples', async ({ page }) => {
  await login(page, 'student@mathuz.dev', 'ru');
  await page.goto('/ru/skill/sat-geo-circles');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Окружности');
  await expect(page.locator('.katex').first()).toBeVisible();
  await expect(page.getByText('Пример 3')).toBeVisible();
});
