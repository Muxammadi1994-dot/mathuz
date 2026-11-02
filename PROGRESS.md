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

**Qoldi** — hammasi bajarildi (pastdagi yakuniy holatga qarang).

**Ma'lum muammolar**
- Supabase Auth rejimi kalitlar yo'qligi sababli faqat type-check darajasida tekshirilgan.

## 2-bosqich — Kontent va mashq ✅

**Qilindi**
- O'quv dasturi daraxti: 7 trek (Track → Unit → Topic → Skill), SAT Math to'liq (4 domen, 19 skill), 6-sinf to'liq unit.
- 330 ta original savol (22 skill × 15, 3 qiyinlik), har birida uch tilda shart, yechim qadamlari va 3 ta maslahat;
  har skill uchun uch tilda nazariya va 3 ta yechilgan misol.
- `services/verifier` (FastAPI + SymPy): `/check`, `/verify`, `/health`; pytest — 285 test, shu jumladan har bir
  savol javobini SymPy bilan mustaqil qayta hisoblash; Dockerfile.
- Kontent yaratish skripti `packages/content/scripts/generate.ts` (Claude → verifier → `auto_verified` → admin navbati).
- Veb: mavzular xaritasi (mahorat darajasi bilan), skill sahifasi (nazariya + misollar, KaTeX),
  mashq ekrani (MC / son / ifoda — MathLive), deterministik tekshiruv (SymPy yoki TS zaxira), maslahatlar,
  yechim, XP, streak, BKT mahorat, adaptiv savol tanlash.
- Testlar: content (15), web unit (16), verifier (285), e2e (7).

**Ma'lum muammolar**
- Ifoda kiritishda MathLive virtual klaviaturasi mobil qurilmalarda qo'lda sinab ko'rilmagan.

## 3-bosqich — AI o'qituvchi ✅

**Qilindi**
- AI dars: kirish → tushuntirish qadamlari → yechilgan misollar → tekshiruv savollari → xulosa; NDJSON oqimi; DB keshi.
- "Tushunmadim, boshqacha tushuntir" (3 tagacha variant, har biri keshlanadi).
- Dars ichida savol berish — token-oqimi, suhbat tarixi `ai_conversations/ai_messages` da.
- Sokrat yordamchisi mashq ekranida (xato turi + yo'naltiruvchi savol, javob sizib chiqishidan himoya).
- AI xarajat hisobi: `ai_usage` (tokenlar, kesh, USD), tarifga bog'liq kunlik limit, admin hisobot sahifasi `/admin/usage`.
- Claude provayderi: `output_config.format` JSON schema, prompt caching, refusal fallback, effort.
- Testlar: ai (12), web unit (17), e2e (10).

**Ma'lum muammolar**
- Haqiqiy Claude API bilan integratsiya kalit yo'qligi sababli faqat type-check darajasida tekshirildi.

## 4-bosqich — Ovoz ✅

**Qilindi**
- TTS/STT interfeyslari; Azure (REST, uz/ru/en neyron ovozlar), Web Speech zaxira, mock.
- Formulani o'qish moduli (uz/ru/en) + 8 unit test.
- Audio kesh (DB + lokal disk yoki Supabase Storage), `/api/tts`, `/api/stt`, `/api/audio/[key]`.
- Dars pleyeri: tinglash/pauza, qayta eshitish, oldingi/keyingi, tezlik 0.75–1.5×, o'qilayotgan qator ajratiladi.
- Ovozli savol (mikrofon tugmasi) dars ichida.
- Testlar: web unit (28), e2e (11).

**Ma'lum muammolar**
- Azure bilan haqiqiy sinov kalit yo'qligi sababli o'tkazilmagan; Safari'da MediaRecorder OGG yo'q — u yerda Web Speech ishlatiladi.

## 5-bosqich — Moslashuv va testlar ✅

**Qilindi**
- Diagnostik test (20–25 savol) → per-skill natija → shaxsiy kunlik reja ("Bugun: 15 daqiqa, 2 mavzu").
- BKT mahorat + SM-2 oraliqli takrorlash; rejada takrorlashlar.
- SAT mock test: 2 modul, adaptiv yo'naltirish, taymer (server nazorati), avtomatik topshirish, taxminiy ball 200–800,
  domenlar bo'yicha tahlil, natijalar tarixi, tarif limiti.
- Bosh sahifa: reja, streak, XP, o'zlashtirilgan skill'lar, domenlar progressi, eng zaif skill'lar.
- Testlar: content (18), web unit (36), e2e (13) — shu jumladan yangi o'quvchi uchun ro'yxatdan o'tish → diagnostika → reja va to'liq mock test oqimi.

## 6-bosqich — Doska + AI va o'qituvchi paneli ✅

**Qilindi**
- Excalidraw doska: qalam/shakllar, koordinata to'ri, o'lchagich, MathLive formula (MathJax SVG), sahifalar,
  avtosaqlash, PNG/PDF eksport, "AI'ga ko'rsat" (Claude vision) + doskaga izoh; mashqdan "Doskada yechish".
- O'qituvchi/markaz: guruhlar, taklif kodi/havolasi, uy vazifasi (bazadan yoki AI), avtomatik baholash, natijalar
  jadvali, eng qiyin skill'lar; markaz (organization) yaratish.
- O'quvchi: guruhga qo'shilish, uy vazifalari ro'yxati, bajarish va natija (yechimlar bilan).
- Ota-ona: bola hisobini yaratish (13 yoshgacha, email'siz), progress kartalari, haftalik hisobot (uz/ru/en).
- Admin: kontent tasdiqlash navbati, foydalanuvchilar va rollar.
- Testlar: web unit (41), e2e (+5).

**Ma'lum muammolar**
- Excalidraw React 19 peer-dependency ogohlantirishi (funksional muammo kuzatilmadi).

## 7-bosqich — Jonli darslar ✅

**Qilindi**
- Jonli dars xonasi (guruh asosida): LiveKit video/audio (sozlanganda), real vaqtdagi umumiy Excalidraw doska
  (element darajasida birlashtirish), o'quvchilarga chizish ruxsati, darsni yakunlash.
- Ixtiyoriy yozib olish (LiveKit Egress).
- O'qituvchi uchun AI yordamchi: tezkor misol yaratish va doskaga qo'yish.
- O'quvchilarga faol dars banneri; o'qituvchi guruh sahifasidan dars boshlaydi.
- Testlar: birlashtirish qoidasi unit testlari (3), to'liq jonli dars e2e oqimi (o'qituvchi + o'quvchi).

**Ma'lum muammolar**
- LiveKit va Egress kalitlarsiz sinovdan o'tkazilmagan (faqat type-check); doska sinxronizatsiyasi polling (~1 s).

## 8-bosqich — Sayqal va deploy ✅

**Qilindi**
- E2E: asosiy oqimlar (auth, mashq, AI dars, ovoz, diagnostika → reja, mock test, doska, o'qituvchi → uy vazifasi,
  ota-ona, admin, jonli dars) + axe-core a11y tekshiruvlari.
- A11y tuzatishlari (kontrast, havolalar, progress nomlari), xato/404 sahifalari, xavfsizlik sarlavhalari, login cheklovi.
- Profil sahifasi: tarif, bugungi AI sarfi; `PaymentProvider` + stub (SPEC 9).
- Prisma migratsiyasi, Vercel konfiguratsiyasi, verifier Dockerfile, README (15 daqiqada ishga tushirish), arxitektura hujjati.

## Yakuniy holat (SPEC 11 — tayyorlik mezonlari)

| Mezon | Holat |
|---|---|
| `MOCK_AI=true` bilan kalitlarsiz ishga tushadi, barcha asosiy ekranlar ishlaydi | ✅ (e2e shu rejimda) |
| Kalitlar qo'shilganda haqiqiy Claude va TTS | ✅ kod tayyor (Claude: structured output, streaming, caching, fallback; Azure TTS/STT) — kalitlar yo'qligi sababli jonli sinov o'tkazilmagan |
| SAT: diagnostika → AI dars (ovoz) → mashq (hint'lar) → mock test → ball | ✅ e2e bilan |
| O'qituvchi guruh ochib, uy vazifasi berib, natijani ko'radi | ✅ e2e bilan |
| Barcha testlar o'tadi; README bo'yicha 15 daqiqada ishga tushadi | ✅ |

**Raqamlar:** 7 trek, 330 original savol (22 skill × 15), 66 yechilgan misol; testlar: ai 12, content 18, web 45,
verifier 285, e2e 21.

## Ma'lum muammolar va keyingi qadamlar

- Haqiqiy kalitlar bilan integratsiya sinovi: Anthropic, Azure Speech, LiveKit/Egress, Supabase Auth/Storage.
- Payme / Click integratsiyasi (`PaymentProvider` tayyor).
- Boshqa treklar uchun kontent (hozir faqat sarlavhalar + 6-sinf unit) — `generate.ts` orqali to'ldiriladi.
- Jonli doska polling (~1 s) — kerak bo'lsa LiveKit data channel'ga o'tkazish.
- So'z darajasida TTS sinxronizatsiyasi (hozir segment/qator darajasida).
- Rasmiy SAT ball konversiyasi o'rniga taxminiy formula (UI'da belgilangan).
- Excalidraw/LiveKit React 19 peer-dependency ogohlantirishlari.
- Telefon OTP orqali kirish (SPEC: "keyinroq").

# SPEC-2 bosqichlari

## 9-bosqich — Geometriya asboblari ✅
- Chizg'ich, sirkul (yoy/aylana), transportir, muntazam va erkin ko'pburchaklar (o'lchovlar va harflar bilan), nuqta,
  koordinata o'qlari, funksiya grafigi, ranglar, katakka yopishish, 15° qadam; jonli doskada ham.
- Testlar: geometriya funksiyalari (11 unit), barcha asboblar bo'yicha e2e.

## 10-bosqich — Dars sahnasi ✅
- Chapda LaTeX material (faol bo'lim ajratiladi, `.tex` yuklab olish), o'ngda doska; AI ssenariy bo'yicha gapiradi,
  yozadi, chizadi (grafik, uchburchak, burchak, aylana), tekshiruv savoli beradi; pauza, oldinga/orqaga, tezlik,
  savol berib to'xtatish va davom ettirish; mavzu sahifasidan "Doska darsi".
- Testlar: LaTeX renderer (8), ssenariy sxemasi (2), sahna e2e.

## 11-bosqich — Kurslar ✅
- Admin: mavzular ro'yxatidan kurs, rejani tahrirlash, nashr qilish, darslarni oldindan yozish (har til).
- O'quvchi: kurslar ro'yxati va progress, "Davom ettirish" (joriy dars + qadam), dars tugagach keyingisiga o'tish.
- Testlar: reja/xatcho'p (5 unit), to'liq kurs e2e.

## 12-bosqich — Kitoblar ✅
- PDF darslik yuklash, matnni sahifama-sahifa ajratish, skanerlangan kitoblar uchun Claude OCR, mundarija/sarlavha/
  bo'lak bo'yicha reja + AI aniqlashtirish, reja asosida kurs, darslar kitob sahifalari matni asosida.
- Testlar: reja aniqlash va PDF ajratish (6 unit), kitob → kurs → dars e2e.

## 13-bosqich — Lokal ovoz servisi ✅
- `services/tts`: MMS (o'zbek), XTTS-v2 (klonlash), Piper, til bo'yicha marshrut va zaxira, ovoz namunasi yuklash,
  token, CPU/GPU Dockerfile, docker-compose `tts` profili, CI; veb'da `TTS_PROVIDER=local` + audio kesh (WAV).
- Testlar: servis (7 pytest, dummy dvigatel), veb ↔ servis zanjiri qo'lda tekshirildi (sintez → kesh → qayta so'rov keshdan).
- Cheklov: haqiqiy modellar (MMS/XTTS/Piper) GPU bilan bu muhitda ishga tushirilmadi.

## SPEC-2 yakuniy holati

| Talab | Holat |
|---|---|
| Doska: sirkul, chizg'ich, transportir, ko'pburchaklar, o'qlar, grafik | ✅ |
| Ikkiga bo'lingan dars: chapda material (LaTeX), o'ngda doska, AI o'zi dars o'tadi | ✅ |
| Darslik (PDF) yuklash, mundarijani topish yoki reja tuzish, admin bir marta tasdiqlaydi | ✅ (skan uchun OCR — kalit bilan) |
| AI darslarni ketma-ket, to'xtagan joydan davom ettiradi | ✅ |
| Admin faqat mavzular kiritadi, AI darslik yozadi | ✅ |
| Arzon sifatli ovoz, o'z GPU'mizda, klonlash | ✅ servis tayyor; o'zbek klonlash — fine-tune orqali (README) |
| Turli tillarda | ✅ uz/ru/en (kontent har til uchun alohida yoziladi va keshlanadi) |

# SPEC-3 bosqichlari

## 14-bosqich — Bilim bazasi modeli ✅
- Tushuncha grafigi (bog'liqliklar, sikl himoyasi), baza elementlari (umumiy / dastur qatlami), dasturlar bazadan
  tushunchalarni qayta ishlatadi; admin "Bilim bazasi" (qidirish, tahrirlash, bog'liqliklar, elementlar, dasturga ulash).
- Testlar: graf algoritmlari (4), baza boshqaruvi e2e.

## 15-bosqich — Bazani kengaytirish ✅
- 1–11-sinf skeleti (90 tushuncha + qayta ishlatilganlar, 148 bog'liqlik), fon vazifalari navbati va worker,
  AI kontent yozish / mavzuni kengaytirish / dasturni to'ldirish, takrorni aniqlash, admin vazifalar sahifasi.
- Testlar: takror aniqlash (4), o'quv dasturi (19), vazifa navbati e2e.
- Cheklov: AI kaliti yo'q — haqiqiy kontent kalit ulangach `kb.fill_track` bilan yaratiladi.

## 16-bosqich — Dasturlar va imtihon formatlari ✅
- `/programs` (maktab / imtihon / xalqaro, dasturni tanlash), `/exam/[slug]` (format), mock imtihon va natija
  (birlamchi va test ballari, topshiriqlar bo'yicha, takrorlash kerak bo'lgan tushunchalar → mashq).
- Testlar: imtihon tuzish (1), dasturlar (5), dasturlar → EGE mock e2e. Jami: web 84, content 24, ai 14, e2e 28.

## 17-bosqich — Kitob ↔ baza ✅
- Kitob yuklash fon vazifasi, darslarni bilim bazasiga bog'lash (mavjudini qayta ishlatish, yetishmayotganini kitobdan
  qo'shish), kitob sahifalari asosida kontent, kurs darslari ↔ tushunchalar, o'quvchini kitob kursiga yo'naltirish.
- Testlar: kitob ↔ baza moslash (3), kitob e2e (bazaga bog'lash bilan). Jami: web 87, e2e 28.

## 18-bosqich — Maqsad → yo'l ✅
- `/path` (Mening yo'lim): keyingi qadamlar, sinflar bo'yicha progress, sur'at va imtihon sanasi, joylashtirish testi;
  kunlik reja yo'l tartibida.
- Testlar: yo'l qurish (3), yo'l e2e. Jami: web 90, e2e 29.

## 19-bosqich — Obuna turlari va jonli darslar ✅
- `/plans` (obuna turlari), `/schedule` (band qilish, bekor qilish, darsga kirish), `/teacher/schedule` (dars qo'yish,
  davomat, jonli darsni boshlash), `/admin/products` (narx va shartlarni tahrirlash).
- Testlar: band qilish qoidalari (4), obuna → band qilish → davomat → jonli xona e2e, tarif tahriri e2e.
  Jami: web 94, e2e 31.

## 20-bosqich — O'z serverga deploy ✅
- `deploy/docker-compose.yml` (caddy, web, worker, migrate, db, verifier, gpu tts), `apps/web/Dockerfile`,
  `deploy/.env.example`, `deploy/backup.sh`, `docs/deploy.md`, `/api/health`, migratsiya 0002.
- Sinov: Docker stekiga qarshi e2e 30/30, worker konteyneri vazifani bajardi, zaxira skripti ishladi.

# SPEC-3 yakuni
| Talab | Holat |
|---|---|
| Umumiy o'suvchi bilim bazasi (1–11-sinf + oliy ta'limga kirish), dasturlar uni to'ldiradi | ✅ |
| AI bazani kengaytiradi (fon vazifalari, takror tekshiruvi, admin tasdig'i) | ✅ (haqiqiy kontent — AI kaliti bilan) |
| Milliy sertifikat, abituriyent, EGE profil/baza, OGE, SAT/GRE/GMAT — o'z yo'nalishi va imtihon formati | ✅ |
| Kitob asosidagi kurs → o'sha kitobga yo'naltirish, kitob bazani kengaytiradi | ✅ |
| Maqsad → shaxsiy yo'l (5-sinfdan sertifikatgacha), diagnostika bilan | ✅ |
| Obuna turlari: mustaqil, AI, guruh, kichik guruh (3–6), individual; jonli darslar jadvali | ✅ (to'lov — stub) |
| O'z serverda ishlash | ✅ |

# SPEC-4 — Mukammal ustoz darajasidagi darslar

| Bosqich | Holat |
|---|---|
| Obuna iqtisodi va AI byudjeti (bepul — AI'siz, pullik — xarajat chegarasi, oylik platforma byudjeti) | ✅ |
| 21 — Dars ustozi: reja → qismlarni yozish → tekshirish → tuzatish; fon vazifasi; mavzu va kitob kurslari | ✅ |
| 22 — Darsliklardan metodika (kitob tushunchani qanday o'qitishi → dars yozuvchisiga ko'rsatma) | ✅ |
| 23 — Doskada qo'lda yozish (qalam, qo'lyozma shrift, tagiga chizish/ramka, daftar sahifasi kamerasi) | ✅ |
| 24 — Interaktiv dars (qismlar bo'yicha navigatsiya, "Tushunmadim", to'xtagan joydan davom) | ✅ |
| 25 — Daraja va obuna (Asosiy/To'liq/Chuqur, namuna va tizer, zaif oldingi mavzularni takrorlash taklifi) | ✅ |
| 26 — LaTeX muhiti (admin muharriri + jonli ko'rinish, konspekt/PDF) | ✅ |
| 27 — Audit (30 sahifa ko'rib chiqildi, kamchiliklar tuzatildi) | ✅ |
| 28 — Dizayn (yig'iladigan menyu, telefon menyusi, fokus rejimi, yangi bosh sahifa, rol bosh sahifalari) | ✅ |

Testlar: web 107, ai 32, content 24, e2e 37 — hammasi o'tadi.
Cheklov: yangi dars mexanizmi demo rejimda to'liq sinalgan; haqiqiy Claude API bilan birinchi darslar serverda
tekshiriladi (API sxemalari avtomatik test bilan API talablariga mosligi tekshiriladi).

## Maktab kontenti, qo'llanmalar, dars tezligi

- 1–11-sinfning **87 ta** bo'sh tushunchasiga qo'lda kontent yozildi (uch tilda): nazariya, 3 ta ishlangan misol,
  15 tadan darajali savol (jami +1305 savol; 1290 tasi SymPy bilan qayta hisoblanadi). Endi bazadagi 141 tushunchadan
  109 tasi to'liq (qolgan 32 tasi GRE/GMAT/abituriyent yo'nalishlarining qisqa konturlari).
  Natija: maktab dasturlari va Milliy sertifikat yo'lida mashq, Asosiy (bepul) dars va diagnostika hamma joyda ishlaydi.
- Har rol uchun qo'llanma (`/guide`, `docs/qollanma.md`).
- Dars qismlari parallel yoziladi (~3 baravar tez). Boshqa takliflar: `docs/TAKLIF-dars-tezligi.md`.

## Dars atrofidagi ustoz halqasi: uy vazifasi va tushunmagan joylar

- Har bir AI darsi oxirida o'quvchiga **shaxsiy uy vazifasi** (dars tushunchalari bo'yicha 6 masala, osondan qiyinga,
  avval yechilganlari takrorlanmaydi, muddat 2 kun). Bosh sahifada "Bajarilmagan uy vazifalari".
- **Tushunmagan joylar** eslab qolinadi: darsda "Tushunmadim" bosilgan qism va uy vazifasidagi xato masalalar.
  Keyingi darslar boshida (mavzu va kurs darslari), bosh sahifada va "Uy vazifalari"da chiqadi: masalani qayta yechish
  (to'g'ri bo'lsa ro'yxatdan chiqadi) yoki darsning o'sha qismini qayta ko'rish (`?step=`), "Endi tushundim".
- O'qituvchi guruh sahifasida "Keyingi darsda muhokama qilish uchun" — guruh o'quvchilari tushunmagan mavzular.
- Hammasi AI'siz (xarajat 0). Migratsiya 0007. Testlar: web 107, e2e 39.

## Bazaning qolgan qismi va o'qituvchi/ota-ona uchun qo'shimchalar

- Dasturlarning o'z tushunchalari (EGE: ildizlarni tanlash, iqtisodiy masalalar, parametr, sonlar nazariyasi; OGE amaliy
  masalalar; Milliy sertifikat va abituriyent strategiyalari; GRE Quantitative Comparison; GMAT Data Sufficiency)
  uchun qo'lda kontent: 10 tushuncha, 150 savol (hammasi SymPy bilan tekshiriladi). GRE/GMAT/abituriyent
  konturlaridagi bo'sh "joy egasi" tushunchalar o'rniga to'liq bazaviy tushunchalar ulandi.
  **Natija: bazadagi har bir tushunchada nazariya, misollar va savollar bor.**
- Ota-ona hisobotida: tugatilgan AI darslar, uy vazifalari (bajarildi/jami), farzand hali tushunmagan joylar.
- O'qituvchi uy vazifasiga "avval AI ustoz darsini ko'rish"ni biriktira oladi.
- Testlar: web 107, content 25, verifier 1725, e2e 39.

## Oltin zaxira, matematik atamalarni o'qish, dasturni kengaytirish

- **Oltin zaxira: 117 dars** — maktab 1–11 (barcha 61 bo'lim), SAT (19), Milliy sertifikat (8), abituriyent (4), EGE (6, rus),
  OGE (4, rus), GRE (10), GMAT (5). Tayyor dars sifatida bazaga yoziladi (AI xarajati 0), AI uchun uslub namunasi,
  admin ro'yxatida «Oltin» belgisi; har biri KaTeX/doska/savollar va qo'shimcha sifat tekshiruvidan o'tadi.
- **Ovozli o'qish:** o'lchov birliklari (km → kilometr, sm² → kvadrat santimetr, km/soat → soatiga … kilometr,
  ruscha son bilan kelishuv), nuqta nomlari harfma-harf, grek harflari, qisqartmalar (EKUB, т.е., GCD), log asosi,
  vektor, kesma, shtrix, to'plam va mantiq belgilari. Barcha oltin darslar shu qoidalar bilan tekshirildi.
- **Maktab dasturi kengaytirildi:** +61 tushuncha va 18 yangi bo'lim (jami 168 tushuncha), har biri uch tilda nazariya,
  3 misol va 15 savol (SymPy bilan tekshiriladi). Mavjud mavzu id'lari o'zgarmadi.
- Testlar: content 25, verifier 2640, web 413, e2e 40.

## Oltin zaxira uch tilda

- Maktab dasturining barcha 61 bo'limi uchun oltin dars o'zbek, rus va ingliz tillarida (183) + imtihon dasturlari
  (56) = **239 tayyor dars**. Hammasi KaTeX, doska, savol kaliti va matn tekshiruvidan o'tadi (718 test).
