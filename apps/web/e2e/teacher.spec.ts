import { expect, test } from '@playwright/test';
import { login, registerStudent } from './helpers';

test('teacher creates a group and homework, student joins and submits, teacher sees results', async ({
  browser,
}) => {
  test.setTimeout(120_000);
  const tctx = await browser.newContext();
  const teacher = await tctx.newPage();
  await login(teacher, 'teacher@onlinemath.uz', 'en');
  await expect(teacher.getByTestId('today-lessons')).toBeVisible();
  const groupName = `Group ${Date.now()}`;
  await teacher.locator('#g-name').fill(groupName);
  await teacher.getByTestId('create-group').click();
  await expect(teacher.getByRole('heading', { level: 1 })).toHaveText(groupName);
  const code = (await teacher.getByTestId('invite-code').innerText()).trim();

  const sctx = await browser.newContext();
  const student = await sctx.newPage();
  await registerStudent(student);
  await student.goto(`/en/join/${code}`);
  await expect(student.getByRole('status')).toContainText(groupName);

  // homework from the bank and one generated "by AI" (template questions in MOCK_AI mode)
  for (const source of ['bank', 'ai']) {
    await teacher.reload();
    await teacher.locator('#a-title').fill(`HW ${source}`);
    await teacher.locator('#a-count').fill('3');
    await teacher.locator('#a-src').selectOption(source);
    if (source === 'bank') await teacher.getByTestId('a-with-lesson').check();
    await teacher.getByTestId('assign').click();
    await expect(
      teacher.getByTestId('assignment-row').filter({ hasText: `HW ${source}` }),
    ).toBeVisible();
  }

  await student.goto('/en/homework');
  await student.getByTestId('homework-item').filter({ hasText: 'HW bank' }).click();
  await expect(student.getByTestId('hw-question')).toHaveCount(3);
  // the teacher attached the AI lesson of the topic
  await expect(student.getByTestId('hw-lesson')).toBeVisible();
  await student.getByTestId('hw-submit').click();
  await expect(student.getByTestId('hw-score')).toContainText('%');

  await teacher.reload();
  await expect(teacher.getByTestId('results-table')).toContainText('0%');
  // the student's mistakes are listed for discussion in the next class
  await expect(teacher.getByTestId('group-unclear')).toContainText('1 student');
  await tctx.close();
  await sctx.close();
});

test('parent adds a child account; the child logs in with username; weekly report in 3 languages', async ({
  browser,
}) => {
  const pctx = await browser.newContext();
  const parent = await pctx.newPage();
  await login(parent, 'parent@onlinemath.uz', 'uz');
  const username = `kid${Date.now()}`;
  const childName = `Kichkina ${username}`;
  await parent.locator('#c-name').fill(childName);
  await parent.locator('#c-user').fill(username);
  await parent.locator('#c-pass').fill('secret12');
  await parent.locator('#c-by').fill(String(new Date().getFullYear() - 8));
  await parent.getByTestId('add-child').click();
  await expect(parent.getByTestId('child-card').filter({ hasText: childName })).toBeVisible();
  await parent.getByTestId('child-card').filter({ hasText: childName }).getByRole('link').click();
  await expect(parent.getByTestId('report-title')).toContainText('haftalik hisobot');
  await parent.getByRole('link', { name: 'RU' }).click();
  await expect(parent.getByTestId('report-title')).toContainText('недельный отчёт');

  const cctx = await browser.newContext();
  const child = await cctx.newPage();
  await child.goto('/uz/login');
  await child.locator('#login').fill(username);
  await child.locator('#password').fill('secret12');
  await child.locator('main form button[type=submit]').click();
  await expect(child).toHaveURL(/dashboard/);
  await pctx.close();
  await cctx.close();
});

test('admin approves a generated question from the review queue', async ({ page }) => {
  await login(page, 'admin@onlinemath.uz', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Content review queue');
  const first = page.getByTestId('queue-item').first();
  const id = await first.locator('span').first().innerText();
  await first.getByTestId('approve').click();
  await page.goto('/en/admin?status=approved');
  await expect(page.getByTestId('queue-item').filter({ hasText: id }).first()).toBeVisible();
});
