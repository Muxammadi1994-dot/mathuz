import { expect, test } from '@playwright/test';
import { registerStudent, subscribe } from './helpers';

test('end of a lesson gives a personal homework; mistakes come back before the next lessons', async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 1366, height: 900 });
  await registerStudent(page);
  await subscribe(page);
  const topic = '/en/stage/topic/sat-alg-linear-eq-1-t';
  await page.goto(topic);
  await expect(page.getByTestId('stage-step')).toBeVisible({ timeout: 90_000 });
  const total = Number((await page.getByTestId('stage-step').innerText()).split('/')[1]);

  // open the last step (the "rewatch this part" links use the same ?step=) and finish the lesson
  await page.goto(`${topic}?step=${total - 1}`);
  await expect(page.getByTestId('stage-step')).toHaveText(new RegExp(`^${total} /`), {
    timeout: 30_000,
  });
  await expect(page.getByTestId('stage-play')).toBeEnabled({ timeout: 20_000 });
  await page.getByTestId('stage-play').click();
  const hw = page.getByTestId('stage-homework');
  // the last step may ask a check question first
  await expect(hw.or(page.getByTestId('stage-continue'))).toBeVisible({ timeout: 90_000 });
  if (await page.getByTestId('stage-continue').isVisible())
    await page.getByTestId('stage-continue').click();
  await expect(hw).toBeVisible({ timeout: 90_000 });
  await expect(hw).toContainText('6 problems');

  // the homework: answered wrongly on purpose (left empty)
  await page.getByTestId('stage-homework-start').click();
  await page.waitForURL(/\/homework\//);
  await expect(page.getByTestId('hw-question')).toHaveCount(6);
  await page.getByTestId('hw-submit').click();
  // unanswered problems: asked once before handing in
  await page.getByTestId('hw-confirm').click();
  await expect(page.getByTestId('hw-score')).toContainText('0%');
  await expect(page.getByRole('link', { name: 'Back to the lesson' })).toBeVisible();

  // the next lesson starts with the problems that were wrong
  await page.goto('/en/stage/topic/sat-alg-linear-func-t');
  const notes = page.getByTestId('review-notes');
  await expect(notes).toBeVisible({ timeout: 90_000 });
  await notes.getByTestId('review-toggle').click();
  const first = notes.getByTestId('review-missed').first();
  await expect(first).toBeVisible();
  const choice = first.locator('[data-testid^="choice-"]').first();
  if (await choice.count()) await choice.click();
  else await first.locator('input').first().fill('123456789');
  await first.getByTestId('review-check').click();
  // either solved, or the solution is shown with "I get it now"
  await expect(first.getByText(/Correct!|Not yet/)).toBeVisible();

  // homework list shows the personal homework as done
  await page.goto('/en/homework');
  await expect(page.getByTestId('homework-item').first()).toContainText('Homework after a lesson');
});
