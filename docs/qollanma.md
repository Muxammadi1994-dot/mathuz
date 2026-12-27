# OnlineMath — har bir rol uchun qo'llanma

> Bu fayl ilova ichidagi «Qo'llanma» sahifasidan avtomatik yig'iladi (`apps/web/src/content/guide-roles.ts`).
> Ilovada qo'llanma uch tilda: o'zbek, rus, ingliz. Menyu → «Qo'llanma» → yuqoridan rolni tanlang.

- [O'quvchi](#student)
- [O'qituvchi](#teacher)
- [O'quv markazi](#center)
- [Ota-ona](#parent)
- [Administrator](#admin)

<a id="student"></a>

## O'quvchi: OnlineMath'dan qanday foydalanish

OnlineMath — sizning shaxsiy matematika o'qituvchingiz. U maqsadingizni (Milliy sertifikat, EGE, SAT yoki maktab dasturi) biladi, nimani bilishingizni aniqlaydi va har kuni nima qilish kerakligini aytadi. Quyida har bir bo'lim nima uchun kerakligi va undan qanday foydalanish yozilgan.

**Eng yaxshi natija uchun: oddiy hafta**

1. Har kuni 20–40 daqiqa: bosh sahifadagi «Bugungi reja»ni bajaring — u o'zi dars, mashq va takrorlashni tanlaydi.
2. Tushunmagan joyda to'xtang va savol bering — AI o'qituvchi boshqacha tushuntiradi.
3. Haftada bir marta «Mening yo'lim»ga qarang: imtihongacha ulgurayapsizmi?
4. 2–4 haftada bir marta mock imtihon topshiring va xatolar ustida ishlang.

### 1. Bosh sahifa va bugungi reja

Har kuni kirganingizda shu yerdan boshlang. «Bugungi reja» sizning darajangiz va maqsadingizga qarab tuziladi: yangi mavzu darsi, mashq va eslab qolish uchun takrorlash. Seriya (🔥) ketma-ket o'qigan kunlaringiz, XP — to'plagan ballaringiz.

**Qanday qilinadi:**

1. Rejadagi birinchi bandni bosing va oxirigacha bajaring — bajarilganlari ✓ bilan belgilanadi.
2. Pastdagi «Bo'limlar bo'yicha» kartasida qaysi bo'limda zaifroq ekaningizni ko'rasiz.
3. Reja har kuni yangilanadi — har kuni oz-ozdan qilish bir kunda ko'p qilishdan foydaliroq.

Sahifa: `/dashboard`

### 2. Dasturlar — maqsadni tanlash

Nimaga tayyorlanayotganingizni tanlang: maktab sinflari, Milliy sertifikat, OTMga kirish testi, EGE (profil yoki baza), OGE, SAT, GRE, GMAT. Tizim kerakli mavzularni umumiy bilim bazasidan yig'ib, sizga yo'l tuzadi.

**Qanday qilinadi:**

1. «Dasturlar» → kerakli dastur → «Shu dasturni tanlash».
2. «O'quv yo'li» tugmasi dasturdagi barcha mavzularni ko'rsatadi.
3. «Mock imtihon» — shu imtihon formatida sinov (vaqt, topshiriqlar soni, ball tizimi).
4. Maqsad o'zgarsa, istalgan payt boshqa dasturni tanlashingiz mumkin — natijalaringiz saqlanadi.

Sahifa: `/programs`

### 3. Mening yo'lim

Maqsadingizgacha bo'lgan shaxsiy yo'l: nimani bilasiz, nima navbatda, qaysi sinf materiali qancha o'zlashtirilgan va imtihongacha ulgurasizmi. Oldingi sinflar materiali «bilaman deb hisoblangan» bo'ladi — joylashtirish testi buni tekshiradi.

**Qanday qilinadi:**

1. «Sozlamalar»da hozirgi sinfingiz, imtihon sanasi va haftasiga necha daqiqa o'qishingizni kiriting → «Saqlash».
2. Tizim haftalik sur'atni hisoblaydi: qizil belgi chiqsa — vaqtni oshiring yoki guruh/individual darsni tanlang.
3. «Joylashtirish testi» — oldingi sinflardan bilmagan mavzularingizni topadi (bir marta topshirish kifoya).
4. «Keyingi qadamlar»dagi mavzular uchun «O'rganish» (dars) yoki «Mashq» tugmasini bosing.

> 💡 Imtihon sanasini albatta kiriting — shunda tizim kunlik rejani shunga moslaydi.

Sahifa: `/path`

### 4. Diagnostika

20–25 ta savoldan iborat qisqa test. Natijasiga ko'ra tizim qaysi mavzularni bilishingiz va qaysilarini o'rganish kerakligini aniqlaydi. Test paytida maslahat berilmaydi — bu baho emas, o'lchov.

**Qanday qilinadi:**

1. Birinchi kunlardayoq topshiring — shundan keyin bugungi reja aniqroq tuziladi.
2. Bilmagan savolga taxmin bilan javob bermang, «O'tkazib yuborish»ni bosing — natija aniqroq chiqadi.
3. Oxirida qaysi mavzular kuchli va zaif ekani ko'rsatiladi.

Sahifa: `/diagnostic`

### 5. Mavzular va AI darslar

«Mavzular» sahifasida dasturdagi barcha mavzular. Har bir mavzu bo'yicha AI o'qituvchi dars o'tadi: tushuntirish, ishlangan misollar, o'zini tekshirish savollari va xulosa. Darsni ovoz bilan tinglash ham mumkin.

**Qanday qilinadi:**

1. «Mavzular» → mavzuni tanlang → «AI dars». Dars bosqichma-bosqich ochiladi.
2. 🔊 tugmasi darsni ovoz bilan o'qiydi, o'qilayotgan qator ajratib ko'rsatiladi; tezlikni o'zgartirish mumkin.
3. Tushunmasangiz — «Tushunmadim, boshqacha tushuntir». AI boshqa usulda, boshqa misol bilan tushuntiradi.
4. Pastdagi maydonga istalgan savolni yozing — AI o'qituvchi shu dars kontekstida javob beradi.
5. Dars oxirida «Mashqqa o'tish» — o'rganganingizni mustahkamlang.

Sahifa: `/map`

### 6. Doskadagi dars (jonli dars kabi)

Ekran ikkiga bo'linadi: chapda darslik matni (formulalar bilan), o'ngda doska. AI o'qituvchi gapirib turib doskada yozadi va chizadi — xuddi sinfdagidek. Istalgan payt to'xtatib savol berishingiz mumkin.

**Qanday qilinadi:**

1. «AI dars» sahifasida «Doska darsi (AI ustoz)» tugmasini bosing.
2. ▶ — boshlash, ⏸ — to'xtatish, ↺ — qadamni qaytarish. Tezlikni ham tanlash mumkin.
3. «Savol berish» — dars to'xtaydi, savolingizni yozasiz, javobdan keyin «Darsga qaytish».
4. Dars o'rtasidagi tekshiruv savoliga javob bering — keyin dars davom etadi.

Sahifa: `/map`

### 7. Mashq va AI repetitor

Har bir tushuncha bo'yicha masalalar. Javob darhol tekshiriladi. Xato qilsangiz, tizim javobni aytmaydi — 3 bosqichli maslahat va AI repetitor yo'naltiruvchi savollar bilan o'zingiz topishingizga yordam beradi. Shunday o'rganilgan bilim uzoq esda qoladi.

**Qanday qilinadi:**

1. Javobni kiriting: son (12, -3.5), kasr (3/4) yoki ifoda → «Tekshirish».
2. Qiynalsangiz «Maslahat» — har safar biroz aniqroq maslahat (3 tagacha).
3. «AI o'qituvchidan yordam» — qayerda adashganingizni savollar bilan topishga yordam beradi.
4. Oxirgi chora — «Yechimni ko'rsatish» (to'liq yechim bosqichlari bilan).
5. «Mahorat» chizig'i to'lganda tushuncha o'zlashtirilgan hisoblanadi; tizim uni vaqti-vaqti bilan takrorlatadi.

> 💡 Maslahatsiz to'g'ri javob ko'proq XP beradi va o'zlashtirishni tezroq oshiradi.

Sahifa: `/map`

### 8. Mock imtihonlar

Haqiqiy imtihon formatidagi sinov: Milliy sertifikat, EGE, OGE, SAT va boshqalar. Vaqt cheklangan, topshiriqlar rasmiy tartibda. Natijada ball, har bir topshiriq bo'yicha natija va takrorlash kerak bo'lgan mavzular ko'rsatiladi.

**Qanday qilinadi:**

1. «Dasturlar» → kerakli dastur → «Mock imtihon» → formatni o'qing → «Imtihonni boshlash».
2. Savollar orasida yuqoridagi raqamlar bilan o'tish mumkin; javoblar avtomatik saqlanadi.
3. Vaqt tugasa, imtihon o'zi yakunlanadi. Oldinroq tugatsangiz — «Imtihonni yakunlash».
4. Natijadagi «Takrorlash kerak» ro'yxatidagi mavzularni mashq qiling.

> 💡 Ball shkalalari har yili o'zgaradi, shuning uchun natija taxminiy — lekin o'sish dinamikasini aniq ko'rsatadi.

Sahifa: `/programs`

### 9. Kurslar (darslik bo'yicha)

Maktab darsligi yoki tanlangan kitob asosidagi to'liq kurs. AI o'qituvchi kitobdagi tartibda, dars-ba-dars o'qitadi va siz qayerda to'xtaganingizni eslab qoladi. Har bir dars ostida shu darsdagi tushunchalar bo'yicha mashq bor.

**Qanday qilinadi:**

1. «Kurslar» → kursni tanlang → «Boshlash» (yoki «Davom ettirish»).
2. Dars doskada o'tadi — yuqoridagi «Doskadagi dars» bo'limiga qarang.
3. Dars ostidagi tushuncha nomlarini bosing — shu mavzu bo'yicha mashq ochiladi.
4. Mavzular sahifasida «Kitobda: …, 3–6-betlar» havolasi bo'lsa — mavzu shu kitobda qayerda ekanini bildiradi.

Sahifa: `/courses`

### 10. Shaxsiy doska

O'zingiz uchun doska: qalam, formulalar, sirkul, chizg'ich, transportir, ko'pburchaklar, koordinata tekisligi va funksiya grafiklari. Masala yechayotganda qoralama sifatida ishlating — AI chizganingizni ko'rib yordam beradi.

**Qanday qilinadi:**

1. Yuqoridagi asboblar panelidan asbobni tanlang (sirkul, chizg'ich, formula …).
2. «Formula» — LaTeX yoki oddiy yozuv bilan formula qo'shadi (masalan x^2 + 3x = 0).
3. «AI'ga ko'rsat» — doskadagi chizma bo'yicha izoh yoki yordam so'rang.
4. Doska avtomatik saqlanadi; PNG yoki PDF qilib yuklab olish mumkin.

Sahifa: `/board`

### 11. O'qituvchi guruhi va uy vazifalari

Agar o'qituvchingiz yoki o'quv markazingiz OnlineMath'dan foydalansa, uning guruhiga qo'shilasiz. O'qituvchi uy vazifasi beradi, natijalaringizni ko'radi va jonli dars o'tadi.

**Qanday qilinadi:**

1. O'qituvchidan guruh kodini oling (6 belgi).
2. «Uy vazifalari» → kodni kiriting → «Qo'shilish».
3. Vazifalar shu sahifada muddati bilan ko'rinadi — bajarib, topshiring.
4. O'qituvchi jonli dars boshlasa, shu sahifada «Jonli darsga qo'shilish» tugmasi chiqadi.

Sahifa: `/homework`

### 12. Darsdan keyingi uy vazifasi va tushunmagan joylar

Har bir AI darsi oxirida sizga shu mavzu bo'yicha shaxsiy uy vazifasi beriladi (6 ta masala, osondan qiyinga). Darsda «Tushunmadim» bosgan joylaringiz va uy vazifasidagi xatolaringiz eslab qolinadi — keyingi darslar boshida ular yana chiqadi, toki tushunib olmaguningizcha.

**Qanday qilinadi:**

1. Dars tugaganda «Uy vazifasini boshlash» tugmasini bosing (yoki keyinroq «Uy vazifalari» bo'limidan oching).
2. Javoblarni yozib «Topshirish»ni bosing — natija va xato masalalarning yechimi darhol chiqadi.
3. Keyingi dars boshida «O'tgan darslardan: tushunmagan joylar» kartasi chiqadi: masalani qayta yeching yoki darsning o'sha qismini qayta ko'ring.
4. Tushunib olgach «Endi tushundim» bosing — band ro'yxatdan olinadi.

> 💡 Ustozingiz guruhda bo'lsa, u ham guruh bo'yicha tushunilmagan mavzular ro'yxatini ko'radi va keyingi darsda muhokama qiladi.

Sahifa: `/homework`

### 13. Jonli darslar jadvali

O'qituvchi bilan jonli darslar: individual (yakkama-yakka), kichik guruh (3–6 kishi) yoki guruh. Bo'sh vaqtni o'zingiz tanlab band qilasiz. Buning uchun shu turdagi obuna kerak.

**Qanday qilinadi:**

1. «Jadval» → «Band qilish mumkin bo'lgan darslar» ro'yxatidan vaqtni tanlang → «Band qilish».
2. Band qilingan darslar «Mening darslarim»da. Dars boshlanganda «Darsga kirish» tugmasi chiqadi.
3. Rejangiz o'zgarsa, darsdan 12 soat oldin bekor qiling — dars hisobingizga qaytadi.
4. Obunadagi qolgan darslar soni sahifaning yuqorisida ko'rinadi.

Sahifa: `/schedule`

### 14. Obuna turlari

Mustaqil o'rganish bepul. AI darslar obunasi ko'proq AI so'rov va mock imtihon beradi. Guruh, kichik guruh va individual obunalarga oyiga ma'lum sondagi jonli darslar kiradi.

**Qanday qilinadi:**

1. «Obuna» → kerakli turni tanlang → «Obuna bo'lish».
2. Faol obunalar, amal qilish muddati va qolgan darslar shu sahifaning yuqorisida.
3. Kunlik AI so'rovlar limiti «Profil» sahifasida ko'rinadi.

Sahifa: `/plans`

### 15. Profil va sozlamalar

Til (o'zbek, rus, ingliz), tungi rejim, kunlik AI limitingiz va tarifingiz. Interfeys tili o'zgarganda darslar ham shu tilda tayyorlanadi.

**Qanday qilinadi:**

1. Yuqoridagi til menyusidan tilni almashtiring — hamma narsa shu tilga o'tadi.
2. 🌙 tugmasi — tungi rejim (kechqurun ko'zni charchatmaydi).
3. Ota-onangiz farzand hisobini o'z hisobiga ulasa, ular haftalik hisobotni ko'radi.

Sahifa: `/profile`

<a id="teacher"></a>

## O'qituvchi: O'qituvchi uchun qo'llanma

OnlineMath o'qituvchining qo'lini bo'shatadi: savollar, yechimlar va tekshirish tayyor, siz esa o'quvchilar bilan ishlashga e'tibor berasiz. Quyida guruh ochishdan jonli darsgacha hammasi.

**Oddiy ish haftasi**

1. Dushanba: guruh natijalari va «eng qiyin ko'nikmalar»ga qarang.
2. Har darsdan keyin: davomat va shu mavzu bo'yicha uy vazifasi (5–10 savol).
3. Hafta oxiri: uy vazifasi natijalari — kimga qo'shimcha dars kerak?

### 1. Guruhlar va o'quvchilarni qo'shish

Guruh — sizning sinfingiz yoki o'quv guruhingiz. Har guruhning yo'nalishi (masalan, Milliy sertifikat yoki 7-sinf) va taklif kodi bor. O'quvchilar kod yoki havola orqali o'zlari qo'shiladi.

**Qanday qilinadi:**

1. «Guruhlar» → «Guruh yaratish»: nom va yo'nalishni kiriting.
2. Guruh kartasidagi kod yoki «Taklif havolasi»ni o'quvchilarga yuboring (Telegram, SMS).
3. O'quvchi ro'yxatdan o'tib, «Uy vazifalari» sahifasida kodni kiritadi yoki havolani ochadi — u guruhingizda paydo bo'ladi.
4. Guruhni ochsangiz: o'quvchilar ro'yxati, har birining natijalari va guruhdagi eng qiyin ko'nikmalar ko'rinadi.

> 💡 «Eng qiyin ko'nikmalar» ro'yxati keyingi darsni nimadan boshlashni aytib beradi. O'quvchi ismini bossangiz — uning sahifasi: tushunchalar bo'yicha o'zlashtirish, uy vazifalari, darslar va tushunmagan joylari.

Sahifa: `/teacher`

### 2. Uy vazifasi berish va tekshirish

Uy vazifasi bir necha bosishda beriladi va avtomatik tekshiriladi: har savolning yechimi va maslahatlari bor, javoblar SymPy bilan tekshiriladi. Siz faqat natijalarni ko'rasiz.

**Qanday qilinadi:**

1. Guruhni oching → «Yangi uy vazifasi».
2. Ko'nikmani (mavzuni), savollar sonini, qiyinlikni va muddatni tanlang.
3. Manba: «Savollar bazasidan» (bepul, darhol) yoki «AI yaratadi» (yangi, takrorlanmaydigan savollar).
4. «Avval AI ustoz darsini ko'rish» belgisini qo'ysangiz, o'quvchi vazifadan oldin shu mavzu darsini ochadi.
5. «Natijalar» jadvalida har o'quvchining foizi; bajarmaganlar «—» bilan ko'rinadi.
6. «Keyingi darsda muhokama qilish uchun» kartasi: o'quvchilar «Tushunmadim» bosgan dars qismlari va xato qilgan mavzular — darsni shulardan boshlang.

Sahifa: `/teacher`

### 3. Dars jadvali va davomat

Jadvalda guruh darslari va ochiq (individual yoki kichik guruh) darslarni rejalashtirasiz. Ochiq darslarni obunasi bor o'quvchilar o'zlari band qiladi.

**Qanday qilinadi:**

1. «Jadval» → «Yangi dars»: sana va vaqt, davomiyligi, turi, o'rinlar soni.
2. Guruhni tanlasangiz — guruh darsi; «ochiq dars» qoldirsangiz — o'quvchilar band qiladi.
3. Dastur va mavzuni ko'rsating — o'quvchi nimaga tayyorlanib kelishini biladi.
4. Dars vaqtida «Jonli darsni boshlash»; darsdan keyin davomatni belgilab «Davomatni saqlash».

> 💡 O'quvchi darsni 12 soatdan oldin bekor qilsa, dars uning hisobiga qaytadi.

Sahifa: `/teacher/schedule`

### 4. Jonli dars va umumiy doska

Jonli dars — hamma bir vaqtda ko'radigan umumiy doska (video/ovoz sozlangan bo'lsa — video ham). Siz yozasiz, o'quvchilar ko'radi; xohlasangiz ularga ham yozishga ruxsat berasiz.

**Qanday qilinadi:**

1. Jadvaldagi darsdan «Jonli darsni boshlash» yoki «Jonli dars» → mavzu → boshlash.
2. «O'quvchilar chizishi mumkin» — doskani o'quvchiga berish; qayta bosilsa faqat siz yozasiz.
3. «AI yordamchi» → «Tezkor misol yaratish» → «Doskaga qo'yish»: mavzu bo'yicha tayyor misol doskaga tushadi.
4. «Yozib olish» — darsni saqlash; oxirida «Darsni yakunlash».

Sahifa: `/teacher`

### 5. Elektron doska va AI darslar

Shaxsiy doskalarda dars tayyorlaysiz (sahifalar, formulalar, chizmalar, PDF/PNG eksport). Tizimdagi AI ustoz darslarini ham sinfda ekranga chiqarib ishlatishingiz mumkin.

**Qanday qilinadi:**

1. «Doska» → «Yangi doska»; «Formula» tugmasi bilan LaTeX formula qo'shing.
2. Tayyor doskani PDF qilib o'quvchilarga yuboring.
3. Mavzu xaritasidan istalgan mavzuni «Doskada» ochib, AI ustoz darsini sinfga ko'rsating (to'liq ekran tugmasi bor).

Sahifa: `/board`

### 6. Hisobim: dars haqi

Siz platformaning ustozisiz: o'tgan har bir dars uchun stavka bo'yicha haq olasiz. «Hisobim» sahifasida oy bo'yicha darslaringiz, hisoblangan va to'langan summa ko'rinadi.

**Qanday qilinadi:**

1. Dars «o'tilgan» hisoblanishi uchun: darsni platformada «Jonli darsni boshlash» orqali o'ting va oxirida davomatni saqlang.
2. Kamida bitta o'quvchi qatnashgan dars hisoblanadi; davomat belgilanmagan dars hisoblanmaydi.
3. Ogohlantirishlar (kechikish, qisqa dars, kech bekor qilish) admin ko'radi — ularni oldini oling.
4. Admin to'lovni belgilagach, dars «to'langan» bo'ladi va uni o'zgartirib bo'lmaydi.

> 💡 Davomatni har dars oxirida darhol belgilang: bir kundan keyin dars ogohlantirish bilan ko'rinadi. Profilda Telegram'ni ulasangiz, dars boshlanishidan bir soat oldin va davomat belgilanmagan dars haqida eslatma keladi.

Sahifa: `/teacher/earnings`

### 7. O'z attestatsiyangizga tayyorgarlik

«Attestatsiya» sahifasida matematika o'qituvchilarining malaka sinovi uchun hamma narsa bir joyda: o'tgan yillarda tushgan savollar yechimi bilan, 21 ta mavzu bo'yicha nazariya va mashqlar, 50 savollik sinov imtihoni va shaxsiy reja.

**Qanday qilinadi:**

1. Avval sinov imtihonini topshiring: 50 savol, 120 daqiqa, 100 ball. Natija qaysi mavzular zaifligini ko'rsatadi.
2. «Mavzular tahlili» jadvalidan mavzuni oching: nazariya, yechilgan misollar, keyin «Mashq».
3. «Tushgan savollar arxivi»da sessiyani tanlang. Avval o'zingiz yeching, keyin yechimni oching.
4. Shaxsiy reja sinovgacha qolgan haftalarni taqsimlaydi va siz mashq qilganingiz sari yangilanadi.

> 💡 «Tushgan savollardan sinov» matematika qismini faqat o'tgan sessiyalar savollaridan tuzadi: sinovdan bir oy oldin shundan foydalaning.

Sahifa: `/attestatsiya`

### 8. SAT Math: ustama uchun sertifikat

Ustama uchun Digital SAT matematika bo'limidan 750 ball kerak. «SAT» sahifasi ingliz tilini kam biladigan ustozga ham mo'ljallangan: savol inglizcha turadi, notanish atamani bossangiz ma'nosi chiqadi.

**Qanday qilinadi:**

1. Maqsad ball, imtihon sanasi va kunlik vaqtingizni kiriting: tizim kunma-kun reja tuzadi.
2. Har kuni «SAT lug'ati»dan takrorlang va «Savolni o'qish» mashqini bajaring.
3. Zaif mavzularni mashq qiling. Tarjima tugmasidan borgan sari kamroq foydalaning: imtihonda u bo'lmaydi.
4. Haftada bir marta to'liq mock topshiring va xatolar sababini ko'rib chiqing.

> 💡 750 ball 44 savoldan taxminan 2 tadan ko'p xato qilmaslikni bildiradi. Tezlikdan oldin xatosizlikni o'rganing.

Sahifa: `/sat`

<a id="center"></a>

## O'quv markazi: O'quv markazi uchun qo'llanma

Markaz hisobi o'qituvchi imkoniyatlari ustiga markaz (tashkilot) yaratish va guruhlarni bir joyda boshqarishni qo'shadi.

**Boshlash**

1. Markaz yarating.
2. Guruhlarni markazga bog'lab yarating.
3. Jadvalni to'ldiring va o'quvchilarga kodlarni yuboring.

### 1. O'quv markazini ochish

O'quv markazi hisobi o'qituvchi imkoniyatlarining hammasiga ega, qo'shimcha ravishda markaz (tashkilot) yaratadi: markazning guruhlari va o'qituvchilari bitta joyda ko'rinadi.

**Qanday qilinadi:**

1. Ro'yxatdan o'tishda «O'quv markazi» rolini tanlang.
2. «Guruhlar» sahifasida «Markaz nomi» → «Markaz yaratish».
3. Guruh yaratishda markazni tanlang — guruh markazga tegishli bo'ladi.
4. Jadvalda markaz darslarini rejalashtiring; tariflar va to'lovlar bo'yicha administrator bilan bog'laning.

Sahifa: `/teacher`

### 2. Guruhlar va o'quvchilarni qo'shish

Guruh — sizning sinfingiz yoki o'quv guruhingiz. Har guruhning yo'nalishi (masalan, Milliy sertifikat yoki 7-sinf) va taklif kodi bor. O'quvchilar kod yoki havola orqali o'zlari qo'shiladi.

**Qanday qilinadi:**

1. «Guruhlar» → «Guruh yaratish»: nom va yo'nalishni kiriting.
2. Guruh kartasidagi kod yoki «Taklif havolasi»ni o'quvchilarga yuboring (Telegram, SMS).
3. O'quvchi ro'yxatdan o'tib, «Uy vazifalari» sahifasida kodni kiritadi yoki havolani ochadi — u guruhingizda paydo bo'ladi.
4. Guruhni ochsangiz: o'quvchilar ro'yxati, har birining natijalari va guruhdagi eng qiyin ko'nikmalar ko'rinadi.

> 💡 «Eng qiyin ko'nikmalar» ro'yxati keyingi darsni nimadan boshlashni aytib beradi. O'quvchi ismini bossangiz — uning sahifasi: tushunchalar bo'yicha o'zlashtirish, uy vazifalari, darslar va tushunmagan joylari.

Sahifa: `/teacher`

### 3. Uy vazifasi berish va tekshirish

Uy vazifasi bir necha bosishda beriladi va avtomatik tekshiriladi: har savolning yechimi va maslahatlari bor, javoblar SymPy bilan tekshiriladi. Siz faqat natijalarni ko'rasiz.

**Qanday qilinadi:**

1. Guruhni oching → «Yangi uy vazifasi».
2. Ko'nikmani (mavzuni), savollar sonini, qiyinlikni va muddatni tanlang.
3. Manba: «Savollar bazasidan» (bepul, darhol) yoki «AI yaratadi» (yangi, takrorlanmaydigan savollar).
4. «Avval AI ustoz darsini ko'rish» belgisini qo'ysangiz, o'quvchi vazifadan oldin shu mavzu darsini ochadi.
5. «Natijalar» jadvalida har o'quvchining foizi; bajarmaganlar «—» bilan ko'rinadi.
6. «Keyingi darsda muhokama qilish uchun» kartasi: o'quvchilar «Tushunmadim» bosgan dars qismlari va xato qilgan mavzular — darsni shulardan boshlang.

Sahifa: `/teacher`

### 4. Dars jadvali va davomat

Jadvalda guruh darslari va ochiq (individual yoki kichik guruh) darslarni rejalashtirasiz. Ochiq darslarni obunasi bor o'quvchilar o'zlari band qiladi.

**Qanday qilinadi:**

1. «Jadval» → «Yangi dars»: sana va vaqt, davomiyligi, turi, o'rinlar soni.
2. Guruhni tanlasangiz — guruh darsi; «ochiq dars» qoldirsangiz — o'quvchilar band qiladi.
3. Dastur va mavzuni ko'rsating — o'quvchi nimaga tayyorlanib kelishini biladi.
4. Dars vaqtida «Jonli darsni boshlash»; darsdan keyin davomatni belgilab «Davomatni saqlash».

> 💡 O'quvchi darsni 12 soatdan oldin bekor qilsa, dars uning hisobiga qaytadi.

Sahifa: `/teacher/schedule`

### 5. Jonli dars va umumiy doska

Jonli dars — hamma bir vaqtda ko'radigan umumiy doska (video/ovoz sozlangan bo'lsa — video ham). Siz yozasiz, o'quvchilar ko'radi; xohlasangiz ularga ham yozishga ruxsat berasiz.

**Qanday qilinadi:**

1. Jadvaldagi darsdan «Jonli darsni boshlash» yoki «Jonli dars» → mavzu → boshlash.
2. «O'quvchilar chizishi mumkin» — doskani o'quvchiga berish; qayta bosilsa faqat siz yozasiz.
3. «AI yordamchi» → «Tezkor misol yaratish» → «Doskaga qo'yish»: mavzu bo'yicha tayyor misol doskaga tushadi.
4. «Yozib olish» — darsni saqlash; oxirida «Darsni yakunlash».

Sahifa: `/teacher`

### 6. Elektron doska va AI darslar

Shaxsiy doskalarda dars tayyorlaysiz (sahifalar, formulalar, chizmalar, PDF/PNG eksport). Tizimdagi AI ustoz darslarini ham sinfda ekranga chiqarib ishlatishingiz mumkin.

**Qanday qilinadi:**

1. «Doska» → «Yangi doska»; «Formula» tugmasi bilan LaTeX formula qo'shing.
2. Tayyor doskani PDF qilib o'quvchilarga yuboring.
3. Mavzu xaritasidan istalgan mavzuni «Doskada» ochib, AI ustoz darsini sinfga ko'rsating (to'liq ekran tugmasi bor).

Sahifa: `/board`

### 7. Hisobim: dars haqi

Siz platformaning ustozisiz: o'tgan har bir dars uchun stavka bo'yicha haq olasiz. «Hisobim» sahifasida oy bo'yicha darslaringiz, hisoblangan va to'langan summa ko'rinadi.

**Qanday qilinadi:**

1. Dars «o'tilgan» hisoblanishi uchun: darsni platformada «Jonli darsni boshlash» orqali o'ting va oxirida davomatni saqlang.
2. Kamida bitta o'quvchi qatnashgan dars hisoblanadi; davomat belgilanmagan dars hisoblanmaydi.
3. Ogohlantirishlar (kechikish, qisqa dars, kech bekor qilish) admin ko'radi — ularni oldini oling.
4. Admin to'lovni belgilagach, dars «to'langan» bo'ladi va uni o'zgartirib bo'lmaydi.

> 💡 Davomatni har dars oxirida darhol belgilang: bir kundan keyin dars ogohlantirish bilan ko'rinadi. Profilda Telegram'ni ulasangiz, dars boshlanishidan bir soat oldin va davomat belgilanmagan dars haqida eslatma keladi.

Sahifa: `/teacher/earnings`

### 8. O'z attestatsiyangizga tayyorgarlik

«Attestatsiya» sahifasida matematika o'qituvchilarining malaka sinovi uchun hamma narsa bir joyda: o'tgan yillarda tushgan savollar yechimi bilan, 21 ta mavzu bo'yicha nazariya va mashqlar, 50 savollik sinov imtihoni va shaxsiy reja.

**Qanday qilinadi:**

1. Avval sinov imtihonini topshiring: 50 savol, 120 daqiqa, 100 ball. Natija qaysi mavzular zaifligini ko'rsatadi.
2. «Mavzular tahlili» jadvalidan mavzuni oching: nazariya, yechilgan misollar, keyin «Mashq».
3. «Tushgan savollar arxivi»da sessiyani tanlang. Avval o'zingiz yeching, keyin yechimni oching.
4. Shaxsiy reja sinovgacha qolgan haftalarni taqsimlaydi va siz mashq qilganingiz sari yangilanadi.

> 💡 «Tushgan savollardan sinov» matematika qismini faqat o'tgan sessiyalar savollaridan tuzadi: sinovdan bir oy oldin shundan foydalaning.

Sahifa: `/attestatsiya`

### 9. SAT Math: ustama uchun sertifikat

Ustama uchun Digital SAT matematika bo'limidan 750 ball kerak. «SAT» sahifasi ingliz tilini kam biladigan ustozga ham mo'ljallangan: savol inglizcha turadi, notanish atamani bossangiz ma'nosi chiqadi.

**Qanday qilinadi:**

1. Maqsad ball, imtihon sanasi va kunlik vaqtingizni kiriting: tizim kunma-kun reja tuzadi.
2. Har kuni «SAT lug'ati»dan takrorlang va «Savolni o'qish» mashqini bajaring.
3. Zaif mavzularni mashq qiling. Tarjima tugmasidan borgan sari kamroq foydalaning: imtihonda u bo'lmaydi.
4. Haftada bir marta to'liq mock topshiring va xatolar sababini ko'rib chiqing.

> 💡 750 ball 44 savoldan taxminan 2 tadan ko'p xato qilmaslikni bildiradi. Tezlikdan oldin xatosizlikni o'rganing.

Sahifa: `/sat`

<a id="parent"></a>

## Ota-ona: Ota-ona uchun qo'llanma

Farzandingiz qanday o'qiyotganini har hafta ko'rib borasiz: qancha shug'ullangani, nimani o'zlashtirgani va nimaga e'tibor berish kerakligi.

**Har hafta 5 daqiqa**

1. Haftalik hisobotni oching.
2. Faol kunlar sonini farzand bilan muhokama qiling — maqsad haftada 5 kun.
3. «E'tibor berish kerak» mavzularini birga takrorlang.

### 1. Farzandni qo'shish

Farzandingiz uchun hisob yaratasiz — 13 yoshgacha bolalarga email kerak emas: login va parol o'ylab topasiz, bola shular bilan kiradi. Uning natijalari sizning sahifangizda ko'rinadi.

**Qanday qilinadi:**

1. «Farzandlarim» → «Farzand qo'shish».
2. Ism, login, parol, tug'ilgan yil, sinf va yo'nalishni kiriting → «Qo'shish».
3. Login va parolni farzandingizga bering; u «Kirish» sahifasida login bilan kiradi.

> 💡 Bola o'zini tanishtiruvchi qisqa diagnostikadan o'tsa, tizim unga mos reja tuzadi.

Sahifa: `/parent`

### 2. Haftalik hisobot

Har farzand uchun haftalik hisobot: nechta kun shug'ullangani, nechta savol yechgani va to'g'riligi, o'qishga sarflangan vaqt, o'zlashtirilgan ko'nikmalar, oxirgi mock imtihon bali, kuchli va zaif tomonlari.

**Qanday qilinadi:**

1. «Farzandlarim» → farzand kartasidagi «Haftalik hisobot».
2. «E'tibor berish kerak» bo'limi — uyda birga takrorlash uchun mavzular.
3. Hisobot tilini o'zgartirish mumkin (o'zbek, rus, ingliz).

> 💡 Kuniga 15–20 daqiqa muntazam shug'ullanish haftada bir marta ko'p o'tirishdan foydaliroq.

Sahifa: `/parent`

### 3. Obuna va darslar

Bepul tarifda bazadagi nazariya, misollar, mashqlar va «namuna» darslar ochiq. Obuna AI ustoz darslarini (to'liq yoki chuqur), AI repetitorni va o'qituvchi bilan jonli darslarni ochadi.

**Qanday qilinadi:**

1. «Tariflar» sahifasida tariflarni va har birida dars darajasini solishtiring.
2. Farzandingizni tanlang va kerakli tarifda «Obuna bo'lish»ni bosing.
3. Payme yoki Click tugmasi bo'lsa, o'sha orqali to'lang — obuna darhol yoqiladi. Kartaga o'tkazsangiz, chekni administratorga yuboring — tekshirilgach yoqiladi.
4. Obuna holati va qolgan darslar shu sahifada ko'rinadi; jonli darslarni farzandingiz jadvaldan band qiladi.

Sahifa: `/plans`

<a id="admin"></a>

## Administrator: Administrator qo'llanmasi

Administrator bilim bazasi, darslar sifati, kitoblar, tariflar va AI xarajatlarini boshqaradi. Asosiy qoida: dars bir marta yoziladi va hammaga keshdan beriladi — xarajat o'quvchilar soniga bog'liq emas.

**Muntazam ishlar**

1. Har kuni: «Fon vazifalari»da xato bormi; kontent navbatini tasdiqlang.
2. Har hafta: yangi yozilgan darslarni ko'rib chiqing, eng yaxshilarini «namuna» qiling.
3. Oy boshida: AI xarajatlari va byudjetni tekshiring.

### 1. Bilim bazasi

Hamma dasturlar (maktab, Milliy sertifikat, EGE, SAT…) bitta umumiy bilim bazasidan yig'iladi. Har tushunchada nazariya, ishlangan misollar, savollar, metodika va «oldin nimani bilish kerak» bog'liqliklari bor.

**Qanday qilinadi:**

1. «Bilim bazasi»: qidiruv va filtr (soha, sinf, holat); jadvalda savollar soni ko'rinadi.
2. Tushunchani oching → «Tahrirlash»: nom, muqobil nomlar, sinflar, holat (qoralama/ko'rib chiqish/nashr).
3. «Talab qo'shish» — oldingi tushunchani bog'lash; sikl hosil bo'lsa tizim ogohlantiradi.
4. Bo'sh tushuncha uchun «AI bilan to'ldirish» (nazariya, misollar, mashqlar) — natija ko'rib chiqishga tushadi.

> 💡 Maktab mavzularining asosiy nazariyasi, misollari va savollari tayyor (AI'siz). AI'ni faqat yangi qo'shilgan tushunchalar uchun ishlating.

Sahifa: `/admin/kb`

### 2. Kontentni tasdiqlash

AI yozgan yoki kitobdan olingan savollar avval navbatga tushadi. «Avto-tekshirilgan» — javobini SymPy qayta hisoblagan savollar.

**Qanday qilinadi:**

1. «Kontent» sahifasida savol, javob va yechimni o'qing.
2. «Tasdiqlash» — savol o'quvchilarga chiqadi; «Rad etish» — chiqmaydi.

Sahifa: `/admin`

### 3. AI ustoz darslari

Har mavzu darsi bir marta yoziladi (reja → segmentlar → tekshiruv) va keyin hammaga keshdan, bepul beriladi. Bu yerda darslarni ko'rasiz, LaTeX muharririda tuzatasiz, qayta yozdirasiz va «namuna» qilasiz.

**Qanday qilinadi:**

1. «Darslar» ro'yxati: mavzu, daraja (to'liq/chuqur), hajmi va tekshiruv izohlari.
2. «Tahrirlash» — LaTeX muharriri: chapda matn, o'ngda jonli ko'rinish; saqlang.
3. «Qayta yozish» — yangi versiya yoziladi, eskisi tayyor bo'lguncha ko'rinib turadi.
4. «Namuna qilish» — bu dars bepul tarifda ham to'liq ochiladi (yuqori obunalar reklamasi).

Sahifa: `/admin/lessons`

### 4. Kitoblar va kurslar

Darslik PDF'ini yuklasangiz, tizim mundarijani topadi, darslarni bilim bazasiga bog'laydi va kitob mavzularni qanday tushuntirishini (metodika) o'rganadi. Kitob rejasidan kurs yaratiladi.

**Qanday qilinadi:**

1. «Kitoblar» → «Darslik yuklash»: PDF, nom, sinf, til.
2. Tahlildan so'ng «Dars rejasi»ni tekshiring; kerak bo'lsa «Qayta tahlil» yoki «Bazaga qayta bog'lash».
3. «Shu reja bo'yicha kurs yaratish» → «Kurslar»da rejani tahrirlang (har qatorda bitta dars).
4. «Darslarni oldindan yozish» — kurs darslari oldindan tayyorlanadi; so'ng «Nashr qilish».

Sahifa: `/admin/books`

### 5. AI xarajatlari va byudjet

Har bir AI so'rovi narxi hisoblanadi. Oylik platforma byudjetiga yetganda yangi AI ishlari to'xtaydi, tayyor darslar ishlayveradi. Tariflarda ham kunlik/oylik chegaralar bor.

**Qanday qilinadi:**

1. «AI xarajatlari»: bugun / 7 / 30 kun; funksiya, model va foydalanuvchi bo'yicha.
2. Byudjet kartasida oylik chegarani o'zgartiring (masalan, $40).
3. «Fon vazifalari»da dars yozish va kitob tahlili navbati; xato bo'lsa «Qayta».

Sahifa: `/admin/usage`

### 6. Tariflar va foydalanuvchilar

Tariflar: nom va tavsif (3 tilda), turi, AI darajasi, dasturlar, davrdagi darslar soni, guruh hajmi, narx. Foydalanuvchilar sahifasida rol va tarifni o'zgartirasiz.

**Qanday qilinadi:**

1. «Tariflar» → «To'lov va aloqa ma'lumotlari»: karta raqami, Telegram va telefonni kiriting — obuna so'raganlarga shu ko'rsatiladi.
2. Yangi to'lov so'rovlari bosh sahifada va «Foydalanuvchilar» yonidagi raqamda ko'rinadi; pul tushgach «Tasdiqlash»ni bosing. Profilda Telegramni ulasangiz, xabar botdan ham keladi.
3. «To'lovlar»: Payme va Click orqali kelgan to'lovlar, ularning holati va ulanish manzillari. Onlayn to'lovda obuna o'zi yoqiladi.
4. «Oferta va rekvizitlar»: tashkilot ma'lumotlarini kiriting; matnlarni yurist ko'rgach «E'lon qilinsin»ni belgilang — shungacha ularni faqat admin ko'radi.
5. «Xatolar»: saytdagi texnik nosozliklar, soni va joyi bilan. Jiddiylari Telegramga ham keladi; tuzatilgach «Hal qilindi»ni bosing.
6. «Tariflar» → «Yangi tarif» yoki mavjudini tahrirlang → «Saqlash».
7. «Foydalanuvchilar»: qidiring, rol (o'quvchi, o'qituvchi, markaz, admin) va tarifni tanlang.
8. «O'quvchi ko'rinishi» menyusidan (Xarita, Dasturlar, Kurslar) tizimni o'quvchi ko'zi bilan tekshiring.

Sahifa: `/admin/products`

### 7. Ustozlar: nazorat va to'lov

Ustozlar — platforma xodimlari. «Ustozlar» sahifasida har bir ustozning oyi: darslar, davomat, uy vazifalari, AI ishlatilishi, ogohlantirishlar, hisoblangan va to'lanmagan summa. Ustoz sahifasida — stavka, darslar ro'yxati, to'lovlar, guruhlar va harakatlar jurnali.

**Qanday qilinadi:**

1. Yangi ustozni «Foydalanuvchilar»da tasdiqlang, so'ng «Ustozlar» → ustoz → stavkani kiriting (individual, kichik guruh, guruh darsi va har bir qatnashgan o'quvchi uchun).
2. Oy oxirida ustoz sahifasida darslarni ko'rib chiqing: ⚠ belgili darslar (onlayn dars ochilmagan, qisqa, kechikkan, kech bekor qilingan, davomatsiz).
3. To'lovni qilgach «… so'm to'landi deb belgilash» ni bosing (izohga chek raqamini yozing) — darslar qulflanadi.
4. Buxgalteriya uchun «Darslar ro'yxati (CSV)». Kerak bo'lsa ustozni «Faolsizlantirish» — u guruh va darslarga kira olmaydi.

> 💡 Ustoz guruhini «Ochish» bilan ko'rish mumkin: natijalar jadvali va qiyin mavzular (faqat ko'rish).

Sahifa: `/admin/teachers`
