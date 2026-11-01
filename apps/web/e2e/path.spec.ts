import { expect, test } from '@playwright/test';
import { registerStudent } from './helpers';

test('goal → path: a grade-7 student preparing for the National Certificate gets a paced route and a placement test', async ({
  page,
}) => {
  await registerStudent(page);
  await page.goto('/en/programs');
  await page.getByTestId('choose-milliy-sertifikat').click();
  await page.waitForURL(/\/path$/);
  await page.getByTestId('path-grade').fill('7');
  await page.getByTestId('path-exam-date').fill('2027-06-01');
  await page.getByTestId('path-weekly').fill('300');
  await page.getByTestId('path-save').click();
  await expect(page.getByTestId('path-pace')).toContainText('To make the exam date');
  await expect(page.getByTestId('path-grades')).toContainText('Grade 5');
  // earlier-grade concepts are assumed known, the route starts at the student's grade
  await expect(page.getByTestId('path-next').locator('li').first()).toBeVisible();
  await page.getByTestId('path-placement').click();
  await page.waitForURL(/\/diagnostic\//);
});
