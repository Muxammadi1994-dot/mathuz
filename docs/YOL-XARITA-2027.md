# OnlineMath — to'liq mahsulotga chiqish yo'l xaritasi (2027)

> Tuzilgan: 16.12.2026. Asos: kod bazasi auditi (13 yo'nalish), `PROGRESS.md`, `docs/REJA.md`,
> `docs/IMTIHON-MANBALAR.md`. Maqsad: O'zbekistonda pullik mahsulot → rus tilli Markaziy Osiyo → xalqaro SAT.

## 0. Hozirgi holat — bir qarashda

| Yo'nalish | Holat | Izoh |
|---|---|---|
| O'quv yadrosi (dars, mashq, diagnostika, doska, AI dars, kurslar, kitoblar) | ✅ tayyor | 3 900 savol uch tilda, 467 oltin dars, ~3 100 test |
| To'lov | ❌ stub | Payme/Click yo'q; admin qo'lda tasdiqlaydi; faqat UZS |
| Tashqi servislar (Claude, Azure TTS, LiveKit) | ⚠️ kod bor, haqiqiy kalit bilan sinalmagan | |
| O'zbekcha ovoz | ✅ Gapiring ulandi (CC BY 4.0, tijoratga ruxsat) | serverda yoqish qoldi: `deploy/enable-voice.sh` |
| Imtihon formatlari | ⚠️ noto'g'ri yoki yo'q | MS 33–35 tayyor; attestatsiya treki tayyor (27.12.2026) |
| Savol turlari | ⚠️ 4 tur | moslashtirish A–F, to'g'ri/noto'g'ri jadval, tartiblash, chizmali savol yo'q |
| Kontent hajmi | ⚠️ notekis | maktab 1–11 va MS yaxshi; SAT 285, DTM 135, EGE 60, OGE/GRE/GMAT 15 |
| Xatolarni kuzatish va analitika | ⚠️ | xatolar: Admin → «Xatolar» + Telegram; mahsulot analitikasi yo'q |
| Huquqiy | ⚠️ qoralama | oferta, qaytarish siyosati, operator rekvizitlari, yurist ko'rigi yo'q |
| Ma'lumotlarni O'zbekistonda saqlash (ZRU-547) | ❓ tekshirilmagan | server joylashuvi va chet elga uzatish (Anthropic, Azure) |
| Auth | ⚠️ qisman | email yo'q, SMS/OTP yo'q, Google/Telegram login yo'q, admin 2FA yo'q |
| Infratuzilma | ⚠️ xavfli | bitta VPS (3.8 GB) MindTown bilan umumiy; staging yo'q; CDN yo'q |
| Mobil | ⚠️ minimal | PWA manifest bor; offline yo'q; telefonda formula klaviaturasi sinalmagan |
| O'quv markazlari (B2B) | ⚠️ qisman | guruh va uy vazifasi bor; markaz boshqaruvi, o'rin litsenziyasi, hisob-kitob yo'q |

**Xulosa:** mahsulotning «aqlli» qismi tayyor. Pul olishga xalaqit beradiganlar — to'lov, huquqiy hujjatlar,
monitoring va imtihonlarga aniq moslik. Shuni yopmasdan reklama qilish xavfli.

---

## 1-bosqich — Pullik ishga tushirish (UZ), 6–8 hafta, maqsad: fevral–mart 2027 MS dan oldin

**Natija:** foydalanuvchi o'zi to'laydi, mahsulot barqaror ishlaydi, MS ga aynan formatda tayyorlaydi.

### 1.1. To'lov va hujjatlar (blokerlar)
- [x] Payme va Click integratsiyasi (kod tayyor, [TOLOV.md](TOLOV.md)); shartnoma va kalitlar egadan.
- [x] Obuna tugashi: saytda va Telegramda eslatma (3 kun, 1 kun, tugaganda) + bir bosishda uzaytirish.
- [ ] Qaytarish (refund) jarayoni admin panelda.
- [ ] Ommaviy oferta va qaytarish qoidalari: qoralamasi tayyor (uz/ru/en, `/offer`, `/refund`); yurist ko'rigi va
      rekvizitlar qoldi — Admin → «Oferta va rekvizitlar» (e'lon qilinmaguncha faqat admin ko'radi).
- [ ] Fiskal chek (OFD) talabini aniqlash.
- **Sizdan:** MChJ/YaTT rekvizitlari, Payme/Click merchant shartnomasi, yurist ko'rigi.

### 1.2. Huquqiy moslik (ZRU-547)
- [ ] Serverning jismoniy joylashuvini aniqlash; kerak bo'lsa shaxsiy ma'lumotlar bazasini O'zbekistondagi
      hostingga ko'chirish (UZ data-centr VPS).
- [x] AI ga ism/telefon yuborilmaydi: dastur ularni qo'shmaydi, o'quvchi matnidagi telefon, pochta va karta
      raqami yashiriladi (`packages/ai/src/redact.ts`). Daftar suratidagi yozuv yashirilmaydi.
- [ ] Ota-ona roziligi oqimini hujjatlashtirish; cookie-ogohlantirish.

### 1.3. Haqiqiy servislar bilan sinov
- [ ] Claude kaliti bilan smoke test: dars, Sokrat yordamchisi, kontent generatsiyasi; xarajat chegarasi va
      ogohlantirish (Telegram).
- [x] O'zbekcha ovoz: Gapiring v2 (bepul, tijoratga ruxsat, o'z serverimizda). Keyin: o'z ustozimiz ovozi (~1 soat
      yozuv), rus/ingliz ovozi.
      MMS/XTTS ni ishlab chiqarishdan olib tashlash.
- [x] AI yo'llariga tezlik va IP bo'yicha cheklov (12/daqiqa bir kishiga, 600/soat bir manzilga).

### 1.4. Ishonchlilik
- [x] Xatolarni kuzatish (o'zimizniki, tashqi xizmatsiz): Admin → «Xatolar», jiddiylari Telegramga.
- [ ] Tashqi uptime monitoring, majburiy off-site zaxira + oyiga bir marta tiklash sinovi.
- [ ] Staging muhiti (alohida kichik VPS yoki shu serverda alohida konteyner).
- [ ] OnlineMath ni MindTown dan ajratish: alohida VPS (kamida 4–8 GB) — tavsiya.
- [ ] Cloudflare proksi (CDN + DDoS himoyasi).

### 1.5. MS — aynan imtihon formati (raqobat ustunligi)
- [ ] Yangi savol turlari: **moslashtirish A–F**, **3 mulohazali to'g'ri/noto'g'ri**, tartiblash, chizmali (SVG).
- [x] MS mock'ni to'g'rilash: 1–32 A–D, **33–35 bitta 3D shart + A–F** (`ms-solid-sets`, 60 to'plam), 36–45 a/b.
- [ ] 45 slot bo'yicha shablon-generator (`IMTIHON-MANBALAR.md` §2.2): har slotga 20+ original variant.
- [ ] «Ankor» bo'limi: 2025–2026 sessiyalarida takrorlangan savol turlari (fevral 2025 → noyabr 2025 kabi).
- [ ] Natija hisoboti: taxminiy Rasch balli va daraja (A+, A, B+…).

### 1.6. Analitika va o'sish
- [ ] Mahsulot analitikasi (PostHog yoki Yandex Metrica): ro'yxatdan o'tish → diagnostika → to'lov voronkasi.
- [ ] Imtihon bo'yicha landing sahifalar — SEO. Tayyor: attestatsiya, SAT (`/ustozlar/…`); qoldi: MS, DTM.
- [ ] Telegram Mini App orqali kirish (O'zbekistonda asosiy kanal).
- [ ] Pilot: 20–50 o'quvchi + 3–5 o'qituvchi, bepul 2 hafta → fikr-mulohaza → narxni sinash.

**Muvaffaqiyat mezoni:** 100+ pullik foydalanuvchi, to'lovdan keyin 30 kunda 60 %+ qaytish, kritik xato 0.

---

## 2-bosqich — O'qituvchilar va markazlar (B2B), 6–8 hafta, maqsad: aprel 2027 attestatsiyasi

- [x] **Attestatsiya treki:** 35 fan + 5 kasb standarti + 10 pedagogika; manba ulushlari bo'yicha
      (rus ~35 %, turk ~20 %, CSAT analiz ~15 %, kontekstli ~15 %, maktab ~15 %); 300+ savol.
- [x] Pedagogika va kasb standarti savollari (rasmiy adabiyotlar ro'yxati bo'yicha).
- [x] O'qituvchilar uchun SAT bo'limi (50 % ustama — tayyor talab).
- [ ] O'quv markazi paneli: o'qituvchi va o'quvchilarni boshqarish, o'rin (seat) litsenziyasi, markaz uchun
      hisob-kitob, CSV hisobotlar.
- [ ] Email yuborish (Resend/SMTP) + SMS OTP (Eskiz) — kirish va parolni tiklash.
- [ ] Admin 2FA.

**Mezon:** 5+ o'quv markazi shartnomasi, 300+ o'qituvchi attestatsiya mock'idan o'tgan.

---

## 3-bosqich — Kontentni chuqurlashtirish va mobil, 2–3 oy (2027 yoz, DTM oldidan)

- [ ] DTM: 135 → 1 000+ savol, blok testlari formatida.
- [ ] SAT: 285 → 1 500+ savol, rasmiy ball jadvaliga yaqin konversiya.
- [ ] EGE/OGE: 75 → 1 000+ (rus tilli bozor uchun asos).
- [ ] Savol qiyinligini haqiqiy o'quvchi natijalari bilan kalibrlash (IRT).
- [ ] Inson tekshiruvi: hozir hamma savol faqat avtomatik tekshirilgan — kamida eng ko'p ishlatiladigan
      20 % ni metodist ko'zdan kechiradi.
- [ ] PWA offline + telefonda formula kiritishni sinash; keyin Android ilova (Capacitor yoki React Native).

---

## 4-bosqich — Rus tilli Markaziy Osiyo, 2027 kuz

- [ ] Qozog'iston ENT va Qirg'iziston ORT formatlari (MS kabi slot-tahlil → generator).
- [ ] Ko'p valyuta (KZT, KGS, RUB) va mahalliy to'lov tizimlari (Kaspi va boshq.).
- [ ] Interfeys dastlab rus tilida; qozoq/qirg'iz tili keyin (kodda tillar ro'yxatini umumlashtirish kerak:
      hozir uz/ru/en ~34 faylda qattiq yozilgan).
- [ ] Har mamlakatning shaxsiy ma'lumotlar qonunini tekshirish.

---

## 5-bosqich — Xalqaro SAT (ingliz), 2028

- [ ] Stripe yoki Paddle, USD narxlar.
- [ ] GDPR va COPPA (13 yoshgacha) talablariga moslik.
- [ ] Nisha: ingliz tili zaif o'quvchilar uchun ona tilida tushuntiruvchi AI (Hindiston, Pokiston, Nigeriya,
      Yaqin Sharq, Markaziy Osiyo); arzon narx; ovozli dars.
- [ ] GRE/GMAT kontentini 15 → 500+ savolga.

---

## 6. Ustuvorlik bo'yicha eng muhim 10 ish

1. Payme/Click + oferta + qaytarish siyosati.
2. Ma'lumotlarni saqlash joyi (ZRU-547) va yurist ko'rigi.
3. Claude va o'zbekcha ovozni haqiqiy kalit bilan ishga tushirish; tijoratga ruxsat etilgan ovoz.
4. Uptime, off-site zaxira, staging.
5. Yangi savol turlari (A–F moslashtirish, to'g'ri/noto'g'ri jadval).
6. MS mock'ni haqiqiy formatga keltirish + 45 slot generatori + ankor bo'limi.
7. Pilot 20–50 o'quvchi bilan.
8. Attestatsiya treki (aprel 2027 gacha).
9. OnlineMath ni alohida serverga ko'chirish.
10. Mahsulot analitikasi va landing sahifalar.

## 7. Kim nima qiladi

| Ish | Men (kod) | Siz |
|---|---|---|
| To'lov integratsiyasi | kod, webhook, test | merchant shartnoma, kalitlar (`read -rs` orqali serverga) |
| Huquqiy | hujjat qoralamalari | yuridik shaxs, yurist, rekvizitlar |
| Server | Docker, monitoring, skriptlar | yangi VPS sotib olish, DNS |
| Kontent | generator, original savollar, tekshiruv | metodist ko'rigi, pilot o'quvchilar |
| Marketing | landing, analitika, Telegram Mini App | kanal, reklama, hamkorlar |
