import 'server-only';
import { randomBytes } from 'node:crypto';
import { db } from '../db';
import { env } from '../env';

/** Letters and digits that cannot be mixed up when read aloud or typed (no 0/O, 1/I/L). */
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function newCode(len = 7) {
  const b = randomBytes(len);
  return Array.from(b, (x) => ALPHABET[x % ALPHABET.length]).join('');
}

/** The student's own invite code (made the first time it is needed). */
export async function referralCode(userId: string) {
  const p = await db.profile.findUnique({ where: { userId }, select: { referralCode: true } });
  if (p?.referralCode) return p.referralCode;
  for (let i = 0; i < 5; i++) {
    const code = newCode();
    try {
      await db.profile.update({ where: { userId }, data: { referralCode: code } });
      return code;
    } catch {
      // a code collision (unique): try another
    }
  }
  throw new Error('could not make an invite code');
}

export function inviteUrl(locale: string, code: string) {
  return `${env().NEXT_PUBLIC_APP_URL.replace(/\/$/, '')}/${locale}/r/${code}`;
}

/** A new account came through an invite link: remember who invited it (never yourself). */
export async function attachReferral(userId: string, code: string | null | undefined) {
  const c = (code ?? '').trim().toUpperCase();
  if (!/^[A-Z0-9]{5,12}$/.test(c)) return;
  const inviter = await db.profile.findUnique({
    where: { referralCode: c },
    select: { userId: true },
  });
  if (!inviter || inviter.userId === userId) return;
  await db.profile.updateMany({
    where: { userId, referredById: null },
    data: { referredById: inviter.userId },
  });
}

/** What the inviter sees: friends who came, friends who paid, free days waiting for the next plan. */
export async function referralStats(userId: string) {
  const [invited, rewarded, profile] = await Promise.all([
    db.profile.count({ where: { referredById: userId } }),
    db.referralReward.count({ where: { referrerId: userId } }),
    db.profile.findUnique({ where: { userId }, select: { bonusDays: true } }),
  ]);
  return { invited, rewarded, bonusDays: profile?.bonusDays ?? 0 };
}
