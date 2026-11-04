import { expect, test } from '@playwright/test';
import { registerStudent, subscribe } from './helpers';

test('proof tasks: the student writes a proof, it is graded by the rubric, the model proof opens after', async ({
  page,
}) => {
  await registerStudent(page);
  await subscribe(page);
  await page.goto('/en/proofs?grade=all');
  await page.getByTestId('proof-link').first().click();
  await expect(page.getByTestId('proof-statement')).not.toBeEmpty();
  await page.getByTestId('proof-hint').click();
  await expect(page.getByTestId('proof-hints').locator('li')).toHaveCount(1);
  await page
    .getByTestId('proof-text')
    .fill('Assume the contrary. Then $a = b$, so both sides are equal and the statement follows.');
  await page.getByTestId('proof-submit').click();
  await expect(page.getByTestId('proof-score')).toContainText('/');
  expect(await page.getByTestId('proof-criterion').count()).toBeGreaterThan(1);
  await expect(page.getByTestId('proof-feedback')).toContainText('Demo');
  await page.getByTestId('proof-model-toggle').click();
});
