import { expect, test } from '@playwright/test';
import { login, registerStudent, subscribe } from './helpers';

test('student practices a skill: wrong answer, hints, solution, next', async ({ page }) => {
  await registerStudent(page);
  await page.goto('/en/map?track=sat');
  await expect(page.getByTestId('skill-sat-alg-linear-eq-1')).toBeVisible();
  // search narrows the map to matching concepts
  await page.getByTestId('map-search').fill('linear');
  await page.getByTestId('map-search').press('Enter');
  await expect(page.getByTestId('skill-sat-alg-linear-eq-1')).toBeVisible();
  expect(await page.locator('[data-testid^="skill-"]').count()).toBeLessThan(10);
  await page.goto('/en/practice/sat-alg-linear-eq-1');
  await expect(page.getByTestId('question-stem')).toBeVisible();

  // hints open one by one (before answering, so the question is still open)
  await page.getByTestId('hint-btn').click();
  await expect(page.getByTestId('hints').locator('li')).toHaveCount(1);

  // a deliberately wrong numeric answer (multiple-choice keys are random, so only numeric is certain)
  const input = page.getByTestId('answer-input');
  if (await input.isVisible().catch(() => false)) {
    await input.fill('123456');
    await page.getByTestId('check-btn').click();
    await expect(page.getByTestId('feedback')).toContainText('Not quite');
  }

  await page.getByTestId('solution-btn').click();
  await expect(page.getByTestId('solution')).toBeVisible();
  await page.getByTestId('next-btn').click();
  await expect(page.getByTestId('solution')).toHaveCount(0);
});

test('skill page shows theory and three worked examples', async ({ page }) => {
  await login(page, 'student@onlinemath.uz', 'ru');
  await page.goto('/ru/skill/sat-geo-circles');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Окружности');
  await expect(page.locator('.katex').first()).toBeVisible();
  await expect(page.getByText('Пример 3')).toBeVisible();
});

test('a photo of the notebook is checked line by line', async ({ page }) => {
  await registerStudent(page);
  await subscribe(page);
  await page.goto('/en/practice/sat-alg-linear-eq-1');
  await expect(page.getByTestId('question-stem')).toBeVisible();
  // solved on paper: a photo of the notebook is read and checked line by line (demo verdict)
  await page.getByTestId('photo-input').setInputFiles({
    name: 'notebook.png',
    mimeType: 'image/png',
    buffer: Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
      'base64',
    ),
  });
  await expect(page.getByTestId('photo-verdict')).toHaveText('Partly correct');
  await expect(page.getByTestId('photo-feedback')).toContainText('Demo');
});
