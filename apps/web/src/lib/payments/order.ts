import 'server-only';
import type { Payment, Prisma } from '@prisma/client';
import { db } from '../db';
import { env } from '../env';
import { PERIOD_DAYS } from '../booking';
import { grantIn, syncTier } from '../services/subscriptions';
import { onlineProviders, type OnlineProvider } from './index';
import { clickLink, paymeLink } from './links';

type Tx = Prisma.TransactionClient;

/** Payment.state (Payme's numbers, used for Click too). */
export const CREATED = 1;
export const PAID = 2;
export const CANCELLED = -1;
export const REFUNDED = -2;

/** "123" → 123; anything that cannot be an order number → null. */
export function parseNo(v: unknown): number | null {
  const s = typeof v === 'number' ? String(v) : typeof v === 'string' ? v.trim() : '';
  return /^[1-9]\d{0,8}$/.test(s) ? Number(s) : null;
}

export interface OpenOrder {
  orderNo: number;
  userId: string;
  productId: string;
  trackSlug: string | null;
  promoCode: string | null;
  amount: number;
  title: Prisma.JsonValue;
}

/**
 * An order still waiting for payment. `lock` holds its row until the transaction ends, so two providers (or a
 * provider and the administrator) cannot take the same order at once.
 */
export async function openOrder(
  orderNo: number | null,
  tx: Tx = db,
  lock = false,
): Promise<OpenOrder | null> {
  if (orderNo === null) return null;
  if (lock) await tx.$queryRaw`select id from user_products where order_no = ${orderNo} for update`;
  const o = await tx.userProduct.findFirst({
    where: { orderNo, status: 'pending' },
    include: { product: { select: { price: true, title: true } } },
  });
  if (!o) return null;
  const amount = o.pricePaid ?? o.product.price;
  // a free order (100% promo code) has nothing to pay online
  if (amount <= 0) return null;
  return {
    orderNo,
    userId: o.userId,
    productId: o.productId,
    trackSlug: o.trackSlug,
    promoCode: o.promoCode,
    amount,
    title: o.product.title,
  };
}

/** Locks a transaction row and reads it: every state change goes through here. */
export async function lockedPayment(tx: Tx, provider: OnlineProvider, externalId: string) {
  await tx.$queryRaw`select id from payments where provider = ${provider} and external_id = ${externalId} for update`;
  return tx.payment.findUnique({ where: { provider_externalId: { provider, externalId } } });
}

/**
 * The money is in: the order becomes an active plan. All or nothing with the caller's transaction. Returns null
 * when the order is no longer there (paid another way, withdrawn): the provider must then give the money back.
 */
export async function settle(tx: Tx, p: Payment, now = new Date()): Promise<Payment | null> {
  if (!p.userId) return null;
  const taken = await tx.userProduct.deleteMany({
    where: { orderNo: p.orderNo, userId: p.userId, status: 'pending' },
  });
  if (taken.count !== 1) return null;
  const product = await tx.product.findUniqueOrThrow({ where: { id: p.productId } });
  const up = await grantIn(tx, p.userId, product, p.trackSlug, {
    price: p.amount,
    promoCode: p.promoCode,
    provider: p.provider,
  });
  return tx.payment.update({
    where: { id: p.id },
    data: { state: PAID, performedAt: now, grantedId: up.id },
  });
}

/** Cancels a transaction; a paid one is a refund, and the period it bought is taken back. */
export async function reverse(tx: Tx, p: Payment, reason: number | null, now = new Date()) {
  if (p.state === PAID && p.grantedId) {
    const up = await tx.userProduct.findUnique({
      where: { id: p.grantedId },
      include: { product: { select: { lessonsPerPeriod: true } } },
    });
    if (up) {
      const validUntil = new Date(up.validUntil.getTime() - PERIOD_DAYS * 86_400_000);
      await tx.userProduct.update({
        where: { id: up.id },
        data: {
          validUntil,
          lessonsLeft: Math.max(0, up.lessonsLeft - up.product.lessonsPerPeriod),
          ...(up.status === 'active' && validUntil <= now ? { status: 'refunded' } : {}),
        },
      });
      await syncTier(up.userId, tx);
    }
  }
  return tx.payment.update({
    where: { id: p.id },
    data: { state: p.state === PAID ? REFUNDED : CANCELLED, reason, cancelledAt: now },
  });
}

/** The payment buttons of an order. */
export function payLinks(
  o: { orderNo: number; amount: number },
  locale: string,
  returnUrl: string,
) {
  if (o.amount <= 0) return [];
  const e = env();
  const base = { ...o, returnUrl };
  return onlineProviders().map((provider) => ({
    provider,
    href:
      provider === 'payme'
        ? paymeLink({
            ...base,
            locale,
            merchantId: e.PAYME_MERCHANT_ID!,
            test: e.PAYME_TEST === 'true',
          })
        : clickLink({ ...base, serviceId: e.CLICK_SERVICE_ID!, merchantId: e.CLICK_MERCHANT_ID! }),
  }));
}

/** What the buyer sees after coming back from the payment page. */
export async function orderStatus(userId: string, orderNo: number | null) {
  if (orderNo === null) return null;
  const paid = await db.payment.findFirst({ where: { orderNo, userId, state: PAID } });
  if (paid) return 'paid' as const;
  const open = await db.userProduct.findFirst({
    where: { orderNo, userId, status: 'pending' },
    select: { id: true },
  });
  return open ? ('waiting' as const) : null;
}

/** Click tells nothing about refunds made in its cabinet: the administrator marks them here. */
export async function markRefunded(id: string) {
  await db.$transaction(async (tx) => {
    await tx.$queryRaw`select id from payments where id = ${id} for update`;
    const p = await tx.payment.findUniqueOrThrow({ where: { id } });
    if (p.provider === 'click' && p.state === PAID) await reverse(tx, p, null);
  });
}
