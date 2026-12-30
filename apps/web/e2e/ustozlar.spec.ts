import { expect, test } from '@playwright/test';

test('attestation page: a visitor solves a past question and signs up straight into the section', async ({
  page,
}) => {
  await page.goto('/uz');
  await page.getByTestId('landing-t1').click();
  await expect(page).toHaveURL(/\/uz\/ustozlar\/attestatsiya$/);
  await expect(page.getByTestId('sample-question')).toHaveCount(5);
  expect(await page.locator('meta[property="og:image"]').getAttribute('content')).toContain(
    '/og/attestatsiya-uz.png',
  );

  const first = page.getByTestId('sample-question').first();
  await first.getByTestId('choice-A').click();
  await first.getByRole('button', { name: 'Tekshirish' }).click();
  await expect(first.getByRole('status')).toContainText("Noto'g'ri");
  await first.getByTestId('choice-B').click();
  await first.getByRole('button', { name: 'Tekshirish' }).click();
  await expect(first.getByRole('status')).toHaveText("To'g'ri");
  await first.getByTestId('show-solution').click();
  await expect(first.getByTestId('sample-solution')).toContainText('Javob: B');

  await page.getByTestId('landing-start').click();
  await expect(page.locator('#role')).toHaveValue('teacher');
  await page.locator('#displayName').fill('Yangi Ustoz');
  await page.locator('#email').fill(`t${Date.now()}@example.com`);
  await page.locator('#password').fill('password123');
  await page.locator('#accept').check();
  await page.locator('main form button[type=submit]').click();
  await page.waitForURL(/\/uz\/attestatsiya$/);

  // signed in: the button opens the section itself
  await page.goto('/uz/ustozlar/attestatsiya');
  await expect(page.getByTestId('landing-start')).toHaveAttribute('href', '/uz/attestatsiya');
});

test('SAT page: English question with tappable words and a translation; the site map knows both pages', async ({
  page,
  request,
}) => {
  await page.goto('/uz/ustozlar/sat');
  const q = page.getByTestId('sample-question').first();
  await q.getByTestId('sat-term').first().click();
  await expect(q.getByTestId('sat-term-card')).toBeVisible();
  await q.getByTestId('sat-translate').click();
  await expect(q.getByTestId('sat-translation')).toContainText('aylanada');
  await q.getByTestId('choice-D').click();
  await q.getByRole('button', { name: 'Tekshirish' }).click();
  await expect(q.getByRole('status')).toHaveText("To'g'ri");

  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const p of ['/uz/ustozlar/attestatsiya', '/ru/ustozlar/sat']) expect(sitemap).toContain(p);
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('/uz/attestatsiya');
  expect(robots).not.toContain('ustozlar');
});
