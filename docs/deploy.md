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

GPU ovoz bilan (`TTS_PROVIDER=local` qiling):

```bash
docker compose -f deploy/docker-compose.yml --env-file deploy/.env --profile caddy --profile gpu up -d --build
```

Birinchi administrator: `SEED_DEMO_USERS=true` bilan bir marta ishga tushirib `admin@onlinemath.uz` / `demo12345`
bilan kiring, **Profil → Parolni o'zgartirish** orqali parolni darhol o'zgartiring (yoki o'z hisobingizni yaratib,
bazada `profiles.role = 'admin'` qiling), keyin `SEED_DEMO_USERS=false` (demo hisoblar faqat `true` da yaratiladi
va login sahifasida faqat shunda ko'rsatiladi).

To'lov: Payme/Click ulanguncha tarif so'rovlari «to'lov kutilmoqda» bo'lib turadi; to'lovni olgach
**Admin → Foydalanuvchilar** sahifasida «Tasdiqlash» bosiladi (tarif 30 kunga yoqiladi).

### Domensiz yoki serverda boshqa proksi (80/443 band) bo'lsa

`deploy/.env` da `WEB_BIND=0.0.0.0`, `WEB_PORT=8080`, `NEXT_PUBLIC_APP_URL=http://SERVER_IP:8080` qiling va
`--profile caddy` siz ishga tushiring — ilova `http://SERVER_IP:8080` da ochiladi (mikrofon va jonli video brauzerda
faqat HTTPS bilan ishlaydi). Domen paydo bo'lgach, mavjud proksiga `reverse_proxy 127.0.0.1:3000` blokini qo'shing.

### Kichik server (build serverni band qilmasin)

Image'lar GitHub Actions'da yig'iladi (`.github/workflows/images.yml`). Serverda bir marta
`docker login ghcr.io` (GitHub token, `read:packages`), `deploy/.env` da `MATHUZ_REGISTRY=ghcr.io/<owner>/`, keyin:

```bash
docker compose -f deploy/docker-compose.yml --env-file deploy/.env pull && docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d
```

## 4. Yangilash

Bitta buyruq (SSH uzilsa ham to'xtamaydi):

```bash
cd ~/mathuz && nohup deploy/update.sh > ~/update.log 2>&1 &
```

Jarayonni kuzatish (`Ctrl+C` faqat kuzatishni to'xtatadi): `tail -f ~/onlinemath-update.log` — oxirida `UPDATE OK`.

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
sudo crontab -e
```

va qo'shing: `15 3 * * * /opt/mathuz/deploy/backup.sh` — har kecha baza va yuklangan fayllar
`/var/backups/mathuz` ga, 14 kun saqlanadi. Tiklash buyrug'i `deploy/backup.sh` boshida yozilgan.

## 7. Tekshirish

```bash
curl -fsS https://DOMENINGIZ/api/health
```

Javob: `{"ok":true}`. Loglar:

```bash
docker compose -f deploy/docker-compose.yml logs -f web worker
```

Fon vazifalari holati — admin panelda **Vazifalar** (`/admin/jobs`).
