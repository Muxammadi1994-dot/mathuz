import { expect, test } from '@playwright/test';
import { PrismaClient } from '@prisma/client';
import { login } from './helpers';

const db = new PrismaClient();
test.afterAll(() => db.$disconnect());

test('a plan about to end: the student and the parent see it and extend it with one tap', async ({
  page,
}) => {
  const student = await db.user.findUniqueOrThrow({ where: { email: 'student@onlinemath.uz' } });
  const product = await db.product.findUniqueOrThrow({ where: { slug: 'ai' } });
  await db.userProduct.updateMany({
    where: { userId: student.id, status: { in: ['active', 'pending'] } },
    data: { status: 'cancelled' },
  });
  const plan = await db.userProduct.create({
    data: {
      userId: student.id,
      productId: product.id,
      validUntil: new Date(Date.now() + 2 * 86_400_000),
      pricePaid: product.price,
    },
  });
  try {
    await login(page, 'parent@onlinemath.uz', 'en');
    await expect(page.getByTestId('renewal-notice').first()).toContainText('ends on');
    await page.context().clearCookies();
    await login(page, 'student@onlinemath.uz', 'en');
    await page.goto('/en/dashboard');
    const notice = page.getByTestId('renewal-notice');
    await expect(notice).toBeVisible();
    await page.getByTestId('renew').click();
    // with the development stub the plan is extended at once (otherwise the payment buttons open)
    await expect
      .poll(async () =>
        Math.round(
          ((
            await db.userProduct.findUniqueOrThrow({ where: { id: plan.id } })
          ).validUntil.getTime() -
            Date.now()) /
            86_400_000,
        ),
      )
      .toBe(32);
    await page.goto('/en/dashboard');
    await expect(notice).toHaveCount(0);
  } finally {
    await db.userProduct.updateMany({ where: { id: plan.id }, data: { status: 'cancelled' } });
    await db.subscription.updateMany({
      where: { userId: student.id },
      data: { tier: 'free', validUntil: null },
    });
  }
});
