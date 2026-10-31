# MathUz — 2-qism: kuchli doska, kitob va kurslar, AI ustoz, arzon sifatli ovoz

> Foydalanuvchi talabi (2026-10-31) asosida. SPEC.md davomi; ish tartibi o'sha (savol bermaslik, qarorlar —
> DECISIONS.md, har bosqichdan keyin test + push, PROGRESS.md yangilanadi).

## Talablar

1. **Doska — OpenBoard darajasi va undan yuqori.** Geometrik asboblar: sirkul (aylana va yoy), chizg'ich
   (o'lchov bilan to'g'ri chiziq), transportir (burchak o'lchash va chizish), muntazam ko'pburchaklar, uchburchak,
   koordinata o'qlari, funksiya grafigi, nuqta va belgilar. Hammasi aniq (katakka yopishish, uzunlik/burchak ko'rinadi).
2. **Ikkiga bo'lingan dars sahnasi.** Chapda — dars materiali (LaTeX muhitida tayyorlangan matn), o'ngda — doska.
   AI ustoz darsni o'zi o'tadi: gapiradi (ovoz), doskaga yozadi/chizadi, materialdagi joriy qismni ajratadi,
   tekshiruv savollari beradi, o'quvchi istalgan payt savol bera oladi.
3. **Adabiyot bilan ishlash.** Admin darslikni (masalan, 10-sinf PDF) bir marta yuklaydi. Tizim uni to'liq
   tahlil qiladi: darslikda reja (mundarija) bo'lsa — o'shani oladi, bo'lmasa — o'zi reja tuzadi. Admin rejani bir
   marta ko'rib tasdiqlaydi. Keyin AI shu darslik bo'yicha darslarni ketma-ket o'tadi.
4. **Davom ettirish.** Har bir o'quvchi uchun kursdagi joriy dars va dars ichidagi joy saqlanadi; AI har safar
   to'xtagan joyidan davom etadi.
5. **Mavzular ro'yxatidan kurs.** Admin faqat mavzular ro'yxatini kiritadi; AI har mavzu uchun darslik matnini
   (LaTeX) o'zi yozadi va shu bo'yicha darsni olib boradi.
6. **Ovoz — sifatli, lekin arzon.** Imkon qadar o'z kompyuterimiz (GPU) dagi lokal modellar, ovozni klonlash.
   Bulutli provayder — zaxira.
7. **Jonli muhitdek dars** turli tillarda (uz/ru/en).

## Bosqichlar

- **9-bosqich — Geometriya asboblari** (doska).
- **10-bosqich — Dars sahnasi:** LaTeX material + doska, AI "doska ssenariysi" (animatsiyali yozish/chizish), ovoz bilan sinxron, savol berib to'xtatish.
- **11-bosqich — Kurslar:** mavzular ro'yxatidan AI darslik yozadi, kurs pleyeri, progress va davom ettirish.
- **12-bosqich — Kitoblar:** PDF yuklash, matnni ajratish, tahlil, rejani aniqlash/tuzish, admin tasdig'i, kitob asosidagi darslar.
- **13-bosqich — Lokal ovoz servisi:** GPU'da ishlaydigan TTS + ovoz klonlash, provayder tanlash, narx/licenziya bo'yicha tavsiyalar.
