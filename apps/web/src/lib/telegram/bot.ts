import { recordError } from '../errors';
import 'server-only';
import { randomBytes } from 'node:crypto';
import { db } from '../db';
import { env } from '../env';
import { getUpdates, sendMessage, TelegramError, type TgUpdate } from './api';
import { sendResetToChat } from '../services/password-reset';

type L = 'uz' | 'ru' | 'en';
const lang = (l?: string | null): L => (l === 'ru' || l === 'en' ? l : 'uz');

export const T = {
  linked: {
    uz: (name: string) =>
      `Assalomu alaykum, ${name}! OnlineMath Telegram'ga ulandi. Endi bu yerga eslatmalar, yangi uy vazifalari va hisobotlar keladi. O'chirish uchun /stop yozing.`,
    ru: (name: string) =>
      `Здравствуйте, ${name}! OnlineMath подключён к Telegram. Сюда будут приходить напоминания, новые домашние задания и отчёты. Чтобы отключить — напишите /stop.`,
    en: (name: string) =>
      `Hello, ${name}! OnlineMath is now connected to Telegram: reminders, new homework and reports will come here. Send /stop to turn it off.`,
  },
  unknownCode: {
    uz: "Bu havola eskirgan. Saytda Profil → «Telegram'ni ulash» tugmasini qayta bosing.",
    ru: 'Ссылка устарела. На сайте откройте Профиль → «Подключить Telegram» ещё раз.',
    en: 'This link has expired. On the site open Profile → “Connect Telegram” again.',
  },
  stopped: {
    uz: "Xabarlar o'chirildi. Qayta ulash uchun saytdagi Profil sahifasidan foydalaning.",
    ru: 'Уведомления отключены. Подключить снова можно на странице Профиль на сайте.',
    en: 'Notifications are off. You can connect again from the Profile page on the site.',
  },
  help: {
    uz: "Men OnlineMath botiman. Ulash uchun saytda Profil → «Telegram'ni ulash» tugmasini bosing. /parol — parolni tiklash havolasi, /stop — xabarlarni o'chirish.",
    ru: 'Я бот OnlineMath. Чтобы подключиться, на сайте откройте Профиль → «Подключить Telegram». /parol — ссылка для восстановления пароля, /stop — отключить уведомления.',
    en: 'I am the OnlineMath bot. To connect, open Profile → “Connect Telegram” on the site. /parol sends a password reset link, /stop turns notifications off.',
  },
  notLinked: {
    uz: 'Bu chat hech qaysi hisobga ulanmagan. Parolni tiklash uchun saytda «Parolni unutdingizmi?» havolasidan foydalaning yoki ustoz/administratorga murojaat qiling.',
    ru: 'Этот чат не привязан ни к одному аккаунту. Для восстановления пароля воспользуйтесь ссылкой «Забыли пароль?» на сайте или обратитесь к учителю/администратору.',
    en: 'This chat is not linked to any account. To reset your password use “Forgot password?” on the site or ask your teacher / an administrator.',
  },
};

/** A fresh one-time start code for the profile's "Connect Telegram" link. */
export async function telegramStartLink(userId: string): Promise<string | null> {
  const bot = env().TELEGRAM_APP_BOT_USERNAME;
  if (!bot) return null;
  const code = randomBytes(12).toString('base64url');
  await db.telegramLink.upsert({
    where: { userId },
    update: { code },
    create: { userId, code },
  });
  return `https://t.me/${bot.replace(/^@/, '')}?start=${code}`;
}

export async function unlinkTelegram(userId: string) {
  await db.telegramLink.deleteMany({ where: { userId } });
}

/** One incoming message: /start <code> links the chat, /stop unlinks it, anything else gets the help text. */
export async function handleUpdate(u: TgUpdate) {
  const m = u.message;
  if (!m?.text) return;
  const chatId = String(m.chat.id);
  const text = m.text.trim();
  const fallback = lang(m.from?.language_code);
  if (text.startsWith('/start')) {
    const code = text.split(/\s+/)[1];
    const link = code ? await db.telegramLink.findUnique({ where: { code } }) : null;
    if (!link)
      return void (await sendMessage(chatId, code ? T.unknownCode[fallback] : T.help[fallback]));
    const profile = await db.profile.findUnique({ where: { userId: link.userId } });
    // one chat ↔ one account: a chat linked before to someone else moves to this account
    await db.telegramLink.updateMany({
      where: { chatId, NOT: { userId: link.userId } },
      data: { chatId: null },
    });
    await db.telegramLink.update({
      where: { userId: link.userId },
      data: { chatId, code: null, linkedAt: new Date() },
    });
    return void (await sendMessage(
      chatId,
      T.linked[lang(profile?.locale)](profile?.displayName ?? ''),
    ));
  }
  // a reset link straight to the chat that is linked to the account
  if (/^\/(parol|password|пароль)(@\w+)?$/i.test(text)) {
    const link = await db.telegramLink.findUnique({ where: { chatId } });
    if (!link) return void (await sendMessage(chatId, T.notLinked[fallback]));
    const profile = await db.profile.findUnique({ where: { userId: link.userId } });
    return void (await sendResetToChat(link.userId, chatId, profile?.locale ?? fallback));
  }
  if (text === '/stop') {
    const link = await db.telegramLink.findUnique({ where: { chatId } });
    const profile = link ? await db.profile.findUnique({ where: { userId: link.userId } }) : null;
    await db.telegramLink.deleteMany({ where: { chatId } });
    return void (await sendMessage(chatId, T.stopped[lang(profile?.locale) ?? fallback]));
  }
  await sendMessage(chatId, T.help[fallback]);
}

/** Long-polling loop for the worker; returns when `stopped()` becomes true. */
export async function runBot(stopped: () => boolean) {
  let offset = 0;
  while (!stopped()) {
    try {
      for (const u of await getUpdates(offset)) {
        offset = u.update_id + 1;
        await handleUpdate(u).catch(async (e) => {
          console.error('[bot] update failed:', e instanceof Error ? e.message : e);
          await recordError({ source: 'worker', error: e, path: 'telegram bot' });
        });
      }
    } catch (e) {
      // 409 = another getUpdates/webhook is active; network errors: wait and retry
      console.error(
        '[bot] polling failed:',
        e instanceof TelegramError ? `${e.code} ${e.message}` : e,
      );
      await new Promise((r) => setTimeout(r, 15_000));
    }
  }
}
