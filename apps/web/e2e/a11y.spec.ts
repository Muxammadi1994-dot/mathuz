import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { login } from './helpers';

async function audit(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState('networkidle');
  const r = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    // third-party canvases are not under our control
    .exclude('[data-testid=board-canvas]')
    .analyze();
  const serious = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(
    serious.map(
      (v) =>
        `${path} ${v.id}: ${v.nodes[0]?.failureSummary?.slice(0, 160)} ${v.nodes
          .map((n) => n.target.join(' '))
          .slice(0, 3)
          .join(' | ')}`,
    ),
  ).toEqual([]);
}

test('public pages have no serious accessibility violations', async ({ page }) => {
  for (const p of [
    '/uz',
    '/ru/login',
    '/en/register',
    '/uz/ustozlar/attestatsiya',
    '/ru/ustozlar/sat',
  ])
    await audit(page, p);
});

test('student pages have no serious accessibility violations', async ({ page }) => {
  await login(page, 'student@onlinemath.uz', 'en');
  for (const p of [
    '/en/dashboard',
    '/en/map',
    '/en/practice/sat-alg-systems',
    '/en/learn/sat-alg-systems-t',
    '/en/mock',
    '/uz/sat',
    '/uz/sat/lexicon',
    '/uz/practice/sat-alg-systems',
    '/en/profile',
  ])
    await audit(page, p);
});
