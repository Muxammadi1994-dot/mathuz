import { expect, test } from '@playwright/test';
import { login, registerStudent } from './helpers';

test('admin creates a course from a topic list; the AI teaches it and the student resumes where they stopped', async ({
  browser,
}) => {
  test.setTimeout(150_000);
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
  await expect(admin.getByTestId('plan-list').locator('li').first()).toContainText('en');
  await admin.getByTestId('toggle-publish').click();
  await expect(admin.getByTestId('course-status')).toHaveText('Published');

  const sctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const student = await sctx.newPage();
  await registerStudent(student);
  await student.goto('/en/courses');
  await student.getByTestId('course-card').filter({ hasText: title }).click();
  await student.getByTestId('course-continue').click();
  await expect(student.getByTestId('stage-board').locator('canvas').first()).toBeVisible({
    timeout: 20_000,
  });

  // lesson 1: play to the end (answer the check on the way)
  await student.getByTestId('stage-play').click();
  await expect(student.getByTestId('stage-check')).toBeVisible({ timeout: 30_000 });
  await student.getByTestId('stage-continue').click();
  await expect(student.getByTestId('stage-done')).toBeVisible({ timeout: 30_000 });

  // the course bookmark moved to lesson 2
  await student.goto('/en/courses');
  await student.getByTestId('course-card').filter({ hasText: title }).click();
  await expect(student.getByTestId('course-continue')).toContainText('Quadratic equations');

  // lesson 2: stop at the check question (step 3), leave, come back → resumes at step 4
  await student.getByTestId('course-continue').click();
  await expect(student.getByTestId('stage-board').locator('canvas').first()).toBeVisible({
    timeout: 20_000,
  });
  await student.getByTestId('stage-play').click();
  await expect(student.getByTestId('stage-check')).toBeVisible({ timeout: 30_000 });
  await student.goto('/en/courses');
  await student.getByTestId('course-card').filter({ hasText: title }).click();
  await student.getByTestId('course-continue').click();
  await expect(student.getByTestId('stage-step')).toHaveText(/^4 \//, { timeout: 20_000 });
  await actx.close();
  await sctx.close();
});
