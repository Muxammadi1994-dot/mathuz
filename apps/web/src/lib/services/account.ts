import 'server-only';
import { db } from '../db';
import { verifyPassword } from '../auth/password';

/**
 * "Delete my account" (data protection): the account and everything that belongs only to it are removed.
 * When other people's records still point to it (a teacher's groups, a booked live lesson…), the account is
 * anonymised instead: personal data, conversations with the AI, boards and proofs are erased and it can no
 * longer sign in.
 */
export async function deleteAccount(
  userId: string,
  password: string,
): Promise<'deleted' | 'anonymised' | 'wrong_password'> {
  const u = await db.user.findUniqueOrThrow({ where: { id: userId } });
  if (u.passwordHash && !(await verifyPassword(password, u.passwordHash))) return 'wrong_password';
  try {
    await db.user.delete({ where: { id: userId } });
    return 'deleted';
  } catch {
    await db.$transaction([
      db.aiConversation.deleteMany({ where: { userId } }),
      db.whiteboard.deleteMany({ where: { userId } }),
      db.proofAttempt.deleteMany({ where: { userId } }),
      db.learningNote.deleteMany({ where: { userId } }),
      db.profile.updateMany({
        where: { userId },
        data: { displayName: '—', birthYear: null },
      }),
      db.user.update({
        where: { id: userId },
        data: {
          email: null,
          username: null,
          authId: null,
          passwordHash: null,
          sessionVersion: { increment: 1 },
        },
      }),
    ]);
    return 'anonymised';
  }
}
