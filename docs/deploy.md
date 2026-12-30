# OnlineMath'ni o'z serveringizga o'rnatish

Bitta Linux server (Ubuntu 22.04/24.04) va domen yetarli. Hammasi Docker Compose bilan ishlaydi:

| Servis    | Vazifasi                                                                 |
|-----------|--------------------------------------------------------------------------|
| `caddy`   | HTTPS (Let's Encrypt avtomatik), 100 MB gacha yuklash (darslik PDF)       |
| `web`     | Next.js ilova (o'quvchi, o'qituvchi, ota-ona, admin)                      |
| `worker`  | Fon vazifalari: kitob yuklash/OCR, bilim bazasini kengaytirish, kontent  |
| `migrate` | Bir martalik: migratsiyalar + seed (har ishga tushganda, xavfsiz)        |
| `db`      | PostgreSQL 16 (ma'lumotlar `pgdata` hajmida)                              |
| `verifier`| SymPy javob tekshiruvchi                                                  |
| `voice`   | (ixtiyoriy, `COMPOSE_PROFILES=voice`) o'zbekcha ovoz, CPU'da (Gapiring)   |
| `tts`     | (ixtiyoriy, `--profile gpu`) o'z GPU'ngizda ovoz                          |

## 1. Server tayyorlash

Minimal: 4 vCPU, 8 GB RAM, 80 GB SSD (ovoz uchun: NVIDIA GPU ≥ 8 GB VRAM + NVIDIA Container Toolkit).

```bash
curl -fsSL https://get.docker.com | sh
```

DNS: domeningizning `A` yozuvi server IP manziliga qaratilgan bo'lsin; 80 va 443 portlar ochiq.

## 2. Kodni olish va sozlash

```bash
git clone https://github.com/Muxammadi1994-dot/mathuz.git /opt/mathuz
```

```bash
cd /opt/mathuz && cp deploy/.env.example deploy/.env
```

`deploy/.env` ni to'ldiring: `DOMAIN`, `NEXT_PUBLIC_APP_URL`, `AUTH_SECRET` (`openssl rand -base64 48`),
`POSTGRES_PASSWORD` (`openssl rand -base64 24`), `ANTHROPIC_API_KEY` (bo'lmasa demo rejim — `MOCK_AI=true`).

## 3. Ishga tushirish

```bash
docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile caddy up -d --build
```

O'zbekcha ovoz (oddiy protsessorda, bepul): yangilashdan keyin `bash deploy/enable-voice.sh` — [SERVER.md](SERVER.md).

GPU ovoz bilan (`TTS_PROVIDER=local` qiling):

```bash
docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile caddy --profile gpu up -d --build
```

Birinchi administrator: `SEED_DEMO_USERS=true` bilan bir marta ishga tushirib `admin@onlinemath.uz` / `demo12345`
bilan kiring, **Profil → Parolni o'zgartirish** orqali parolni darhol o'zgartiring (yoki o'z hisobingizni yaratib,
bazada `profiles.role = 'admin'` qiling), keyin `SEED_DEMO_USERS=false` (demo hisoblar faqat `true` da yaratiladi
va login sahifasida faqat shunda ko'rsatiladi).

To'lov: Payme va Click'ni ulash — [TOLOV.md](TOLOV.md). Ulanguncha tarif so'rovlari «to'lov kutilmoqda» bo'lib turadi; to'lovni olgach
**Admin → Foydalanuvchilar** sahifasida «Tasdiqlash» bosiladi (tarif 30 kunga yoqiladi). Karta raqami, administrator
Telegrami va telefoni **Admin → Tariflar → To'lov va aloqa ma'lumotlari** da kiritiladi (`.env` kerak emas): ular
obuna so'ragan o'quvchi va ota-onaga ko'rsatiladi. Admin profilida Telegram ulansa, yangi so'rovlar botga ham keladi.

### Domensiz yoki serverda boshqa proksi (80/443 band) bo'lsa

`deploy/.env` da `WEB_BIND=0.0.0.0`, `WEB_PORT=8080`, `NEXT_PUBLIC_APP_URL=http://SERVER_IP:8080` qiling va
`--profile caddy` siz ishga tushiring — ilova `http://SERVER_IP:8080` da ochiladi (mikrofon va jonli video brauzerda
faqat HTTPS bilan ishlaydi). Domen paydo bo'lgach, mavjud proksiga `reverse_proxy 127.0.0.1:3000` blokini qo'shing.

### Hozirgi server: onlinemath.uz

- DNS — Cloudflare'da (NS `naya.ns.cloudflare.com`, `nile.ns.cloudflare.com`; domen sayt.uz'da ro'yxatda).
  A yozuvlari `@` va `www` → `77.83.192.50`, **DNS only** (proksi o'chiq: sertifikatni Caddy o'zi oladi).
  TXT `google-site-verification=…` — Google Search Console tasdig'i, **o'chirilmasin**.
- 80/443 ni MindTown'ning Caddy'si (`mindtown-proxy-1`) egallaydi. `onlinemath.uz`/`www` bloki MindTown
  repozitoriysida: `deploy/Caddyfile.vps` → `reverse_proxy {$MATH_UPSTREAM:77.83.192.50:8080}`, `request_body` 100 MB.
  Shuning uchun bu yerda `--profile caddy` ishlatilmaydi, ilova `WEB_PORT=8080` da qoladi. Port yoki manzil
  o'zgarsa — MindTown'dagi `MATH_UPSTREAM` ham o'zgartiriladi.
- `deploy/.env`: `NEXT_PUBLIC_APP_URL=https://onlinemath.uz`.

### Qidiruv tizimlari

`/robots.txt` (`apps/web/src/app/robots.ts`) va `/sitemap.xml` (`apps/web/src/app/sitemap.ts`). Ochiq sahifalar:
bosh sahifa, `/catalog` (dasturlar), `/samples` va `/samples/<imtihon>` (yechimli namunaviy masalalar, savollar bankidan avtomatik), `/ustozlar/attestatsiya` va `/ustozlar/sat` (o'qituvchilar uchun), `/pricing`, `/faq`, `/privacy`, `/terms` — har biri uz/ru/en, canonical va
hreflang bilan. Yangi **ochiq** sahifa qo'shilsa — `sitemap.ts` dagi `PAGES` ga; kirish talab qiladigan yangi
bo'lim qo'shilsa — `robots.ts` dagi `PRIVATE` ga qo'shing. Google Search Console'da `onlinemath.uz` domen-resurs
sifatida tasdiqlangan, sitemap yuborilgan.

### Kichik server (build serverni band qilmasin)

Image'lar GitHub Actions'da yig'iladi (`.github/workflows/images.yml`). Serverda bir marta
`docker login ghcr.io` (GitHub token, `read:packages`), `deploy/.env` da `MATHUZ_REGISTRY=ghcr.io/<owner>/`, keyin:

```bash
docker compose -f deploy/docker-compose.yml --env-file deploy/.env pull && docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d
```

## 4. Yangilash

Bitta buyruq (SSH uzilsa ham to'xtamaydi):

```bash
cd ~/mathuz && nohup bash deploy/update.sh > ~/update.log 2>&1 &
```

Jarayonni kuzatish (`Ctrl+C` faqat kuzatishni to'xtatadi): `tail -f ~/update.log` — oxirida `UPDATE OK`.

`update.sh` xavfsiz ishlaydi — biror qadam o'xshamasa, sayt eski versiyada qoladi:

1. hozir ishlayotgan versiya eslab qolinadi (`deploy/.last-good`, image'lari `:rollback` tegi bilan saqlanadi);
2. yangi image'lar GitHub'dan yuklanadi (faqat CI testlaridan o'tgan commit'lar uchun yig'iladi);
3. baza zaxiralanadi (`/var/backups/mathuz/pre-update-*.sql.gz`, oxirgi 5 tasi saqlanadi) — zaxira
   olinmasa (masalan, disk to'la), yangilash to'xtaydi;
4. yangi versiya ishga tushadi; 3 daqiqada `/api/health` javob bermasa, avtomatik **eski versiyaga qaytariladi**.

Eslatma: skript yangilanganidan keyingi birinchi ishga tushirish hali eski tartibda ishlaydi (eski fayl o'qiladi);
yangi himoya keyingi yangilashdan boshlab ishlaydi.

### Eski versiyaga qaytish (rollback)

Yangi versiyada xato chiqsa (sayt ishlayapti, lekin nimadir buzilgan):

```bash
cd ~/mathuz && bash deploy/rollback.sh
```

Bu oxirgi yangilashdan oldingi image'larni qaytaradi (baza o'zgarmaydi). Keyingi `update.sh` yana eng yangi
versiyani yuklaydi. Ma'lum bir commit'ni o'rnatish: `deploy/.env` ga `MATHUZ_VERSION=<commit sha>` (to'liq SHA,
GitHub'dagi commit sahifasidan) yozib `update.sh` ni ishga tushiring; odatiy holatga qaytish uchun qatorni o'chiring.

Qo'lda:

```bash
cd /opt/mathuz && git pull && docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile caddy up -d --build
```

`migrate` servisi yangi migratsiyalarni avtomatik qo'llaydi; seed admin tahrirlarini (narxlar, tushunchalar) ustidan
yozmaydi.

## 5. Ko'proq yuklama

Fon vazifalari ko'p bo'lsa (yangi dasturni AI bilan to'ldirish, ko'p kitob):

```bash
docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d --scale worker=3
```

Worker'lar bir-biriga xalaqit bermaydi (`FOR UPDATE SKIP LOCKED`).

## 6. Zaxira nusxa

```bash
crontab -e
```

va qo'shing (`~/mathuz` — loyiha papkasi; boshqa joyda bo'lsa yo'lni o'zgartiring):

```
15 3 * * * cd $HOME/mathuz && sh deploy/backup.sh >> $HOME/mathuz-backup.log 2>&1
```

Har kecha baza (`db-*.sql.gz`) va yuklangan fayllar (`files-*.tgz`: kitoblar, kalit; ovoz keshi kirmaydi — u qayta
yaratiladi) `/var/backups/mathuz` ga yoziladi va 14 kun saqlanadi. `deploy/.env` dagi ixtiyoriy sozlamalar:

| O'zgaruvchi            | Ma'nosi                                                                   |
|------------------------|---------------------------------------------------------------------------|
| `BACKUP_DIR`           | zaxira papkasi (standart `/var/backups/mathuz`)                           |
| `KEEP_DAYS`            | necha kun saqlansin (standart 14)                                         |
| `BACKUP_RCLONE_REMOTE` | boshqa joyga nusxa (Google Drive, S3 …) rclone bilan, masalan `gdrive:mathuz` |
| `BACKUP_SCP_TARGET`    | boshqa serverga nusxa SSH orqali, masalan `backup@1.2.3.4:/srv/mathuz`     |
| `BACKUP_SSH_KEY`       | `BACKUP_SCP_TARGET` uchun SSH kalit fayli (ixtiyoriy)                     |

Zaxira shu diskda turadi — disk buzilsa, zaxira ham yo'qoladi, shuning uchun boshqa joyga nusxa tavsiya etiladi:

- **rclone**: `sudo apt install rclone`, keyin `rclone config` (masalan, `gdrive` nomli Google Drive ulanishi),
  `deploy/.env` ga `BACKUP_RCLONE_REMOTE=gdrive:mathuz`.
- **boshqa server**: `ssh-keygen -t ed25519 -f ~/.ssh/mathuz_backup -N ""`,
  `ssh-copy-id -i ~/.ssh/mathuz_backup.pub backup@1.2.3.4`, `deploy/.env` ga
  `BACKUP_SCP_TARGET=backup@1.2.3.4:/srv/mathuz` va `BACKUP_SSH_KEY=/home/<user>/.ssh/mathuz_backup`.

Tekshirish: `sh deploy/backup.sh` qo'lda ishga tushiring — oxirida `backup ok` va `off-site copy ok`.

### Zaxiradan tiklash

Bazani zaxiradan (`db-*.sql.gz` yoki `pre-update-*.sql.gz`) tiklash — hozirgi ma'lumotlar o'chadi:

```bash
cd ~/mathuz
docker compose -f deploy/docker-compose.yml --env-file deploy/.env stop web worker
docker compose -f deploy/docker-compose.yml --env-file deploy/.env exec -T db psql -U mathuz -d mathuz -c 'DROP SCHEMA public CASCADE; CREATE SCHEMA public;'
gunzip -c /var/backups/mathuz/FAYL.sql.gz | docker compose -f deploy/docker-compose.yml --env-file deploy/.env exec -T db psql -q -U mathuz -d mathuz
docker compose -f deploy/docker-compose.yml --env-file deploy/.env start web worker
```

Fayllarni tiklash: `docker run --rm --pull never --entrypoint tar -v mathuz_appdata:/data -v /var/backups/mathuz:/backup postgres:16 xzf /backup/files-SANA.tgz -C /data`.

## 7. Tekshirish va kuzatish

```bash
curl -fsS https://DOMENINGIZ/api/health
```

Javob: `{"ok":true,"db":{"ok":true},"verifier":{"ok":true,...},"worker":{"ok":true,...}}`. Baza ishlasa javob kodi
200; verifier yoki worker to'xtagan bo'lsa ham 200, lekin `"ok":false` va qaysi qism ishlamayotgani ko'rsatiladi.

**Avtomatik kuzatish (Telegram ogohlantirish).** `crontab -e` ga qo'shing:

```
*/5 * * * * cd $HOME/mathuz && sh deploy/healthcheck.sh >> $HOME/mathuz-health.log 2>&1
```

Har 5 daqiqada sayt, baza, verifier, worker va disk (90% dan to'la bo'lsa) tekshiriladi. Telegram'ga xabar olish
uchun: Telegram'da [@BotFather](https://t.me/BotFather) da bot yarating (token beradi), botga biror xabar yozing,
`https://api.telegram.org/bot<TOKEN>/getUpdates` sahifasidan `"chat":{"id":...}` raqamini oling va `deploy/.env` ga
qo'shing:

```
TELEGRAM_BOT_TOKEN=123456:ABC...
TELEGRAM_CHAT_ID=123456789
```

Muammo boshlanganda va tuzalganda xabar keladi (muammo davom etsa — soatiga bir marta). Sinab ko'rish:
`sh deploy/notify.sh "sinov"`. Telegram sozlanmasa, xabarlar faqat `~/mathuz-health.log` ga yoziladi.
Yangilash yoki zaxira muvaffaqiyatsiz bo'lsa ham shu yo'l bilan xabar keladi.

Loglar (har bir servis logi 10 MB × 5 fayl bilan cheklangan, disk to'lmaydi):

```bash
docker compose -f deploy/docker-compose.yml --env-file deploy/.env logs -f --tail 100 web worker
```

Fon vazifalari holati — admin panelda **Vazifalar** (`/admin/jobs`). Worker to'xtab qolgan vazifani 10 daqiqadan
keyin qayta navbatga qo'yadi (3 urinishdan keyin «failed»); 30 kundan eski bajarilgan vazifalar avtomatik o'chiriladi.

### O'quvchi va ota-onalar uchun Telegram bot

1. Telegram'da @BotFather → `/newbot` → nom (masalan, «OnlineMath») va username (masalan, `onlinemath_uz_bot`).
2. `deploy/.env` ga yozing: `TELEGRAM_APP_BOT_TOKEN=<token>` va `TELEGRAM_APP_BOT_USERNAME=onlinemath_uz_bot`.
3. `docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d --no-build web worker`.

Shundan keyin Profil sahifasida «Telegram'ni ulash» tugmasi chiqadi. O'quvchilarga har kuni 17:00 da (agar o'sha
kuni shug'ullanmagan bo'lsa) eslatma, yangi guruh uy vazifasi haqida xabar; ota-onalarga yakshanba 18:00 da
haftalik natija keladi. Bot worker ichida ishlaydi (webhook va domen shart emas). Bu bot ogohlantirishlar
botidan (`TELEGRAM_BOT_TOKEN`) alohida bo'lsin.

### Ustoz guruhlariga qo'shilish

Ustozlar — platforma xodimlari, shuning uchun o'quvchi ustoz guruhiga (taklif havolasi yoki kod) faqat ustoz bilan
darslar kiradigan faol obunasi bo'lsa qo'shiladi (guruh, kichik guruh yoki individual). Obunasi tugagan o'quvchilar
guruh sahifasida «obuna yo'q» belgisi bilan, admin sahifasida esa «Obunasiz» ustunida ko'rinadi. Bepul sinov davri
uchun `deploy/.env` da `GROUP_REQUIRES_PLAN=false` qiling.

### Promokodlar va do'stni taklif qilish

- **Admin → Promokodlar:** kod, chegirma foizi, necha marta ishlatilishi, muddati va qaysi tariflarga — reklama, hamkor
  maktab va o'quv markazlari uchun. O'quvchi kodni tarif kartochkasida yozadi; tasdiqlanishi kutilayotgan to'lovda
  admin to'lanadigan summani (chegirma bilan) ko'radi. Kod tasdiqlangan to'lovda bir marta hisoblanadi.
- **Taklif havolasi:** har bir o'quvchining profilida `…/r/KOD` havolasi bor. U orqali ro'yxatdan o'tgan do'st
  birinchi pullik obunasiga 10% chegirma oladi (promokod yozsa — promokod chegirmasi); do'stning to'lovi tasdiqlangach
  taklif qilganga 7 kun bepul qo'shiladi (faol pullik obunasiga yoki keyingi obunasiga). Qoidalar
  `apps/web/src/lib/pricing.ts` da (`INVITE_PERCENT`, `REFERRAL_DAYS`).
- Analitikadagi tushum endi haqiqatda to'lanadigan summa bo'yicha hisoblanadi.

### Parolni tiklash

Tizim email yubormaydi, shuning uchun parol uch yo'l bilan tiklanadi:

1. **Telegram:** kirish sahifasida «Parolni unutdingizmi?» → email yoki login → hisob botga ulangan bo'lsa, bir
   martalik havola (30 daqiqa) botga keladi. Botda `/parol` buyrug'i ham shu havolani yuboradi. Shuning uchun
   o'quvchilarga Telegram'ni ulashni tavsiya qiling (Profil → «Telegram'ni ulash»).
2. **Ota-ona:** bola hisobi (login bilan) parolini ota-ona o'z sahifasida, farzandi kartochkasida almashtiradi.
3. **Admin:** Admin → Foydalanuvchilar → «Tiklash havolasi» — 24 soat amal qiladigan bir martalik havola; uni
   foydalanuvchiga yuborasiz.

Yangi parol o'rnatilganda shu hisobning barcha boshqa sessiyalari tugaydi.
