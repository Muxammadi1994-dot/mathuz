import { expect, test } from '@playwright/test';
import { registerStudent, subscribe } from './helpers';

test('board lesson: material + board, AI teaches step by step, check question, interrupt with a question', async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1366, height: 900 });
  await registerStudent(page);
  await subscribe(page);
  await page.goto('/en/stage/topic/sat-geo-right-trig-t');
  await expect(page.getByTestId('stage-material').locator('section[data-ref]')).not.toHaveCount(0);
  await expect(page.getByTestId('stage-material').locator('.katex').first()).toBeVisible();
  await expect(page.getByTestId('stage-board').locator('canvas').first()).toBeVisible({
    timeout: 20_000,
  });

  await page.getByTestId('stage-play').click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-status', 'playing');
  await expect(page.getByTestId('stage-material')).toHaveAttribute('data-active-ref', /sec:/);
  await expect(page.getByTestId('stage-subtitle')).not.toBeEmpty();

  // the mock lesson asks a question at step 3
  await expect(page.getByTestId('stage-check')).toBeVisible({ timeout: 30_000 });
  await page.getByTestId('stage-check').getByRole('button').first().click();
  await page.getByTestId('stage-continue').click();

  // interrupt with a question, then go back to the lesson
  await page.getByTestId('stage-ask').click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-status', 'asking');
  await page.getByTestId('ask-input').fill('Why is it squared?');
  await page.getByTestId('ask-send').click();
  await expect(page.getByTestId('ask-log')).toContainText('Great question');
  await page.getByTestId('stage-back').click();
  await expect(page.getByTestId('stage-done')).toBeVisible({ timeout: 30_000 });
});
