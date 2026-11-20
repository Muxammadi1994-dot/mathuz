import { expect, test } from '@playwright/test';
import { login, registerStudent } from './helpers';

test('landing page renders in three languages', async ({ page }) => {
  for (const l of ['uz', 'ru', 'en']) {
    await page.goto(`/${l}`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('AI');
  }
});

test('demo student can log in and reach dashboard', async ({ page }) => {
  await login(page, 'student@onlinemath.uz');
  await expect(page).toHaveURL(/\/uz\/dashboard/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Aziza');
});

test('wrong password shows an error', async ({ page }) => {
  await page.goto('/en/login');
  await page.locator('#login').fill('student@onlinemath.uz');
  await page.locator('#password').fill('nope-nope');
  await page.locator('main form button[type=submit]').click();
  await expect(page.locator('form [role=alert]')).toBeVisible();
});

test('student under 13 cannot self-register', async ({ page }) => {
  await page.goto('/en/register');
  await page.locator('#displayName').fill('Kid');
  await page.locator('#birthYear').fill(String(new Date().getFullYear() - 9));
  await page.locator('#email').fill(`kid${Date.now()}@example.com`);
  await page.locator('#password').fill('password123');
  await page.locator('#accept').check();
  await page.locator('main form button[type=submit]').click();
  await expect(page.locator('form [role=alert]')).toContainText('under 13');
});

test('teacher is redirected to teacher area and blocked from admin', async ({ page }) => {
  await login(page, 'teacher@onlinemath.uz');
  await expect(page).toHaveURL(/\/uz\/teacher/);
  await page.goto('/uz/admin');
  await expect(page).toHaveURL(/forbidden/);
});

test('privacy policy and terms are public; a student can delete their account', async ({
  page,
}) => {
  await page.goto('/uz');
  await page.getByTestId('footer-privacy').click();
  await expect(page.getByTestId('legal-page')).toContainText('Anthropic');
  await page.goto('/ru/terms');
  await expect(page.getByTestId('legal-page')).toContainText('30 дней');

  const email = await registerStudent(page);
  await page.goto('/en/profile');
  await page.getByTestId('delete-account-open').click();
  const form = page.getByTestId('delete-account');
  await form.locator('input[name=password]').fill('password123');
  await form.locator('input[name=confirm]').fill('DELETE');
  await form.getByRole('button').click();
  await page.waitForURL(/\/en\/?$/);
  // the account is gone: it can no longer sign in
  await page.goto('/en/login');
  await page.locator('#login').fill(email);
  await page.locator('#password').fill('password123');
  await page.locator('main form button[type=submit]').click();
  await expect(page.locator('form [role=alert]')).toBeVisible();
});

test('open pages: programmes, pricing and FAQ are reachable without an account and listed for search engines', async ({
  page,
  request,
}) => {
  await page.goto('/uz');
  await page.getByTestId('public-footer').getByRole('link', { name: 'Dasturlar' }).click();
  await expect(page.getByTestId('catalog-milliy-sertifikat')).toBeVisible();
  await expect(page.getByTestId('catalog-sat')).toBeVisible();
  await page.goto('/ru/pricing');
  await expect(page.getByTestId('price-individual')).toContainText('899');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', /\/ru\/pricing$/);
  await page.goto('/en/faq');
  await expect(page.getByTestId('faq-item')).toHaveCount(10);
  await page.getByTestId('faq-item').first().locator('summary').click();
  await expect(page.getByTestId('faq-item').first()).toContainText('AI teacher');
  const ld = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(ld ?? '{}')['@type']).toBe('FAQPage');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const p of ['/uz/catalog', '/ru/pricing', '/en/faq', '/uz/samples/milliy-sertifikat'])
    expect(sitemap).toContain(p);
  // sample problems: an exam's page lists problems whose solution opens on click
  await page.goto('/uz/samples');
  await page.getByTestId('samples-milliy-sertifikat').click();
  const first = page.getByTestId('sample-item').first();
  await expect(first).toBeVisible();
  await first.locator('summary').click();
  await expect(first).toContainText('Javob');
});

test('password recovery: forgot page, an admin reset link that works once, a parent resets a child password', async ({
  browser,
}) => {
  test.setTimeout(90_000);
  // forgot page never tells whether the account exists
  const anon = await (await browser.newContext()).newPage();
  await anon.goto('/en/login');
  await anon.getByTestId('forgot-link').click();
  await anon.waitForURL(/\/forgot$/);
  await anon.waitForLoadState('networkidle');
  await anon.locator('#login').fill('nobody-here@example.com');
  await anon.getByTestId('forgot-send').click();
  await expect(anon.getByTestId('forgot-sent')).toContainText('Telegram');

  // an admin hands a reset link to a student
  const student = await (await browser.newContext()).newPage();
  const email = await registerStudent(student);
  const admin = await (await browser.newContext()).newPage();
  await login(admin, 'admin@onlinemath.uz', 'en');
  await admin.goto(`/en/admin/users?q=${encodeURIComponent(email)}`);
  await admin.getByTestId('make-reset-link').first().click();
  const link = await admin.getByTestId('reset-link').inputValue();
  expect(link).toMatch(/\/reset\/[A-Za-z0-9_-]{20,}$/);
  const path = new URL(link).pathname;

  const fresh = await (await browser.newContext()).newPage();
  await fresh.goto(path);
  await fresh.locator('#password').fill('brand-new-pass');
  await fresh.locator('#confirm').fill('brand-new-pass');
  await fresh.getByTestId('reset-save').click();
  await expect(fresh).toHaveURL(/dashboard/);
  // the old session of the student ended, the link is spent, the new password works
  await student.goto('/en/dashboard');
  await expect(student).toHaveURL(/login/);
  await fresh.goto(path);
  await expect(fresh.getByTestId('reset-expired')).toBeVisible();
  await student.locator('#login').fill(email);
  await student.locator('#password').fill('brand-new-pass');
  await student.locator('main form button[type=submit]').click();
  await expect(student).toHaveURL(/dashboard/);

  // a parent sets a new password for their child
  const parent = await (await browser.newContext()).newPage();
  await login(parent, 'parent@onlinemath.uz', 'en');
  const username = `kidpw${Date.now()}`;
  await parent.locator('#c-name').fill(`Kid ${username}`);
  await parent.locator('#c-user').fill(username);
  await parent.locator('#c-pass').fill('secret12');
  await parent.locator('#c-by').fill(String(new Date().getFullYear() - 8));
  await parent.getByTestId('add-child').click();
  const card = parent.getByTestId('child-card').filter({ hasText: username });
  await card.getByTestId('child-password').locator('summary').click();
  await card.locator('input[name=password]').fill('newsecret9');
  await card.getByRole('button', { name: 'Save' }).click();
  await expect(card).toContainText('Password changed');
  const kid = await (await browser.newContext()).newPage();
  await kid.goto('/en/login');
  await kid.locator('#login').fill(username);
  await kid.locator('#password').fill('newsecret9');
  await kid.locator('main form button[type=submit]').click();
  await expect(kid).toHaveURL(/dashboard/);
});
