import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A row of n small circles starting at x0, step dx. */
const row = (n: number, y: number, x0 = -6, dx = 1.8, rad = 0.6) =>
  Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + i * dx, y] as P,
    r: rad,
  }));
/** "O'nlik qutisi": a 2×5 frame with n counters (filled row by row), top-left cell centre at (x0, y0). */
const tenFrame = (n: number, x0: number, y0: number) => [
  {
    type: 'polygon' as const,
    points: [
      [x0 - 0.75, y0 + 0.75],
      [x0 + 6.75, y0 + 0.75],
      [x0 + 6.75, y0 - 2.25],
      [x0 - 0.75, y0 - 2.25],
    ] as P[],
  },
  { type: 'line' as const, from: [x0 - 0.75, y0 - 0.75] as P, to: [x0 + 6.75, y0 - 0.75] as P },
  ...Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + (i % 5) * 1.5, y0 - Math.floor(i / 5) * 1.5] as P,
    r: 0.55,
  })),
];
/** Number line 10..20 at height y. */
const numberLine20 = (y: number) => [
  { type: 'line' as const, from: [-8, y] as P, to: [8, y] as P },
  ...Array.from({ length: 11 }, (_, k) => ({
    type: 'point' as const,
    at: [-7.5 + 1.5 * k, y] as P,
    label: String(10 + k),
  })),
];

/** 1-sinf. 20 gacha sonlar, o'nlikdan o'tib qo'shish va ayirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s3',
  locale: 'uz',
  grade: 1,
  plan: {
    title: "20 gacha sonlar: o'nlik va birliklar",
    objectives: [
      "11 dan 20 gacha sonlarni o'qiy, yoza va sanay oladi",
      "Ikki xonali sonni o'nlik va birliklarga ajrata oladi: 14 = 10 + 4",
      '10 ning tarkibini (1 + 9, 2 + 8, …, 5 + 5) biladi',
      "O'nlikdan o'tib qo'shadi: 8 + 5 = 13",
      "O'nlikdan o'tib ayiradi: 14 − 6 = 8",
    ],
    prerequisites: ['10 gacha sanash va taqqoslash', "10 ichida qo'shish va ayirish"],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: '10 ni eslaymiz',
        goal: '10 ni va uning tarkibini yangilash — bugungi darsning kaliti',
        keyPoints: ["Ikki qo'lda 10 ta barmoq", '10 = 1 + 9 = 2 + 8 = 3 + 7 = 4 + 6 = 5 + 5'],
        exampleIdeas: ['7 + 3 = 10', '6 + ? = 10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Barmoqlar yetmay qolsa-chi?',
        goal: "10 dan ko'p narsalarni sanash va yozish zarurati",
        keyPoints: [
          'Qutida 13 ta qalam — barmoqlar yetmaydi',
          "10 tasini bog'lam qilsak, sanash oson",
        ],
        exampleIdeas: ["13 ta qalam = 1 bog'lam va 3 ta"],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "O'nlik qutisi",
        goal: "11–20 sonlari bitta to'la o'nlik va birliklardan iborat ekanini ko'rish",
        keyPoints: [
          "10 ta doiracha — to'la quti, bitta o'nlik",
          "14 = to'la quti va yana 4 ta = 10 + 4",
          "20 — ikkita to'la quti",
        ],
        exampleIdeas: ['14 = 10 + 4', '17 = 10 + 7', '20 = 10 + 10'],
      },
      {
        id: 'tens',
        kind: 'define',
        title: "O'nlik va birlik",
        goal: "Sonning yozilishi: chapda o'nliklar, o'ngda birliklar; son qatori 10–20",
        keyPoints: [
          "10 ta birlik = 1 o'nlik",
          "Chap raqam — o'nliklar, o'ng raqam — birliklar",
          "O'qilishi: o'n bir, o'n ikki, …, yigirma",
          "Son qatorida keyingi son bitta ko'p",
        ],
        exampleIdeas: ["16 — 1 o'nlik, 6 birlik", '15, 16, 17'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "O'nlikdan o'tish usuli",
        goal: "Yig'indi 10 dan oshganda avval 10 gacha to'ldirish, ayirishda avval 10 gacha tushish",
        keyPoints: [
          "Qo'shish: avval 10 gacha to'ldiramiz, keyin qolganini qo'shamiz",
          'Ayirish: avval 10 gacha ayiramiz, keyin qolganini ayiramiz',
          'Buning uchun 10 ning tarkibini bilish kerak',
        ],
        exampleIdeas: ['8 + 5 = 8 + 2 + 3 = 13', '14 − 6 = 14 − 4 − 2 = 8'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: o'nlik + birlik → o'tishsiz → o'tish bilan qo'shish → o'tish bilan ayirish → masala → topishmoq",
        keyPoints: [
          "10 ga qo'shish va 10 ni hosil qilish",
          "O'nlikdan o'tmasdan qo'shish",
          "O'nlikdan o'tib qo'shish",
          "O'nlikdan o'tib ayirish",
          'Sharlar masalasi',
          'Yashiringan son',
        ],
        exampleIdeas: [
          '10 + 6 = 16, 17 − 7 = 10',
          '13 + 4 = 17',
          '9 + 4 = 13',
          '15 − 7 = 8',
          '7 + 6 = 13',
          '8 + ? = 15',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: "Ehtiyot bo'ling: tipik xatolar",
        goal: "Raqamlar o'rni va o'nlikdan o'tishdagi xatolarni tuzatish",
        keyPoints: [
          '12 ni 21 deb yozish',
          '8 + 5 da 10 ga yetib, qolgan 3 ni unutish',
          "14 − 6 da faqat 4 ni ayirib to'xtab qolish",
        ],
        exampleIdeas: ['21 ✗ → 12', '8 + 5 = 10 ✗', '14 − 6 = 10 ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Darsda o'rganilganlarni jamlash",
        keyPoints: [
          "11 dan 20 gacha sonlar bitta o'nlik va bir nechta birlikdan iborat: masalan, 14 = 10 + 4, 20 esa ikkita o'nlik.",
          "Sonni yozganda chap raqam o'nliklarni, o'ng raqam birliklarni ko'rsatadi.",
          "Yig'indi 10 dan oshsa, avval 10 gacha to'ldiramiz, ayirishda esa avval 10 gacha tushamiz, keyin qolganini qo'shamiz yoki ayiramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ikki qo'limizda $10$ ta barmoq bor. $10$ — bugungi darsimizning eng muhim soni!
\begin{rule}[10 ning tarkibi]
$10$ ni ikki songa ajratish mumkin:
\[ 1+9,\quad 2+8,\quad 3+7,\quad 4+6,\quad 5+5. \]
\end{rule}
\begin{example}
Bir qo'limizda $7$ ta barmoqni bukdik. Yana nechta barmoq qoldi? $7+3=10$, demak $3$ ta.
\end{example}`,
      steps: [
        {
          say: r`Salom, do'stim! Ikki qo'lingizni ko'rsating — o'nta barmoq. Endi yettita barmoqni buking. Nechta to'g'ri barmoq qoldi? Uchta! Demak yetti va uch birga — o'n.`,
          board: [
            { type: 'write', text: '10 ni eslaymiz', color: BLUE },
            { type: 'write', text: '$7 + 3 = 10$' },
            { type: 'write', text: '$1 + 9,\\ 2 + 8,\\ 3 + 7,\\ 4 + 6,\\ 5 + 5$', color: GREEN },
            { type: 'box', color: GREEN },
            ...tenFrame(10, -3, -3),
          ],
        },
        {
          say: r`O'nning bu juftlarini yaxshi eslab qoling — ular bugun sehrli kalit bo'ladi. Qani, javob bering: oltiga nechani qo'shsak, o'n bo'ladi?`,
          board: [{ type: 'write', text: '$6 + \\square = 10$', color: RED }],
          check: {
            question: r`$6 + \square = 10$. Kvadratda qaysi son?`,
            choices: ['4', '3', '5'],
            answerIndex: 0,
            explanation: r`$6$ dan oldinga: «$7, 8, 9, 10$» — $4$ qadam. $6+4=10$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[qalamlar]
Qutida $13$ ta qalam bor. Barmoqlarimiz esa faqat $10$ ta. Qalamlarni qanday tez sanab, son bilan yozamiz?
\end{example}
Fikr: $10$ ta qalamni rezinka bilan \textbf{bog'lam} qilib bog'laymiz. Bitta bog'lam va yana $3$ ta qalam — bu $13$.`,
      steps: [
        {
          say: r`Endi bir qiziq savol. Qutida o'n uchta qalam bor. Barmoqlarimiz esa faqat o'nta — yetmay qoldi! Qanday sanaymiz va qanday yozamiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qutida qalamlar', color: BLUE },
            ...Array.from({ length: 13 }, (_, i) => ({
              type: 'line' as const,
              from: [-7 + i * 1.1, -4] as P,
              to: [-7 + i * 1.1, 0] as P,
            })),
            { type: 'write', text: 'Barmoqlar yetmaydi! Nima qilamiz?', color: RED },
          ],
        },
        {
          say: r`Ustalar shunday qiladi: o'nta qalamni rezinka bilan bog'lab, bitta bog'lam qiladi. Qarang: bitta bog'lam va yana uchta qalam. Bu son — o'n uch. Bugun ana shunday sonlarni o'rganamiz!`,
          board: [
            { type: 'newPage' },
            ...Array.from({ length: 10 }, (_, i) => ({
              type: 'line' as const,
              from: [-7 + i * 0.5, -3] as P,
              to: [-7 + i * 0.5, 1] as P,
            })),
            { type: 'line', from: [-7.3, -1], to: [-2.2, -1], color: RED },
            ...Array.from({ length: 3 }, (_, i) => ({
              type: 'line' as const,
              from: [1 + i * 1.5, -3] as P,
              to: [1 + i * 1.5, 1] as P,
            })),
            { type: 'write', text: "1 bog'lam (10 ta) va 3 ta = 13", color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{O'nlik qutisi} — $2$ qator, har qatorida $5$ ta katakcha, jami $10$ ta. To'la quti — \textbf{bitta o'nlik}.

To'la quti va yana $4$ ta doiracha — $14$ ta: $14 = 10 + 4$.

To'la quti va yana $7$ ta — $17$: $17 = 10 + 7$.

Ikkita to'la quti — $20$: $20 = 10 + 10$.`,
      steps: [
        {
          say: r`Bu — o'nlik qutisi: ikki qator, har birida beshta katak. Hamma o'nta katak to'lsa — bitta to'la o'nlik. Yonida yana to'rtta doiracha. Jami nechta? O'n va yana to'rt — o'n to'rt!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'nlik qutisi", color: BLUE },
            ...tenFrame(10, -7, 1),
            ...row(4, 1, 2, 1.5, 0.55),
            { type: 'write', text: "10 va 4 — o'n to'rt" },
            { type: 'formula', latex: r`14 = 10 + 4` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Yana bitta: to'la quti va yettita doiracha. O'n va yetti — o'n yetti. Qarang, o'n yetti sonining o'zida ham bir va yetti yozilgan! Bir — bitta to'la quti, yetti — alohida doirachalar.`,
          board: [
            { type: 'newPage' },
            ...tenFrame(10, -7, 3),
            ...tenFrame(7, 1, 3),
            { type: 'formula', latex: r`17 = 10 + 7` },
            { type: 'write', text: '1 — bitta quti, 7 — alohida doirachalar' },
          ],
        },
        {
          say: r`Agar ikkala quti ham to'lsa-chi? O'n va o'n — yigirma. Yigirma — ikkita to'la o'nlik. Qani, endi siz ayting: bitta to'la quti va oltita doiracha — bu qaysi son?`,
          board: [
            { type: 'newPage' },
            ...tenFrame(10, -7, 3),
            ...tenFrame(10, 1, 3),
            { type: 'formula', latex: r`20 = 10 + 10` },
            { type: 'write', text: "Yigirma — ikkita o'nlik", color: GREEN },
          ],
          check: {
            question: "Bitta to'la o'nlik qutisi va yana 6 ta doiracha. Bu qaysi son?",
            choices: ['16', '61', '6'],
            answerIndex: 0,
            explanation: r`$10+6=16$: bitta o'nlik va $6$ ta birlik.`,
          },
        },
      ],
    },
    /* 4. tens (define) */
    {
      materialLatex: r`\begin{definition}
$10$ ta birlik — \textbf{bitta o'nlik}. $11$ dan $19$ gacha sonlar $1$ ta o'nlik va bir nechta birlikdan iborat. $20$ — ikkita o'nlik.
\end{definition}
\begin{rule}[sonning yozilishi]
Ikki raqamli sonda \textbf{chap} raqam o'nliklarni, \textbf{o'ng} raqam birliklarni ko'rsatadi:
\[ 16 = 10 + 6 \quad (1 \text{ o'nlik},\ 6 \text{ birlik}). \]
\end{rule}
\textbf{O'qilishi:} $11$ — o'n bir, $12$ — o'n ikki, $13$ — o'n uch, \dots, $19$ — o'n to'qqiz, $20$ — yigirma.

\textbf{Son qatori:} $10, 11, 12, \dots, 20$. Har bir keyingi son bitta ko'p: $16$ dan keyin $17$, $16$ dan oldin $15$.`,
      steps: [
        {
          say: r`Endi aniq qoidani aytamiz. O'nta birlik — bitta o'nlik. O'n oltini yozganimizda chapdagi bir — bitta o'nlik, o'ngdagi olti — oltita birlik. O'nliklar doim chapda yoziladi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "10 ta birlik = 1 o'nlik", color: BLUE },
            { type: 'formula', latex: r`16 = 10 + 6` },
            { type: 'write', text: "Chapda — o'nliklar, o'ngda — birliklar", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu sonlarni qanday o'qiymiz? O'n bir, o'n ikki, o'n uch — avval «o'n», keyin birliklar. Son qatoriga qarang: o'ndan yigirmagacha. O'n oltidan keyin o'n yetti, oldin esa o'n besh.`,
          board: [
            { type: 'write', text: "11 — o'n bir, 12 — o'n ikki, ... 20 — yigirma" },
            ...numberLine20(-3),
            { type: 'write', text: "15, 16, 17 — qo'shni sonlar", color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'ramiz. O'n sakkiz sonida nechta birlik bor? Raqamlarga qarang: qaysi raqam o'ngda turibdi?`,
          board: [{ type: 'write', text: "18: nechta o'nlik, nechta birlik?", color: RED }],
          check: {
            question: '18 sonida nechta birlik bor?',
            choices: ['8', '1', '18'],
            answerIndex: 0,
            explanation: r`$18 = 10 + 8$: $1$ ta o'nlik va $8$ ta birlik. Birliklar o'ng raqamda.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[o'nlikdan o'tib qo'shish]
Yig'indi $10$ dan oshsa: avval \textbf{$10$ gacha to'ldiramiz}, keyin qolganini qo'shamiz.
\[ 8 + 5 = 8 + 2 + 3 = 10 + 3 = 13. \]
\end{rule}
\begin{rule}[o'nlikdan o'tib ayirish]
Avval \textbf{$10$ gacha ayiramiz}, keyin qolganini ayiramiz.
\[ 14 - 6 = 14 - 4 - 2 = 10 - 2 = 8. \]
\end{rule}
\begin{remark}
Buning uchun $10$ ning tarkibini bilish kerak: $8$ ga $2$ yetmaydi, $5 = 2 + 3$; $14$ dan $10$ gacha $4$ bor, $6 = 4 + 2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi eng qiziq usul — o'nlikdan o'tish. Sakkiz qo'shuv besh. Qutida sakkizta doiracha, to'lishi uchun yana ikkitasi kerak. Beshni ikki va uchga bo'lamiz: ikkitasi qutini to'ldiradi, uchtasi tashqarida qoladi. O'n va uch — o'n uch!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "$8 + 5$: avval 10 gacha to'ldiramiz", color: BLUE },
            ...tenFrame(10, -7, 1),
            { type: 'line', from: [-3.2, -1.6], to: [-0.3, -1.6], color: RED },
            ...row(3, 1, 2, 1.5, 0.55),
            { type: 'write', text: '$8 + 2 = 10$, yana $3$: $10 + 3 = 13$', color: GREEN },
          ],
        },
        {
          say: r`Ayirish ham xuddi shunday. O'n to'rt ayiruv olti. Avval o'ngacha tushamiz: o'n to'rtdan to'rtni ayirsak — o'n. Oltidan yana ikkitasi qoldi: o'ndan ikki ayirsak — sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$14 - 6$: avval 10 gacha ayiramiz', color: BLUE },
            { type: 'write', text: '$6 = 4 + 2$' },
            { type: 'write', text: '$14 - 4 = 10$' },
            { type: 'write', text: '$10 - 2 = 8$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qoidani ramkaga olamiz: qo'shganda avval o'ngacha to'ldiramiz, ayirganda avval o'ngacha tushamiz. Endi o'zingiz sinab ko'ring: yetti qo'shuv besh. Yettiga nechta yetmaydi?`,
          board: [
            { type: 'write', text: 'Avval 10 gacha, keyin qolganini!', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: '$7 + 5 = \\ ?$' },
          ],
          check: {
            question: r`$7 + 5$ nechaga teng?`,
            choices: ['12', '10', '13'],
            answerIndex: 0,
            explanation: r`$7+3=10$, $5=3+2$, $10+2=12$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Hisoblang: $10 + 6$ va $17 - 7$.
\end{example}
\begin{solution}
$10+6=16$ (bitta o'nlik va $6$ birlik). $17-7=10$ (birliklarni olib tashladik, o'nlik qoldi).
\end{solution}
\begin{example}
Hisoblang: $13 + 4$.
\end{example}
\begin{solution}
O'nlik o'zgarmaydi, birliklarni qo'shamiz: $3+4=7$. $13+4=17$.
\end{solution}
\begin{example}
Hisoblang: $9 + 4$.
\end{example}
\begin{solution}
$9+1=10$, $4=1+3$, $10+3=13$.
\end{solution}
\begin{example}
Hisoblang: $15 - 7$.
\end{example}
\begin{solution}
$7=5+2$: $15-5=10$, $10-2=8$.
\end{solution}
\begin{example}[sharlar]
Bayramda $7$ ta qizil va $6$ ta ko'k shar bor edi. Jami nechta shar?
\end{example}
\begin{solution}
$7+6$: $7+3=10$, $6=3+3$, $10+3=13$. Javob: $13$ ta shar.
\end{solution}
\begin{example}[yashiringan son]
$8 + \square = 15$.
\end{example}
\begin{solution}
$8$ dan $10$ gacha — $2$, $10$ dan $15$ gacha — $5$. Jami $2+5=7$. Tekshirish: $8+7=15$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar — osondan qiyinga. Birinchisi juda oson: o'n qo'shuv olti — bitta o'nlik va oltita birlik, o'n olti. O'n yetti ayiruv yetti — birliklarni olib tashladik, o'nlik qoldi: o'n.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $10 + 6 = 16$', color: GREEN },
            { type: 'write', text: '$17 - 7 = 10$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: o'n uch qo'shuv to'rt. Bu yerda o'nlikdan o'tish shart emas: o'nlik o'z joyida turadi, birliklarni qo'shamiz. Uch qo'shuv to'rt — yetti. Demak o'n yetti.`,
          board: [
            { type: 'write', text: '2) $13 + 4$', color: BLUE },
            { type: 'write', text: 'Birliklar: $3 + 4 = 7$' },
            { type: 'write', text: '$13 + 4 = 17$', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: to'qqiz qo'shuv to'rt. To'qqizga o'ngacha bittasi yetmaydi. To'rtni bir va uchga bo'lamiz. To'qqiz qo'shuv bir — o'n, o'n qo'shuv uch — o'n uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) $9 + 4$', color: BLUE },
            ...tenFrame(10, -7, 0),
            { type: 'line', from: [-1.6, -2.6], to: [-0.4, -2.6], color: RED },
            ...row(3, 0, 2, 1.5, 0.55),
            { type: 'write', text: '$9 + 1 = 10$, $10 + 3 = 13$', color: GREEN },
          ],
          check: {
            question: r`$8 + 6$ nechaga teng?`,
            choices: ['14', '12', '13'],
            answerIndex: 0,
            explanation: r`$8+2=10$, $6=2+4$, $10+4=14$.`,
          },
        },
        {
          say: r`To'rtinchisi — ayirish: o'n besh ayiruv yetti. Avval o'ngacha tushamiz: o'n beshdan beshni ayiramiz — o'n. Yettidan yana ikkitasi qoldi: o'n ayiruv ikki — sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) $15 - 7$', color: BLUE },
            { type: 'write', text: '$7 = 5 + 2$' },
            { type: 'write', text: '$15 - 5 = 10$' },
            { type: 'write', text: '$10 - 2 = 8$', color: GREEN },
            { type: 'write', text: 'Tekshirish: $8 + 7 = 15$ ✓' },
          ],
        },
        {
          say: r`Beshinchisi — masala. Bayramda yettita qizil va oltita ko'k shar bor edi. Jami nechta? Yettiga uchtasini qo'shib, o'n qilamiz, oltidan yana uchta qoldi. O'n qo'shuv uch — o'n uchta shar!`,
          board: [
            { type: 'write', text: "5) 7 ta qizil, 6 ta ko'k shar. Jami?", color: BLUE },
            { type: 'write', text: '$7 + 3 = 10$, $6 = 3 + 3$' },
            { type: 'write', text: '$10 + 3 = 13$ ta shar', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va oxirgi — topishmoq. Sakkizga qaysi sonni qo'shsak, o'n besh bo'ladi? Son qatorida sakrab boramiz: sakkizdan o'ngacha — ikki qadam, o'ndan o'n beshgacha — besh qadam. Jami yetti!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '6) Yashiringan son', color: BLUE },
            { type: 'formula', latex: r`8 + \square = 15` },
            { type: 'write', text: '$8 \\to 10$: 2 qadam, $10 \\to 15$: 5 qadam' },
            { type: 'write', text: "$2 + 5 = 7$, ya'ni $8 + 7 = 15$", color: GREEN },
          ],
          check: {
            question: r`$16 - 9$ nechaga teng?`,
            choices: ['7', '6', '8'],
            answerIndex: 0,
            explanation: r`$9=6+3$: $16-6=10$, $10-3=7$. Tekshirish: $7+9=16$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Raqamlar o'rnini almashtirish: «o'n ikki»ni $21$ deb yozish — \emph{noto'g'ri}. O'nliklar chapda: $12$ ($1$ o'nlik, $2$ birlik).
\end{remark}
\begin{remark}[2-xato]
Qolgan qismni unutish: $8+5$: $8+2=10$ va shu bilan to'xtash — \emph{noto'g'ri}. $5$ dan yana $3$ qolgan: $10+3=13$.
\end{remark}
\begin{remark}[3-xato]
Ayirishda yarim yo'lda to'xtash: $14-6$: $14-4=10$ deb javob berish — \emph{noto'g'ri}. Yana $2$ ni ayirish kerak: $10-2=8$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ehtiyot bo'ladigan joylar. Birinchi xato: o'n ikkini yigirma bir deb yozish. Esingizdami: o'nliklar doim chapda! O'n ikkida bitta o'nlik va ikkita birlik — avval bir, keyin ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'n ikki: 21 ✗", color: RED },
            { type: 'write', text: "O'n ikki: 12 ✓ (1 o'nlik, 2 birlik)", color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: sakkiz qo'shuv beshda o'ngacha yetib, to'xtab qolish. Beshdan atigi ikkitasini ishlatdik, uchtasi hali qo'shilmagan! O'n qo'shuv uch — o'n uch.`,
          board: [
            { type: 'write', text: '$8 + 5 = 10$ ✗', color: RED },
            { type: 'write', text: '$8 + 2 = 10$, $10 + 3 = 13$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato ayirishda: o'n to'rt ayiruv oltida to'rtni ayirib, o'n deb javob berish. Lekin biz oltini ayirishimiz kerak edi, ikkitasi hali qoldi! O'ndan ikkini ayiramiz — sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$14 - 6 = 10$ ✗', color: RED },
            { type: 'write', text: '$14 - 4 = 10$, $10 - 2 = 8$ ✓', color: GREEN },
            { type: 'write', text: 'Qolgan qismni unutmang!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: "Bir bola shunday yozdi: 9 + 6 = 10. To'g'ri javob qaysi?",
            choices: ['15', '16', '14'],
            answerIndex: 0,
            explanation: r`$9+1=10$, oltidan yana $5$ qoldi: $10+5=15$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $10$ ta birlik — $1$ o'nlik. $11$–$19$: bitta o'nlik va birliklar; $20$ — ikkita o'nlik.
\item Yozilishi: chapda o'nliklar, o'ngda birliklar: $14 = 10 + 4$.
\item O'nlikdan o'tib qo'shish: $8+5 = 8+2+3 = 13$.
\item O'nlikdan o'tib ayirish: $14-6 = 14-4-2 = 8$.
\end{itemize}
\textbf{Keyingi dars:} shakllar va uzunlikni o'lchash.`,
      steps: [
        {
          say: r`Xulosa qilamiz. O'n birdan o'n to'qqizgacha sonlar bitta o'nlik va birliklardan iborat, yigirma esa ikkita o'nlik. Chapdagi raqam — o'nliklar, o'ngdagi — birliklar. O'ndan oshsa, avval o'ngacha boramiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`14 = 10 + 4` },
            { type: 'formula', latex: r`8 + 5 = 8 + 2 + 3 = 13` },
            { type: 'formula', latex: r`14 - 6 = 14 - 4 - 2 = 8` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qalamlar masalasini eslang: bitta bog'lam va uchta qalam — o'n uch. Endi siz yigirmagacha bemalol sanay olasiz! Keyingi darsda shakllar va uzunlikni o'lchashni o'rganamiz. Barakalla!`,
          board: [
            { type: 'write', text: "1 bog'lam va 3 ta qalam = 13", color: GREEN },
            { type: 'write', text: "Keyingi dars: shakllar va o'lchash" },
          ],
        },
      ],
    },
  ],
};
