import { recordError } from '../errors';
import 'server-only';
import { createHash, timingSafeEqual } from 'node:crypto';
import type { Payment, Prisma } from '@prisma/client';
import { db } from '../db';
import { env } from '../env';
import { loc } from '../utils';
import { onlineProviders } from './index';
import {
  CANCELLED,
  CREATED,
  PAID,
  REFUNDED,
  lockedPayment,
  openOrder,
  parseNo,
  reverse,
  settle,
  type OpenOrder,
} from './order';

/**
 * Payme Merchant API: Payme calls us (JSON-RPC over POST, always answered with HTTP 200). Amounts are in tiyin,
 * times in milliseconds. A transaction is created (1), performed (2) or cancelled (-1 before, -2 after).
 */
const TIMEOUT_MS = 43_200_000; // 12 hours to finish a created transaction
const REASON_TIMEOUT = 4;

type Text = { uz: string; ru: string; en: string };
class RpcError extends Error {
  constructor(
    readonly code: number,
    readonly text: Text,
    readonly data?: string,
  ) {
    super(text.en);
  }
}
const same = (en: string): Text => ({ uz: en, ru: en, en });
const NO_ORDER = () =>
  new RpcError(
    -31050,
    {
      uz: "Buyurtma topilmadi yoki to'langan",
      ru: 'Заказ не найден или уже оплачен',
      en: 'Order not found or already paid',
    },
    'order_id',
  );
const BUSY = () =>
  new RpcError(
    -31099,
    {
      uz: "Bu buyurtma uchun boshqa to'lov bajarilmoqda",
      ru: 'По этому заказу уже выполняется другая оплата',
      en: 'Another payment for this order is in progress',
    },
    'order_id',
  );
const WRONG_AMOUNT = () =>
  new RpcError(-31001, {
    uz: "Summa noto'g'ri",
    ru: 'Неверная сумма',
    en: 'Wrong amount',
  });
const NO_TRANSACTION = () =>
  new RpcError(-31003, {
    uz: 'Tranzaksiya topilmadi',
    ru: 'Транзакция не найдена',
    en: 'Transaction not found',
  });
const CANNOT = () =>
  new RpcError(-31008, {
    uz: "Amalni bajarib bo'lmaydi",
    ru: 'Невозможно выполнить операцию',
    en: 'Could not perform this operation',
  });

const digest = (s: string) => createHash('sha256').update(s).digest();

/** HTTP Basic with the login "Paycom" and the cash desk's key. */
export function paymeAuthorized(header: string | null, key: string): boolean {
  const m = /^\s*Basic\s+(\S+)\s*$/i.exec(header ?? '');
  if (!m || !key) return false;
  return timingSafeEqual(
    digest(Buffer.from(m[1]!, 'base64').toString('utf8')),
    digest(`Paycom:${key}`),
  );
}

type Params = Record<string, unknown>;
const ms = (d: Date | null) => d?.getTime() ?? 0;

const view = (p: Payment) => ({
  create_time: ms(p.createdAt),
  perform_time: ms(p.performedAt),
  cancel_time: ms(p.cancelledAt),
  transaction: String(p.no),
  state: p.state,
  reason: p.reason,
});

const transactionId = (params: Params) => {
  if (typeof params.id !== 'string' || !params.id || params.id.length > 64) throw NO_TRANSACTION();
  return params.id;
};

function assertPayable(order: OpenOrder | null, params: Params): asserts order is OpenOrder {
  if (!order) throw NO_ORDER();
  if (params.amount !== order.amount * 100) throw WRONG_AMOUNT();
}
const accountNo = (params: Params) =>
  parseNo((params.account as { order_id?: unknown } | null | undefined)?.order_id);

/** Receipt data for the tax office; sent once the tax code (IKPU) of the service is set. */
function receipt(order: OpenOrder) {
  const e = env();
  if (!e.PAYME_IKPU || !e.PAYME_PACKAGE_CODE) return {};
  return {
    detail: {
      receipt_type: 0,
      items: [
        {
          title: loc(order.title as never, 'uz'),
          price: order.amount * 100,
          count: 1,
          code: e.PAYME_IKPU,
          package_code: e.PAYME_PACKAGE_CODE,
          vat_percent: e.PAYME_VAT_PERCENT,
        },
      ],
    },
  };
}

const activeForOrder = (orderNo: number, tx: Pick<typeof db, 'payment'> = db) =>
  tx.payment.findFirst({
    where: { orderNo, provider: 'payme', state: CREATED },
    orderBy: { createdAt: 'desc' },
  });
const expired = (p: Payment, now: Date) => now.getTime() - ms(p.createdAt) > TIMEOUT_MS;

async function checkPerform(params: Params, now: Date) {
  const order = await openOrder(accountNo(params));
  assertPayable(order, params);
  const active = await activeForOrder(order.orderNo);
  if (active && !expired(active, now)) throw BUSY();
  return { allow: true, ...receipt(order) };
}

async function create(params: Params, now: Date) {
  const id = transactionId(params);
  const time = Number(params.time);
  const made = (p: Payment) => ({
    create_time: ms(p.createdAt),
    transaction: String(p.no),
    state: p.state,
  });
  // an error is returned, not thrown, where the transaction must still be saved (a timed-out one is cancelled)
  const run = () =>
    db.$transaction(async (tx) => {
      const found = await lockedPayment(tx, 'payme', id);
      if (found) {
        if (found.state !== CREATED) return CANNOT();
        if (expired(found, now)) {
          await reverse(tx, found, REASON_TIMEOUT, now);
          return CANNOT();
        }
        return made(found);
      }
      const order = await openOrder(accountNo(params), tx, true);
      assertPayable(order, params);
      if (!Number.isFinite(time) || now.getTime() - time >= TIMEOUT_MS) throw CANNOT();
      const active = await activeForOrder(order.orderNo, tx);
      if (active) {
        if (!expired(active, now)) throw BUSY();
        await reverse(tx, active, REASON_TIMEOUT, now);
      }
      return made(
        await tx.payment.create({
          data: {
            provider: 'payme',
            externalId: id,
            orderNo: order.orderNo,
            userId: order.userId,
            productId: order.productId,
            trackSlug: order.trackSlug,
            promoCode: order.promoCode,
            amount: order.amount,
            providerTime: BigInt(Math.trunc(time)),
            createdAt: now,
          },
        }),
      );
    });
  const r = await run();
  if (r instanceof RpcError) throw r;
  return r;
}

async function perform(params: Params, now: Date) {
  const id = transactionId(params);
  const r = await db.$transaction(async (tx) => {
    const p = await lockedPayment(tx, 'payme', id);
    if (!p) return NO_TRANSACTION();
    if (p.state === PAID) return p;
    if (p.state !== CREATED) return CANNOT();
    if (expired(p, now)) {
      await reverse(tx, p, REASON_TIMEOUT, now);
      return CANNOT();
    }
    return (await settle(tx, p, now)) ?? CANNOT();
  });
  if (r instanceof RpcError) throw r;
  return { transaction: String(r.no), perform_time: ms(r.performedAt), state: r.state };
}

async function cancel(params: Params, now: Date) {
  const id = transactionId(params);
  const reason = Number.isInteger(params.reason) ? (params.reason as number) : null;
  const p = await db.$transaction(async (tx) => {
    const found = await lockedPayment(tx, 'payme', id);
    if (!found || found.state === CANCELLED || found.state === REFUNDED) return found;
    return reverse(tx, found, reason, now);
  });
  if (!p) throw NO_TRANSACTION();
  return { transaction: String(p.no), cancel_time: ms(p.cancelledAt), state: p.state };
}

async function check(params: Params) {
  const p = await db.payment.findUnique({
    where: { provider_externalId: { provider: 'payme', externalId: transactionId(params) } },
  });
  if (!p) throw NO_TRANSACTION();
  return view(p);
}

async function statement(params: Params) {
  const [from, to] = [Number(params.from), Number(params.to)];
  if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to))
    throw new RpcError(-32600, same('from and to are required'));
  const rows = await db.payment.findMany({
    where: { provider: 'payme', providerTime: { gte: BigInt(from), lte: BigInt(to) } },
    orderBy: { providerTime: 'asc' },
  });
  return {
    transactions: rows.map((p) => ({
      id: p.externalId,
      time: Number(p.providerTime),
      amount: p.amount * 100,
      account: { order_id: String(p.orderNo) },
      ...view(p),
    })),
  };
}

/** The tax receipt of a payment or of its refund; kept for accounting. */
async function setFiscalData(params: Params) {
  const id = transactionId(params);
  const { type, fiscal_data: data } = params;
  if ((type !== 'PERFORM' && type !== 'CANCEL') || !data || typeof data !== 'object')
    throw new RpcError(-32602, same('Invalid params'));
  await db.$transaction(async (tx) => {
    const p = await lockedPayment(tx, 'payme', id);
    if (!p) throw new RpcError(-32001, same('Transaction not found'));
    const fiscal = { ...(p.fiscal as Prisma.JsonObject | null), [type]: data as Prisma.JsonObject };
    await tx.payment.update({ where: { id: p.id }, data: { fiscal } });
  });
  return { success: true };
}

const METHODS: Record<string, (params: Params, now: Date) => Promise<unknown>> = {
  CheckPerformTransaction: checkPerform,
  CreateTransaction: create,
  PerformTransaction: perform,
  CancelTransaction: cancel,
  CheckTransaction: check,
  GetStatement: statement,
  SetFiscalData: setFiscalData,
};

/** One JSON-RPC call; the result is the response body. */
export async function handlePayme(raw: string, auth: string | null, now = new Date()) {
  let id: unknown = null;
  try {
    let body: { id?: unknown; method?: unknown; params?: unknown } | null = null;
    let broken = false;
    try {
      body = JSON.parse(raw);
    } catch {
      broken = true;
    }
    id = body?.id ?? null;
    if (!onlineProviders().includes('payme') || !paymeAuthorized(auth, env().PAYME_KEY ?? ''))
      throw new RpcError(-32504, same('Insufficient privileges'));
    if (broken) throw new RpcError(-32700, same('Parse error'));
    if (!body || typeof body.method !== 'string' || !body.params || typeof body.params !== 'object')
      throw new RpcError(-32600, same('Invalid request'));
    const method = Object.hasOwn(METHODS, body.method) ? METHODS[body.method] : undefined;
    if (!method) throw new RpcError(-32601, same('Method not found'), body.method);
    return { jsonrpc: '2.0', id, result: await method(body.params as Params, now) };
  } catch (e) {
    if (!(e instanceof RpcError)) {
      console.error('payme callback failed', e);
      await recordError({ source: 'server', error: e, path: '/api/payments/payme' });
    }
    const err = e instanceof RpcError ? e : new RpcError(-32400, same('Internal error'));
    return {
      jsonrpc: '2.0',
      id,
      error: { code: err.code, message: err.text, ...(err.data ? { data: err.data } : {}) },
    };
  }
}
