# MathUz — AI matematika o'qituvchisi platformasi (to'liq texnik topshiriq)

> Ishchi nom: **MathUz** (keyin o'zgartirish mumkin).
> Bu fayl loyihaning yagona manbasi. Uni repo ildizida `SPEC.md` sifatida saqla va har bir bosqichda unga qaytib qara.

---

## 0. Ish tartibi (eng avval o'qi)

1. **Savol berma.** Noaniq joylarda o'zing eng oqilona qarorni qabul qil va uni `DECISIONS.md` fayliga sana va sabab bilan yozib bor.
2. **Bosqichlarni ketma-ket bajar** (10-bo'lim). Bitta bosqichni tugatgach, to'xtamasdan keyingisiga o't.
3. Har bir bosqich oxirida: lint + type-check + testlar → hammasi o'tsa **commit va push** (`feat/phase-N` branch'iga, keyin `main`ga PR). Commit xabarlari inglizcha, aniq.
4. Har bir bosqichdan keyin `PROGRESS.md` ni yangila: nima qilindi, nima qoldi, ma'lum muammolar.
5. **Hech qachon kalit yoki parolni commit qilma.** Barcha maxfiy qiymatlar `.env` da, namunasi `.env.example` da.
6. API kalitlari bo'lmasa ham loyiha **ishga tushishi va testlardan o'tishi** kerak: Claude API va TTS uchun `MOCK_AI=true` rejimi bo'lsin (oldindan yozilgan javoblar qaytaradi).
7. Kod sifati: TypeScript `strict`, ESLint, Prettier. Komponentlar kichik va qayta ishlatiladigan bo'lsin.

---

## 1. Mahsulot vizyoni

O'zbekistondagi o'quvchilar uchun **boshlang'ich sinflardan SAT / GRE / GMAT gacha** matematikani o'rgatadigan AI platforma. Uch tilda: **o'zbek (lotin), rus, ingliz**.

Platforma inson o'qituvchining asosiy vazifalarini bajaradi:
- mavzuni bosqichma-bosqich tushuntiradi (matn + formulalar + **ovoz**),
- misollar yechib ko'rsatadi,
- o'quvchiga mashq beradi va javobini tekshiradi,
- xato qilsa, javobni darhol aytmasdan, yo'naltiruvchi savollar bilan yordam beradi (Sokrat usuli),
- o'quvchining zaif mavzularini aniqlab, shaxsiy o'quv rejasini tuzadi,
- o'quvchi elektron doskada yozgan yechimni "ko'rib", xatoni ko'rsatadi.

Ikki xil foydalanuvchi oqimi:
- **B2C:** o'quvchi (va ota-ona) to'g'ridan-to'g'ri foydalanadi.
- **B2B:** o'quv markazi / repetitor o'z guruhlarini ochadi, uy vazifasi beradi, natijalarni kuzatadi, jonli dars o'tadi.

**Birinchi to'liq kontent:** SAT Math. Arxitektura esa barcha darajalarni qo'llab-quvvatlashi kerak (3-bo'lim).

---

## 2. Texnologiyalar

| Qatlam | Tanlov |
|---|---|
| Frontend + backend | Next.js (App Router) + TypeScript |
| UI | Tailwind CSS + shadcn/ui, mobilga mos (telefon birinchi) |
| Ma'lumotlar bazasi | PostgreSQL (Supabase), ORM: Prisma |
| Autentifikatsiya | Supabase Auth (email + parol, telefon OTP keyinroq) |
| AI | Anthropic Claude API, `@anthropic-ai/sdk`, faqat server tomonda |
| Formulalar | KaTeX (render), MathLive (o'quvchi formula kiritishi uchun) |
| Javob tekshirish | Alohida Python servis: FastAPI + SymPy (`services/verifier`) |
| Elektron doska | Excalidraw (MIT litsenziya) asosida |
| Ovoz (TTS/STT) | Provayder interfeysi; standart: Azure Speech (uz-UZ, ru-RU, en-US); zaxira: brauzer Web Speech API |
| Jonli darslar | LiveKit (WebRTC) — 7-bosqich |
| Ko'p tillilik | next-intl (`uz`, `ru`, `en`) |
| Testlar | Vitest (unit), Playwright (e2e), pytest (verifier) |
| Deploy | Vercel (web) + Supabase; verifier uchun Dockerfile |

Monorepo tuzilmasi:
```
/apps/web            Next.js ilova
/services/verifier   FastAPI + SymPy
/packages/content    o'quv dasturi va savollar (JSON/YAML seed)
/packages/ai         Claude bilan ishlash, promptlar, sxemalar
/docs                arxitektura, qarorlar
```

### Claude API sozlamalari
- Model nomlari `.env` orqali sozlanadi:
  - `AI_MODEL_TUTOR=claude-sonnet-5-5` (dars, tushuntirish, Sokrat dialogi)
  - `AI_MODEL_FAST=claude-haiku-5-5` (oddiy javob tekshirish, tasniflash, qisqa vazifalar)
  - `AI_MODEL_CONTENT=claude-opus-5-5` (savollar bazasini yaratish — faqat admin/offline skriptlarda)
- Har bir AI chaqiruv **tuzilmali chiqish** (JSON sxema, Zod bilan tekshiriladi) qaytaradi.
- Streaming: tushuntirish va chat javoblari oqim bilan chiqadi.
- **Xarajatni nazorat qilish (majburiy):**
  - Bir marta yaratilgan dars (mavzu + til + daraja) bazada keshlanadi va qayta ishlatiladi.
  - Tizim promptlari uchun prompt caching ishlatiladi.
  - Har bir foydalanuvchi uchun kunlik AI so'rov limiti (tarifga bog'liq).
  - Har bir chaqiruvning tokenlari `ai_usage` jadvaliga yoziladi; admin panelda xarajat hisoboti.

---

## 3. O'quv dasturi tuzilmasi

Ierarxiya: **Track → Unit → Topic → Skill**.

Tracklar (hammasi ma'lumotlar modelida bo'ladi, kontent bosqichma-bosqich to'ldiriladi):
- `primary` — 1–4-sinflar
- `middle` — 5–9-sinflar
- `high` — 10–11-sinflar
- `uz-entrance` — abituriyent / milliy sertifikat (matematika)
- `sat` — SAT Math ✅ **birinchi to'liq kontent**
- `gre` — GRE Quantitative
- `gmat` — GMAT Quantitative

SAT Math uchun to'liq mavzular daraxtini yarat (Algebra; Advanced Math; Problem-Solving and Data Analysis; Geometry and Trigonometry) va har bir skill uchun:
- uch tilda qisqa nazariya,
- kamida 3 ta yechib ko'rsatilgan misol,
- kamida 15 ta mashq savoli (3 qiyinlik darajasida).

Boshqa tracklar uchun hozircha faqat mavzular daraxti (sarlavhalar) va 6-sinf uchun bitta to'liq unit — tizim barcha darajalarda ishlashini ko'rsatish uchun.

**Mualliflik huquqi:** rasmiy SAT/GRE/GMAT savollarini ko'chirma. Barcha savollar original bo'lsin, faqat format va qiyinlik rasmiy imtihonga mos.

---

## 4. Savollar bazasi va tekshirish

Savol turlari: ko'p tanlovli, son javob (grid-in), ifoda javob, bosqichli yechim.

Savol maydonlari: `id, skill_id, difficulty (1–5), type, stem (uz/ru/en), choices, answer, answer_check (sympy ifoda yoki son + tolerantlik), solution_steps (uz/ru/en), hints[] (3 ta, tobora ochiqroq), tags, source = "generated" | "manual", review_status`.

**Kontent yaratish skripti** (`packages/content/scripts/generate.ts`):
1. Claude (`AI_MODEL_CONTENT`) skill bo'yicha savol yaratadi (JSON sxema).
2. Verifier servisi javobni SymPy bilan mustaqil hisoblab tekshiradi.
3. Mos kelmasa → savol tashlab yuboriladi yoki qayta yaratiladi.
4. O'tganlari `review_status = "auto_verified"` bilan saqlanadi; admin panelda inson tasdiqlashi uchun navbat.

**O'quvchi javobini tekshirish:** avval deterministik (verifier: ekvivalentlik, son tolerantligi); faqat bosqichli/erkin yechimlarda AI baholash.

---

## 5. AI o'qituvchi funksiyalari

### 5.1 AI dars
- O'quvchi mavzu tanlaydi → dars tuzilmasi: **kirish → tushuntirish bosqichlari → yechilgan misollar → tekshiruv savollari → xulosa**.
- Har bir bosqich: matn (KaTeX formulalar bilan) + **ovozli tushuntirish**. Ovoz o'qilayotganda tegishli qator ajratib ko'rsatiladi.
- Boshqaruv: pauza, qayta eshitish, tezlik (0.75x–1.5x), "tushunmadim, boshqacha tushuntir" tugmasi (AI boshqa usul yoki soddaroq misol bilan tushuntiradi).
- O'quvchi istalgan paytda savol bera oladi (matn yoki ovoz) — AI dars kontekstida javob beradi.

### 5.2 Sokrat yordamchisi (mashq paytida)
- Xato javobda: avval xato turini aniqlaydi, keyin yo'naltiruvchi savol beradi; hint'lar bosqichma-bosqich ochiladi; to'liq yechim faqat o'quvchi so'rasa yoki 3 urinishdan keyin.
- Tizim prompti: hech qachon to'g'ridan-to'g'ri javobni birinchi bo'lib aytma; o'quvchi tilida, yoshiga mos, rag'batlantiruvchi ohangda gapir.

### 5.3 Moslashuvchan o'quv reja
- Har bir skill uchun mahorat darajasi (0–1), oddiy Elo yoki Bayesian Knowledge Tracing asosida.
- Diagnostik test (20–25 savol) → zaif skill'lar → kunlik reja ("Bugun: 15 daqiqa, 2 mavzu").
- Takrorlash: oraliqli takrorlash (spaced repetition) o'zlashtirilgan mavzular uchun.
- SAT uchun: to'liq mock test (rasmiy formatga mos vaqt va bo'limlar) + taxminiy ball.

### 5.4 Elektron doska + AI
- Excalidraw asosidagi doska: qalam, shakllar, koordinata to'ri, chiziq o'lchagich, formula qo'shish (MathLive), sahifalar, PNG/PDF eksport.
- **"AI'ga ko'rsat" tugmasi:** doska rasmi Claude'ga (vision) yuboriladi → AI qo'lda yozilgan yechimni o'qiydi, qaysi qatorda xato borligini aytadi va doskaga izoh qo'yadi.
- Doska darslarda ham, mustaqil mashqda ham ishlaydi.

### 5.5 Ovoz
- `TtsProvider` va `SttProvider` interfeyslari; `AzureSpeechProvider` (uz-UZ, ru-RU, en-US neyron ovozlar) va `WebSpeechProvider` (zaxira).
- Formulalarni ovozga aylantirishdan oldin **tilga mos o'qilish matniga** o'girish (masalan, `x^2` → uz: "iks kvadrat", ru: "икс в квадрате", en: "x squared"). Buni alohida modul sifatida test bilan yoz.
- Yaratilgan audio keshlanadi (Supabase Storage).
- Agar Azure'da kerakli til ovozi mavjud bo'lmasa, buni `DECISIONS.md`ga yoz va zaxira provayderga o't.

---

## 6. Foydalanuvchi rollari va ekranlar

**Rollar:** `student`, `parent`, `teacher`, `center_admin`, `admin`.

**O'quvchi:** onboarding (til, daraja/maqsad: masalan "SAT 750+"), diagnostika, bosh sahifa (kunlik reja, streak, progress), mavzular xaritasi, AI dars, mashq, mock test, doska, profil.

**Ota-ona:** farzand(lar)ining progressi, haftalik hisobot (uz/ru/en).

**O'qituvchi / o'quv markazi:** guruhlar, o'quvchilarni taklif qilish (havola/kod), uy vazifasi berish (savollar bazasidan yoki AI yaratadi), avtomatik tekshirilgan natijalar, guruh analitikasi (eng qiyin skill'lar), jonli dars xonasi (7-bosqich).

**Admin:** kontent tasdiqlash navbati, AI xarajatlari hisoboti, foydalanuvchilar.

**Bolalar xavfsizligi:** 13 yoshgacha o'quvchilar faqat ota-ona yoki o'qituvchi orqali ro'yxatdan o'tadi; minimal shaxsiy ma'lumot; AI suhbatlari faqat matematika va o'qish mavzusida qoladi (tizim promptida cheklov).

---

## 7. Dizayn

- Toza, zamonaviy, ko'zni charchatmaydigan; yorug' va qorong'i rejim.
- Telefon birinchi; planshet va kompyuterda doska keng ekranda.
- Gamifikatsiya yengil: streak, XP, skill nishonlari — chalg'itmasdan.
- Barcha matnlar i18n fayllarida; standart til — o'zbek (lotin).

---

## 8. Ma'lumotlar modeli (asosiy jadvallar)

`users, profiles (role, locale, grade, goal), organizations (o'quv markazlari), groups, group_members, tracks, units, topics, skills, lessons (keshlangan AI darslar: topic_id, locale, level, content_json, audio_refs), questions, attempts, skill_mastery, study_plans, assignments, assignment_submissions, mock_tests, mock_test_results, whiteboards, ai_conversations, ai_messages, ai_usage, subscriptions (keyinroq)`.

Supabase Row Level Security: har bir foydalanuvchi faqat o'z ma'lumotini ko'radi; o'qituvchi — faqat o'z guruhlarini.

---

## 9. To'lovlar (hozircha faqat tayyorgarlik)

`subscriptions` jadvali va tarif cheklovlari (kunlik AI so'rovlar, mock testlar soni). To'lov integratsiyasi (Payme / Click) keyinroq; hozir `PaymentProvider` interfeysi va stub.

---

## 10. Bosqichlar

**1-bosqich — Asos:** monorepo, Next.js, Tailwind, shadcn/ui, i18n (uz/ru/en), Supabase + Prisma sxemasi, auth, rollar, asosiy layout, `.env.example`, CI (lint, type-check, test), `MOCK_AI` rejimi.

**2-bosqich — Kontent va mashq:** o'quv dasturi daraxti (barcha tracklar), verifier servisi, kontent yaratish skripti, SAT Math seed kontenti, mashq ekrani (KaTeX, MathLive), javob tekshirish, hint'lar, progress.

**3-bosqich — AI o'qituvchi:** AI dars (tuzilma, streaming, kesh), Sokrat yordamchisi, "boshqacha tushuntir", dars ichida savol berish, AI xarajat hisobi.

**4-bosqich — Ovoz:** TTS/STT interfeyslari, Azure + zaxira, formulani o'qish moduli, audio kesh, dars bilan sinxron ajratib ko'rsatish, ovozli savol berish.

**5-bosqich — Moslashuv va testlar:** diagnostika, mahorat modeli, kunlik reja, oraliqli takrorlash, SAT mock test + taxminiy ball.

**6-bosqich — Doska + AI va o'qituvchi paneli:** Excalidraw doska, "AI'ga ko'rsat", guruhlar, uy vazifalari, analitika, ota-ona hisobotlari, admin kontent navbati.

**7-bosqich — Jonli darslar:** LiveKit asosida video/audio xona, umumiy doska (o'qituvchi va o'quvchilar real vaqtda), dars yozuvi (ixtiyoriy), dars davomida AI yordamchi o'qituvchiga (masalan, tezkor misol yaratish).

**8-bosqich — Sayqal va deploy:** e2e testlar (asosiy oqimlar), unumdorlik, kirish imkoniyati (a11y), Vercel deploy konfiguratsiyasi, verifier Dockerfile, `README.md` (ishga tushirish, env o'zgaruvchilari, arxitektura), `PROGRESS.md` yakuniy holat.

---

## 11. Tayyorlik mezonlari

- `MOCK_AI=true` bilan butun ilova kalitlarsiz ishga tushadi va barcha asosiy ekranlar ishlaydi.
- Kalitlar qo'shilganda haqiqiy Claude va TTS bilan ishlaydi.
- SAT Math bo'yicha o'quvchi: diagnostika → AI dars (ovoz bilan) → mashq (hint'lar bilan) → mock test → ball — to'liq oqimni bosib o'ta oladi.
- O'qituvchi guruh ochib, uy vazifasi berib, natijani ko'ra oladi.
- Barcha testlar o'tadi; README bo'yicha yangi dasturchi loyihani 15 daqiqada ishga tushira oladi.
