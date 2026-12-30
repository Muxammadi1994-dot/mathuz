# Serverni yangilash — qisqa yo'riqnoma

Har safar shu tartibda.

## 1. Serverga ulanish (kompyuterda, PowerShell)

```bash
ssh -o ServerAliveInterval=30 vm-user@77.83.192.50
```

## 2. Yangilashni ishga tushirish

```bash
cd ~/mathuz && nohup bash deploy/update.sh > ~/update.log 2>&1 &
```

## 3. Kuzatish (Ctrl+C faqat kuzatishni to'xtatadi, yangilash davom etadi)

```bash
tail -f ~/mathuz-update.log
```

Oxirida `UPDATE OK` chiqsa — tayyor. (`~/mathuz-update.log` bo'lmasa: `tail -f ~/update.log`.)

## 4. Tekshirish (ixtiyoriy)

```bash
cd ~/mathuz && git log --oneline -1 && curl -s "http://localhost:$(grep ^WEB_PORT deploy/.env | cut -d= -f2 || echo 3000)/api/health"; echo
```

`"ok":true` chiqishi kerak.

## Qoidalar

- SSH uzilsa — 1-qadam bilan qayta ulaning va **faqat 3-qadamni** bajaring. Yangilash serverda davom etayotgan
  bo'ladi; uni qayta ishga tushirmang.
- «another update is still running» — oldingi yangilash hali tugamagan, kuting.
- GitHub'ga yangi o'zgarish yuborilgandan keyin taxminan 20 daqiqa kuting (CI tekshiradi va image quradi),
  keyin yangilang.

## O'zbekcha ovozni yoqish (Gapiring, bepul)

Bir marta, odatdagi yangilashdan (2–3-qadam, `UPDATE OK`) keyin qilinadi. Ovoz shu serverning o'zida, protsessorda yaratiladi (~300 MB xotira, ko'pi bilan 1 yadro).
Bo'sh xotira 600 MB dan kam bo'lsa yoki image yuklanmasa, skript hech narsani o'zgartirmaydi.

```bash
cd ~/mathuz && bash deploy/enable-voice.sh
```

Erkak ovozi kerak bo'lsa oxiriga `m1` qo'shing. `the Uzbek voice (f1) is on` chiqqach, **Admin → AI ustoz
darslari → «Darslarni ovozlashtirish (UZ)»** ni bir marta bosing: worker barcha tayyor darslarni oldindan
ovozlashtiradi (145 ta dars, ~3 650 qadam: 1 yadroda ~6 soat, ~350 MB disk). Yangi yozilgan darslar o'zi
ovozlashtiriladi. Borishi — **Admin → Ishlar** sahifasida.

O'chirish:

```bash
cd ~/mathuz && bash deploy/enable-voice.sh off
```

## GitHub image qura olmasa (CI ishlamayotgan bo'lsa)

**Image'ni bu serverda qurmang.** Qurish ~4,5 GB xotira oladi; bu server MindTown bilan umumiy va xotirasi kichik —
qurish hamma narsani swap'ga tushirib, serverni (MindTown bilan birga) qotiradi. `update.sh` endi bo'sh xotira
6 GB dan kam bo'lsa qurishni boshlamaydi. Yo'llari: GitHub Actions'ga budget qo'yish (Settings → Billing), yoki
oy boshida daqiqalar yangilanguncha yangilamay turish. Server qotib qolsa — hosting panelidan (Afzal Cloud →
server → Reboot) qayta yoqing; konteynerlar o'zi ko'tariladi, eski versiya ishlayveradi.

## Muammo bo'lsa — eski versiyaga qaytish

```bash
cd ~/mathuz && bash deploy/rollback.sh
```

Batafsil: [deploy.md](deploy.md) (zaxira, tiklash, monitoring, Telegram bot, domen).

## GitHub repozitoriyni yopiq (private) qilish

Tartib muhim: avval server, keyin GitHub. Sayt bu paytda to'xtamaydi.

1. Odatdagi yangilashni bajaring (2–3-qadam): skript shu bilan serverga keladi.
2. Serverda:

   ```bash
   cd ~/mathuz && bash deploy/private-repo.sh
   ```

   Birinchi marta `NOT READY` chiqadi va bitta kalit qatori ko'rsatiladi. Uni ekranda yozilgan GitHub sahifasiga
   qo'shing («Allow write access» o'chiq qolsin) va shu buyruqni qayta ishga tushiring.
3. `READY` chiqqach: GitHub → repozitoriy → **Settings** → **General** → pastda **Danger Zone** →
   **Change visibility** → **Make private**.
4. Tekshirish: odatdagi yangilashni yana bir marta ishga tushiring, `UPDATE OK` chiqishi kerak.

Bilib qo'ying:

- Yopiq repozitoriyda GitHub Actions bepul limiti bor (GitHub Free: oyiga 12 dollarlik, oddiy Linux mashinasida
  taxminan 2000 daqiqa). Har bir yuborish hozir jami 25–30 daqiqa oladi, ya'ni oyiga taxminan 65 ta. Limit tugasa,
  yangi image yig'ilmaydi, sayt esa eski versiyada ishlayveradi.
- Asosiy image'lar (`mathuz-web`, `mathuz-verifier`) allaqachon yopiq. `mathuz-tts` ochiq, unda faqat ochiq
  litsenziyali ovoz modeli bor.
- Ochiq turgan davrda kimdir nusxa olgan bo'lsa, yopish uni qaytarib olmaydi (GitHub'da fork yo'q edi, 30.12.2026).
