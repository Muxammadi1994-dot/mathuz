import type { Prisma, PrismaClient } from '@prisma/client';
import { PROOF_TASKS, proofMaxPoints } from '@mathuz/content';

/** The "prove that…" bank (packages/content/src/proofs) → proof_tasks; tasks of unknown concepts are skipped. */
export async function seedProofs(db: PrismaClient) {
  const known = new Set(
    (
      await db.skill.findMany({
        where: { id: { in: PROOF_TASKS.map((t) => t.skillId) } },
        select: { id: true },
      })
    ).map((s) => s.id),
  );
  let n = 0;
  for (const t of PROOF_TASKS) {
    if (!known.has(t.skillId)) continue;
    const data = {
      skillId: t.skillId,
      grade: t.grade,
      difficulty: t.difficulty,
      method: t.method,
      maxPoints: proofMaxPoints(t),
      content: {
        statement: t.statement,
        figure: t.figure ?? null,
        rubric: t.rubric,
        modelProof: t.modelProof,
        hints: t.hints,
      } as unknown as Prisma.InputJsonValue,
    };
    await db.proofTask.upsert({ where: { id: t.id }, update: data, create: { id: t.id, ...data } });
    n++;
  }
  return n;
}
