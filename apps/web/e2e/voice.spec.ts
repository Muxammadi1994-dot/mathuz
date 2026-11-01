import { expect, test } from '@playwright/test';
import { login } from './helpers';

test('lesson is read aloud with the current line highlighted, speed and voice question', async ({
  page,
}) => {
  await login(page, 'student@onlinemath.uz', 'uz');
  await page.goto('/uz/learn/sat-alg-linear-func-t');
  await expect(page.getByTestId('lesson-steps')).toBeVisible();
  const controls = page.getByTestId('voice-controls');
  await page.getByTestId('voice-speed').selectOption('1.5');
  await page.getByTestId('voice-play').click();
  await expect(controls).toHaveAttribute('data-state', 'playing');
  await expect(page.locator('.tts-active')).toHaveCount(1);
  // highlight moves forward as segments are spoken
  await expect(controls).not.toHaveAttribute('data-index', '0', { timeout: 10_000 });
  await page.getByTestId('voice-play').click();
  await expect(controls).toHaveAttribute('data-state', 'paused');

  // voice question → text in the question box
  await page.getByTestId('mic-btn').click();
  await expect(page.getByTestId('ask-input')).toHaveValue(/tenglamalarni/);
});
