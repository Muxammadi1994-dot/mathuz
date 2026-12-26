import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_APP_URL: z.string().default('http://localhost:3000'),
  AUTH_SECRET: z.string().default('dev-only-insecure-secret-change-me-please-32+'),
  AUTH_PROVIDER: z.enum(['local', 'supabase']).default('local'),
  NEXT_PUBLIC_SUPABASE_URL: z.string().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  VERIFIER_URL: z.string().optional(),
  TTS_PROVIDER: z.enum(['local', 'azure', 'gemini', 'elevenlabs', 'web', 'mock']).default('web'),
  LOCAL_TTS_URL: z.string().optional(),
  LOCAL_TTS_TOKEN: z.string().optional(),
  LOCAL_TTS_VOICE: z.string().optional(),
  /** languages the local service speaks (Gapiring: uz only); the others use Azure when configured, else the browser */
  LOCAL_TTS_LANGS: z.string().default('uz,ru,en'),
  /** change it (any text) after switching the local model or manner: every clip is then spoken anew */
  LOCAL_TTS_REVISION: z.string().optional(),
  AZURE_SPEECH_KEY: z.string().optional(),
  AZURE_SPEECH_REGION: z.string().optional(),
  /** override the neural voice per language, e.g. uz-UZ-SardorNeural (male) */
  AZURE_VOICE_UZ: z.string().optional(),
  AZURE_VOICE_RU: z.string().optional(),
  AZURE_VOICE_EN: z.string().optional(),
  /** speaking rate, e.g. -5% (a little slower sounds more natural for explanations) */
  AZURE_TTS_RATE: z
    .string()
    .regex(/^[+-]?\d{1,2}%$/)
    .optional(),
  /** Google Gemini TTS (natural teacher voice that follows a style instruction) */
  GEMINI_API_KEY: z.string().optional(),
  GEMINI_TTS_MODEL: z.string().default('gemini-3.8-flash-tts'),
  /** a Gemini prebuilt voice, e.g. Charon (calm, informative), Kore (firm), Aoede (warm) */
  GEMINI_TTS_VOICE: z.string().default('Charon'),
  /** ElevenLabs (Eleven v3) */
  ELEVENLABS_API_KEY: z.string().optional(),
  ELEVENLABS_VOICE_ID: z.string().optional(),
  ELEVENLABS_MODEL: z.string().default('eleven_v3'),
  AUDIO_STORAGE: z.enum(['local', 'supabase']).default('local'),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  LIVEKIT_URL: z.string().optional(),
  LIVEKIT_API_KEY: z.string().optional(),
  LIVEKIT_API_SECRET: z.string().optional(),
  /** default monthly AI budget (USD) for the whole platform; the admin can change it */
  AI_MONTHLY_BUDGET_USD: z.coerce.number().min(0).default(40),
  /** the students'/parents' Telegram bot (reminders, homework, weekly reports); not the operator alert bot */
  TELEGRAM_APP_BOT_TOKEN: z.string().optional(),
  TELEGRAM_APP_BOT_USERNAME: z.string().optional(),
  /** shown on the privacy policy / terms pages */
  SUPPORT_EMAIL: z.string().optional(),
  LEGAL_OPERATOR: z.string().optional(),
  /**
   * stub — plans are activated instantly (development/tests only; in production it needs ALLOW_STUB_PAYMENTS=true);
   * manual — a plan is an order: Payme / Click (with keys below) or an admin's confirmation switches it on
   */
  PAYMENT_PROVIDER: z.enum(['stub', 'manual', 'payme', 'click']).default('stub'),
  /** Payme (Merchant API): the cash desk's id and key; online payment is on once both are set */
  PAYME_MERCHANT_ID: z.string().optional(),
  PAYME_KEY: z.string().optional(),
  /** 'true' = Payme's sandbox (use the test key) */
  PAYME_TEST: z.enum(['true', 'false']).optional(),
  /** tax receipt: the service's IKPU code, package code and VAT rate */
  PAYME_IKPU: z.string().optional(),
  PAYME_PACKAGE_CODE: z.string().optional(),
  PAYME_VAT_PERCENT: z.coerce.number().min(0).max(100).default(0),
  /** Click (SHOP API): service id, merchant id and secret key; on once all three are set */
  CLICK_SERVICE_ID: z.string().optional(),
  CLICK_MERCHANT_ID: z.string().optional(),
  CLICK_SECRET_KEY: z.string().optional(),
  ALLOW_STUB_PAYMENTS: z.enum(['true', 'false']).optional(),
  /**
   * teachers are platform staff: a student joins a teacher's group only with an active plan that includes a
   * teacher (group / small group / one-to-one). 'false' opens groups to everyone (e.g. a free pilot).
   */
  GROUP_REQUIRES_PLAN: z.enum(['true', 'false']).default('true'),
  /** demo accounts (admin@onlinemath.uz …) are created only when this is 'true' */
  SEED_DEMO_USERS: z.enum(['true', 'false']).optional(),
});

export type Env = z.infer<typeof schema>;

const emptyToUndefined = (e: Record<string, string | undefined>) =>
  Object.fromEntries(Object.entries(e).map(([k, v]) => [k, v === '' ? undefined : v]));

let cached: Env | undefined;
export function env(): Env {
  cached ??= schema.parse(emptyToUndefined(process.env));
  return cached;
}

export function resetEnvCache() {
  cached = undefined;
}
