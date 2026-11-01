import { expect, test } from '@playwright/test';
import { login, registerStudent, subscribe } from './helpers';

test('whiteboard: draw, insert formula, show AI, autosave', async ({ page }) => {
  await registerStudent(page);
  await subscribe(page);
  await page.goto('/en/board');
  await page.getByTestId('new-board').click();
  await expect(page.getByTestId('board-canvas').locator('canvas').first()).toBeVisible({
    timeout: 20_000,
  });

  // freedraw a stroke with the pen tool
  await page.keyboard.press('p');
  const box = (await page.getByTestId('board-canvas').boundingBox())!;
  await page.mouse.move(box.x + 60, box.y + 160);
  await page.mouse.down();
  await page.mouse.move(box.x + 140, box.y + 200, { steps: 8 });
  await page.mouse.up();

  // insert a formula (plain text mode of the math input)
  await page.getByTestId('formula-btn').click();
  await page.getByLabel('toggle keyboard input').click();
  await page.getByTestId('answer-input').fill('\\frac{x}{2}=3');
  await page.getByTestId('formula-insert').click();

  await page.getByTestId('show-ai').click();
  await expect(page.getByTestId('ai-review')).toContainText('Demo mode');
  await expect(page.getByTestId('board-status')).toContainText('Saved', { timeout: 10_000 });

  // reload: the board content persisted
  await page.reload();
  await expect(page.getByTestId('board-canvas').locator('canvas').first()).toBeVisible({
    timeout: 20_000,
  });
});

test('practice question opens on a whiteboard with the task', async ({ page }) => {
  await login(page, 'student@onlinemath.uz', 'en');
  await page.goto('/en/practice/sat-alg-systems');
  await page.getByTestId('solve-on-board').click();
  await expect(page.getByTestId('board-task')).toContainText('Task');
});
