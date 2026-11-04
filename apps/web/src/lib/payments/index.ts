import 'server-only';
import type { PlanTier } from '@prisma/client';
import { db } from '../db';
import { env } from '../env';

/** Payment provider abstraction (SPEC 9). Payme / Click integrations come later; `stub` works today. */
export interface CheckoutResult {
  /** Where to send the user (provider page, or back to the app for the stub). */
  redirectUrl: string;
  externalId: string;
}

export interface PaymentProvider {
  readonly id: 'stub' | 'payme' | 'click';
  createCheckout(userId: string, tier: PlanTier, returnUrl: string): Promise<CheckoutResult>;
  /** Verifies a provider callback and returns the activated subscription, if any. */
  handleWebhook(
    payload: unknown,
    headers: Headers,
  ): Promise<{ userId: string; tier: PlanTier } | null>;
}

export const PLAN_PRICES_UZS: Record<PlanTier, number> = {
  free: 0,
  plus: 49_000,
  pro: 99_000,
  center: 0,
};

/** Development stub: activates the plan immediately for 30 days. Never enable in production with real users. */
export class StubPaymentProvider implements PaymentProvider {
  readonly id = 'stub' as const;
  async createCheckout(userId: string, tier: PlanTier, returnUrl: string) {
    const externalId = `stub_${Date.now()}`;
    await activate(userId, tier, 'stub', externalId);
    return { redirectUrl: returnUrl, externalId };
  }
  async handleWebhook() {
    return null;
  }
}

class NotImplementedProvider implements PaymentProvider {
  constructor(readonly id: 'payme' | 'click') {}
  async createCheckout(): Promise<CheckoutResult> {
    throw new Error(`${this.id} integration is not implemented yet`);
  }
  async handleWebhook(): Promise<null> {
    throw new Error(`${this.id} integration is not implemented yet`);
  }
}

export async function activate(
  userId: string,
  tier: PlanTier,
  provider: string,
  externalId: string,
) {
  const validUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  await db.subscription.upsert({
    where: { userId },
    update: { tier, provider, externalId, validUntil },
    create: { userId, tier, provider, externalId, validUntil },
  });
}

/**
 * How plans are paid for right now. The instant stub never runs in production unless explicitly allowed:
 * otherwise anyone could give themselves a paid plan.
 */
export function paymentMode(): 'instant' | 'manual' | 'payme' | 'click' {
  const e = env();
  if (e.PAYMENT_PROVIDER === 'stub')
    return e.NODE_ENV === 'production' && e.ALLOW_STUB_PAYMENTS !== 'true' ? 'manual' : 'instant';
  return e.PAYMENT_PROVIDER;
}

export function paymentProvider(): PaymentProvider {
  const m = paymentMode();
  if (m === 'instant') return new StubPaymentProvider();
  if (m === 'manual') throw new Error('manual payments go through /plans');
  return new NotImplementedProvider(m);
}
