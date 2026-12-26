import 'server-only';
import type { PlanTier } from '@prisma/client';
import { db } from '../db';
import { env } from '../env';

export type OnlineProvider = 'payme' | 'click';
export const PROVIDER_NAMES: Record<OnlineProvider, string> = { payme: 'Payme', click: 'Click' };

/** Providers with all their keys in the environment: their button is shown and their callbacks are answered. */
export function onlineProviders(): OnlineProvider[] {
  const e = env();
  return [
    e.PAYME_MERCHANT_ID && e.PAYME_KEY && ('payme' as const),
    e.CLICK_SERVICE_ID && e.CLICK_MERCHANT_ID && e.CLICK_SECRET_KEY && ('click' as const),
  ].filter((x): x is OnlineProvider => !!x);
}

/**
 * instant — the development stub: a plan is on at once. manual — a plan is an order: Payme / Click switch it on
 * when the money arrives, or an administrator confirms a card transfer. The stub never runs in production
 * unless explicitly allowed: otherwise anyone could give themselves a paid plan.
 */
export function paymentMode(): 'instant' | 'manual' {
  const e = env();
  if (e.PAYMENT_PROVIDER !== 'stub') return 'manual';
  if (e.ALLOW_STUB_PAYMENTS === 'true') return 'instant';
  return e.NODE_ENV === 'production' || onlineProviders().length ? 'manual' : 'instant';
}

/** Card transfers confirmed by hand are offered when there is a card for them, or no online payment at all. */
export const manualOffered = (card: string) => !!card || !onlineProviders().length;

/** Development stub: a tier for 30 days without a product (profile page). */
export async function activateStubTier(userId: string, tier: PlanTier) {
  if (paymentMode() !== 'instant') throw new Error('stub payments are off');
  const data = {
    tier,
    provider: 'stub',
    externalId: `stub_${Date.now()}`,
    validUntil: new Date(Date.now() + 30 * 86_400_000),
  };
  await db.subscription.upsert({
    where: { userId },
    update: data,
    create: { userId, ...data },
  });
}
