# Oltin zaxira: qo'lda yozilgan namunaviy darslar

## Bu nima

Oltin dars — tajribali ustoz yozgandek tayyorlangan to'liq dars. Uning formati AI dars mexanizmi yozadigan dars bilan
**aynan bir xil**: reja (6–9 qism) → har qism uchun darslik sahifasi (LaTeX) va doska ssenariysi (ustoz nima deydi,
doskaga nima yozadi va chizadi, qachon savol beradi). Darslar repozitoriyda turadi:
`packages/ai/src/golden/lessons/<mavzu>.<til>.ts`.

## Tizimda qayerda ishlatiladi

| # | Qayerda | Nima beradi |
|---|---|---|
| 1 | **Tayyor dars** (`apps/web/prisma/seed-golden.ts`) | Server yangilanganda oltin darslar bazaga «To'liq» daraja sifatida yoziladi. O'quvchi mavzuni ochganda dars **darhol** chiqadi — kutish yo'q, AI xarajati **$0**. Demo rejimda ham ishlaydi. |
| 2 | **AI uchun uslub namunasi** (`exemplarFor` → `planLesson` / `writeSegment`) | Oltin darsi hali yo'q mavzu (yangi mavzu, kitob kursi, «Chuqur» daraja) uchun AI dars yozganda unga sinfi eng yaqin oltin dars beriladi: reja tuzuvchi — butun rejani, qism yozuvchi — o'sha turdagi (misollar, tipik xatolar…) bitta qismni ko'radi. Ko'rsatma: «sifat, chuqurlik, ohang va doska uslubini shunga moslang, mazmunini ko'chirmang». |
| 3 | **Sifat o'lchovi** (admin → «Darslar») | Oltin darslar «Oltin» belgisi bilan ko'rinadi; AI darslarni ular bilan solishtirasiz. Admin oltin darsni tahrirlasa, u adminniki bo'ladi va keyingi yangilanishlar uni ustidan yozmaydi. |
| 4 | **Sifat nazorati** (`apps/web/test/golden.test.ts`, `scripts/check-golden.ts`) | Har oltin dars AI darslar o'tadigan tekshiruvdan va undan ham qattiqrog'idan o'tadi: KaTeX, doska qatorlari, chizma koordinatalari, savollar kaliti, kamida 6 qism, misollar va tipik xatolar qismi, ≥20 qadam, ≥3 savol. |

«Chuqur» daraja (Pro) uchun AI oltin darsni namuna qilib, undan chuqurroq dars yozadi; oltin dars u tayyor bo'lguncha
ko'rsatib turiladi.

## Namunaviy darslar (birinchi to'rttasi)

| Dars | Kim uchun | Nimani ko'rsatadi | Qayerda ishlatiladi |
|---|---|---|---|
| `school-g6-s1.uz` — Kasrlar ustida amallar | 6-sinf | Kichik yosh uslubi: shokolad/lenta modellari, yuza modeli chizmada, mehribon ohang, 6 misol zinapoyasi | 5–6-sinf mavzulari uchun AI namunasi; 6-sinf o'quvchilariga tayyor dars |
| `school-g8-s4.uz` — Pifagor teoremasi va o'xshashlik | 8-sinf | Kashf qilish (3-4-5, 5-12-13), o'xshash uchburchaklar orqali isbot, teskari teorema, chizmalar, tipik xatolar | 7–9-sinf mavzulari uchun namuna; Milliy sertifikat geometriyasi |
| `school-g10-s2.uz` — Ko'rsatkichli va logarifmik funksiyalar | 10-sinf | Qat'iy ta'riflar va xossalar isboti, `y=2^x` va `y=log₂x` grafiklari, aniqlanish sohasi tekshiruvi | 10–11-sinf va imtihon mavzulari uchun namuna |
| `sat-alg-systems-t.en` — Systems of linear equations | SAT (ingliz) | Imtihon strategiyalari: tez usulni tanlash, «nechta yechim» savollari, SAT tuzoqlari, Desmos bilan tekshirish | SAT/GRE/GMAT mavzulari uchun namuna; SAT o'quvchilariga tayyor dars |

## Tushuncha darslari

Odatdagi oltin dars butun bo'limni (`topicId`) qamraydi. Endi oltin dars `conceptId` (mavjud tushuncha/ko'nikma id)
ham olishi mumkin: unda u bo'limning **bitta tushunchasi** bo'yicha chuqur dars bo'ladi, `concept_lessons` jadvaliga
yoziladi va `/stage/concept/<conceptId>` sahifasida ko'rsatiladi (`topicId` — shu tushuncha joylashgan maktab bo'limi).
Fayl nomi: `packages/ai/src/golden/lessons/concept-<conceptId>.<til>.ts`. Har biri faqat o'z tushunchasini o'rgatadi:
8 qism (eslash → motivatsiya → kashf qilish → ta'rif/teorema isboti bilan → usul → osondan imtihon darajasigacha
misollar → tipik xatolar → xulosa), 22–27 qadam, 7–8 savol; geometriya darslarida shakllar, funksiya darslarida grafiklar
doskada chiziladi. Birinchi 12 tushuncha, keyingi 12 tushuncha (geometriya va imtihonda ko'p uchraydigan mavzular),
uchinchi 12 tushuncha (5–11-sinf: o'nli kasrlar, nisbat, manfiy sonlar, daraja, ildiz, chiziqli funksiya, modul,
algebraik kasrlar, kvadrat tengsizliklar, sinuslar va kosinuslar teoremasi, hosila tatbiqlari, kombinatorika) va
to'rtinchi 12 tushuncha (o'quvchilarga eng ko'p kerak bo'ladiganlari: EKUB va EKUK, kasrlarni ko'paytirish, matnli
masalalar, ko'paytuvchilarga ajratish, uchburchaklar tengligi, o'rta qiymat/moda/mediana, irratsional va logarifmik
tenglamalar, qo'shish formulalari, integral bilan yuza va hajm, aylanma jismlar sirti, hodisalar ustida amallar) — jami
48 tushuncha o'zbek (`.uz.ts`) va rus (`.ru.ts`) tillarida bor, 96 dars: ruscha versiya tuzilishi (qismlar, doska
buyruqlari, chizmalar, savollar va javoblar) o'zbekchasi bilan bir xil. barcha 72 ta tushunchaning inglizcha (`.en.ts`) versiyalari ham bor: o'nli kasr nuqta bilan, koordinatalar vergul bilan, `tan`/`cot`, `log` — ingliz maktab yozuvida.

Beshinchi 12 tushuncha — boshlang'ich sinflar (1–3-sinf: 20 va 100 ichida qo'shish va ayirish, xona birliklari, vaqt,
perimetr, yuza, ko'paytirish jadvali, qoldiqli bo'lish, kasr bilan tanishuv, o'lchov birliklari) va 9-sinfning ikki
imtihon mavzusi (ko'phadlar va Bezu teoremasi, parametrli tenglamalar) — o'zbek va rus tillarida; jami 60 tushuncha, 120 dars. Kichik sinf
darslarida sonlar kichik, nutq sodda; chizmalar (o'nliklar ramkasi, son o'qidagi sakrashlar, soat, nuqtalar massivi,
kataklangan to'g'ri to'rtburchak, chizg'ich, tarozi) doskada katak koordinatalari bo'yicha chiziladi.

| Tushuncha (`conceptId`) | Bo'lim | Mavzu | Til |
|---|---|---|---|
| `g1-add-sub-20` | `school-g1-s3` | 20 ichida qo'shish va ayirish (o'nlikdan o'tib) | uz, ru, en |
| `g2-place-value` | `school-g2-s1` | Xona birliklari: o'nliklar va birliklar | uz, ru, en |
| `g2-add-sub-100` | `school-g2-s1` | 100 ichida qo'shish va ayirish | uz, ru, en |
| `g2-time` | `school-g2-s3` | Soat va vaqt | uz, ru, en |
| `g2-perimeter` | `school-g2-s3` | Perimetr | uz, ru, en |
| `g3-times-table` | `school-g3-s2` | Ko'paytirish jadvali | uz, ru, en |
| `g3-division-remainder` | `school-g3-s2` | Qoldiqli bo'lish | uz, ru, en |
| `g3-fraction-intro` | `school-g3-s3` | Kasr bilan tanishuv: butunning qismi | uz, ru, en |
| `g3-area-rect` | `school-g3-s3` | To'g'ri to'rtburchak yuzi | uz, ru, en |
| `g3-units` | `school-g3-s3` | Uzunlik, massa va vaqt o'lchov birliklari | uz, ru, en |
| `g9-polynomials` | `school-g9-s7` | Ko'phadlarni bo'lish, Gorner sxemasi va Bezu teoremasi | uz, ru, en |
| `g9-parameters` | `school-g9-s7` | Parametrli tenglamalar | uz, ru, en |

Oltinchi 12 tushuncha — 4-sinf (ko'p xonali sonlar, yozma ko'paytirish va bo'lish, tezlik, oddiy tenglamalar, ulushlar, burchak va uchburchak turlari, aylana, kasrlar, birliklarni almashtirish, diagramma va o'rta qiymat) — o'zbek, rus va ingliz tillarida.

| Tushuncha (`conceptId`) | Bo'lim | Mavzu | Til |
|---|---|---|---|
| `g4-multi-digit` | `school-g4-s1` | Ko'p xonali sonlar: o'qish, yozish, taqqoslash | uz, ru, en |
| `g4-long-mult-div` | `school-g4-s1` | Yozma ko'paytirish va bo'lish | uz, ru, en |
| `g4-speed` | `school-g4-s2` | Tezlik, vaqt, masofa | uz, ru, en |
| `g4-simple-equations` | `school-g4-s2` | Oddiy tenglamalar | uz, ru, en |
| `g4-fraction-of` | `school-g4-s2` | Sonning ulushini topish | uz, ru, en |
| `g4-angles` | `school-g4-s3` | Burchak turlari | uz, ru, en |
| `g4-triangles` | `school-g4-s3` | Uchburchak turlari | uz, ru, en |
| `g4-circle` | `school-g4-s3` | Aylana va doira, radius va diametr | uz, ru, en |
| `g4-fractions-compare` | `school-g4-s4` | Kasrlarni taqqoslash, qo'shish va ayirish | uz, ru, en |
| `g4-whole-from-part` | `school-g4-s4` | Bo'lagiga ko'ra butunni topish | uz, ru, en |
| `g4-unit-conversion` | `school-g4-s5` | Vaqt, massa va uzunlik birliklarini almashtirish | uz, ru, en |
| `g4-data-mean` | `school-g4-s5` | Diagrammalar va o'rta qiymat | uz, ru, en |

| Tushuncha (`conceptId`) | Bo'lim | Mavzu | Til |
|---|---|---|---|
| `g6-frac-add` | `school-g5-s3` | Har xil maxrajli kasrlarni qo'shish va ayirish | uz, ru, en |
| `sat-psda-percent` | `school-g5-s4` | Foizlar: uch asosiy masala va foiz o'zgarishi | uz, ru, en |
| `sat-alg-linear-eq-1` | `school-g7-s1` | Bir noma'lumli chiziqli tenglama | uz, ru, en |
| `g7-special-products` | `school-g7-s2` | Qisqa ko'paytirish formulalari | uz, ru, en |
| `sat-alg-systems` | `school-g7-s3` | Ikki noma'lumli chiziqli tenglamalar sistemasi | uz, ru, en |
| `sat-adv-nonlinear-eq` | `school-g8-s2` | Kvadrat tenglama va diskriminant | uz, ru, en |
| `g8-vieta` | `school-g8-s2` | Viet teoremasi | uz, ru, en |
| `g8-areas` | `school-g8-s3` | Parallelogramm, uchburchak va trapetsiya yuzi | uz, ru, en |
| `g8-pythagoras` | `school-g8-s4` | Pifagor teoremasi | uz, ru, en |
| `g8-similarity` | `school-g8-s4` | O'xshash uchburchaklar | uz, ru, en |
| `g8-circle-angles` | `school-g8-s6` | Markaziy va ichki chizilgan burchaklar | uz, ru, en |
| `sat-adv-nonlinear-func` | `school-g9-s1` | Kvadrat funksiya va uning grafigi | uz, ru, en |
| `g9-interval-method` | `school-g9-s1` | Intervallar usuli | uz, ru, en |
| `g9-arith-prog` | `school-g9-s2` | Arifmetik progressiya | uz, ru, en |
| `g9-geom-prog` | `school-g9-s2` | Geometrik progressiya | uz, ru, en |
| `sat-psda-probability` | `school-g9-s3` | Ehtimollikning klassik ta'rifi | uz, ru, en |
| `g9-vectors` | `school-g9-s4` | Vektorlar: koordinatalar va skalyar ko'paytma | uz, ru, en |
| `g10-trig-functions` | `school-g10-s1` | Birlik aylana va trigonometrik funksiyalar qiymatlari | uz, ru, en |
| `g10-trig-equations` | `school-g10-s1` | Trigonometrik tenglamalar | uz, ru, en |
| `g10-exponential` | `school-g10-s2` | Ko'rsatkichli funksiya va ko'rsatkichli tenglamalar | uz, ru, en |
| `g10-logarithms` | `school-g10-s2` | Logarifm: ta'rifi va xossalari | uz, ru, en |
| `g11-derivative` | `school-g11-s1` | Hosila: ta'rifi, ma'nosi va hisoblash qoidalari | uz, ru, en |
| `g11-integral` | `school-g11-s2` | Boshlang'ich funksiya, integral va yuza | uz, ru, en |
| `g11-volumes` | `school-g11-s3` | Jismlar hajmi: prizma, piramida, silindr, konus | uz, ru, en |
| `g5-decimal-ops` | `school-g5-s4` | O'nli kasrlar ustida amallar | uz, ru, en |
| `g6-ratio` | `school-g6-s2` | Nisbat va proporsiya | uz, ru, en |
| `g6-rational-ops` | `school-g6-s3` | Musbat va manfiy sonlar ustida amallar | uz, ru, en |
| `g7-power-props` | `school-g7-s7` | Natural ko'rsatkichli daraja xossalari | uz, ru, en |
| `sat-alg-linear-func` | `school-g7-s3` | Chiziqli funksiya va uning grafigi | uz, ru, en |
| `g8-square-roots` | `school-g8-s1` | Kvadrat ildiz | uz, ru, en |
| `g8-rational-expr` | `school-g8-s1` | Algebraik kasrlar | uz, ru, en |
| `g8-modulus` | `school-g8-s5` | Modul qatnashgan tenglama va tengsizliklar | uz, ru, en |
| `g9-quadratic-ineq` | `school-g9-s1` | Kvadrat tengsizliklar | uz, ru, en |
| `g9-combinatorics` | `school-g9-s3` | Kombinatorika: o'rin almashtirish, o'rinlashtirish va guruhlash | uz, ru, en |
| `g9-sine-cosine-law` | `school-g9-s4` | Sinuslar va kosinuslar teoremasi | uz, ru, en |
| `g11-derivative-apps` | `school-g11-s1` | Hosila yordamida funksiyani tekshirish: o'sish, kamayish, ekstremumlar | uz, ru, en |
| `g5-gcd-lcm` | `school-g5-s2` | EKUB va EKUK: tub ko'paytuvchilarga ajratish | uz, ru, en |
| `g6-frac-mul` | `school-g6-s1` | Kasrlarni ko'paytirish va sonning qismi | uz, ru, en |
| `g7-word-equations` | `school-g7-s8` | Matnli masalalarni tenglama tuzib yechish | uz, ru, en |
| `g7-factoring` | `school-g7-s2` | Ko'phadni ko'paytuvchilarga ajratish | uz, ru, en |
| `g7-triangle-congruence` | `school-g7-s4` | Uchburchaklar tengligi alomatlari | uz, ru, en |
| `g7-frequency` | `school-g7-s5` | Chastotalar jadvali: o'rta qiymat, moda va mediana | uz, ru, en |
| `g10-irrational-eq` | `school-g10-s2` | Irratsional tenglamalar | uz, ru, en |
| `g10-log-equations` | `school-g10-s2` | Logarifmik tenglamalar | uz, ru, en |
| `g10-trig-identities` | `school-g10-s1` | Qo'shish formulalari va ikkilangan burchak | uz, ru, en |
| `g11-integral-area` | `school-g11-s2` | Integral yordamida yuza va hajm | uz, ru, en |
| `g11-solids-revolution` | `school-g11-s3` | Aylanma jismlar va ularning sirti | uz, ru, en |
| `g11-probability-theory` | `school-g11-s4` | Hodisalar ustida amallar: qarama-qarshi hodisa, qo'shish va ko'paytirish | uz, ru, en |

## Zaxira holati: 467 dars

| Yo'nalish | Darslar | Til | Holat |
|---|---|---|---|
| Maktab 1–11-sinf (barcha 61 bo'lim) | 61 | o'zbek | ✅ |
| SAT (barcha mavzular) | 19 | ingliz | ✅ |
| Milliy sertifikat | 16 | o'zbek, rus | ✅ |
| Abituriyent | 8 | o'zbek, rus | ✅ |
| EGE profil va baza | 6 | rus | ✅ |
| OGE | 4 | rus | ✅ |
| GRE | 10 | ingliz | ✅ |
| GMAT | 5 | ingliz | ✅ |
| Maktab darslarining ruscha va inglizcha versiyalari | 122 | rus, ingliz | ✅ |
| Tushuncha darslari (5–11-sinf, eng markaziy 12 tushuncha) | 36 | o'zbek, rus, ingliz | ✅ |
| Tushuncha darslari (7–11-sinf, geometriya va imtihon mavzulari, yana 12 tushuncha) | 36 | o'zbek, rus, ingliz | ✅ |
| Tushuncha darslari (5–11-sinf, uchinchi 12 tushuncha: arifmetika, algebra, trigonometriya, analiz, kombinatorika) | 36 | o'zbek, rus, ingliz | ✅ |
| Tushuncha darslari (5–11-sinf, to'rtinchi 12 tushuncha: EKUB/EKUK, kasrlar, matnli masalalar, geometriya, statistika, tenglamalar, trigonometriya, integral, jismlar, ehtimollik) | 36 | o'zbek, rus, ingliz | ✅ |
| Tushuncha darslari (beshinchi 12 tushuncha: 1–3-sinf asoslari, ko'phadlar va parametrli tenglamalar) | 36 | o'zbek, rus, ingliz | ✅ |
| Tushuncha darslari (oltinchi 12 tushuncha: 4-sinf) | 36 | o'zbek, rus, ingliz | ✅ |

Oltin darsi yo'q mavzu yoki til bo'yicha AI dars yozadi — lekin doim oltin namuna bilan.

## Yangi oltin dars qo'shish

1. `packages/ai/src/golden/lessons/<mavzuId>.<til>.ts` faylini yozing (namuna: `school-g8-s4.uz.ts`).
2. Tekshiring: `cd apps/web && npx tsx scripts/check-golden.ts ../../packages/ai/src/golden/lessons/<fayl>.ts`
3. Ro'yxatga qo'shing: `node packages/ai/scripts/golden-registry.mjs`
4. Testlar: `pnpm --filter @mathuz/web test`. Serverda yangilanganda dars bazaga o'zi yoziladi.
