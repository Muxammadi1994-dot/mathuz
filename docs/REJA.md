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
- [ ] To'lov: production'da tarif darhol yoqilmaydi — so'rov «to'lov kutilmoqda» bo'ladi, admin tasdiqlaydi (Payme/Click ulanguncha); muddati o'tgan tarif bepulga qaytadi
- [ ] Maxfiy kalit: production'da standart yoki zaif `AUTH_SECRET` ishlatilmaydi (avtomatik kuchli kalit); demo hisoblar faqat `SEED_DEMO_USERS=true` da; parolni o'zgartirish; login sahifasidan demo parollar olib tashlanadi
- [ ] Formula XSS, verifier DoS, mathjs cheklovi
- [ ] AI xarajat himoyasi: ustoz savol generatsiyasi, TTS/STT uchun limitlar; audio kesh chegarasi
- [ ] Imtihon vaqtida yechim/maslahat berilmaydi
- [ ] Bog'liqliklar yangilanadi (jspdf, next, mathjs, katex…)

### 2-bosqich. O'quvchi yo'li
- [ ] Reja va yo'l dastur boshlanadigan sinfdan; onboardingda sinf majburiy, standart maqsad — Milliy sertifikat / maktab
- [ ] «Mock test» va dashboard o'quvchining o'z dasturiga olib boradi
- [ ] Imtihonni yakunlashda tasdiqlash oynasi
- [ ] Bitta narxlar ro'yxati (profil faqat joriy tarifni ko'rsatadi)
- [ ] O'zbekcha sanalar, jadval sahifasidagi xato
- [ ] Telefonda dars: savol va «savol berish» doim ko'rinadi, doska matni sig'adi
- [ ] Bosh sahifa telefonda yon tomonga siljimaydi; tarjima qilinmagan matnlar; o'zbekcha 404
- [ ] Dars ichidagi qo'shimcha misol boshqa sonlar bilan, javobni oldindan ochmasdan
- [ ] Ustoz: to'g'ri taklif havolasi + nusxalash, ko'nikma qidiruvi; test ma'lumotlarini tozalash

### 3-bosqich. Mazmun
- [ ] Har bob 4–10 ta bitta-tushunchali darsga bo'linadi (hozirgi darslar — bob sharhi)
- [ ] Har darsda A/B/C darajali mashq bloki
- [ ] Yetishmayotgan mavzular: modul, parametrli tenglamalar, $y=k/x$, trigonometrik grafiklar va tengsizliklar, limit, ko'phadlar (Bezu), stereometriyada kesimlar
- [ ] Milliy sertifikat ochiq qismi a)/b) formatida (rasmiy spetsifikatsiya bo'yicha)
- [ ] Savollar banki: EKUB/EKUK, tg/ctg, (x; y) yozuvi, shablon qoldiqlari, javobni ochib qo'yadigan maslahatlar; murakkablik darajasini real natijalar bo'yicha kalibrlash
- [ ] Isbot yozish topshiriqlari (AI baholaydi), masala yechish usullari, olimpiada yo'nalishi

### 4-bosqich. Operatsiya
- [ ] Serverga faqat CI'dan o'tgan versiya; orqaga qaytarish (rollback)
- [ ] Migratsiyadan oldin zaxira; zaxira boshqa joyga ham
- [ ] Log aylanishi, xatolar monitoringi, uptime ogohlantirish
- [ ] Fon vazifalari navbatini mustahkamlash, indekslar, AI xarajatini aniq hisoblash

### 5-bosqich. Huquqiy va bolalar xavfsizligi (sizning qaroringiz kerak)
- Maxfiylik siyosati va foydalanish shartlari, ota-ona roziligi, hisobni o'chirish
- Ustozlarni tasdiqlash (har kim ustoz bo'lib ro'yxatdan o'ta olmasin)
- Shaxsiy ma'lumotlar qonuni (lokalizatsiya) bo'yicha yurist maslahati

### 6-bosqich. Ishga tushirish
- Payme/Click (merchant kalitlari kerak)
- 10–20 o'quvchi bilan 2–3 haftalik sinov, natijalar bo'yicha tuzatish
