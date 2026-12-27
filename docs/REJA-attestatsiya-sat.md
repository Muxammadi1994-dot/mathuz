# Reja: Attestatsiya bo'limi va SAT (o'qituvchilar uchun)

Boshlandi: 27.12.2026, 16:20 (Toshkent). Ikki yo'nalish parallel bajariladi.

## Nimaga tayanamiz

- **Attestatsiya:** Pedagogik mahorat markazining rasmiy 2026 spetsifikatsiyasi. 50 savol, 120 daqiqa, har savol
  2 ball, jami 100 ball: 1–35 matematika, 36–40 kasb standarti, 41–47 umumiy pedagogika, 48–50 matematika
  o'qitish metodikasi. Savol turlari: Y1 (bitta javob), Y2 (moslashtirish), Y3 (ketma-ketlik).
- **Toifa ballari:** 60+ ikkinchi, 70+ birinchi, 80+ oliy (talimxabarlari.uz/78583). Kanallarda aytilgan
  «55–59 mutaxassis» va «86+ — 70 % ustama» tasdiqlanmadi, shuning uchun saytda yo'q.
- **Bahor 2027 hujjatlari:** 1-yanvardan 1-martgacha (yuz.uz, prezidentning 16.09.2025 qarori asosida).
- **SAT:** 50 % ustama uchun matematika qismidan **750** ball (2026-yil 3-iyundan; undan oldin 700 edi). Ingliz
  tili qismi hisobga olinmaydi, shuning uchun «inglizchasiz SAT» kurslari ko'paygan. 750 ball 44 savoldan
  2–3 tadan ko'p xato qilmaslikni bildiradi, ya'ni maqsad — xatosiz va tez ishlash.

## Umumiy poydevor (bajarildi)

- [x] O'qituvchi o'zi uchun o'qiy oladi: mashq, mock, imtihon va tarif (`requireLearner`). Yangi o'qituvchi admin
      tasdig'ini kutmaydi — tasdiq faqat bolalar bilan ishlash uchun.
- [x] Savollarda chizma (`packages/content/src/figure.ts`, `components/math/figure.tsx`).
- [x] O'qituvchi menyusida «O'z malakam»: Attestatsiya, SAT, Mock, Obuna.

## A. Attestatsiya (asosiy sessiya)

| № | Bosqich | Natija |
|---|---|---|
| A1 | Tushgan savollarni yig'ish: 2022 – kuz 2026 | sessiyalar bo'yicha ro'yxat |
| A2 | Har savol: o'z so'zimiz bilan shart, o'z yechimimiz, 3 maslahat, SymPy tekshiruvi, chizma | `packages/content/src/attestation/past/*` |
| A3 | Spetsifikatsiyaning har qatori uchun mavzu: nazariya va shu turdagi yangi savollar | `packages/content/src/attestation/skills/*` |
| A4 | Kasb standarti, pedagogika, metodika savollari | xuddi shu joyda |
| A5 | `attestatsiya` dasturi: 50 savollik mock, 120 daqiqa, toifa bo'yicha natija | `base/programs.ts` |
| A6 | `/attestatsiya` sahifasi: toifa kalkulyatori, sessiyalar arxivi, mavzu tahlili, tayyorgarlik rejasi | `apps/web` |
| A7 | Testlar, ko'z bilan tekshirish, hujjat, push | |

### Bajarildi (A)

- **Arxiv:** kuz 2026, bahor 2026, kuz 2025, bahor 2025 va 2024 (to'liq emas). Har savolda o'z yechimimiz va
  3 maslahat, kerak joyda chizma. Javoblar SymPy bilan qayta hisoblanadi (`packages/content/scripts/check-past.ts`),
  formulali «to'g'ri yoki noto'g'ri» savollari qo'lda tekshirilgan.
- **Sharti tiklangan savollar:** manbada shart yoki variantlar noto'liq bo'lsa, savol tiklanib, saytda
  «Sharti tiklangan» belgisi qo'yilgan (`past/index.ts` dagi `restored`).
- **21 mavzu:** nazariya, yechilgan misollar va yangi savollar; 36–50-savollar uchun 82 tushuncha, vaziyatlar,
  moslashtirish va ketma-ketlik savollari.
- **Sahifa:** `/attestatsiya` (taxminiy ball, kalkulyator, tahlil, reja) va `/attestatsiya/arxiv`.
- **Topilmadi:** 2022–2023 savollari. idum.uz'dagi 2022 to'plamlari Google Drive'da 10 MB dan katta PDF, bu
  muhitdan yuklab bo'lmadi; 2024 to'liq to'plamlari Telegram'da faqat kirgan foydalanuvchiga ochiladi.

## B. SAT (alohida agent)

| № | Bosqich | Natija |
|---|---|---|
| B1 | Tezlashtirilgan dasturlar tahlili | `docs/SAT-RAQOBAT.md` |
| B2 | «Inglizchasiz SAT»: atamalar va savol qoliplari lug'ati, mashq qilish | `/sat` ichida |
| B3 | Savollar bankini kengaytirish, birinchi navbatda 2-modul (qiyin) darajasi, chizma va grafiklar | `packages/content/src/sat/*` |
| B4 | Mocklar soni va ball shkalasi, 750 ga yo'l | `mock-tests.ts`, `sat-score.ts` |
| B5 | `/sat` sahifasi: 750+ dasturi, kunlik reja | `apps/web` |
| B6 | Testlar, hujjat | |

## Fayllar egaligi (to'qnashmaslik uchun)

- **SAT agenti:** `packages/content/src/sat/**`, `packages/content/src/mock-tests.ts`, `/sat` va `/mock` sahifalari,
  `src/lib/sat*`, xabarlarda `sat` va `mock` bo'limlari, `docs/SAT-RAQOBAT.md`.
- **Asosiy sessiya:** qolgan hammasi, jumladan `base/programs.ts`, `attestation/**`, `/attestatsiya`, `/exam`.
- `packages/content/data/curriculum.json` — yaratiladigan fayl: birlashtirishda qaytadan `pnpm build:data`.

## Mualliflik huquqi

Savolning matematik mazmuni (son va shart) saqlanadi, matn, chizma va yechim esa o'zimizniki. Repetitorlarning
to'plamlari va kitob sahifalari ko'chirilmaydi, College Board savollari ham ko'chirilmaydi.
