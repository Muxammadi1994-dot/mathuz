import { expect, test } from '@playwright/test';
import { registerStudent, subscribe } from './helpers';

test('board lesson: material + board, AI teaches step by step, check question, interrupt with a question', async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1366, height: 900 });
  await registerStudent(page);
  await subscribe(page);
  await page.goto('/en/stage/topic/sat-geo-right-trig-t');
  // the first visit writes the lesson in the background (plan → segments → check); the page refreshes itself
  await expect(page.getByTestId('stage-material').locator('section[data-ref]').first()).toBeVisible(
    {
      timeout: 60_000,
    },
  );
  // a planned lesson: several segments from simple to complex
  await expect
    .poll(() => page.getByTestId('stage-material').locator('section[data-ref]').count())
    .toBeGreaterThanOrEqual(5);
  await expect(page.getByTestId('stage-material').locator('.katex').first()).toBeVisible();
  await expect(page.getByTestId('stage-board').locator('canvas').first()).toBeVisible({
    timeout: 20_000,
  });

  await page.getByTestId('stage-play').click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-status', 'playing');
  await expect(page.getByTestId('stage-material')).toHaveAttribute('data-active-ref', /sec:/);
  await expect(page.getByTestId('stage-subtitle')).not.toBeEmpty();

  // the worked-examples segment asks the student a question
  await expect(page.getByTestId('stage-check')).toBeVisible({ timeout: 90_000 });
  await page.getByTestId('stage-check').getByRole('button').first().click();
  await page.getByTestId('stage-continue').click();

  // interrupt with a question, then go back to the lesson
  await page.getByTestId('stage-ask').click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-status', 'asking');
  await page.getByTestId('ask-input').fill('Why is it squared?');
  await page.getByTestId('ask-send').click();
  await expect(page.getByTestId('ask-log')).toContainText('Great question');
  await page.getByTestId('stage-back').click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-status', /playing|paused|done/);
});

test('lesson parts, "I don\'t get it" and resuming a topic lesson where the student stopped', async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1366, height: 900 });
  await registerStudent(page);
  await subscribe(page);
  await page.goto('/en/stage/topic/sat-geo-right-trig-t');
  const parts = page.getByTestId('stage-segments').getByRole('button');
  await expect(parts.first()).toBeVisible({ timeout: 90_000 });
  expect(await parts.count()).toBeGreaterThanOrEqual(5);

  // jump to the third part: the step counter moves there and the part is highlighted
  await expect(parts.nth(2)).toBeEnabled({ timeout: 20_000 });
  await parts.nth(2).click();
  await expect(parts.nth(2)).toHaveAttribute('aria-current', 'step');
  const at = Number((await page.getByTestId('stage-step').innerText()).split('/')[0]);
  expect(at).toBeGreaterThan(1);

  // "I don't get it" asks the AI teacher to explain this place again
  await page.getByTestId('stage-confused').click();
  await expect(page.getByTestId('ask-log')).toContainText('understand', { timeout: 30_000 });
  // …and remembers the part, to revisit it at the start of the next lessons
  await expect(page.getByTestId('stage-noted')).toBeVisible();
  await page.getByTestId('stage-back').click();

  // leave and come back: the lesson continues from the saved step
  await page.waitForTimeout(1500);
  const saved = Number((await page.getByTestId('stage-step').innerText()).split('/')[0]);
  await page.goto('/en/dashboard');
  // the home page offers to continue the unfinished lesson and lists what was unclear
  await expect(page.getByTestId('resume-lesson')).toBeVisible();
  await expect(page.getByTestId('review-notes')).toContainText('From earlier lessons');
  await page.getByTestId('resume-lesson').click();
  await page.waitForURL(/stage\/topic\/sat-geo-right-trig-t/);
  await expect(page.getByTestId('stage-step')).toHaveText(
    new RegExp(`^(${saved}|${saved + 1}) /`),
    {
      timeout: 30_000,
    },
  );
});

test('a wrong check answer: the teacher works another example on the board, then the lesson goes on', async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1366, height: 900 });
  await registerStudent(page);
  await subscribe(page);
  // no golden English lesson here: the (demo) AI writes it, its checks have the right answer second
  await page.goto('/en/stage/topic/ms-s3-solid');
  await expect(page.getByTestId('stage-board').locator('canvas').first()).toBeVisible({
    timeout: 60_000,
  });
  await page.getByTestId('stage-play').click();
  await expect(page.getByTestId('stage-check')).toBeVisible({ timeout: 90_000 });
  await page.getByTestId('stage-check').getByRole('button').first().click();
  await expect(page.getByTestId('stage-check')).toContainText('Not correct');

  // the detour: a simpler example and a new check question, then back to the lesson
  await page.getByTestId('stage-remedial').click({ timeout: 30_000 });
  await expect(page.getByTestId('stage-detour-check')).toBeVisible({ timeout: 60_000 });
  await page.getByTestId('stage-detour-check').getByRole('button').nth(1).click();
  await expect(page.getByTestId('stage-detour-check')).toContainText('Correct');
  await page.getByTestId('stage-detour-continue').click();
  await expect(page.getByTestId('stage-detour-check')).toHaveCount(0);
  await expect(page.getByTestId('stage')).toHaveAttribute('data-status', /playing|check|done/);
});

test('a chapter is taught in several concept lessons; practice after a lesson has three levels', async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1366, height: 900 });
  await registerStudent(page);
  await subscribe(page);
  await page.goto('/en/learn/school-g7-s2');
  const links = page.getByTestId('concept-lessons').getByTestId('concept-lesson-link');
  expect(await links.count()).toBeGreaterThan(1);
  await links.first().click();
  await expect(page).toHaveURL(/\/stage\/concept\//);
  // the (demo) AI writes the concept lesson on the first visit
  await expect(page.getByTestId('stage-material').locator('section[data-ref]').first()).toBeVisible(
    {
      timeout: 60_000,
    },
  );
  await expect(page.getByTestId('next-concept')).toBeVisible();

  // level C practice of the same concept
  const skill = page.url().split('/stage/concept/')[1]!.split(/[?#]/)[0];
  await page.goto(`/en/practice/${skill}?level=c`);
  await expect(page.getByTestId('practice-level')).toContainText('Level C');
  await expect(page.getByTestId('question-stem')).toBeVisible();
});
