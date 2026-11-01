import { expect, test } from '@playwright/test';
import { login, registerStudent, subscribe } from './helpers';

test('AI lesson streams, re-explains differently and answers a question', async ({ page }) => {
  await registerStudent(page);
  await subscribe(page);
  await page.goto('/en/learn/sat-alg-systems-t');
  await expect(page.getByTestId('lesson-title')).toContainText('Systems');
  await expect(page.getByTestId('lesson-steps')).toBeVisible();
  await expect(page.getByTestId('check-0')).toBeVisible();

  // check question interaction
  await page.getByTestId('check-0').getByRole('button').first().click();
  await expect(page.getByTestId('check-0').getByRole('status')).toBeVisible();

  // explain differently -> variant 1
  await page.getByTestId('reexplain-btn').click();
  await expect(page.getByText('Explanation variant 1')).toBeVisible();

  // ask a question; the answer streams in
  await page.getByTestId('ask-input').fill('Why do we add the equations?');
  await page.getByTestId('ask-send').click();
  await expect(page.getByTestId('ask-log')).toContainText('Great question');
});

test('Socratic tutor gives guidance after a wrong answer', async ({ page }) => {
  await registerStudent(page);
  await subscribe(page);
  await page.goto('/en/practice/sat-geo-lines-angles');
  await page.getByTestId('answer-input').fill('9999');
  await page.getByTestId('check-btn').click();
  await page.getByTestId('tutor-btn').click();
  await expect(page.getByTestId('tutor-msg')).toContainText('Nice try');
});

test('admin sees the AI cost report', async ({ page }) => {
  await login(page, 'admin@onlinemath.uz', 'en');
  await page.goto('/en/admin/usage?days=30');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI costs');
  await expect(page.getByTestId('usage-stat').first()).not.toHaveText('0');
});
