import { expect, test } from '@playwright/test';
import { registerStudent } from './helpers';

test('new student sees the getting-started checklist and a full guide; steps tick off as they are done', async ({
  page,
}) => {
  await registerStudent(page);
  const start = page.getByTestId('getting-started');
  await expect(start).toBeVisible();
  // onboarding already chose a program
  await expect(page.getByTestId('step-program')).toHaveAttribute('data-done', 'true');
  await expect(page.getByTestId('step-lesson')).toHaveAttribute('data-done', 'false');

  await page.getByTestId('open-guide').click();
  await page.waitForURL(/\/guide$/);
  await expect(page.getByTestId('guide-week')).toBeVisible();
  for (const id of ['path', 'lessons', 'stage', 'practice', 'exams', 'schedule'])
    await expect(page.getByTestId(`guide-${id}`)).toBeVisible();

  // opening a lesson ticks the "first lesson" step
  await page.goto('/en/map');
  await page.getByRole('link', { name: 'AI lesson' }).first().click();
  await page.waitForURL(/\/learn\//);
  await page.goto('/en/dashboard');
  await expect(page.getByTestId('step-lesson')).toHaveAttribute('data-done', 'true');

  await page.getByTestId('hide-start').click();
  await expect(page.getByTestId('getting-started')).toHaveCount(0);
});
