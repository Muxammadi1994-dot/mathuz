import { expect, test } from '@playwright/test';
import { registerStudent } from './helpers';

test('student browses programs, chooses Milliy sertifikat and takes an EGE-format mock exam', async ({
  page,
}) => {
  await registerStudent(page);
  await page.goto('/en/programs');
  await expect(page.getByTestId('program-ege-profil')).toBeVisible();
  await expect(page.getByTestId('program-milliy-sertifikat')).toBeVisible();
  await page.getByTestId('choose-milliy-sertifikat').click();
  await page.waitForURL(/\/path$/);
  await expect(page.getByTestId('path-program')).toContainText('National Certificate');
  await page.goto('/en/programs');
  await expect(page.getByTestId('program-milliy-sertifikat')).toContainText('Your current program');

  await page.goto('/en/exam/ege-profil');
  await expect(page.getByTestId('exam-format')).toContainText('tasks');
  await page.getByTestId('exam-start').click();
  await page.waitForURL(/\/exam\/run\//);
  await page.getByTestId('mock-submit').click();
  await page.getByTestId('mock-submit-confirm').click();
  await page.waitForURL(/\/exam\/result\//);
  await expect(page.getByTestId('exam-score')).toBeVisible();
  // every lost task can be reviewed: the student's answer, the right one and the solution
  await expect(page.getByTestId('exam-review')).toBeVisible();
  expect(await page.getByTestId('exam-review-task').count()).toBeGreaterThan(0);
  await expect(page.getByTestId('exam-tasks')).toContainText('1');
});
