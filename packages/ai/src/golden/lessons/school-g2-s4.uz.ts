import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A segment of a "chizma" (bar model) with small end ticks. */
const bar = (x1: number, x2: number, y: number, color?: string) => [
  { type: 'line' as const, from: [x1, y] as P, to: [x2, y] as P, ...(color ? { color } : {}) },
  { type: 'line' as const, from: [x1, y - 0.3] as P, to: [x1, y + 0.3] as P },
  { type: 'line' as const, from: [x2, y - 0.3] as P, to: [x2, y + 0.3] as P },
];
/** A rectangular box (a "quti" or a part of the whole). */
const rect = (x: number, y: number, w: number, h: number) => ({
  type: 'polygon' as const,
  points: [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ] as P[],
});

/** 2-sinf. Ikki amalli masalalar va noma'lum sonni topish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s4',
  locale: 'uz',
  grade: 2,
  plan: {
    title: 'Masalalar va tenglamalar',
    objectives: [
      'Ikki amalli masalaga qisqa yozuv yoki chizma tuza oladi',
      'Masalani reja bilan yecha oladi: 1) oraliq sonni, 2) javobni topadi',
      'Yechimni bitta ifoda bilan yoza oladi: 25 + (25 + 8) = 58',
      "Noma'lum qo'shiluvchi, kamayuvchi va ayriluvchini qoida bo'yicha topa oladi",
      "Topilgan sonni o'rniga qo'yib, tekshira oladi",
    ],
    prerequisites: [
      "100 ichida qo'shish va ayirish",
      "Ko'paytirishning ma'nosi",
      "Qo'shiluvchi, yig'indi, kamayuvchi, ayriluvchi, ayirma",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: butun va qismlar',
        goal: "Bir amalli masala va butun-qism bog'lanishini yangilash",
        keyPoints: [
          "Ikki qism qo'shilsa, butun chiqadi: 30 + 15 = 45",
          'Butundan bir qism ayirilsa, ikkinchi qism chiqadi: 45 − 15 = 30',
          "«Nechta ko'p» — ayirish",
        ],
        exampleIdeas: ['30 + 15 = 45', '45 − 15 = 30'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Bitta amal yetmaydi',
        goal: "Ikki amal kerak bo'ladigan masalani ko'rsatish",
        keyPoints: [
          "Birinchi qutida 25 ta qalam, ikkinchisida undan 8 ta ko'p",
          'Ikkala qutida nechta qalam?',
          "Ikkinchi qutidagi son noma'lum — avval uni topamiz",
        ],
        exampleIdeas: ['25 + 8 = 33', '25 + 33 = 58'],
      },
      {
        id: 'plan',
        kind: 'method',
        title: 'Ikki amalli masalani yechish rejasi',
        goal: "Qisqa yozuv, chizma, reja va ifoda bilan yechishni o'rgatish",
        keyPoints: [
          "Masalani o'qiymiz, qisqa yozuv yoki chizma tuzamiz",
          "O'zimizdan so'raymiz: savolga darhol javob bera olamizmi?",
          '1-amal — oraliq son, 2-amal — javob',
          'Yechimni ifoda bilan yozish: 25 + (25 + 8) = 58',
        ],
        exampleIdeas: ['1) 25 + 8 = 33', '2) 25 + 33 = 58'],
      },
      {
        id: 'examples-two-step',
        kind: 'example',
        title: 'Ikki amalli masalalar',
        goal: "Zinapoya: ketma-ket ikki o'zgarish → «...ta kam» → ko'paytirish bilan",
        keyPoints: [
          'Ikki marta kamaydi: 40 − 12 − 15',
          '«Undan 9 ta kam» va ikkalasi jami',
          'Teng guruhlar: 4 quti 6 tadan, keyin 9 tasi berildi',
        ],
        exampleIdeas: [
          '40 − 12 = 28, 28 − 15 = 13',
          '34 − 9 = 25, 34 + 25 = 59',
          '6 · 4 = 24, 24 − 9 = 15',
        ],
      },
      {
        id: 'unknown',
        kind: 'define',
        title: "Noma'lum son",
        goal: "Noma'lum sonni □ yoki x bilan belgilash va butun-qism bilan bog'lash",
        keyPoints: [
          "Noma'lum son □ yoki x harfi bilan belgilanadi",
          "□ + 25 = 60: yig'indi — butun, qo'shiluvchilar — qismlar",
          "Noma'lum qismni topish uchun butundan ma'lum qismni ayiramiz",
        ],
        exampleIdeas: ['□ + 25 = 60', '60 − 25 = 35'],
      },
      {
        id: 'rules',
        kind: 'method',
        title: 'Uchta qoida va tekshirish',
        goal: "Noma'lum qo'shiluvchi, kamayuvchi, ayriluvchini topish qoidalari",
        keyPoints: [
          "Noma'lum qo'shiluvchi = yig'indi − ma'lum qo'shiluvchi",
          "Noma'lum kamayuvchi = ayirma + ayriluvchi",
          "Noma'lum ayriluvchi = kamayuvchi − ayirma",
          "Doim tekshiramiz: topilgan sonni o'rniga qo'yamiz",
        ],
        exampleIdeas: ['□ − 18 = 40 → 58', '70 − □ = 45 → 25'],
      },
      {
        id: 'examples-unknown',
        kind: 'example',
        title: "Noma'lum sonni topamiz",
        goal: "Qoidalarni misollarda va masalada qo'llash",
        keyPoints: [
          'x + 27 = 63',
          'Masala: bir nechta olma bor edi, 17 tasini olishdi, 26 tasi qoldi',
          'Masala: 52 ta sharning bir nechtasi yorildi, 38 tasi qoldi',
        ],
        exampleIdeas: ['x = 63 − 27 = 36', '□ − 17 = 26 → 43', '52 − □ = 38 → 14'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: "Ehtiyot bo'ling: tipik xatolar",
        goal: "Oraliq javob va noto'g'ri qoida xatolarini tuzatish",
        keyPoints: [
          'Oraliq sonni (33) yakuniy javob deb yozish',
          '□ − 18 = 40 da 40 − 18 ni hisoblash',
          'Tekshirmasdan javob berish',
        ],
        exampleIdeas: ['33 ✗ → 58 ✓', '22 ✗ → 58 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Darsda o'rganilganlarni jamlash",
        keyPoints: [
          "Ikki amalli masalada avval savol uchun kerakli oraliq sonni topamiz, keyin javobni; oxirida savolni yana bir bor o'qiymiz.",
          "Noma'lum qo'shiluvchi va noma'lum ayriluvchini topish uchun ayiramiz, noma'lum kamayuvchini topish uchun esa qo'shamiz.",
          "Har doim tekshiramiz: topilgan sonni o'rniga qo'yib, tenglik to'g'ri chiqishini ko'ramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Butun va uning qismlarini eslaymiz. Sinfda $30$ ta qiz va $15$ ta o'g'il bola bor.
\[ 30 + 15 = 45 \quad\text{— hammasi (butun)}, \]
\[ 45 - 15 = 30, \qquad 45 - 30 = 15 \quad\text{— qismlar}. \]
\begin{rule}
Qismlarni qo'shsak — butun chiqadi. Butundan bir qismni ayirsak — ikkinchi qism chiqadi.
\end{rule}`,
      steps: [
        {
          say: r`Salom! Bugungi darsni bitta rasm bilan boshlaymiz. Uzun chiziq — butun sinf, qirq besh o'quvchi. U ikki qismdan iborat: o'ttizta qiz va o'n beshta o'g'il bola. Qismlarni qo'shsak — butun, butundan qismni ayirsak — ikkinchi qism.`,
          board: [
            { type: 'write', text: 'Butun va qismlar', color: BLUE },
            { type: 'write', text: r`$30 + 15 = 45$` },
            { type: 'write', text: r`$45 - 15 = 30$, $\ 45 - 30 = 15$` },
            ...bar(-6, 2, 1, BLUE),
            ...bar(2, 6, 1, GREEN),
            { type: 'point', at: [-2, 1.8], label: '30' },
            { type: 'point', at: [4, 1.8], label: '15' },
            ...bar(-6, 6, -1, RED),
            { type: 'point', at: [0, -1.8], label: '45' },
          ],
        },
        {
          say: r`Kichik savol. Savatda ellik ikkita olma bor, ulardan yigirmatasi qizil, qolganlari yashil. Nechta yashil olma bor? Bu yerda butun ma'lum, bitta qism ham ma'lum — ikkinchi qismni qanday topamiz?`,
          board: [{ type: 'write', text: '52 ta olma: 20 ta qizil, qolgani yashil', color: RED }],
          check: {
            question: '52 ta olmadan 20 tasi qizil, qolganlari yashil. Nechta yashil olma bor?',
            choices: ['$32$', '$72$', '$30$'],
            answerIndex: 0,
            explanation: r`Butundan ma'lum qismni ayiramiz: $52-20=32$ ta yashil olma.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[ikki quti]
Birinchi qutida $25$ ta qalam bor, ikkinchisida undan $8$ ta ko'p. Ikkala qutida nechta qalam bor?
\end{example}
Savolga darhol javob bera olmaymiz: ikkinchi qutida nechta qalam borligi \textbf{aytilmagan}. Avval uni topish kerak. Bunday masala \textbf{ikki amalli} masala deyiladi.`,
      steps: [
        {
          say: r`Endi masala. Birinchi qutida yigirma beshta qalam bor, ikkinchisida undan sakkizta ko'p. Ikkala qutida nechta qalam bor? Shoshilmang! Yigirma besh qo'shuv sakkiz desak — bu faqat ikkinchi quti-ku.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ikki quti', color: BLUE },
            { type: 'write', text: '1-quti: 25 ta qalam' },
            { type: 'write', text: "2-quti: undan 8 ta ko'p" },
            { type: 'write', text: 'Ikkala qutida nechta?', color: RED },
            rect(-7, -1, 5, 3),
            rect(1, -1, 6, 3),
            { type: 'point', at: [-4.5, 0.5], label: '25' },
            { type: 'point', at: [4, 0.5], label: '?' },
          ],
        },
        {
          say: r`Ikkinchi qutida nechta qalam borligi aytilmagan. Demak, savolga bitta amal bilan javob bera olmaymiz: avval ikkinchi qutini topamiz, keyin ikkalasini qo'shamiz. Bunday masalalar ikki amalli deyiladi — bugun ularni yechishni o'rganamiz.`,
          board: [
            { type: 'write', text: '2-qutida nechta? — aytilmagan!', color: RED },
            { type: 'write', text: 'Bitta amal yetmaydi → ikki amal', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. plan (method) */
    {
      materialLatex: r`\begin{rule}[ikki amalli masalani yechish]
\begin{enumerate}
\item Masalani o'qiymiz va \textbf{qisqa yozuv} yoki \textbf{chizma} tuzamiz.
\item O'zimizdan so'raymiz: savolga darhol javob bera olamizmi? Yo'q bo'lsa — nimani avval bilish kerak?
\item \textbf{1-amal}: oraliq sonni topamiz. \textbf{2-amal}: savolga javob beramiz.
\item Savolni qayta o'qib, \textbf{javob} yozamiz.
\end{enumerate}
\end{rule}
\begin{solution}[ikki quti]
Qisqa yozuv: I — $25$ ta; II — $8$ ta ko'p; jami — ?

$1)$ $25+8=33$ (ta) — ikkinchi qutida.

$2)$ $25+33=58$ (ta) — ikkala qutida.

Ifoda bilan: $25+(25+8)=58$. \quad Javob: ikkala qutida $58$ ta qalam.
\end{solution}`,
      steps: [
        {
          say: r`Masalani yechishdan oldin qisqa yozuv va chizma tuzamiz. Birinchi quti — yigirma beshlik chiziq. Ikkinchi quti — xuddi shunday chiziq va yana sakkizta, qizil bilan qo'shdim. Chizmaning o'zi ikkinchi quti katta ekanini ko'rsatib turibdi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qisqa yozuv', color: BLUE },
            { type: 'write', text: 'I — 25 ta' },
            { type: 'write', text: "II — 8 ta ko'p" },
            { type: 'write', text: 'Jami — ?', color: RED },
            ...bar(-7, 1, 2, BLUE),
            { type: 'point', at: [-3, 2.8], label: '25' },
            ...bar(-7, 1, 0, BLUE),
            ...bar(1, 4, 0, RED),
            { type: 'point', at: [2.5, 0.8], label: '8' },
            { type: 'point', at: [5.5, 1], label: '?' },
          ],
        },
        {
          say: r`Endi reja. Birinchi amal: ikkinchi qutini topamiz — yigirma besh qo'shuv sakkiz, o'ttiz uch. Ikkinchi amal: ikkala qutini qo'shamiz — yigirma besh qo'shuv o'ttiz uch, ellik sakkiz. Savolni qayta o'qiymiz: ikkalasida nechta? Ellik sakkizta!`,
          board: [
            { type: 'write', text: r`1) $25 + 8 = 33$ (ta) — II qutida` },
            { type: 'write', text: r`2) $25 + 33 = 58$ (ta) — ikkalasida` },
            { type: 'write', text: 'Javob: 58 ta qalam.', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Ikkala amalni bitta ifoda qilib ham yozish mumkin. Ikkinchi qutini qavs ichida yozamiz: yigirma besh qo'shuv qavs ochiladi yigirma besh qo'shuv sakkiz. Avval qavs ichini hisoblaymiz, keyin qolganini.`,
          board: [
            { type: 'write', text: 'Ifoda bilan:', color: BLUE },
            { type: 'formula', latex: r`25 + (25 + 8) = 25 + 33 = 58` },
            { type: 'underline', color: RED },
          ],
          check: {
            question:
              '«Lolada 30 ta marka, Malikada undan 6 ta kam.» Ikkalasida nechta marka? Birinchi amal qaysi?',
            choices: ['$30 - 6 = 24$', '$30 + 6 = 36$', '$30 + 30 = 60$'],
            answerIndex: 0,
            explanation: r`Avval Malikadagini topamiz: «$6$ ta kam» — $30-6=24$. Keyin ikkalasi: $30+24=54$ ta.`,
          },
        },
      ],
    },
    /* 4. examples (two-step) */
    {
      materialLatex: r`\begin{example}
Do'konda $40$ kg olma bor edi. Ertalab $12$ kg, kechqurun $15$ kg sotildi. Necha kilogramm olma qoldi?
\end{example}
\begin{solution}
$1)$ $40-12=28$ (kg) — ertalabdan keyin qoldi. $2)$ $28-15=13$ (kg). Ifoda: $40-12-15=13$. Javob: $13$ kg.
\end{solution}
\begin{example}
Akada $34$ ta marka, ukada undan $9$ ta kam. Ikkalasida nechta marka bor?
\end{example}
\begin{solution}
$1)$ $34-9=25$ (ta) — ukada. $2)$ $34+25=59$ (ta). Ifoda: $34+(34-9)=59$. Javob: $59$ ta marka.
\end{solution}
\begin{example}
$4$ ta qutining har birida $6$ tadan qalam bor edi. $9$ ta qalamni bolalarga tarqatishdi. Nechta qalam qoldi?
\end{example}
\begin{solution}
$1)$ $6\cdot 4=24$ (ta) — hammasi. $2)$ $24-9=15$ (ta). Ifoda: $6\cdot 4-9=15$. Javob: $15$ ta qalam qoldi.
\end{solution}`,
      steps: [
        {
          say: r`Birinchi masala. Do'konda qirq kilogramm olma bor edi. Ertalab o'n ikki, kechqurun o'n besh kilogramm sotildi. Avval ertalabdan keyin qolganini topamiz: yigirma sakkiz. Keyin kechqurungi savdoni ayiramiz: o'n uch kilogramm qoldi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 40 kg, sotildi: 12 kg va 15 kg', color: BLUE },
            { type: 'write', text: r`1) $40 - 12 = 28$ (kg)` },
            { type: 'write', text: r`2) $28 - 15 = 13$ (kg)` },
            { type: 'write', text: r`Ifoda: $40 - 12 - 15 = 13$` },
            { type: 'write', text: 'Javob: 13 kg olma qoldi.', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi masala. Akada o'ttiz to'rtta marka, ukada undan to'qqizta kam. Ikkalasida nechta? Avval ukadagini topamiz: o'ttiz to'rt ayiruv to'qqiz — yigirma besh. Keyin qo'shamiz: o'ttiz to'rt qo'shuv yigirma besh — ellik to'qqiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2) Aka — 34 ta, uka — 9 ta kam', color: BLUE },
            ...bar(-7, 3, 1, BLUE),
            { type: 'point', at: [-2, 1.8], label: '34' },
            ...bar(-7, 0, -1, GREEN),
            { type: 'line', from: [0, -1], to: [3, -1], color: RED },
            { type: 'point', at: [1.5, -1.8], label: '9' },
            { type: 'write', text: r`1) $34 - 9 = 25$ (ta) — ukada` },
            { type: 'write', text: r`2) $34 + 25 = 59$ (ta)` },
            { type: 'write', text: 'Javob: 59 ta marka.', color: GREEN },
          ],
          check: {
            question: 'Savatda 45 ta olma, chelakda undan 20 ta kam. Ikkalasida nechta olma bor?',
            choices: ['$70$', '$25$', '$65$'],
            answerIndex: 0,
            explanation: r`$1)$ $45-20=25$ ta — chelakda. $2)$ $45+25=70$ ta. $25$ — bu faqat oraliq son!`,
          },
        },
        {
          say: r`Uchinchisi — ko'paytirish bilan. To'rtta qutining har birida oltitadan qalam. Avval hammasini topamiz: olti karra to'rt — yigirma to'rt. Keyin to'qqiztasini tarqatishdi: yigirma to'rt ayiruv to'qqiz — o'n besh qalam qoldi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) 4 quti, har birida 6 tadan', color: BLUE },
            { type: 'write', text: '9 tasini tarqatishdi. Nechta qoldi?' },
            rect(-7.5, -2, 3, 2),
            rect(-3.5, -2, 3, 2),
            rect(0.5, -2, 3, 2),
            rect(4.5, -2, 3, 2),
            { type: 'point', at: [-6, -1], label: '6' },
            { type: 'point', at: [-2, -1], label: '6' },
            { type: 'point', at: [2, -1], label: '6' },
            { type: 'point', at: [6, -1], label: '6' },
            { type: 'write', text: r`1) $6 \cdot 4 = 24$ (ta)` },
            { type: 'write', text: r`2) $24 - 9 = 15$ (ta)` },
            { type: 'write', text: 'Javob: 15 ta qalam qoldi.', color: GREEN },
          ],
          check: {
            question: '3 ta likopchada 5 tadan nok bor edi. 4 ta nokni yeyishdi. Nechta nok qoldi?',
            choices: ['$11$', '$15$', '$4$'],
            answerIndex: 0,
            explanation: r`$1)$ $5\cdot 3=15$ ta — hammasi. $2)$ $15-4=11$ ta nok qoldi.`,
          },
        },
      ],
    },
    /* 5. unknown (define) */
    {
      materialLatex: r`\begin{definition}
Tenglikdagi biz bilmagan son \textbf{noma'lum son} deyiladi. Uni $\square$ yoki $x$ harfi bilan belgilaymiz:
\[ \square + 25 = 60 \qquad\text{yoki}\qquad x + 25 = 60. \]
\end{definition}
\begin{example}
Javonda $60$ ta kitob bor. Ularning $25$ tasi ertak, qolganlari — she'rlar. Nechta she'rlar kitobi bor?
\end{example}
\begin{solution}
$60$ — butun, $25$ va $\square$ — qismlar. Noma'lum qismni topish uchun butundan ma'lum qismni ayiramiz: $\square = 60 - 25 = 35$. Tekshirish: $35 + 25 = 60$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Endi darsning ikkinchi qismi. Ba'zan tenglikda bitta son yashiringan bo'ladi. Uni bo'sh katakcha yoki iks harfi bilan belgilaymiz. Masalan: qandaydir son qo'shuv yigirma besh — oltmish. Bu yashirin son noma'lum son deyiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Noma'lum son", color: BLUE },
            { type: 'formula', latex: r`\square + 25 = 60` },
            { type: 'write', text: r`yoki $x + 25 = 60$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Chizmaga qarang. Oltmish — butun chiziq. U ikki qismdan iborat: yigirma besh va noma'lum qism. Noma'lum qismni topish uchun butundan ma'lum qismni ayiramiz: oltmish ayiruv yigirma besh — o'ttiz besh. Tekshiramiz: o'ttiz besh qo'shuv yigirma besh — oltmish!`,
          board: [
            ...bar(-6, 6, -1, RED),
            { type: 'point', at: [0, -1.8], label: '60' },
            ...bar(-6, -1, 1, GREEN),
            ...bar(-1, 6, 1, BLUE),
            { type: 'point', at: [-3.5, 1.8], label: '25' },
            { type: 'point', at: [2.5, 1.8], label: '?' },
            { type: 'write', text: r`$\square = 60 - 25 = 35$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $35 + 25 = 60$ ✓` },
          ],
        },
        {
          say: r`O'zingiz sinab ko'ring. Qandaydir son qo'shuv o'n sakkiz — ellik. Butun — ellik, ma'lum qism — o'n sakkiz. Noma'lum qismni qanday topamiz?`,
          board: [{ type: 'write', text: r`$\square + 18 = 50$`, color: RED }],
          check: {
            question: r`$\square + 18 = 50$. Kvadratda qaysi son?`,
            choices: ['$32$', '$68$', '$42$'],
            answerIndex: 0,
            explanation: r`Butundan ma'lum qismni ayiramiz: $50-18=32$. Tekshirish: $32+18=50$ ✓.`,
          },
        },
      ],
    },
    /* 6. rules (method) */
    {
      materialLatex: r`\begin{rule}[noma'lum qo'shiluvchi]
Noma'lum qo'shiluvchi = yig'indi $-$ ma'lum qo'shiluvchi: \quad $\square + 25 = 60 \Rightarrow \square = 60 - 25 = 35$.
\end{rule}
\begin{rule}[noma'lum kamayuvchi]
Noma'lum kamayuvchi = ayirma $+$ ayriluvchi: \quad $\square - 18 = 40 \Rightarrow \square = 40 + 18 = 58$.
\end{rule}
\begin{rule}[noma'lum ayriluvchi]
Noma'lum ayriluvchi = kamayuvchi $-$ ayirma: \quad $70 - \square = 45 \Rightarrow \square = 70 - 45 = 25$.
\end{rule}
\begin{remark}
Kamayuvchi — butun, ayriluvchi va ayirma — qismlar. Shuning uchun butunni (kamayuvchini) topish uchun qo'shamiz, qismni topish uchun ayiramiz. Har doim \textbf{tekshiramiz}: $58-18=40$ ✓, $70-25=45$ ✓.
\end{remark}`,
      steps: [
        {
          say: r`Ayirishda ham noma'lum son bo'ladi. Qandaydir sondan o'n sakkizni ayirdik va qirq qoldi. Kamayuvchi — bu butun: undan o'n sakkiz olib ketildi va qirq qoldi. Butunni topish uchun qismlarni qo'shamiz: qirq qo'shuv o'n sakkiz — ellik sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Noma'lum kamayuvchi", color: BLUE },
            { type: 'formula', latex: r`\square - 18 = 40` },
            { type: 'write', text: 'kamayuvchi = ayirma + ayriluvchi' },
            { type: 'write', text: r`$\square = 40 + 18 = 58$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $58 - 18 = 40$ ✓` },
          ],
        },
        {
          say: r`Endi ayriluvchi noma'lum bo'lsin: yetmishdan qandaydir sonni ayirdik, qirq besh qoldi. Yetmish — butun, qirq besh — qism. Noma'lum qismni topish uchun ayiramiz: yetmish ayiruv qirq besh — yigirma besh.`,
          board: [
            { type: 'write', text: "Noma'lum ayriluvchi", color: BLUE },
            { type: 'formula', latex: r`70 - \square = 45` },
            { type: 'write', text: 'ayriluvchi = kamayuvchi − ayirma' },
            { type: 'write', text: r`$\square = 70 - 45 = 25$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $70 - 25 = 45$ ✓` },
          ],
        },
        {
          say: r`Uchala qoidani bitta jadvalga yozamiz. Esda saqlash oson: butunni topsak — qo'shamiz, qismni topsak — ayiramiz. Qani, aytingchi: kamayuvchi noma'lum bo'lsa, qaysi amalni bajaramiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qism noma'lum → ayiramiz", color: BLUE },
            { type: 'write', text: "Butun (kamayuvchi) noma'lum → qo'shamiz", color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$x - 26 = 34$. $x$ ni toping.`,
            choices: ['$60$', '$8$', '$50$'],
            answerIndex: 0,
            explanation: r`Kamayuvchi noma'lum — u butun, qo'shamiz: $x=34+26=60$. Tekshirish: $60-26=34$ ✓.`,
          },
        },
      ],
    },
    /* 7. examples (unknown) */
    {
      materialLatex: r`\begin{example}
Tenglamani yeching: $x + 27 = 63$.
\end{example}
\begin{solution}
$x$ — noma'lum qo'shiluvchi: $x = 63 - 27 = 36$. Tekshirish: $36 + 27 = 63$ ✓.
\end{solution}
\begin{example}
Savatda bir nechta olma bor edi. $17$ tasini olishdi, $26$ tasi qoldi. Savatda nechta olma bor edi?
\end{example}
\begin{solution}
$\square - 17 = 26$. Noma'lum kamayuvchi: $\square = 26 + 17 = 43$. Javob: $43$ ta olma. Tekshirish: $43 - 17 = 26$ ✓.
\end{solution}
\begin{example}
Bayramda $52$ ta shar bor edi. Bir nechtasi yorilib ketdi va $38$ tasi qoldi. Nechta shar yorildi?
\end{example}
\begin{solution}
$52 - \square = 38$. Noma'lum ayriluvchi: $\square = 52 - 38 = 14$. Javob: $14$ ta shar. Tekshirish: $52 - 14 = 38$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi: iks qo'shuv yigirma yetti — oltmish uch. Iks — noma'lum qo'shiluvchi, ya'ni qism. Ayiramiz: oltmish uch ayiruv yigirma yetti — o'ttiz olti. Tekshiramiz: o'ttiz olti qo'shuv yigirma yetti — oltmish uch. To'g'ri!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Tenglamani yeching', color: BLUE },
            { type: 'formula', latex: r`x + 27 = 63` },
            { type: 'write', text: r`$x = 63 - 27$` },
            { type: 'write', text: r`$x = 36$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $36 + 27 = 63$ ✓` },
          ],
        },
        {
          say: r`Ikkinchisi — masala. Savatda bir nechta olma bor edi, o'n yettitasini olishdi, yigirma oltitasi qoldi. Avval nechta edi? Avvalgi son — butun, demak kamayuvchi noma'lum. Qo'shamiz: yigirma olti qo'shuv o'n yetti — qirq uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2) ? ta olma, 17 tasini olishdi, 26 qoldi', color: BLUE },
            { type: 'formula', latex: r`\square - 17 = 26` },
            { type: 'write', text: r`$\square = 26 + 17 = 43$` },
            { type: 'write', text: r`Tekshirish: $43 - 17 = 26$ ✓` },
            { type: 'write', text: 'Javob: 43 ta olma bor edi.', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: ellik ikkita shar bor edi, bir nechtasi yorildi, o'ttiz sakkiztasi qoldi. Nechta yorildi? Ellik ikki — butun, yorilgani va qolgani — qismlar. Noma'lum qismni topamiz: ellik ikki ayiruv o'ttiz sakkiz — o'n to'rt.`,
          board: [
            { type: 'write', text: '3) 52 ta shar, ? tasi yorildi, 38 qoldi', color: BLUE },
            { type: 'formula', latex: r`52 - \square = 38` },
            { type: 'write', text: r`$\square = 52 - 38 = 14$` },
            { type: 'write', text: r`Tekshirish: $52 - 14 = 38$ ✓` },
            { type: 'write', text: 'Javob: 14 ta shar yorildi.', color: GREEN },
          ],
          check: {
            question: r`$90 - \square = 56$. Kvadratda qaysi son?`,
            choices: ['$34$', '$146$', '$44$'],
            answerIndex: 0,
            explanation: r`Ayriluvchi noma'lum — u qism: $\square=90-56=34$. Tekshirish: $90-34=56$ ✓.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ikki amalli masalada oraliq sonni javob deb yozish. «Ikki quti» masalasida $25+8=33$ — bu faqat ikkinchi quti. Savol esa ikkala quti haqida: $25+33=58$.
\end{remark}
\begin{remark}[2-xato]
$\square - 18 = 40$ da $40-18=22$ ni hisoblash — \emph{noto'g'ri}. Tekshirsak: $22-18=4$, $40$ emas. Kamayuvchi — butun, u ayirmadan katta: $\square = 40+18=58$.
\end{remark}
\begin{remark}[maslahat]
Javobni doim tekshiring: topilgan sonni o'rniga qo'yib hisoblang. Masalada esa oxirida savolni yana bir bor o'qing.
\end{remark}`,
      steps: [
        {
          say: r`Endi ehtiyot bo'ladigan joylar. Birinchi xato: ikki quti masalasida o'ttiz uchni hisoblab, «javob — o'ttiz uch» deb to'xtash. Lekin bu faqat ikkinchi quti! Savolni qayta o'qiymiz: ikkala qutida nechta? Yana bitta amal kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$25 + 8 = 33$. Javob: 33 ✗`, color: RED },
            { type: 'write', text: '33 — bu faqat II quti (oraliq son)' },
            { type: 'write', text: r`$25 + 33 = 58$. Javob: 58 ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: kvadrat ayiruv o'n sakkiz — qirq. Ba'zilar qirqdan o'n sakkizni ayirib, yigirma ikki deyishadi. Tekshiramiz: yigirma ikki ayiruv o'n sakkiz — to'rt, qirq emas! Kamayuvchi — butun, qo'shamiz: ellik sakkiz.`,
          board: [
            { type: 'formula', latex: r`\square - 18 = 40` },
            { type: 'write', text: r`$\square = 40 - 18 = 22$ ✗`, color: RED },
            { type: 'write', text: r`Tekshirish: $22 - 18 = 4 \ne 40$`, color: RED },
            { type: 'write', text: r`$\square = 40 + 18 = 58$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ko'rdingizmi, tekshirish xatoni darhol ushlab oladi. Endi o'zingiz: Dilnoza bir nechta konfetni ukasiga berdi, unda yigirmata qoldi. U yigirma beshta bergan bo'lsa, avval nechta konfet bo'lgan?`,
          board: [{ type: 'write', text: r`$\square - 25 = 20$`, color: RED }],
          check: {
            question: r`$\square - 25 = 20$. Kvadratda qaysi son?`,
            choices: ['$45$', '$5$', '$20$'],
            answerIndex: 0,
            explanation: r`Kamayuvchi — butun, qo'shamiz: $20+25=45$. Tekshirish: $45-25=20$ ✓.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ikki amalli masala: qisqa yozuv yoki chizma $\to$ 1-amal (oraliq son) $\to$ 2-amal (javob).
\item Ifoda bilan: $25+(25+8)=58$.
\item $\square + a = b \Rightarrow \square = b - a$; \quad $\square - a = b \Rightarrow \square = b + a$; \quad $a - \square = b \Rightarrow \square = a - b$.
\item Doim tekshiramiz: topilgan sonni o'rniga qo'yamiz.
\end{itemize}`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ikki amalli masalada savolga darhol javob bera olmaymiz: avval oraliq sonni topamiz, keyin javobni. Oxirida savolni yana bir bor o'qiymiz, oraliq sonni javob deb yozmaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: '1) oraliq son → 2) javob' },
            { type: 'formula', latex: r`25 + (25 + 8) = 58` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Noma'lum sonni topishda butun va qismlarni eslang: qism noma'lum bo'lsa — ayiramiz, butun, ya'ni kamayuvchi noma'lum bo'lsa — qo'shamiz. Va har doim tekshiramiz! Keyingi darsda bu bilimlar bilan qiyinroq masalalar yechamiz.`,
          board: [
            { type: 'write', text: r`$\square + 25 = 60 \Rightarrow \square = 35$` },
            { type: 'write', text: r`$\square - 18 = 40 \Rightarrow \square = 58$` },
            { type: 'write', text: r`$70 - \square = 45 \Rightarrow \square = 25$` },
            { type: 'write', text: 'Doim tekshiramiz!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
  ],
};
