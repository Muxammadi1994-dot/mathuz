/**
 * Role guides (in-app help) for teachers, learning centres, parents and administrators.
 * The student guide lives in ./guide.ts; /guide shows the guide of the viewer's role and links to the others.
 */
import { GUIDE_INTRO, GUIDE_SECTIONS, type GuideSection, type L, type LList } from './guide';

export type GuideRole = 'student' | 'teacher' | 'center' | 'parent' | 'admin';
export const GUIDE_ROLES: GuideRole[] = ['student', 'teacher', 'center', 'parent', 'admin'];

export interface RoleGuide {
  title: L;
  lead: L;
  week: { title: L; items: LList };
  sections: GuideSection[];
}

const s = (uz: string, ru: string, en: string): L => ({ uz, ru, en });
const list = (uz: string[], ru: string[], en: string[]): LList => ({ uz, ru, en });

const TEACHER: GuideSection[] = [
  {
    id: 't-groups',
    icon: 'users',
    href: '/teacher',
    title: s(
      "Guruhlar va o'quvchilarni qo'shish",
      'Группы и добавление учеников',
      'Groups and adding students',
    ),
    what: s(
      "Guruh — sizning sinfingiz yoki o'quv guruhingiz. Har guruhning yo'nalishi (masalan, Milliy sertifikat yoki 7-sinf) va taklif kodi bor. O'quvchilar kod yoki havola orqali o'zlari qo'shiladi.",
      'Группа — ваш класс или учебная группа. У каждой группы есть направление (например, Национальный сертификат или 7 класс) и код приглашения. Ученики присоединяются сами по коду или ссылке.',
      'A group is your class or study group. Each group has a track (e.g. National Certificate or Grade 7) and an invite code. Students join by themselves with the code or link.',
    ),
    steps: list(
      [
        "«Guruhlar» → «Guruh yaratish»: nom va yo'nalishni kiriting.",
        "Guruh kartasidagi kod yoki «Taklif havolasi»ni o'quvchilarga yuboring (Telegram, SMS).",
        "O'quvchi ro'yxatdan o'tib, «Uy vazifalari» sahifasida kodni kiritadi yoki havolani ochadi — u guruhingizda paydo bo'ladi.",
        "Guruhni ochsangiz: o'quvchilar ro'yxati, har birining natijalari va guruhdagi eng qiyin ko'nikmalar ko'rinadi.",
      ],
      [
        '«Группы» → «Создать группу»: введите название и направление.',
        'Отправьте ученикам код или «Ссылку-приглашение» с карточки группы (Telegram, SMS).',
        'Ученик регистрируется и вводит код на странице «Домашние задания» или открывает ссылку — он появится в вашей группе.',
        'Откройте группу: список учеников, результаты каждого и самые трудные навыки группы.',
      ],
      [
        '“Groups” → “Create group”: enter a name and a track.',
        'Send students the code or the “Invite link” from the group card (Telegram, SMS).',
        'The student registers and enters the code on the “Homework” page or opens the link — they appear in your group.',
        'Open a group to see the student list, everyone’s results and the hardest skills in the group.',
      ],
    ),
    tip: s(
      "«Eng qiyin ko'nikmalar» ro'yxati keyingi darsni nimadan boshlashni aytib beradi. O'quvchi ismini bossangiz — uning sahifasi: tushunchalar bo'yicha o'zlashtirish, uy vazifalari, darslar va tushunmagan joylari.",
      'Список «Самые трудные навыки» подскажет, с чего начать следующий урок. Нажмите на имя ученика — откроется его страница: освоение понятий, домашние задания, уроки и непонятые места.',
      'The “Hardest skills” list tells you what to start the next lesson with. Click a student’s name for their page: mastery by concept, homework, lessons and what is still unclear.',
    ),
  },
  {
    id: 't-homework',
    icon: 'clipboard',
    href: '/teacher',
    title: s(
      'Uy vazifasi berish va tekshirish',
      'Домашние задания: выдача и проверка',
      'Giving and checking homework',
    ),
    what: s(
      "Uy vazifasi bir necha bosishda beriladi va avtomatik tekshiriladi: har savolning yechimi va maslahatlari bor, javoblar SymPy bilan tekshiriladi. Siz faqat natijalarni ko'rasiz.",
      'Домашнее задание выдаётся в несколько кликов и проверяется автоматически: у каждого вопроса есть решение и подсказки, ответы проверяются SymPy. Вы видите только результаты.',
      'Homework takes a few clicks and is checked automatically: every question has a solution and hints, answers are checked with SymPy. You only look at the results.',
    ),
    steps: list(
      [
        'Guruhni oching → «Yangi uy vazifasi».',
        "Ko'nikmani (mavzuni), savollar sonini, qiyinlikni va muddatni tanlang.",
        'Manba: «Savollar bazasidan» (bepul, darhol) yoki «AI yaratadi» (yangi, takrorlanmaydigan savollar).',
        "«Avval AI ustoz darsini ko'rish» belgisini qo'ysangiz, o'quvchi vazifadan oldin shu mavzu darsini ochadi.",
        "«Natijalar» jadvalida har o'quvchining foizi; bajarmaganlar «—» bilan ko'rinadi.",
        "«Keyingi darsda muhokama qilish uchun» kartasi: o'quvchilar «Tushunmadim» bosgan dars qismlari va xato qilgan mavzular — darsni shulardan boshlang.",
      ],
      [
        'Откройте группу → «Новое домашнее задание».',
        'Выберите навык (тему), число вопросов, сложность и срок.',
        'Источник: «Из базы вопросов» (бесплатно, сразу) или «Создаст AI» (новые, неповторяющиеся вопросы).',
        'Отметьте «Сначала посмотреть урок AI-учителя» — ученик перед заданием откроет урок по этой теме.',
        'В таблице «Результаты» — процент каждого ученика; не сдавшие отмечены «—».',
        'Карточка «Обсудить на следующем уроке»: части уроков, где ученики нажали «Не понял», и темы с ошибками — начните урок с них.',
      ],
      [
        'Open the group → “New homework”.',
        'Choose the skill (topic), number of questions, difficulty and due date.',
        'Source: “From the question bank” (free, instant) or “AI creates” (new, non-repeating questions).',
        'Tick “Watch the AI-teacher lesson first” and the student opens the topic lesson before the homework.',
        'The “Results” table shows each student’s score; those who have not submitted show “—”.',
        'The “To discuss in the next class” card lists lesson parts students marked “I don’t get it” and topics with mistakes — start the next class with them.',
      ],
    ),
  },
  {
    id: 't-schedule',
    icon: 'calendar',
    href: '/teacher/schedule',
    title: s('Dars jadvali va davomat', 'Расписание и посещаемость', 'Schedule and attendance'),
    what: s(
      "Jadvalda guruh darslari va ochiq (individual yoki kichik guruh) darslarni rejalashtirasiz. Ochiq darslarni obunasi bor o'quvchilar o'zlari band qiladi.",
      'В расписании вы планируете уроки групп и открытые (индивидуальные или мини-групповые) уроки. Открытые уроки ученики с подпиской бронируют сами.',
      'In the schedule you plan group lessons and open (one-to-one or small-group) lessons. Students with a subscription book open lessons themselves.',
    ),
    steps: list(
      [
        "«Jadval» → «Yangi dars»: sana va vaqt, davomiyligi, turi, o'rinlar soni.",
        "Guruhni tanlasangiz — guruh darsi; «ochiq dars» qoldirsangiz — o'quvchilar band qiladi.",
        "Dastur va mavzuni ko'rsating — o'quvchi nimaga tayyorlanib kelishini biladi.",
        'Dars vaqtida «Jonli darsni boshlash»; darsdan keyin davomatni belgilab «Davomatni saqlash».',
      ],
      [
        '«Расписание» → «Новый урок»: дата и время, длительность, тип, число мест.',
        'Выберете группу — урок группы; оставите «открытый урок» — ученики забронируют.',
        'Укажите программу и тему — ученик будет знать, к чему готовиться.',
        'Во время урока — «Начать живой урок»; после — отметьте посещаемость и «Сохранить».',
      ],
      [
        '“Schedule” → “New lesson”: date and time, duration, type, seats.',
        'Pick a group for a group lesson, or leave “open lesson” so students can book it.',
        'Set the program and topic so students know what to prepare.',
        'At lesson time press “Start live lesson”; afterwards mark attendance and “Save attendance”.',
      ],
    ),
    tip: s(
      "O'quvchi darsni 12 soatdan oldin bekor qilsa, dars uning hisobiga qaytadi.",
      'Если ученик отменит урок более чем за 12 часов, урок вернётся на его счёт.',
      'If a student cancels more than 12 hours ahead, the lesson returns to their balance.',
    ),
  },
  {
    id: 't-live',
    icon: 'presentation',
    href: '/teacher', // a live lesson is started from a group page
    title: s(
      'Jonli dars va umumiy doska',
      'Живой урок и общая доска',
      'Live lesson and shared board',
    ),
    what: s(
      "Jonli dars — hamma bir vaqtda ko'radigan umumiy doska (video/ovoz sozlangan bo'lsa — video ham). Siz yozasiz, o'quvchilar ko'radi; xohlasangiz ularga ham yozishga ruxsat berasiz.",
      'Живой урок — общая доска, которую все видят одновременно (и видео, если оно настроено). Вы пишете, ученики видят; при желании разрешите писать и им.',
      'A live lesson is a shared board everyone sees at the same time (plus video when configured). You write, students watch; you can let them write too.',
    ),
    steps: list(
      [
        'Jadvaldagi darsdan «Jonli darsni boshlash» yoki «Jonli dars» → mavzu → boshlash.',
        "«O'quvchilar chizishi mumkin» — doskani o'quvchiga berish; qayta bosilsa faqat siz yozasiz.",
        "«AI yordamchi» → «Tezkor misol yaratish» → «Doskaga qo'yish»: mavzu bo'yicha tayyor misol doskaga tushadi.",
        '«Yozib olish» — darsni saqlash; oxirida «Darsni yakunlash».',
      ],
      [
        'Из урока в расписании — «Начать живой урок» или «Живой урок» → тема → начать.',
        '«Ученики могут рисовать» — передать доску ученикам; повторное нажатие — пишете только вы.',
        '«AI-помощник» → «Быстрый пример» → «На доску»: готовый пример по теме появится на доске.',
        '«Запись» — сохранить урок; в конце — «Завершить урок».',
      ],
      [
        'From a scheduled lesson press “Start live lesson”, or “Live lesson” → topic → start.',
        '“Students can draw” hands the board to students; press again so only you write.',
        '“AI assistant” → “Quick example” → “Put on board”: a ready example for the topic appears on the board.',
        '“Record” saves the lesson; finish with “End lesson”.',
      ],
    ),
  },
  {
    id: 't-board',
    icon: 'pen',
    href: '/board',
    title: s(
      'Elektron doska va AI darslar',
      'Электронная доска и AI-уроки',
      'Digital board and AI lessons',
    ),
    what: s(
      'Shaxsiy doskalarda dars tayyorlaysiz (sahifalar, formulalar, chizmalar, PDF/PNG eksport). Tizimdagi AI ustoz darslarini ham sinfda ekranga chiqarib ishlatishingiz mumkin.',
      'На личных досках вы готовите уроки (страницы, формулы, чертежи, экспорт PDF/PNG). Уроки AI-учителя из системы можно показывать классу на экране.',
      'Prepare lessons on your own boards (pages, formulas, drawings, PDF/PNG export). You can also show the system’s AI-teacher lessons to your class on screen.',
    ),
    steps: list(
      [
        "«Doska» → «Yangi doska»; «Formula» tugmasi bilan LaTeX formula qo'shing.",
        "Tayyor doskani PDF qilib o'quvchilarga yuboring.",
        "Mavzu xaritasidan istalgan mavzuni «Doskada» ochib, AI ustoz darsini sinfga ko'rsating (to'liq ekran tugmasi bor).",
      ],
      [
        '«Доска» → «Новая доска»; кнопка «Формула» добавляет LaTeX-формулу.',
        'Готовую доску отправьте ученикам в PDF.',
        'Откройте любую тему на карте «На доске» и покажите классу урок AI-учителя (есть полноэкранный режим).',
      ],
      [
        '“Board” → “New board”; the “Formula” button adds a LaTeX formula.',
        'Send the finished board to students as a PDF.',
        'Open any topic on the map “On the board” and show the AI-teacher lesson to the class (there is a full-screen button).',
      ],
    ),
  },
  {
    id: 't-earnings',
    icon: 'wallet',
    href: '/teacher/earnings',
    title: s('Hisobim: dars haqi', 'Мой счёт: оплата уроков', 'My earnings: lesson pay'),
    what: s(
      "Siz platformaning ustozisiz: o'tgan har bir dars uchun stavka bo'yicha haq olasiz. «Hisobim» sahifasida oy bo'yicha darslaringiz, hisoblangan va to'langan summa ko'rinadi.",
      'Вы учитель платформы: за каждый проведённый урок получаете оплату по ставке. На странице «Мой счёт» видны ваши уроки за месяц, начисленная и выплаченная сумма.',
      'You teach for the platform and are paid at your rate for every lesson you held. “My earnings” shows your lessons by month and the amounts earned and paid.',
    ),
    steps: list(
      [
        "Dars «o'tilgan» hisoblanishi uchun: darsni platformada «Jonli darsni boshlash» orqali o'ting va oxirida davomatni saqlang.",
        "Kamida bitta o'quvchi qatnashgan dars hisoblanadi; davomat belgilanmagan dars hisoblanmaydi.",
        "Ogohlantirishlar (kechikish, qisqa dars, kech bekor qilish) admin ko'radi — ularni oldini oling.",
        "Admin to'lovni belgilagach, dars «to'langan» bo'ladi va uni o'zgartirib bo'lmaydi.",
      ],
      [
        'Чтобы урок засчитался: проводите его на платформе через «Начать живой урок» и в конце сохраните посещаемость.',
        'Засчитывается урок, на который пришёл хотя бы один ученик; урок без отметки посещаемости не засчитывается.',
        'Замечания (опоздание, короткий урок, поздняя отмена) видит администратор — не допускайте их.',
        'После того как администратор отметит выплату, урок становится «оплаченным» и изменить его нельзя.',
      ],
      [
        'For a lesson to count: teach it on the platform with “Start live lesson” and save attendance at the end.',
        'A lesson counts when at least one student was present; a lesson without attendance does not count.',
        'Warnings (late start, short lesson, late cancellation) are visible to the admin — avoid them.',
        'Once the admin records the payment, the lesson is “paid” and can no longer be changed.',
      ],
    ),
    tip: s(
      "Davomatni har dars oxirida darhol belgilang: bir kundan keyin dars ogohlantirish bilan ko'rinadi. Profilda Telegram'ni ulasangiz, dars boshlanishidan bir soat oldin va davomat belgilanmagan dars haqida eslatma keladi.",
      'Отмечайте посещаемость сразу в конце урока: через сутки урок отмечается замечанием. Подключите Telegram в профиле — придёт напоминание за час до урока и о неотмеченной посещаемости.',
      'Mark attendance right at the end of each lesson: after a day the lesson is flagged. Connect Telegram in your profile for a reminder an hour before each lesson and about unmarked attendance.',
    ),
  },
  {
    id: 't-attestation',
    icon: 'award',
    href: '/attestatsiya',
    title: s(
      "O'z attestatsiyangizga tayyorgarlik",
      'Подготовка к своей аттестации',
      'Preparing for your own attestation',
    ),
    what: s(
      "«Attestatsiya» sahifasida matematika o'qituvchilarining malaka sinovi uchun hamma narsa bir joyda: o'tgan yillarda tushgan savollar yechimi bilan, 21 ta mavzu bo'yicha nazariya va mashqlar, 50 savollik sinov imtihoni va shaxsiy reja.",
      'На странице «Аттестация» собрано всё для квалификационного испытания учителей математики: вопросы прошлых лет с решениями, теория и упражнения по 21 теме, пробный экзамен из 50 вопросов и личный план.',
      'The “Attestation” page has everything for the qualification test of maths teachers: past questions with solutions, theory and practice on 21 topics, a 50-question mock exam and a personal plan.',
    ),
    steps: list(
      [
        "Avval sinov imtihonini topshiring: 50 savol, 120 daqiqa, 100 ball. Natija qaysi mavzular zaifligini ko'rsatadi.",
        '«Mavzular tahlili» jadvalidan mavzuni oching: nazariya, yechilgan misollar, keyin «Mashq».',
        "«Tushgan savollar arxivi»da sessiyani tanlang. Avval o'zingiz yeching, keyin yechimni oching.",
        'Shaxsiy reja sinovgacha qolgan haftalarni taqsimlaydi va siz mashq qilganingiz sari yangilanadi.',
      ],
      [
        'Сначала пройдите пробный экзамен: 50 вопросов, 120 минут, 100 баллов. Результат покажет слабые темы.',
        'В таблице «Анализ тем» откройте тему: теория, решённые примеры, затем «Упражнения».',
        'В «Архиве вопросов прошлых лет» выберите сессию. Сначала решите сами, потом откройте решение.',
        'Личный план распределяет недели, оставшиеся до испытания, и обновляется по мере занятий.',
      ],
      [
        'Take a mock exam first: 50 questions, 120 minutes, 100 points. The result shows your weak topics.',
        'Open a topic from the “Topic analysis” table: theory, worked examples, then “Practice”.',
        'Choose a session in the “Archive of past questions”. Try each question yourself before opening the solution.',
        'The personal plan splits the weeks left before the test and updates as you practise.',
      ],
    ),
    tip: s(
      "«Tushgan savollardan sinov» matematika qismini faqat o'tgan sessiyalar savollaridan tuzadi: sinovdan bir oy oldin shundan foydalaning.",
      '«Пробный из прошлых вопросов» собирает математическую часть только из вопросов прошлых сессий: используйте его за месяц до испытания.',
      '“Mock from past questions” builds the mathematics part from past sessions only: use it in the last month.',
    ),
  },
  {
    id: 't-sat',
    icon: 'globe',
    href: '/sat',
    title: s(
      'SAT Math: ustama uchun sertifikat',
      'SAT Math: сертификат для надбавки',
      'SAT Math: a certificate for the salary supplement',
    ),
    what: s(
      "Ustama uchun Digital SAT matematika bo'limidan 750 ball kerak. «SAT» sahifasi ingliz tilini kam biladigan ustozga ham mo'ljallangan: savol inglizcha turadi, notanish atamani bossangiz ma'nosi chiqadi.",
      'Для надбавки нужно 750 баллов в разделе математики Digital SAT. Страница «SAT» рассчитана и на тех, кто почти не знает английского: вопрос на английском, а незнакомый термин открывается нажатием.',
      'The supplement needs 750 points in the Digital SAT maths section. The “SAT” page also suits teachers with little English: the question stays in English and a tap shows what a term means.',
    ),
    steps: list(
      [
        'Maqsad ball, imtihon sanasi va kunlik vaqtingizni kiriting: tizim kunma-kun reja tuzadi.',
        "Har kuni «SAT lug'ati»dan takrorlang va «Savolni o'qish» mashqini bajaring.",
        "Zaif mavzularni mashq qiling. Tarjima tugmasidan borgan sari kamroq foydalaning: imtihonda u bo'lmaydi.",
        "Haftada bir marta to'liq mock topshiring va xatolar sababini ko'rib chiqing.",
      ],
      [
        'Укажите целевой балл, дату экзамена и время в день: система составит план по дням.',
        'Каждый день повторяйте «Словарь SAT» и делайте упражнение «Чтение условия».',
        'Тренируйте слабые темы. Кнопкой перевода пользуйтесь всё реже: на экзамене её не будет.',
        'Раз в неделю проходите полный пробный тест и разбирайте причины ошибок.',
      ],
      [
        'Enter your target score, exam date and minutes per day: the system builds a day-by-day plan.',
        'Every day review the “SAT vocabulary” and do “Reading the question”.',
        'Practise weak topics. Use the translation button less and less: the exam does not have it.',
        'Take a full mock once a week and go through the causes of your mistakes.',
      ],
    ),
    tip: s(
      "750 ball 44 savoldan taxminan 2 tadan ko'p xato qilmaslikni bildiradi. Tezlikdan oldin xatosizlikni o'rganing.",
      '750 баллов означают примерно не больше 2 ошибок в 44 вопросах. Сначала учитесь решать без ошибок, потом быстро.',
      'A score of 750 means about 2 mistakes at most in 44 questions. Learn accuracy before speed.',
    ),
  },
];

const CENTER: GuideSection[] = [
  {
    id: 'c-org',
    icon: 'library',
    href: '/teacher',
    title: s("O'quv markazini ochish", 'Создание учебного центра', 'Setting up a learning centre'),
    what: s(
      "O'quv markazi hisobi o'qituvchi imkoniyatlarining hammasiga ega, qo'shimcha ravishda markaz (tashkilot) yaratadi: markazning guruhlari va o'qituvchilari bitta joyda ko'rinadi.",
      'Аккаунт учебного центра умеет всё, что учитель, и дополнительно создаёт центр (организацию): группы и учителя центра видны в одном месте.',
      'A learning-centre account can do everything a teacher can and also creates a centre (organisation): the centre’s groups and teachers are in one place.',
    ),
    steps: list(
      [
        "Ro'yxatdan o'tishda «O'quv markazi» rolini tanlang.",
        '«Guruhlar» sahifasida «Markaz nomi» → «Markaz yaratish».',
        "Guruh yaratishda markazni tanlang — guruh markazga tegishli bo'ladi.",
        "Jadvalda markaz darslarini rejalashtiring; tariflar va to'lovlar bo'yicha administrator bilan bog'laning.",
      ],
      [
        'При регистрации выберите роль «Учебный центр».',
        'На странице «Группы» — «Название центра» → «Создать центр».',
        'При создании группы выберите центр — группа будет принадлежать центру.',
        'Планируйте уроки центра в расписании; по тарифам и оплате обращайтесь к администратору.',
      ],
      [
        'Choose the “Learning centre” role when registering.',
        'On the “Groups” page: “Centre name” → “Create centre”.',
        'When creating a group, pick the centre — the group belongs to the centre.',
        'Plan the centre’s lessons in the schedule; contact the administrator about plans and payments.',
      ],
    ),
  },
  ...TEACHER,
];

const PARENT: GuideSection[] = [
  {
    id: 'p-child',
    icon: 'users',
    href: '/parent',
    title: s("Farzandni qo'shish", 'Добавление ребёнка', 'Adding your child'),
    what: s(
      "Farzandingiz uchun hisob yaratasiz — 13 yoshgacha bolalarga email kerak emas: login va parol o'ylab topasiz, bola shular bilan kiradi. Uning natijalari sizning sahifangizda ko'rinadi.",
      'Вы создаёте аккаунт ребёнку — детям до 13 лет email не нужен: придумайте логин и пароль, ребёнок входит с ними. Его результаты видны на вашей странице.',
      'You create an account for your child — children under 13 need no email: choose a login and password and the child signs in with them. Their results appear on your page.',
    ),
    steps: list(
      [
        "«Farzandlarim» → «Farzand qo'shish».",
        "Ism, login, parol, tug'ilgan yil, sinf va yo'nalishni kiriting → «Qo'shish».",
        'Login va parolni farzandingizga bering; u «Kirish» sahifasida login bilan kiradi.',
      ],
      [
        '«Мои дети» → «Добавить ребёнка».',
        'Введите имя, логин, пароль, год рождения, класс и направление → «Добавить».',
        'Дайте логин и пароль ребёнку; он входит на странице «Вход» по логину.',
      ],
      [
        '“My children” → “Add child”.',
        'Enter name, login, password, birth year, grade and track → “Add”.',
        'Give the login and password to your child; they sign in on the “Sign in” page with the login.',
      ],
    ),
    tip: s(
      "Bola o'zini tanishtiruvchi qisqa diagnostikadan o'tsa, tizim unga mos reja tuzadi.",
      'Пусть ребёнок пройдёт короткую диагностику — система составит подходящий план.',
      'Have your child take the short diagnostic — the system then builds a suitable plan.',
    ),
  },
  {
    id: 'p-report',
    icon: 'target',
    href: '/parent',
    title: s('Haftalik hisobot', 'Еженедельный отчёт', 'Weekly report'),
    what: s(
      "Har farzand uchun haftalik hisobot: nechta kun shug'ullangani, nechta savol yechgani va to'g'riligi, o'qishga sarflangan vaqt, o'zlashtirilgan ko'nikmalar, oxirgi mock imtihon bali, kuchli va zaif tomonlari.",
      'Для каждого ребёнка — еженедельный отчёт: сколько дней занимался, сколько вопросов решил и точность, время учёбы, освоенные навыки, балл последнего пробного экзамена, сильные и слабые стороны.',
      'A weekly report for each child: days active, questions solved and accuracy, study time, skills mastered, latest mock-exam score, strengths and weak spots.',
    ),
    steps: list(
      [
        '«Farzandlarim» → farzand kartasidagi «Haftalik hisobot».',
        "«E'tibor berish kerak» bo'limi — uyda birga takrorlash uchun mavzular.",
        "Hisobot tilini o'zgartirish mumkin (o'zbek, rus, ingliz).",
      ],
      [
        '«Мои дети» → «Еженедельный отчёт» на карточке ребёнка.',
        'Раздел «Обратить внимание» — темы, которые стоит повторить дома вместе.',
        'Язык отчёта можно сменить (узбекский, русский, английский).',
      ],
      [
        '“My children” → “Weekly report” on the child’s card.',
        'The “Needs attention” section lists topics worth reviewing together at home.',
        'You can change the report language (Uzbek, Russian, English).',
      ],
    ),
    tip: s(
      "Kuniga 15–20 daqiqa muntazam shug'ullanish haftada bir marta ko'p o'tirishdan foydaliroq.",
      'Регулярные 15–20 минут в день полезнее, чем много раз в неделю.',
      'A steady 15–20 minutes a day beats one long session a week.',
    ),
  },
  {
    id: 'p-plans',
    icon: 'card',
    href: '/plans',
    title: s('Obuna va darslar', 'Подписка и уроки', 'Subscription and lessons'),
    what: s(
      "Bepul tarifda bazadagi nazariya, misollar, mashqlar va «namuna» darslar ochiq. Obuna AI ustoz darslarini (to'liq yoki chuqur), AI repetitorni va o'qituvchi bilan jonli darslarni ochadi.",
      'На бесплатном тарифе доступны теория, примеры, упражнения и «образцовые» уроки. Подписка открывает уроки AI-учителя (полные или углублённые), AI-репетитора и живые уроки с учителем.',
      'The free plan includes the theory, examples, exercises and “showcase” lessons. A subscription unlocks AI-teacher lessons (full or deep), the AI tutor and live lessons with a teacher.',
    ),
    steps: list(
      [
        '«Tariflar» sahifasida tariflarni va har birida dars darajasini solishtiring.',
        "Farzandingizni tanlang va kerakli tarifda «Obuna bo'lish»ni bosing.",
        "Payme yoki Click tugmasi bo'lsa, o'sha orqali to'lang — obuna darhol yoqiladi. Kartaga o'tkazsangiz, chekni administratorga yuboring — tekshirilgach yoqiladi.",
        "Obuna holati va qolgan darslar shu sahifada ko'rinadi; jonli darslarni farzandingiz jadvaldan band qiladi.",
      ],
      [
        'На странице «Тарифы» сравните тарифы и уровень уроков в каждом.',
        'Выберите ребёнка и нажмите «Подписаться» на нужном тарифе.',
        'Если есть кнопка Payme или Click, оплатите через неё — подписка включится сразу. При переводе на карту отправьте чек администратору — подписка включится после проверки.',
        'Статус подписки и оставшиеся уроки видны на этой же странице; живые уроки ребёнок бронирует в расписании.',
      ],
      [
        'On the “Plans” page compare plans and the lesson level in each.',
        'Choose the child and press “Subscribe” on the plan you need.',
        'If there is a Payme or Click button, pay with it — the plan turns on at once. For a card transfer, send the receipt to the administrator — the plan turns on once it is checked.',
        'Subscription status and remaining lessons are shown on the same page; your child books live lessons in the schedule.',
      ],
    ),
  },
];

const ADMIN: GuideSection[] = [
  {
    id: 'a-kb',
    icon: 'network',
    href: '/admin/kb',
    title: s('Bilim bazasi', 'База знаний', 'Knowledge base'),
    what: s(
      "Hamma dasturlar (maktab, Milliy sertifikat, EGE, SAT…) bitta umumiy bilim bazasidan yig'iladi. Har tushunchada nazariya, ishlangan misollar, savollar, metodika va «oldin nimani bilish kerak» bog'liqliklari bor.",
      'Все программы (школа, Национальный сертификат, ЕГЭ, SAT…) собираются из одной общей базы знаний. У каждого понятия есть теория, разобранные примеры, вопросы, методика и связи «что нужно знать раньше».',
      'All programs (school, National Certificate, EGE, SAT…) are assembled from one shared knowledge base. Every concept has theory, worked examples, questions, methodology and “what you need to know first” links.',
    ),
    steps: list(
      [
        "«Bilim bazasi»: qidiruv va filtr (soha, sinf, holat); jadvalda savollar soni ko'rinadi.",
        "Tushunchani oching → «Tahrirlash»: nom, muqobil nomlar, sinflar, holat (qoralama/ko'rib chiqish/nashr).",
        "«Talab qo'shish» — oldingi tushunchani bog'lash; sikl hosil bo'lsa tizim ogohlantiradi.",
        "Bo'sh tushuncha uchun «AI bilan to'ldirish» (nazariya, misollar, mashqlar) — natija ko'rib chiqishga tushadi.",
      ],
      [
        '«База знаний»: поиск и фильтры (область, класс, статус); в таблице видно число вопросов.',
        'Откройте понятие → «Редактировать»: название, синонимы, классы, статус (черновик/проверка/опубликовано).',
        '«Добавить требование» — связать предыдущее понятие; при цикле система предупредит.',
        'Для пустого понятия — «Заполнить с AI» (теория, примеры, упражнения); результат попадает на проверку.',
      ],
      [
        '“Knowledge base”: search and filters (area, grade, status); the table shows question counts.',
        'Open a concept → “Edit”: name, aliases, grades, status (draft/review/published).',
        '“Add prerequisite” links an earlier concept; the system warns about cycles.',
        'For an empty concept use “Fill with AI” (theory, examples, exercises); the result goes to review.',
      ],
    ),
    tip: s(
      "Maktab mavzularining asosiy nazariyasi, misollari va savollari tayyor (AI'siz). AI'ni faqat yangi qo'shilgan tushunchalar uchun ishlating.",
      'Основная теория, примеры и вопросы школьных тем уже готовы (без AI). Используйте AI только для новых понятий.',
      'Core theory, examples and questions for school topics are already in place (no AI). Use AI only for newly added concepts.',
    ),
  },
  {
    id: 'a-review',
    icon: 'file',
    href: '/admin',
    title: s('Kontentni tasdiqlash', 'Проверка контента', 'Content review'),
    what: s(
      'AI yozgan yoki kitobdan olingan savollar avval navbatga tushadi. «Avto-tekshirilgan» — javobini SymPy qayta hisoblagan savollar.',
      'Вопросы, написанные AI или взятые из книг, сначала попадают в очередь. «Автопроверено» — вопросы, ответ которых пересчитал SymPy.',
      'Questions written by AI or taken from books go to a queue first. “Auto-verified” means SymPy recomputed the answer.',
    ),
    steps: list(
      [
        "«Kontent» sahifasida savol, javob va yechimni o'qing.",
        "«Tasdiqlash» — savol o'quvchilarga chiqadi; «Rad etish» — chiqmaydi.",
      ],
      [
        'На странице «Контент» прочитайте вопрос, ответ и решение.',
        '«Одобрить» — вопрос увидят ученики; «Отклонить» — нет.',
      ],
      [
        'On the “Content” page read the question, answer and solution.',
        '“Approve” shows it to students; “Reject” hides it.',
      ],
    ),
  },
  {
    id: 'a-lessons',
    icon: 'presentation',
    href: '/admin/lessons',
    title: s('AI ustoz darslari', 'Уроки AI-учителя', 'AI-teacher lessons'),
    what: s(
      "Har mavzu darsi bir marta yoziladi (reja → segmentlar → tekshiruv) va keyin hammaga keshdan, bepul beriladi. Bu yerda darslarni ko'rasiz, LaTeX muharririda tuzatasiz, qayta yozdirasiz va «namuna» qilasiz.",
      'Урок по теме пишется один раз (план → сегменты → проверка) и затем выдаётся всем из кэша бесплатно. Здесь вы просматриваете уроки, правите в LaTeX-редакторе, переписываете и делаете «образцом».',
      'Each topic lesson is written once (plan → segments → check) and then served to everyone from cache for free. Here you review lessons, fix them in the LaTeX editor, rewrite them and mark them as “showcase”.',
    ),
    steps: list(
      [
        "«Darslar» ro'yxati: mavzu, daraja (to'liq/chuqur), hajmi va tekshiruv izohlari.",
        "«Tahrirlash» — LaTeX muharriri: chapda matn, o'ngda jonli ko'rinish; saqlang.",
        "«Qayta yozish» — yangi versiya yoziladi, eskisi tayyor bo'lguncha ko'rinib turadi.",
        "«Namuna qilish» — bu dars bepul tarifda ham to'liq ochiladi (yuqori obunalar reklamasi).",
      ],
      [
        'Список «Уроки»: тема, уровень (полный/углублённый), объём и замечания проверки.',
        '«Редактировать» — LaTeX-редактор: слева текст, справа живой просмотр; сохраните.',
        '«Переписать» — пишется новая версия, старая видна, пока новая не готова.',
        '«Сделать образцом» — урок полностью открыт даже на бесплатном тарифе (реклама подписок).',
      ],
      [
        'The “Lessons” list: topic, level (full/deep), size and check notes.',
        '“Edit” opens the LaTeX editor: text on the left, live preview on the right; save.',
        '“Rewrite” writes a new version; the old one stays visible until it is ready.',
        '“Make showcase” opens the lesson in full even on the free plan (an advert for paid plans).',
      ],
    ),
  },
  {
    id: 'a-books',
    icon: 'book',
    href: '/admin/books',
    title: s('Kitoblar va kurslar', 'Книги и курсы', 'Books and courses'),
    what: s(
      "Darslik PDF'ini yuklasangiz, tizim mundarijani topadi, darslarni bilim bazasiga bog'laydi va kitob mavzularni qanday tushuntirishini (metodika) o'rganadi. Kitob rejasidan kurs yaratiladi.",
      'Загрузите PDF учебника — система найдёт оглавление, свяжет уроки с базой знаний и изучит, как книга объясняет темы (методика). Из плана книги создаётся курс.',
      'Upload a textbook PDF — the system finds the table of contents, links lessons to the knowledge base and learns how the book explains topics (methodology). A course is created from the book’s plan.',
    ),
    steps: list(
      [
        '«Kitoblar» → «Darslik yuklash»: PDF, nom, sinf, til.',
        "Tahlildan so'ng «Dars rejasi»ni tekshiring; kerak bo'lsa «Qayta tahlil» yoki «Bazaga qayta bog'lash».",
        "«Shu reja bo'yicha kurs yaratish» → «Kurslar»da rejani tahrirlang (har qatorda bitta dars).",
        "«Darslarni oldindan yozish» — kurs darslari oldindan tayyorlanadi; so'ng «Nashr qilish».",
      ],
      [
        '«Книги» → «Загрузить учебник»: PDF, название, класс, язык.',
        'После анализа проверьте «План уроков»; при необходимости «Повторный анализ» или «Заново связать с базой».',
        '«Создать курс по этому плану» → в «Курсах» правьте план (одна строка — один урок).',
        '«Заранее написать уроки» — уроки курса готовятся заранее; затем «Опубликовать».',
      ],
      [
        '“Books” → “Upload textbook”: PDF, title, grade, language.',
        'After analysis check the “Lesson plan”; use “Re-analyse” or “Re-link to base” if needed.',
        '“Create a course from this plan” → edit the plan in “Courses” (one line per lesson).',
        '“Pre-write lessons” prepares the course lessons in advance; then “Publish”.',
      ],
    ),
  },
  {
    id: 'a-usage',
    icon: 'wallet',
    href: '/admin/usage',
    title: s('AI xarajatlari va byudjet', 'Расходы на AI и бюджет', 'AI costs and budget'),
    what: s(
      "Har bir AI so'rovi narxi hisoblanadi. Oylik platforma byudjetiga yetganda yangi AI ishlari to'xtaydi, tayyor darslar ishlayveradi. Tariflarda ham kunlik/oylik chegaralar bor.",
      'Стоимость каждого AI-запроса учитывается. При достижении месячного бюджета платформы новые AI-задачи останавливаются, готовые уроки продолжают работать. В тарифах тоже есть дневные/месячные лимиты.',
      'Every AI request is costed. When the monthly platform budget is reached, new AI work stops while ready lessons keep working. Plans also have daily/monthly limits.',
    ),
    steps: list(
      [
        "«AI xarajatlari»: bugun / 7 / 30 kun; funksiya, model va foydalanuvchi bo'yicha.",
        "Byudjet kartasida oylik chegarani o'zgartiring (masalan, $40).",
        "«Fon vazifalari»da dars yozish va kitob tahlili navbati; xato bo'lsa «Qayta».",
      ],
      [
        '«Расходы на AI»: сегодня / 7 / 30 дней; по функциям, моделям и пользователям.',
        'В карточке бюджета измените месячный лимит (например, $40).',
        'В «Фоновых задачах» — очередь написания уроков и анализа книг; при ошибке — «Повторить».',
      ],
      [
        '“AI costs”: today / 7 / 30 days; by feature, model and user.',
        'Change the monthly limit on the budget card (e.g. $40).',
        '“Background jobs” shows the lesson-writing and book-analysis queue; press “Retry” on a failure.',
      ],
    ),
  },
  {
    id: 'a-products',
    icon: 'tags',
    href: '/admin/products',
    title: s('Tariflar va foydalanuvchilar', 'Тарифы и пользователи', 'Plans and users'),
    what: s(
      "Tariflar: nom va tavsif (3 tilda), turi, AI darajasi, dasturlar, davrdagi darslar soni, guruh hajmi, narx. Foydalanuvchilar sahifasida rol va tarifni o'zgartirasiz.",
      'Тарифы: название и описание (на 3 языках), тип, уровень AI, программы, число уроков за период, размер группы, цена. На странице пользователей меняются роль и тариф.',
      'Plans: name and description (in 3 languages), type, AI level, programs, lessons per period, group size, price. The users page changes roles and plans.',
    ),
    steps: list(
      [
        "«Tariflar» → «To'lov va aloqa ma'lumotlari»: karta raqami, Telegram va telefonni kiriting — obuna so'raganlarga shu ko'rsatiladi.",
        "Yangi to'lov so'rovlari bosh sahifada va «Foydalanuvchilar» yonidagi raqamda ko'rinadi; pul tushgach «Tasdiqlash»ni bosing. Profilda Telegramni ulasangiz, xabar botdan ham keladi.",
        "«To'lovlar»: Payme va Click orqali kelgan to'lovlar, ularning holati va ulanish manzillari. Onlayn to'lovda obuna o'zi yoqiladi.",
        "«Oferta va rekvizitlar»: tashkilot ma'lumotlarini kiriting; matnlarni yurist ko'rgach «E'lon qilinsin»ni belgilang — shungacha ularni faqat admin ko'radi.",
        '«Xatolar»: saytdagi texnik nosozliklar, soni va joyi bilan. Jiddiylari Telegramga ham keladi; tuzatilgach «Hal qilindi»ni bosing.',
        '«Tariflar» → «Yangi tarif» yoki mavjudini tahrirlang → «Saqlash».',
        "«Foydalanuvchilar»: qidiring, rol (o'quvchi, o'qituvchi, markaz, admin) va tarifni tanlang.",
        "«O'quvchi ko'rinishi» menyusidan (Xarita, Dasturlar, Kurslar) tizimni o'quvchi ko'zi bilan tekshiring.",
      ],
      [
        '«Тарифы» → «Реквизиты и контакты»: укажите карту, Telegram и телефон — их увидят те, кто запросил подписку.',
        'Новые заявки видны на главной странице и в числе рядом с «Пользователи»; когда деньги поступили, нажмите «Подтвердить». Если подключить Telegram в профиле, бот тоже пришлёт сообщение.',
        '«Платежи»: оплаты через Payme и Click, их статус и адреса для подключения. При онлайн-оплате подписка включается сама.',
        '«Оферта и реквизиты»: заполните данные организации; после проверки юристом отметьте публикацию — до этого тексты видит только админ.',
        '«Ошибки»: технические сбои сайта с количеством и местом. Серьёзные приходят и в Telegram; после исправления нажмите «Решено».',
        '«Тарифы» → «Новый тариф» или правка существующего → «Сохранить».',
        '«Пользователи»: найдите, выберите роль (ученик, учитель, центр, админ) и тариф.',
        'Через меню «Вид ученика» (Карта, Программы, Курсы) проверьте систему глазами ученика.',
      ],
      [
        '“Products” → “Payment details and contacts”: enter the card, Telegram and phone — people who ask for a plan see them.',
        'New requests show on the home page and as a number next to “Users”; press “Confirm” once the money arrives. Connect Telegram in your profile and the bot tells you too.',
        '“Payments”: payments made with Payme and Click, their status and the connection addresses. With online payment the plan turns on by itself.',
        '“Offer and details”: enter the organisation details; after a lawyer has read the texts, tick publish — until then only administrators see them.',
        '“Errors”: technical faults of the site with their number and place. Serious ones also arrive in Telegram; press “Resolved” once fixed.',
        '“Plans” → “New plan” or edit an existing one → “Save”.',
        '“Users”: search, choose a role (student, teacher, centre, admin) and plan.',
        'Use the “Student view” menu (Map, Programs, Courses) to check the system as a student sees it.',
      ],
    ),
  },
  {
    id: 'a-teachers',
    icon: 'users',
    href: '/admin/teachers',
    title: s(
      "Ustozlar: nazorat va to'lov",
      'Учителя: контроль и оплата',
      'Teachers: oversight and pay',
    ),
    what: s(
      "Ustozlar — platforma xodimlari. «Ustozlar» sahifasida har bir ustozning oyi: darslar, davomat, uy vazifalari, AI ishlatilishi, ogohlantirishlar, hisoblangan va to'lanmagan summa. Ustoz sahifasida — stavka, darslar ro'yxati, to'lovlar, guruhlar va harakatlar jurnali.",
      'Учителя — сотрудники платформы. На странице «Учителя» — месяц каждого учителя: уроки, посещаемость, домашние задания, использование AI, замечания, начислено и не выплачено. На странице учителя — ставка, список уроков, выплаты, группы и журнал действий.',
      'Teachers are platform staff. The Teachers page shows each teacher’s month: lessons, attendance, homework, AI use, warnings, earned and unpaid. A teacher’s page has the rate, the lesson list, payments, groups and the activity log.',
    ),
    steps: list(
      [
        "Yangi ustozni «Foydalanuvchilar»da tasdiqlang, so'ng «Ustozlar» → ustoz → stavkani kiriting (individual, kichik guruh, guruh darsi va har bir qatnashgan o'quvchi uchun).",
        "Oy oxirida ustoz sahifasida darslarni ko'rib chiqing: ⚠ belgili darslar (onlayn dars ochilmagan, qisqa, kechikkan, kech bekor qilingan, davomatsiz).",
        "To'lovni qilgach «… so'm to'landi deb belgilash» ni bosing (izohga chek raqamini yozing) — darslar qulflanadi.",
        "Buxgalteriya uchun «Darslar ro'yxati (CSV)». Kerak bo'lsa ustozni «Faolsizlantirish» — u guruh va darslarga kira olmaydi.",
      ],
      [
        'Подтвердите нового учителя в «Пользователях», затем «Учителя» → учитель → задайте ставку (индивидуальный, мини-групповой, групповой урок и доплата за ученика).',
        'В конце месяца просмотрите уроки на странице учителя: уроки со знаком ⚠ (онлайн-урок не открывался, короткий, с опозданием, поздняя отмена, без посещаемости).',
        'После выплаты нажмите «Отметить выплату … сум» (в комментарии — номер чека) — уроки блокируются.',
        'Для бухгалтерии — «Список уроков (CSV)». При необходимости «Деактивировать» учителя — он не сможет открыть группы и уроки.',
      ],
      [
        'Approve a new teacher in Users, then Teachers → the teacher → set the rate (one-to-one, small-group, group lesson and per student present).',
        'At month end review the lessons on the teacher’s page: lessons marked ⚠ (no live lesson opened, short, late, cancelled late, no attendance).',
        'After paying, press “Mark … UZS as paid” (put the receipt number in the note) — the lessons lock.',
        'For accounting use “Lesson list (CSV)”. If needed, “Deactivate” a teacher — they can no longer open groups or lessons.',
      ],
    ),
    tip: s(
      "Ustoz guruhini «Ochish» bilan ko'rish mumkin: natijalar jadvali va qiyin mavzular (faqat ko'rish).",
      'Группу учителя можно открыть кнопкой «Открыть»: таблица результатов и трудные темы (только просмотр).',
      'Open a teacher’s group with “Open”: the results table and hardest topics (view only).',
    ),
  },
];

export const ROLE_GUIDES: Record<GuideRole, RoleGuide> = {
  student: { ...GUIDE_INTRO, sections: GUIDE_SECTIONS },
  teacher: {
    title: s("O'qituvchi uchun qo'llanma", 'Справка для учителя', 'Teacher guide'),
    lead: s(
      "OnlineMath o'qituvchining qo'lini bo'shatadi: savollar, yechimlar va tekshirish tayyor, siz esa o'quvchilar bilan ishlashga e'tibor berasiz. Quyida guruh ochishdan jonli darsgacha hammasi.",
      'OnlineMath освобождает учителю руки: вопросы, решения и проверка готовы, а вы сосредоточены на учениках. Ниже — всё от создания группы до живого урока.',
      'OnlineMath frees the teacher’s hands: questions, solutions and checking are ready, so you can focus on students. Below is everything from creating a group to a live lesson.',
    ),
    week: {
      title: s('Oddiy ish haftasi', 'Обычная рабочая неделя', 'A typical week'),
      items: list(
        [
          "Dushanba: guruh natijalari va «eng qiyin ko'nikmalar»ga qarang.",
          "Har darsdan keyin: davomat va shu mavzu bo'yicha uy vazifasi (5–10 savol).",
          "Hafta oxiri: uy vazifasi natijalari — kimga qo'shimcha dars kerak?",
        ],
        [
          'Понедельник: посмотрите результаты группы и «самые трудные навыки».',
          'После каждого урока: посещаемость и домашнее задание по теме (5–10 вопросов).',
          'В конце недели: результаты домашних заданий — кому нужен дополнительный урок?',
        ],
        [
          'Monday: check the group’s results and “hardest skills”.',
          'After every lesson: attendance and homework on the topic (5–10 questions).',
          'End of the week: homework results — who needs an extra lesson?',
        ],
      ),
    },
    sections: TEACHER,
  },
  center: {
    title: s(
      "O'quv markazi uchun qo'llanma",
      'Справка для учебного центра',
      'Learning centre guide',
    ),
    lead: s(
      "Markaz hisobi o'qituvchi imkoniyatlari ustiga markaz (tashkilot) yaratish va guruhlarni bir joyda boshqarishni qo'shadi.",
      'Аккаунт центра добавляет к возможностям учителя создание центра (организации) и управление группами в одном месте.',
      'A centre account adds creating a centre (organisation) and managing its groups in one place on top of the teacher features.',
    ),
    week: {
      title: s('Boshlash', 'С чего начать', 'Getting started'),
      items: list(
        [
          'Markaz yarating.',
          "Guruhlarni markazga bog'lab yarating.",
          "Jadvalni to'ldiring va o'quvchilarga kodlarni yuboring.",
        ],
        [
          'Создайте центр.',
          'Создайте группы, привязав их к центру.',
          'Заполните расписание и отправьте ученикам коды.',
        ],
        [
          'Create the centre.',
          'Create groups linked to the centre.',
          'Fill in the schedule and send students the codes.',
        ],
      ),
    },
    sections: CENTER,
  },
  parent: {
    title: s("Ota-ona uchun qo'llanma", 'Справка для родителей', 'Parent guide'),
    lead: s(
      "Farzandingiz qanday o'qiyotganini har hafta ko'rib borasiz: qancha shug'ullangani, nimani o'zlashtirgani va nimaga e'tibor berish kerakligi.",
      'Каждую неделю вы видите, как учится ваш ребёнок: сколько занимался, что освоил и на что обратить внимание.',
      'Every week you see how your child is learning: how much they practised, what they mastered and what needs attention.',
    ),
    week: {
      title: s('Har hafta 5 daqiqa', '5 минут в неделю', '5 minutes a week'),
      items: list(
        [
          'Haftalik hisobotni oching.',
          'Faol kunlar sonini farzand bilan muhokama qiling — maqsad haftada 5 kun.',
          "«E'tibor berish kerak» mavzularini birga takrorlang.",
        ],
        [
          'Откройте еженедельный отчёт.',
          'Обсудите с ребёнком число активных дней — цель 5 дней в неделю.',
          'Повторите вместе темы из «Обратить внимание».',
        ],
        [
          'Open the weekly report.',
          'Talk about the number of active days — the goal is 5 days a week.',
          'Review the “Needs attention” topics together.',
        ],
      ),
    },
    sections: PARENT,
  },
  admin: {
    title: s("Administrator qo'llanmasi", 'Справка администратора', 'Administrator guide'),
    lead: s(
      "Administrator bilim bazasi, darslar sifati, kitoblar, tariflar va AI xarajatlarini boshqaradi. Asosiy qoida: dars bir marta yoziladi va hammaga keshdan beriladi — xarajat o'quvchilar soniga bog'liq emas.",
      'Администратор управляет базой знаний, качеством уроков, книгами, тарифами и расходами на AI. Главное правило: урок пишется один раз и выдаётся всем из кэша — расход не зависит от числа учеников.',
      'The administrator manages the knowledge base, lesson quality, books, plans and AI costs. Key rule: a lesson is written once and served to everyone from cache — cost does not grow with the number of students.',
    ),
    week: {
      title: s('Muntazam ishlar', 'Регулярные дела', 'Routine'),
      items: list(
        [
          'Har kuni: «Fon vazifalari»da xato bormi; kontent navbatini tasdiqlang.',
          "Har hafta: yangi yozilgan darslarni ko'rib chiqing, eng yaxshilarini «namuna» qiling.",
          'Oy boshida: AI xarajatlari va byudjetni tekshiring.',
        ],
        [
          'Каждый день: нет ли ошибок в «Фоновых задачах»; проверьте очередь контента.',
          'Каждую неделю: просмотрите новые уроки, лучшие сделайте «образцом».',
          'В начале месяца: проверьте расходы на AI и бюджет.',
        ],
        [
          'Daily: check “Background jobs” for failures; review the content queue.',
          'Weekly: look through newly written lessons and mark the best as “showcase”.',
          'Start of the month: check AI costs and the budget.',
        ],
      ),
    },
    sections: ADMIN,
  },
};

export function guideRoleFor(role: string): GuideRole {
  if (role === 'teacher') return 'teacher';
  if (role === 'center_admin') return 'center';
  if (role === 'parent') return 'parent';
  if (role === 'admin') return 'admin';
  return 'student';
}
