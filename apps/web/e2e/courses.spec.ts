import { expect, test } from '@playwright/test';
import { login, registerStudent, subscribe } from './helpers';

test('admin creates a course from a topic list; the AI teaches it and the student resumes where they stopped', async ({
  browser,
}) => {
  test.setTimeout(300_000);
  const actx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const admin = await actx.newPage();
  await login(admin, 'admin@onlinemath.uz', 'en');
  await admin.goto('/en/admin/courses');
  const title = `Algebra 8 ${Date.now()}`;
  await admin.locator('#c-title').fill(title);
  await admin
    .locator('#c-topics')
    .fill(
      '1. Linear equations | solve ax+b=c\n2. Quadratic equations | discriminant; roots\n3. Systems of equations',
    );
  await admin.getByTestId('create-course').click();
  await expect(admin.getByTestId('plan-list').locator('li')).toHaveCount(3);
  await admin.getByTestId('pregenerate-en').click();
  // lessons are written in background jobs; the page refreshes itself until they are ready
  await expect(admin.getByTestId('plan-list').locator('li').first()).toContainText('en', {
    timeout: 90_000,
  });
  await admin.getByTestId('toggle-publish').click();
  await expect(admin.getByTestId('course-status')).toHaveText('Published');

  const sctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const student = await sctx.newPage();
  await registerStudent(student);
  await subscribe(student);
  await student.goto('/en/courses');
  await student.getByTestId('course-card').filter({ hasText: title }).click();
  await student.getByTestId('course-continue').click();
  // first visit: the lesson is written in the background, the page refreshes itself
  await expect(student.getByTestId('stage-board').locator('canvas').first()).toBeVisible({
    timeout: 60_000,
  });

  // lesson 1: play to the end, answering every check question on the way
  await student.getByTestId('stage-play').click();
  for (;;) {
    await expect(
      student.getByTestId('stage-check').or(student.getByTestId('stage-done')),
    ).toBeVisible({
      timeout: 60_000,
    });
    if (await student.getByTestId('stage-done').isVisible()) break;
    await student.getByTestId('stage-continue').click();
  }

  // the course bookmark moved to lesson 2
  await student.goto('/en/courses');
  await student.getByTestId('course-card').filter({ hasText: title }).click();
  await expect(student.getByTestId('course-continue')).toContainText('Quadratic equations');

  // lesson 2: stop at the first check question, leave, come back → resumes at the next step
  await student.getByTestId('course-continue').click();
  await expect(student.getByTestId('stage-board').locator('canvas').first()).toBeVisible({
    timeout: 60_000,
  });
  await student.getByTestId('stage-play').click();
  await expect(student.getByTestId('stage-check')).toBeVisible({ timeout: 60_000 });
  const at = Number((await student.getByTestId('stage-step').innerText()).split('/')[0]);
  await student.goto('/en/courses');
  await student.getByTestId('course-card').filter({ hasText: title }).click();
  await student.getByTestId('course-continue').click();
  await expect(student.getByTestId('stage-step')).toHaveText(new RegExp(`^${at + 1} /`), {
    timeout: 60_000,
  });
  await actx.close();
  await sctx.close();
});
