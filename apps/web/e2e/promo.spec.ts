import { expect, test } from '@playwright/test';
import { login, registerStudent, subscribe } from './helpers';

test('promo codes and invites: a friend signs up by invite, gets the discount or a promo code, the inviter gets bonus days', async ({
  browser,
}) => {
  test.setTimeout(120_000);
  const code = `T${Date.now().toString(36).toUpperCase()}`;
  const admin = await (await browser.newContext()).newPage();
  await login(admin, 'admin@onlinemath.uz', 'en');
  await admin.goto('/en/admin/promo');
  await admin.getByTestId('promo-code').fill(code.toLowerCase());
  await admin.getByTestId('promo-percent').fill('20');
  await admin.getByTestId('promo-create').click();
  await expect(admin.getByTestId('promo-list')).toContainText(code);

  // the inviter has a paid plan and an invite link
  const inviter = await (await browser.newContext()).newPage();
  await registerStudent(inviter);
  await subscribe(inviter, 'ai');
  await inviter.goto('/en/profile');
  const link = await inviter.getByTestId('invite-link').inputValue();
  expect(link).toMatch(/\/en\/r\/[A-Z0-9]{7}$/);

  // the friend signs up through it: the first paid plan shows the invite discount
  const friend = await (await browser.newContext()).newPage();
  await friend.goto(new URL(link).pathname);
  await expect(friend.getByTestId('invite-note')).toBeVisible();
  await registerStudent(friend, 'en', friend.url().replace(/^https?:\/\/[^/]+/, ''));
  await friend.goto('/en/plans');
  await expect(friend.getByTestId('product-ai')).toContainText('89,100');
  // a wrong code is refused, the admin's code is accepted
  await friend.getByTestId('promo-ai').fill('NOPE-NOPE');
  await friend.getByTestId('subscribe-ai').click();
  await expect(friend.getByTestId('promo-error')).toContainText('No such promo code');
  await friend.getByTestId('promo-ai').fill(code);
  await friend.getByTestId('subscribe-ai').click();
  await expect(friend.getByTestId('my-subscriptions')).toBeVisible();

  // the inviter's reward and the code's use are counted
  await inviter.goto('/en/profile');
  await expect(inviter.getByTestId('invite-stats')).toContainText(
    'Came by your invitation: 1, paid: 1',
  );
  await admin.reload();
  await expect(admin.getByTestId('promo-list').locator('tr', { hasText: code })).toContainText('1');
});
