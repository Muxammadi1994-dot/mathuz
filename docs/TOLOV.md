# Payme va Click'ni ulash

Kod tayyor. Kalitlar kiritilmaguncha sayt avvalgidek ishlaydi: to'lov kartaga o'tkaziladi, admin qo'lda tasdiqlaydi.

## Qanday ishlaydi

1. O'quvchi yoki ota-ona «Obuna» sahifasida tarif tanlaydi — buyurtma (№) yaratiladi.
2. «Payme orqali to'lash» yoki «Click orqali to'lash» tugmasi to'lov sahifasini ochadi.
3. Payme/Click bizning serverga murojaat qiladi: buyurtma bormi, summa to'g'rimi. Pul o'tgach obuna o'zi yoqiladi.
4. Admin **To'lovlar** sahifasida ko'radi; Telegramni ulagan bo'lsa, botdan ham xabar keladi.

Bitta buyurtma bir marta to'lanadi: ikki tizim bir vaqtda to'lasa ham, ikkinchisi rad etiladi va pul qaytadi.
Obuna avtomatik uzaytirilmaydi — kartadan o'z-o'zidan pul yechilmaydi.

## 1. Shartnoma (buni siz qilasiz)

YaTT yoki yuridik shaxs kerak. Payme Business va Click Merchant kabinetlarida ro'yxatdan o'tib, onlayn to'lov
uchun shartnoma tuzing. Ular saytda oferta, qaytarish qoidasi va rekvizitlarni so'rashi mumkin.

|                  | Payme                              | Click                                                               |
| ---------------- | ---------------------------------- | ------------------------------------------------------------------- |
| Ulanish turi     | Merchant API                       | SHOP API                                                            |
| Hisob maydoni    | `order_id` (buyurtma raqami)       | `merchant_trans_id` (o'zi yuboriladi)                               |
| Manzil           | `https://DOMEN/api/payments/payme` | Prepare va Complete uchun bitta: `https://DOMEN/api/payments/click` |
| Kerakli kalitlar | kassa ID, kalit, test kalit        | service_id, merchant_id, secret key                                 |

Tayyor manzillar **Admin → To'lovlar** sahifasida, nusxalash tugmasi bilan.

## 2. Avval Payme sinovi

Serverda (kalit ekranda ko'rinmaydi, uni chatga yozmang):

```bash
ssh -t vm-user@77.83.192.50 "cd ~/mathuz && bash deploy/enable-payments.sh payme-test"
```

Oxirida `PAYMENTS OK` chiqadi. Keyin Payme sinov muhitida (test.paycom.uz) hamma ssenariylarni o'tkazing.
Hisob maydoniga saytda yaratilgan, hali to'lanmagan buyurtma raqamini yozing; summa tiyinda (49 000 so'm = 4900000).

Diqqat: sinov rejimida sinov to'lovi haqiqiy obunani yoqadi. Sinovni o'zingizning hisobingizda o'tkazing.

## 3. Haqiqiy to'lov

```bash
ssh -t vm-user@77.83.192.50 "cd ~/mathuz && bash deploy/enable-payments.sh payme"
```

```bash
ssh -t vm-user@77.83.192.50 "cd ~/mathuz && bash deploy/enable-payments.sh click"
```

So'ng har birida eng arzon tarifni o'zingiz bir marta to'lab ko'ring va pulni qaytarib ko'ring.

O'chirish: `bash deploy/enable-payments.sh off`.

## Pul qaytarish

- **Payme:** Payme kabinetida qaytarasiz — obuna o'zi qisqaradi yoki o'chadi.
- **Click:** avval Click kabinetida qaytaring, keyin **Admin → To'lovlar** da «Pul qaytarildi»ni bosing.

## Fiskal chek (soliq)

Payme'ga xizmatning IKPU (MXIK) kodi va qadoq kodi kerak bo'ladi: tasnif.soliq.uz dan toping yoki buxgalterdan
so'rang va `deploy/.env` ga `PAYME_IKPU`, `PAYME_PACKAGE_CODE`, `PAYME_VAT_PERCENT` qatorlariga yozing. Click cheki
hozircha koddan yuborilmaydi — shartnoma paytida Click'dan so'rang. Yozgach saytni qayta ishga tushiring:

```bash
ssh vm-user@77.83.192.50 "cd ~/mathuz && docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d --no-build --no-deps web worker"
```

## Dasturchi uchun

Kod `apps/web/src/lib/payments/` da: Payme'ning rasmiy PHP namunasi va Click'ning rasmiy PHP kutubxonasi asosida.
Testlar `e2e/payments.spec.ts` da ikkala tizim rolini o'ynaydi. Click'da takroriy Complete'ga rasmiy kutubxonadagidek
`-4 Already paid` qaytadi; ulanish sinovida Click boshqa javob kutsa, `click.ts` dagi `complete` o'zgartiriladi.

## Oferta va pul qaytarish qoidalari

Payme va Click shartnoma paytida saytda ommaviy oferta va rekvizitlar bo'lishini so'rashi mumkin. Matnlarning
qoralamasi tayyor (uch tilda, `/offer` va `/refund`).

1. Admin → **Oferta va rekvizitlar** sahifasida tashkilot nomi, STIR, manzil, telefon (va hisob raqami, bank, MFO)
   ni to'ldiring.
2. Matnlarni yuristga ko'rsating. Ayniqsa qarang: 3 kunlik to'liq qaytarish, qisman qaytarish hisobi, 10 ish kuni.
3. «E'lon qilinsin» ni belgilab saqlang. Shundan keyin havolalar saytning pastida, profilda va to'lov tugmalari
   yonida chiqadi. Belgini olib tashlasangiz, sahifalar yana yopiladi.
