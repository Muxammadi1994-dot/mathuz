/**
 * Privacy policy and terms of use. They describe what the platform really does with data (see the code paths
 * named in comments); the owner should have them reviewed by a lawyer (Law of the Republic of Uzbekistan
 * "On personal data", ZRU-547) and fill in the operator details (SUPPORT_EMAIL / LEGAL_OPERATOR).
 */
type L = { uz: string; ru: string; en: string };
export interface LegalSection {
  title: L;
  body: L[];
}

export const LEGAL_UPDATED = '2026-11-04';

export const PRIVACY: LegalSection[] = [
  {
    title: {
      uz: 'Qanday ma’lumot yig‘iladi',
      ru: 'Какие данные собираются',
      en: 'What we collect',
    },
    body: [
      {
        uz: 'Hisob: ism, e-pochta yoki login, parol (faqat shifrlangan xesh ko‘rinishida), rol, tug‘ilgan yil, sinf, til.',
        ru: 'Аккаунт: имя, e-mail или логин, пароль (только в виде зашифрованного хеша), роль, год рождения, класс, язык.',
        en: 'Account: name, e-mail or login name, password (stored only as a hash), role, birth year, grade, language.',
      },
      {
        uz: 'O‘qish: javoblar, natijalar, darslardagi joy, uy vazifalari, imtihonlar, «tushunmadim» belgilari, doskadagi yozuvlar, AI o‘qituvchiga berilgan savollar va isbotlar.',
        ru: 'Учёба: ответы, результаты, место в уроках, домашние задания, экзамены, отметки «не понял», записи на доске, вопросы AI-учителю и доказательства.',
        en: 'Learning: answers, results, lesson progress, homework, exams, “I don’t get it” marks, board drawings, questions to the AI teacher and proofs.',
      },
      {
        uz: 'To‘lov: tanlangan tarif va to‘lov holati. Onlayn to‘lov Payme yoki Click sahifasida amalga oshiriladi: ularga buyurtma raqami va summa uzatiladi, karta ma’lumotlari bizga kelmaydi va saqlanmaydi.',
        ru: 'Оплата: выбранный тариф и статус оплаты. Онлайн-оплата проходит на странице Payme или Click: им передаются номер заказа и сумма, данные карты к нам не поступают и не хранятся.',
        en: 'Payments: the chosen plan and payment status. Online payment happens on the Payme or Click page: they receive the order number and the amount; card details never reach us and are never stored by us.',
      },
    ],
  },
  {
    title: { uz: 'Nima uchun ishlatiladi', ru: 'Зачем они используются', en: 'Why we use it' },
    body: [
      {
        uz: 'Shaxsiy o‘quv rejasini tuzish, darslarni davom ettirish, xatolarni keyingi darslarda takrorlash, ustoz va ota-onaga hisobot berish. Reklama uchun ishlatilmaydi va sotilmaydi.',
        ru: 'Чтобы составлять личный план, продолжать уроки, повторять ошибки на следующих уроках, давать отчёты учителю и родителям. Данные не используются для рекламы и не продаются.',
        en: 'To build the personal study plan, resume lessons, revisit mistakes in later lessons and report to teachers and parents. Data is never used for advertising or sold.',
      },
    ],
  },
  {
    title: {
      uz: 'AI va ovoz xizmatlari',
      ru: 'AI и голосовые сервисы',
      en: 'AI and voice services',
    },
    body: [
      {
        uz: 'AI o‘qituvchi uchun savollaringiz, daftar rasmlari va isbotlaringiz matni javob olish uchun AI provayderiga (Anthropic, AQSh) yuboriladi. Daftar rasmlari bizda saqlanmaydi. Ism yoki e-pochta yuborilmaydi.',
        ru: 'Для работы AI-учителя ваши вопросы, фото тетради и тексты доказательств отправляются AI-провайдеру (Anthropic, США) для получения ответа. Фото тетради у нас не хранятся. Имя и e-mail не передаются.',
        en: 'For the AI teacher, your questions, notebook photos and proof texts are sent to the AI provider (Anthropic, USA) to get an answer. Notebook photos are not stored by us. Names and e-mails are not sent.',
      },
      {
        uz: 'O‘zbekcha ovoz o‘z serverimizda yaratiladi, boshqa tillarda dars matni ovoz xizmatiga (Microsoft Azure) yuborilishi mumkin; ovozli savol berilganda yozuv matnga aylantirish uchun yuboriladi va saqlanmaydi.',
        ru: 'Узбекский голос создаётся на нашем сервере, на других языках текст урока может отправляться в голосовой сервис (Microsoft Azure); голосовой вопрос отправляется для распознавания и не сохраняется.',
        en: 'The Uzbek voice is made on our own server; in other languages lesson text may be sent to a voice service (Microsoft Azure); a spoken question is sent for recognition and not stored.',
      },
      {
        uz: 'O‘zbekcha ovoz: Gapiring by Gapi (https://gapi.uz), Kyutai Pocket TTS (https://huggingface.co/kyutai/pocket-tts) asosida, CC BY 4.0.',
        ru: 'Узбекский голос: Gapiring by Gapi (https://gapi.uz), на основе Kyutai Pocket TTS (https://huggingface.co/kyutai/pocket-tts), CC BY 4.0.',
        en: 'Uzbek voice: Gapiring by Gapi (https://gapi.uz), an adaptation of Kyutai Pocket TTS (https://huggingface.co/kyutai/pocket-tts), CC BY 4.0.',
      },
    ],
  },
  {
    title: { uz: 'Bolalar', ru: 'Дети', en: 'Children' },
    body: [
      {
        uz: '13 yoshgacha bo‘lgan bola o‘zi ro‘yxatdan o‘ta olmaydi: uning hisobini ota-onasi yoki ustozi ochadi va bolaning ma’lumotlari uchun javobgar bo‘ladi. Ota-ona farzandining natijalarini ko‘radi va hisobni o‘chirishni so‘rashi mumkin.',
        ru: 'Ребёнок до 13 лет не может зарегистрироваться сам: его аккаунт создаёт родитель или учитель, который отвечает за данные ребёнка. Родитель видит результаты ребёнка и может попросить удалить аккаунт.',
        en: 'A child under 13 cannot sign up alone: a parent or teacher creates the account and is responsible for the child’s data. Parents see their child’s results and may ask for the account to be deleted.',
      },
    ],
  },
  {
    title: {
      uz: 'Saqlash va xavfsizlik',
      ru: 'Хранение и безопасность',
      en: 'Storage and security',
    },
    body: [
      {
        uz: 'Ma’lumotlar platforma serverida saqlanadi, har kuni zaxira nusxasi olinadi. Parollar faqat xesh ko‘rinishida saqlanadi, kirish urinishlari cheklangan. Hisob o‘chirilganda shaxsiy ma’lumotlar o‘chiriladi; zaxira nusxalardan ular 14 kun ichida yo‘qoladi.',
        ru: 'Данные хранятся на сервере платформы, ежедневно делается резервная копия. Пароли хранятся только в виде хеша, число попыток входа ограничено. При удалении аккаунта личные данные удаляются; из резервных копий они исчезают в течение 14 дней.',
        en: 'Data is kept on the platform’s server with daily backups. Passwords are stored only as hashes and sign-in attempts are limited. When an account is deleted its personal data is removed; it disappears from backups within 14 days.',
      },
    ],
  },
  {
    title: { uz: 'Sizning huquqlaringiz', ru: 'Ваши права', en: 'Your rights' },
    body: [
      {
        uz: 'Ma’lumotlaringizni ko‘rish, tuzatish va o‘chirish: «Profil» sahifasida parolni o‘zgartirish va hisobni o‘chirish mumkin. Boshqa so‘rovlar uchun quyidagi manzilga yozing.',
        ru: 'Просмотр, исправление и удаление данных: в разделе «Профиль» можно сменить пароль и удалить аккаунт. По другим вопросам пишите на адрес ниже.',
        en: 'Seeing, correcting and deleting your data: on the Profile page you can change the password and delete the account. For anything else write to the address below.',
      },
    ],
  },
];

export const TERMS: LegalSection[] = [
  {
    title: { uz: 'Xizmat', ru: 'Сервис', en: 'The service' },
    body: [
      {
        uz: 'OnlineMath — AI o‘qituvchi bilan matematika o‘rganish platformasi: darslar, mashqlar, imtihon formatidagi testlar, ustoz va ota-ona uchun hisobotlar. AI javoblari tekshiriladi, lekin xato bo‘lishi mumkin — shubhali joyni ustozingizdan so‘rang.',
        ru: 'OnlineMath — платформа изучения математики с AI-учителем: уроки, упражнения, тесты в формате экзаменов, отчёты для учителя и родителей. Ответы AI проверяются, но могут содержать ошибки — сомнительное уточняйте у учителя.',
        en: 'OnlineMath is a platform for learning mathematics with an AI teacher: lessons, practice, exam-format tests, reports for teachers and parents. AI answers are checked but can contain mistakes — ask your teacher about anything doubtful.',
      },
    ],
  },
  {
    title: { uz: 'Hisob va xulq', ru: 'Аккаунт и поведение', en: 'Accounts and conduct' },
    body: [
      {
        uz: 'Parolingizni boshqalarga bermang. Platformadan faqat o‘qish uchun foydalaning: boshqa foydalanuvchilarni haqorat qilish, tizimni buzishga urinish yoki AI’ni o‘qishga aloqasiz maqsadda ishlatish taqiqlanadi — bunday hisob bloklanishi mumkin.',
        ru: 'Не передавайте пароль другим. Используйте платформу только для учёбы: оскорбления, попытки взлома и использование AI не для учёбы запрещены — такой аккаунт может быть заблокирован.',
        en: 'Do not share your password. Use the platform for learning only: abuse of other users, attempts to break the system or using the AI for unrelated purposes are not allowed and may lead to the account being blocked.',
      },
    ],
  },
  {
    title: { uz: 'Tariflar va to‘lov', ru: 'Тарифы и оплата', en: 'Plans and payment' },
    body: [
      {
        uz: 'Bepul tarifda asosiy darslar va mashqlar ochiq. Pullik tarif to‘lov tasdiqlangan kundan boshlab 30 kun amal qiladi. Ustoz bilan dars 12 soatdan oldin bekor qilinsa, dars hisobingizga qaytariladi. AI imkoniyatlari kunlik va oylik chegaralarga ega.',
        ru: 'На бесплатном тарифе открыты базовые уроки и упражнения. Платный тариф действует 30 дней со дня подтверждения оплаты. Урок с учителем, отменённый более чем за 12 часов, возвращается на счёт. Возможности AI имеют дневные и месячные лимиты.',
        en: 'The free plan includes basic lessons and practice. A paid plan lasts 30 days from the confirmed payment. A lesson with a teacher cancelled more than 12 hours ahead returns to your balance. AI features have daily and monthly limits.',
      },
    ],
  },
  {
    title: { uz: 'Mazmun', ru: 'Материалы', en: 'Content' },
    body: [
      {
        uz: 'Darslar va masalalar platformaga tegishli. Ularni shaxsiy o‘qish uchun ishlatishingiz mumkin; ommaviy tarqatish yoki sotish uchun ruxsat kerak. Yuklangan kitoblar uchun ularni yuklagan administrator foydalanish huquqiga javob beradi.',
        ru: 'Уроки и задачи принадлежат платформе. Их можно использовать для личной учёбы; для массового распространения или продажи нужно разрешение. За загруженные книги права использования обеспечивает загрузивший их администратор.',
        en: 'Lessons and problems belong to the platform. You may use them for personal study; mass distribution or sale needs permission. For uploaded books the administrator who uploaded them is responsible for the right to use them.',
      },
    ],
  },
];
