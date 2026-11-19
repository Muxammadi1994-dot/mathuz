import 'server-only';
import { createHash, randomBytes } from 'node:crypto';
import { db } from '../db';
import { env } from '../env';
import { setPassword } from '../auth/session';
import { sendMessage } from '../telegram/api';

/** A link the user asked for (Telegram) is short-lived; one an admin hands over lasts a day. */
export const SELF_TTL_MIN = 30;
export const ADMIN_TTL_MIN = 24 * 60;

export const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

type L = 'uz' | 'ru' | 'en';
const lang = (l?: string | null): L => (l === 'ru' || l === 'en' ? l : 'uz');

const TXT = {
  uz: (link: string) =>
    `OnlineMath: parolni tiklash havolasi (${SELF_TTL_MIN} daqiqa amal qiladi, bir marta ishlaydi):\n${link}\n\nSiz so'ramagan bo'lsangiz, bu xabarga e'tibor bermang — parolingiz o'zgarmaydi.`,
  ru: (link: string) =>
    `OnlineMath: ссылка для восстановления пароля (действует ${SELF_TTL_MIN} минут, одноразовая):\n${link}\n\nЕсли вы не запрашивали — просто не обращайте внимания, пароль не изменится.`,
  en: (link: string) =>
    `OnlineMath: your password reset link (valid for ${SELF_TTL_MIN} minutes, works once):\n${link}\n\nIf you did not ask for it, ignore this message — your password stays the same.`,
};

export function resetUrl(locale: string, token: string) {
  return `${env().NEXT_PUBLIC_APP_URL.replace(/\/$/, '')}/${lang(locale)}/reset/${token}`;
}

/** A new one-time token for the user; earlier unused links of the same user stop working. */
export async function createResetToken(
  userId: string,
  opts: { ttlMin: number; createdById?: string; now?: Date },
) {
  const now = opts.now ?? new Date();
  const token = randomBytes(24).toString('base64url');
  await db.$transaction([
    db.passwordReset.updateMany({ where: { userId, usedAt: null }, data: { usedAt: now } }),
    db.passwordReset.create({
      data: {
        userId,
        tokenHash: hashToken(token),
        expiresAt: new Date(now.getTime() + opts.ttlMin * 60_000),
        createdById: opts.createdById ?? null,
      },
    }),
  ]);
  return token;
}

/**
 * "Forgot password": if the account (email or username) has the Telegram bot connected, the link goes there.
 * The caller always shows the same answer, so nobody can learn which logins exist.
 */
export async function requestResetByTelegram(login: string, now = new Date()) {
  const key = login.trim().toLowerCase();
  if (!key) return false;
  const user = await db.user.findFirst({
    where: key.includes('@') ? { email: key } : { username: key },
    include: { profile: { select: { locale: true } } },
  });
  if (!user?.passwordHash) return false;
  const link = await db.telegramLink.findUnique({ where: { userId: user.id } });
  if (!link?.chatId) return false;
  await sendResetToChat(user.id, link.chatId, user.profile?.locale, now);
  return true;
}

/** Sends a fresh reset link to a linked chat (also the bot's /parol command). */
export async function sendResetToChat(
  userId: string,
  chatId: string,
  locale: string | null | undefined,
  now = new Date(),
) {
  const token = await createResetToken(userId, { ttlMin: SELF_TTL_MIN, now });
  const l = lang(locale);
  await sendMessage(chatId, TXT[l](resetUrl(l, token)));
}

/** The reset row of a token if it can still be used. */
export async function validReset(token: string, now = new Date()) {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  const r = await db.passwordReset.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!r || r.usedAt || r.expiresAt.getTime() <= now.getTime()) return null;
  return r;
}

/**
 * Uses a token: the token is spent first (a second click or a race cannot use it again), then the password is
 * set, every other session ends and this browser is signed in. Returns the role, or null for a dead link.
 */
export async function resetPassword(token: string, password: string, now = new Date()) {
  const r = await validReset(token, now);
  if (!r) return null;
  const spent = await db.passwordReset.updateMany({
    where: { id: r.id, usedAt: null },
    data: { usedAt: now },
  });
  if (spent.count !== 1) return null;
  return setPassword(r.userId, password, { signInAs: true });
}
