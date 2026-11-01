# OnlineMath lokal ovoz servisi (TTS)

O'z kompyuteringiz (GPU yoki CPU) da ishlaydigan arzon va sifatli ovoz: bulutga to'lov yo'q, bir marta yaratilgan
audio keshlanadi. Veb ilova uni `TTS_PROVIDER=local` orqali ishlatadi.

## Qaysi model nimaga

| Dvigatel | Tillar | Ovoz klonlash | Qurilma | Litsenziya |
|---|---|---|---|---|
| **MMS-TTS** (Meta) | **o'zbek (lotin)**, rus, ingliz | yo'q | CPU yoki GPU | CC-BY-NC 4.0 — **notijorat** |
| **XTTS-v2** (Coqui) | rus, ingliz, turk … (**o'zbek yo'q**) | **ha**, 6–30 s namuna | GPU ≥ 6 GB | Coqui CPML — **notijorat** |
| **Piper** | rus, ingliz (+ o'zingiz o'qitgan o'zbek ovozi) | o'z yozuvlaringizda fine-tune | CPU, real vaqtdan tez | kod MIT, ovozlar — har biri alohida |
| dummy | hammasi | — | — | faqat testlar |

**Muhim:** ochiq modellardan hech biri hozircha **o'zbek tilida tayyor ovoz klonlashni** tijorat litsenziyasi bilan
bermaydi. Shuning uchun tavsiya:

1. **Hozir (bepul, notijorat sinov):** `uz=mms`, `ru=xtts`, `en=xtts` — o'zbekcha MMS ovozi, rus/inglizcha o'qituvchi
   ovozi klonlangan.
2. **Tijorat uchun eng arzon va sifatli yo'l:** o'qituvchi 1–2 soat toza o'zbekcha matn o'qib yozib beradi →
   shu yozuvlarda **Piper** modelini fine-tune qilasiz (bitta RTX 3060/4060 da ~1 kun) → o'qituvchining o'z ovozi,
   CPU'da ham real vaqtdan tez, litsenziya muammosiz (yozuvlar sizniki, Piper kodi MIT, bazaviy checkpoint
   litsenziyasini tekshiring). Rus/ingliz uchun ham xuddi shunday.
3. **Zaxira:** Azure Speech (`uz-UZ-MadinaNeural`, ~$15 / 1M belgi) — kesh tufayli har bir dars matni faqat bir marta to'lanadi.

## Ishga tushirish (NVIDIA GPU)

Kerak: NVIDIA drayver + [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/install-guide.html).

```bash
docker compose --profile tts up -d tts
```

Notijorat litsenziyaga rozi bo'lsangiz XTTS uchun: `XTTS_AGREE_LICENSE=1 docker compose --profile tts up -d tts`.
Birinchi so'rovda modellar yuklab olinadi (~2–3 GB, `hfcache` volume'da saqlanadi).

Tekshirish:

```bash
curl -s localhost:8002/health
```

## O'qituvchi ovozini klonlash (XTTS)

10–30 soniyalik toza, shovqinsiz WAV yozuv (bir kishi, bir xil ohang) yuklang:

```bash
curl -F name=teacher -F file=@teacher.wav localhost:8002/voices
```

So'ng veb ilovaning `apps/web/.env` faylida:

```
TTS_PROVIDER=local
LOCAL_TTS_URL=http://localhost:8002
LOCAL_TTS_VOICE=teacher
```

## Sozlamalar

| O'zgaruvchi | Misol | Izoh |
|---|---|---|
| `TTS_ROUTES` | `uz=mms,ru=xtts\|piper,en=xtts` | til → dvigatellar (birinchi ishlayotgani tanlanadi) |
| `TTS_FALLBACK` | `piper,mms` | hamma tillar uchun zaxira |
| `PIPER_MODEL_UZ` / `_RU` / `_EN` | `/data/piper/uz_teacher.onnx` | Piper modellari |
| `TTS_TOKEN` | tasodifiy satr | berilsa `Authorization: Bearer …` talab qilinadi (veb'da `LOCAL_TTS_TOKEN`) |
| `XTTS_AGREE_LICENSE` | `1` | Coqui CPML (notijorat) shartlariga rozilik |

## Narx taqqoslash (taxminiy)

- Lokal GPU: elektr energiyasi; bitta RTX 4060 XTTS bilan ~2–4× real vaqtdan tez, Piper CPU'da ~10×.
- Kesh: bir dars matni bir marta sintez qilinadi, keyin barcha o'quvchilarga fayl beriladi.
- Brauzer ovozi (Web Speech): bepul, lekin sifati qurilmaga bog'liq va o'zbek ovozi ko'pincha yo'q.

## Testlar

```bash
pip install -r requirements.txt -r requirements-dev.txt && pytest -q
```
