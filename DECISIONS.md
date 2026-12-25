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

## 3-bosqich — AI o'qituvchi

- **2026-10-31 — Tuzilmali chiqish usuli o'zgartirildi.** Joriy modellarda (Claude Opus 5.5, Sonnet 5.5) majburiy
  `tool_choice: {type: "tool"}` 400 qaytaradi. Shuning uchun `ClaudeProvider` `output_config.format`
  (`type: "json_schema"`) dan foydalanadi; sxema Zod'dan yasaladi, qo'llab-quvvatlanmaydigan kalit so'zlar
  (`minLength`, `minItems`, ...) olib tashlanadi va javob baribir Zod bilan to'liq tekshiriladi.
- **2026-10-31 — Refusal fallback.** Opus/Sonnet chaqiruvlari beta endpoint orqali `fallbacks: "default"`
  (`server-side-fallback-2026-07-01`) bilan yuboriladi. `stop_reason: "refusal"` bo'lsa `AiRefusalError` tashlanadi
  va foydalanuvchiga xavfsiz zaxira javob (mock matn / maslahat) ko'rsatiladi. Haiku uchun fallback yo'q.
- **2026-10-31 — Effort.** Thinking yangi modellarda doimo yoqilgan; chuqurlik `output_config.effort` bilan
  boshqariladi: `tutor` va `fast` — `low` (tez, arzon, chatga mos), `content` — `high`.
- **2026-10-31 — Narxlar.** `@mathuz/ai/pricing` — Anthropic'ning birinchi tomon narxlari (USD / 1M token):
  Opus 5.5 4/20 (cache read 0.20), Sonnet 5.5 2/10 (0.20), Haiku 5.5 0.10/0.50. Cache write = 1.25 × input
  (taxmin). `AI_PRICING_JSON` env orqali qayta belgilash mumkin. Mock so'rovlar narxi 0.
- **2026-10-31 — Dars oqimi.** Dars bitta tuzilmali JSON sifatida yaratiladi (validatsiya va keshlash uchun) va
  brauzerga NDJSON oqimi bilan bo'limma-bo'lim uzatiladi (`/api/lesson/[topicId]`). Dars ichidagi savollarga
  javoblar haqiqiy token-oqimi (`messages.stream`) bilan chiqadi (`/api/lesson/[topicId]/ask`).
  Sabab: JSON'ni qisman oqimda parse qilish mo'rt; dars bir marta yaratilib, keyin hammaga keshdan beriladi.
- **2026-10-31 — Kesh kaliti.** `lessons (topic_id, locale, level, variant)`. "Boshqacha tushuntir" — `variant` 1..3,
  har biri alohida keshlanadi. Mock rejimda yaratilgan darslar `level` ga `~mock` qo'shimchasi bilan saqlanadi —
  haqiqiy kalit qo'shilganda ular ishlatilmaydi.
- **2026-10-31 — Kunlik limitlar.** Har bir AI chaqiruv `ai_usage` ga yoziladi. Limit = shu kungi (UTC) yozuvlar
  soni; keshdan berilgan darslar hisoblanmaydi. free 30, plus 200, pro/center 1000, admin cheksiz.
- **2026-10-31 — Sokrat yordamchisi.** `fast` model (Haiku); javobda to'g'ri javob chiqib qolsa, server
  `guardNoAnswer` bilan uni navbatdagi maslahat bilan almashtiradi (prompt'ga qo'shimcha himoya).
  Maslahat tugmasi o'quvchi bosganda ishlaydi (avtomatik emas) — xarajat va chalg'itishni kamaytirish uchun.
- **2026-10-31 — Xavfsizlik prompti.** Barcha o'quvchiga qaratilgan chaqiruvlar umumiy `tutorSystemPrompt` dan
  foydalanadi: faqat matematika/o'qish, shaxsiy ma'lumot so'ralmaydi, yoshga mos ohang, o'quvchi tilida.

## 4-bosqich — Ovoz

- **2026-10-31 — Provayderlar.** `TtsProvider`/`SttProvider` interfeyslari brauzer tomonida (`src/lib/voice/types.ts`);
  `AzureTts` (server `/api/tts` orqali), `WebSpeechTts` (zaxira), `MockTts` (testlar uchun taymer); `AzureStt`
  (MediaRecorder OGG/Opus → `/api/stt`), `WebSpeechStt`, `MockStt`. Azure kaliti server tomonida qoladi.
  Tanlov: `TTS_PROVIDER=azure` va kalit bor → Azure; aks holda Web Speech. `TTS_PROVIDER=mock` — headless test.
- **2026-10-31 — Azure ovozlari.** Azure'da uchala til uchun neyron ovoz mavjud: `uz-UZ-MadinaNeural`,
  `ru-RU-SvetlanaNeural`, `en-US-JennyNeural` — zaxiraga o'tish shart emas. Lekin Azure so'rovi xato bersa
  (tarmoq, kvota), mijoz avtomatik ravishda shu segmentni brauzer ovozida o'qiydi.
- **2026-10-31 — Brauzerda o'zbek ovozi.** Ko'p brauzerlarda `uz` ovozi yo'q; bunday holda turkcha (`tr`) ovoz
  tanlanadi — lotin yozuvidagi o'zbek matnini rus/ingliz ovoziga qaraganda tabiiyroq o'qiydi.
- **2026-10-31 — Formulani o'qish.** `src/lib/voice/math-speech.ts` LaTeX'ni tilga mos so'zlarga o'giradi
  (`x^2` → "iks kvadrat" / "икс в квадрате" / "x squared"; kasr uz: "4 dan 3", ru: "3 делить на 4", en: "3 over 4";
  o'nli vergul uz/ru). Jadvallar "jadval" deb o'qiladi. Modul toza (server va brauzer), unit testlar bilan.
- **2026-10-31 — Audio kesh.** Klip kaliti `sha256(provider|voice|text)`; `audio_clips` jadvalida URL. Saqlash:
  `AUDIO_STORAGE=supabase` → Supabase Storage `audio` bucket (service role), aks holda `.data/audio-cache` va
  `/api/audio/[key]` orqali beriladi (`public/` ga runtime'da yozish production'da ishonchsiz). Tezlik klipga
  "pishirilmaydi" — `playbackRate` bilan beriladi, shuning uchun bitta klip 0.75–1.5× uchun yetadi.
- **2026-10-31 — Sinxron ajratib ko'rsatish.** Dars segmentlarga (kirish, har bir qadam, har bir misol, xulosa)
  bo'linadi va har biri alohida o'qiladi; o'qilayotgan segment `tts-active` bilan ajratiladi va ekranga suriladi.
  So'z darajasidagi sinxronlash (Azure word boundary) keyinroq — hozirgi daraja SPEC'dagi "tegishli qator" talabini qondiradi.

## 5-bosqich — Moslashuv va testlar

- **2026-10-31 — Mahorat modeli: BKT** (2-bosqichdan), qo'shimcha ravishda o'zlashtirilgan (pKnown ≥ 0.85) skill'lar
  uchun **SM-2** oraliqli takrorlash: sifat = 5 (maslahatsiz to'g'ri), 3 (maslahat bilan to'g'ri), 1 (xato);
  `skill_mastery.due_at` keyingi takrorlash sanasi.
- **2026-10-31 — Diagnostika.** Trekdagi har bir kontentli skill'dan bitta o'rta (3) qiyinlikdagi savol + oson/qiyin
  savollar bilan 22 tagacha (SAT: 19 skill → 22 savol; chegaralar 20–25). Test davomida to'g'ri/noto'g'ri, maslahat
  va AI yordam ko'rsatilmaydi; har bir javob BKT'ni yangilaydi. Yakunda kunlik reja qayta tuziladi.
- **2026-10-31 — Kunlik reja.** Standart 15 daqiqa, 2 ta fokus skill (eng past mahoratli diagnostika qilinganlar,
  so'ng o'quv dasturi tartibidagi yangi skill'lar) + muddati kelgan takrorlashlar (2 tagacha, 3 daqiqadan). Yangi yoki
  juda zaif skill uchun — AI dars, qolganlariga — mashq. Reja kuniga bir marta `study_plans` ga yoziladi.
- **2026-10-31 — SAT mock test formati.** Digital SAT Math: 2 modul × 22 savol × 35 daqiqa; 2-modul 1-modulda
  ≥14 to'g'ri bo'lsa qiyin, aks holda oson. Domen taqsimoti modulda: Algebra 8, Advanced 7, PSDA 4, Geometriya 3.
  Mock testlar savollar bankidan deterministik yig'iladi (bitta test ichida takror yo'q). Mashqdagi savollar bilan
  kesishishi mumkin — kontent hajmi oshgach alohida "faqat mock" savollar ajratiladi.
- **2026-10-31 — Taxminiy ball.** Rasmiy SAT konversiya jadvallari ommaviy emas va testga bog'liq; shuning uchun
  shaffof formula: `200 + (top−200) × (raw/44)^0.9`, `top` = 800 (qiyin marshrut) yoki 650 (oson marshrut),
  10 ga yaxlitlanadi. UI'da "taxminiy ball" deb belgilanadi.
- **2026-10-31 — Vaqt nazorati.** Modul muddati server tomonda (`moduleStartedAt + 35 min + 30 s`) tekshiriladi;
  mijozda taymer tugaganda modul avtomatik topshiriladi. Javoblar har o'zgarishda/o'tishda saqlanadi.
- **2026-10-31 — Mock test limiti.** Tarif bo'yicha oyiga: free 1, plus 4, pro/center 20 (admin cheksiz).

## 6-bosqich — Doska + AI va o'qituvchi paneli

- **2026-10-31 — Next.js xavfsizlik yangilanishi.** `next@15.5.6` uchun CVE-2025-66478 ogohlantirishi chiqdi —
  15.5 tarmog'idagi eng so'nggi patch `15.5.28` ga yangilandi.
- **2026-10-31 — Excalidraw 0.18 + React 19.** Paketning peer-dependency'lari React ≤18 ni ko'rsatadi, lekin amalda
  React 19 bilan ishlaydi (e2e testlar bilan tekshirildi). Faqat brauzerda yuklanadi (`next/dynamic`, `ssr:false`).
- **2026-10-31 — Doska tuzilmasi.** Bir doska — bir nechta sahifa: `whiteboards.scene = { pages: [{id, elements}], files }`.
  Saqlash avtomatik (1.2 s debounce), faqat elementlar haqiqatda o'zgarganda (Excalidraw `onChange` kursor
  harakatida ham chaqiriladi). Maksimal hajm 4 MB.
- **2026-10-31 — Koordinata to'ri va o'lchagich.** Excalidraw grid rejimi (20 px katak). "Chiziq o'lchagich" —
  tanlangan chiziq/strelka uzunligi katak birliklarida ko'rsatiladi (alohida asbob emas, minimal yondashuv).
- **2026-10-31 — Formula qo'shish.** MathLive'da LaTeX kiritiladi → server MathJax bilan **sof SVG** (shriftlarsiz,
  path'lar) yasaydi (`/api/formula`) → doskaga rasm sifatida qo'yiladi. KaTeX HTML/foreignObject canvas'da ishonchsiz.
- **2026-10-31 — Eksport.** PNG — joriy sahifa; PDF — barcha sahifalar (`jspdf`, har sahifa alohida PDF varag'i).
- **2026-10-31 — "AI'ga ko'rsat".** Joriy sahifa PNG (≤1600 px) → Claude vision (`tutor` tier) → qator-baqator
  o'qish, birinchi xato qatori va Sokratcha izoh. Izoh doskaga qizil matn sifatida ishning o'ng tomoniga qo'yiladi
  va panelda ko'rsatiladi. Mashq savolidan "Doskada yechish" — savol matni doskaga kontekst sifatida biriktiriladi.
- **2026-10-31 — Guruhlar va taklif.** 6 belgili kod (chalkash belgilarsiz alfavit), havola `/{locale}/join/{code}`.
  O'qituvchi o'z guruhlarini, `center_admin` o'z markazidagi barcha guruhlarni ko'radi.
- **2026-10-31 — "AI yaratadi" uy vazifasi.** Haqiqiy rejimda Claude savol yaratadi va har biri verifier `/verify`
  bilan tekshiriladi (mos kelmagani tashlanadi); MOCK rejimda shablon generatoridan yangi savollar olinadi.
  Yangi savollar `auto_verified` holatida admin navbatiga ham tushadi.
- **2026-10-31 — Analitika.** Eng qiyin skill'lar — guruh o'quvchilarining so'nggi 60 kundagi barcha urinishlari
  bo'yicha (kamida 3 urinish) eng past to'g'rilik.
- **2026-10-31 — Bola hisoblari.** Ota-ona (yoki o'qituvchi) email'siz bola hisobi yaratadi: login + parol, `parent_children`
  orqali bog'lanadi. Haftalik hisobot uz/ru/en tillarida (interfeys tilidan mustaqil tanlanadi), shablon matn
  (AI shart emas — arzon va deterministik).
- **2026-10-31 — Admin navbati.** `source = generated` savollar holat bo'yicha (auto_verified/draft/approved/rejected);
  "rad etilgan" savollar o'quvchilarga ko'rsatilmaydi. Admin o'z rolini o'zgartira olmaydi.

## 7-bosqich — Jonli darslar

- **2026-10-31 — Video/audio: LiveKit.** `livekit-server-sdk` bilan server tokeni (`/api/live/[id]/token`, 4 soat,
  o'qituvchiga `roomAdmin`/`roomRecord`), mijozda `@livekit/components-react` `VideoConference`. LIVEKIT_* sozlanmagan
  bo'lsa, video bloki o'rniga izoh ko'rsatiladi — dars (umumiy doska + AI yordamchi) baribir ishlaydi.
- **2026-10-31 — Umumiy doska sinxronizatsiyasi LiveKit'dan mustaqil.** Kalitsiz ham ishlashi (SPEC 11) va Vercel
  serverless'da ham ishonchli bo'lishi uchun: mijoz o'zgargan elementlarni POST qiladi (300 ms debounce), har 1 s da
  `?rev=` bilan so'raydi. Server element darajasida birlashtiradi (Excalidraw hamkorlik qoidasi: katta `version`
  yutadi, teng bo'lsa kichik `versionNonce`), Serializable tranzaksiya + qayta urinish. Kechikish ~1 s — dars
  uchun yetarli; kelajakda LiveKit data channel orqali tezlashtirish mumkin.
- **2026-10-31 — Chizish huquqi.** Standart holatda faqat o'qituvchi chizadi; o'qituvchi bitta tugma bilan
  o'quvchilarga ruxsat beradi. Server ham tekshiradi (ruxsatsiz POST → 403).
- **2026-10-31 — Bitta guruhda bitta faol dars.** Yangi dars boshlanganda oldingi faol dars yopiladi.
  O'quvchilar faol darsni "Uy vazifalari" sahifasidagi banner orqali ko'radi.
- **2026-10-31 — Dars yozuvi (ixtiyoriy).** LiveKit Egress `RoomComposite` → MP4; fayl saqlash joyi LiveKit/Egress
  serveri konfiguratsiyasida belgilanadi. Tugma faqat LiveKit sozlangan bo'lsa ko'rinadi; dars tugaganda yozuv to'xtatiladi.
- **2026-10-31 — AI yordamchi o'qituvchiga.** "Tezkor misol" — `fast` model (Haiku), tanlangan skill va qiyinlik
  bo'yicha bitta original misol + yechim; "Doskaga qo'yish" bilan umumiy doskaga matn sifatida tushadi.
  MOCK rejimda shablon generatoridan olinadi.

## 8-bosqich — Sayqal va deploy

- **2026-10-31 — Kirish imkoniyati.** Playwright + axe-core (WCAG 2 A/AA) asosiy sahifalarda; "serious/critical"
  buzilishlar CI'da xato hisoblanadi. Topilganlar tuzatildi: matn ichidagi havolalar tagiga chiziladi, progress
  bar'larga nom, yorug' rejimda `warning/success/danger` ranglari kontrast ≥4.5:1 ga to'q qilindi. Excalidraw
  canvas'i (uchinchi tomon) auditdan chiqarildi. Skip-link, `aria-live` fikr-mulohazalar, `prefers-reduced-motion`.
- **2026-10-31 — Unumdorlik.** Og'ir kutubxonalar (Excalidraw, MathLive, LiveKit, jsPDF) faqat kerakli sahifada
  dinamik yuklanadi; `lucide-react` uchun `optimizePackageImports`; KaTeX server tomonda render qilinadi; darslar
  va audio keshlanadi; DB indekslari (`attempts(user_id, created_at)`, `questions(skill_id, difficulty)`, `ai_usage`).
- **2026-10-31 — Migratsiyalar.** `prisma/migrations/0001_init` (sxemadan yasalgan); production'da
  `prisma migrate deploy` (Vercel build). Lokal ishlab chiqishda `db push` qoladi.
- **2026-10-31 — Deploy.** Vercel: Root Directory = `apps/web`, `apps/web/vercel.json` (region `fra1` — O'zbekistonga
  yaqin Yevropa). Verifier — Docker konteyner, faqat ichki tarmoq.
- **2026-10-31 — To'lovlar (SPEC 9).** `PaymentProvider` interfeysi; `StubPaymentProvider` tarifni darhol 30 kunga
  yoqadi (faqat demo); Payme/Click — `NotImplemented` (keyingi bosqich). Narxlar (taklif): plus 49 000, pro 99 000 so'm/oy.
- **2026-10-31 — Login cheklovi.** Bitta login uchun daqiqasiga 10 urinish (in-memory, instansiya bo'yicha); ko'p
  instansiyali muhitda umumiy limiter (Redis/Upstash) tavsiya etiladi.
- **2026-10-31 — Demo hisoblar.** `SEED_DEMO_USERS=false` bo'lsa seed faqat kontentni yuklaydi.

# SPEC-2 (2-qism)

## 9-bosqich — Geometriya asboblari

- **2026-10-31 — Excalidraw ustidagi aniq asboblar qatlami.** OpenBoard'dagi kabi aylanadigan "fizik" chizg'ich/sirkul
  rasmlari o'rniga aniq **konstruksiya asboblari** tanlandi: asbob yoqilganda shaffof qatlam sichqoncha/barmoq
  harakatini ushlaydi, jonli oldindan ko'rinish va o'lchov (uzunlik, radius, burchak) ko'rsatadi, natija oddiy
  Excalidraw elementlariga aylanadi (keyin tahrirlash, eksport, AI'ga ko'rsatish, jonli sinxronizatsiya ishlaydi).
- **Asboblar:** chizg'ich (kesma + uzunlik), sirkul (1-harakat: radius, 2-harakat: yoy; ≥355° — aylana), transportir
  (ikki nur + yoy + gradus), muntazam n-burchak (3–12), erkin ko'pburchak/uchburchak (uchlari harflanadi, tomon
  uzunliklari va ichki burchaklar yoziladi), harfli nuqta, koordinata o'qlari (shkala bilan), funksiya grafigi
  (`y = f(x)`, mathjs; asimptota va aniqlanmagan nuqtalarda uziladi), 6 rang.
- **Aniqlik:** katakka yopishish (20 px = 1 birlik; Alt — o'chirish), Shift — 15° qadam. O'lchovlar birlikda
  (katak). Burchaklar matematik yo'nalishda (soat strelkasiga teskari, y yuqoriga).
- Asboblar ham shaxsiy doskada, ham jonli darsning umumiy doskasida (chizish ruxsati bo'lsa) ishlaydi.

## 10-bosqich — Dars sahnasi (material + doska, AI ustoz)

- **2026-10-31 — Dars formati: "sahna ssenariysi".** AI bitta tuzilmali JSON qaytaradi: `materialLatex` (chap panel
  uchun darslik matni) + `steps[]` (har qadamda: `say` — gapiradigan matn, `materialRef` — materialdagi `\label`,
  `board[]` — doskadagi harakatlar, ixtiyoriy `check` savoli) + `summary`. Doska harakatlari: write, formula, line,
  circle, polygon (harflar bilan), point, angle, axes, plot, newPage. Koordinatalar katak birligida, har qadamning
  "rasm qutisi" (16×16, markaz — boshlang'ich nuqta, y yuqoriga) ichida — AI piksel hisoblamaydi.
- **2026-10-31 — Doskada yozish/chizish.** `BoardRunner` harakatlarni ketma-ket bajaradi: chiziqlar qalam bilan
  chizilgandek bosqichma-bosqich paydo bo'ladi, matn/formula asta ko'rinadi; chapda konspekt ustuni, o'ngda rasm
  qutisi; har harakatdan keyin doska butun sahifani ko'rsatadi. Formulalar MathJax SVG. Tezlik ovoz davomiyligiga
  moslanadi. Dars o'rtasidan davom ettirilganda oldingi qadamlar animatsiyasiz qayta chiziladi.
- **2026-10-31 — Ovoz bilan sinxron.** Har qadamda ovoz va doska parallel ishlaydi; ikkalasi tugagach keyingi qadam.
  Pauza ikkalasini to'xtatadi. "Savol berish" darsni to'xtatadi, savol dars konteksti bilan oqimda javoblanadi
  (`/api/stage/ask`), "Darsga qaytish" aynan to'xtagan joydan davom ettiradi.
- **2026-10-31 — LaTeX muhiti.** To'liq LaTeX kompilyatsiyasi (TeX Live) serverda og'ir va xavfli, shuning uchun
  o'zimizning "LaTeX-lite" renderer (bo'limlar, `\label`, ta'rif/teorema/misol/mashq/isbot muhitlari (tilga mos
  sarlavha va raqamlash), ro'yxatlar, jadval, `\[...\]`, `align`, KaTeX bilan formulalar; HTML xavfsiz escape).
  Shu matnni to'liq `.tex` hujjat sifatida yuklab olish mumkin (pdflatex/xelatex bilan kompilyatsiya qilinadi).
- **2026-10-31 — Kesh.** Kurrikulum mavzusi uchun sahna darsi `lessons` jadvalida `level = "stage"` bilan til
  bo'yicha bir marta yaratiladi. Materialda mavzuning nazariyasi va yechilgan misollari manba sifatida beriladi.
- **2026-10-31 — Telefon.** Kichik ekranda "Material / Doska" tablari; katta ekranda ikkiga bo'lingan sahna.

## 11-bosqich — Kurslar (mavzular ro'yxatidan AI darslik)

- **2026-10-31 — Model.** `courses` (sarlavha, tillar, ixtiyoriy kitob, draft/published) → `course_lessons`
  (tartib, sarlavha, maqsadlar, kitob sahifalari oralig'i) → `course_lesson_contents` (har til uchun AI yozgan
  material + doska ssenariysi, bir marta yaratiladi) → `course_enrollments` (o'quvchi xatcho'pi: joriy dars, qadam,
  tugatilgan darslar soni).
- **2026-10-31 — Admin oqimi.** Admin faqat sarlavha, tillar va mavzular ro'yxatini kiritadi (har qatorda bitta;
  ixtiyoriy maqsadlar `|` dan keyin `;` bilan). Reja matn ko'rinishida tahrirlanadi. "Darslarni oldindan yozish" —
  barcha darslarni tanlangan tilda oldindan yaratadi (o'quvchi kutmaydi); aks holda dars birinchi ochilganda yaratiladi.
- **2026-10-31 — Uzluksizlik.** Har dars generatsiyasida kurs nomi, dars maqsadlari va oldingi 3 dars sarlavhasi
  beriladi ("o'tgan darsda …") — AI darslarni ketma-ket bog'lab olib boradi.
- **2026-10-31 — "To'xtagan joydan davom".** Har qadamdan keyin progress saqlanadi; xatcho'p faqat oldinga siljiydi
  (oldingi darsni qayta ko'rish uni orqaga qaytarmaydi); dars tugasa — keyingi darsga, 0-qadamga. Dars ochilganda
  oldingi qadamlar doskaga animatsiyasiz qayta chiziladi.
- **2026-10-31 — Mock kontent.** Demo rejimda yaratilgan dars `mock = true` bilan saqlanadi va kalit ulangach
  haqiqiy AI darsi bilan almashtiriladi.

## 12-bosqich — Kitoblar (adabiyot asosida darslar)

- **2026-10-31 — Quvur.** PDF yuklash → saqlash (Supabase Storage `books` yoki `.data/books`) → har sahifa matni
  (`unpdf`, qatorlar y-koordinata bo'yicha tiklanadi) → skanerlangan bo'lsa (sahifalarning >60% i deyarli bo'sh)
  OCR: 5 sahifalik PDF bo'laklari Claude'ga `document` bloki sifatida yuboriladi (formulalar LaTeX'da) → reja.
  Matn sahifama-sahifa `book_pages` da saqlanadi — darslar aynan o'z sahifalari matni asosida yoziladi.
- **2026-10-31 — Rejani aniqlash (avval evristika, so'ng AI).** 1) Mundarija (`Mundarija/Содержание/Оглавление/
  Contents`, "Sarlavha .... 12" qatorlari); bosma bet raqami PDF sahifasiga sarlavhalarni matnda topish orqali
  hisoblangan siljish bilan moslanadi. 2) Mundarija bo'lmasa — sahifa boshidagi sarlavhalar (`§ 5.`, `12-mavzu`,
  `Тема 3`, `Lesson 4` …). 3) Hech narsa bo'lmasa — 4 sahifalik bo'laklar. Kalit ulanganda Claude (`content` tier)
  evristik qoralamani, mundarija matnini va har sahifaning birinchi qatorlarini ko'rib yakuniy rejani (maqsadlar bilan)
  tuzadi: kitobning o'z rejasi bo'lsa — aynan unga amal qiladi, bo'lmasa — 45 daqiqalik darslar rejasini o'zi tuzadi.
- **2026-10-31 — Admin bir marta sozlaydi.** Reja ko'rib chiqiladi → "Shu reja bo'yicha kurs yaratish" (tillar
  tanlanadi) → kurs sahifasida reja tahrirlanadi (`| p.12-18` bilan sahifa oralig'i ham) → nashr. Keyin AI har bir
  darsni o'sha sahifalar matni asosida yozadi (manbadan tashqariga chiqmaslik ko'rsatmasi bilan) va har tilda keshlaydi.
- **2026-10-31 — Cheklov.** Yuklash route handler orqali (80 MB gacha). Vercel serverless'da so'rov tanasi ~4.5 MB
  bilan cheklangan — katta kitoblar uchun lokal/VPS server yoki keyinroq Supabase'ga to'g'ridan-to'g'ri (signed URL)
  yuklash kerak. Tahlil yuklash so'rovi ichida bajariladi (katta kitob bir necha daqiqa); fon navbati — keyingi qadam.

## 13-bosqich — Lokal ovoz servisi (GPU, ovoz klonlash)

- **2026-10-31 — Alohida servis `services/tts`.** FastAPI, dvigatellar adapter sifatida (og'ir kutubxonalar
  dangasa import qilinadi): MMS-TTS (o'zbek lotin, ru, en), XTTS-v2 (ovozni 6–30 s namunadan klonlash; ru/en/tr …),
  Piper (CPU'da tez; o'z yozuvlarida o'qitilgan ovozlar), dummy (testlar). Til bo'yicha marshrut `TTS_ROUTES`,
  ishlamayotgan dvigateldan keyingisiga o'tiladi. Ixtiyoriy Bearer token. GPU Dockerfile + docker-compose `tts` profili.
- **2026-10-31 — Halol cheklov: o'zbek tilida ovoz klonlash.** Ochiq modellarda o'zbek tilida tayyor klonlash yo'q
  (XTTS o'zbekni qo'llamaydi), MMS va XTTS vaznlari notijorat litsenziyada. Shuning uchun standart marshrut
  `uz=mms, ru/en=xtts` (sinov/notijorat) va tijorat uchun tavsiya — o'qituvchi ovozida Piper'ni fine-tune qilish
  (o'z yozuvlari, MIT kodi). Bu `services/tts/README.md` da qadamlar bilan yozildi. Azure — zaxira.
- **2026-10-31 — Veb integratsiya.** `TTS_PROVIDER=local` (+ `LOCAL_TTS_URL`, `LOCAL_TTS_TOKEN`, `LOCAL_TTS_VOICE`):
  matn serverda sintez qilinadi (formula → so'z moduli orqali), WAV sifatida keshlanadi (DB + disk/Supabase), mijoz
  `playbackRate` bilan tezlikni o'zgartiradi; servis javob bermasa — brauzer ovoziga o'tiladi. Kesh kaliti
  provayder + ovoz + matn, shuning uchun ovoz almashtirilsa yangi audio yaratiladi.

# SPEC-3 (3-qism)

## 14-bosqich — Bilim bazasi modeli

- **2026-10-31 — `skills` jadvali = bazaning tushunchasi.** Alohida jadval yaratish o'rniga mavjud `skills` kengaytirildi
  (kind, area, gradeFrom/To, status draft/review/published, source seed/ai/book/program/manual, aliases). Sabab: mashq,
  mahorat (BKT/SM-2), savollar, diagnostika, reja allaqachon `skillId` bilan ishlaydi — hammasi o'zgarishsiz bazaga
  ulanadi. Har tushunchaning bitta "uy" mavzusi bor (`topicId`); boshqa dasturlar uni `topic_skills` orqali
  qayta ishlatadi (nusxa olinmaydi).
- **Grafik:** `skill_edges` (from → to = "from oldin o'rganiladi"); sikl yaratadigan bog'liqlik rad etiladi.
  Algoritmlar (yopilish, o'qitish tartibi — Kahn + daraja ustuvorligi) sof funksiyalar va testlar bilan.
- **Baza elementlari:** `kb_items` (theory/example/method/strategy/note). `trackId` bo'sh — umumiy baza; to'ldirilgan —
  dastur qatlami. "Bazaga ko'chirish" tugmasi dastur elementini umumiy bazaga o'tkazadi (SPEC-3 §2).
- **Dasturlar = treklar** (`tracks` ga kind, startGrade/endGrade, examFormat, status qo'shildi). Dastur daraxtidagi har
  mavzu o'z tushunchalari + bazadan olingan tushunchalarni ko'rsatadi (`getTrackTree`, `trackSkillsOrdered`).
- **Kitob ↔ tushuncha:** `book_skills` (sahifa oralig'i bilan), kurs darslari `skillIds` bilan (17-bosqichda to'ldiriladi).

## 15-bosqich — Bazani kengaytirish mexanizmi

- **1–11-sinf skeleti** (`packages/content/src/base/school.ts`): 11 sinf, 43 bo'lim, 90 o'z tushunchasi + bazadagi
  SAT/6-sinf tushunchalari qayta ishlatiladi (masalan, 7-sinf "Chiziqli tenglama" = SAT tushunchasi, nusxa yo'q),
  148 bog'liqlik. Boshlang'ich/o'rta/yuqori sinf treklari endi sinf → bo'lim → tushuncha. Eski kontur tushunchalari
  (savolsiz, seed) seed paytida tozalanadi.
- **Fon vazifalari navbati** (`jobs` jadvali, Postgres `FOR UPDATE SKIP LOCKED` — bir nechta worker xavfsiz),
  3 urinishgacha eksponensial kutish bilan qayta urinish, osilib qolgan vazifalarni qayta navbatga qo'yish.
  `pnpm worker` (Node `react-server` sharti bilan, server modullarini to'g'ridan-to'g'ri ishlatadi). Admin sahifasi
  `/admin/jobs` ("Hozir bajarish" — worker'siz muhit uchun).
- **Vazifalar:** `kb.generate_content` (nazariya + 3 misol + 15 mashq; savollar SymPy bilan qayta hisoblanadi,
  mos kelmasa tashlanadi, verifier bo'lmasa qoralama), `kb.expand_topic` (AI yetishmayotgan tushunchalarni taklif
  qiladi → takror tekshiruvi → mavjudiga ulash yoki `draft` holatida yaratish + bog'liqliklar + kontent vazifasi),
  `kb.fill_track` (dasturdagi bo'sh tushunchalar uchun kontent vazifalari), `course.pregenerate`.
- **Takrorni aniqlash:** barcha tillardagi nom va muqobil nomlar bo'yicha belgi trigrammalari (Dice) + so'z
  Jaccard; o'zbek apostroflari, `ё`, to'xtash so'zlari normallashtiriladi. ≥ 0.80 — takror (ulanadi), 0.55–0.80 —
  "o'xshash" belgisi bilan yangi qoralama (admin qaraydi). Embeddinglar keyinroq (kalit va hajm kerak bo'lganda).
- **Sifat nazorati:** AI yaratgan har bir tushuncha `draft` → kontent yozilgach `review` → faqat admin `published`
  qiladi; o'quvchilar faqat nashr qilinganlarini ko'radi. Savollar mavjud kontent navbatiga tushadi.
- **Demo rejim:** soxta matn bazaga yozilmaydi (faqat `note` elementi, `source = mock`); shabloni bor tushunchalarga
  haqiqiy tekshirilgan mashq savollari qo'shiladi.

## 16-bosqich — Dasturlar va imtihon formatlari

- **Dasturlar:** Milliy sertifikat (5–11-sinf + imtihon), Abituriyent (5-sinfdan OTMgacha), EGE profil, EGE baza,
  OGE (Rossiya), SAT/GRE/GMAT (xalqaro). Har biri o'z birliklari/tushunchalari bilan, umumiy bazadan esa
  `grade:a-b` / `area:x` tanlovlari orqali kerakli tushunchalarni tortadi (nusxa olinmaydi).
- **Imtihon formati** — dasturdagi `examFormat` JSON (qismlar → topshiriqlar: raqam, ball, tur mc/numeric/extended,
  savol havzasi). Admin tahrirlay oladi; kodga qattiq yozilmagan. Tuzilma rasmiy manbalar asosida: EGE/OGE — FIPI
  demoversiyalari va spetsifikatsiyalari (fipi.ru), Milliy sertifikat — Bilim va malakalarni baholash agentligi
  (uzbmb.uz) e'lon qilgan test tuzilmasi.
- **Ball tizimi:** `table` (EGE birlamchi → test ballari jadvali), `grades` (OGE baholari), `scaled-levels`
  (Milliy sertifikat: A+/A/B+/B/C+/C darajalari), `linear` (SAT kabi). Jadvallar har yili o'zgaradi — bular
  **taxminiy** va natija sahifasida shunday deb ko'rsatiladi; admin yangilaydi.
- **Kengaytirilgan javobli** topshiriqlar (EGE 2-qism) hozircha yakuniy javob bo'yicha tekshiriladi (to'liq ball
  yoki 0); yechim bosqichlarini AI baholashi — keyingi ish.
- Mock imtihon mavjud `MockRunner` komponentini qayta ishlatadi (topshiriq raqamlari, sarlavha, amallar parametr),
  oylik mock limiti umumiy (tarif bo'yicha).

## 17-bosqich — Kitob ↔ baza

- **Yuklash fon vazifasi:** API faqat PDF'ni saqlaydi va `book.ingest` vazifasini qo'yadi (darhol shu jarayonda
  boshlanadi, yiqilsa worker qayta urinadi). Katta skan kitoblar (OCR) so'rov vaqtiga bog'liq emas. Sahifa ish
  davomida o'zini yangilab turadi.
- **Bazaga bog'lash (`book.map_concepts`):** har bir reja darsi uchun (1) mahalliy moslash — dars nomi bilan
  o'xshashlik (≥ 0.55) yoki ko'p so'zli tushuncha nomi dars matnida uchrashi, kitob sinfi oralig'ida (sinf−2…sinf+1);
  arxivlangan dasturlar tushunchalari hisobga olinmaydi; (2) AI kaliti bo'lsa — yetishmayotgan tushunchalar taklifi →
  takror tekshiruvi → mavjudiga bog'lash yoki `draft`, `source = book`, `sourceRef = book:<id>:p<a>-<b>` bilan
  yaratish. Yangi tushunchalarning "uyi" — yashirin `library` treki (kitob uchun bo'lim/mavzu).
- **Kitob bazani kengaytiradi:** kitobdan kelgan tushunchaga kontent yozilganda (`kb.generate_content`) o'sha
  kitobning sahifalari (≤ 10 bet) manba matn sifatida beriladi — nazariya kitobga sodiq bo'ladi; admin tasdiqlaydi.
- **Kitobga yo'naltirish:** kitob kursining darslari o'z sahifalaridagi tushunchalarni oladi (`skillIds`, sahifalar
  kesishishi bo'yicha) — kurs sahifasida dars ostida shu tushunchalar bo'yicha mashq. Mavzu darsida esa "Kitobda:
  «…», 3–6-betlar" havolasi nashr qilingan kitob kursiga olib boradi.

## 18-bosqich — Maqsad → yo'l

- **Maqsad** = `program_enrollments` (dastur, boshlang'ich sinf, imtihon sanasi, haftalik daqiqa). Bir vaqtda bitta
  faol dastur; tarix saqlanadi. Onboarding va "Shu dasturni tanlash" yozuv yaratadi.
- **Yo'l** (`lib/path.ts`, sof funksiya): dastur tushunchalari + dasturdan tashqaridagi, lekin o'quvchi bilmagan
  zarur poydevor tushunchalar; tartib — bog'liqlik grafigi bo'yicha (sinf, keyin dastur tartibi). Holat:
  o'zlashtirildi (p ≥ 0.85), zaif (≥ 3 urinish va p < 0.6), o'rganilmoqda, navbatda, **"bilaman deb hisoblangan"**
  (hozirgi sinfdan oldingi material, urinish yo'q). Agar bunday tushunchaning o'z poydevori zaif bo'lsa — navbatga
  qaytadi. 7-sinf o'quvchisi 5-sinfdan qayta boshlamaydi, lekin "Joylashtirish testi" shu taxminlarni tekshiradi
  (diagnostika faqat shu tushunchalar bo'yicha).
- **Sur'at:** 1 tushuncha ≈ 45 daqiqa (dars + mashq + takrorlash) — haftalik vaqtdan sig'im, imtihon sanasigacha
  kerakli sur'at va taxminiy yakun. Yetmasa — vaqtni oshirish yoki guruh/individual darsni tavsiya qiladi.
- **Kunlik reja** endi yo'l tartibidan foydalanadi va "bilaman deb hisoblangan"larni yangi dars sifatida bermaydi.

## 19-bosqich — Obuna turlari, jonli darslar jadvali

- **Mahsulotlar** (`products`, admin `/admin/products` da tahrirlanadi, seed tahrirlarni ustidan yozmaydi):
  mustaqil (bepul), AI darslar, guruh, kichik guruh (3–6), individual. Har birida: AI darajasi (limitlar), dasturlar
  doirasi (bo'sh = hammasi), 30 kunlik davrdagi jonli darslar soni, narx (so'm). Boshlang'ich narxlar — taxminiy,
  admin o'zgartiradi.
- **Obuna** (`user_products`): 30 kunlik davr, qolgan darslar hisobi; qayta obuna — muddat uzayadi va darslar
  qo'shiladi; yangi davrda ishlatilmagan darslar o'tmaydi. To'lov — sinov (stub), Payme/Click kalitlari bilan
  `subscribe()` ichiga ulanadi. Eng yuqori faol mahsulot darajasi `subscriptions.tier` ga yoziladi — AI limitlari
  avtomatik moslashadi.
- **Jadval** (`teacher_slots`): o'qituvchi individual (1 o'rin), kichik guruh (3–6) yoki ochiq guruh darsini qo'yadi;
  o'z guruhi uchun dars — a'zolar band qilmasdan qatnashadi. Bir vaqtda ikki dars bo'lmaydi (kesishma tekshiruvi).
  Vaqt o'qituvchi brauzerining vaqt mintaqasida kiritiladi va UTC da saqlanadi; ko'rsatish — foydalanuvchi mintaqasida.
- **Band qilish** (`bookings`): mos turdagi, dars vaqtida amal qiladigan, darsi qolgan obuna kerak (eng tez tugaydigani
  ishlatiladi); slot qatori `FOR UPDATE` bilan qulflanadi — oxirgi o'rinni ikki kishi ololmaydi. Darsdan 30 daqiqa
  oldin yopiladi. Bekor qilish: ≥ 12 soat oldin — dars hisobga qaytadi; o'qituvchi bekor qilsa — hammaga qaytadi.
- **Davomat:** o'qituvchi belgilaydi (qatnashdi/qatnashmadi), guruh a'zolari uchun ham yozuv yaratiladi.
- **Jonli xona** darsga bog'lanadi (`live_rooms.slot_id`, `group_id` endi ixtiyoriy): band qilgan o'quvchilar yoki
  guruh a'zolari kira oladi.

## 20-bosqich — O'z serverga deploy

- **Docker Compose** (`deploy/`): `caddy` (avtomatik HTTPS, 100 MB yuklash), `web`, `worker` (shu image, boshqa
  buyruq; `--scale worker=N`), bir martalik `migrate` (migratsiyalar + idempotent seed — har yangilanishda),
  `db` (Postgres 16, port tashqariga ochilmaydi), `verifier`, `tts` (`--profile gpu`). Kitoblar va audio — web va
  worker uchun umumiy hajmlarda.
- **Image:** `node:22-bookworm` (to'liq) — openssl/CA sertifikatlari bor, apt kerak emas (cheklangan tarmoqlarda
  ham quriladi). Runtime'da prisma CLI va tsx kerak (migratsiya, seed, worker), shuning uchun butun workspace
  ko'chiriladi; Next build keshi va musl kompilyatori olib tashlanadi (4.4 → 3.2 GB). Keyinroq kichraytirish:
  worker'ni oldindan kompilyatsiya qilish va Next `standalone` chiqishi.
- **Proksi CA:** TLS'ni ushlab qoladigan proksi ortida `--secret id=ca,...` bilan quriladi (image ichiga yozilmaydi).
- **Migratsiya `0002_kb_programs_books_subscriptions`:** 9–19-bosqichlardagi sxema o'zgarishlari (ilgari faqat
  `db push` bilan sinalgan edi). Tekshirildi: bo'sh baza → `migrate deploy` → sxema bilan farq yo'q → seed.
- **Sog'liq:** `/api/health` (bazani tekshiradi) — Docker healthcheck va Caddy uchun.
- **Zaxira:** `deploy/backup.sh` — `pg_dump` + yuklangan fayllar, 14 kun saqlanadi (cron).
- **Sinov:** butun stek konteynerlarda ko'tarildi, e2e testlar `E2E_BASE_URL=https://localhost` bilan Caddy orqali
  o'tkazildi (30/30; ovoz testi mock TTS talab qiladi, shuning uchun bu rejimda chiqarildi), alohida worker
  konteyneri navbatdagi vazifani bajardi, zaxira skripti ishladi.

## Brend: MathUz → OnlineMath

- Foydalanuvchi ko'radigan nom **OnlineMath** (domen `onlinemath.uz`): interfeys matnlari (uz/ru/en), AI o'qituvchi
  tanishtiruvi, yuklab olinadigan fayllar, hujjatlar, demo hisoblar (`*@onlinemath.uz`; eski `*@mathuz.dev` seed
  paytida ma'lumotlari bilan ko'chiriladi).
- Ichki identifikatorlar (`@mathuz/*` paketlar, `mathuz_session` cookie, Docker loyiha/hajm nomlari, repo) ataylab
  o'zgartirilmadi: foydalanuvchiga ko'rinmaydi, ishlayotgan serverda hajmlarni qayta nomlash ma'lumot ko'chirishni
  talab qiladi. Keyinroq alohida, rejalashtirilgan ish sifatida.

## SPEC-4 boshlanishi — obuna iqtisodi va AI byudjeti

- Tarif siyosati (`lib/plans.ts`): kunlik jonli AI so'rovlari, 30 kunlik shaxsiy AI xarajati chegarasi, ochiq dars
  darajasi, oyiga yozdirish mumkin bo'lgan yangi darslar. Bepul: 0 / $0 / asosiy / 0. AI darslar: 40 / $1.5 / to'liq /
  10. Pro va markaz: 150 / $5 / chuqur / 30. Test: har pullik tarifning AI chegarasi narxining 30% idan past.
- AI chaqiruvlari ikki turga bo'lindi: `live` (bitta o'quvchiga javob) va `generate` (hammaga keshlanadigan yangi dars).
  Rad etish sababi (`plan | daily | monthly | budget`) foydalanuvchiga tushunarli matn va obunaga havola bilan ko'rsatiladi.
- Platforma oylik byudjeti (`app_settings`, standart `AI_MONTHLY_BUDGET_USD=40`): jonli AI, dars yozish va fon
  vazifalari oldidan tekshiriladi. API kalitda chegara yo'qligi sababli shu himoya birinchi qilindi. Admin `/admin/usage`
  da sarf va chegarani ko'radi va o'zgartiradi.
- Bepul o'quvchi uchun hali yozilmagan mavzu darsi — bazadan yig'ilgan asosiy dars (AI'siz, 0 xarajat); doska darsi
  yozilmaydi, o'rniga obuna sahifasiga yo'naltiruvchi karta.

## 21-bosqich — Dars ustozi (reja → yozish → tekshirish)

- `packages/ai/src/features/lesson-engine.ts`: metodika (bog'lanish → motivatsiya → kashf → ta'rif → usul → misollar
  zinapoyasi → tipik xatolar → mashq → xulosa), sinf uslubi (5–6 / 7–9 / 10–11 / imtihon), chuqurlik (To'liq 6–8
  qism ~25 daq, Chuqur 8–11 qism ~40 daq), doska qoidalari (qatorma-qator, rang bilan urg'u, chizmalar), LaTeX qoidalari.
- Reja — `content` modeli (Opus), yuqori effort; har qism alohida — `tutor` modeli (Sonnet), o'rta effort. Bitta katta
  so'rov o'rniga kichiklari: sifat yuqori, JSON kesilmaydi, bitta qism xatosi butun darsni yo'qotmaydi. `max_tokens`
  bilan kesilgan javob aniq xato bilan to'xtatiladi.
- Tekshiruvchi (`lib/lesson/check.ts`, sof funksiya): har formula KaTeX bilan kompilyatsiya, `$` muvozanati, preambula
  taqiqi, doska qatori uzunligi, grafik ifodasi (mathjs), nuqtalar −8..8 da, savol javob indeksi va takror variantlar.
  Xato topilsa — qism bir marta xatolar ro'yxati bilan qayta yoziladi; qolgan izohlar adminga ko'rsatiladi.
- Dars fon vazifasida yoziladi (`lesson.write`), sahifa "tayyorlanmoqda" holatini foiz bilan ko'rsatadi va o'zi
  yangilanadi; tayyor dars hamma uchun saqlanadi (`lessons.level = board-full | board-deep`).
- Kirish: tarifning eng chuqur darajasi; yo'q bo'lsa yoziladi (limit va byudjet doirasida). Bepul — faqat namuna yoki
  boshqa darajadagi darsning birinchi qismi (tizer) + obunaga chaqiriq. Admin `/admin/lessons` da namuna belgilaydi,
  qayta yozadi, o'chiradi.
- API sxemalari: Claude API tuple (`items` massiv) qabul qilmaydi — `sanitizeSchema` umumiy elementga aylantiradi; barcha
  sxemalar test bilan tekshiriladi.

## 23-bosqich — Doskada qo'lda yozish

- Matn va formulalar chapdan o'ngga, qalam (✏️) bilan "yoziladi": qator fon rangidagi niqob ostidan ochiladi, yozish
  vaqti uzunlikka mos (~55 ms/belgi, 0,5–4 s), qadam tezligi ovoz davomiyligiga moslanadi.
- Excalidraw qo'lyozma shriftlari (Excalifont/Virgil va b.) o'z serverimizda (`public/excalidraw-assets`,
  `EXCALIDRAW_ASSET_PATH`) — CDN'siz ham qo'lyozma ko'rinadi (13 MB'lik CJK shrift olinmagan).
- Yangi doska amallari: `underline` (oxirgi qator tagiga chizish), `box` (natijani ramkaga olish).
- Kamera: doska daftar sahifasi kabi — sahifa kengligiga mos o'zgarmas masshtab, yozilayotgan qator ko'rinib turadi
  (avval bitta qatorga kattalashib ketardi). Darsda asboblar paneli yashiringan; "Doskada yozish" tugmasi o'quvchiga
  asboblarni yoqadi.

## 28-bosqich (1-qism) — Ilova qobig'i: yig'iladigan menyu, telefon menyusi, fokus rejimi

- Kompyuter (≥1024px): chapda guruhlangan menyu ustuni (O'qish / Mashq va imtihon / Darslar / Hisob; o'qituvchi,
  ota-ona, admin uchun o'z guruhlari), ikonka bilan; bir bosishda 72px ikonka-ustunga yig'iladi, holat cookie'da
  (sahifa yuklanganda sakramaydi). Faol bo'lim — eng aniq mos keladigan manzil.
- Telefon/planshet: yuqorida menyu tugmasi (chapdan chiqadigan panel, portal orqali — sticky header ichida qolib
  ketmaydi), pastda 4 asosiy bo'lim + "Yana". Kontent pastki menyu ostida qolmaydi.
- Dars ekrani: "Fokus" — menyu yig'iladi va dars butun ekranga ochiladi.
- Tepadagi panelda faqat til, mavzu, seriya va chiqish; bo'limlar menyuda.

## 24-bosqich — Interaktiv dars

- Dars qismlari (reja segmentlari) dars ustida "chip"lar qatori: hozirgi qism ajratilgan, o'tilganlari yashil; bosilsa
  shu qismning boshidan davom etadi (doska shu joygacha bir zumda tiklanadi).
- "Tushunmadim": savol oynasi ochilib, "shu joyni boshqacha, oddiyroq va yangi misol bilan tushuntiring" so'rovi
  avtomatik yuboriladi (jonli AI — tarif limitlari bilan).
- Mavzu darsida ham "to'xtagan joydan davom etish" (`stage_progress`): har qadam boshlanishida saqlanadi, chunki
  o'quvchi qadam o'rtasida chiqib ketishi mumkin.

## 22-bosqich — Darsliklardan metodika

- Kitob tushunchalarga bog'langach (`book.map_concepts`), `book.methods` vazifasi har reja darsi sahifalarida bog'langan
  tushunchalarni kitob **qanday o'qitishini** tahlil qiladi (kirish/motivatsiya, tushuntirish tartibi, misol va
  mashqlar zinapoyasi, tipik xatolar) — matn emas, uslub. Arzon `fast` modeli.
- Natija bazada `kb_items.type = method`, `source = book`, `sourceRef = book:<id>:p<a>-<b>` (ichki ko'rsatma, o'quvchiga
  ko'rinmaydi). Dars yozuvchisi mavzu va kurs darslarida shu izohlarni `methodNotes` sifatida oladi.
- Kitobsiz mavzular uchun umumiy metodika va sinf uslubi promptning o'zida (21-bosqich).

## 26-bosqich — LaTeX muhiti

- AI uchun qat'iy LaTeX qoidalari (21-bosqich promptida) + tekshiruvchi: KaTeX kompilyatsiyasi, `$` muvozanati,
  `\begin`/`\end` soni, preambula taqiqi.
- Admin muharriri `/admin/lessons/<id>`: chapda manba, o'ngda darslik ko'rinishi (jonli), izohlar yozish paytida;
  kompilyatsiya bo'lmaydigan formula bilan saqlanmaydi (serverda ham tekshiriladi). Doska ssenariysi o'zgarmaydi.
- O'quvchi uchun konspekt `/stage/topic/<id>/print`: maqsadlar, material, xulosa; brauzerning "PDF sifatida saqlash"
  bilan PDF bo'ladi (ilova qobig'i chop etishda yashiriladi). `.tex` yuklab olish saqlangan.

## 25-bosqich — Daraja va obuna (yakun)

- Darajalar: Asosiy (bepul, bazadan matnli dars) / To'liq (AI darslar: doskada 20–30 daq) / Chuqur (Pro: 35–45 daq,
  isbotlar, imtihon/olimpiada misollari). Obuna sahifasida darajalar jadvali va admin belgilagan namuna darslar ro'yxati.
- Shaxsiy moslash: darslar umumiy (kesh), shuning uchun moslash dars atrofida — mavzuga kerakli, lekin o'quvchida zaif
  (≥2 urinish, p < 0.6) oldingi tushunchalar darsdan oldin "avval takrorlang" havolalari bilan ko'rsatiladi.

## 27-bosqich — Audit (1-qism) va 28 (2-qism): bosh sahifa

Barcha rollar sahifalari (30 ta) skrinshot bilan ko'rib chiqildi; topilganlar tuzatildi:
- "Mock testlar" ro'yxatida har bir boshlangan dastur imtihoni (EGE va b.) takror chiqardi — ular o'z sahifasida,
  ro'yxatdan chiqarildi.
- Demo o'quvchi dasturga yozilmagan edi (onboarding o'tgandek seed qilinadi).
- Kurslar bo'sh bo'lsa — tushuntirish va mavzularga yo'llanma.
- Mavzu darsi sahifasi va xaritada doska darsiga ko'zga tashlanadigan tugma.
- Bosh sahifa qayta ishlandi: doska darsining ko'rinishi, "qanday ishlaydi" (3 qadam), imkoniyatlar, dasturlar va
  ro'yxatdan o'tishga chaqiriq; telefonda bir ustunda.

## Maktab kontenti, rol qo'llanmalari, dars tezligi

- Bo'sh maktab tushunchalari (1–11-sinf) uchun nazariya, ishlangan misollar va savol shablonlari **qo'lda** yozildi
  (`packages/content/src/school/*.ts`, `kit.ts` yordamchilari). Id'lar `base/school.ts` bilan bir xil; bunday
  tushuncha maktab daraxtida to'liq kontent bilan chiqadi, savollar `curriculum.json`ga tushadi va SymPy bilan
  qayta hisoblanadi (`services/verifier/tests/test_content.py`). Mualliflar uchun tez tekshiruv:
  `pnpm --filter @mathuz/content exec tsx scripts/check-school.ts g7`.
- Qo'llanma har rol uchun (o'quvchi, o'qituvchi, o'quv markazi, ota-ona, admin) — `/guide?role=…`; admin qo'llanmasi
  faqat adminlarga. `docs/qollanma.md` shu ma'lumotdan yig'iladi (`apps/web/scripts/guide-md.ts`).
- Dars segmentlari parallel yoziladi (`LESSON_CONCURRENCY`, standart 3): har segment faqat rejaga tayanadi, narx
  o'zgarmaydi, vaqt ~3 baravar qisqaradi. Qolgan tezlik takliflari — `docs/TAKLIF-dars-tezligi.md` (kelishiladi).

## Oltin zaxira va ovoz bo'yicha kelishuvlar

- «2·3» o'zbekcha «ikki ko'paytirilgan uch» deb o'qiladi (tasdiqlangan).
- Abituriyent testi: noto'g'ri javob uchun ball ayirilmaydi (tasdiqlangan) — darslarda «taxmin qilish foydali» deyiladi.
- EGE bazaviy darajada topshiriq raqamlari ko'rsatilmaydi (FIPI raqamlashni tez-tez o'zgartiradi) — bloklar mavzu
  nomi bilan ataladi. EGE profil ikkinchi qism raqamlari (13, 16, 18, 19) barqaror, ular qoldirildi.

## O'zbekcha ovoz: Gapiring v2

- **Tanlov.** Gapiring v2 (gapi.uz; kod MIT, model va ovozlar CC BY 4.0) — bepul, tijoratga ruxsat bor, GPU'siz
  ishlaydi. MMS/XTTS (notijorat) va Azure (pullik) o'rniga o'zbekcha uchun asosiy ovoz. Shart — manbani ko'rsatish:
  ochiq sahifalar footer'ida va maxfiylik sahifasida turadi, olib tashlanmaydi.
- **Joylash.** Alohida yengil image `mathuz-tts` (`services/tts/Dockerfile.gapiring`, model ichida), compose'da
  `voice` profili, 1 yadro va 700 MB bilan cheklangan (server MindTown bilan umumiy). `edge` modeli: ~280 MB
  xotira, 1 yadroda real vaqtdan ~2,7 marta tez. `large` tozaroq, lekin ~750 MB — alohida server bo'lganda.
- **Til bo'yicha.** `LOCAL_TTS_LANGS=uz`: rus va ingliz Azure'da (kalit bo'lsa), aks holda brauzer ovozida.
- **Oldindan ovozlashtirish.** `voice.pregenerate` ishi saqlangan darslarni 5 daqiqalik bo'laklarda ovozlashtiradi;
  faqat o'z ovozimiz uchun — pullik provayder ommaviy chaqirilmaydi. Audio MP3 (WAV'dan bir necha marta yengil).
- **Matn.** Model formula o'qiy olmaydi, hammasi `math-speech.ts` da so'zga aylanadi. 25 mingta matn tekshirilib
  tuzatildi: `3{,}14`, `1\,000\,000`, aralash sonlar, qo'shimchalar («iks ni» → «iksni», «EKUK ini» →
  «karralisini»), formuladan keyingi birliklar, nasrdagi `tg`, `lg`, `a14`.
- `gapiring` 0.2.1 `tokenizers` 1.0 bilan ishlamaydi — `requirements-gapiring.txt` da `<0.23` qilib mahkamlangan.
