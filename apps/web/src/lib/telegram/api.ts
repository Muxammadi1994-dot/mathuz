import 'server-only';
import { env } from '../env';

/** Telegram Bot API (https://core.telegram.org/bots/api) — the few calls the school bot needs. */
export function botConfigured(): boolean {
  return !!env().TELEGRAM_APP_BOT_TOKEN && !!env().TELEGRAM_APP_BOT_USERNAME;
}

async function call<T>(
  method: string,
  body: Record<string, unknown>,
  timeoutMs = 15_000,
): Promise<T> {
  const token = env().TELEGRAM_APP_BOT_TOKEN;
  if (!token) throw new Error('telegram bot not configured');
  const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const j = (await r.json().catch(() => ({}))) as {
    ok?: boolean;
    result?: T;
    error_code?: number;
    description?: string;
  };
  if (!j.ok) throw new TelegramError(j.error_code ?? r.status, j.description ?? 'telegram error');
  return j.result as T;
}

export class TelegramError extends Error {
  constructor(
    public code: number,
    message: string,
  ) {
    super(message);
  }
}

export interface TgUpdate {
  update_id: number;
  message?: { chat: { id: number }; text?: string; from?: { language_code?: string } };
}

/** Long polling: waits up to `wait` seconds for new messages (no public webhook URL needed). */
export function getUpdates(offset: number, wait = 25) {
  return call<TgUpdate[]>(
    'getUpdates',
    { offset, timeout: wait, allowed_updates: ['message'] },
    (wait + 10) * 1000,
  );
}

/** Sends a message with an optional button that opens a page of the school. */
export function sendMessage(
  chatId: string | number,
  text: string,
  button?: { text: string; url: string },
) {
  return call('sendMessage', {
    chat_id: chatId,
    text,
    disable_web_page_preview: true,
    ...(button ? { reply_markup: { inline_keyboard: [[button]] } } : {}),
  });
}
