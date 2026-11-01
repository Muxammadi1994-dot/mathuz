# Taklif: darslarni tezroq tayyorlash va bazani oldindan to'ldirish

> Holat: **taklif** (2-qismdan tashqari hech narsa amalga oshirilmagan). Ertalab ko'rib chiqib, qaysilarini qilishni kelishamiz.

## Nega hozir dars uzoq tayyorlanadi

Bitta To'liq dars hozir quyidagicha yoziladi (`apps/web/src/lib/services/lesson-engine.ts`):

| Bosqich | Model | Vaqt (taxminan) |
|---|---|---|
| 1. Reja (6–10 segment, maqsadlar, misollar zinapoyasi) | Opus, effort `high` | 1–3 daqiqa |
| 2. Har segment: LaTeX material + doska ssenariysi | Sonnet, effort `medium` | har biri 1–2 daqiqa |
| 3. Tekshiruv → xato bo'lsa bitta tuzatish | Sonnet | +1 daqiqa (ba'zida) |

Segmentlar **ketma-ket** yozilgani uchun jami **10–20 daqiqa** ketardi. O'quvchi esa shu vaqt «Tayyorlanmoqda» ekranida kutadi.

## Takliflar (eng foydalisidan boshlab)

### 1. Segmentlarni parallel yozish — ✅ bugun qilindi
Har segment faqat rejaga tayanadi (oldingi segment matniga emas), shuning uchun ularni bir vaqtda yozish mumkin.
Endi 3 tadan parallel yoziladi (`LESSON_CONCURRENCY=3`, `.env`da o'zgartirsa bo'ladi).
- Natija: **~3 baravar tez** (taxminan 4–7 daqiqa). **Narx o'zgarmaydi.**

### 2. Dars bosqichma-bosqich ochiladi (kutish ~1–2 daqiqa)
Reja va 1-segment tayyor bo'lishi bilan dars boshlanadi; o'quvchi 1-segmentni o'tayotganda qolganlari yozilib turadi
(har segment 3–5 daqiqa davom etadi — keyingisi doim oldinroq tayyor bo'ladi).
- Ish hajmi: o'rtacha (segmentlarni alohida saqlash, pleyer «keyingi qism tayyorlanmoqda» holatini ko'rsatadi).
- Narx o'zgarmaydi.

### 3. Oldindan tayyorlash (o'quvchi umuman kutmaydi)
- O'quvchi N-mavzuni ochganda — uning yo'lidagi **keyingi 1–2 mavzu** fonda yoziladi (tarif limiti va byudjet ichida).
- Admin tanlagan dasturlar (masalan, Milliy sertifikat) uchun **tungi navbat**: hali yozilmagan mavzular kechasi yoziladi.
- Tungi ishlar uchun **Batch API** — narx **50% arzon** (javob 24 soat ichida keladi; tunda bu muammo emas).

### 4. Rejani yengilroq yozish
To'liq darajada reja uchun Opus `high` o'rniga `medium` yoki Sonnet; Opus faqat Chuqur darajada.
- Reja 2–3 baravar tez, arzonroq. Sifatni 5–10 ta darsda solishtirib ko'rib qaror qilamiz.

### 5. «Oltin baza» — sizning g'oyangiz (eng katta ta'sir)
Asosiy mavzular darslarini **men (shu sessiya imkoniyatlari bilan, API to'lovisiz)** oldindan yozaman — tizim
ishlatadigan xuddi o'sha formatda (reja → segmentlar → doska qadamlari, LaTeX material, savollar). Ular:
1. Bazaga **tayyor dars** sifatida yuklanadi — o'quvchi darhol ochadi, AI xarajati **$0**;
2. AI uchun **namuna (few-shot)** bo'ladi: yangi mavzular shu uslub va sifatda yoziladi;
3. Bir xil tekshiruvdan o'tadi (KaTeX, `$` balansi, javob kalitlari, SymPy hisoblari), admin «Darslar» sahifasida ko'radi va tahrirlaydi.

Taklif etilayotgan tartib:

| Navbat | Qamrov | Taxminiy hajm |
|---|---|---|
| 1 | Milliy sertifikat yadrosi: 5–11-sinf algebra va geometriyaning asosiy mavzulari | ~60 dars |
| 2 | Qolgan maktab mavzulari (1–4 va 5–11) | ~80 dars |
| 3 | SAT / EGE maxsus mavzulari | ~40 dars |

- Avval **o'zbek tilida**; rus va ingliz tarjimasi — men yoki arzon tez model bilan (tarjima yozishdan ~10 baravar arzon).
- Repozitoriyda `packages/content/lessons/<mavzu>.<til>.json` bo'lib saqlanadi → `db:seed` ularni yuklaydi
  (server yangilanganda o'zi tushadi).
- Keyinchalik **yangi qo'shilgan** mavzu, kitob kurslari va «Qayta yozish» — AI o'zi yozadi (oltin darslar namunasi bilan).

Taqqoslash (taxminiy):

| Usul | 140 mavzu × 3 til narxi | O'quvchi kutishi |
|---|---|---|
| Hozirgidek (talab bo'yicha) | ~$200 (asta-sekin) | birinchi ochganda 4–7 daq. |
| Tungi Batch API | ~$100 | 0 (oldindan tayyor) |
| Oltin baza + AI tarjima | ~$10–20 (faqat tarjima) | 0 |

### 6. Bugun qilingan tayyorgarlik (oltin baza uchun poydevor)
Bilim bazasidagi **87 ta bo'sh maktab tushunchasi** (1–11-sinf) uchun nazariya, 3 tadan ishlangan misol va 15 tadan
darajali savol shablonlari qo'lda yozildi (+1305 savol) (uch tilda, javoblar SymPy bilan tekshiriladi). Endi:
- Bepul tarifdagi **Asosiy dars** barcha maktab mavzularida ishlaydi (avval faqat 22 ta tushunchada bor edi);
- AI dars yozganda shu nazariya va misollarga tayanadi → sifat oshadi, xato kamayadi.

## Kelishib olinadigan savollar
1. 2-taklif (bosqichma-bosqich ochilish) qilinsinmi?
2. Tungi oldindan tayyorlash: qaysi dasturlar, oyiga qancha byudjet?
3. Reja uchun yengilroq model: avval 5–10 darsda sinab ko'raylikmi?
4. Oltin baza: birinchi navbatdagi ro'yxat (Milliy sertifikat yadrosi) ma'qulmi? Avval 3–5 ta namunaviy dars yozib
   ko'rsatay — siz ko'rib, uslubni tasdiqlaganingizdan keyin qolganini davom ettiraman.
