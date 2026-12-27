/**
 * Teachers' attestation, specification rows 36–50: professional standard, general pedagogy, teaching mathematics.
 * Everything is built from three small tables: concepts with definitions, one-line classroom situations and longer
 * cases. The worked solution always says why the other options do not fit.
 */
import type { Draft, SkillDef } from '../../gen/types';
import type { Rng } from '../../gen/rng';
import type { Localized } from '../../schema';
import { H, T, mc, opt } from '../../programs/bank-kit';

type T3 = [string, string, string];
interface Concept {
  id: string;
  g: string;
  t: T3;
  d: T3;
}
const L3 = (x: T3): Localized => T(x[0], x[1], x[2]);
const O = (x: T3) => opt(x[0], x[1], x[2]);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const GROUPS: Record<string, T3> = {
  principle: ["ta'lim tamoyillari", 'принципы обучения', 'principles of teaching'],
  ability: ['pedagogik qobiliyatlar', 'педагогические способности', 'pedagogical abilities'],
  upbringing: ['tarbiya turlari', 'виды воспитания', 'kinds of upbringing'],
  lesson: ['dars turlari', 'типы уроков', 'types of lessons'],
  technology: ["ta'lim texnologiyalari", 'образовательные технологии', 'educational technologies'],
  ethics: [
    'pedagogik etika va mahorat',
    'педагогическая этика и мастерство',
    'professional ethics and mastery',
  ],
  basic: [
    'pedagogikaning asosiy tushunchalari',
    'основные понятия педагогики',
    'basic concepts of pedagogy',
  ],
  assessment: ['baholash', 'оценивание', 'assessment'],
  area: [
    "kasb standarti yo'nalishlari",
    'направления профстандарта',
    'areas of the professional standard',
  ],
  method: [
    "matematika o'qitish metodlari",
    'методы обучения математике',
    'methods of teaching mathematics',
  ],
};

const c = (id: string, g: string, t: T3, d: T3): Concept => ({ id, g, t, d });

export const CONCEPTS: Concept[] = [
  // principles
  c(
    'conscious',
    'principle',
    ['onglilik va faollik', 'сознательность и активность', 'conscious and active learning'],
    [
      "o'quvchi bilimni ma'nosini anglab, o'zi ishlab egallaydi, quruq yodlamaydi",
      'ученик осваивает знания осмысленно и собственным трудом, а не зубрит',
      'the student acquires knowledge with understanding and own effort, not by rote',
    ],
  ),
  c(
    'visual',
    'principle',
    ["ko'rgazmalilik", 'наглядность', 'visualisation'],
    [
      "o'rganilayotgan narsa ko'rish, eshitish va ushlash orqali idrok qilinadi: model, chizma, jadval",
      'изучаемое воспринимается зрением, слухом и осязанием: модели, чертежи, таблицы',
      'the material is perceived through the senses: models, drawings, tables',
    ],
  ),
  c(
    'systematic',
    'principle',
    [
      'tizimlilik va izchillik',
      'систематичность и последовательность',
      'systematic and sequential teaching',
    ],
    [
      "yangi bilim oldin o'rganilganiga tayanib, mantiqiy tartibda beriladi",
      'новое знание опирается на изученное и даётся в логическом порядке',
      'new knowledge rests on what was learned before and comes in logical order',
    ],
  ),
  c(
    'scientific',
    'principle',
    ['ilmiylik', 'научность', 'scientific character'],
    [
      "o'quv materiali fanda isbotlangan, zamonaviy va aniq ma'lumotlarga mos bo'ladi",
      'учебный материал соответствует доказанным и современным данным науки',
      'the material agrees with proven, up-to-date facts of science',
    ],
  ),
  c(
    'practice',
    'principle',
    ['nazariya va amaliyot birligi', 'связь теории с практикой', 'unity of theory and practice'],
    [
      "o'rganilgan qoida hayotiy vaziyat va amaliy topshiriqlarda qo'llanadi",
      'изученное правило применяется в жизненных ситуациях и практических заданиях',
      'the rule learned is applied in real situations and practical tasks',
    ],
  ),
  c(
    'accessible',
    'principle',
    ['tushunarlilik (yoshga moslik)', 'доступность', 'accessibility'],
    [
      "material hajmi va qiyinligi o'quvchilarning yoshi va tayyorgarligiga mos tanlanadi",
      'объём и трудность материала соответствуют возрасту и подготовке учеников',
      'the amount and difficulty suit the age and preparation of the students',
    ],
  ),
  c(
    'individual',
    'principle',
    ['individual yondashuv', 'индивидуальный подход', 'individual approach'],
    [
      "har bir o'quvchining sur'ati, qiziqishi va imkoniyati hisobga olinadi",
      'учитываются темп, интересы и возможности каждого ученика',
      'the pace, interests and abilities of each student are taken into account',
    ],
  ),
  c(
    'durable',
    'principle',
    ['bilimlarning puxtaligi', 'прочность знаний', 'durability of knowledge'],
    [
      "o'rganilgan narsa takrorlash va mashq bilan uzoq muddatga mustahkamlanadi",
      'изученное закрепляется надолго повторением и упражнениями',
      'what was learned is fixed for a long time by revision and practice',
    ],
  ),
  // abilities
  c(
    'didactic',
    'ability',
    ['didaktik qobiliyat', 'дидактические способности', 'didactic ability'],
    [
      'murakkab materialni sodda, tushunarli va qiziqarli qilib yetkazish',
      'умение изложить сложный материал просто, понятно и интересно',
      'the ability to present difficult material simply, clearly and engagingly',
    ],
  ),
  c(
    'academic',
    'ability',
    ['akademik qobiliyat', 'академические способности', 'academic ability'],
    [
      "o'z fanini darslikdan ancha chuqur bilish va undagi yangiliklarni kuzatib borish",
      'глубокое знание своего предмета и постоянное слежение за его новостями',
      "deep knowledge of one's subject and keeping up with its news",
    ],
  ),
  c(
    'perceptive',
    'ability',
    ['perseptiv qobiliyat', 'перцептивные способности', 'perceptive ability'],
    [
      "o'quvchining ichki holati va kayfiyatini tashqi belgilaridan sezish",
      'умение по внешним признакам почувствовать внутреннее состояние ученика',
      "sensing a student's inner state from outward signs",
    ],
  ),
  c(
    'speech',
    'ability',
    ['nutq qobiliyati', 'речевые способности', 'speech ability'],
    [
      "fikr va his-tuyg'ularni aniq, ravon va ifodali so'z bilan bayon qilish",
      'умение ясно, плавно и выразительно выражать мысли и чувства словом',
      'expressing thoughts and feelings in clear, fluent and expressive words',
    ],
  ),
  c(
    'organising',
    'ability',
    ['tashkilotchilik qobiliyati', 'организаторские способности', 'organising ability'],
    [
      "o'quvchilar jamoasini uyushtirish va o'z ishini tartibli rejalash",
      'умение сплотить коллектив учеников и чётко спланировать свою работу',
      "bringing a class together and planning one's own work well",
    ],
  ),
  c(
    'communicative',
    'ability',
    ['kommunikativ qobiliyat', 'коммуникативные способности', 'communicative ability'],
    [
      "bolalar, ota-onalar va hamkasblar bilan to'g'ri munosabat o'rnata olish",
      'умение установить верные отношения с детьми, родителями и коллегами',
      'building the right relations with children, parents and colleagues',
    ],
  ),
  c(
    'authoritative',
    'ability',
    ['avtoritar qobiliyat', 'авторитарные способности', 'authoritative ability'],
    [
      "o'quvchilarga iroda kuchi bilan bevosita ta'sir o'tkazib, obro' qozonish",
      'умение прямым волевым влиянием завоевать авторитет у учеников',
      'winning respect through direct, strong-willed influence on students',
    ],
  ),
  c(
    'foresight',
    'ability',
    [
      "pedagogik xayol (oldindan ko'ra bilish)",
      'педагогическое воображение (предвидение)',
      'pedagogical imagination (foresight)',
    ],
    [
      "o'z harakatining natijasini va o'quvchining kelajakdagi rivojini oldindan tasavvur qilish",
      'умение заранее представить последствия своих действий и развитие ученика',
      "imagining in advance the results of one's actions and the student's development",
    ],
  ),
  c(
    'attention',
    'ability',
    [
      'diqqatni taqsimlash qobiliyati',
      'способность распределять внимание',
      'ability to divide attention',
    ],
    [
      "bir vaqtning o'zida tushuntirish, sinfni kuzatish va vaqtni nazorat qilish",
      'умение одновременно объяснять, следить за классом и за временем',
      'explaining, watching the class and keeping track of time all at once',
    ],
  ),
  // upbringing
  c(
    'moral',
    'upbringing',
    ['axloqiy tarbiya', 'нравственное воспитание', 'moral upbringing'],
    [
      "halollik, mehr-oqibat va odob me'yorlarini odatga aylantirish",
      'превращение честности, доброты и норм поведения в привычку',
      'turning honesty, kindness and good conduct into habits',
    ],
  ),
  c(
    'mental',
    'upbringing',
    ['aqliy tarbiya', 'умственное воспитание', 'intellectual upbringing'],
    [
      'fikrlash, bilishga qiziqish va dunyoqarashni rivojlantirish',
      'развитие мышления, познавательного интереса и мировоззрения',
      'developing thinking, curiosity and a view of the world',
    ],
  ),
  c(
    'labour',
    'upbringing',
    ['mehnat tarbiyasi', 'трудовое воспитание', 'labour upbringing'],
    [
      "ishga hurmat, mehnat ko'nikmasi va kasb tanlashga tayyorlash",
      'уважение к труду, трудовые навыки и подготовка к выбору профессии',
      'respect for work, work skills and preparation for choosing a profession',
    ],
  ),
  c(
    'aesthetic',
    'upbringing',
    ['estetik tarbiya', 'эстетическое воспитание', 'aesthetic upbringing'],
    [
      "go'zallikni his qilish, qadrlash va yaratishga o'rgatish",
      'обучение чувствовать, ценить и создавать прекрасное',
      'learning to feel, value and create beauty',
    ],
  ),
  c(
    'physical',
    'upbringing',
    ['jismoniy tarbiya', 'физическое воспитание', 'physical upbringing'],
    [
      "sog'lom turmush tarzi, chiniqish va harakat sifatlarini shakllantirish",
      'формирование здорового образа жизни, закалки и двигательных качеств',
      'forming a healthy way of life, fitness and movement skills',
    ],
  ),
  c(
    'ecological',
    'upbringing',
    ['ekologik tarbiya', 'экологическое воспитание', 'ecological upbringing'],
    [
      "tabiatga mas'uliyatli munosabat va uni asrash odatini shakllantirish",
      'формирование ответственного отношения к природе и привычки её беречь',
      'forming responsibility for nature and the habit of protecting it',
    ],
  ),
  c(
    'economic',
    'upbringing',
    ['iqtisodiy tarbiya', 'экономическое воспитание', 'economic upbringing'],
    [
      "tejamkorlik, pul va vaqtni oqilona sarflashga o'rgatish",
      'обучение бережливости, разумной трате денег и времени',
      'teaching thrift and sensible use of money and time',
    ],
  ),
  c(
    'legal',
    'upbringing',
    ['huquqiy tarbiya', 'правовое воспитание', 'legal upbringing'],
    [
      'qonunlarni bilish, haq va burchni anglash, ularga rioya qilish',
      'знание законов, понимание прав и обязанностей и их соблюдение',
      'knowing the law, understanding rights and duties and observing them',
    ],
  ),
  c(
    'patriotic',
    'upbringing',
    ['vatanparvarlik tarbiyasi', 'патриотическое воспитание', 'patriotic upbringing'],
    [
      'Vatan tarixi va qadriyatlariga hurmat, yurt oldidagi burchni his qilish',
      'уважение к истории и ценностям Родины, чувство долга перед ней',
      "respect for the country's history and values, a sense of duty to it",
    ],
  ),
  // lesson types
  c(
    'newlesson',
    'lesson',
    ['yangi bilim beruvchi dars', 'урок изучения нового материала', 'lesson of new material'],
    [
      'vaqtning asosiy qismi yangi mavzuni tushuntirish va birlamchi idrokka ajratiladi',
      'основное время отводится объяснению новой темы и первичному восприятию',
      'most of the time goes to explaining a new topic and its first understanding',
    ],
  ),
  c(
    'fixing',
    'lesson',
    ['mustahkamlash darsi', 'урок закрепления', 'consolidation lesson'],
    [
      "oldin tushuntirilgan mavzu mashqlar bilan ko'nikmaga aylantiriladi",
      'объяснённая ранее тема превращается в навык с помощью упражнений',
      'a topic explained earlier is turned into a skill through practice',
    ],
  ),
  c(
    'general',
    'lesson',
    ['umumlashtiruvchi dars', 'обобщающий урок', 'generalising lesson'],
    [
      "bob yoki bo'lim oxirida bilimlar yaxlit tizimga keltiriladi",
      'в конце главы или раздела знания приводятся в единую систему',
      'at the end of a chapter knowledge is brought into one system',
    ],
  ),
  c(
    'control',
    'lesson',
    ['nazorat darsi', 'урок контроля', 'control lesson'],
    [
      "o'quvchilarning o'zlashtirish darajasi yozma ish yoki test bilan aniqlanadi",
      'уровень усвоения определяется письменной работой или тестом',
      'the level of learning is measured by written work or a test',
    ],
  ),
  c(
    'mixed',
    'lesson',
    ['aralash (kombinatsiyalashgan) dars', 'комбинированный урок', 'combined lesson'],
    [
      "bitta darsda so'rash, yangi mavzu, mustahkamlash va uyga vazifa birga keladi",
      'на одном уроке сочетаются опрос, новая тема, закрепление и задание на дом',
      'one lesson combines questioning, a new topic, practice and homework',
    ],
  ),
  c(
    'integrated',
    'lesson',
    ['integratsiyalashgan dars', 'интегрированный урок', 'integrated lesson'],
    [
      "bitta mavzu ikki yoki undan ortiq fan nuqtai nazaridan birgalikda o'rganiladi",
      'одна тема изучается вместе с точки зрения двух или более предметов',
      'one topic is studied from the point of view of two or more subjects',
    ],
  ),
  c(
    'nonstandard',
    'lesson',
    ["noan'anaviy dars", 'нестандартный урок', 'non-traditional lesson'],
    [
      "konferensiya, viktorina, sud yoki sayohat shaklida o'tkaziladi",
      'проводится в форме конференции, викторины, суда или путешествия',
      'held as a conference, a quiz, a trial or a journey',
    ],
  ),
  // technologies
  c(
    'project',
    'technology',
    ["loyihaga asoslangan ta'lim", 'проектное обучение', 'project-based learning'],
    [
      "o'quvchilar belgilangan muddatda real mahsulot yaratib, uni taqdim va himoya qiladi",
      'ученики за определённый срок создают реальный продукт, представляют и защищают его',
      'students create a real product within a set time, present and defend it',
    ],
  ),
  c(
    'problem',
    'technology',
    ["muammoli ta'lim", 'проблемное обучение', 'problem-based learning'],
    [
      'dars mavjud bilim bilan yechilmaydigan ziddiyatli savoldan boshlanadi',
      'урок начинается с противоречивого вопроса, на который имеющихся знаний не хватает',
      'the lesson starts from a contradiction that present knowledge cannot resolve',
    ],
  ),
  c(
    'cooperative',
    'technology',
    ["hamkorlikdagi ta'lim", 'обучение в сотрудничестве', 'cooperative learning'],
    [
      "kichik guruhda har kimning vazifasi bor va guruh natijasi hammaga bog'liq",
      'в малой группе у каждого своя задача, а общий результат зависит от всех',
      'in a small group everyone has a task and the group result depends on all',
    ],
  ),
  c(
    'heuristic',
    'technology',
    ["evristik ta'lim", 'эвристическое обучение', 'heuristic learning'],
    [
      "yo'naltiruvchi savollar orqali o'quvchi qoidani o'zi kashf qiladi",
      'с помощью наводящих вопросов ученик сам открывает правило',
      'through leading questions the student discovers the rule',
    ],
  ),
  c(
    'personal',
    'technology',
    [
      "shaxsga yo'naltirilgan ta'lim",
      'личностно-ориентированное обучение',
      'student-centred learning',
    ],
    [
      "maqsad va yo'l bolaning ehtiyoji, tajribasi va tanloviga qarab belgilanadi",
      'цель и путь определяются потребностями, опытом и выбором ребёнка',
      "goals and paths follow the child's needs, experience and choice",
    ],
  ),
  c(
    'interactive',
    'technology',
    ["interfaol ta'lim", 'интерактивное обучение', 'interactive learning'],
    [
      "bilim o'quvchilarning o'zaro va o'qituvchi bilan faol muloqotida hosil qilinadi",
      'знание рождается в активном общении учеников между собой и с учителем',
      'knowledge arises in active exchange among students and with the teacher',
    ],
  ),
  c(
    'differential',
    'technology',
    ["differensial ta'lim", 'дифференцированное обучение', 'differentiated learning'],
    [
      'tayyorgarligi turlicha guruhlarga har xil darajali topshiriqlar beriladi',
      'группам с разной подготовкой даются задания разного уровня',
      'groups with different preparation get tasks of different levels',
    ],
  ),
  c(
    'integral',
    'technology',
    ["integral ta'lim", 'интегральное обучение', 'integral learning'],
    [
      'bir necha fan mazmuni va usullari yagona yaxlit jarayonga birlashtiriladi',
      'содержание и методы нескольких предметов объединяются в единый процесс',
      'contents and methods of several subjects are joined into one process',
    ],
  ),
  c(
    'game',
    'technology',
    ["o'yinli ta'lim", 'игровое обучение', 'game-based learning'],
    [
      "ta'limiy maqsad qoida, rol va musobaqa vositasida amalga oshiriladi",
      'учебная цель достигается через правила, роли и соревнование',
      'the learning aim is reached through rules, roles and competition',
    ],
  ),
  c(
    'inclusive',
    'technology',
    ["inklyuziv ta'lim", 'инклюзивное образование', 'inclusive education'],
    [
      "alohida ehtiyojli bola tengdoshlari bilan bir sinfda, moslashtirilgan sharoitda o'qiydi",
      'ребёнок с особыми потребностями учится в общем классе в адаптированных условиях',
      'a child with special needs learns in a regular class with adapted conditions',
    ],
  ),
  c(
    'distance',
    'technology',
    ["masofaviy ta'lim", 'дистанционное обучение', 'distance learning'],
    [
      "o'qituvchi va o'quvchi turli joyda bo'lib, aloqa vositalari orqali ishlaydi",
      'учитель и ученик находятся в разных местах и работают через средства связи',
      'teacher and student are in different places and work through communication tools',
    ],
  ),
  // ethics
  c(
    'tact',
    'ethics',
    ['pedagogik takt (nazokat)', 'педагогический такт', 'pedagogical tact'],
    [
      "har bir vaziyatda me'yorni saqlab, bolaning izzatini ranjitmay ta'sir ko'rsatish",
      'чувство меры: влиять в любой ситуации, не задевая достоинства ребёнка',
      "a sense of measure: influencing without hurting the child's dignity",
    ],
  ),
  c(
    'technique',
    'ethics',
    ['pedagogik texnika', 'педагогическая техника', 'pedagogical technique'],
    [
      "ovoz, mimika, harakat va o'z hissiyotini boshqarish malakalari majmui",
      'совокупность умений владеть голосом, мимикой, движением и своими эмоциями',
      "skills of controlling one's voice, face, movement and emotions",
    ],
  ),
  c(
    'reflection',
    'ethics',
    ['refleksiya', 'рефлексия', 'reflection'],
    [
      "o'z faoliyatini tahlil qilib, xato va yutug'idan xulosa chiqarish",
      'анализ собственной деятельности и выводы из ошибок и успехов',
      "analysing one's own work and drawing conclusions from errors and successes",
    ],
  ),
  c(
    'justice',
    'ethics',
    ['pedagogik adolat', 'педагогическая справедливость', 'pedagogical justice'],
    [
      "hamma o'quvchiga bir xil talab va xolis baho qo'llash",
      'одинаковые требования и беспристрастная оценка для всех учеников',
      'equal demands and impartial marks for all students',
    ],
  ),
  c(
    'authority',
    'ethics',
    ["pedagogik obro'", 'педагогический авторитет', 'pedagogical authority'],
    [
      "bilimi va axloqi tufayli o'quvchi va jamoa tomonidan tan olinish",
      'признание учениками и коллективом благодаря знаниям и нравственности',
      'recognition by students and colleagues earned by knowledge and character',
    ],
  ),
  c(
    'mastery',
    'ethics',
    ['pedagogik mahorat', 'педагогическое мастерство', 'pedagogical mastery'],
    [
      "bilim, qobiliyat, texnika va insonparvarlik uyg'unligida ishning yuqori darajasi",
      'высокий уровень работы в единстве знаний, способностей, техники и гуманности',
      'a high level of work uniting knowledge, ability, technique and humanity',
    ],
  ),
  c(
    'creativity',
    'ethics',
    ['kreativlik', 'креативность', 'creativity'],
    [
      'odatiy qolipdan chiqib, yangi va foydali yechim topish qobiliyati',
      'способность выйти за шаблон и найти новое полезное решение',
      'going beyond the pattern to find a new and useful solution',
    ],
  ),
  c(
    'duty',
    'ethics',
    ['pedagogik burch', 'педагогический долг', 'pedagogical duty'],
    [
      "jamiyat oldidagi kasbiy vazifalarni ichki mas'uliyat bilan bajarish",
      'выполнение профессиональных обязанностей перед обществом с внутренней ответственностью',
      'carrying out professional duties to society with inner responsibility',
    ],
  ),
  // basic
  c(
    'knowledge',
    'basic',
    ['bilim', 'знание', 'knowledge'],
    [
      "ongda tushuncha, fakt va qonunlar ko'rinishida aks etgan tizimli ma'lumot",
      'систематизированные сведения в сознании в виде понятий, фактов и законов',
      'systematic information held in the mind as concepts, facts and laws',
    ],
  ),
  c(
    'skill',
    'basic',
    ["ko'nikma", 'умение', 'ability (deliberate action)'],
    [
      "olingan bilimga tayanib, ishni o'ylab, nazorat qilib bajara olish",
      'способность выполнять действие обдуманно, опираясь на знания',
      'performing an action thoughtfully, relying on knowledge',
    ],
  ),
  c(
    'habit',
    'basic',
    ['malaka', 'навык', 'skill (automatic action)'],
    [
      "ko'p mashq natijasida avtomatlashgan harakat",
      'действие, ставшее автоматическим благодаря многократным упражнениям',
      'an action made automatic by much practice',
    ],
  ),
  c(
    'competence',
    'basic',
    ['kompetensiya', 'компетенция', 'competence'],
    [
      "bilim va malakani notanish hayotiy vaziyatda mustaqil qo'llay olish",
      'способность самостоятельно применять знания и навыки в новой жизненной ситуации',
      'using knowledge and skills independently in a new real situation',
    ],
  ),
  c(
    'teaching',
    'basic',
    ["ta'lim", 'обучение', 'teaching'],
    [
      "o'qituvchi rahbarligida bilim berish va egallashning ikki tomonlama jarayoni",
      'двусторонний процесс передачи и усвоения знаний под руководством учителя',
      'a two-way process of giving and acquiring knowledge under a teacher',
    ],
  ),
  c(
    'upbring',
    'basic',
    ['tarbiya', 'воспитание', 'upbringing'],
    [
      "shaxs xulqi, e'tiqodi va dunyoqarashini maqsadli shakllantirish jarayoni",
      'целенаправленный процесс формирования поведения, убеждений и мировоззрения',
      'a purposeful process of forming conduct, beliefs and outlook',
    ],
  ),
  c(
    'didactics',
    'basic',
    ['didaktika', 'дидактика', 'didactics'],
    [
      "pedagogikaning ta'lim qonuniyatlari, mazmuni va metodlarini o'rganadigan bo'limi",
      'раздел педагогики о закономерностях, содержании и методах обучения',
      'the part of pedagogy about the laws, content and methods of teaching',
    ],
  ),
  c(
    'development',
    'basic',
    ['rivojlanish', 'развитие', 'development'],
    [
      "organizm va ruhiyatdagi miqdor va sifat o'zgarishlari jarayoni",
      'процесс количественных и качественных изменений организма и психики',
      'the process of quantitative and qualitative change in body and mind',
    ],
  ),
  // assessment
  c(
    'diagnostic',
    'assessment',
    ['diagnostik baholash', 'диагностическое оценивание', 'diagnostic assessment'],
    [
      "mavzu yoki yil boshida mavjud bilim va bo'shliqni aniqlaydi",
      'в начале темы или года выявляет имеющиеся знания и пробелы',
      'at the start of a topic or year it finds present knowledge and gaps',
    ],
  ),
  c(
    'formative',
    'assessment',
    ['formativ baholash', 'формативное оценивание', 'formative assessment'],
    [
      "o'qish davomida o'tkaziladi, bahodan ko'ra qayta aloqa va keyingi qadam muhim",
      'проводится по ходу обучения; важнее отметки обратная связь и следующий шаг',
      'takes place during learning; feedback and the next step matter more than the mark',
    ],
  ),
  c(
    'summative',
    'assessment',
    ['summativ baholash', 'суммативное оценивание', 'summative assessment'],
    [
      "bo'lim, chorak yoki yil yakunida erishilgan natijani qayd etadi",
      'в конце раздела, четверти или года фиксирует достигнутый результат',
      'at the end of a unit, term or year it records the result',
    ],
  ),
  c(
    'self',
    'assessment',
    ["o'z-o'zini baholash", 'самооценивание', 'self-assessment'],
    [
      "o'quvchi o'z ishini berilgan mezon asosida tekshiradi",
      'ученик сам проверяет свою работу по заданным критериям',
      'the student checks own work against given criteria',
    ],
  ),
  c(
    'peer',
    'assessment',
    ["o'zaro baholash", 'взаимное оценивание', 'peer assessment'],
    [
      "o'quvchilar bir-birining ishini mezon asosida ko'rib, fikr bildiradi",
      'ученики смотрят работы друг друга по критериям и дают отзыв',
      "students review each other's work by criteria and comment",
    ],
  ),
  c(
    'criteria',
    'assessment',
    ['mezonli baholash', 'критериальное оценивание', 'criteria-based assessment'],
    [
      "ish boshqa o'quvchi bilan emas, oldindan e'lon qilingan talablar bilan solishtiriladi",
      'работа сравнивается не с другими учениками, а с заранее объявленными требованиями',
      'work is compared with requirements announced beforehand, not with other students',
    ],
  ),
  // professional standard areas
  c(
    'plan',
    'area',
    [
      "o'quv jarayonini rejalashtirish",
      'планирование учебного процесса',
      'planning the teaching process',
    ],
    [
      'maqsad, mazmun, vaqt va resurslarni dars oldidan belgilash',
      'определение целей, содержания, времени и ресурсов до урока',
      'setting goals, content, time and resources before the lesson',
    ],
  ),
  c(
    'effect',
    'area',
    [
      "ta'lim samaradorligini ta'minlash",
      'обеспечение эффективности обучения',
      'ensuring effective teaching',
    ],
    [
      "darsda maqsadga mos metod va vositalar bilan hammaning o'rganishiga erishish",
      'достижение обучения всех учеников подходящими методами и средствами на уроке',
      'making sure everyone learns in class by suitable methods and tools',
    ],
  ),
  c(
    'assess',
    'area',
    [
      "o'zlashtirishni baholash va qayta aloqa",
      'оценивание усвоения и обратная связь',
      'assessing learning and giving feedback',
    ],
    [
      "natijani mezon bilan o'lchab, o'quvchiga nimani qanday yaxshilashni aytish",
      'измерение результата по критериям и подсказка ученику, что и как улучшить',
      'measuring results by criteria and telling students what to improve and how',
    ],
  ),
  c(
    'educate',
    'area',
    [
      'tarbiyaviy faoliyatni tashkil etish',
      'организация воспитательной деятельности',
      'organising upbringing work',
    ],
    [
      "qadriyat va xulqni shakllantiruvchi tadbir, suhbat va jamoa ishlarini o'tkazish",
      'проведение дел, бесед и общих мероприятий, формирующих ценности и поведение',
      'running events, talks and joint activities that form values and conduct',
    ],
  ),
  c(
    'safe',
    'area',
    [
      'xavfsiz rivojlantiruvchi muhit yaratish',
      'создание безопасной развивающей среды',
      'creating a safe developing environment',
    ],
    [
      "sinfda jismoniy va ruhiy xavfsizlik hamda o'zaro hurmatni ta'minlash",
      'обеспечение физической и психологической безопасности и уважения в классе',
      'ensuring physical and psychological safety and respect in class',
    ],
  ),
  c(
    'grow',
    'area',
    [
      "o'z-o'zini rivojlantirish va kasbiy o'sish",
      'саморазвитие и профессиональный рост',
      'self-development and professional growth',
    ],
    [
      "o'z faoliyatini tahlil qilib, malaka oshirish va yangi metodlarni o'zlashtirish",
      'анализ своей работы, повышение квалификации и освоение новых методов',
      "analysing one's work, further training and learning new methods",
    ],
  ),
  c(
    'cooperate',
    'area',
    [
      'hamkasblar va ota-onalar bilan hamkorlik',
      'сотрудничество с коллегами и родителями',
      'cooperation with colleagues and parents',
    ],
    [
      "bola manfaati uchun oila va boshqa o'qituvchilar bilan birga ish olib borish",
      'совместная работа с семьёй и другими учителями в интересах ребёнка',
      "working with the family and other teachers in the child's interest",
    ],
  ),
  // methods of teaching mathematics
  c(
    'induction',
    'method',
    ['induksiya', 'индукция', 'induction'],
    [
      'bir nechta xususiy misoldan umumiy qoida chiqariladi',
      'из нескольких частных примеров выводится общее правило',
      'a general rule is drawn from several particular examples',
    ],
  ),
  c(
    'deduction',
    'method',
    ['deduksiya', 'дедукция', 'deduction'],
    [
      'umumiy qoidadan xususiy hol uchun xulosa olinadi',
      'из общего правила получают вывод для частного случая',
      'a conclusion for a particular case follows from a general rule',
    ],
  ),
  c(
    'analysis',
    'method',
    ['analiz', 'анализ', 'analysis'],
    [
      'izlanayotgandan berilganga qarab yuriladi: "buni topish uchun nima kerak?"',
      'идут от искомого к данному: «что нужно знать, чтобы это найти?»',
      'one goes from the unknown to the given: "what do I need to find this?"',
    ],
  ),
  c(
    'synthesis',
    'method',
    ['sintez', 'синтез', 'synthesis'],
    [
      'berilganlardan izlanayotganga qarab ketma-ket xulosalar qilinadi',
      'от данных последовательно приходят к искомому',
      'one moves step by step from the given to the unknown',
    ],
  ),
  c(
    'analogy',
    'method',
    ['analogiya', 'аналогия', 'analogy'],
    [
      "ikki obyekt o'xshash belgilariga qarab, boshqa belgilari ham o'xshash deb taxmin qilinadi",
      'по сходству одних признаков двух объектов предполагают сходство других',
      'from the likeness of some features of two objects one guesses the likeness of others',
    ],
  ),
  c(
    'modelling',
    'method',
    ['matematik modellashtirish', 'математическое моделирование', 'mathematical modelling'],
    [
      "hayotiy vaziyat tenglama, funksiya yoki chizma tiliga o'tkaziladi va natija talqin qilinadi",
      'жизненная ситуация переводится на язык уравнения, функции или чертежа, а результат истолковывается',
      'a real situation is put into an equation, function or drawing and the result is interpreted',
    ],
  ),
  c(
    'contradiction',
    'method',
    ['teskarisini faraz qilish', 'доказательство от противного', 'proof by contradiction'],
    [
      "xulosaning inkori to'g'ri deb olinib, ziddiyatga kelinadi",
      'предполагают верным отрицание вывода и приходят к противоречию',
      'the negation of the conclusion is assumed and leads to a contradiction',
    ],
  ),
  c(
    'counterexample',
    'method',
    ['qarshi misol keltirish', 'приведение контрпримера', 'giving a counterexample'],
    [
      "umumiy tasdiqning noto'g'riligi bitta mos kelmaydigan hol bilan ko'rsatiladi",
      'ложность общего утверждения показывают одним неподходящим случаем',
      'a general statement is shown false by a single case that does not fit',
    ],
  ),
  c(
    'generalisation',
    'method',
    ['umumlashtirish', 'обобщение', 'generalisation'],
    [
      "xossa kengroq obyektlar to'plamiga ko'chiriladi, masalan natural sondan haqiqiy songa",
      'свойство переносят на более широкое множество, например с натуральных чисел на действительные',
      'a property is extended to a wider set, for example from natural to real numbers',
    ],
  ),
];

const byGroup = (g: string) => CONCEPTS.filter((x) => x.g === g);
const find = (id: string) => CONCEPTS.find((x) => x.id === id)!;
const line = (x: Concept): Localized =>
  T(`${cap(x.t[0])}: ${x.d[0]}.`, `${cap(x.t[1])}: ${x.d[1]}.`, `${cap(x.t[2])}: ${x.d[2]}.`);
const others = (xs: Concept[]): Localized => {
  const f = (i: 0 | 1 | 2) => xs.map((x) => `${cap(x.t[i])} — ${x.d[i]}.`).join('\n');
  return T(
    `Boshqa variantlar boshqa narsani anglatadi:\n${f(0)}`,
    `Остальные варианты означают другое:\n${f(1)}`,
    `The other options mean something else:\n${f(2)}`,
  );
};
const notThis = (x: Concept): Localized =>
  T(
    `Bu ${x.t[0]} emas: u — ${x.d[0]}.`,
    `Это не ${x.t[1]}: там речь о другом — ${x.d[1]}.`,
    `It is not ${x.t[2]}: that is — ${x.d[2]}.`,
  );
const theme = (g: string): Localized => {
  const n = GROUPS[g]!;
  return T(
    `Mavzu: ${n[0]}. Matndagi kalit so'zni toping.`,
    `Тема: ${n[1]}. Найдите ключевое слово в тексте.`,
    `Topic: ${n[2]}. Find the key word in the text.`,
  );
};

/** Definition → concept. */
function definition(groups: string[]) {
  return (r: Rng): Draft => {
    const g = r.pick(groups);
    const pool = r.shuffle(byGroup(g));
    const [x, a, b, d] = pool as [Concept, Concept, Concept, Concept];
    return mc(
      T(
        `Qaysi tushuncha ta'riflangan?\n"${cap(x.d[0])}."`,
        `Какое понятие описано?\n«${cap(x.d[1])}.»`,
        `Which concept is described?\n"${cap(x.d[2])}."`,
      ),
      O(x.t),
      [a, b, d].map((y) => O(y.t)),
      [line(x), others([a, b, d])],
      H(theme(g), notThis(a), notThis(b)),
    );
  };
}

/** Three concepts to be matched with three definitions. */
function matching(groups: string[]) {
  return (r: Rng): Draft => {
    const g = r.pick(groups);
    const xs = r.shuffle(byGroup(g)).slice(0, 3);
    const perm = r.pick([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]); // prettier-ignore
    // definition k (a, b, c) belongs to concept perm[k]
    const letter = (i: number) => 'abc'[perm.indexOf(i)]!;
    const right = [0, 1, 2].map(letter);
    const show = (v: string[]) => v.map((l, i) => `${i + 1} — ${l}`).join(', ');
    const all = [['a', 'b', 'c'], ['a', 'c', 'b'], ['b', 'a', 'c'], ['b', 'c', 'a'], ['c', 'a', 'b'], ['c', 'b', 'a']]; // prettier-ignore
    const wrong = r.shuffle(all.map(show).filter((v) => v !== show(right))).slice(0, 3);
    const body = (i: 0 | 1 | 2) =>
      `${xs.map((x, k) => `${k + 1}. ${cap(x.t[i])}`).join('\n')}\n${perm.map((p, k) => `${'abc'[k]}) ${xs[p]!.d[i]}`).join('\n')}`;
    return mc(
      T(
        `Tushunchalarni ta'riflari bilan moslang.\n${body(0)}`,
        `Соотнесите понятия с описаниями.\n${body(1)}`,
        `Match the concepts with their descriptions.\n${body(2)}`,
      ),
      show(right),
      wrong,
      [
        ...xs.map(line),
        T(`Demak: ${show(right)}.`, `Итак: ${show(right)}.`, `So: ${show(right)}.`),
      ],
      H(
        theme(g),
        T(
          "Avval o'zingiz aniq biladigan juftlikni toping, qolganini chiqarib tashlash usuli bilan toping.",
          'Сначала найдите пару, в которой уверены, остальное — методом исключения.',
          'Start with the pair you are sure of and find the rest by elimination.',
        ),
        T(
          `Birinchi juftlik: 1 — ${right[0]}.`,
          `Первая пара: 1 — ${right[0]}.`,
          `The first pair: 1 — ${right[0]}.`,
        ),
      ),
    );
  };
}

// ───────────── one-line situations ─────────────

const SITUATIONS: [string, T3][] = [
  [
    'conscious',
    [
      "O'qituvchi formulani yodlatmaydi: o'quvchilar uni o'zlari keltirib chiqarib, nima uchun shunday ekanini tushuntiradi.",
      'Учитель не заставляет заучивать формулу: ученики сами выводят её и объясняют почему.',
      'The teacher does not make students memorise the formula: they derive it and explain why it is so.',
    ],
  ],
  [
    'visual',
    [
      "Prizma hajmini o'rganishda o'quvchilar karton modellarni yig'ib, ichiga qum solib ko'radi.",
      'При изучении объёма призмы ученики собирают картонные модели и наполняют их песком.',
      'Studying the volume of a prism, students build cardboard models and fill them with sand.',
    ],
  ],
  [
    'systematic',
    [
      "Kvadrat tenglamadan oldin o'qituvchi to'liq kvadrat va ildizni takrorlaydi, chunki yangi mavzu shularga tayanadi.",
      'Перед квадратными уравнениями учитель повторяет полный квадрат и корень, так как новая тема на них опирается.',
      'Before quadratic equations the teacher revises perfect squares and roots because the new topic rests on them.',
    ],
  ],
  [
    'practice',
    [
      "Foiz mavzusidan so'ng o'quvchilar do'kondagi chegirma va bank foizini hisoblaydi.",
      'После темы «Проценты» ученики считают скидки в магазине и банковский процент.',
      'After the topic of percent students work out shop discounts and bank interest.',
    ],
  ],
  [
    'durable',
    [
      "Har darsda besh daqiqa bir oy oldin o'tilgan mavzudan savol beriladi.",
      'На каждом уроке пять минут отводится вопросам по теме месячной давности.',
      'Five minutes of every lesson go to questions on a topic from a month ago.',
    ],
  ],
  [
    'accessible',
    [
      "5-sinfda kasr tushunchasi algebraik ta'rif bilan emas, pitsa bo'laklari misolida boshlanadi.",
      'В 5 классе понятие дроби вводят не формальным определением, а на кусках пиццы.',
      'In grade 5 fractions start with slices of pizza rather than a formal definition.',
    ],
  ],
  [
    'perceptive',
    [
      "O'qituvchi odatda faol o'quvchining jimligini sezib, darsdan keyin undan holini so'raydi.",
      'Учитель замечает, что обычно активный ученик молчит, и после урока спрашивает, что случилось.',
      'The teacher notices that a usually lively student is silent and asks after class what happened.',
    ],
  ],
  [
    'didactic',
    [
      'O\'qituvchi logarifmni "nechanchi daraja?" degan oddiy savol orqali hamma tushunadigan qilib ochib beradi.',
      'Учитель раскрывает логарифм через простой вопрос «какая степень?», и все понимают.',
      'The teacher explains the logarithm through the simple question "what power?" and everyone understands.',
    ],
  ],
  [
    'academic',
    [
      "O'qituvchi darslikdan tashqari olimpiada adabiyotini o'qiydi va fanidagi yangiliklarni kuzatadi.",
      'Учитель читает олимпиадную литературу сверх учебника и следит за новостями науки.',
      'The teacher reads olympiad books beyond the textbook and follows news in the subject.',
    ],
  ],
  [
    'attention',
    [
      "Doskada isbot yozar ekan, o'qituvchi orqa qatordagi shovqinni ham, soatni ham nazoratdan qochirmaydi.",
      'Записывая доказательство, учитель видит и шум на последней парте, и часы.',
      'While writing a proof the teacher keeps an eye on the noisy back row and the clock.',
    ],
  ],
  [
    'organising',
    [
      'Yangi sinf rahbari ikki haftada vazifalarni taqsimlab, tarqoq sinfni ahil jamoaga aylantirdi.',
      'Новый классный руководитель за две недели распределил обязанности и сплотил разрозненный класс.',
      'In two weeks the new class teacher shared out duties and made a team of a scattered class.',
    ],
  ],
  [
    'foresight',
    [
      "O'qituvchi mavzuni rejalashda o'quvchilar qayerda xato qilishini oldindan o'ylab, savol tayyorlaydi.",
      'Планируя тему, учитель заранее представляет, где ошибутся ученики, и готовит вопросы.',
      'Planning a topic the teacher pictures where students will slip and prepares questions.',
    ],
  ],
  [
    'economic',
    [
      "Sinf soatida o'quvchilar oylik cho'ntak pulining rejasini tuzib, ortiqcha xarajatni topadi.",
      'На классном часе ученики составляют план карманных денег и находят лишние траты.',
      'In class hour students draw up a budget of pocket money and find needless spending.',
    ],
  ],
  [
    'ecological',
    [
      "O'quvchilar maktab hovlisiga ko'chat ekib, chiqindini saralash haftaligini o'tkazadi.",
      'Ученики сажают деревья во дворе и проводят неделю сортировки мусора.',
      'Students plant trees in the yard and hold a waste-sorting week.',
    ],
  ],
  [
    'legal',
    [
      "Sinfda voyaga yetmaganlarning haq va majburiyatlari haqida huquqshunos bilan suhbat o'tkazildi.",
      'В классе прошла беседа с юристом о правах и обязанностях несовершеннолетних.',
      "A lawyer talked to the class about minors' rights and duties.",
    ],
  ],
  [
    'aesthetic',
    [
      "O'quvchilar milliy naqshlarda simmetriyani topib, o'zlari ham naqsh chizadi va go'zalligini muhokama qiladi.",
      'Ученики находят симметрию в национальных узорах, рисуют свои и обсуждают их красоту.',
      'Students find symmetry in national patterns, draw their own and discuss their beauty.',
    ],
  ],
  [
    'general',
    [
      '"Funksiyalar" bobi tugagach, o\'quvchilar barcha funksiyalarni bitta sxemada solishtiradi.',
      'После главы «Функции» ученики сравнивают все функции на одной схеме.',
      'After the chapter on functions students compare all of them in one scheme.',
    ],
  ],
  [
    'integrated',
    [
      "Tezlanish mavzusini matematika va fizika o'qituvchilari bitta darsda hosila bilan birga o'tdi.",
      'Учителя математики и физики вместе провели урок об ускорении и производной.',
      'The maths and physics teachers taught acceleration and derivatives in one lesson.',
    ],
  ],
  [
    'fixing',
    [
      "O'qituvchi yangi mavzu bermaydi: kecha tushuntirilgan Viyet teoremasi bo'yicha mashqlar ishlanadi.",
      'Новой темы нет: решают упражнения на теорему Виета, объяснённую вчера.',
      "No new topic: the class practises Vieta's theorem explained yesterday.",
    ],
  ],
  [
    'project',
    [
      "Bir oy davomida o'quvchilar maktab hovlisining 1:100 masshtabli rejasini tuzib, komissiya oldida himoya qildi.",
      'За месяц ученики сделали план школьного двора в масштабе 1:100 и защитили его перед комиссией.',
      'In a month students made a 1:100 plan of the school yard and defended it before a panel.',
    ],
  ],
  [
    'problem',
    [
      'Dars "Nega $\\sqrt{2}$ ni kasr ko\'rinishida yozib bo\'lmaydi?" degan savol va muvaffaqiyatsiz urinishlardan boshlandi.',
      'Урок начался с вопроса «Почему $\\sqrt{2}$ нельзя записать дробью?» и неудачных попыток.',
      'The lesson began with "Why can $\\sqrt{2}$ not be written as a fraction?" and failed attempts.',
    ],
  ],
  [
    'differential',
    [
      "Mustaqil ish uch xil: A, B va C darajali kartochkalar o'quvchining tayyorgarligiga qarab berildi.",
      'Самостоятельная работа в трёх вариантах: карточки уровней A, B и C по подготовке ученика.',
      'Independent work came in three versions: cards of level A, B and C according to preparation.',
    ],
  ],
  [
    'heuristic',
    [
      "O'qituvchi javobni aytmay, savol ketidan savol berib, o'quvchilarni uchburchak burchaklari yig'indisiga olib keldi.",
      'Не называя ответа, учитель вопросами подвёл учеников к сумме углов треугольника.',
      'Without giving the answer the teacher led students by questions to the angle sum of a triangle.',
    ],
  ],
  [
    'inclusive',
    [
      "Ko'rishi zaif bola umumiy sinfda o'qiydi; unga yirik shriftli material va oldingi parta ajratilgan.",
      'Слабовидящий ребёнок учится в общем классе; ему дают материалы крупным шрифтом и первую парту.',
      'A child with weak sight learns in a regular class with large-print material and a front desk.',
    ],
  ],
  [
    'cooperative',
    [
      "To'rt kishilik guruhda har kim masalaning bir qismini yechadi, umumiy ball esa hammaning ishiga bog'liq.",
      'В группе из четырёх каждый решает свою часть, а общий балл зависит от работы всех.',
      'In a group of four each solves a part and the score depends on the work of all.',
    ],
  ],
  [
    'tact',
    [
      'O\'quvchi doskada xato qilganda o\'qituvchi uni uyaltirmay, "Qiziq fikr, keling tekshiramiz" deydi.',
      'Когда ученик ошибся у доски, учитель не стыдит его, а говорит: «Интересная мысль, давайте проверим».',
      'When a student errs at the board the teacher does not shame them but says "Interesting, let us check".',
    ],
  ],
  [
    'reflection',
    [
      "Darsdan so'ng o'qituvchi nima ishlagani va nima ishlamaganini yozib, keyingi darsni o'zgartiradi.",
      'После урока учитель записывает, что сработало, а что нет, и меняет следующий урок.',
      'After the lesson the teacher notes what worked and what did not and changes the next one.',
    ],
  ],
  [
    'justice',
    [
      "O'qituvchi hamkasbining farzandiga ham boshqalar bilan bir xil mezonda baho qo'yadi.",
      'Учитель оценивает ребёнка коллеги по тем же критериям, что и остальных.',
      "The teacher marks a colleague's child by the same criteria as everyone else.",
    ],
  ],
  [
    'technique',
    [
      "Shovqin ko'tarilganda o'qituvchi baqirmay, ovozini pasaytirib, pauza qiladi va sinf jim bo'ladi.",
      'Когда поднялся шум, учитель не кричит, а понижает голос, делает паузу, и класс стихает.',
      'When noise rises the teacher does not shout but lowers the voice and pauses, and the class goes quiet.',
    ],
  ],
  [
    'formative',
    [
      "Dars o'rtasida o'quvchilar yashil, sariq yoki qizil kartochka ko'taradi; o'qituvchi shunga qarab tushuntirishni davom ettiradi.",
      'В середине урока ученики поднимают зелёную, жёлтую или красную карточку, и учитель решает, что объяснить ещё.',
      'In mid-lesson students raise a green, yellow or red card and the teacher decides what to explain further.',
    ],
  ],
  [
    'diagnostic',
    [
      "Sentabrning birinchi haftasida 8-sinf o'quvchilarining kasrlar bo'yicha bilimi tekshirildi, baho jurnalga qo'yilmadi.",
      'В первую неделю сентября проверили знания восьмиклассников по дробям без отметок в журнал.',
      'In the first week of September grade 8 was checked on fractions with no marks entered.',
    ],
  ],
  [
    'summative',
    [
      "Chorak oxirida butun bo'lim bo'yicha nazorat ishi olinib, natija jurnalga yozildi.",
      'В конце четверти провели контрольную по всему разделу и записали результат в журнал.',
      'At the end of term a test on the whole unit was held and the results recorded.',
    ],
  ],
  [
    'peer',
    [
      "Juftliklar daftarlarini almashib, doskadagi mezon bo'yicha bir-biriga izoh yozadi.",
      'Пары меняются тетрадями и по критериям на доске пишут друг другу замечания.',
      'Pairs swap notebooks and comment on each other by the criteria on the board.',
    ],
  ],
];

const STANDARD_SITUATIONS: [string, T3][] = [
  [
    'plan',
    [
      "O'qituvchi dars maqsadini o'lchanadigan qilib yozadi va har bosqichga vaqt ajratadi.",
      'Учитель формулирует измеримую цель урока и распределяет время по этапам.',
      'The teacher writes a measurable goal and allots time to each stage of the lesson.',
    ],
  ],
  [
    'plan',
    [
      'Chorak boshida taqvim-mavzu reja tuzilib, laboratoriya va nazorat kunlari belgilandi.',
      'В начале четверти составлен календарно-тематический план с датами практических и контрольных.',
      'At the start of term a calendar plan was drawn up with dates of practical work and tests.',
    ],
  ],
  [
    'plan',
    [
      "O'qituvchi yangi mavzuga kerakli resurslar ro'yxatini tuzib, darsdan oldin tayyorlab qo'ydi.",
      'Учитель составил список ресурсов для новой темы и подготовил их до урока.',
      'The teacher listed the resources for the new topic and prepared them before the lesson.',
    ],
  ],
  [
    'effect',
    [
      "Tushuntirish yetmaganini ko'rgan o'qituvchi darsning o'zida usulni almashtirib, modelda ko'rsatdi.",
      'Увидев, что объяснения мало, учитель прямо на уроке сменил приём и показал на модели.',
      'Seeing that the explanation was not enough the teacher switched to a model during the lesson.',
    ],
  ],
  [
    'effect',
    [
      "Darsda har bir o'quvchi ishlashi uchun frontal, juftlik va mustaqil ish almashtirib turiladi.",
      'Чтобы на уроке работал каждый, чередуются фронтальная, парная и самостоятельная работа.',
      'To keep everyone working, whole-class, pair and independent work alternate in the lesson.',
    ],
  ],
  [
    'effect',
    [
      "GeoGebra yordamida o'quvchilar parabolani harakatlantirib, koeffitsiyentlar ta'sirini kuzatdi.",
      'С помощью GeoGebra ученики двигали параболу и наблюдали влияние коэффициентов.',
      'With GeoGebra students moved a parabola and observed the effect of the coefficients.',
    ],
  ],
  [
    'assess',
    [
      'Nazorat ishidan keyin har bir daftarga "nimasi yaxshi, nimani takrorlash kerak" deb yozildi.',
      'После контрольной в каждой тетради написано, что получилось и что повторить.',
      'After the test each notebook got a note: what is good and what to revise.',
    ],
  ],
  [
    'assess',
    [
      "O'qituvchi masala yechimi uchun ball mezonini oldindan e'lon qildi va shu bo'yicha tekshirdi.",
      'Учитель заранее объявил критерии баллов за решение и проверил по ним.',
      'The teacher announced the marking criteria beforehand and marked by them.',
    ],
  ],
  [
    'assess',
    [
      "Test natijasidan qaysi savolda ko'pchilik xato qilgani tahlil qilinib, o'quvchilarga tushuntirildi.",
      'По итогам теста разобрали, где ошиблось большинство, и объяснили ученикам.',
      'The test was analysed for the most missed question and this was explained to students.',
    ],
  ],
  [
    'educate',
    [
      "Sinf rahbari keksalar uyiga tashrif uyushtirdi, keyin o'quvchilar bilan mehr haqida suhbatlashdi.",
      'Классный руководитель организовал посещение дома престарелых, потом поговорил с учениками о доброте.',
      'The class teacher arranged a visit to a home for the elderly and then talked with students about kindness.',
    ],
  ],
  [
    'educate',
    [
      '"Kitobxon sinf" tadbiri o\'tkazilib, o\'quvchilar halollik haqidagi hikoyani muhokama qildi.',
      'Прошло мероприятие «Читающий класс», ученики обсудили рассказ о честности.',
      'At a "Reading class" event students discussed a story about honesty.',
    ],
  ],
  [
    'educate',
    [
      "Sinf jamoasi birgalikda o'z odob qoidalarini ishlab chiqdi va ularga amal qilishga kelishdi.",
      'Класс вместе выработал свои правила поведения и договорился их соблюдать.',
      'The class worked out its own rules of conduct and agreed to keep them.',
    ],
  ],
  [
    'safe',
    [
      "O'quvchini mazax qilish holati sezilishi bilan o'qituvchi uni to'xtatib, sinfda hurmat qoidasini tikladi.",
      'Заметив травлю ученика, учитель сразу пресёк её и восстановил в классе правило уважения.',
      'Noticing a student being bullied the teacher stopped it at once and restored the rule of respect.',
    ],
  ],
  [
    'safe',
    [
      'Amaliy ishdan oldin sirkul va qaychi bilan ishlash qoidalari eslatildi, xona yoritilishi tekshirildi.',
      'Перед практической работой напомнили правила работы с циркулем и ножницами, проверили освещение.',
      'Before practical work the rules for compasses and scissors were recalled and the lighting checked.',
    ],
  ],
  [
    'safe',
    [
      'Sinfda "xato qilish mumkin" qoidasi bor, shuning uchun o\'quvchilar savol berishdan qo\'rqmaydi.',
      'В классе действует правило «ошибаться можно», поэтому ученики не боятся спрашивать.',
      'The class has the rule "mistakes are allowed", so students are not afraid to ask.',
    ],
  ],
  [
    'grow',
    [
      "O'qituvchi o'z darsini videoga olib, kamchiligini aniqladi va onlayn kursga yozildi.",
      'Учитель записал свой урок на видео, нашёл слабые места и записался на онлайн-курс.',
      'The teacher filmed a lesson, found weak points and enrolled in an online course.',
    ],
  ],
  [
    'grow',
    [
      "O'qituvchi uch oylik shaxsiy rivojlanish rejasini tuzib, har oy natijasini tekshiradi.",
      'Учитель составил план саморазвития на три месяца и ежемесячно проверяет результат.',
      'The teacher made a three-month development plan and checks the result every month.',
    ],
  ],
  [
    'grow',
    [
      "O'qituvchi yangi metodika bo'yicha maqola o'qib, uni sinab ko'rdi va natijani yozib bordi.",
      'Учитель прочёл статью о новой методике, опробовал её и записал результаты.',
      'The teacher read an article on a new method, tried it and recorded the results.',
    ],
  ],
  [
    'cooperate',
    [
      'Uy vazifasi haqida ota-ona bilan suhbatlashilib, bolaga uyda yordam berish rejasi kelishildi.',
      'О домашних заданиях поговорили с родителем и согласовали план помощи ребёнку дома.',
      'Homework was discussed with a parent and a plan of help at home was agreed.',
    ],
  ],
  [
    'cooperate',
    [
      "Matematika va informatika o'qituvchilari qiynalayotgan o'quvchi uchun umumiy yordam yo'lini kelishdi.",
      'Учителя математики и информатики согласовали общий план помощи отстающему ученику.',
      'The maths and computing teachers agreed on joint help for a struggling student.',
    ],
  ],
  [
    'cooperate',
    [
      "O'qituvchi ochiq dars o'tib, hamkasblarining fikrini so'radi va o'zi ham ularning darsini kuzatdi.",
      'Учитель провёл открытый урок, спросил мнение коллег и сам посетил их уроки.',
      "The teacher gave an open lesson, asked colleagues' opinion and visited theirs.",
    ],
  ],
];

const METHOD_SITUATIONS: [string, T3][] = [
  [
    'induction',
    [
      "O'quvchilar $1$; $1+3$; $1+3+5$; $1+3+5+7$ yig'indilarni hisoblab, toq sonlar yig'indisi $n^2$ ekanini taxmin qildi.",
      'Ученики вычислили $1$; $1+3$; $1+3+5$; $1+3+5+7$ и предположили, что сумма нечётных чисел равна $n^2$.',
      'Students computed $1$, $1+3$, $1+3+5$, $1+3+5+7$ and guessed that the sum of odd numbers is $n^2$.',
    ],
  ],
  [
    'induction',
    [
      "Bir nechta uchburchakning burchaklarini o'lchab, yig'indisi har doim $180^\\circ$ degan xulosaga kelindi.",
      'Измерив углы нескольких треугольников, пришли к выводу, что сумма всегда $180^\\circ$.',
      'After measuring the angles of several triangles the class concluded the sum is always $180^\\circ$.',
    ],
  ],
  [
    'deduction',
    [
      "Romb parallelogramm ekanidan uning diagonallari kesishish nuqtasida teng ikkiga bo'linishi keltirib chiqarildi.",
      'Из того, что ромб — параллелограмм, вывели, что его диагонали делятся точкой пересечения пополам.',
      'Since a rhombus is a parallelogram, it was concluded that its diagonals bisect each other.',
    ],
  ],
  [
    'deduction',
    [
      "Diskriminant haqidagi umumiy qoida $x^2+x+5=0$ tenglamaga qo'llanib, haqiqiy ildiz yo'qligi aytildi.",
      'Общее правило о дискриминанте применили к $x^2+x+5=0$ и заключили, что действительных корней нет.',
      'The general rule on the discriminant was applied to $x^2+x+5=0$: no real roots.',
    ],
  ],
  [
    'analysis',
    [
      '"Yuzni topish uchun balandlik kerak, balandlik uchun esa katet kerak" deb masala oxiridan boshlab muhokama qilindi.',
      'Задачу разбирали с конца: «для площади нужна высота, а для высоты нужен катет».',
      'The problem was discussed from the end: "for the area we need the height, for the height we need the leg".',
    ],
  ],
  [
    'analysis',
    [
      "O'qituvchi \"Tasdiqni isbotlash uchun nimani ko'rsatish yetarli?\" deb so'rab, sinfni berilganlarga qaytardi.",
      'Учитель спросил: «Что достаточно показать, чтобы доказать утверждение?» — и вернул класс к данным.',
      'The teacher asked "What is it enough to show to prove this?" and led the class back to the givens.',
    ],
  ],
  [
    'synthesis',
    [
      'Berilgan ikki tomon va burchakdan uchinchi tomon, undan perimetr, undan ichki aylana radiusi topildi.',
      'По двум сторонам и углу нашли третью сторону, затем периметр, затем радиус вписанной окружности.',
      'From two sides and the angle they found the third side, then the perimeter, then the inradius.',
    ],
  ],
  [
    'synthesis',
    [
      'Isbot shartdagi ma\'lumotdan boshlanib, har qatorda "demak" bilan xulosaga qarab yozib borildi.',
      'Доказательство записали от условия к выводу, строка за строкой, через «следовательно».',
      'The proof was written from the givens to the conclusion, line by line with "therefore".',
    ],
  ],
  [
    'analogy',
    [
      "Tekislikdagi masofa formulasidan foydalanib, o'quvchilar fazodagi formulani o'xshashlik bo'yicha taxmin qildi.",
      'По формуле расстояния на плоскости ученики по сходству угадали формулу для пространства.',
      'From the distance formula in the plane students guessed the one in space by likeness.',
    ],
  ],
  [
    'analogy',
    [
      'Kasrlarni qisqartirish qoidasi eslatilib, algebraik kasrlarni ham xuddi shunday qisqartirish taklif qilindi.',
      'Вспомнили сокращение обычных дробей и предложили так же сокращать алгебраические.',
      'Cancelling ordinary fractions was recalled and algebraic ones were treated in the same way.',
    ],
  ],
  [
    'modelling',
    [
      "Taksi narxi $y=4000+2500x$ funksiya bilan ifodalanib, qaysi masofada arzonroq bo'lishi aniqlandi.",
      'Цену такси записали функцией $y=4000+2500x$ и выяснили, на каком расстоянии она выгоднее.',
      'The taxi fare was written as $y=4000+2500x$ and used to find when it is cheaper.',
    ],
  ],
  [
    'modelling',
    [
      "O'quvchilar xonani bo'yash xarajatini chizma va tenglama orqali hisoblab, natijani haqiqiy narx bilan solishtirdi.",
      'Ученики рассчитали стоимость покраски комнаты по чертежу и уравнению и сравнили с реальной ценой.',
      'Students worked out the cost of painting a room by a drawing and an equation and compared it with the real price.',
    ],
  ],
  [
    'contradiction',
    [
      "$\\sqrt{2}$ ratsional son deb olinib, qisqarmas kasrning surat va maxraji juft chiqishi ko'rsatildi.",
      'Предположили, что $\\sqrt{2}$ рационально, и получили, что числитель и знаменатель несократимой дроби чётны.',
      'Assuming $\\sqrt{2}$ rational, the numerator and denominator of a reduced fraction both came out even.',
    ],
  ],
  [
    'contradiction',
    [
      "Tub sonlar chekli deb faraz qilinib, ularning ko'paytmasiga $1$ qo'shish orqali zid natija olindi.",
      'Предположили, что простых чисел конечное число, и, прибавив $1$ к их произведению, пришли к нелепости.',
      'Primes were assumed finite in number; adding $1$ to their product gave an absurd result.',
    ],
  ],
  [
    'counterexample',
    [
      '"$n^2+n+41$ har doim tub" degan fikrga o\'quvchi $n=41$ ni qo\'yib javob berdi.',
      'На утверждение «$n^2+n+41$ всегда простое» ученик ответил подстановкой $n=41$.',
      'To the claim "$n^2+n+41$ is always prime" a student replied with $n=41$.',
    ],
  ],
  [
    'counterexample',
    [
      "\"Diagonallari teng to'rtburchak to'g'ri to'rtburchakdir\" degan gapga teng yonli trapetsiya ko'rsatildi.",
      'На фразу «четырёхугольник с равными диагоналями — прямоугольник» показали равнобедренную трапецию.',
      'To "a quadrilateral with equal diagonals is a rectangle" an isosceles trapezoid was shown.',
    ],
  ],
  [
    'generalisation',
    [
      "$a^2\\cdot a^3=a^5$ xossasi natural darajadan butun va ratsional darajaga ko'chirildi.",
      'Свойство $a^2\\cdot a^3=a^5$ перенесли с натуральных показателей на целые и рациональные.',
      'The property $a^2\\cdot a^3=a^5$ was carried over from natural to integer and rational exponents.',
    ],
  ],
  [
    'generalisation',
    [
      "Pifagor teoremasidan ixtiyoriy burchakli uchburchak uchun kosinuslar teoremasiga o'tildi.",
      'От теоремы Пифагора перешли к теореме косинусов для любого треугольника.',
      'From the theorem of Pythagoras the class moved to the law of cosines for any triangle.',
    ],
  ],
];

function situation(list: [string, T3][], ask: T3) {
  return (r: Rng): Draft => {
    const [id, text] = r.pick(list);
    const x = find(id);
    const [a, b, d] = r.shuffle(byGroup(x.g).filter((y) => y !== x)) as [Concept, Concept, Concept];
    const g = GROUPS[x.g]!;
    return mc(
      T(
        `${text[0]}\n${ask[0]} (${g[0]})`,
        `${text[1]}\n${ask[1]} (${g[1]})`,
        `${text[2]}\n${ask[2]} (${g[2]})`,
      ),
      O(x.t),
      [a, b, d].map((y) => O(y.t)),
      [
        T(
          "Vaziyatdagi asosiy harakatni ajratamiz va ta'riflar bilan solishtiramiz.",
          'Выделяем главное действие в ситуации и сравниваем с определениями.',
          'Pick out the main action and compare it with the definitions.',
        ),
        line(x),
        others([a, b, d]),
      ],
      H(
        T(
          "Vaziyatda aynan nima qilinayotganini bitta fe'l bilan ayting.",
          'Назовите одним глаголом, что именно делают в этой ситуации.',
          'Say with one verb what exactly is being done here.',
        ),
        notThis(a),
        notThis(b),
      ),
    );
  };
}
const ASK: T3 = [
  'Bu qaysi tushunchaga misol?',
  'Примером чего это является?',
  'What is this an example of?',
];

// ───────────── longer cases ─────────────

interface Case {
  q: T3;
  /** first option correct */
  o: [T3, T3, T3, T3];
  why: T3;
}

const STANDARD_CASES: Case[] = [
  {
    q: [
      "Nazorat ishida sinfning yarmi bitta masalada bir xil xato qildi. O'qituvchining eng to'g'ri ishi qaysi?",
      'Половина класса одинаково ошиблась в одной задаче контрольной. Что правильнее всего сделать учителю?',
      'Half of the class made the same mistake in one test problem. What is the best step for the teacher?',
    ],
    o: [
      [
        'Xato sababini tahlil qilib, shu mavzuni boshqa usulda qayta tushuntirish',
        'Разобрать причину ошибки и объяснить тему заново другим способом',
        'Analyse the cause and explain the topic again in another way',
      ],
      [
        "Past baho qo'yib, yangi mavzuga o'tish",
        'Поставить низкие отметки и перейти к новой теме',
        'Give low marks and go on to a new topic',
      ],
      [
        "Xato qilganlarga shu masalani o'n marta ko'chirtirish",
        'Заставить ошибшихся переписать задачу десять раз',
        'Make them copy the problem ten times',
      ],
      ['Ota-onalarga shikoyat qilish', 'Пожаловаться родителям', 'Complain to the parents'],
    ],
    why: [
      "Ommaviy bir xil xato o'quvchida emas, tushuntirishda bo'shliq borligini ko'rsatadi. Baholash natijasi o'qitishni tuzatishga xizmat qiladi.",
      'Одинаковая ошибка у многих говорит о пробеле в объяснении, а не в учениках. Результат оценивания служит исправлению обучения.',
      'The same mistake by many points to a gap in teaching, not in the students. Assessment results serve to correct teaching.',
    ],
  },
  {
    q: [
      "Dars rejasida o'quv maqsadi qaysi ko'rinishda to'g'ri yozilgan?",
      'Какая формулировка учебной цели в плане урока верна?',
      'Which learning goal in a lesson plan is worded correctly?',
    ],
    o: [
      [
        "O'quvchi diskriminant yordamida kvadrat tenglamaning ildizlar sonini aniqlaydi",
        'Ученик определяет число корней квадратного уравнения по дискриминанту',
        'The student determines the number of roots of a quadratic by the discriminant',
      ],
      [
        "Kvadrat tenglama mavzusini o'tish",
        'Пройти тему «Квадратные уравнения»',
        'Cover the topic of quadratic equations',
      ],
      [
        "O'quvchilarda qiziqish uyg'otish",
        'Пробудить интерес у учеников',
        'Arouse interest in students',
      ],
      [
        "Darslikdagi 5-paragrafni o'qib chiqish",
        'Прочитать параграф 5 учебника',
        'Read section 5 of the textbook',
      ],
    ],
    why: [
      "To'g'ri maqsad o'quvchi harakatini bildiradi va uni tekshirib bo'ladi. Qolganlari o'qituvchi ishi yoki o'lchab bo'lmaydigan niyat.",
      'Верная цель описывает действие ученика и поддаётся проверке. Остальное — действия учителя или неизмеримые намерения.',
      'A good goal names an action of the student that can be checked. The rest are teacher actions or intentions that cannot be measured.',
    ],
  },
  {
    q: [
      'Qayta aloqaning eng samarali shakli qaysi?',
      'Какая обратная связь наиболее действенна?',
      'Which feedback is the most effective?',
    ],
    o: [
      [
        "\"Tenglamani to'g'ri tuzgansiz; ildizni sohaga tekshirish qolib ketgan, 3-qatorni ko'ring\"",
        '«Уравнение составлено верно; не проверена область определения, посмотрите строку 3»',
        '"The equation is right; you did not check the domain, look at line 3"',
      ],
      ['"Barakalla, zo\'r!"', '«Молодец, отлично!»', '"Well done, great!"'],
      ['"3 baho"', '«Оценка 3»', '"Mark: 3"'],
      ['"Sinfdoshingizniki yaxshiroq"', '«У одноклассника лучше»', '"Your classmate did better"'],
    ],
    why: [
      "Samarali qayta aloqa aniq, ishga qaratilgan va keyingi qadamni ko'rsatadi; umumiy maqtov, quruq baho va solishtirish buni bermaydi.",
      'Действенная обратная связь конкретна, касается работы и показывает следующий шаг; общая похвала, голая отметка и сравнение этого не дают.',
      'Good feedback is specific, about the work and shows the next step; vague praise, a bare mark or comparison do not.',
    ],
  },
  {
    q: [
      "Ota-ona farzandining bahosi past deb g'azab bilan keldi. O'qituvchi avval nima qiladi?",
      'Родитель пришёл рассерженным из-за низкой отметки ребёнка. Что учитель делает сначала?',
      "A parent comes angry about the child's low mark. What does the teacher do first?",
    ],
    o: [
      [
        "Xotirjam tinglaydi, so'ng ish va mezonni birga ko'rib chiqishni taklif qiladi",
        'Спокойно выслушивает и предлагает вместе посмотреть работу и критерии',
        'Listens calmly and suggests looking at the work and the criteria together',
      ],
      [
        "Janjal bo'lmasligi uchun bahoni oshirib qo'yadi",
        'Повышает отметку, чтобы не было ссоры',
        'Raises the mark to avoid a quarrel',
      ],
      [
        'Suhbatdan bosh tortib, direktorga yuboradi',
        'Отказывается говорить и отправляет к директору',
        'Refuses to talk and sends the parent to the head',
      ],
      [
        'Bolaning kamchiliklarini boshqalar oldida sanaydi',
        'Перечисляет недостатки ребёнка при посторонних',
        "Lists the child's faults in front of others",
      ],
    ],
    why: [
      'Hamkorlik tinglashdan va dalildan boshlanadi. Asossiz baho oshirish adolatni, ommaviy tanqid bolaning izzatini buzadi.',
      'Сотрудничество начинается с выслушивания и фактов. Необоснованная отметка нарушает справедливость, публичная критика — достоинство ребёнка.',
      "Cooperation starts with listening and facts. A groundless mark breaks fairness, public criticism the child's dignity.",
    ],
  },
  {
    q: [
      "Sinfda bir o'quvchi muntazam mazax qilinmoqda. Kasb standartiga mos harakat qaysi?",
      'Одного ученика в классе постоянно травят. Какое действие отвечает профстандарту?',
      'One student is being bullied regularly. Which action meets the professional standard?',
    ],
    o: [
      [
        "Holatni darhol to'xtatib, sinf bilan ishlash, psixolog va ota-onalarni jalb qilish",
        'Сразу пресечь, поработать с классом, привлечь психолога и родителей',
        'Stop it at once, work with the class, involve the psychologist and parents',
      ],
      [
        "Bolalar o'zlari hal qiladi deb kutish",
        'Ждать, что дети разберутся сами',
        'Wait for the children to sort it out',
      ],
      [
        "Jabrlangan bolani boshqa sinfga o'tkazish",
        'Перевести пострадавшего в другой класс',
        'Move the victim to another class',
      ],
      [
        "Mazax qilganlarni sinf oldida so'kish",
        'Отругать обидчиков перед классом',
        'Scold the bullies before the class',
      ],
    ],
    why: [
      "Xavfsiz muhitni ta'minlash o'qituvchining majburiyati: darhol to'xtatish va tizimli ish. Kutish yoki jabrlanganni ko'chirish sababni qoldiradi.",
      'Безопасная среда — обязанность учителя: немедленно остановить и работать системно. Ожидание или перевод пострадавшего не устраняют причину.',
      'A safe environment is the duty of the teacher: stop it at once and work systematically. Waiting or moving the victim leaves the cause.',
    ],
  },
  {
    q: [
      "O'qituvchi kasbiy o'sish rejasini nimadan boshlagani ma'qul?",
      'С чего учителю лучше начать план профессионального роста?',
      'What should a teacher start a professional growth plan with?',
    ],
    o: [
      [
        "O'z darslari va o'quvchilar natijasini tahlil qilib, ehtiyojni aniqlashdan",
        'С анализа своих уроков и результатов учеников и определения потребностей',
        'With analysing own lessons and student results to find the need',
      ],
      [
        'Eng qimmat kursga yozilishdan',
        'С записи на самый дорогой курс',
        'With enrolling in the most expensive course',
      ],
      [
        "Hamkasbining rejasini ko'chirishdan",
        'С копирования плана коллеги',
        "With copying a colleague's plan",
      ],
      [
        "Sertifikatlar sonini ko'paytirishdan",
        'С увеличения числа сертификатов',
        'With collecting more certificates',
      ],
    ],
    why: [
      'Rivojlanish rejasi aniqlangan ehtiyojga tayanadi, aks holda kurs va sertifikat darsni yaxshilamaydi.',
      'План развития опирается на выявленную потребность, иначе курсы и сертификаты не улучшат урок.',
      'A growth plan rests on a need that was found; otherwise courses and certificates do not improve lessons.',
    ],
  },
  {
    q: [
      "O'quvchilarning tayyorgarligi juda har xil sinfda qaysi reja maqsadga muvofiq?",
      'Какой план подходит классу с очень разной подготовкой?',
      'Which plan suits a class with very different preparation?',
    ],
    o: [
      [
        'Umumiy maqsad, uch darajali topshiriq va yordamga muhtojlarga tayanch material',
        'Общая цель, задания трёх уровней и опорные материалы тем, кому нужна помощь',
        'One goal, tasks at three levels and support material for those who need it',
      ],
      [
        "Faqat kuchli o'quvchilarga mos masalalar",
        'Задачи только для сильных',
        'Problems for strong students only',
      ],
      ['Faqat eng oson masalalar', 'Только самые лёгкие задачи', 'Only the easiest problems'],
      [
        'Kuchsizlarni darsdan ozod qilish',
        'Освободить слабых от урока',
        'Excuse the weak ones from class',
      ],
    ],
    why: [
      "Differensiallash umumiy maqsadni saqlab, yo'lni moslashtiradi. Bir tomonlama tanlov sinfning bir qismini o'qishdan chetda qoldiradi.",
      'Дифференциация сохраняет общую цель и приспосабливает путь. Односторонний выбор оставляет часть класса без обучения.',
      'Differentiation keeps the goal and adapts the path. A one-sided choice leaves part of the class out.',
    ],
  },
  {
    q: [
      "Summativ baholash natijasi haqida qaysi fikr to'g'ri?",
      'Какое утверждение о суммативном оценивании верно?',
      'Which statement about summative assessment is right?',
    ],
    o: [
      [
        "U bo'lim yakunidagi erishilgan darajani qayd etadi va mezonga tayanadi",
        'Оно фиксирует достигнутый к концу раздела уровень и опирается на критерии',
        'It records the level reached at the end of a unit and rests on criteria',
      ],
      [
        "U har darsda qayta aloqa berish uchun o'tkaziladi",
        'Оно проводится на каждом уроке ради обратной связи',
        'It is held in every lesson for feedback',
      ],
      [
        "U yil boshida bo'shliqni aniqlaydi",
        'Оно выявляет пробелы в начале года',
        'It finds gaps at the start of the year',
      ],
      [
        "Unda mezon e'lon qilinmaydi",
        'В нём критерии не объявляются',
        'Its criteria are not announced',
      ],
    ],
    why: [
      "Har darsdagi qayta aloqa formativ, yil boshidagi tekshiruv diagnostik baholash. Mezon esa har qanday baholashda ochiq bo'lishi kerak.",
      'Обратная связь на каждом уроке — формативное, проверка в начале года — диагностическое оценивание. Критерии открыты всегда.',
      'Feedback in every lesson is formative, a check at the start of the year is diagnostic. Criteria are always open.',
    ],
  },
  {
    q: [
      "O'quvchi doim uy vazifasini bajarmay keladi. Birinchi qadam qaysi?",
      'Ученик постоянно приходит без домашнего задания. Каков первый шаг?',
      'A student keeps coming without homework. What is the first step?',
    ],
    o: [
      [
        "O'quvchi bilan yakkama-yakka suhbatlashib, sababini aniqlash",
        'Поговорить с учеником наедине и выяснить причину',
        'Talk to the student in private and find out why',
      ],
      ["Har kuni 2 baho qo'yish", 'Каждый день ставить двойку', 'Give a fail every day'],
      ['Sinf oldida uyaltirish', 'Пристыдить перед классом', 'Shame the student before the class'],
      ["Unga uy vazifasi bermay qo'yish", 'Перестать задавать ему на дом', 'Stop giving homework'],
    ],
    why: [
      'Sababni bilmay tanlangan chora ishlamaydi: tushunmaslik, oilaviy sharoit va vaqtni boshqara olmaslik turlicha yordam talab qiladi.',
      'Мера без знания причины не работает: непонимание, семейные обстоятельства и неумение планировать время требуют разной помощи.',
      'A measure without knowing the cause does not work: not understanding, family conditions and poor time planning need different help.',
    ],
  },
  {
    q: [
      "Dars samaradorligining eng ishonchli ko'rsatkichi qaysi?",
      'Какой показатель эффективности урока самый надёжный?',
      'Which is the most reliable sign of an effective lesson?',
    ],
    o: [
      [
        "Dars oxirida o'quvchilar maqsadda belgilangan topshiriqni mustaqil bajarishi",
        'К концу урока ученики сами выполняют задание, указанное в цели',
        'By the end students do the task named in the goal on their own',
      ],
      [
        "O'qituvchining ko'p gapirgani",
        'То, что учитель много говорил',
        'The teacher talked a lot',
      ],
      ["Slaydlarning ko'pligi", 'Большое число слайдов', 'A large number of slides'],
      ['Sinfning mutlaq jimligi', 'Полная тишина в классе', 'Complete silence in class'],
    ],
    why: [
      "Samaradorlik o'quvchi natijasi bilan o'lchanadi, o'qituvchi faolligi yoki tashqi belgilar bilan emas.",
      'Эффективность измеряется результатом ученика, а не активностью учителя или внешними признаками.',
      'Effectiveness is measured by what students can do, not by teacher activity or outward signs.',
    ],
  },
  {
    q: [
      "Baholashdan norozi o'quvchi ishini qayta ko'rishni so'radi. To'g'ri yondashuv qaysi?",
      'Несогласный с отметкой ученик просит пересмотреть работу. Какой подход верен?',
      'A student disagrees with a mark and asks for a review. Which approach is right?',
    ],
    o: [
      [
        "Mezon bo'yicha birga tekshirib, xato topilsa bahoni tuzatish",
        'Вместе проверить по критериям и исправить отметку, если найдена ошибка',
        'Check together by the criteria and correct the mark if an error is found',
      ],
      [
        '"O\'qituvchi xato qilmaydi" deb rad etish',
        'Отказать: «учитель не ошибается»',
        'Refuse: "teachers make no mistakes"',
      ],
      ["Ko'rmasdan bahoni oshirish", 'Повысить отметку не глядя', 'Raise the mark without looking'],
      [
        'Norozilik uchun bahoni pasaytirish',
        'Снизить отметку за недовольство',
        'Lower the mark for complaining',
      ],
    ],
    why: [
      "Ochiq mezon va xatoni tan olish adolat hamda o'qituvchi obro'sini mustahkamlaydi.",
      'Открытые критерии и признание ошибки укрепляют справедливость и авторитет учителя.',
      "Open criteria and admitting an error strengthen fairness and the teacher's authority.",
    ],
  },
  {
    q: [
      "Yangi ish boshlagan hamkasb sinfni boshqarishda qiynalyapti. Tajribali o'qituvchi uchun eng maqbul yordam qaysi?",
      'Начинающему коллеге трудно управлять классом. Какая помощь опытного учителя наиболее уместна?',
      'A new colleague finds it hard to manage a class. What help from an experienced teacher is best?',
    ],
    o: [
      [
        "O'zaro dars kuzatish va kuzatuvni xolis muhokama qilish",
        'Взаимное посещение уроков и доброжелательное обсуждение',
        "Visiting each other's lessons and discussing them kindly",
      ],
      [
        "Uning darsini o'zi o'tib berish",
        'Проводить уроки за него',
        'Teaching the lessons for them',
      ],
      [
        "Kamchiligini yig'ilishda e'lon qilish",
        'Огласить недостатки на собрании',
        'Announcing the faults at a meeting',
      ],
      [
        '"Vaqt o\'tib o\'rganib ketasiz" deyish',
        'Сказать: «со временем научитесь»',
        'Saying "you will learn in time"',
      ],
    ],
    why: [
      "Hamkasblar bilan hamkorlik mustaqil o'sishga yordam beradi: kuzatish, tahlil va aniq maslahat.",
      'Сотрудничество помогает расти самостоятельно: наблюдение, анализ и конкретный совет.',
      'Cooperation helps a colleague grow: observation, analysis and concrete advice.',
    ],
  },
];

const METHOD_CASES: Case[] = [
  {
    q: [
      "O'quvchi $\\sqrt{a^2+b^2}=a+b$ deb yozdi. Metodik jihatdan eng foydali javob qaysi?",
      'Ученик написал $\\sqrt{a^2+b^2}=a+b$. Какой ответ методически полезнее?',
      'A student wrote $\\sqrt{a^2+b^2}=a+b$. Which reply is the most useful?',
    ],
    o: [
      [
        '"$a=3$, $b=4$ ni qo\'yib, ikkala tomonni hisoblab ko\'ring"',
        '«Подставьте $a=3$, $b=4$ и вычислите обе части»',
        '"Put $a=3$, $b=4$ and compute both sides"',
      ],
      ["\"Noto'g'ri, o'tiring\"", '«Неверно, садитесь»', '"Wrong, sit down"'],
      ['"Qoidani besh marta yozing"', '«Напишите правило пять раз»', '"Write the rule five times"'],
      [
        '"Bu imtihonda tushmaydi"',
        '«Этого не будет на экзамене»',
        '"This will not be in the exam"',
      ],
    ],
    why: [
      "Qarshi misol o'quvchiga xatosini o'zi ko'rish imkonini beradi: $\\sqrt{25}=5$, $3+4=7$.",
      'Контрпример позволяет ученику самому увидеть ошибку: $\\sqrt{25}=5$, а $3+4=7$.',
      'A counterexample lets the student see the mistake: $\\sqrt{25}=5$ but $3+4=7$.',
    ],
  },
  {
    q: [
      "$x^2=5x$ tenglamani o'quvchi $x$ ga bo'lib, faqat $x=5$ ni topdi. O'qituvchi nimaga e'tibor qaratishi kerak?",
      'Решая $x^2=5x$, ученик разделил на $x$ и получил только $x=5$. На что должен указать учитель?',
      'Solving $x^2=5x$ a student divided by $x$ and got only $x=5$. What should the teacher point out?',
    ],
    o: [
      [
        "Nolga teng bo'lishi mumkin bo'lgan ifodaga bo'lganda ildiz yo'qolishiga",
        'На потерю корня при делении на выражение, которое может быть нулём',
        'That dividing by an expression that may be zero loses a root',
      ],
      [
        "Tenglama noto'g'ri tuzilganiga",
        'На то, что уравнение составлено неверно',
        'That the equation is set up wrongly',
      ],
      [
        'Diskriminant formulasi yodlanmaganiga',
        'На то, что не выучена формула дискриминанта',
        'That the discriminant formula was not learned',
      ],
      [
        "Chet ildiz paydo bo'lganiga",
        'На появление постороннего корня',
        'That an extraneous root appeared',
      ],
    ],
    why: [
      "$x=0$ ham ildiz. To'g'ri yo'l: $x(x-5)=0$. Bo'lish teng kuchlilikni buzadi va ildizni yo'qotadi, chet ildiz qo'shmaydi.",
      '$x=0$ тоже корень. Верный путь: $x(x-5)=0$. Деление нарушает равносильность и теряет корень, а не добавляет посторонний.',
      '$x=0$ is a root too. The right way is $x(x-5)=0$. Division breaks equivalence and loses a root; it adds none.',
    ],
  },
  {
    q: [
      "Kasr tushunchasini birinchi marta kiritishda qaysi ketma-ketlik to'g'ri?",
      'Какой порядок верен при первом введении понятия дроби?',
      'Which order is right when fractions are introduced for the first time?',
    ],
    o: [
      [
        "Buyumni teng bo'lish, rasm, belgi $\\frac{a}{b}$, mashq",
        'Деление предмета на равные части, рисунок, запись $\\frac{a}{b}$, упражнения',
        'Dividing an object equally, a drawing, the notation $\\frac{a}{b}$, practice',
      ],
      [
        'Belgi $\\frac{a}{b}$, qoidalar, rasm, buyum',
        'Запись $\\frac{a}{b}$, правила, рисунок, предмет',
        'The notation $\\frac{a}{b}$, rules, a drawing, an object',
      ],
      [
        "Kasrlarni qo'shish, so'ng ta'rif",
        'Сложение дробей, затем определение',
        'Adding fractions, then the definition',
      ],
      ['Test, tushuntirish, test', 'Тест, объяснение, тест', 'A test, an explanation, a test'],
    ],
    why: [
      'Aniqdan mavhumga: predmet, tasvir, belgi. Belgidan boshlash mazmunsiz yodlashga olib keladi.',
      'От конкретного к абстрактному: предмет, образ, знак. Начало со знака ведёт к бессмысленному заучиванию.',
      'From concrete to abstract: object, picture, symbol. Starting with symbols leads to empty memorising.',
    ],
  },
  {
    q: [
      '"Pifagor teoremasi" darsining muammoli boshlanishi qaysi?',
      'Какое начало урока «Теорема Пифагора» является проблемным?',
      'Which opening of a lesson on Pythagoras is problem-based?',
    ],
    o: [
      [
        '"Tomonlari 3 m va 4 m bo\'lgan hovlining diagonalini o\'lchamasdan topa olamizmi?"',
        '«Можно ли найти диагональ двора 3 м на 4 м, не измеряя её?»',
        '"Can we find the diagonal of a 3 m by 4 m yard without measuring it?"',
      ],
      [
        '"Daftarga teoremani yozing"',
        '«Запишите теорему в тетрадь»',
        '"Write the theorem in your notebooks"',
      ],
      ['"Darslikning 45-betini oching"', '«Откройте страницу 45»', '"Open page 45"'],
      ['"Pifagor qachon yashagan?"', '«Когда жил Пифагор?»', '"When did Pythagoras live?"'],
    ],
    why: [
      "Muammoli savolga eski bilim yetmaydi va u yangi teoremaga ehtiyoj tug'diradi. Tarixiy savol qiziq, lekin muammo yaratmaydi.",
      'На проблемный вопрос не хватает старых знаний, и возникает потребность в теореме. Исторический вопрос интересен, но проблемы не создаёт.',
      'Old knowledge is not enough for a problem question, so the theorem becomes needed. A history question is interesting but sets no problem.',
    ],
  },
  {
    q: [
      'Matnli masala yechishda qaysi tartib Poya bosqichlariga mos?',
      'Какой порядок решения задачи соответствует этапам Пойа?',
      "Which order matches Pólya's stages of problem solving?",
    ],
    o: [
      [
        'Shartni tushunish, reja tuzish, rejani bajarish, natijani tekshirish',
        'Понять условие, составить план, выполнить план, проверить результат',
        'Understand the problem, make a plan, carry it out, look back',
      ],
      [
        "Reja tuzish, shartni o'qish, hisoblash, baho qo'yish",
        'Составить план, прочитать условие, вычислить, поставить отметку',
        'Make a plan, read the problem, compute, give a mark',
      ],
      [
        "Hisoblash, tekshirish, shartni o'qish, reja",
        'Вычислить, проверить, прочитать условие, составить план',
        'Compute, check, read the problem, plan',
      ],
      [
        "Shartni ko'chirish, javobni ko'rish, hisoblash",
        'Переписать условие, посмотреть ответ, вычислить',
        'Copy the problem, look at the answer, compute',
      ],
    ],
    why: [
      "D. Poya to'rt bosqichni ajratgan; oxirgisi, natijani tekshirish, sinfda eng ko'p tushib qoladi.",
      'Д. Пойа выделил четыре этапа; последний, проверка результата, чаще всего пропускают.',
      'G. Pólya named four stages; the last one, looking back, is the most often skipped.',
    ],
  },
  {
    q: [
      "Teskari teorema haqida o'quvchiga nimani uqtirish muhim?",
      'Что важно объяснить ученику об обратной теореме?',
      'What should students learn about the converse of a theorem?',
    ],
    o: [
      [
        "Teorema to'g'ri bo'lsa ham, teskarisi alohida isbot talab qiladi",
        'Даже если теорема верна, обратная требует отдельного доказательства',
        'Even if a theorem holds, its converse needs a separate proof',
      ],
      [
        "Teskari teorema har doim to'g'ri",
        'Обратная теорема всегда верна',
        'The converse is always true',
      ],
      [
        "Teskari teorema har doim noto'g'ri",
        'Обратная теорема всегда неверна',
        'The converse is always false',
      ],
      [
        'Teskari teorema inkor bilan bir xil',
        'Обратная теорема — то же, что отрицание',
        'The converse is the same as the negation',
      ],
    ],
    why: [
      "Masalan, vertikal burchaklar teng, lekin teng burchaklar vertikal bo'lishi shart emas. Pifagor teoremasining teskarisi esa to'g'ri va alohida isbotlanadi.",
      'Вертикальные углы равны, но равные углы не обязаны быть вертикальными. А обратная теорема Пифагора верна и доказывается отдельно.',
      'Vertical angles are equal, but equal angles need not be vertical. The converse of Pythagoras is true and is proved separately.',
    ],
  },
  {
    q: [
      "O'quvchilar funksiya grafigini nuqtalar bilan chizadi, lekin siljitishni tushunmaydi. Eng mos vosita qaysi?",
      'Ученики строят график по точкам, но не понимают сдвигов. Какое средство подходит лучше?',
      'Students plot graphs by points but do not understand shifts. Which tool fits best?',
    ],
    o: [
      [
        "Dinamik dasturda (GeoGebra) parametrni o'zgartirib, grafikni kuzatish",
        'Менять параметр в динамической программе (GeoGebra) и наблюдать график',
        'Changing a parameter in dynamic software (GeoGebra) and watching the graph',
      ],
      [
        "Ta'rifni yoddan so'rash",
        'Спросить определение наизусть',
        'Asking for the definition by heart',
      ],
      [
        "Yana yigirmata nuqtali jadval to'ldirish",
        'Заполнить ещё таблицу на двадцать точек',
        'Filling in another table of twenty points',
      ],
      ["Mavzuni o'tkazib yuborish", 'Пропустить тему', 'Skipping the topic'],
    ],
    why: [
      "Siljish harakat bilan bog'liq tushuncha: parametr o'zgarganda grafik qanday ko'chishini ko'rish qonuniyatni ochadi.",
      'Сдвиг связан с движением: наблюдение за графиком при изменении параметра раскрывает закономерность.',
      'A shift is about movement: watching the graph while the parameter changes reveals the rule.',
    ],
  },
  {
    q: [
      "Test tuzuvchi noto'g'ri variantlarni (distraktor) qanday tanlashi kerak?",
      'Как составителю теста выбирать неверные варианты (дистракторы)?',
      'How should a test writer choose wrong options (distractors)?',
    ],
    o: [
      [
        "O'quvchilarning tipik xatolari natijasidan",
        'Из результатов типичных ошибок учеников',
        'From the results of typical student mistakes',
      ],
      ['Tasodifiy sonlardan', 'Из случайных чисел', 'From random numbers'],
      [
        'Javobdan juda uzoq, kulgili qiymatlardan',
        'Из нелепых значений, далёких от ответа',
        'From absurd values far from the answer',
      ],
      [
        "Ikkita to'g'ri javob kiritib",
        'Включив два верных ответа',
        'By including two right answers',
      ],
    ],
    why: [
      "Tipik xatoga mos variant tanlanganda o'qituvchi qaysi tushuncha buzilganini ko'radi: test diagnostika vositasiga aylanadi.",
      'Когда выбран вариант с типичной ошибкой, видно, какое понятие нарушено: тест становится диагностикой.',
      'When an option built on a typical error is chosen, the teacher sees which idea is broken: the test becomes a diagnosis.',
    ],
  },
  {
    q: [
      "Og'zaki hisob daqiqalarining asosiy vazifasi nima?",
      'Какова главная задача устного счёта на уроке?',
      'What is the main purpose of mental arithmetic in a lesson?',
    ],
    o: [
      [
        'Hisoblash malakasini avtomatlashtirish va sinfni ishga sozlash',
        'Автоматизировать вычислительный навык и настроить класс на работу',
        'To make computing automatic and get the class ready to work',
      ],
      ['Kechikkanlarni kutish', 'Дождаться опоздавших', 'To wait for latecomers'],
      [
        "Yangi mavzuni to'liq tushuntirish",
        'Полностью объяснить новую тему',
        'To explain the new topic in full',
      ],
      ["Chorak bahosini qo'yish", 'Выставить четвертную отметку', 'To give the term mark'],
    ],
    why: [
      "Qisqa muntazam mashq malakani avtomatlashtiradi va xotirani yangi mavzu uchun bo'shatadi.",
      'Короткая регулярная тренировка автоматизирует навык и освобождает память для новой темы.',
      'Short regular practice makes the skill automatic and frees memory for the new topic.',
    ],
  },
  {
    q: [
      "Teorema isbotini o'rgatishda qaysi usul o'quvchining mustaqil fikrlashini ko'proq rivojlantiradi?",
      'Какой способ работы с доказательством больше развивает самостоятельное мышление?',
      'Which way of working on a proof best develops independent thinking?',
    ],
    o: [
      [
        "Isbot rejasini savollar bilan birga tuzib, qadamlarni o'quvchilarga asoslatish",
        'Вместе по вопросам составить план доказательства и дать ученикам обосновать шаги',
        'Building the plan together by questions and letting students justify the steps',
      ],
      [
        "Isbotni doskadan ko'chirtirish",
        'Дать переписать доказательство с доски',
        'Having students copy the proof from the board',
      ],
      [
        "Isbotni yodlatib so'rash",
        'Заставить выучить доказательство наизусть',
        'Making them learn the proof by heart',
      ],
      [
        'Isbotni tashlab, faqat formulani berish',
        'Пропустить доказательство и дать формулу',
        'Skipping the proof and giving the formula',
      ],
    ],
    why: [
      "Reja va har bir qadamni asoslash mantiqni ochadi; ko'chirish va yodlash natijani beradi, fikrlashni emas.",
      'План и обоснование каждого шага раскрывают логику; переписывание и заучивание дают результат, но не мышление.',
      'A plan and reasons for each step open up the logic; copying and memorising give the result, not the thinking.',
    ],
  },
  {
    q: [
      'Yechilgan masalani "boshqa usulda ham yeching" deb qaytarish nimaga xizmat qiladi?',
      'Чему служит просьба решить уже решённую задачу другим способом?',
      'What is the use of asking students to solve a solved problem in another way?',
    ],
    o: [
      [
        "Usullarni solishtirish, natijani tekshirish va mavzularni bog'lashga",
        'Сравнению методов, проверке результата и связи тем',
        'Comparing methods, checking the result and linking topics',
      ],
      ["Vaqtni to'ldirishga", 'Заполнению времени', 'Filling up time'],
      [
        "Birinchi yechim noto'g'riligini ko'rsatishga",
        'Показу того, что первое решение неверно',
        'Showing that the first solution is wrong',
      ],
      [
        "Faqat a'lochilarni ajratishga",
        'Только выделению отличников',
        'Only singling out top students',
      ],
    ],
    why: [
      "Ikki xil yo'l bilan bir xil natija olish eng yaxshi tekshiruv; bundan tashqari algebra va geometriya bog'lanadi.",
      'Один ответ двумя путями — лучшая проверка; кроме того, связываются алгебра и геометрия.',
      'The same answer by two routes is the best check; it also links algebra and geometry.',
    ],
  },
  {
    q: [
      '$|x-3|<5$ tengsizligini 8-sinfga tushuntirishda qaysi tasvir mohiyatni eng yaxshi ochadi?',
      'Какое представление лучше раскрывает смысл $|x-3|<5$ в 8 классе?',
      'Which picture best shows the meaning of $|x-3|<5$ in grade 8?',
    ],
    o: [
      [
        "Son o'qida 3 dan masofasi 5 dan kichik nuqtalar",
        'Точки числовой оси, удалённые от 3 меньше чем на 5',
        'Points of the number line less than 5 away from 3',
      ],
      ['Doiraviy diagramma', 'Круговая диаграмма', 'A pie chart'],
      ['Aylana ichidagi uchburchak', 'Треугольник в окружности', 'A triangle in a circle'],
      ['Tayyor javobli jadval', 'Таблица с готовым ответом', 'A table with the ready answer'],
    ],
    why: [
      "Modulning geometrik ma'nosi — masofa; shundan $-2<x<8$ darhol ko'rinadi.",
      'Геометрический смысл модуля — расстояние; отсюда сразу видно $-2<x<8$.',
      'The absolute value is a distance, and $-2<x<8$ is seen at once.',
    ],
  },
];

function fromCases(list: Case[]) {
  return (r: Rng): Draft => {
    const x = r.pick(list);
    const [a, b] = r.shuffle([x.o[1], x.o[2], x.o[3]]) as [T3, T3];
    const clean = (s: string) => s.replace(/["«»]/g, '');
    const no = (v: T3): Localized =>
      T(
        `Quyidagi variant mos emas: ${clean(v[0])}.`,
        `Этот вариант не подходит: ${clean(v[1])}.`,
        `This option does not fit: ${clean(v[2])}.`,
      );
    return mc(
      L3(x.q),
      O(x.o[0]),
      [O(x.o[1]), O(x.o[2]), O(x.o[3])],
      [
        T(
          `To'g'ri javob: ${x.o[0][0]}.`,
          `Верный ответ: ${x.o[0][1]}.`,
          `Right answer: ${x.o[0][2]}.`,
        ),
        L3(x.why),
      ],
      H(
        T(
          "Qaysi javob o'quvchining o'rganishiga eng ko'p foyda beradi?",
          'Какой вариант больше всего помогает ученику учиться?',
          'Which option helps the student learn the most?',
        ),
        no(a),
        no(b),
      ),
    );
  };
}

// ───────────── sequences ─────────────

const SEQUENCES: { q: T3; s: T3[] }[] = [
  {
    q: [
      'Yangi mavzu darsining bosqichlari',
      'Этапы урока изучения нового',
      'Stages of a lesson on a new topic',
    ],
    s: [
      [
        'Tashkiliy qism va maqsadni aytish',
        'Организационный момент и постановка цели',
        'Opening and stating the goal',
      ],
      ['Tayanch bilimni takrorlash', 'Повторение опорных знаний', 'Revising the knowledge needed'],
      ['Yangi mavzuni tushuntirish', 'Объяснение новой темы', 'Explaining the new topic'],
      ['Mustahkamlash mashqlari', 'Упражнения на закрепление', 'Practice'],
      [
        'Yakun, baholash va uyga vazifa',
        'Итог, оценивание и задание на дом',
        'Summary, assessment and homework',
      ],
    ],
  },
  {
    q: ["Malaka hosil bo'lish yo'li", 'Путь формирования навыка', 'How a skill is formed'],
    s: [
      ['Qoidani tushunish', 'Понимание правила', 'Understanding the rule'],
      ["Namuna bo'yicha bajarish", 'Выполнение по образцу', 'Doing it by a model'],
      [
        'Mustaqil, lekin sekin bajarish',
        'Самостоятельное, но медленное выполнение',
        'Doing it alone but slowly',
      ],
      ['Avtomatlashgan bajarish', 'Автоматическое выполнение', 'Doing it automatically'],
    ],
  },
  {
    q: ['Loyiha ishining bosqichlari', 'Этапы проектной работы', 'Stages of project work'],
    s: [
      [
        'Muammo va maqsadni belgilash',
        'Определение проблемы и цели',
        'Setting the problem and the goal',
      ],
      ['Reja va vazifa taqsimoti', 'План и распределение задач', 'Plan and sharing of tasks'],
      [
        "Ma'lumot yig'ish va mahsulot yaratish",
        'Сбор данных и создание продукта',
        'Collecting data and making the product',
      ],
      ['Taqdimot va himoya', 'Презентация и защита', 'Presentation and defence'],
      ['Refleksiya va baholash', 'Рефлексия и оценивание', 'Reflection and assessment'],
    ],
  },
  {
    q: ['Muammoli dars bosqichlari', 'Этапы проблемного урока', 'Stages of a problem-based lesson'],
    s: [
      ['Muammoli vaziyat yaratish', 'Создание проблемной ситуации', 'Creating a problem situation'],
      ['Faraz ilgari surish', 'Выдвижение гипотезы', 'Putting forward a hypothesis'],
      ['Farazni tekshirish', 'Проверка гипотезы', 'Testing the hypothesis'],
      [
        'Xulosa va qoidani ifodalash',
        'Вывод и формулировка правила',
        'Conclusion and wording of the rule',
      ],
    ],
  },
  {
    q: [
      'Matematik modellashtirish bosqichlari',
      'Этапы математического моделирования',
      'Stages of mathematical modelling',
    ],
    s: [
      [
        'Vaziyatni tahlil qilib, kattaliklarni ajratish',
        'Анализ ситуации и выделение величин',
        'Analysing the situation and naming the quantities',
      ],
      [
        'Model (tenglama, funksiya) tuzish',
        'Построение модели (уравнения, функции)',
        'Building the model (equation, function)',
      ],
      ['Model ichida yechish', 'Решение внутри модели', 'Solving inside the model'],
      [
        'Natijani vaziyatga qaytarib talqin qilish',
        'Возврат к ситуации и истолкование результата',
        'Going back to the situation and interpreting the result',
      ],
    ],
  },
  {
    q: [
      'Bilish darajalari (Blum): oddiydan murakkabga',
      'Уровни познания (Блум): от простого к сложному',
      'Levels of learning (Bloom): from simple to complex',
    ],
    s: [
      ['Eslash', 'Запоминание', 'Remembering'],
      ['Tushunish', 'Понимание', 'Understanding'],
      ["Qo'llash", 'Применение', 'Applying'],
      ['Tahlil qilish', 'Анализ', 'Analysing'],
      ['Yaratish', 'Создание', 'Creating'],
    ],
  },
  {
    q: [
      'Sinfdagi nizoni hal qilish tartibi',
      'Порядок разрешения конфликта в классе',
      'Order of resolving a conflict in class',
    ],
    s: [
      [
        "Nizoni to'xtatib, tomonlarni tinchlantirish",
        'Остановить конфликт и успокоить стороны',
        'Stopping the conflict and calming both sides',
      ],
      [
        'Har ikki tomonni alohida tinglash',
        'Выслушать каждую сторону отдельно',
        'Hearing each side separately',
      ],
      ['Sababni aniqlash', 'Выяснить причину', 'Finding the cause'],
      [
        'Birgalikda yechim kelishish',
        'Вместе договориться о решении',
        'Agreeing on a solution together',
      ],
      [
        'Kelishuv bajarilishini kuzatish',
        'Проследить за выполнением договорённости',
        'Watching that the agreement is kept',
      ],
    ],
  },
  {
    q: [
      'Masala yechish bosqichlari (Poya)',
      'Этапы решения задачи (Пойа)',
      'Stages of problem solving (Pólya)',
    ],
    s: [
      ['Shartni tushunish', 'Понимание условия', 'Understanding the problem'],
      ['Reja tuzish', 'Составление плана', 'Making a plan'],
      ['Rejani bajarish', 'Выполнение плана', 'Carrying out the plan'],
      ['Natijani tekshirish', 'Проверка результата', 'Looking back'],
    ],
  },
  {
    q: [
      'Teorema ustida ishlash tartibi',
      'Порядок работы над теоремой',
      'Order of work on a theorem',
    ],
    s: [
      [
        "Teoremaga ehtiyoj tug'diruvchi masala",
        'Задача, создающая потребность в теореме',
        'A problem that makes the theorem necessary',
      ],
      [
        'Teoremani ifodalash, shart va xulosani ajratish',
        'Формулировка, выделение условия и заключения',
        'Statement, separating the hypothesis and the conclusion',
      ],
      [
        'Isbot rejasi va isbot',
        'План доказательства и доказательство',
        'Plan of the proof and the proof',
      ],
      ["Masalalarda qo'llash", 'Применение в задачах', 'Use in problems'],
    ],
  },
  {
    q: [
      'Baholash bilan ishlash tartibi',
      'Порядок работы с оцениванием',
      'Order of work on assessment',
    ],
    s: [
      ["O'quv maqsadini belgilash", 'Определить учебную цель', 'Setting the learning goal'],
      [
        "Mezon ishlab chiqib, e'lon qilish",
        'Разработать и объявить критерии',
        'Working out and announcing criteria',
      ],
      ["Topshiriqni o'tkazish", 'Провести задание', 'Giving the task'],
      ['Natijani tahlil qilish', 'Проанализировать результат', 'Analysing the result'],
      [
        "Qayta aloqa berish va o'qitishni tuzatish",
        'Дать обратную связь и скорректировать обучение',
        'Giving feedback and adjusting teaching',
      ],
    ],
  },
];

function sequence(r: Rng): Draft {
  const x = r.pick(SEQUENCES);
  const n = x.s.length;
  const ids = Array.from({ length: n }, (_, i) => i);
  let shown = r.shuffle(ids);
  if (shown.every((v, i) => v === i)) shown = [...shown].reverse();
  // position (1-based) on the list of every step in the right order
  const right = ids.map((i) => shown.indexOf(i) + 1);
  const show = (v: number[]) => v.join(', ');
  const wrong: string[] = [];
  while (wrong.length < 3) {
    const w = [...right];
    const i = r.int(0, n - 2);
    const j = r.int(i + 1, n - 1);
    [w[i], w[j]] = [w[j]!, w[i]!];
    const s = show(w);
    if (!wrong.includes(s)) wrong.push(s);
  }
  const body = (l: 0 | 1 | 2) => shown.map((v, k) => `${k + 1}. ${x.s[v]![l]}`).join('\n');
  return mc(
    T(
      `${x.q[0]}: to'g'ri ketma-ketlikni tanlang.\n${body(0)}`,
      `${x.q[1]}: выберите верную последовательность.\n${body(1)}`,
      `${x.q[2]}: choose the right order.\n${body(2)}`,
    ),
    show(right),
    wrong,
    [
      T(
        `To'g'ri tartib: ${x.s.map((v) => v[0]).join(' → ')}.`,
        `Верный порядок: ${x.s.map((v) => v[1]).join(' → ')}.`,
        `Right order: ${x.s.map((v) => v[2]).join(' → ')}.`,
      ),
      T(
        `Raqamlar bilan: ${show(right)}.`,
        `По номерам: ${show(right)}.`,
        `By numbers: ${show(right)}.`,
      ),
    ],
    H(
      T(
        'Avval birinchi va oxirgi bosqichni aniqlang.',
        'Сначала определите первый и последний этап.',
        'First find the first and the last stage.',
      ),
      T(
        'Har bir bosqich oldingisining natijasiga tayanadi.',
        'Каждый этап опирается на результат предыдущего.',
        'Each stage rests on the result of the previous one.',
      ),
      T(
        `Birinchi bosqich: ${x.s[0]![0]}.`,
        `Первый этап: ${x.s[0]![1]}.`,
        `The first stage: ${x.s[0]![2]}.`,
      ),
    ),
  );
}

const PED = [
  'principle',
  'ability',
  'upbringing',
  'lesson',
  'technology',
  'ethics',
  'basic',
  'assessment',
];

export const attProfessionSkills: SkillDef[] = [
  {
    id: 'att-standards',
    title: T(
      "O'qituvchining kasb standarti",
      'Профессиональный стандарт учителя',
      "The teacher's professional standard",
    ),
    theory: T(
      "36–40-savollar (5 ta, 10 ball). Spetsifikatsiyada yetti yo'nalish ko'rsatilgan:\n• o'quv jarayonini rejalashtirish;\n• ta'lim samaradorligini ta'minlash;\n• o'zlashtirishni baholash va qayta aloqa;\n• tarbiyaviy faoliyatni tashkil etish;\n• xavfsiz rivojlantiruvchi muhit yaratish;\n• o'z-o'zini rivojlantirish va kasbiy o'sish;\n• hamkasblar va ota-onalar bilan hamkorlik.\nSavollar ko'pincha vaziyat ko'rinishida: \"o'qituvchi nima qilishi kerak?\". Qoida: to'g'ri javob o'quvchining o'rganishi va izzatini birinchi o'ringa qo'yadi, sababni aniqlaydi, jazo va shikoyatdan boshlanmaydi. Baholashda uch turni ajrating: diagnostik (boshida), formativ (davomida, qayta aloqa bilan), summativ (yakunida).",
      'Задания 36–40 (5 вопросов, 10 баллов). В спецификации названы семь направлений:\n• планирование учебного процесса;\n• обеспечение эффективности обучения;\n• оценивание усвоения и обратная связь;\n• организация воспитательной деятельности;\n• создание безопасной развивающей среды;\n• саморазвитие и профессиональный рост;\n• сотрудничество с коллегами и родителями.\nВопросы часто даны ситуацией: «что должен сделать учитель?». Правило: верный ответ ставит на первое место обучение и достоинство ученика, выясняет причину и не начинается с наказания или жалобы. Различайте три вида оценивания: диагностическое (в начале), формативное (по ходу, с обратной связью), суммативное (в конце).',
      'Questions 36–40 (5 questions, 10 points). The specification names seven areas:\n• planning the teaching process;\n• ensuring effective teaching;\n• assessing learning and giving feedback;\n• organising upbringing work;\n• creating a safe developing environment;\n• self-development and professional growth;\n• cooperation with colleagues and parents.\nMost questions are situations: "what should the teacher do?". Rule: the right answer puts the learning and dignity of the student first, looks for the cause and does not start with punishment or complaints. Tell apart three kinds of assessment: diagnostic (at the start), formative (on the way, with feedback) and summative (at the end).',
    ),
    templates: {
      easy: definition(['area', 'assessment']),
      medium: situation(STANDARD_SITUATIONS, [
        "Bu ish kasb standartining qaysi yo'nalishiga kiradi?",
        'К какому направлению профстандарта относится эта работа?',
        'Which area of the professional standard does this belong to?',
      ]),
      hard: fromCases(STANDARD_CASES),
    },
    perLevel: 11,
  },
  {
    id: 'att-pedagogy',
    title: T('Umumiy pedagogika', 'Общая педагогика', 'General pedagogy'),
    theory: T(
      "41–47-savollar (7 ta, 14 ball). Mavzular: ta'lim tamoyillari, tarbiya turlari, dars turlari, pedagogik qobiliyatlar, pedagogik etika va takt, ta'lim texnologiyalari, sinf rahbari ishi.\nKo'p chalkashadigan juftliklar:\n• ko'nikma — o'ylab bajarish; malaka — avtomatlashgan harakat;\n• didaktik qobiliyat — tushuntira olish; akademik — fanni chuqur bilish; perseptiv — o'quvchi holatini sezish;\n• takt — me'yorni his qilish; texnika — ovoz, mimika va hissiyotni boshqarish;\n• muammoli ta'lim — ziddiyatli savoldan boshlash; evristik — savollar bilan kashf qildirish; loyiha — tayyor mahsulot;\n• differensial — guruhlarga har xil daraja; individual — har bir bolaga moslash.\nVaziyatli savolda bitta fe'lni toping (\"sezdi\", \"guruhladi\", \"solishtirdi\"): u to'g'ri tushunchaga olib boradi.",
      'Задания 41–47 (7 вопросов, 14 баллов). Темы: принципы обучения, виды воспитания, типы уроков, педагогические способности, этика и такт, образовательные технологии, работа классного руководителя.\nЧасто путают:\n• умение — обдуманное действие; навык — автоматическое;\n• дидактические способности — уметь объяснить; академические — глубоко знать предмет; перцептивные — чувствовать состояние ученика;\n• такт — чувство меры; техника — владение голосом, мимикой и эмоциями;\n• проблемное обучение — начать с противоречия; эвристическое — подвести вопросами к открытию; проектное — готовый продукт;\n• дифференциация — разные уровни группам; индивидуальный подход — приспособить к каждому.\nВ ситуации найдите главный глагол («заметил», «распределил», «сравнил»): он ведёт к нужному понятию.',
      'Questions 41–47 (7 questions, 14 points). Topics: principles of teaching, kinds of upbringing, types of lessons, pedagogical abilities, ethics and tact, educational technologies, the work of a class teacher.\nPairs that are often confused:\n• an ability is done thoughtfully; a skill is automatic;\n• didactic ability is explaining well; academic is knowing the subject deeply; perceptive is sensing the state of a student;\n• tact is a sense of measure; technique is control of voice, face and emotions;\n• problem-based teaching starts from a contradiction; heuristic leads to a discovery by questions; project work ends in a product;\n• differentiation gives groups different levels; the individual approach adapts to each child.\nIn a situation find the main verb ("noticed", "grouped", "compared"): it leads to the right concept.',
    ),
    templates: {
      easy: definition(PED),
      medium: situation(SITUATIONS, ASK),
      hard: (r) => (r.int(0, 2) === 0 ? sequence(r) : matching(PED)(r)),
    },
    perLevel: 28,
  },
  {
    id: 'att-methodics',
    title: T(
      "Matematika o'qitish metodikasi",
      'Методика преподавания математики',
      'Methods of teaching mathematics',
    ),
    theory: T(
      "48–50-savollar (3 ta, 6 ball). Metodlarni ajratish va berilgan vaziyatda to'g'ri qaror tanlash so'raladi.\n• Induksiya: misollardan qoidaga; deduksiya: qoidadan misolga.\n• Analiz: izlanayotgandan berilganga; sintez: berilgandan izlanayotganga. Masalani analiz bilan qidirib, sintez bilan yozamiz.\n• Analogiya taxmin beradi, isbot emas.\n• Umumiy tasdiqni rad etish uchun bitta qarshi misol yetarli; isbotlash uchun ming misol ham yetmaydi.\n• Masala yechish bosqichlari (Poya): tushunish, reja, bajarish, tekshirish.\n• Yangi tushuncha: predmet, tasvir, belgi, mashq.\nXato bilan ishlash qoidasi: o'quvchining xatosini aytib qo'ymang, uni o'zi ko'radigan savol yoki son bering.",
      'Задания 48–50 (3 вопроса, 6 баллов). Нужно различать методы и выбирать верное решение в ситуации.\n• Индукция: от примеров к правилу; дедукция: от правила к примеру.\n• Анализ: от искомого к данному; синтез: от данного к искомому. Решение ищем анализом, записываем синтезом.\n• Аналогия даёт догадку, а не доказательство.\n• Чтобы опровергнуть общее утверждение, хватит одного контрпримера; чтобы доказать, не хватит и тысячи примеров.\n• Этапы решения задачи (Пойа): понять, составить план, выполнить, проверить.\n• Новое понятие: предмет, образ, знак, упражнения.\nПравило работы с ошибкой: не называйте её, а дайте вопрос или число, на котором ученик увидит её сам.',
      'Questions 48–50 (3 questions, 6 points). You have to tell methods apart and choose the right decision in a situation.\n• Induction: from examples to a rule; deduction: from a rule to an example.\n• Analysis: from the unknown to the given; synthesis: from the given to the unknown. We search by analysis and write by synthesis.\n• An analogy gives a guess, not a proof.\n• One counterexample is enough to refute a general statement; a thousand examples do not prove it.\n• Stages of problem solving (Pólya): understand, plan, carry out, look back.\n• A new concept: object, picture, symbol, practice.\nWorking with mistakes: do not name the mistake, give a question or a number that lets the student see it.',
    ),
    templates: {
      easy: definition(['method']),
      medium: situation(METHOD_SITUATIONS, [
        'Bu yerda qaysi metod ishlatilgan?',
        'Какой метод здесь использован?',
        'Which method is used here?',
      ]),
      hard: fromCases(METHOD_CASES),
    },
    perLevel: 8,
  },
];
