# OnlineMath: holat bahosi va reja

Uchta mustaqil tekshiruv natijasi (UX, metodika, texnik). Ularning asosida tuzilgan reja.

## Baho (10 ballik)

| Soha | Ball | Qisqacha |
|---|---|---|
| O'quvchi tajribasi | 6,5 | Doska darsi, mashq, imtihon interfeysi kuchli. Lekin imtihonga tayyorlanuvchiga reja 1-sinfdan boshlanadi, mock faqat SAT, imtihon bitta bosishda yakunlanadi, telefonda dars savoli ko'rinmay qoladi |
| Ustoz | 6 | Guruh, uy vazifasi ishlaydi; taklif havolasi localhost, ko'nikma tanlash noqulay |
| Ota-ona | 5,5 | Sodda, lekin hisobot quruq |
| Admin | 5 | Kuchli, lekin ichki vosita ko'rinishida |
| Mazmun | 6,5 | Oltin darslar to'g'ri va metodik jihatdan yaxshi; lekin bitta dars = bitta bob (juda siqiq), ba'zi mavzular yo'q, savollar banki shablonli |
| Metodika | 6 | Klassik tuzilma yaxshi; darajalangan mashq, isbot yozish, masala yechish usullari kam |
| Xavfsizlik | 4 | Ruxsatlar tekshiruvi to'g'ri, lekin to'lov stub (tarif tekin olinadi), standart maxfiy kalit, formula XSS, verifier DoS |
| Ishonchlilik | 5 | Zaxira faqat shu diskda, monitoring yo'q, CI'dan o'tmagan image serverga tushadi |
| Tezlik | 6 | Sahifalar 50–220 ms; admin darslar ro'yxati sekin |

**Xulosa:** mazmun va o'qitish yadrosi professional darajaga yaqin. Real o'quvchilarga ochishdan oldin xavfsizlik va asosiy o'quvchi yo'li tuzatilishi shart.

## Reja

### 1-bosqich. Xavfsizlik — real foydalanuvchilardan oldin (hozir)
- [x] To'lov: production'da tarif darhol yoqilmaydi — so'rov «to'lov kutilmoqda» bo'ladi, admin tasdiqlaydi (Payme/Click ulanguncha); muddati o'tgan tarif bepulga qaytadi
- [x] Maxfiy kalit: production'da standart yoki zaif `AUTH_SECRET` ishlatilmaydi (avtomatik kuchli kalit); demo hisoblar faqat `SEED_DEMO_USERS=true` da; parolni o'zgartirish; login sahifasidan demo parollar olib tashlanadi
- [x] Formula XSS, verifier DoS, mathjs cheklovi
- [x] AI xarajat himoyasi: ustoz savol generatsiyasi, TTS/STT uchun limitlar; audio kesh chegarasi
- [x] Imtihon vaqtida yechim/maslahat berilmaydi
- [x] Bog'liqliklar yangilanadi (jspdf, next, mathjs; kritik zaiflik qolmadi — zod 4 ga o'tish alohida)

### 2-bosqich. O'quvchi yo'li
- [x] Reja va yo'l dastur boshlanadigan sinfdan; onboardingda sinf majburiy, standart maqsad — Milliy sertifikat / maktab
- [x] «Mock test» va dashboard o'quvchining o'z dasturiga olib boradi
- [x] Imtihonni yakunlashda tasdiqlash oynasi
- [x] Bitta narxlar ro'yxati (profil faqat joriy tarifni ko'rsatadi)
- [x] O'zbekcha sanalar, jadval sahifasidagi xato
- [x] Telefonda dars: savol va «savol berish» doim ko'rinadi, doska matni sig'adi
- [x] Bosh sahifa telefonda yon tomonga siljimaydi; tarjima qilinmagan matnlar; o'zbekcha 404
- [x] Dars ichidagi qo'shimcha misol boshqa sonlar bilan, javobni oldindan ochmasdan
- [x] Ustoz: to'g'ri taklif havolasi + nusxalash, ko'nikma qidiruvi; test ma'lumotlarini tozalash

### 3-bosqich. Mazmun
- [x] Har bob bitta-tushunchali darslarga bo'linadi (AI yozadi, oltin dars namunasida; bob darsi — sharh). Keyingi qadam: ularning oltin versiyalari
- [x] Har darsda A/B/C darajali mashq bloki
- [x] Yetishmayotgan mavzular: modul, parametrli tenglamalar, $y=k/x$, trigonometrik grafiklar va tengsizliklar, limit, ko'phadlar (Bezu), stereometriyada kesimlar
- [x] Milliy sertifikat ochiq qismi a)/b) formatida (rasmiy spetsifikatsiya bo'yicha)
- [x] Savollar banki: EKUB/EKUK, tg/ctg, (x; y) yozuvi, shablon qoldiqlari, javobni ochib qo'yadigan maslahatlar; murakkablik darajasini real natijalar bo'yicha kalibrlash
- [x] Isbot yozish topshiriqlari (66 ta, AI rubrika bo'yicha baholaydi), olimpiada yo'nalishi boshlandi
- [x] Masala yechish usullari (Polya, qisqa yozuv, jadval, teskari yo'l, olimpiada usullari) — 4–9-sinflarda alohida bo'lim
- [ ] Murakkablik darajasini real o'quvchi natijalari bo'yicha kalibrlash (o'quvchilar kelgach)
- [x] 60 ta tushuncha uchun oltin darslar (uz + ru + en, 180 dars); 4-sinfning 12 tushunchasi (uz + ru); keyingi qadam: 4-sinf inglizcha versiyalari

### 4-bosqich. Operatsiya
- [x] Serverga faqat CI'dan o'tgan versiya; orqaga qaytarish (rollback)
- [x] Migratsiyadan oldin zaxira; zaxira boshqa joyga ham
- [x] Log aylanishi, xatolar monitoringi, uptime ogohlantirish
- [x] Fon vazifalari navbatini mustahkamlash, indekslar, AI xarajatini aniq hisoblash

### 5-bosqich. Huquqiy va bolalar xavfsizligi
- [x] Maxfiylik siyosati va foydalanish shartlari (loyiha), ro'yxatdan o'tishda rozilik, hisobni o'chirish
- [x] Ustozlarni tasdiqlash (yangi ustoz admin tasdiqlaguncha bolalar bilan ishlay olmaydi)
- [ ] Yurist ko'rib chiqishi (ZRU-547, ma'lumotlar lokalizatsiyasi); `SUPPORT_EMAIL`, `LEGAL_OPERATOR` ni to'ldirish
- [x] Butun sayt uchun Content-Security-Policy; skriptlar faqat har so'rovga yangi nonce bilan (`'strict-dynamic'`), kiritilgan inline skript va ishlovchilar bloklanadi

### 6-bosqich. Ishga tushirish
- [x] Ota-onaga oylik hisobot (sahifada «Hafta / Oy», chop etish yoki PDF; har oyning 1-kuni Telegram'da)
- [x] Ochiq «Namunaviy masalalar»: har bir imtihon (Milliy sertifikat, DTM, EGE, OGE, SAT, GRE, GMAT) uchun yechimli 24 tagacha masala — qidiruv tizimlari uchun
- [x] Promokodlar (admin) va «do'stni taklif qilish»: do'stga 10% chegirma, taklif qilganga 7 kun bonus
- [x] Admin analitikasi: ro'yxatdan o'tish → faollik → to'lov voronkasi, kunlik faol o'quvchilar, 2-haftada qaytish, tushum, Telegram qamrovi
- [x] Ustoz guruhiga faqat ustozli obunasi bor o'quvchi qo'shiladi (`GROUP_REQUIRES_PLAN`, pilot uchun o'chirsa bo'ladi)
- [x] Sayt belgisi (favicon, ikonkalar), Telegram/ijtimoiy tarmoqlar uchun ulashish rasmi (uz/ru/en), telefonga o'rnatish (PWA manifest)
- [x] Parolni tiklash: Telegram bot orqali havola (`/parol`), ota-ona bola parolini almashtiradi, admin bir martalik havola beradi
- [x] Ustozlar — platforma xodimlari (A model): stavka, o'tilgan darslar hisobi, oylik to'lov, ogohlantirishlar va harakatlar jurnali (Admin → Ustozlar; ustozda «Hisobim»). Kelajakda: o'z guruhlari uchun obunali ustoz/markaz tariflari (C model)
- Payme/Click (merchant kalitlari kerak)
- 10–20 o'quvchi bilan 2–3 haftalik sinov, natijalar bo'yicha tuzatish
