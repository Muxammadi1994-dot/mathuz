# PROGRESS

## 1-bosqich — Asos ✅

**Qilindi**
- pnpm monorepo: `apps/web`, `packages/ai`, `packages/content`, `services/verifier` (2-bosqichda), `docs`.
- Next.js 15 (App Router) + TypeScript strict + Tailwind 4 + shadcn uslubidagi UI komponentlar; yorug'/qorong'i rejim.
- next-intl: `uz` (standart), `ru`, `en`; tarjima kalitlari paritet testi.
- Prisma sxemasi — SPEC 8-bo'limdagi barcha jadvallar (+ `parent_children`, `organization_members`,
  `diagnostic_sessions`, `live_rooms`, `audio_clips`); Supabase RLS siyosatlari `prisma/rls.sql`.
- Auth: local (scrypt + JWT cookie) va Supabase rejimlari; rollar (`student, parent, teacher, center_admin, admin`),
  rolga qarab yo'naltirish va himoya (`requireUser`), 13 yoshgacha cheklov, onboarding.
- `@mathuz/ai`: `AiProvider` interfeysi, `ClaudeProvider` (tuzilmali chiqish, streaming, prompt caching) va
  `MockProvider`; `MOCK_AI` rejimi.
- `.env.example`, `docker-compose.yml`, GitHub Actions CI (lint, prettier, type-check, unit, build, e2e).
- Testlar: Vitest (ai, content, web) + Playwright (auth oqimlari).

**Qoldi** — 2–8-bosqichlar.

**Ma'lum muammolar**
- Supabase Auth rejimi kalitlar yo'qligi sababli faqat type-check darajasida tekshirilgan.
