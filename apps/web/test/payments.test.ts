import { afterEach, describe, expect, it, vi } from 'vitest';
import { clickLink, paymeLink } from '../src/lib/payments/links';

const ENV = { ...process.env };
afterEach(() => {
  process.env = { ...ENV };
  vi.resetModules();
});

const PAYME = { PAYME_MERCHANT_ID: 'm1', PAYME_KEY: 'secret' };
const CLICK = { CLICK_SERVICE_ID: '1', CLICK_MERCHANT_ID: '2', CLICK_SECRET_KEY: 's' };

describe('online payments', () => {
  it('builds the payment page links (tiyin for Payme, so’m for Click)', () => {
    const o = { orderNo: 12, amount: 49_000, returnUrl: 'https://x.uz/uz/plans/order/12/a' };
    const p = new URL(paymeLink({ ...o, merchantId: 'm1', locale: 'uz' }));
    expect(p.host).toBe('checkout.paycom.uz');
    expect(Buffer.from(decodeURIComponent(p.pathname.slice(1)), 'base64').toString()).toBe(
      'm=m1;ac.order_id=12;a=4900000;l=uz;c=https://x.uz/uz/plans/order/12/a',
    );
    expect(p.pathname.slice(1)).toMatch(/^[A-Za-z0-9]+=*$/);
    expect(paymeLink({ ...o, merchantId: 'm1', locale: 'uz', test: true })).toContain(
      'https://test.paycom.uz/',
    );
    const c = new URL(clickLink({ ...o, serviceId: '1', merchantId: '2' }));
    expect(Object.fromEntries(c.searchParams)).toEqual({
      service_id: '1',
      merchant_id: '2',
      amount: '49000',
      transaction_param: '12',
      return_url: o.returnUrl,
    });
  });

  it('a provider is on only with all its keys, and then plans are never free of charge', async () => {
    Object.assign(process.env, { NODE_ENV: 'development', PAYMENT_PROVIDER: 'stub' });
    delete process.env.ALLOW_STUB_PAYMENTS;
    let m = await import('../src/lib/payments');
    expect(m.onlineProviders()).toEqual([]);
    expect(m.paymentMode()).toBe('instant');
    vi.resetModules();
    Object.assign(process.env, PAYME, { CLICK_SERVICE_ID: '1' });
    m = await import('../src/lib/payments');
    expect(m.onlineProviders()).toEqual(['payme']);
    expect(m.paymentMode()).toBe('manual');
    // without a card, transfers by hand are not offered next to online payment
    expect(m.manualOffered('')).toBe(false);
    expect(m.manualOffered('8600')).toBe(true);
  });

  it('refuses unsigned callbacks, also when the provider is off', async () => {
    const auth = (k: string) => `Basic ${Buffer.from(`Paycom:${k}`).toString('base64')}`;
    const call = JSON.stringify({ id: 1, method: 'CheckTransaction', params: { id: 'a' } });
    let p = await import('../src/lib/payments/payme');
    let c = await import('../src/lib/payments/click');
    expect(await p.handlePayme(call, auth(''))).toMatchObject({ error: { code: -32504 } });
    const form = {
      click_trans_id: '1',
      service_id: '1',
      merchant_trans_id: '1',
      amount: '1',
      action: '0',
      error: '0',
      sign_time: 't',
      sign_string: 'x',
    };
    expect(await c.handleClick(form)).toMatchObject({ error: -1 });
    vi.resetModules();
    Object.assign(process.env, PAYME, CLICK);
    p = await import('../src/lib/payments/payme');
    c = await import('../src/lib/payments/click');
    expect(await p.handlePayme(call, auth('wrong'))).toMatchObject({ error: { code: -32504 } });
    expect(await p.handlePayme(call, null)).toMatchObject({ error: { code: -32504 } });
    expect(await p.handlePayme('{', auth('secret'))).toMatchObject({ error: { code: -32700 } });
    expect(await p.handlePayme('null', auth('secret'))).toMatchObject({ error: { code: -32600 } });
    expect(
      await p.handlePayme('{"id":1,"method":"constructor","params":{}}', auth('secret')),
    ).toMatchObject({ error: { code: -32601 } });
    expect(await c.handleClick(form)).toMatchObject({ error: -1 });
    expect(await c.handleClick({ action: '0' })).toMatchObject({ error: -8 });
    const other = { ...form, service_id: '9' };
    expect(await c.handleClick({ ...other, sign_string: c.clickSign(other, 's') })).toMatchObject({
      error: -1,
    });
  });

  it('reads order numbers strictly', async () => {
    const { parseNo } = await import('../src/lib/payments/order');
    expect([parseNo('12'), parseNo(12), parseNo(' 7 ')]).toEqual([12, 12, 7]);
    for (const bad of ['', '0', '-1', '1.5', '1e3', '99999999999', null, undefined, {}, '1;2'])
      expect(parseNo(bad)).toBeNull();
  });
});
