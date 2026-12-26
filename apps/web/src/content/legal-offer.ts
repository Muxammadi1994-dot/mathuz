/**
 * Public offer and refund rules — DRAFTS for the owner and a lawyer. They are shown to visitors only after the
 * admin fills in the operator's details and publishes them on /admin/legal (lib/legal.ts); until then only an
 * admin sees them. The facts follow the code: PERIOD_DAYS (lib/booking.ts), no automatic renewal, lessons
 * cancelled 12 hours ahead come back, Payme and Click payments (lib/payments).
 */
import type { LegalSection } from './legal';

export const OFFER: LegalSection[] = [
  {
    title: { uz: '1. Umumiy qoidalar', ru: '1. Общие положения', en: '1. General' },
    body: [
      {
        uz: 'Ushbu hujjat xizmat egasining (quyida rekvizitlari ko‘rsatilgan, bundan keyin — Ijrochi) OnlineMath platformasining pullik imkoniyatlaridan foydalanish bo‘yicha ommaviy ofertasi, ya’ni istalgan shaxsga shartnoma tuzish taklifidir.',
        ru: 'Настоящий документ является публичной офертой владельца сервиса (реквизиты указаны ниже, далее — Исполнитель), то есть предложением любому лицу заключить договор об использовании платных возможностей платформы OnlineMath.',
        en: 'This document is a public offer by the owner of the service (details below, the Provider): a proposal to any person to conclude a contract for the paid features of the OnlineMath platform.',
      },
      {
        uz: 'Buyurtmachi — pullik tarifni o‘zi yoki farzandi uchun tanlab, to‘lovni amalga oshirgan shaxs. To‘lovning amalga oshirilishi oferta shartlarini to‘liq qabul qilish (aksept) hisoblanadi, shu paytdan shartnoma tuzilgan bo‘ladi.',
        ru: 'Заказчик — лицо, выбравшее платный тариф для себя или своего ребёнка и оплатившее его. Оплата означает полное принятие условий оферты (акцепт); с этого момента договор считается заключённым.',
        en: 'The Customer is the person who chose a paid plan for themselves or their child and paid for it. Payment means full acceptance of this offer; the contract is concluded at that moment.',
      },
      {
        uz: '18 yoshga to‘lmagan o‘quvchi uchun to‘lovni ota-onasi yoki boshqa qonuniy vakili amalga oshiradi yoki to‘lovga rozilik beradi.',
        ru: 'За ученика младше 18 лет платит родитель или другой законный представитель, либо он даёт согласие на оплату.',
        en: 'For a student under 18 a parent or another legal representative pays or agrees to the payment.',
      },
    ],
  },
  {
    title: {
      uz: '2. Shartnoma predmeti',
      ru: '2. Предмет договора',
      en: '2. Subject of the contract',
    },
    body: [
      {
        uz: 'Ijrochi tanlangan tarifga kiruvchi imkoniyatlarga (darslar, mashqlar, sinov imtihonlari, AI o‘qituvchi, tarifda ko‘rsatilgan bo‘lsa — ustoz bilan jonli darslar) internet orqali kirish beradi, Buyurtmachi esa ularning haqini to‘laydi.',
        ru: 'Исполнитель предоставляет через интернет доступ к возможностям выбранного тарифа (уроки, упражнения, пробные экзамены, AI-учитель, а если это указано в тарифе — живые занятия с преподавателем), а Заказчик их оплачивает.',
        en: 'The Provider gives online access to the features of the chosen plan (lessons, practice, mock exams, the AI teacher and, where the plan says so, live lessons with a teacher), and the Customer pays for them.',
      },
      {
        uz: 'Har bir tarif tarkibi, narxi va jonli darslar soni saytning «Narxlar» va «Obuna turlari» sahifalarida ko‘rsatiladi.',
        ru: 'Состав, цена и число живых занятий каждого тарифа указаны на страницах «Цены» и «Тарифы» сайта.',
        en: 'What each plan contains, its price and the number of live lessons are shown on the Pricing and Plans pages.',
      },
    ],
  },
  {
    title: { uz: '3. Narx va to‘lov', ru: '3. Цена и оплата', en: '3. Price and payment' },
    body: [
      {
        uz: 'Narxlar so‘mda ko‘rsatiladi. To‘lov saytda ko‘rsatilgan usullar bilan amalga oshiriladi: Payme yoki Click orqali yoxud ko‘rsatilgan kartaga o‘tkazma bilan.',
        ru: 'Цены указаны в сумах. Оплата производится способами, указанными на сайте: через Payme или Click либо переводом на указанную карту.',
        en: 'Prices are in Uzbek soums. Payment is made in the ways shown on the site: through Payme or Click, or by transfer to the card shown.',
      },
      {
        uz: 'Tarif to‘lov tasdiqlanganda yoqiladi va 30 kun amal qiladi. Muddat avtomatik uzaytirilmaydi va kartadan pul o‘zi yechilmaydi: keyingi davr uchun Buyurtmachi alohida to‘laydi. Muddat tugamasdan uzaytirilsa, yangi 30 kun qolgan kunlarga qo‘shiladi.',
        ru: 'Тариф включается после подтверждения оплаты и действует 30 дней. Автоматического продления и списаний с карты нет: следующий период Заказчик оплачивает отдельно. При продлении до окончания срока новые 30 дней прибавляются к оставшимся.',
        en: 'A plan starts when the payment is confirmed and lasts 30 days. There is no automatic renewal and no automatic charge: the Customer pays for the next period separately. When a plan is extended early, the new 30 days are added to the days left.',
      },
      {
        uz: 'Ijrochi narxlarni o‘zgartirishi mumkin. O‘zgarish allaqachon to‘langan davrga ta’sir qilmaydi.',
        ru: 'Исполнитель может менять цены. Изменение не затрагивает уже оплаченный период.',
        en: 'The Provider may change prices. A change does not affect a period already paid for.',
      },
    ],
  },
  {
    title: {
      uz: '4. Ustoz bilan darslar',
      ru: '4. Занятия с преподавателем',
      en: '4. Lessons with a teacher',
    },
    body: [
      {
        uz: 'Jonli darslar jadval bo‘yicha onlayn o‘tkaziladi. O‘quvchi darsni boshlanishidan kamida 12 soat oldin bekor qilsa, dars hisobiga qaytariladi; kechroq bekor qilingan yoki qatnashilmagan dars o‘tilgan hisoblanadi. Ustoz bekor qilgan dars har doim qaytariladi.',
        ru: 'Живые занятия проходят онлайн по расписанию. Если ученик отменил занятие не позднее чем за 12 часов до начала, оно возвращается на счёт; отменённое позже или пропущенное занятие считается проведённым. Занятие, отменённое преподавателем, возвращается всегда.',
        en: 'Live lessons take place online on schedule. A lesson the student cancels at least 12 hours before the start returns to the balance; one cancelled later or missed counts as held. A lesson cancelled by the teacher is always returned.',
      },
      {
        uz: 'Foydalanilmagan darslar tarif muddati ichida amal qiladi.',
        ru: 'Неиспользованные занятия действуют в пределах срока тарифа.',
        en: 'Unused lessons are valid while the plan lasts.',
      },
    ],
  },
  {
    title: {
      uz: '5. Tomonlarning majburiyatlari',
      ru: '5. Обязанности сторон',
      en: '5. Duties of the parties',
    },
    body: [
      {
        uz: 'Ijrochi platformaning ishlashini ta’minlaydi, nosozliklarni imkon qadar tez bartaraf etadi, shaxsiy ma’lumotlarni «Maxfiylik siyosati»ga muvofiq himoya qiladi va murojaatlarga javob beradi.',
        ru: 'Исполнитель обеспечивает работу платформы, по возможности быстро устраняет сбои, защищает персональные данные согласно «Политике конфиденциальности» и отвечает на обращения.',
        en: 'The Provider keeps the platform running, fixes faults as quickly as possible, protects personal data as described in the Privacy policy and answers requests.',
      },
      {
        uz: 'Buyurtmachi to‘g‘ri ma’lumot beradi, hisobini boshqalarga bermaydi va «Foydalanish shartlari»ga rioya qiladi. Internet va qurilma Buyurtmachi zimmasida.',
        ru: 'Заказчик указывает верные данные, не передаёт аккаунт другим лицам и соблюдает «Условия использования». Интернет и устройство обеспечивает Заказчик.',
        en: 'The Customer gives correct information, does not pass the account to others and follows the Terms of use. The Customer provides the device and the internet connection.',
      },
    ],
  },
  {
    title: { uz: '6. Javobgarlik', ru: '6. Ответственность', en: '6. Liability' },
    body: [
      {
        uz: 'Platforma o‘qishga yordam beradi, lekin imtihonda muayyan ball yoki o‘qishga qabul qilinishni kafolatlamaydi. Sinov imtihoni natijalari taxminiy. AI javoblarida xato bo‘lishi mumkin.',
        ru: 'Платформа помогает учиться, но не гарантирует определённый балл на экзамене или поступление. Результаты пробных экзаменов ориентировочные. Ответы AI могут содержать ошибки.',
        en: 'The platform helps with learning but does not guarantee a particular exam score or admission. Mock exam results are estimates. AI answers can contain mistakes.',
      },
      {
        uz: 'Ijrochi sababli xizmat ketma-ket 24 soatdan ko‘p ishlamasa, tarif muddati shu vaqtga uzaytiriladi yoki Buyurtmachi tanloviga ko‘ra pul «Pul qaytarish qoidalari» bo‘yicha qaytariladi.',
        ru: 'Если сервис не работает более 24 часов подряд по вине Исполнителя, срок тарифа продлевается на это время либо, по выбору Заказчика, деньги возвращаются по «Правилам возврата».',
        en: 'If the service is down for more than 24 hours in a row because of the Provider, the plan is extended by that time or, if the Customer prefers, money is returned under the Refund rules.',
      },
      {
        uz: 'Tomonlar yengib bo‘lmas kuch holatlari (tabiiy ofat, aloqa yoki elektr ta’minotining ommaviy uzilishi, davlat organlarining qarorlari) uchun javob bermaydi.',
        ru: 'Стороны не отвечают за обстоятельства непреодолимой силы (стихийные бедствия, массовые отключения связи или электричества, решения государственных органов).',
        en: 'Neither party is liable for force majeure (natural disasters, large-scale loss of communications or power, decisions of public authorities).',
      },
    ],
  },
  {
    title: {
      uz: '7. Bekor qilish va pul qaytarish',
      ru: '7. Отказ и возврат денег',
      en: '7. Cancellation and refunds',
    },
    body: [
      {
        uz: 'Buyurtmachi istalgan vaqtda xizmatdan voz kechishi mumkin. Pul qaytarish tartibi «Pul qaytarish qoidalari» sahifasida ko‘rsatilgan, u ushbu ofertaning ajralmas qismi hisoblanadi.',
        ru: 'Заказчик может отказаться от услуги в любое время. Порядок возврата указан на странице «Правила возврата», которая является неотъемлемой частью оферты.',
        en: 'The Customer may give up the service at any time. How money is returned is described on the Refund rules page, which is an integral part of this offer.',
      },
    ],
  },
  {
    title: {
      uz: '8. Nizolar va o‘zgartirishlar',
      ru: '8. Споры и изменения',
      en: '8. Disputes and changes',
    },
    body: [
      {
        uz: 'Nizolar avval yozma murojaat orqali hal qilinadi: Ijrochi 10 ish kuni ichida javob beradi. Kelishuvga erishilmasa, nizo O‘zbekiston Respublikasi qonunchiligiga muvofiq sudda ko‘riladi.',
        ru: 'Споры сначала решаются письменным обращением: Исполнитель отвечает в течение 10 рабочих дней. Если договориться не удалось, спор рассматривает суд по законодательству Республики Узбекистан.',
        en: 'Disputes are first settled by a written request: the Provider answers within 10 working days. If no agreement is reached, a court decides under the law of the Republic of Uzbekistan.',
      },
      {
        uz: 'Ijrochi ofertani o‘zgartirishi mumkin; yangi matn saytda e’lon qilingan paytdan keyingi to‘lovlarga qo‘llanadi. Matnlar farq qilsa, o‘zbekcha matn ustun.',
        ru: 'Исполнитель может изменять оферту; новый текст применяется к оплатам, сделанным после его публикации на сайте. При расхождениях преимущество имеет узбекский текст.',
        en: 'The Provider may change this offer; a new text applies to payments made after it is published on the site. If the versions differ, the Uzbek text prevails.',
      },
    ],
  },
];

export const REFUND: LegalSection[] = [
  {
    title: { uz: 'To‘liq qaytariladi', ru: 'Возвращается полностью', en: 'Full refund' },
    body: [
      {
        uz: 'To‘lovdan keyin 3 kun ichida so‘ralsa va shu davrda ustoz bilan jonli dars o‘tilmagan bo‘lsa.',
        ru: 'Если запрос сделан в течение 3 дней после оплаты и за это время не проводились живые занятия с преподавателем.',
        en: 'When you ask within 3 days of paying and no live lesson with a teacher has been held in that time.',
      },
      {
        uz: 'Xato bilan ikki marta to‘langan yoki noto‘g‘ri tarif uchun to‘langan va undan foydalanilmagan bo‘lsa.',
        ru: 'Если вы по ошибке заплатили дважды или за не тот тариф и не пользовались им.',
        en: 'When you paid twice by mistake, or paid for the wrong plan and did not use it.',
      },
      {
        uz: 'To‘lov o‘tgan, lekin tarif bizning aybimiz bilan yoqilmagan bo‘lsa.',
        ru: 'Если оплата прошла, но тариф не включился по нашей вине.',
        en: 'When the payment went through but the plan did not start because of us.',
      },
    ],
  },
  {
    title: { uz: 'Qisman qaytariladi', ru: 'Возвращается частично', en: 'Partial refund' },
    body: [
      {
        uz: '3 kundan keyin voz kechilsa, foydalanilmagan qism qaytariladi. Jonli darssiz tarifda: to‘langan summa ÷ 30 × qolgan to‘liq kunlar. Jonli darsli tarifda: to‘langan summa ÷ davrdagi darslar soni × o‘tilmagan darslar.',
        ru: 'При отказе позже 3 дней возвращается неиспользованная часть. Тариф без живых занятий: уплаченная сумма ÷ 30 × оставшиеся полные дни. Тариф с живыми занятиями: уплаченная сумма ÷ число занятий в периоде × непроведённые занятия.',
        en: 'If you give up the plan after 3 days, the unused part is returned. Plans without live lessons: amount paid ÷ 30 × full days left. Plans with live lessons: amount paid ÷ lessons in the period × lessons not held.',
      },
      {
        uz: 'Chegirma bilan to‘langan bo‘lsa, hisob haqiqatda to‘langan summadan olinadi. Sovg‘a qilingan bepul kunlar pulga almashtirilmaydi.',
        ru: 'Если оплата была со скидкой, расчёт ведётся от фактически уплаченной суммы. Подарочные дни деньгами не возмещаются.',
        en: 'If you paid with a discount, the amount actually paid is used. Free bonus days are not exchanged for money.',
      },
    ],
  },
  {
    title: { uz: 'Qaytarilmaydi', ru: 'Не возвращается', en: 'No refund' },
    body: [
      {
        uz: 'Muddati tugagan davr, o‘tilgan jonli darslar va dars boshlanishiga 12 soatdan kam qolganda bekor qilingan darslar uchun.',
        ru: 'За истёкший период, проведённые занятия и занятия, отменённые менее чем за 12 часов до начала.',
        en: 'For a period that has ended, lessons already held and lessons cancelled less than 12 hours before the start.',
      },
    ],
  },
  {
    title: { uz: 'Qanday so‘raladi', ru: 'Как запросить', en: 'How to ask' },
    body: [
      {
        uz: 'Quyidagi manzilga yozing: hisob logini, buyurtma raqami («Obuna turlari» sahifasida yoki to‘lov chekida), sababi. Pulni to‘lagan shaxs yoki o‘quvchining ota-onasi murojaat qiladi.',
        ru: 'Напишите по адресу ниже: логин аккаунта, номер заказа (на странице «Тарифы» или в чеке) и причину. Обращается тот, кто платил, или родитель ученика.',
        en: 'Write to the address below with the account login, the order number (on the Plans page or the receipt) and the reason. The person who paid or the student’s parent should write.',
      },
      {
        uz: 'So‘rov 3 ish kuni ichida ko‘rib chiqiladi. Pul to‘langan usul bilan (Payme, Click) yoki to‘lovchining kartasiga 10 ish kuni ichida qaytariladi; bank hisobga tushirish vaqti bunga kirmaydi. Pul qaytarilgach, tarif o‘chiriladi yoki shu davrga qisqaradi.',
        ru: 'Запрос рассматривается в течение 3 рабочих дней. Деньги возвращаются тем же способом (Payme, Click) или на карту плательщика в течение 10 рабочих дней без учёта времени банка. После возврата тариф отключается или сокращается на этот период.',
        en: 'Requests are reviewed within 3 working days. Money goes back the way it was paid (Payme, Click) or to the payer’s card within 10 working days, not counting the bank’s own time. After a refund the plan is switched off or shortened by that period.',
      },
      {
        uz: 'Ushbu qoidalar qonunchilikda iste’molchiga berilgan huquqlarni cheklamaydi.',
        ru: 'Эти правила не ограничивают права, предоставленные потребителю законодательством.',
        en: 'These rules do not limit the rights the law gives to consumers.',
      },
    ],
  },
];
