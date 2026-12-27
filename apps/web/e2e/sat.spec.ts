import { expect, test, type Page } from '@playwright/test';
import { registerStudent } from './helpers';

/** A new teacher: SAT needs no approval by an admin (that is about access to children). */
async function registerTeacher(page: Page) {
  await page.goto('/en/register');
  await page.locator('#role').selectOption('teacher');
  await page.locator('#displayName').fill('SAT Teacher');
  await page.locator('#email').fill(`sat${Date.now()}@example.com`);
  await page.locator('#password').fill('password123');
  await page.locator('#accept').check();
  await page.locator('main form button[type=submit]').click();
  await expect(page.getByTestId('pending-approval')).toBeVisible();
}

const answerAll = async (page: Page, pick: string) => {
  const nav = page.getByRole('navigation', { name: 'questions' });
  for (let i = 0; i < 22; i++) {
    await nav.getByRole('button').nth(i).click();
    const choice = page.getByTestId(`choice-${pick}`);
    if (await choice.count()) await choice.click();
    else await page.getByTestId('answer-input').fill('5');
  }
};

test('a teacher plans SAT, learns words, practises in English and takes a mock', async ({
  page,
}) => {
  test.setTimeout(180_000);
  await registerTeacher(page);

  // goal → a day-by-day plan
  await page.goto('/uz/sat');
  await expect(page.getByTestId('sat-rules')).toContainText('750');
  await page.getByTestId('sat-exam-date').selectOption('other');
  const exam = new Date(Date.now() + 56 * 86_400_000).toISOString().slice(0, 10);
  await page.getByTestId('sat-exam-other').fill(exam);
  await page.getByTestId('sat-target').selectOption('750');
  await page.getByTestId('sat-save-goal').click();
  await expect(page.getByTestId('sat-plan-summary')).toContainText('8 haftalik');
  await expect(page.getByTestId('sat-day')).toHaveCount(56);
  await expect(page.getByTestId('sat-today')).toBeVisible();
  await expect(page.getByTestId('sat-errors-allowed')).toContainText('2 ta xato');

  // words: free, and what was graded is remembered
  await page.getByTestId('sat-tool-lexicon').click();
  await page.waitForURL(/\/sat\/lexicon/);
  await page.getByTestId('lex-show').click();
  await expect(page.getByTestId('lex-meaning')).toBeVisible();
  const first = await page.getByTestId('lex-en').textContent();
  await page.getByTestId('lex-good').click();
  await expect(page.getByTestId('lex-en')).not.toHaveText(first!);
  await page.reload();
  await expect(page.getByTestId('lex-en')).not.toHaveText(first!);
  await page.getByTestId('lex-search').fill('slope');
  await expect(page.getByTestId('lex-row').first()).toContainText('burchak');

  // reading the stem
  await page.goto('/uz/sat/reading');
  for (let k = 0; k < 4; k++) {
    if (await page.getByTestId('read-next').count()) break;
    await page.getByTestId(`read-option-${k}`).click();
  }
  await page.getByTestId('read-next').click();
  await expect(page.getByTestId('read-card')).toContainText('2 / 10');

  // practice in the Uzbek interface: English text, words on tap, translation on request
  await page.goto('/uz/practice/sat-alg-linear-eq-1');
  await expect(page.getByTestId('question-stem')).toContainText(/what|which|how/i);
  await page.getByTestId('sat-term').first().click();
  await expect(page.getByTestId('sat-term-card')).toBeVisible();
  await expect(page.getByTestId('sat-translation')).toHaveCount(0);
  await page.getByTestId('sat-translate').click();
  await expect(page.getByTestId('sat-translation')).toBeVisible();

  // mock: English only, no help, 22 + 22
  await page.goto('/uz/mock');
  await expect(page.getByTestId(/^start-sat-mock-/)).toHaveCount(8);
  await page.getByTestId('start-sat-mock-3').click();
  await page.waitForURL(/\/mock\/run\//);
  await expect(page.getByTestId('mock-module-1')).toBeVisible();
  await expect(page.getByTestId('question-stem')).toContainText(/what|which|how|value/i);
  await expect(page.getByTestId('sat-translate')).toHaveCount(0);
  await expect(page.getByTestId('sat-term')).toHaveCount(0);
  await expect(page.getByTestId('reference-sheet')).toBeVisible();
  await answerAll(page, 'A');
  await page.getByTestId('mock-submit').click();
  await page.getByTestId('mock-submit-confirm').click();
  await expect(page.getByTestId('mock-module-2')).toBeVisible();
  await page.getByTestId('mock-submit').click();
  await page.getByTestId('mock-submit-confirm').click();
  await page.waitForURL(/\/mock\/result\//);

  // the result: estimate with a range, distance, time, reasons, translation and solution
  await expect(page.getByTestId('mock-score')).toHaveText(/^\d{3}$/);
  await expect(page.getByTestId('mock-distance')).toContainText('750');
  await expect(page.getByTestId('mock-time')).toBeVisible();
  await expect(page.getByTestId('sat-error-types')).toBeVisible();
  const item = page.getByTestId('sat-review-item').first();
  await item.locator('summary').first().click();
  await item.getByTestId('why-language').click();
  await expect(item.getByTestId('why-language')).toHaveAttribute('aria-checked', 'true');
  await page.waitForLoadState('networkidle');
  await page.reload();
  await page.getByTestId('sat-review-item').first().locator('summary').first().click();
  await expect(
    page.getByTestId('sat-review-item').first().getByTestId('why-language'),
  ).toHaveAttribute('aria-checked', 'true');

  // and the SAT page knows where the learner is
  await page.goto('/uz/sat');
  await expect(page.getByTestId('sat-now')).toContainText('750');
  await page.goto('/uz/sat/desmos');
  await expect(page.getByTestId('desmos-method')).toHaveCount(10);
});

test('a student with the English interface sees SAT without translation help', async ({ page }) => {
  await registerStudent(page);
  await page.goto('/en/sat');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('SAT Math');
  // the interface is English: nothing to translate
  await page.goto('/en/practice/sat-alg-linear-eq-1');
  await expect(page.getByTestId('question-stem')).toBeVisible();
  await expect(page.getByTestId('sat-translate')).toHaveCount(0);
});
