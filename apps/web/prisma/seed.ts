import { PrismaClient, type Role } from '@prisma/client';
import { hashPassword } from '../src/lib/auth/password';
import { seedContent } from './seed-content';
import { seedPrograms } from './seed-programs';
import { seedProducts } from './seed-products';

const db = new PrismaClient();

export const DEMO_PASSWORD = 'demo12345';

async function seedUsers() {
  const hash = await hashPassword(DEMO_PASSWORD);
  const users: { email: string; name: string; role: Role; track?: string }[] = [
    { email: 'student@mathuz.dev', name: 'Aziza', role: 'student', track: 'sat' },
    { email: 'parent@mathuz.dev', name: 'Rustam', role: 'parent' },
    { email: 'teacher@mathuz.dev', name: 'Dilnoza', role: 'teacher' },
    { email: 'admin@mathuz.dev', name: 'Admin', role: 'admin' },
  ];
  for (const u of users) {
    await db.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        email: u.email,
        passwordHash: hash,
        profile: {
          create: {
            displayName: u.name,
            role: u.role,
            locale: 'uz',
            trackSlug: u.track,
            goal: u.track ? `${u.track}:750` : undefined,
            onboarded: true,
            birthYear: u.role === 'student' ? 2009 : 1985,
          },
        },
        subscription: { create: { tier: u.role === 'student' ? 'free' : 'pro' } },
      },
    });
  }
  const parent = await db.user.findUniqueOrThrow({ where: { email: 'parent@mathuz.dev' } });
  const student = await db.user.findUniqueOrThrow({ where: { email: 'student@mathuz.dev' } });
  await db.parentChild.upsert({
    where: { parentId_childId: { parentId: parent.id, childId: student.id } },
    update: {},
    create: { parentId: parent.id, childId: student.id },
  });
}

async function main() {
  const c = await seedContent(db);
  console.log(
    `Content: ${c.tracks} tracks, ${c.questions} questions, ${c.aiQuestions} AI questions`,
  );
  const pr = await seedPrograms(db);
  console.log(`Programs: ${pr.programs}, base links: ${pr.links}`);
  console.log(`Products: ${await seedProducts(db)}`);
  if (process.env.SEED_DEMO_USERS !== 'false') await seedUsers();
  else console.log('Skipping demo users (SEED_DEMO_USERS=false)');
  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
