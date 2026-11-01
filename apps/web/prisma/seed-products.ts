import type { PlanTier, PrismaClient } from '@prisma/client';

const L = (uz: string, ru: string, en: string) => ({ uz, ru, en });

/** Default products (SPEC-3 §4). Prices are starting points — the admin edits them; seed never overwrites edits. */
export const DEFAULT_PRODUCTS: {
  slug: string;
  title: ReturnType<typeof L>;
  description: ReturnType<typeof L>;
  mode: string;
  tier: PlanTier;
  lessonsPerPeriod: number;
  groupSizeMax?: number;
  price: number;
}[] = [
  {
    slug: 'self',
    mode: 'self',
    tier: 'free',
    lessonsPerPeriod: 0,
    price: 0,
    title: L('Mustaqil o‘rganish', 'Самостоятельное обучение', 'Self-study'),
    description: L(
      'Bilim bazasi, mashqlar, kunlik reja, oyiga 1 mock',
      'База знаний, практика, ежедневный план, 1 пробник в месяц',
      'Knowledge base, practice, daily plan, 1 mock a month',
    ),
  },
  {
    slug: 'ai',
    mode: 'ai',
    tier: 'plus',
    lessonsPerPeriod: 0,
    price: 99_000,
    title: L('AI o‘qituvchi', 'AI-учитель', 'AI teacher'),
    description: L(
      'Ovozli AI darslar doskada, AI repetitor, kitob kurslari, oyiga 4 mock',
      'Озвученные AI-уроки на доске, AI-репетитор, курсы по книгам, 4 пробника',
      'Voiced AI board lessons, AI tutor, book courses, 4 mocks a month',
    ),
  },
  {
    slug: 'group',
    mode: 'group',
    tier: 'plus',
    lessonsPerPeriod: 8,
    price: 249_000,
    title: L('Guruh darslari', 'Групповые занятия', 'Group classes'),
    description: L(
      'Oyiga 8 ta jonli guruh darsi + AI o‘qituvchi',
      '8 живых групповых занятий в месяц + AI-учитель',
      '8 live group classes a month + AI teacher',
    ),
  },
  {
    slug: 'small-group',
    mode: 'small_group',
    tier: 'pro',
    lessonsPerPeriod: 8,
    groupSizeMax: 6,
    price: 449_000,
    title: L('Kichik guruh (3–6)', 'Мини-группа (3–6)', 'Small group (3–6)'),
    description: L(
      'Oyiga 8 ta dars 3–6 kishilik guruhda + AI o‘qituvchi (pro)',
      '8 занятий в мини-группе 3–6 человек + AI-учитель (pro)',
      '8 lessons in a group of 3–6 + AI teacher (pro)',
    ),
  },
  {
    slug: 'individual',
    mode: 'individual',
    tier: 'pro',
    lessonsPerPeriod: 8,
    price: 899_000,
    title: L('Individual darslar', 'Индивидуальные занятия', 'Individual lessons'),
    description: L(
      'Oyiga 8 ta yakkama-yakka dars o‘qituvchi bilan + AI o‘qituvchi (pro)',
      '8 индивидуальных занятий с учителем + AI-учитель (pro)',
      '8 one-to-one lessons with a teacher + AI teacher (pro)',
    ),
  },
];

export async function seedProducts(db: PrismaClient) {
  for (const [i, p] of DEFAULT_PRODUCTS.entries())
    await db.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...p, order: i, programs: [], groupSizeMax: p.groupSizeMax ?? null },
    });
  return DEFAULT_PRODUCTS.length;
}
