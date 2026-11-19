import { expect, test } from '@playwright/test';
import { login, registerStudent, subscribe } from './helpers';

test('live lesson: shared board in real time, AI quick example, draw permission, end', async ({
  browser,
}) => {
  test.setTimeout(120_000);
  const tctx = await browser.newContext();
  const teacher = await tctx.newPage();
  await login(teacher, 'teacher@onlinemath.uz', 'en');
  const groupName = `Live ${Date.now()}`;
  await teacher.locator('#g-name').fill(groupName);
  await teacher.getByTestId('create-group').click();
  const code = (await teacher.getByTestId('invite-code').innerText()).trim();

  const sctx = await browser.newContext();
  const student = await sctx.newPage();
  await registerStudent(student);
  await subscribe(student, 'group');
  await student.goto(`/en/join/${code}`);

  await teacher.getByTestId('live-new').click();
  await teacher.getByTestId('start-live').click();
  await expect(teacher.getByTestId('live-title')).toHaveText(groupName);
  await expect(teacher.getByTestId('video-off')).toBeVisible();
  const roomUrl = teacher.url();
  const roomId = roomUrl.split('/live/')[1]!;

  await student.goto('/en/homework');
  await student.getByTestId('live-banner').click();
  await expect(student.getByTestId('live-sync')).toHaveAttribute('data-candraw', '0');

  // AI assistant → example → board; the student's board receives the element via sync
  await teacher.getByTestId('quick-example').click();
  await expect(teacher.getByTestId('example')).toBeVisible();
  await expect(teacher.getByTestId('live-sync')).toContainText('Synced');
  await teacher.getByTestId('to-board').click();
  await expect
    .poll(
      async () =>
        (
          (await (await student.request.get(`/api/live/${roomId}/board?rev=-1`)).json()) as {
            elements: unknown[];
          }
        ).elements.length,
      { timeout: 10_000 },
    )
    .toBeGreaterThan(0);

  // teacher lets students draw
  await teacher.getByTestId('toggle-draw').click();
  await expect(student.getByTestId('live-sync')).toHaveAttribute('data-candraw', '1', {
    timeout: 10_000,
  });

  await teacher.getByTestId('end-live').click();
  await expect(teacher.getByTestId('live-ended')).toBeVisible();
  await student.reload();
  await expect(student.getByTestId('live-ended')).toBeVisible();
  await tctx.close();
  await sctx.close();
});
