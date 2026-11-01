# OnlineMath — AI matematika o'qituvchisi

Boshlang'ich sinflardan **SAT / GRE / GMAT** gacha matematikani o'rgatadigan AI platforma — o'zbek (lotin), rus va
ingliz tillarida. AI dars (ovoz bilan), Sokrat usulidagi mashq, diagnostika va shaxsiy reja, SAT mock test,
elektron doska + "AI'ga ko'rsat", o'qituvchi/o'quv markazi paneli, ota-ona hisobotlari va jonli darslar.

> Loyiha manbasi — [`SPEC.md`](SPEC.md). Qabul qilingan qarorlar — [`DECISIONS.md`](DECISIONS.md),
> holat — [`PROGRESS.md`](PROGRESS.md), arxitektura — [`docs/architecture.md`](docs/architecture.md).

## Tez ishga tushirish (≈15 daqiqa)

Kerak: **Node.js 22**, **pnpm 10** (`corepack enable`), **Docker** (yoki lokal PostgreSQL 16). Python 3.12 — ixtiyoriy (verifier uchun).

```bash
pnpm install
```

```bash
cp .env.example apps/web/.env
```

```bash
docker compose up -d db
```

```bash
pnpm db:push && pnpm db:seed
```

```bash
pnpm dev
```

<http://localhost:3000> ni oching. Hech qanday API kaliti kerak emas: `MOCK_AI=true` rejimida AI javoblari oldindan
yozilgan, ovoz brauzerning Web Speech API'si orqali ishlaydi.

**Demo hisoblar** (parol `demo12345`): `student@onlinemath.uz`, `teacher@onlinemath.uz`, `parent@onlinemath.uz`, `admin@onlinemath.uz`.

Ixtiyoriy — o'z GPU'ngizdagi ovoz servisi (ovoz klonlash bilan): [`services/tts/README.md`](services/tts/README.md).

Ixtiyoriy — SymPy javob tekshiruvchi (bo'lmasa ilova TypeScript tekshiruvchisidan foydalanadi):

```bash
docker compose up -d verifier
```

yoki Docker'siz:

```bash
pip install -r services/verifier/requirements.txt && pnpm verifier
```

## Buyruqlar

| Buyruq | Vazifasi |
|---|---|
| `pnpm dev` | Next.js dev server (`apps/web`) |
| `pnpm lint` / `pnpm format:check` / `pnpm typecheck` | ESLint, Prettier, TypeScript strict |
| `pnpm test` | Vitest (ai, content, web) |
| `pnpm build && pnpm test:e2e` | Playwright e2e (asosiy oqimlar + a11y, axe-core) |
| `cd services/verifier && pytest` | Verifier testlari (har bir savol javobini SymPy bilan qayta hisoblash) |
| `pnpm db:push` / `pnpm db:seed` | Sxemani DB'ga qo'llash / kontent + demo hisoblar |
| `pnpm --filter @mathuz/web db:migrate` | Production migratsiyalari (`prisma migrate deploy`) |
| `pnpm --filter @mathuz/content build:data` | `packages/content/data/curriculum.json` ni qayta yaratish |
| `pnpm --filter @mathuz/content generate -- --skill sat-alg-systems --count 5 --difficulty 3` | Claude bilan yangi savollar (→ verifier → admin navbati) |

## Muhit o'zgaruvchilari

Hammasi [`.env.example`](.env.example) da izohlari bilan. Asosiylari:

| O'zgaruvchi | Standart | Izoh |
|---|---|---|
| `DATABASE_URL`, `DIRECT_URL` | lokal Postgres | Supabase'da: pooled URL va to'g'ridan-to'g'ri URL |
| `AUTH_SECRET` | — | Sessiya cookie imzosi (≥32 belgi) |
| `AUTH_PROVIDER` | `local` | `supabase` — Supabase Auth (`NEXT_PUBLIC_SUPABASE_*` kerak) |
| `MOCK_AI` | `true` | Kalit bo'lmasa avtomatik mock |
| `ANTHROPIC_API_KEY` | — | Haqiqiy Claude |
| `AI_MODEL_TUTOR` / `AI_MODEL_FAST` / `AI_MODEL_CONTENT` | `claude-sonnet-5-5` / `claude-haiku-5-5` / `claude-opus-5-5` | Vazifaga qarab model |
| `VERIFIER_URL` | `http://localhost:8001` | SymPy servisi (ishlamasa — TS zaxira) |
| `TTS_PROVIDER` | `web` | `azure` (+ `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION`) yoki `mock` |
| `AUDIO_STORAGE` | `local` | `supabase` — Storage `audio` bucket (`SUPABASE_SERVICE_ROLE_KEY`) |
| `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` | — | Jonli dars video/audio va yozuv |
| `PAYMENT_PROVIDER` | `stub` | Payme / Click — keyinroq |

## Arxitektura

```
apps/web            Next.js 15 (App Router, RSC, server actions) + Tailwind 4 + next-intl (uz/ru/en)
  prisma/           schema, migratsiyalar, seed, Supabase RLS (rls.sql)
  src/app/[locale]  sahifalar: dashboard, map, learn, practice, diagnostic, mock, board, homework,
                    teacher, parent, admin, live, profile
  src/app/api       lesson (NDJSON oqim), ask (token oqim), tts/stt/audio, formula (SVG), live
  src/lib           auth, services (practice, lessons, plan, mock, groups, family, live…), voice,
                    mastery (BKT), spaced-repetition (SM-2), sat-score, payments
packages/ai         Claude provayderi (structured output, streaming, prompt caching, refusal fallback) + mock,
                    promptlar va Zod sxemalar: dars, Sokrat, vision, kontent, tezkor misol, narxlar
packages/content    o'quv dasturi (7 trek), SAT Math (19 skill) va 6-sinf shablon generatorlari, TS javob tekshiruvchi,
                    mock test yig'uvchi, data/curriculum.json
services/verifier   FastAPI + SymPy: /check, /verify
services/tts        FastAPI lokal ovoz: MMS (o'zbek), XTTS-v2 (klonlash), Piper; GPU Dockerfile
```

Asosiy oqim: brauzer → Next.js server (cookie sessiya) → Prisma/Postgres · `@mathuz/ai` (Claude yoki mock) ·
verifier (HTTP, zaxira bilan) · Azure Speech · LiveKit. Batafsil — `docs/architecture.md` va `DECISIONS.md`.

## Deploy

**O'z serveringizda (tavsiya etiladi):** bitta buyruq bilan web + worker + Postgres + verifier (+ GPU ovoz) + HTTPS:

```bash
cp deploy/.env.example deploy/.env
```

```bash
docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile caddy up -d --build
```

To'liq qo'llanma (server talablari, domen, yangilash, worker'larni ko'paytirish, zaxira nusxa) — `docs/deploy.md`.

**Muqobil — Vercel + Supabase** (fon vazifalari uchun worker alohida server/konteynerda ishlashi kerak):

**Web (Vercel):** loyihani import qiling, *Root Directory* = `apps/web` (pnpm workspace avtomatik aniqlanadi).
`apps/web/vercel.json` build vaqtida `prisma migrate deploy` ni bajaradi. Env o'zgaruvchilarini Vercel'da kiriting.

**Ma'lumotlar bazasi (Supabase):** `DATABASE_URL` — pooler URL (`?pgbouncer=true`), `DIRECT_URL` — to'g'ridan-to'g'ri.
Migratsiyadan keyin RLS siyosatlarini qo'llang:

```bash
pnpm --filter @mathuz/web db:rls
```

Kontent: `SEED_DEMO_USERS=false pnpm db:seed` (production'da demo hisoblar yaratilmaydi).
Ovoz keshi uchun Storage'da ochiq `audio` bucket yarating.

**Verifier:** `services/verifier/Dockerfile` — istalgan konteyner xostingiga (Cloud Run, Fly.io, Render).
Servisni faqat ichki tarmoqqa oching va `VERIFIER_URL` ni web'ga bering.

## Litsenziya va kontent

Barcha savollar original — rasmiy SAT/GRE/GMAT savollari ko'chirilmagan (faqat format va qiyinlik mos).
