/** Links to the providers' payment pages. Pure: no environment, no database. */

export interface OrderLink {
  orderNo: number;
  /** UZS */
  amount: number;
  returnUrl: string;
}

/**
 * Payme: the parameters are joined with ";" and base64-encoded; the amount is in tiyin. The return address must
 * have no "?": it can turn into a "/" in base64, which breaks the link.
 */
export function paymeLink(
  o: OrderLink & { merchantId: string; locale: string; test?: boolean },
): string {
  const q = [
    `m=${o.merchantId}`,
    `ac.order_id=${o.orderNo}`,
    `a=${o.amount * 100}`,
    `l=${o.locale}`,
    `c=${o.returnUrl}`,
  ].join(';');
  const host = o.test ? 'https://test.paycom.uz' : 'https://checkout.paycom.uz';
  return `${host}/${Buffer.from(q, 'utf8').toString('base64')}`;
}

/** Click: ordinary query parameters, the amount in so'm. */
export function clickLink(o: OrderLink & { serviceId: string; merchantId: string }): string {
  const q = new URLSearchParams({
    service_id: o.serviceId,
    merchant_id: o.merchantId,
    amount: String(o.amount),
    transaction_param: String(o.orderNo),
    return_url: o.returnUrl,
  });
  return `https://my.click.uz/services/pay?${q}`;
}
