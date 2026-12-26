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

test('Milliy sertifikat mock: 33–35 is one matching task answered on one screen', async ({
  page,
}) => {
  await registerStudent(page);
  await page.goto('/en/exam/milliy-sertifikat');
  await expect(page.getByTestId('exam-format')).toContainText('45 tasks');
  await expect(page.getByTestId('exam-format')).toContainText('Matching');
  await page.getByTestId('exam-start').click();
  await page.waitForURL(/\/exam\/run\//);
  const nav = page.getByRole('navigation', { name: 'questions' });
  await nav.getByRole('button', { name: 'Question 34', exact: true }).click();
  const set = page.getByTestId('matching-set');
  await expect(set).toBeVisible();
  await expect(page.getByTestId(/^match-3[345]$/)).toHaveCount(3);
  for (const [no, letter] of [
    ['33', 'A'],
    ['34', 'B'],
    ['35', 'F'],
  ] as const)
    await page.getByTestId(`match-${no}`).getByRole('radio', { name: letter, exact: true }).click();
  // the arrow leaves the whole set, and the answers are kept
  await page.getByTestId('mock-next').click();
  await expect(set).toHaveCount(0);
  await page.reload();
  await nav.getByRole('button', { name: 'Question 35', exact: true }).click();
  await expect(
    page.getByTestId('match-35').getByRole('radio', { name: 'F', exact: true }),
  ).toHaveAttribute('aria-checked', 'true');
  await page.getByTestId('mock-submit').click();
  await page.getByTestId('mock-submit-confirm').click();
  await page.waitForURL(/\/exam\/result\//);
  await expect(page.getByTestId('exam-tasks')).toContainText('35');
});
