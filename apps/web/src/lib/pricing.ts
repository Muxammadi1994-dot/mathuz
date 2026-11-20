/**
 * Discounts on plans: admin promo codes and the invited-friend discount. Pure rules — the database side is
 * in services/subscriptions.ts.
 */

/** A friend who signed up with an invite link gets this much off their first paid plan. */
export const INVITE_PERCENT = 10;
/** The inviter gets these free days when that friend's first paid plan is confirmed. */
export const REFERRAL_DAYS = 7;
/** Marks the invite discount in user_products.promo_code. */
export const INVITE_CODE = 'INVITE';

export type PromoRule = {
  code: string;
  percent: number;
  maxUses: number | null;
  uses: number;
  validUntil: Date | null;
  products: string[];
  active: boolean;
};

export type PromoProblem = 'unknown' | 'inactive' | 'expired' | 'used_up' | 'not_for_product';

export const normalizeCode = (code: string) =>
  code
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 32);

/** Why a promo code cannot be used for this product now, or null if it can. */
export function promoProblem(
  p: PromoRule | null,
  productSlug: string,
  now = new Date(),
): PromoProblem | null {
  if (!p) return 'unknown';
  if (!p.active) return 'inactive';
  if (p.validUntil && p.validUntil.getTime() <= now.getTime()) return 'expired';
  if (p.maxUses !== null && p.uses >= p.maxUses) return 'used_up';
  if (p.products.length && !p.products.includes(productSlug)) return 'not_for_product';
  return null;
}

/** Price after a percentage off, rounded to 100 so'm (never below 0). */
export function discounted(price: number, percent: number): number {
  const p = Math.min(100, Math.max(0, percent));
  return Math.max(0, Math.round((price * (100 - p)) / 100 / 100) * 100);
}
