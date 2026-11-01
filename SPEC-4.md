# OnlineMath — 4-qism: mukammal ustoz darajasidagi darslar

## Hozirgi holat tahlili (nega darslar sodda va qisqa)

| # | Sabab | Qayerda |
|---|---|---|
| 1 | Doska darsi **bitta so'rov** bilan yoziladi: material + ssenariy birga, reja tuzilmaydi, tekshirilmaydi | `packages/ai/src/features/stage.ts` |
| 2 | Ko'rsatma: "**5–9 qadam**", "doskada **40 belgigacha**", "**qisqa bo'l**" (repetitor uchun yozilgan qoida darsga ham tushgan) | `stage.ts`, `tutorSystemPrompt` |
| 3 | Model darajasi `tutor` + **effort: low** (chat uchun mo'ljallangan), darsni "o'ylab" yozmaydi | `claude-provider.ts` |
| 4 | Manba — tushunchaning qisqa nazariyasi (seed'da bir-ikki gap); darslik metodikasi ishlatilmaydi | `services/stage.ts` |
| 5 | Soddadan murakkabga zinapoya yo'q: oldingi bilim takrori, motivatsiya, umumlashtirish, tipik xatolar, darajali misollar | prompt va sxema |
| 6 | Doska: matn tayyor shrift bilan **paydo bo'ladi**, formula **rasm bo'lib** paydo bo'ladi — qo'lda yozish yo'q | `board-runner.ts` |
| 7 | Darsdagi hisob-kitoblar SymPy bilan **tekshirilmaydi** (faqat mashq savollari tekshiriladi); LaTeX xatolari tekshirilmaydi | — |
| 8 | Bitta dars hammaga bir xil; o'quvchi darajasi va obuna hisobga olinmaydi; mavzu darsida "to'xtagan joydan davom" yo'q | `services/stage.ts` |

## Maqsad

AI — qisqa ko'rsatma beruvchi emas, **tajribali ustoz**: mavzuni klassik darsliklardagidek soddadan murakkabga olib boradi,
doskada qo'lda yozgandek yozadi va chizadi, savol beradi, javobga qarab moslashadi. O'quvchi "bu repetitordan yaxshiroq"
deb his qilishi kerak.

## Yaxshi darsning tuzilmasi (metodika)

Klassik darsliklar va metodik qo'llanmalar (Kolmogorov, Pogorelov, Alimov, Mordkovich, o'zbek maktab darsliklari,
Stewart, Gelfand) asosida har bir dars quyidagi segmentlardan iborat bo'ladi (mavzuga qarab moslashadi):

1. **Bog'lanish** — kerakli oldingi bilimni 1–2 savol bilan eslatish (yo'lda zaif bo'lsa — qisqa takror).
2. **Motivatsiya** — hayotiy yoki matematik muammo: "nega bu kerak?".
3. **Kashf qilish** — aniq sonli misollardan qonuniyatni birga topish (o'quvchiga savol bilan).
4. **Ta'rif / qoida / teorema** — aniq ta'rif, belgilanishi, kerak bo'lsa isboti yoki tushuntirilishi.
5. **Ishlangan misollar zinapoyasi** — oddiy → o'rta → murakkab → imtihon darajasi; har biri doskada qadamma-qadam.
6. **Tipik xatolar** — o'quvchilar ko'p qiladigan xato va nega noto'g'ri.
7. **O'zini tekshirish** — har segmentdan keyin savol (variant, son yoki ifoda kiritish); xato bo'lsa — qo'shimcha tushuntirish.
8. **Umumlashtirish va bog'liqlik** — bu mavzu keyingi qaysi mavzularga olib boradi.
9. **Xulosa + uy ishi** — konspekt (PDF) va darajali mashqlar.

## Bosqichlar

### 21 — Dars "ustozi": rejalashtirish → yozish → tekshirish
- Dars uch bosqichda yaratiladi (fon vazifasi):
  **(a) reja** — metodika bo'yicha segmentlar, maqsadlar, misollar zinapoyasi;
  **(b) yozish** — har segment alohida: darslik uslubidagi LaTeX material + doska ssenariysi (nima deydi, nima yozadi/chizadi, qachon so'raydi);
  **(c) tekshirish** — har bir hisob SymPy bilan, LaTeX kompilyatsiyasi, doska joylashuvi; xato topilsa — avtomatik tuzatish.
- Uzunligi: odatiy dars 20–35 daqiqa, 6–10 segment, 20–40 doska qadami (hozir 5–9 qadam).
- Admin darsni ko'rib, tasdiqlaydi yoki "qayta yozish" bosadi; tasdiqlangan dars hammaga keshdan beriladi.
- Testlar: dars sxemasi, tekshiruvchi (xato hisobni topadi), demo rejimda to'liq oqim.

### 22 — Darsliklardan metodikani o'rganish
- Yuklangan darsliklarda har tushuncha **qanday kiritilgani** tahlil qilinadi: qaysi misoldan boshlangan, ta'rif qanday
  berilgan, misollar va mashqlar ketma-ketligi → bazaga "metodika" elementi sifatida yoziladi.
- Dars yozilayotganda shu metodika (va o'quvchi sinfiga mos uslub) ko'rsatma bo'ladi; matn ko'chirilmaydi.
- Kitob bo'lmagan mavzular uchun — umumiy metodik qoidalar to'plami (sinf bo'yicha: 5–6, 7–9, 10–11, imtihon).

### 23 — Doskada qo'lda yozish
- Matn va formulalar **qalam bilan yozilgandek** paydo bo'ladi: harfma-harf, chiziqma-chiziq, qalam kursori bilan
  (formula maketi MathJax'dan, chiziqlar ketma-ket "chiziladi"); qo'lyozma shrift (lotin + kirill).
- Chizmalar (sirkul, chizg'ich, transportir) asboblar bilan ko'rinib chiziladi.
- Yozish tezligi ovoz bilan sinxron: ustoz gapirayotgan narsasini yozadi; muhim joylar rang bilan, ostiga chiziladi, aylantiriladi.
- Doska sahifalari, "orqaga qaytish", doskani PDF qilib olish.

### 24 — Dars pleyeri 2.0 (interaktiv)
- Segmentlar bo'yicha navigatsiya, progress, mavzu darsida ham "to'xtagan joydan davom".
- Savollarga javob: variant, son, ifoda (SymPy bilan tekshiriladi); xato → shu joyni boshqacha tushuntiruvchi qo'shimcha qadam.
- "Tushunmadim" — aynan shu segmentni boshqacha (oddiyroq misol, chizma bilan) qayta tushuntirish.
- Dars oxirida konspekt (PDF) va darajali uy ishi → mashqqa ulanadi.

### 25 — Daraja va obuna
- Dars chuqurligi: **Asosiy** (qisqa, matnli + mashq), **To'liq** (doskada to'liq dars), **Chuqur** (qo'shimcha murakkab
  misollar, isbotlar, imtihon strategiyalari, olimpiada elementi).
- Obuna: bepul — Asosiy (+ oyiga N ta to'liq dars), AI darslar — To'liq, Pro — Chuqur. Admin sozlaydi.
- O'quvchi darajasiga moslash: diagnostika/mahorat past bo'lsa — ko'proq sodda misol va takror.

### 26 — LaTeX muhiti
- Material uchun qat'iy LaTeX qoidalari (qaysi muhitlar, belgilar, `\label`, rasm/jadval); AI uchun uslub qo'llanmasi.
- Har bir material kompilyatsiya qilib tekshiriladi (KaTeX + struktura), xato → avtomatik tuzatish.
- Admin uchun LaTeX muharriri: jonli ko'rinish, segmentni qo'lda tahrirlash, PDF eksport.

### 27 — Butun tizim auditi va sayqal
- Har bo'lim ro'yxat bo'yicha tekshiriladi: o'quvchi, o'qituvchi, ota-ona, admin sahifalari — dizayn izchilligi, telefon
  ko'rinishi, bo'sh holatlar, xato xabarlari, tezlik, kirish imkoniyatlari (a11y), uchala til to'liqligi.
- Topilgan kamchiliklar ro'yxati va tuzatishlar; e2e testlar kengaytiriladi.


### 28 — Dizayn: zamonaviy, ta'limbop, har rolga qulay

- Kompyuterda **chap tomonda yig'iladigan menyu ustuni** (ikonka + nom; bir bosishda yig'ilib, ekran to'liq darsga
  beriladi; holat eslab qolinadi). Telefonda pastki asosiy menyu + "Yana" tortma oynasi; planshetda ixcham ustun.
- Har rol uchun o'z menyusi va bosh sahifasi: o'quvchi (bugungi reja, yo'l, davom ettirish), o'qituvchi (bugungi
  darslar, guruhlar, tekshirilmagan vazifalar), ota-ona (farzand natijalari), admin (baza, darslar, AI byudjeti).
- Yagona dizayn tizimi: ranglar, tipografiya, kartalar, bo'sh holatlar, yuklanish skeletlari; tungi rejim.
- Dars ekrani: to'liq ekran rejimi, material/doska nisbati sozlanadi, telefonda material va doska tablar bilan.

## AI xarajatlari va himoya

- To'liq dars ~25–40 ming chiqish tokeni. Taxminan: **Sonnet** bilan ~$0.4–0.6, **Opus** bilan ~$0.8–1.2 bitta til uchun.
  Dars **bir marta** yoziladi va keyin hamma o'quvchiga keshdan beriladi (o'quvchi soni xarajatni oshirmaydi).
- Taklif: reja va tekshirish — Opus (sifat hal qiluvchi joy), segment yozish — Sonnet.
- **Ilova ichida oylik byudjet chegarasi** (masalan $40/oy): chegaraga yetganda yangi dars yaratish to'xtaydi, mavjudlari
  ishlayveradi; admin sahifasida sarf ko'rinadi. API kalitda chegara yo'qligi sababli bu birinchi bo'lib qilinadi.
- Darslar o'quvchi birinchi ochganda yoki admin tanlagan mavzular uchun oldindan yaratiladi (hammasini birdaniga emas).

## Obuna iqtisodi (tasdiqlangan)

- **Bepul tarif AI'ni ishlatmaydi:** jonli AI (savol, repetitor, doska yordami) yo'q, yangi dars yozdira olmaydi. Hali
  yozilmagan mavzuda bazadagi nazariya, misol va savollardan yig'ilgan **Asosiy dars** ko'rsatiladi (AI'siz, bepul).
- **Arzon obunalar zarar keltirmaydi:** har tarifda kunlik so'rov soni + **oylik AI xarajati chegarasi** (narxdan ancha
  past: AI darslar — $1.5/oy, Pro — $5/oy) va oyiga yozdirish mumkin bo'lgan yangi darslar soni.
- **Keshdagi darsni ko'rsatish bepul.** Admin ba'zi mavzulardagi To'liq/Chuqur darslarni **namuna** deb belgilaydi —
  ular hamma uchun ochiq (reklama). Boshqa yuqori darajali darslarda dars rejasi va birinchi segment ochiq, qolgani
  "bu dars X obunada" chaqirig'i bilan (21–25-bosqichlarda).
- **Platforma byudjeti:** oylik umumiy AI byudjeti (standart $40, admin o'zgartiradi). Unga yetganda yangi AI ishlari
  (dars yozish, jonli AI, fon vazifalari) to'xtaydi, tayyor darslar ishlayveradi.
- Modellar: reja va tekshirish — Opus, segment yozish — Sonnet; arzon tariflarda jonli savollar — tez model.

## Ish tartibi

Bosqichlar ketma-ket, har biri testlar bilan yakunlanib GitHub'ga yuklanadi; foydalanuvchi ruxsatini kutmasdan davom
etiladi. Serverni yangilash buyruqlari oxirida beriladi.
