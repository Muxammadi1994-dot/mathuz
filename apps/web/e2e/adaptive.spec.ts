import { expect, test } from '@playwright/test';
import { registerStudent } from './helpers';

test('new student: diagnostic → personal daily plan', async ({ page }) => {
  test.setTimeout(120_000);
  await registerStudent(page);
  await page.getByTestId('start-diagnostic').click();
  await page.getByTestId('diag-start').click();
  await expect(page.getByTestId('diag-progress')).toContainText('1 /');
  const total = Number((await page.getByTestId('diag-progress').innerText()).split('/')[1]);
  expect(total).toBeGreaterThanOrEqual(20);
  expect(total).toBeLessThanOrEqual(25);
  // answer the first question with something, skip the rest
  const choice = page.getByTestId('choice-B');
  // wait until the question is rendered before deciding its type
  await expect(choice.or(page.getByTestId('answer-input'))).toBeVisible();
  // (a formula question swaps its plain field for the MathLive editor once it loads — skip it then)
  if (await choice.isVisible()) {
    await choice.click();
    await page.getByTestId('diag-next').click();
  } else await page.getByTestId('diag-skip').click();
  for (let i = 2; i <= total; i++) {
    await expect(page.getByTestId('diag-progress')).toContainText(`${i} /`);
    await page.getByTestId('diag-skip').click();
  }
  await expect(page.getByTestId('diag-score')).toBeVisible({ timeout: 15_000 });
  await page.getByTestId('diag-to-plan').click();
  await expect(page.getByTestId('today-plan')).toContainText(/Today: \d+ min/);
  await expect(page.getByTestId('plan-item')).toHaveCount(2);
});

test('SAT mock test: two modules, routing and an estimated score', async ({ page }) => {
  await registerStudent(page);
  await page.goto('/en/mock');
  await page.getByTestId('start-sat-mock-1').click();
  await expect(page.getByTestId('mock-module-1')).toBeVisible();
  const choice = page.getByTestId('choice-A');
  if (await choice.isVisible().catch(() => false)) await choice.click();
  await page.getByTestId('mock-submit').click();
  await page.getByTestId('mock-submit-confirm').click();
  await expect(page.getByTestId('mock-module-2')).toBeVisible({ timeout: 15_000 });
  await page.getByTestId('mock-submit').click();
  await page.getByTestId('mock-submit-confirm').click();
  await expect(page.getByTestId('mock-score')).toHaveText(/^[2-8]\d0$/, { timeout: 15_000 });
});
