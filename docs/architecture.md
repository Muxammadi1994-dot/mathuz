# Arxitektura

```
apps/web            Next.js 15 (App Router) — UI + server actions + API route'lar
  prisma/           Prisma sxemasi, seed, Supabase RLS
  src/app/[locale]  sahifalar (uz/ru/en)
  src/lib           server kutubxonalari (auth, db, AI, ovoz, mahorat modeli, ...)
packages/ai         Claude provayderi (real/mock), promptlar, Zod sxemalar
packages/content    o'quv dasturi daraxti, savollar generatori, seed JSON
services/verifier   FastAPI + SymPy javob tekshiruvchi
```

So'rov oqimi: brauzer → Next.js server (auth cookie → `getCurrentUser`) → Prisma (Postgres/Supabase) /
`@mathuz/ai` (Claude yoki mock) / verifier (HTTP, mavjud bo'lmasa TS fallback).
