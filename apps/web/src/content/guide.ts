/**
 * Student guide (in-app help): what each feature is for and how to use it, in three languages.
 * Shown on /guide; the dashboard "Getting started" checklist links into it.
 */
export type L = { uz: string; ru: string; en: string };
export type LList = { uz: string[]; ru: string[]; en: string[] };

export interface GuideSection {
  id: string;
  icon: string;
  href: string;
  title: L;
  what: L;
  steps: LList;
  tip?: L;
}

export const GUIDE_INTRO: { title: L; lead: L; week: { title: L; items: LList } } = {
  title: {
    uz: "OnlineMath'dan qanday foydalanish",
    ru: 'Как пользоваться OnlineMath',
    en: 'How to use OnlineMath',
  },
  lead: {
    uz: "OnlineMath — sizning shaxsiy matematika o'qituvchingiz. U maqsadingizni (Milliy sertifikat, EGE, SAT yoki maktab dasturi) biladi, nimani bilishingizni aniqlaydi va har kuni nima qilish kerakligini aytadi. Quyida har bir bo'lim nima uchun kerakligi va undan qanday foydalanish yozilgan.",
    ru: 'OnlineMath — ваш личный учитель математики. Он знает вашу цель (Национальный сертификат, ЕГЭ, SAT или школьная программа), определяет, что вы уже знаете, и каждый день подсказывает, чем заняться. Ниже — для чего нужен каждый раздел и как им пользоваться.',
    en: 'OnlineMath is your personal math teacher. It knows your goal (National Certificate, EGE, SAT or the school curriculum), finds out what you already know and tells you what to do every day. Below is what each section is for and how to use it.',
  },
  week: {
    title: {
      uz: 'Eng yaxshi natija uchun: oddiy hafta',
      ru: 'Для лучшего результата: обычная неделя',
      en: 'For the best results: a typical week',
    },
    items: {
      uz: [
        "Har kuni 20–40 daqiqa: bosh sahifadagi «Bugungi reja»ni bajaring — u o'zi dars, mashq va takrorlashni tanlaydi.",
        "Tushunmagan joyda to'xtang va savol bering — AI o'qituvchi boshqacha tushuntiradi.",
        "Haftada bir marta «Mening yo'lim»ga qarang: imtihongacha ulgurayapsizmi?",
        '2–4 haftada bir marta mock imtihon topshiring va xatolar ustida ishlang.',
      ],
      ru: [
        'Каждый день 20–40 минут: выполняйте «План на сегодня» на главной — он сам подбирает урок, практику и повторение.',
        'Не поняли — остановитесь и спросите: AI-учитель объяснит по-другому.',
        'Раз в неделю смотрите «Мой путь»: успеваете ли к экзамену?',
        'Раз в 2–4 недели пишите пробный экзамен и разбирайте ошибки.',
      ],
      en: [
        "Every day, 20–40 minutes: do “Today's plan” on the home page — it picks the lesson, practice and reviews for you.",
        'Stuck? Stop and ask — the AI teacher will explain it another way.',
        'Once a week, check “My path”: are you on track for the exam?',
        'Every 2–4 weeks, take a mock exam and work on your mistakes.',
      ],
    },
  },
};

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'dashboard',
    icon: 'home',
    href: '/dashboard',
    title: {
      uz: 'Bosh sahifa va bugungi reja',
      ru: 'Главная и план на сегодня',
      en: "Home and today's plan",
    },
    what: {
      uz: "Har kuni kirganingizda shu yerdan boshlang. «Bugungi reja» sizning darajangiz va maqsadingizga qarab tuziladi: yangi mavzu darsi, mashq va eslab qolish uchun takrorlash. Seriya (🔥) ketma-ket o'qigan kunlaringiz, XP — to'plagan ballaringiz.",
      ru: 'Начинайте отсюда каждый день. «План на сегодня» строится по вашему уровню и цели: урок новой темы, практика и повторение для закрепления. Серия (🔥) — дни подряд, XP — ваши баллы.',
      en: "Start here every day. “Today's plan” is built from your level and goal: a lesson on a new topic, practice and spaced reviews. The streak (🔥) counts days in a row, XP is your points.",
    },
    steps: {
      uz: [
        'Rejadagi birinchi bandni bosing va oxirigacha bajaring — bajarilganlari ✓ bilan belgilanadi.',
        "Pastdagi «Bo'limlar bo'yicha» kartasida qaysi bo'limda zaifroq ekaningizni ko'rasiz.",
        "Reja har kuni yangilanadi — har kuni oz-ozdan qilish bir kunda ko'p qilishdan foydaliroq.",
      ],
      ru: [
        'Нажмите первый пункт плана и выполните до конца — выполненные отмечаются ✓.',
        'Карточка «По разделам» ниже показывает, где вы слабее.',
        'План обновляется каждый день — понемногу каждый день полезнее, чем много за один день.',
      ],
      en: [
        'Click the first item of the plan and finish it — completed items get a ✓.',
        'The “By domain” card below shows where you are weaker.',
        'The plan updates every day — a little every day beats a lot in one day.',
      ],
    },
  },
  {
    id: 'programs',
    icon: 'target',
    href: '/programs',
    title: {
      uz: 'Dasturlar — maqsadni tanlash',
      ru: 'Программы — выбор цели',
      en: 'Programs — choosing your goal',
    },
    what: {
      uz: "Nimaga tayyorlanayotganingizni tanlang: maktab sinflari, Milliy sertifikat, OTMga kirish testi, EGE (profil yoki baza), OGE, SAT, GRE, GMAT. Tizim kerakli mavzularni umumiy bilim bazasidan yig'ib, sizga yo'l tuzadi.",
      ru: 'Выберите, к чему готовитесь: школьные классы, Национальный сертификат, вступительный тест, ЕГЭ (профиль или база), ОГЭ, SAT, GRE, GMAT. Система соберёт нужные темы из общей базы знаний и построит путь.',
      en: 'Choose what you are preparing for: school grades, National Certificate, university entrance test, EGE (profile or basic), OGE, SAT, GRE, GMAT. The system collects the topics you need from the common knowledge base and builds your path.',
    },
    steps: {
      uz: [
        '«Dasturlar» → kerakli dastur → «Shu dasturni tanlash».',
        "«O'quv yo'li» tugmasi dasturdagi barcha mavzularni ko'rsatadi.",
        '«Mock imtihon» — shu imtihon formatida sinov (vaqt, topshiriqlar soni, ball tizimi).',
        "Maqsad o'zgarsa, istalgan payt boshqa dasturni tanlashingiz mumkin — natijalaringiz saqlanadi.",
      ],
      ru: [
        '«Программы» → нужная программа → «Выбрать эту программу».',
        'Кнопка «Учебный путь» показывает все темы программы.',
        '«Пробный экзамен» — тест в формате экзамена (время, число заданий, баллы).',
        'Цель изменилась — выберите другую программу в любой момент, результаты сохранятся.',
      ],
      en: [
        'Programs → the program you need → “Choose this program”.',
        'The “Learning path” button shows every topic of the program.',
        '“Mock exam” is a test in the real exam format (time, number of tasks, scoring).',
        'If your goal changes, choose another program at any time — your results are kept.',
      ],
    },
  },
  {
    id: 'path',
    icon: 'route',
    href: '/path',
    title: { uz: "Mening yo'lim", ru: 'Мой путь', en: 'My path' },
    what: {
      uz: "Maqsadingizgacha bo'lgan shaxsiy yo'l: nimani bilasiz, nima navbatda, qaysi sinf materiali qancha o'zlashtirilgan va imtihongacha ulgurasizmi. Oldingi sinflar materiali «bilaman deb hisoblangan» bo'ladi — joylashtirish testi buni tekshiradi.",
      ru: 'Ваш личный путь к цели: что вы знаете, что дальше, сколько освоено по каждому классу и успеваете ли к экзамену. Материал прошлых классов «считается известным» — тест на уровень это проверит.',
      en: 'Your personal route to the goal: what you know, what is next, progress per grade and whether you will make it by the exam. Earlier-grade material is “assumed known” — the placement test checks it.',
    },
    steps: {
      uz: [
        "«Sozlamalar»da hozirgi sinfingiz, imtihon sanasi va haftasiga necha daqiqa o'qishingizni kiriting → «Saqlash».",
        "Tizim haftalik sur'atni hisoblaydi: qizil belgi chiqsa — vaqtni oshiring yoki guruh/individual darsni tanlang.",
        '«Joylashtirish testi» — oldingi sinflardan bilmagan mavzularingizni topadi (bir marta topshirish kifoya).',
        "«Keyingi qadamlar»dagi mavzular uchun «O'rganish» (dars) yoki «Mashq» tugmasini bosing.",
      ],
      ru: [
        'В «Настройках» укажите текущий класс, дату экзамена и сколько минут в неделю занимаетесь → «Сохранить».',
        'Система посчитает темп: красная отметка — добавьте время или выберите групповые/индивидуальные занятия.',
        '«Тест на уровень» найдёт пробелы за прошлые классы (достаточно пройти один раз).',
        'Для тем из «Следующих шагов» нажмите «Изучить» (урок) или «Практика».',
      ],
      en: [
        'In “Settings” enter your current grade, exam date and minutes per week → “Save”.',
        'The system computes your pace: a red badge means add time or choose group/individual lessons.',
        '“Placement test” finds gaps from earlier grades (taking it once is enough).',
        'For topics in “Next steps”, press “Learn” (lesson) or “Practice”.',
      ],
    },
    tip: {
      uz: 'Imtihon sanasini albatta kiriting — shunda tizim kunlik rejani shunga moslaydi.',
      ru: 'Обязательно укажите дату экзамена — тогда ежедневный план подстроится под неё.',
      en: 'Do enter your exam date — the daily plan adapts to it.',
    },
  },
  {
    id: 'diagnostic',
    icon: 'stethoscope',
    href: '/diagnostic',
    title: { uz: 'Diagnostika', ru: 'Диагностика', en: 'Diagnostic test' },
    what: {
      uz: "20–25 ta savoldan iborat qisqa test. Natijasiga ko'ra tizim qaysi mavzularni bilishingiz va qaysilarini o'rganish kerakligini aniqlaydi. Test paytida maslahat berilmaydi — bu baho emas, o'lchov.",
      ru: 'Короткий тест из 20–25 вопросов. По результатам система определяет, какие темы вы знаете, а какие нужно изучить. Подсказок во время теста нет — это не оценка, а измерение.',
      en: 'A short test of 20–25 questions. From the results the system works out which topics you know and which to study. No hints during the test — it is a measurement, not a grade.',
    },
    steps: {
      uz: [
        'Birinchi kunlardayoq topshiring — shundan keyin bugungi reja aniqroq tuziladi.',
        "Bilmagan savolga taxmin bilan javob bermang, «O'tkazib yuborish»ni bosing — natija aniqroq chiqadi.",
        "Oxirida qaysi mavzular kuchli va zaif ekani ko'rsatiladi.",
      ],
      ru: [
        'Пройдите в первые же дни — после этого план на день будет точнее.',
        'Не угадывайте: если не знаете, нажмите «Пропустить» — так результат точнее.',
        'В конце покажут сильные и слабые темы.',
      ],
      en: [
        'Take it in your first days — the daily plan becomes more accurate afterwards.',
        "Don't guess: if you don't know, press “Skip” — the result will be more accurate.",
        'At the end you see your strong and weak topics.',
      ],
    },
  },
  {
    id: 'lessons',
    icon: 'book',
    href: '/map',
    title: { uz: 'Mavzular va AI darslar', ru: 'Темы и AI-уроки', en: 'Topics and AI lessons' },
    what: {
      uz: "«Mavzular» sahifasida dasturdagi barcha mavzular. Har bir mavzu bo'yicha AI o'qituvchi dars o'tadi: tushuntirish, ishlangan misollar, o'zini tekshirish savollari va xulosa. Darsni ovoz bilan tinglash ham mumkin.",
      ru: 'На странице «Темы» — все темы программы. По каждой теме AI-учитель проводит урок: объяснение, разобранные примеры, вопросы для самопроверки и итог. Урок можно слушать голосом.',
      en: 'The Topics page lists every topic of the program. For each topic the AI teacher gives a lesson: explanation, worked examples, check-yourself questions and a summary. You can listen to the lesson by voice.',
    },
    steps: {
      uz: [
        '«Mavzular» → mavzuni tanlang → «AI dars». Dars bosqichma-bosqich ochiladi.',
        "🔊 tugmasi darsni ovoz bilan o'qiydi, o'qilayotgan qator ajratib ko'rsatiladi; tezlikni o'zgartirish mumkin.",
        'Tushunmasangiz — «Tushunmadim, boshqacha tushuntir». AI boshqa usulda, boshqa misol bilan tushuntiradi.',
        "Pastdagi maydonga istalgan savolni yozing — AI o'qituvchi shu dars kontekstida javob beradi.",
        "Dars oxirida «Mashqqa o'tish» — o'rganganingizni mustahkamlang.",
      ],
      ru: [
        '«Темы» → выберите тему → «AI-урок». Урок открывается по шагам.',
        'Кнопка 🔊 читает урок вслух, текущая строка подсвечивается; скорость можно менять.',
        'Не поняли — «Не понял, объясни иначе». AI объяснит иначе, на другом примере.',
        'Пишите любой вопрос в поле внизу — AI-учитель ответит в контексте урока.',
        'В конце — «Перейти к практике», чтобы закрепить.',
      ],
      en: [
        'Topics → pick a topic → “AI lesson”. The lesson opens step by step.',
        'The 🔊 button reads the lesson aloud and highlights the current line; you can change the speed.',
        "Not clear? “I don't get it — explain differently”. The AI explains another way, with another example.",
        'Type any question in the box below — the AI teacher answers in the context of the lesson.',
        'At the end, “Go to practice” to lock it in.',
      ],
    },
  },
  {
    id: 'stage',
    icon: 'presentation',
    href: '/map',
    title: {
      uz: 'Doskadagi dars (jonli dars kabi)',
      ru: 'Урок у доски (как живой)',
      en: 'Board lesson (like a live class)',
    },
    what: {
      uz: "Ekran ikkiga bo'linadi: chapda darslik matni (formulalar bilan), o'ngda doska. AI o'qituvchi gapirib turib doskada yozadi va chizadi — xuddi sinfdagidek. Istalgan payt to'xtatib savol berishingiz mumkin.",
      ru: 'Экран делится надвое: слева текст учебника с формулами, справа доска. AI-учитель рассказывает и одновременно пишет и рисует на доске — как в классе. В любой момент можно остановить и задать вопрос.',
      en: 'The screen is split: textbook material with formulas on the left, a whiteboard on the right. The AI teacher talks while writing and drawing on the board — just like in class. Stop at any time to ask a question.',
    },
    steps: {
      uz: [
        '«AI dars» sahifasida «Doska darsi (AI ustoz)» tugmasini bosing.',
        "▶ — boshlash, ⏸ — to'xtatish, ↺ — qadamni qaytarish. Tezlikni ham tanlash mumkin.",
        "«Savol berish» — dars to'xtaydi, savolingizni yozasiz, javobdan keyin «Darsga qaytish».",
        "Dars o'rtasidagi tekshiruv savoliga javob bering — keyin dars davom etadi.",
      ],
      ru: [
        'На странице «AI-урок» нажмите «Урок у доски (AI-учитель)».',
        '▶ — начать, ⏸ — пауза, ↺ — повторить шаг. Можно выбрать скорость.',
        '«Задать вопрос» — урок останавливается, вы пишете вопрос, после ответа «Вернуться к уроку».',
        'Ответьте на проверочный вопрос посреди урока — затем урок продолжится.',
      ],
      en: [
        'On the “AI lesson” page press “Board lesson (AI teacher)”.',
        '▶ start, ⏸ pause, ↺ repeat the step. You can choose the speed.',
        '“Ask a question” pauses the lesson; type your question, then “Back to the lesson”.',
        'Answer the check question in the middle of the lesson — then it continues.',
      ],
    },
  },
  {
    id: 'practice',
    icon: 'dumbbell',
    href: '/map',
    title: {
      uz: 'Mashq va AI repetitor',
      ru: 'Практика и AI-репетитор',
      en: 'Practice and the AI tutor',
    },
    what: {
      uz: "Har bir tushuncha bo'yicha masalalar. Javob darhol tekshiriladi. Xato qilsangiz, tizim javobni aytmaydi — 3 bosqichli maslahat va AI repetitor yo'naltiruvchi savollar bilan o'zingiz topishingizga yordam beradi. Shunday o'rganilgan bilim uzoq esda qoladi.",
      ru: 'Задачи по каждому понятию. Ответ проверяется сразу. При ошибке система не говорит ответ — 3 уровня подсказок и AI-репетитор наводящими вопросами помогают найти его самому. Так знания запоминаются надолго.',
      en: "Problems for every concept. Answers are checked instantly. If you're wrong, the system doesn't give the answer — 3 levels of hints and the AI tutor's guiding questions help you find it yourself. Knowledge learned this way lasts.",
    },
    steps: {
      uz: [
        'Javobni kiriting: son (12, -3.5), kasr (3/4) yoki ifoda → «Tekshirish».',
        'Qiynalsangiz «Maslahat» — har safar biroz aniqroq maslahat (3 tagacha).',
        "«AI o'qituvchidan yordam» — qayerda adashganingizni savollar bilan topishga yordam beradi.",
        "Oxirgi chora — «Yechimni ko'rsatish» (to'liq yechim bosqichlari bilan).",
        "«Mahorat» chizig'i to'lganda tushuncha o'zlashtirilgan hisoblanadi; tizim uni vaqti-vaqti bilan takrorlatadi.",
      ],
      ru: [
        'Введите ответ: число (12, -3.5), дробь (3/4) или выражение → «Проверить».',
        'Трудно — «Подсказка»: каждая следующая точнее (до 3).',
        '«Помощь AI-учителя» — поможет вопросами найти, где ошибка.',
        'Крайняя мера — «Показать решение» (полное, по шагам).',
        'Когда полоса «Мастерство» заполнится, понятие считается освоенным; система будет иногда давать его на повторение.',
      ],
      en: [
        'Enter your answer: a number (12, -3.5), a fraction (3/4) or an expression → “Check”.',
        'Stuck? “Hint” — each one is a little more explicit (up to 3).',
        '“Ask the AI tutor” helps you find your mistake through questions.',
        'Last resort: “Show solution” (complete, step by step).',
        'When the “Mastery” bar fills up the concept is mastered; the system will bring it back for review from time to time.',
      ],
    },
    tip: {
      uz: "Maslahatsiz to'g'ri javob ko'proq XP beradi va o'zlashtirishni tezroq oshiradi.",
      ru: 'Правильный ответ без подсказок даёт больше XP и быстрее повышает освоение.',
      en: 'A correct answer without hints gives more XP and raises mastery faster.',
    },
  },
  {
    id: 'exams',
    icon: 'timer',
    href: '/programs',
    title: { uz: 'Mock imtihonlar', ru: 'Пробные экзамены', en: 'Mock exams' },
    what: {
      uz: "Haqiqiy imtihon formatidagi sinov: Milliy sertifikat, EGE, OGE, SAT va boshqalar. Vaqt cheklangan, topshiriqlar rasmiy tartibda. Natijada ball, har bir topshiriq bo'yicha natija va takrorlash kerak bo'lgan mavzular ko'rsatiladi.",
      ru: 'Тест в формате настоящего экзамена: Национальный сертификат, ЕГЭ, ОГЭ, SAT и другие. Время ограничено, задания в официальном порядке. В результате — балл, итог по каждому заданию и темы для повторения.',
      en: 'A test in the real exam format: National Certificate, EGE, OGE, SAT and others. Timed, tasks in the official order. The result shows the score, each task and the topics to review.',
    },
    steps: {
      uz: [
        "«Dasturlar» → kerakli dastur → «Mock imtihon» → formatni o'qing → «Imtihonni boshlash».",
        "Savollar orasida yuqoridagi raqamlar bilan o'tish mumkin; javoblar avtomatik saqlanadi.",
        "Vaqt tugasa, imtihon o'zi yakunlanadi. Oldinroq tugatsangiz — «Imtihonni yakunlash».",
        "Natijadagi «Takrorlash kerak» ro'yxatidagi mavzularni mashq qiling.",
      ],
      ru: [
        '«Программы» → нужная программа → «Пробный экзамен» → прочитайте формат → «Начать экзамен».',
        'Переходите между вопросами по номерам сверху; ответы сохраняются автоматически.',
        'Когда время выйдет, экзамен завершится сам. Закончили раньше — «Завершить экзамен».',
        'Отработайте темы из списка «Нужно повторить».',
      ],
      en: [
        'Programs → your program → “Mock exam” → read the format → “Start the exam”.',
        'Jump between questions with the numbers at the top; answers save automatically.',
        'When time runs out the exam ends by itself. Done early? “Finish the exam”.',
        'Practise the topics in the “Needs review” list.',
      ],
    },
    tip: {
      uz: "Ball shkalalari har yili o'zgaradi, shuning uchun natija taxminiy — lekin o'sish dinamikasini aniq ko'rsatadi.",
      ru: 'Шкалы баллов меняются каждый год, поэтому результат примерный — но динамику роста показывает точно.',
      en: 'Score scales change every year, so the result is approximate — but it shows your progress reliably.',
    },
  },
  {
    id: 'courses',
    icon: 'library',
    href: '/courses',
    title: {
      uz: "Kurslar (darslik bo'yicha)",
      ru: 'Курсы (по учебнику)',
      en: 'Courses (by textbook)',
    },
    what: {
      uz: "Maktab darsligi yoki tanlangan kitob asosidagi to'liq kurs. AI o'qituvchi kitobdagi tartibda, dars-ba-dars o'qitadi va siz qayerda to'xtaganingizni eslab qoladi. Har bir dars ostida shu darsdagi tushunchalar bo'yicha mashq bor.",
      ru: 'Полный курс по школьному учебнику или выбранной книге. AI-учитель ведёт урок за уроком в порядке книги и помнит, где вы остановились. Под каждым уроком — практика по его понятиям.',
      en: "A full course based on a school textbook or a chosen book. The AI teacher goes lesson by lesson in the book's order and remembers where you stopped. Under each lesson there is practice on its concepts.",
    },
    steps: {
      uz: [
        '«Kurslar» → kursni tanlang → «Boshlash» (yoki «Davom ettirish»).',
        "Dars doskada o'tadi — yuqoridagi «Doskadagi dars» bo'limiga qarang.",
        "Dars ostidagi tushuncha nomlarini bosing — shu mavzu bo'yicha mashq ochiladi.",
        "Mavzular sahifasida «Kitobda: …, 3–6-betlar» havolasi bo'lsa — mavzu shu kitobda qayerda ekanini bildiradi.",
      ],
      ru: [
        '«Курсы» → выберите курс → «Начать» (или «Продолжить»).',
        'Урок проходит у доски — см. раздел «Урок у доски».',
        'Нажимайте названия понятий под уроком — откроется практика по ним.',
        'Ссылка «В книге: …, с. 3–6» на странице темы показывает, где тема в учебнике.',
      ],
      en: [
        'Courses → choose a course → “Start” (or “Continue”).',
        'Lessons happen at the board — see “Board lesson”.',
        'Click the concept names under a lesson to practise them.',
        'An “In the book: …, pp. 3–6” link on a topic page shows where the topic is in the textbook.',
      ],
    },
  },
  {
    id: 'board',
    icon: 'pen',
    href: '/board',
    title: { uz: 'Shaxsiy doska', ru: 'Личная доска', en: 'Personal whiteboard' },
    what: {
      uz: "O'zingiz uchun doska: qalam, formulalar, sirkul, chizg'ich, transportir, ko'pburchaklar, koordinata tekisligi va funksiya grafiklari. Masala yechayotganda qoralama sifatida ishlating — AI chizganingizni ko'rib yordam beradi.",
      ru: 'Ваша доска: ручка, формулы, циркуль, линейка, транспортир, многоугольники, координатная плоскость и графики функций. Используйте как черновик при решении — AI посмотрит на рисунок и поможет.',
      en: 'Your own board: pen, formulas, compass, ruler, protractor, polygons, a coordinate plane and function graphs. Use it as scratch paper — the AI can look at your drawing and help.',
    },
    steps: {
      uz: [
        "Yuqoridagi asboblar panelidan asbobni tanlang (sirkul, chizg'ich, formula …).",
        "«Formula» — LaTeX yoki oddiy yozuv bilan formula qo'shadi (masalan x^2 + 3x = 0).",
        "«AI'ga ko'rsat» — doskadagi chizma bo'yicha izoh yoki yordam so'rang.",
        'Doska avtomatik saqlanadi; PNG yoki PDF qilib yuklab olish mumkin.',
      ],
      ru: [
        'Выберите инструмент на панели сверху (циркуль, линейка, формула …).',
        '«Формула» — добавляет формулу в LaTeX или простой записью (например, x^2 + 3x = 0).',
        '«Показать AI» — попросите комментарий или помощь по рисунку.',
        'Доска сохраняется автоматически; можно скачать PNG или PDF.',
      ],
      en: [
        'Pick a tool on the toolbar (compass, ruler, formula …).',
        '“Formula” adds a formula in LaTeX or plain notation (e.g. x^2 + 3x = 0).',
        '“Show AI” asks for a comment or help on your drawing.',
        'The board saves automatically; download it as PNG or PDF.',
      ],
    },
  },
  {
    id: 'homework',
    icon: 'users',
    href: '/homework',
    title: {
      uz: "O'qituvchi guruhi va uy vazifalari",
      ru: 'Группа учителя и домашние задания',
      en: "Teacher's group and homework",
    },
    what: {
      uz: "Agar o'qituvchingiz yoki o'quv markazingiz OnlineMath'dan foydalansa, uning guruhiga qo'shilasiz. O'qituvchi uy vazifasi beradi, natijalaringizni ko'radi va jonli dars o'tadi.",
      ru: 'Если ваш учитель или учебный центр пользуется OnlineMath, вступите в его группу. Учитель задаёт домашние задания, видит результаты и проводит живые уроки.',
      en: 'If your teacher or learning center uses OnlineMath, join their group. The teacher gives homework, sees your results and runs live lessons.',
    },
    steps: {
      uz: [
        "O'qituvchidan guruh kodini oling (6 belgi).",
        "«Uy vazifalari» → kodni kiriting → «Qo'shilish».",
        "Vazifalar shu sahifada muddati bilan ko'rinadi — bajarib, topshiring.",
        "O'qituvchi jonli dars boshlasa, shu sahifada «Jonli darsga qo'shilish» tugmasi chiqadi.",
      ],
      ru: [
        'Получите у учителя код группы (6 символов).',
        '«Домашние задания» → введите код → «Вступить».',
        'Задания видны на этой странице со сроками — выполняйте и сдавайте.',
        'Когда учитель начинает живой урок, на этой странице появится «Присоединиться к уроку».',
      ],
      en: [
        'Get the group code (6 characters) from your teacher.',
        'Homework → enter the code → “Join”.',
        'Assignments with due dates appear on this page — do and submit them.',
        'When the teacher starts a live lesson, a “Join the live lesson” button appears on this page.',
      ],
    },
  },
  {
    id: 'review',
    icon: 'clipboard',
    href: '/homework',
    title: {
      uz: 'Darsdan keyingi uy vazifasi va tushunmagan joylar',
      ru: 'Домашнее задание после урока и непонятные места',
      en: 'Homework after a lesson and unclear spots',
    },
    what: {
      uz: "Har bir AI darsi oxirida sizga shu mavzu bo'yicha shaxsiy uy vazifasi beriladi (6 ta masala, osondan qiyinga). Darsda «Tushunmadim» bosgan joylaringiz va uy vazifasidagi xatolaringiz eslab qolinadi — keyingi darslar boshida ular yana chiqadi, toki tushunib olmaguningizcha.",
      ru: 'В конце каждого AI-урока вы получаете личное домашнее задание по теме (6 задач, от простых к сложным). Места, где вы нажали «Не понял», и ошибки в домашнем задании запоминаются — они снова появятся в начале следующих уроков, пока вы не разберётесь.',
      en: 'At the end of every AI lesson you get a personal homework on the topic (6 problems, easy to hard). The parts where you pressed “I don’t get it” and your homework mistakes are remembered — they come back at the start of the next lessons until you understand them.',
    },
    steps: {
      uz: [
        "Dars tugaganda «Uy vazifasini boshlash» tugmasini bosing (yoki keyinroq «Uy vazifalari» bo'limidan oching).",
        'Javoblarni yozib «Topshirish»ni bosing — natija va xato masalalarning yechimi darhol chiqadi.',
        "Keyingi dars boshida «O'tgan darslardan: tushunmagan joylar» kartasi chiqadi: masalani qayta yeching yoki darsning o'sha qismini qayta ko'ring.",
        "Tushunib olgach «Endi tushundim» bosing — band ro'yxatdan olinadi.",
      ],
      ru: [
        'Когда урок закончится, нажмите «Начать домашнее задание» (или откройте его позже в разделе «Домашние задания»).',
        'Введите ответы и нажмите «Сдать» — результат и решения задач с ошибками появятся сразу.',
        'В начале следующего урока появится карточка «Из прошлых уроков: что было непонятно»: решите задачу снова или пересмотрите эту часть урока.',
        'Когда разберётесь, нажмите «Теперь понятно» — пункт исчезнет из списка.',
      ],
      en: [
        'When the lesson ends, press “Start homework” (or open it later under “Homework”).',
        'Enter your answers and press “Submit” — your score and the solutions to the problems you missed appear right away.',
        'At the start of the next lesson the card “From earlier lessons: what was unclear” appears: solve the problem again or rewatch that part of the lesson.',
        'Once it makes sense, press “I get it now” — the item leaves the list.',
      ],
    },
    tip: {
      uz: "Ustozingiz guruhda bo'lsa, u ham guruh bo'yicha tushunilmagan mavzular ro'yxatini ko'radi va keyingi darsda muhokama qiladi.",
      ru: 'Если вы в группе учителя, он тоже видит список непонятных тем группы и разберёт их на следующем уроке.',
      en: 'If you are in a teacher’s group, the teacher also sees the group’s unclear topics and discusses them in the next class.',
    },
  },
  {
    id: 'schedule',
    icon: 'calendar',
    href: '/schedule',
    title: {
      uz: 'Jonli darslar jadvali',
      ru: 'Расписание живых занятий',
      en: 'Live lesson schedule',
    },
    what: {
      uz: "O'qituvchi bilan jonli darslar: individual (yakkama-yakka), kichik guruh (3–6 kishi) yoki guruh. Bo'sh vaqtni o'zingiz tanlab band qilasiz. Buning uchun shu turdagi obuna kerak.",
      ru: 'Живые занятия с учителем: индивидуально, в мини-группе (3–6 человек) или в группе. Свободное время выбираете сами. Нужна подписка соответствующего типа.',
      en: 'Live lessons with a teacher: one-to-one, a small group (3–6 people) or a group. You pick and book a free slot yourself. You need a subscription of that type.',
    },
    steps: {
      uz: [
        "«Jadval» → «Band qilish mumkin bo'lgan darslar» ro'yxatidan vaqtni tanlang → «Band qilish».",
        'Band qilingan darslar «Mening darslarim»da. Dars boshlanganda «Darsga kirish» tugmasi chiqadi.',
        "Rejangiz o'zgarsa, darsdan 12 soat oldin bekor qiling — dars hisobingizga qaytadi.",
        "Obunadagi qolgan darslar soni sahifaning yuqorisida ko'rinadi.",
      ],
      ru: [
        '«Расписание» → выберите время в списке доступных занятий → «Записаться».',
        'Ваши занятия — в «Мои занятия». Когда урок начнётся, появится «Войти на занятие».',
        'Планы изменились — отмените за 12 часов, и занятие вернётся на счёт.',
        'Сколько занятий осталось по подписке — видно вверху страницы.',
      ],
      en: [
        'Schedule → pick a time in “Lessons you can book” → “Book”.',
        'Your lessons are under “My lessons”. When the lesson starts, a “Join the lesson” button appears.',
        'Plans changed? Cancel at least 12 hours before — the lesson returns to your balance.',
        'Lessons left in your subscription are shown at the top of the page.',
      ],
    },
  },
  {
    id: 'plans',
    icon: 'card',
    href: '/plans',
    title: { uz: 'Obuna turlari', ru: 'Виды подписки', en: 'Subscription types' },
    what: {
      uz: "Mustaqil o'rganish bepul. AI darslar obunasi ko'proq AI so'rov va mock imtihon beradi. Guruh, kichik guruh va individual obunalarga oyiga ma'lum sondagi jonli darslar kiradi.",
      ru: 'Самостоятельное обучение бесплатно. Подписка «AI-уроки» даёт больше запросов к AI и пробников. В групповые, мини-групповые и индивидуальные подписки входит определённое число живых занятий в месяц.',
      en: 'Self-study is free. The AI lessons plan gives more AI requests and mock exams. Group, small-group and individual plans include a number of live lessons per month.',
    },
    steps: {
      uz: [
        "«Obuna» → kerakli turni tanlang → «Obuna bo'lish».",
        'Faol obunalar, amal qilish muddati va qolgan darslar shu sahifaning yuqorisida.',
        "Kunlik AI so'rovlar limiti «Profil» sahifasida ko'rinadi.",
      ],
      ru: [
        '«Подписка» → выберите тип → «Подписаться».',
        'Активные подписки, срок и оставшиеся занятия — вверху этой страницы.',
        'Дневной лимит запросов к AI — на странице «Профиль».',
      ],
      en: [
        'Plans → choose the type → “Subscribe”.',
        'Active subscriptions, validity and lessons left are at the top of that page.',
        'Your daily AI request limit is on the Profile page.',
      ],
    },
  },
  {
    id: 'profile',
    icon: 'user',
    href: '/profile',
    title: { uz: 'Profil va sozlamalar', ru: 'Профиль и настройки', en: 'Profile and settings' },
    what: {
      uz: "Til (o'zbek, rus, ingliz), tungi rejim, kunlik AI limitingiz va tarifingiz. Interfeys tili o'zgarganda darslar ham shu tilda tayyorlanadi.",
      ru: 'Язык (узбекский, русский, английский), тёмная тема, дневной лимит AI и ваш тариф. При смене языка уроки тоже готовятся на этом языке.',
      en: 'Language (Uzbek, Russian, English), dark mode, your daily AI limit and plan. When you switch the language, lessons are prepared in that language too.',
    },
    steps: {
      uz: [
        "Yuqoridagi til menyusidan tilni almashtiring — hamma narsa shu tilga o'tadi.",
        "🌙 tugmasi — tungi rejim (kechqurun ko'zni charchatmaydi).",
        "Ota-onangiz farzand hisobini o'z hisobiga ulasa, ular haftalik hisobotni ko'radi.",
      ],
      ru: [
        'Меняйте язык в меню сверху — всё переключится на него.',
        'Кнопка 🌙 — тёмная тема (вечером глаза меньше устают).',
        'Если родители привяжут ваш аккаунт к своему, они будут видеть еженедельный отчёт.',
      ],
      en: [
        'Switch the language in the menu at the top — everything switches to it.',
        'The 🌙 button is dark mode (easier on the eyes in the evening).',
        'If your parents link your account to theirs, they see a weekly report.',
      ],
    },
  },
];
