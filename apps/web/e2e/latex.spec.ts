import { expect, test } from '@playwright/test';
import { login } from './helpers';

test('admin edits a lesson material in LaTeX with a live preview; the handout prints it', async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1366, height: 900 });
  await login(page, 'admin@onlinemath.uz', 'en');
  // a topic without a golden English lesson: the admin's visit has the AI write one
  await page.goto('/en/stage/topic/ms-s1-arith');
  await expect(page.getByTestId('stage-material').locator('section[data-ref]').first()).toBeVisible(
    {
      timeout: 90_000,
    },
  );

  await page.goto('/en/admin/lessons?q=ms-s1-arith&l=en&kind=ai');
  await page
    .locator('[data-testid="lesson-row"][data-locale="en"]')
    .filter({ hasText: 'Numbers and fractions' })
    .first()
    .getByTestId('edit-lesson')
    .click();
  const src = page.getByTestId('latex-source');
  await expect(src).not.toBeEmpty();
  const mark = `Checked ${Date.now()}`;

  // a broken formula is reported while typing and is not saved
  await src.fill(`${await src.inputValue()}\n\\section{${mark}}\nBroken $\\frac{1}{$`);
  await expect(page.getByTestId('latex-issues')).toContainText('does not compile');
  await page.getByTestId('latex-save').click();
  await expect(page.getByTestId('latex-saved')).toContainText('Not saved');

  // fixed → preview renders it with KaTeX and it is saved
  const fixed = (await src.inputValue()).replace('$\\frac{1}{$', '$\\frac{1}{2}$');
  await src.fill(fixed);
  await expect(page.getByTestId('latex-status')).toContainText('No problems');
  await expect(page.getByTestId('latex-preview')).toContainText(mark);
  await page.getByTestId('latex-save').click();
  await expect(page.getByTestId('latex-saved')).toContainText('Saved');

  // the printable handout shows the edited material
  const href = await page.getByRole('link', { name: 'Open the lesson' }).getAttribute('href');
  await page.goto(`${href}/print`);
  await expect(page.getByTestId('print-material')).toContainText(mark);
  await expect(page.getByTestId('print-btn')).toBeVisible();
});
