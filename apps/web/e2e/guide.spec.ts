import { expect, test } from '@playwright/test';
import { login, registerStudent } from './helpers';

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
  await page.getByRole('link', { name: 'Chapter page' }).first().click();
  await page.waitForURL(/\/learn\//);
  await page.goto('/en/dashboard');
  await expect(page.getByTestId('step-lesson')).toHaveAttribute('data-done', 'true');

  await page.getByTestId('hide-start').click();
  await expect(page.getByTestId('getting-started')).toHaveCount(0);
});

test('teachers get their own guide; the admin guide is only listed for administrators', async ({
  page,
}) => {
  await login(page, 'teacher@onlinemath.uz', 'en');
  await page.goto('/en/guide');
  await expect(page.getByRole('heading', { name: 'Teacher guide' })).toBeVisible();
  for (const id of ['t-groups', 't-homework', 't-schedule', 't-live'])
    await expect(page.getByTestId(`guide-${id}`)).toBeVisible();
  await expect(page.getByTestId('guide-role-admin')).toHaveCount(0);
  await page.getByTestId('guide-role-parent').click();
  await expect(page.getByTestId('guide-p-report')).toBeVisible();
  // asking for the admin guide directly falls back to the teacher's own
  await page.goto('/en/guide?role=admin');
  await expect(page.getByRole('heading', { name: 'Teacher guide' })).toBeVisible();
});
