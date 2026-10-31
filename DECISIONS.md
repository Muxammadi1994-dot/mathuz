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

## 2-bosqich — Kontent va mashq

- **2026-10-31 — Seed kontent shablonlar orqali.** Ish muhitida `ANTHROPIC_API_KEY` yo'q, shuning uchun SAT Math seed
  kontenti Claude bilan emas, **parametrik shablonlar** bilan yaratildi (`packages/content/src/sat/*.ts`): har bir
  skill uchun 3 ta shablon (oson/o'rta/qiyin), uch tilda matn, deterministik `Rng` (seed) bilan. Bu savollarning
  barchasi originaldir (rasmiy savollar ko'chirilmagan), faqat format va qiyinlik SAT'ga mos. Haqiqiy Claude bilan
  qo'shimcha savollar `pnpm --filter @mathuz/content generate` skripti orqali yaratiladi.
- **2026-10-31 — SAT ko'nikmalar ro'yxati.** Rasmiy Digital SAT tuzilmasi bo'yicha 4 domen va 19 skill
  (Algebra 5, Advanced Math 3, Problem-Solving & Data Analysis 7, Geometry & Trigonometry 4). SAT trekida har bir
  topic bitta skill'dan iborat (dars topic darajasida keshlanadi).
- **2026-10-31 — Qiyinlik shkalasi.** Savol `difficulty` 1–5; uchta daraja: oson=2, o'rta=3, qiyin=4 (1 va 5
  diagnostika/kelajakdagi kontent uchun zaxira). Har skill: 5+5+5 = 15 savol, 3 ta yechilgan misol (har darajadan bittadan).
- **2026-10-31 — Javoblarni mustaqil tekshirish.** Har bir shablon savoli `verify` — SymPy ifodasini o'z ichiga oladi
  (masalan, `solve(Eq(3*x+5, 20), x)[0]`). `services/verifier/tests/test_content.py` barcha shunday savollarni SymPy
  bilan qayta hisoblaydi (CI'da). Ifoda turidagi savollar ekvivalentlik tekshiruvi bilan tekshiriladi.
  `data/curriculum.json` repoga commit qilinadi; uning dolzarbligi unit test bilan tekshiriladi.
- **2026-10-31 — Verifier va zaxira.** Veb server javobni avval `VERIFIER_URL/check` (SymPy) orqali tekshiradi
  (1.5 s timeout); servis ishlamasa — TypeScript checker (`@mathuz/content/check`, mathjs bilan sonli namunalar
  orqali ekvivalentlik). Shu sababli ilova verifier'siz ham to'liq ishlaydi.
- **2026-10-31 — Verifier xavfsizligi.** Kirish 300 belgigacha, ruxsat etilgan belgilar oq ro'yxati, `__` taqiqlangan,
  SymPy faqat cheklangan nomlar fazosi bilan. `/verify` (kontent tekshiruvi) faqat ichki foydalanish uchun —
  servis tashqariga ochilmaydi.
- **2026-10-31 — O'nli vergul.** O'zbek va rus tillarida o'nli kasr vergul bilan yoziladi; `0,75` ham qabul qilinadi.
  Kasr javoblar (`3/4`) uchun tolerantlik 0.001 (SAT grid-in `.333` qoidasiga mos).
- **2026-10-31 — Ko'p tanlovli variantlar.** Variant matni til-neytral LaTeX satri yoki `{uz,ru,en}` obyekt bo'lishi
  mumkin (statistik da'volar kabi matnli variantlar uchun).
- **2026-10-31 — Mahorat modeli 2-bosqichda.** Progress ko'rsatish uchun BKT (Bayesian Knowledge Tracing,
  pInit=0.2, pTransit=0.12, pSlip=0.1, pGuess=0.2/0.25 MC) shu bosqichda qo'shildi; faqat savolga *birinchi* urinish
  dalil sifatida hisoblanadi, maslahatdan keyingi to'g'ri javob "to'g'ri" deb hisoblanmaydi. Keyingi savol
  qiyinligi mahoratga qarab tanlanadi (adaptiv).
- **2026-10-31 — Javob xavfsizligi.** Brauzerga savol javobi, maslahatlar va yechim yuborilmaydi; maslahatlar
  bittadan server action orqali ochiladi; yechim to'g'ri javobdan yoki 3 urinishdan keyin, yoki o'quvchi so'raganda.
- **2026-10-31 — MathLive shriftlari.** CDN'ga bog'lanmaslik uchun `postinstall`da `public/mathlive/fonts` ga
  ko'chiriladi. MathLive ASCII-math chiqaradi; matnli kiritish rejimi ham bor (zaxira va klaviatura uchun qulay).
- **2026-10-31 — Boshqa treklar.** primary, high, uz-entrance, gre, gmat — faqat sarlavhalar daraxti
  (bir topic = bir skill). middle trekida 6-sinf "Kasrlar va nisbatlar" to'liq unit (3 skill × 15 savol + nazariya + misollar).
