/** Questions parents and students ask before signing up — shown on the public /faq page (and as FAQPage data). */
type T = { uz: string; ru: string; en: string };

export const FAQ: { q: T; a: T }[] = [
  {
    q: {
      uz: 'OnlineMath nima?',
      ru: 'Что такое OnlineMath?',
      en: 'What is OnlineMath?',
    },
    a: {
      uz: "Matematika onlayn maktabi. AI ustoz doskada qo'lda yozib, ovoz bilan dars o'tadi, savol beradi va tushunmagan joyni boshqacha tushuntiradi. Har o'quvchi uchun reja tuziladi, mashqlar darajasiga moslashadi.",
      ru: 'Онлайн-школа математики. AI-учитель ведёт урок на доске: пишет от руки, объясняет голосом, задаёт вопросы и объясняет по-другому, если ученик не понял. Для каждого ученика строится план, задания подстраиваются под его уровень.',
      en: 'An online maths school. An AI teacher gives lessons on a board — writing by hand, explaining aloud, asking questions and explaining again in another way when something is unclear. Each student gets a plan, and practice adapts to their level.',
    },
  },
  {
    q: {
      uz: 'Qaysi sinflar va imtihonlar uchun?',
      ru: 'Для каких классов и экзаменов?',
      en: 'Which grades and exams does it cover?',
    },
    a: {
      uz: "Maktab dasturi 1–11-sinf; Milliy sertifikat, abituriyentlar uchun OTMga kirish testi; Rossiya EGE (profil va baza) va OGE; xalqaro SAT, GRE va GMAT. To'liq ro'yxat «Dasturlar» sahifasida.",
      ru: 'Школьная программа 1–11 классов; Milliy sertifikat и вступительный тест в вузы Узбекистана; ЕГЭ (профиль и база) и ОГЭ; международные SAT, GRE и GMAT. Полный список — на странице «Программы».',
      en: "The school curriculum for grades 1–11; Uzbekistan's Milliy sertifikat and university entrance test; Russia's EGE (profile and basic) and OGE; and the international SAT, GRE and GMAT. The full list is on the Programmes page.",
    },
  },
  {
    q: {
      uz: 'Qaysi tillarda o‘qitiladi?',
      ru: 'На каких языках идёт обучение?',
      en: 'In which languages can I study?',
    },
    a: {
      uz: "O'zbek, rus va ingliz tillarida. Tilni istalgan vaqtda sahifaning yuqorisida almashtirish mumkin.",
      ru: 'На узбекском, русском и английском. Язык можно сменить в любой момент вверху страницы.',
      en: 'Uzbek, Russian and English. You can switch the language at any time at the top of the page.',
    },
  },
  {
    q: {
      uz: 'Bepul boshlasa bo‘ladimi?',
      ru: 'Можно начать бесплатно?',
      en: 'Can I start for free?',
    },
    a: {
      uz: "Ha. Ro'yxatdan o'tish va mustaqil o'rganish bepul: diagnostika, mavzular xaritasi, mashqlar va nazariya. AI darslar, guruh va individual darslar — pullik tariflarda, narxlari «Narxlar» sahifasida.",
      ru: 'Да. Регистрация и самостоятельное обучение бесплатны: диагностика, карта тем, задания и теория. AI-уроки, групповые и индивидуальные занятия — в платных тарифах, цены на странице «Цены».',
      en: 'Yes. Signing up and self-study are free: the diagnostic test, the topic map, practice and theory. AI lessons and group or one-to-one classes are in the paid plans — see the Pricing page.',
    },
  },
  {
    q: {
      uz: 'Daraja qanday aniqlanadi?',
      ru: 'Как определяется уровень?',
      en: 'How is my level determined?',
    },
    a: {
      uz: "Boshida qisqa diagnostik test bor. Natijaga ko'ra reja tuziladi: o'quvchi biladigan mavzular o'tkazib yuboriladi, bo'shliqlar avval to'ldiriladi. Keyin har bir javob bilim darajasini yangilab boradi.",
      ru: 'В начале — короткий диагностический тест. По его результату строится план: известные темы пропускаются, пробелы закрываются в первую очередь. Дальше каждый ответ уточняет уровень знаний.',
      en: 'You start with a short diagnostic test. The plan is built from it: topics you know are skipped and gaps are filled first. After that, every answer updates your mastery level.',
    },
  },
  {
    q: {
      uz: 'Javoblar to‘g‘ri tekshiriladimi?',
      ru: 'Ответы проверяются правильно?',
      en: 'Are answers checked correctly?',
    },
    a: {
      uz: "Javoblar matematik tarzda tekshiriladi (SymPy): 1/2, 0,5 va 2/4 bir xil javob hisoblanadi. Masalalar banki va oltin darslar qo'lda tekshirilgan, javoblar alohida usul bilan qayta hisoblangan.",
      ru: 'Ответы проверяются математически (SymPy): 1/2, 0,5 и 2/4 считаются одним ответом. Банк задач и эталонные уроки проверены вручную, ответы пересчитаны другим способом.',
      en: 'Answers are checked mathematically (SymPy): 1/2, 0.5 and 2/4 count as the same answer. The question bank and the reference lessons are checked by hand, with answers recomputed by a different method.',
    },
  },
  {
    q: {
      uz: 'Ota-ona farzandining natijasini ko‘ra oladimi?',
      ru: 'Могут ли родители видеть результаты ребёнка?',
      en: "Can parents see their child's progress?",
    },
    a: {
      uz: "Ha. Ota-ona hisobi farzand hisobiga ulanadi: haftalik hisobot, qaysi mavzular o'zlashtirilgani va qayerda qiynalayotgani ko'rinadi. Telegram ulansa, har yakshanba qisqa hisobot keladi.",
      ru: 'Да. Аккаунт родителя связывается с аккаунтом ребёнка: видны недельный отчёт, освоенные темы и где ребёнку трудно. Если подключить Telegram, каждое воскресенье приходит короткий отчёт.',
      en: "Yes. A parent account is linked to the child's: you see a weekly report, which topics are mastered and where the child struggles. With Telegram connected, a short report arrives every Sunday.",
    },
  },
  {
    q: {
      uz: 'Ustozlar va o‘quv markazlari foydalana oladimi?',
      ru: 'Могут ли пользоваться учителя и учебные центры?',
      en: 'Can teachers and learning centres use it?',
    },
    a: {
      uz: "Ha. Ustoz guruh ochadi, o'quvchilarni havola orqali qo'shadi, uy vazifasi beradi va har bir o'quvchining natijasini ko'radi. Yangi ustoz hisobi administrator tasdiqlagach ishlaydi.",
      ru: 'Да. Учитель создаёт группу, добавляет учеников по ссылке, задаёт домашние задания и видит результаты каждого. Новый аккаунт учителя начинает работать после подтверждения администратором.',
      en: "Yes. A teacher creates a group, adds students with a link, sets homework and sees each student's results. A new teacher account starts working once an administrator approves it.",
    },
  },
  {
    q: {
      uz: 'Nima kerak: kompyuter yoki telefon?',
      ru: 'Что нужно: компьютер или телефон?',
      en: 'What do I need — a computer or a phone?',
    },
    a: {
      uz: "Istalgan qurilmadagi brauzer yetarli: kompyuter, planshet yoki telefon. Ilova o'rnatish shart emas. Doska darslari uchun katta ekran qulayroq.",
      ru: 'Достаточно браузера на любом устройстве: компьютере, планшете или телефоне. Устанавливать приложение не нужно. Для уроков на доске удобнее большой экран.',
      en: 'A browser on any device is enough — computer, tablet or phone. No app to install. A larger screen is more comfortable for board lessons.',
    },
  },
  {
    q: {
      uz: 'To‘lov qanday amalga oshiriladi?',
      ru: 'Как происходит оплата?',
      en: 'How do I pay?',
    },
    a: {
      uz: "Tarifni tanlaysiz va «Obuna» sahifasida ko'rsatilgan usulda to'laysiz. Onlayn to'lovda obuna darhol yoqiladi, kartaga o'tkazmada — administrator tekshirgach. Har bir tarif 30 kunga, avtomatik uzaytirilmaydi.",
      ru: 'Вы выбираете тариф и платите способом, указанным на странице «Подписка». При онлайн-оплате подписка включается сразу, при переводе на карту — после проверки администратором. Каждый тариф действует 30 дней и сам не продлевается.',
      en: 'You choose a plan and pay the way shown on the Plans page. With online payment the plan turns on at once; with a card transfer, after an administrator checks it. Each plan runs for 30 days and does not renew by itself.',
    },
  },
];
