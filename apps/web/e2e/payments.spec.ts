import { createHash } from 'node:crypto';
import { expect, test, type APIRequestContext } from '@playwright/test';
import { PrismaClient } from '@prisma/client';
import { login, registerStudent } from './helpers';

/** Plays Payme and Click against the running site; the keys are those in playwright.config.ts. */
const db = new PrismaClient();
test.afterAll(() => db.$disconnect());

const DAY = 86_400_000;

async function newUser() {
  const email = `pay${Date.now()}${Math.floor(Math.random() * 1e6)}@example.com`;
  return db.user.create({
    data: { email, profile: { create: { role: 'student', displayName: 'Payer' } } },
  });
}
async function newOrder(userId: string, slug = 'ai') {
  const product = await db.product.findUniqueOrThrow({ where: { slug } });
  const order = await db.userProduct.create({
    data: {
      userId,
      productId: product.id,
      status: 'pending',
      validUntil: new Date(),
      provider: 'manual',
      pricePaid: product.price,
    },
  });
  return { no: order.orderNo, amount: product.price };
}
const plans = (userId: string) =>
  db.userProduct.findMany({ where: { userId, status: 'active', validUntil: { gt: new Date() } } });
const tier = async (userId: string) =>
  (await db.subscription.findUnique({ where: { userId } }))?.tier ?? 'free';

const rpc = async (
  request: APIRequestContext,
  method: string,
  params: Record<string, unknown>,
  key = 'e2e-payme-key',
) => {
  const r = await request.post('/api/payments/payme', {
    headers: { Authorization: `Basic ${Buffer.from(`Paycom:${key}`).toString('base64')}` },
    data: { jsonrpc: '2.0', id: 7, method, params },
  });
  expect(r.status()).toBe(200);
  const body = await r.json();
  expect(body.id).toBe(7);
  return body as { result?: Record<string, number | string | boolean>; error?: { code: number } };
};
const txId = () => createHash('md5').update(String(Math.random())).digest('hex').slice(0, 24);

test('Payme: check, create, perform, refund', async ({ request }) => {
  const user = await newUser();
  const o = await newOrder(user.id);
  const account = { order_id: String(o.no) };
  const amount = o.amount * 100;
  const id = txId();
  const time = Date.now();

  expect(
    (await rpc(request, 'CheckPerformTransaction', { amount, account }, 'x')).error?.code,
  ).toBe(-32504);
  expect((await rpc(request, 'Nope', {})).error?.code).toBe(-32601);
  expect((await rpc(request, 'CheckPerformTransaction', { amount: 1, account })).error?.code).toBe(
    -31001,
  );
  expect(
    (await rpc(request, 'CheckPerformTransaction', { amount, account: { order_id: '999999999' } }))
      .error?.code,
  ).toBe(-31050);
  expect((await rpc(request, 'CheckPerformTransaction', { amount, account })).result?.allow).toBe(
    true,
  );
  expect((await rpc(request, 'PerformTransaction', { id })).error?.code).toBe(-31003);

  const made = await rpc(request, 'CreateTransaction', { id, time, amount, account });
  expect(made.result?.state).toBe(1);
  // the same call again gives the same answer; another transaction for the order is refused
  expect((await rpc(request, 'CreateTransaction', { id, time, amount, account })).result).toEqual(
    made.result,
  );
  expect(
    (await rpc(request, 'CreateTransaction', { id: txId(), time, amount, account })).error?.code,
  ).toBe(-31099);
  expect(await plans(user.id)).toHaveLength(0);

  // Payme may repeat a call: the plan is switched on once
  const done = await Promise.all(
    Array.from({ length: 5 }, () => rpc(request, 'PerformTransaction', { id })),
  );
  for (const d of done) expect(d.result).toEqual(done[0]!.result);
  expect(done[0]!.result?.state).toBe(2);
  const [plan, ...rest] = await plans(user.id);
  expect(rest).toHaveLength(0);
  expect(plan!.provider).toBe('payme');
  expect(Math.round((plan!.validUntil.getTime() - Date.now()) / DAY)).toBe(30);
  expect(await tier(user.id)).not.toBe('free');
  expect((await rpc(request, 'CheckPerformTransaction', { amount, account })).error?.code).toBe(
    -31050,
  );

  const list = await rpc(request, 'GetStatement', { from: time, to: time });
  expect(JSON.stringify(list.result)).toContain(id);

  const fiscal = { id, type: 'PERFORM', fiscal_data: { receipt_id: 121, status_code: 0 } };
  expect((await rpc(request, 'SetFiscalData', fiscal)).result?.success).toBe(true);
  expect((await rpc(request, 'SetFiscalData', { ...fiscal, type: 'X' })).error?.code).toBe(-32602);

  const back = await rpc(request, 'CancelTransaction', { id, reason: 5 });
  expect(back.result?.state).toBe(-2);
  expect((await rpc(request, 'CancelTransaction', { id, reason: 5 })).result).toEqual(back.result);
  expect((await rpc(request, 'CheckTransaction', { id })).result).toMatchObject({
    state: -2,
    reason: 5,
  });
  expect(await plans(user.id)).toHaveLength(0);
  expect(await tier(user.id)).toBe('free');
});

test('Payme: a transaction cancelled or left for 12 hours takes no plan', async ({ request }) => {
  const user = await newUser();
  const o = await newOrder(user.id);
  const base = { amount: o.amount * 100, account: { order_id: o.no }, time: Date.now() };
  const [a, b, c] = [txId(), txId(), txId()];
  await rpc(request, 'CreateTransaction', { id: a, ...base });
  expect((await rpc(request, 'CancelTransaction', { id: a, reason: 3 })).result?.state).toBe(-1);
  expect((await rpc(request, 'PerformTransaction', { id: a })).error?.code).toBe(-31008);

  await rpc(request, 'CreateTransaction', { id: b, ...base });
  await db.payment.update({
    where: { provider_externalId: { provider: 'payme', externalId: b } },
    data: { createdAt: new Date(Date.now() - 13 * 3_600_000) },
  });
  expect((await rpc(request, 'PerformTransaction', { id: b })).error?.code).toBe(-31008);
  expect((await rpc(request, 'CheckTransaction', { id: b })).result).toMatchObject({
    state: -1,
    reason: 4,
  });
  // the order is still there for a new try
  expect((await rpc(request, 'CreateTransaction', { id: c, ...base })).result?.state).toBe(1);
  expect(await plans(user.id)).toHaveLength(0);
});

test('Payme: refunding an extension keeps the days paid before', async ({ request }) => {
  const user = await newUser();
  const ids: string[] = [];
  for (let i = 0; i < 2; i++) {
    const o = await newOrder(user.id);
    const id = txId();
    ids.push(id);
    const call = { id, time: Date.now(), amount: o.amount * 100, account: { order_id: o.no } };
    await rpc(request, 'CreateTransaction', call);
    await rpc(request, 'PerformTransaction', { id });
  }
  const days = async () =>
    (await plans(user.id)).map((p) => Math.round((p.validUntil.getTime() - Date.now()) / DAY));
  expect(await days()).toEqual([60]);
  await rpc(request, 'CancelTransaction', { id: ids[1], reason: 5 });
  expect(await days()).toEqual([30]);
  expect(await tier(user.id)).not.toBe('free');
});

const click = async (request: APIRequestContext, f: Record<string, string | number>) => {
  const form: Record<string, string> = {
    service_id: '1001',
    click_paydoc_id: '5',
    error: '0',
    error_note: 'Success',
    sign_time: '2026-12-26 12:00:00',
    ...Object.fromEntries(Object.entries(f).map(([k, v]) => [k, String(v)])),
  };
  form.sign_string ??= createHash('md5')
    .update(
      `${form.click_trans_id}${form.service_id}e2e-click-secret${form.merchant_trans_id}${form.action === '1' ? form.merchant_prepare_id : ''}${form.amount}${form.action}${form.sign_time}`,
    )
    .digest('hex');
  return (await request.post('/api/payments/click', { form })).json();
};
const clickId = () => String(Math.floor(Math.random() * 1e12) + 1);

test('Click: prepare, complete, repeated and failed payments', async ({ request }) => {
  const user = await newUser();
  const o = await newOrder(user.id);
  const base = { click_trans_id: clickId(), merchant_trans_id: o.no, amount: `${o.amount}.00` };

  expect((await click(request, { ...base, action: 0, sign_string: 'bad' })).error).toBe(-1);
  expect((await click(request, { ...base, action: 0, amount: '1.00' })).error).toBe(-2);
  expect((await click(request, { ...base, action: 0, merchant_trans_id: 999999999 })).error).toBe(
    -5,
  );
  const p = await click(request, { ...base, action: 0 });
  expect(p.error).toBe(0);
  const finish = { ...base, action: 1, merchant_prepare_id: p.merchant_prepare_id };
  expect((await click(request, { ...finish, merchant_prepare_id: 999999999 })).error).toBe(-6);

  // Click could not take the money: cancelled for good, the order can be paid again
  expect((await click(request, { ...finish, error: -5017 })).error).toBe(-9);
  expect((await click(request, finish)).error).toBe(-9);
  const again = { ...base, click_trans_id: clickId() };
  const p2 = await click(request, { ...again, action: 0 });
  const paid = await Promise.all(
    [1, 2, 3].map(() =>
      click(request, { ...again, action: 1, merchant_prepare_id: p2.merchant_prepare_id }),
    ),
  );
  expect(paid.map((x) => x.error).sort()).toEqual([-4, -4, 0]);
  expect(await plans(user.id)).toHaveLength(1);
  expect((await click(request, { ...base, click_trans_id: clickId(), action: 0 })).error).toBe(-4);
});

test('an order is paid once when both providers finish at the same moment', async ({ request }) => {
  const user = await newUser();
  const o = await newOrder(user.id);
  const id = txId();
  await rpc(request, 'CreateTransaction', {
    id,
    time: Date.now(),
    amount: o.amount * 100,
    account: { order_id: o.no },
  });
  const base = { click_trans_id: clickId(), merchant_trans_id: o.no, amount: o.amount };
  const p = await click(request, { ...base, action: 0 });
  const [a, b] = await Promise.all([
    rpc(request, 'PerformTransaction', { id }),
    click(request, { ...base, action: 1, merchant_prepare_id: p.merchant_prepare_id }),
  ]);
  expect([!!a.result, b.error === 0].filter(Boolean)).toHaveLength(1);
  if (a.result) expect(b.error).toBe(-9);
  else expect(a.error?.code).toBe(-31008);
  const [plan] = await plans(user.id);
  expect(Math.round((plan!.validUntil.getTime() - Date.now()) / DAY)).toBe(30);
});

test('the buyer sees pay buttons and the paid plan; the admin sees the payment', async ({
  page,
  request,
}) => {
  const email = await registerStudent(page);
  const user = await db.user.findUniqueOrThrow({ where: { email } });
  const o = await newOrder(user.id);
  await page.goto('/en/plans');
  const card = page.getByTestId('pending-subscriptions');
  await expect(card).toContainText(`Order No. ${o.no}`);
  const payme = new URL((await card.getByTestId('pay-payme').getAttribute('href'))!);
  expect(payme.host).toBe('checkout.paycom.uz');
  expect(
    Buffer.from(decodeURIComponent(payme.pathname.slice(1)), 'base64').toString('utf8'),
  ).toContain(`m=e2e-merchant;ac.order_id=${o.no};a=${o.amount * 100};l=en;c=http`);
  const c = new URL((await card.getByTestId('pay-click').getAttribute('href'))!);
  expect(c.searchParams.get('transaction_param')).toBe(String(o.no));
  expect(c.searchParams.get('amount')).toBe(String(o.amount));

  // back from the payment page before the provider's callback: the page waits and updates itself
  await page.goto(`/en/plans/order/${o.no}`);
  await expect(page).toHaveURL(new RegExp(`/en/plans\\?order=${o.no}$`));
  await expect(page.getByTestId('order-status')).toContainText('Checking');
  const id = txId();
  const account = { order_id: o.no };
  await rpc(request, 'CreateTransaction', {
    id,
    time: Date.now(),
    amount: o.amount * 100,
    account,
  });
  await rpc(request, 'PerformTransaction', { id });
  await expect(page.getByTestId('order-status')).toContainText('Payment received', {
    timeout: 15_000,
  });
  await expect(page.getByTestId('my-subscriptions')).toBeVisible();

  await page.context().clearCookies();
  await login(page, 'admin@onlinemath.uz', 'en');
  await page.goto('/en/admin/payments');
  await expect(page.getByTestId('payments-table')).toContainText(email);
  await expect(page.getByTestId('provider-click')).toContainText('/api/payments/click');

  // a refund made in Click's cabinet is marked by hand
  const o2 = await newOrder(user.id);
  const base = { click_trans_id: clickId(), merchant_trans_id: o2.no, amount: o2.amount };
  const p2 = await click(request, { ...base, action: 0 });
  await click(request, { ...base, action: 1, merchant_prepare_id: p2.merchant_prepare_id });
  await page.reload();
  page.on('dialog', (d) => d.accept());
  const row = page.getByRole('row').filter({ hasText: base.click_trans_id });
  await row.getByTestId('refund').click();
  await expect(row).toContainText('refunded');
});

test('the buyer can withdraw an unpaid order', async ({ page }) => {
  const email = await registerStudent(page);
  const user = await db.user.findUniqueOrThrow({ where: { email } });
  await newOrder(user.id);
  await page.goto('/en/plans');
  await page.getByRole('button', { name: 'Withdraw' }).click();
  await expect(page.getByTestId('pending-subscriptions')).toBeHidden();
  await expect(page.getByTestId('subscribe-ai')).toBeEnabled();
});
