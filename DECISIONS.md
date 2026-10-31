# DECISIONS

Qarorlar jurnali (SPEC.md 0-bo'lim, 1-band). Format: sana — qaror — sabab.

## 1-bosqich — Asos

- **2026-10-31 — Git branch.** SPEC `feat/phase-N` branch'lari va `main`ga PR so'raydi, lekin ushbu ish muhitida
  barcha o'zgarishlar bitta belgilangan branch'ga (`claude/zen-allen-ozuv55`) push qilinishi shart. Har bir bosqich
  shu branch'ga alohida commit(lar) bilan push qilinadi; commit xabarida `phase N` ko'rsatiladi. PR avtomatik
  ochilmaydi — egasi xohlagan paytda bitta PR ochishi mumkin.
- **2026-10-31 — Paket menejeri: pnpm workspaces** (`apps/*`, `packages/*`). Monorepo uchun eng yengil va tez.
  Python servisi (`services/verifier`) workspace'dan tashqarida, o'z `requirements.txt` bilan.
- **2026-10-31 — Versiyalar.** Barqarorligi tekshirilgan major versiyalar tanlandi: Next.js 15.5, React 19.1,
  next-intl 4, Prisma 6.19, Tailwind 4, Zod 3, Vitest 3, TypeScript 5.9, ESLint 9 (flat config). Eng yangi
  major'lar (Next 16, Prisma 7, Zod 4, TS 7) API o'zgarishlari xavfi tufayli keyinroqqa qoldirildi.
- **2026-10-31 — shadcn/ui.** shadcn CLI tarmoq va interaktiv so'rov talab qiladi, shuning uchun komponentlar shadcn
  uslubida qo'lda yozildi (`src/components/ui/*`: cva + tailwind-merge + Radix Slot). Keyin CLI orqali
  qo'shimcha komponentlar qo'shish mumkin — tuzilma mos.
- **2026-10-31 — Workspace paketlari TS manba sifatida.** `@mathuz/ai` va `@mathuz/content` build qilinmaydi;
  Next `transpilePackages` orqali to'g'ridan-to'g'ri TS'ni oladi. Build bosqichi va `dist` sinxronlash muammosi yo'q.
- **2026-10-31 — Auth: ikki rejim (`AUTH_PROVIDER=local|supabase`).** SPEC Supabase Auth'ni talab qiladi, lekin
  11-bo'lim "kalitlarsiz ishga tushish"ni talab qiladi. Shuning uchun:
  - `supabase` — Supabase Auth (email+parol), `users.auth_id` orqali bog'lanadi;
  - `local` (standart) — scrypt parol xeshi + `jose` bilan imzolangan HttpOnly JWT cookie.
  Ota-ona/o'qituvchi yaratgan bola hisoblari (email'siz, `username` bilan) har doim local sessiyadan foydalanadi —
  13 yoshgacha bolalardan email talab qilmaslik uchun (minimal shaxsiy ma'lumot).
- **2026-10-31 — Ma'lumotlar bazasiga kirish.** Server Prisma orqali (service role) ulanadi va ruxsatlarni ilova
  kodida tekshiradi. Supabase RLS siyosatlari `apps/web/prisma/rls.sql` da — anon/authenticated kalitlar bilan
  to'g'ridan-to'g'ri kirishda (masalan, realtime) himoya qiladi. RLS `prisma db push`dan keyin alohida qo'llanadi.
- **2026-10-31 — Lokal ishlab chiqish uchun Postgres.** `docker-compose.yml` (Postgres 16 + verifier). CI'da
  GitHub Actions `postgres` servisi.
- **2026-10-31 — Migratsiyalar.** Boshlang'ich bosqichda `prisma db push` ishlatiladi (sxema tez o'zgaradi).
  Production'ga chiqishdan oldin `prisma migrate` ga o'tish 8-bosqichda hujjatlashtiriladi.
- **2026-10-31 — `MOCK_AI`.** `MOCK_AI` o'rnatilmagan va `ANTHROPIC_API_KEY` yo'q bo'lsa, avtomatik mock rejim.
  `MOCK_AI=false` bo'lsa ham kalit yo'q bo'lsa mock'ga tushadi (ilova hech qachon yiqilmaydi). Mock rejimda
  sahifa tepasida "Demo rejim" banneri ko'rinadi.
- **2026-10-31 — Tuzilmali chiqish.** Claude'dan JSON forced tool-use (`tool_choice: {type: "tool"}`) orqali
  olinadi, sxema Zod'dan `zod-to-json-schema` bilan yasaladi va javob Zod bilan qayta tekshiriladi. Tizim
  prompti `cache_control: ephemeral` bilan yuboriladi (prompt caching).
- **2026-10-31 — i18n marshrutlash.** `localePrefix: 'always'` (`/uz`, `/ru`, `/en`), standart `uz`, brauzer
  tilini avtomatik aniqlash o'chirilgan (standart til o'zbek bo'lishi uchun). Uchala tarjima faylining kalitlari
  bir xilligi unit test bilan tekshiriladi.
- **2026-10-31 — Bolalar xavfsizligi.** Ro'yxatdan o'tishda o'quvchi tug'ilgan yilini kiritadi; 13 yoshdan kichik
  bo'lsa o'zi ro'yxatdan o'ta olmaydi (server tomonda tekshiriladi). Admin rolini o'zi tanlab bo'lmaydi.
- **2026-10-31 — Rollar bo'yicha bosh sahifa.** student → `/dashboard`, parent → `/parent`, teacher/center_admin →
  `/teacher`, admin → `/admin`. Admin barcha himoyalangan sahifalarga kira oladi.
- **2026-10-31 — Demo hisoblar.** Seed `student|parent|teacher|admin@mathuz.dev` (parol `demo12345`) yaratadi —
  faqat lokal/demo uchun; production'da seed'ning foydalanuvchi qismi ishga tushirilmasligi kerak.
