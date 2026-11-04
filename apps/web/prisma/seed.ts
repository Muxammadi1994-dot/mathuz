import { PrismaClient, type Role } from '@prisma/client';
import { hashPassword } from '../src/lib/auth/password';
import { seedContent } from './seed-content';
import { seedPrograms } from './seed-programs';
import { seedProducts } from './seed-products';
import { seedProofs } from './seed-proofs';
import { seedGolden } from './seed-golden';

const db = new PrismaClient();

export const DEMO_PASSWORD = 'demo12345';

/** Brand rename (MathUz → OnlineMath): move the old demo accounts to the new e-mails, keeping their data. */
async function renameOldDemoUsers() {
  for (const r of ['student', 'parent', 'teacher', 'admin']) {
    const old = await db.user.findUnique({ where: { email: `${r}@mathuz.dev` } });
    const taken = await db.user.findUnique({ where: { email: `${r}@onlinemath.uz` } });
    if (old && !taken)
      await db.user.update({ where: { id: old.id }, data: { email: `${r}@onlinemath.uz` } });
  }
}

async function seedUsers() {
  await renameOldDemoUsers();
  const hash = await hashPassword(DEMO_PASSWORD);
  const users: { email: string; name: string; role: Role; track?: string }[] = [
    { email: 'student@onlinemath.uz', name: 'Aziza', role: 'student', track: 'sat' },
    { email: 'parent@onlinemath.uz', name: 'Rustam', role: 'parent' },
    { email: 'teacher@onlinemath.uz', name: 'Dilnoza', role: 'teacher' },
    { email: 'admin@onlinemath.uz', name: 'Admin', role: 'admin' },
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
  const parent = await db.user.findUniqueOrThrow({ where: { email: 'parent@onlinemath.uz' } });
  const student = await db.user.findUniqueOrThrow({ where: { email: 'student@onlinemath.uz' } });
  // the demo student already has a goal (program) — as if onboarding was completed
  await db.programEnrollment.upsert({
    where: { userId_trackSlug: { userId: student.id, trackSlug: 'sat' } },
    update: {},
    create: { userId: student.id, trackSlug: 'sat' },
  });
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
  console.log(`Golden lessons: ${await seedGolden(db)}`);
  console.log(`Proof tasks: ${await seedProofs(db)}`);
  // demo accounts with a public password: only on demo/test installations
  if (process.env.SEED_DEMO_USERS === 'true') await seedUsers();
  else console.log('Skipping demo users (set SEED_DEMO_USERS=true to create them)');
  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
