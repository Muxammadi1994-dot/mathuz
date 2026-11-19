# Serverni yangilash — qisqa yo'riqnoma

Har safar shu tartibda.

## 1. Serverga ulanish (kompyuterda, PowerShell)

```bash
ssh -o ServerAliveInterval=30 vm-user@77.83.192.50
```

## 2. Yangilashni ishga tushirish

**1-dekabrgacha** (GitHub Actions bepul daqiqalari tugagan, image GitHub'da qurilmaydi) — serverning o'zida
qurib yangilash (~13 daqiqa):

```bash
cd ~/mathuz && BUILD_ON_SERVER=1 nohup bash deploy/update.sh > ~/update.log 2>&1 &
```

1-dekabrdan keyin, GitHub tekshiruvi yana ishlasa — odatiy (tezroq) yangilash:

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

## GitHub image qura olmasa (CI ishlamayotgan bo'lsa)

Belgisi: yangilash `UPDATE OK` bilan tugaydi, lekin sayt yangilanmaydi (`docker ps` da `web` «Up … hours»).
Image'ni serverning o'zida qurish (10–20 daqiqa):

```bash
cd ~/mathuz && BUILD_ON_SERVER=1 nohup bash deploy/update.sh > ~/update.log 2>&1 &
```

Kuzatish — odatdagidek `tail -f ~/mathuz-update.log`. GitHub tiklangach yana oddiy buyruqqa qayting.

## Muammo bo'lsa — eski versiyaga qaytish

```bash
cd ~/mathuz && bash deploy/rollback.sh
```

Batafsil: [deploy.md](deploy.md) (zaxira, tiklash, monitoring, Telegram bot, domen).
