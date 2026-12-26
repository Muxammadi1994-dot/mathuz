import { recordError } from '../errors';
import 'server-only';
import { createHash, timingSafeEqual } from 'node:crypto';
import { db } from '../db';
import { env } from '../env';
import { onlineProviders } from './index';
import { CREATED, PAID, lockedPayment, openOrder, parseNo, reverse, settle } from './order';

/**
 * Click SHOP API: Click posts a form twice — Prepare (action 0, may this order be paid?) and Complete (action 1,
 * the money is taken, or `error` < 0 when it failed). Every request is signed with the secret key.
 */
export type ClickForm = Record<string, string>;

const NOTES = {
  0: 'Success',
  [-1]: 'SIGN CHECK FAILED!',
  [-2]: 'Incorrect parameter amount',
  [-3]: 'Action not found',
  [-4]: 'Already paid',
  [-5]: 'User does not exist',
  [-6]: 'Transaction does not exist',
  [-7]: 'Failed to update user',
  [-8]: 'Error in request from click',
  [-9]: 'Transaction cancelled',
} as const;
type Code = keyof typeof NOTES;

/** The amount is signed exactly as Click wrote it, so the fields stay strings. */
export function clickSign(f: ClickForm, secret: string): string {
  return createHash('md5')
    .update(
      [
        f.click_trans_id,
        f.service_id,
        secret,
        f.merchant_trans_id,
        f.action === '1' ? f.merchant_prepare_id : '',
        f.amount,
        f.action,
        f.sign_time,
      ].join(''),
    )
    .digest('hex');
}

const equal = (a: string, b: string) =>
  a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

const FIELDS = [
  'click_trans_id',
  'service_id',
  'merchant_trans_id',
  'amount',
  'action',
  'error',
  'sign_time',
  'sign_string',
];

type Reply = { code: Code; no?: number };
const amountIs = (sent: string, amount: number) => Math.abs(Number(sent) - amount) <= 0.01;

async function prepare(f: ClickForm): Promise<Reply> {
  const id = f.click_trans_id!;
  const orderNo = parseNo(f.merchant_trans_id);
  return db.$transaction(async (tx): Promise<Reply> => {
    const found = await lockedPayment(tx, 'click', id);
    if (found)
      return {
        code: found.state === CREATED ? 0 : found.state === PAID ? -4 : -9,
        no: found.no,
      };
    const order = await openOrder(orderNo, tx, true);
    if (!order) {
      const paid =
        orderNo !== null && (await tx.payment.findFirst({ where: { orderNo, state: PAID } }));
      return { code: paid ? -4 : -5 };
    }
    if (!amountIs(f.amount!, order.amount)) return { code: -2 };
    const p = await tx.payment.create({
      data: {
        provider: 'click',
        externalId: id,
        orderNo: order.orderNo,
        userId: order.userId,
        productId: order.productId,
        trackSlug: order.trackSlug,
        promoCode: order.promoCode,
        amount: order.amount,
        providerTime: BigInt(Date.now()),
      },
    });
    return { code: 0, no: p.no };
  });
}

async function complete(f: ClickForm): Promise<Reply> {
  return db.$transaction(async (tx): Promise<Reply> => {
    const p = await lockedPayment(tx, 'click', f.click_trans_id!);
    if (!p || p.no !== parseNo(f.merchant_prepare_id) || p.orderNo !== parseNo(f.merchant_trans_id))
      return { code: -6 };
    const no = p.no;
    if (p.state === PAID) return { code: -4, no };
    if (p.state !== CREATED) return { code: -9, no };
    // Click could not take the money
    if (Number(f.error) < 0) {
      await reverse(tx, p, Number(f.error));
      return { code: -9, no };
    }
    if (!amountIs(f.amount!, p.amount)) return { code: -2, no };
    if (await settle(tx, p)) return { code: 0, no };
    // the order was paid another way or withdrawn meanwhile: Click returns the money
    await reverse(tx, p, null);
    return { code: -9, no };
  });
}

export async function handleClick(f: ClickForm) {
  const prepareStep = f.action !== '1';
  const answer = ({ code, no }: Reply) => ({
    click_trans_id: f.click_trans_id ?? '',
    merchant_trans_id: f.merchant_trans_id ?? '',
    [prepareStep ? 'merchant_prepare_id' : 'merchant_confirm_id']: no ?? null,
    error: code,
    error_note: NOTES[code],
  });
  const e = env();
  if (
    FIELDS.some((k) => typeof f[k] !== 'string') ||
    (!prepareStep && typeof f.merchant_prepare_id !== 'string') ||
    !/^\d{1,30}$/.test(f.click_trans_id!)
  )
    return answer({ code: -8 });
  if (
    !onlineProviders().includes('click') ||
    f.service_id !== e.CLICK_SERVICE_ID ||
    !equal(clickSign(f, e.CLICK_SECRET_KEY!), f.sign_string!.toLowerCase())
  )
    return answer({ code: -1 });
  if (f.action !== '0' && f.action !== '1') return answer({ code: -3 });
  try {
    return answer(await (prepareStep ? prepare(f) : complete(f)));
  } catch (err) {
    console.error('click callback failed', err);
    await recordError({ source: 'server', error: err, path: '/api/payments/click' });
    return answer({ code: -7 });
  }
}
