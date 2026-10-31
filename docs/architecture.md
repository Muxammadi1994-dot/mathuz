# Arxitektura

## Qatlamlar

| Qatlam | Texnologiya | Joylashuv |
|---|---|---|
| UI | Next.js 15 App Router, React 19, Tailwind 4, shadcn uslubidagi komponentlar | `apps/web/src/app`, `src/components` |
| i18n | next-intl, `/uz` `/ru` `/en` prefikslari | `apps/web/messages`, `src/i18n` |
| Server logikasi | Server actions + route handlers | `apps/web/src/lib/services` |
| Ma'lumotlar | PostgreSQL (Supabase) + Prisma | `apps/web/prisma` |
| AI | `@anthropic-ai/sdk`, Zod sxemalar, mock provayder | `packages/ai` |
| Kontent | Shablon generatorlari, o'quv dasturi daraxti, TS tekshiruvchi | `packages/content` |
| Tekshiruv | FastAPI + SymPy | `services/verifier` |
| Ovoz | Azure Speech (REST) / Web Speech API | `apps/web/src/lib/voice` |
| Jonli dars | LiveKit (video/audio), polling sinxron doska | `apps/web/src/lib/live`, `src/components/live` |

## Asosiy oqimlar

1. **Mashq:** savol (javobsiz) → o'quvchi javobi → `verifyAnswer` (SymPy, 1.5 s timeout → TS zaxira) → urinish,
   BKT mahorat, SM-2, XP/streak → maslahat/Sokrat/yechim.
2. **AI dars:** `getOrCreateLesson` (DB kesh: topic+locale+level+variant) → yo'q bo'lsa Claude (structured JSON) →
   NDJSON oqim → segmentlar → ovoz (formula → so'z) va ajratib ko'rsatish.
3. **Diagnostika → reja:** 20–25 savol → mahorat → `buildDailyPlan` (2 zaif skill + takrorlashlar).
4. **Mock test:** 2 modul, server taymeri, 1-modul natijasiga qarab 2-modul, taxminiy ball.
5. **Doska:** Excalidraw sahna (sahifalar) → avtosaqlash; "AI'ga ko'rsat" → PNG → Claude vision → izoh.
6. **O'qituvchi:** guruh → taklif kodi → uy vazifasi (bank yoki AI + verifier) → avtomatik baholash → analitika.
7. **Jonli dars:** LiveKit token → video; doska elementlari POST/poll, versiya bo'yicha birlashtirish.

## Xavfsizlik

- Sessiya: HttpOnly imzolangan JWT cookie (local) yoki Supabase Auth; har bir server action rolni tekshiradi.
- Javoblar, maslahatlar va yechimlar brauzerga faqat kerak bo'lganda yuboriladi.
- AI chaqiruvlari faqat serverda; tarif bo'yicha kunlik limit; barcha tokenlar `ai_usage` da.
- Supabase RLS (`prisma/rls.sql`), login urinishlari cheklovi, xavfsizlik sarlavhalari.
- Verifier: kirish uzunligi/belgilar cheklovi, cheklangan SymPy nomlar fazosi, faqat ichki tarmoq.
