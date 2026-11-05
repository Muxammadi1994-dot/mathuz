import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});
/** An "o'nlik tayoqcha": 10 unit cells (0.6 × 0.5) in a column, bottom-left corner at (x, y). */
const bar = (x: number, y: number): A[] => [
  rect(x, y, x + 0.6, y + 5),
  ...range(1, 10).map(
    (k): A => ({ type: 'line', from: [x, y + 0.5 * k], to: [x + 0.6, y + 0.5 * k] }),
  ),
];
const bars = (n: number, x: number, y: number): A[] => range(0, n).flatMap((i) => bar(x + i, y));
/** position of unit cube k (two columns) */
const cubeAt = (x: number, y: number, k: number): [number, number] => [
  x + (k % 2) * 0.8,
  y + Math.floor(k / 2) * 0.8,
];
const cubes = (n: number, x: number, y: number): A[] =>
  range(0, n).map((k) => {
    const [cx, cy] = cubeAt(x, y, k);
    return rect(cx, cy, cx + 0.6, cy + 0.6);
  });
/** red strokes: bars i < nb and cubes k < nc are taken away */
const takeAway = (nb: number, xb: number, nc: number, xc: number, y: number): A[] => [
  ...range(0, nb).map(
    (i): A => ({ type: 'line', from: [xb + i, y], to: [xb + i + 0.6, y + 5], color: RED }),
  ),
  ...range(0, nc).map((k): A => {
    const [cx, cy] = cubeAt(xc, y, k);
    return { type: 'line', from: [cx - 0.1, cy - 0.1], to: [cx + 0.7, cy + 0.7], color: RED };
  }),
];

/** 2-sinf. Tushuncha darsi: 100 ichida o'nlikdan o'tib qo'shish va ayirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s1',
  conceptId: 'g2-add-sub-100',
  locale: 'uz',
  grade: 2,
  plan: {
    title: "100 ichida qo'shish va ayirish (o'nlikdan o'tib)",
    objectives: [
      "Ikki xonali sonlarni xonama-xona qo'sha va ayira oladi",
      "Birliklar 10 dan oshganda 10 birlikni 1 o'nlikka almashtira oladi: 38 + 25 = 63",
      "Birliklar yetmaganda 1 o'nlikni 10 birlikka maydalay oladi: 52 − 27 = 25",
      'Misolni ustun qilib yoza oladi va javobni teskari amal bilan tekshira oladi',
      "Matnli masalada qo'shish yoki ayirish kerakligini aniqlay oladi",
    ],
    prerequisites: [
      "20 ichida o'nlikdan o'tib qo'shish va ayirish",
      "Xona birliklari: o'nlik va birlik",
      "10 birlik = 1 o'nlik",
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: birliklar va o'nliklarni qo'shish",
        goal: '7 + 5 = 12 va 30 + 40 = 70 kabi oddiy hisoblarni yangilash',
        keyPoints: ['7 + 5 = 12', "30 + 40 = 70: 3 o'nlik + 4 o'nlik"],
        exampleIdeas: ['50 + 30'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kitoblar va olma daraxtlari',
        goal: "Katta sonlarda birliklar «sig'may» qolishini ko'rsatish",
        keyPoints: ['38 ta ertak va 25 ta she’r kitobi', '52 ta daraxt, 27 tasi gulladi'],
        exampleIdeas: ['38 + 25', '52 − 27'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tayoqchalar bilan qo‘shamiz',
        goal: "Birliklar 10 dan oshganda yangi o'nlik paydo bo'lishini ko'rish",
        keyPoints: ["3 + 2 = 5 o'nlik, 8 + 5 = 13 birlik", "13 birlik = 1 o'nlik 3 birlik → 63"],
        exampleIdeas: ['46 + 27 = 73'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Qoida: xonama-xona, almashtirib',
        goal: "Qo'shish va ayirish qoidasi; nega almashtirish sonni o'zgartirmaydi",
        keyPoints: [
          "Birliklarni birliklarga, o'nliklarni o'nliklarga",
          "Birliklar 10 va undan ko'p — 1 o'nlik chapga o'tadi",
          "Birliklar yetmasa — 1 o'nlikni 10 birlikka maydalaymiz",
        ],
        exampleIdeas: ['52 − 27 = 25', '61 − 24 = 37'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Ustun qilib yozish va tekshirish',
        goal: 'Ustun yozuvi, og‘zaki usul va teskari amal bilan tekshirish',
        keyPoints: ['38 + 25 ustunda', '52 − 27 ustunda', '38 + 20 + 5', 'Tekshiruv: 25 + 27 = 52'],
        exampleIdeas: [],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Hisob → noldan ayirish → ko'chatlar → kitob sahifalari → noma'lum kamayuvchi",
        keyPoints: ['47 + 36', '70 − 26', '29 + 56 ko‘chat', '93 − 47 sahifa', '□ − 28 = 35'],
        exampleIdeas: ['83', '44', '85', '46', '63'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "O'nlikni unutish, teskari ayirish, xonalarni surib yozish",
        keyPoints: ['38 + 25 = 53 ✗', '52 − 27 = 35 ✗', '45 + 3 = 75 ✗'],
        exampleIdeas: ['64 − 18 = 46'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Qoidani jamlash',
        keyPoints: ['Xonama-xona', '10 birlik ↔ 1 o‘nlik', 'Tekshir'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ikkita narsani eslaymiz.
\begin{itemize}
\item Bir xonali sonlarni o'nlikdan o'tib qo'shish: $7 + 5 = 7 + 3 + 2 = 12$.
\item O'nliklarni qo'shish — xuddi birliklarni qo'shgandek: $30 + 40 = 70$, chunki $3$ o'nlik $+ 4$ o'nlik $= 7$ o'nlik.
\end{itemize}`,
      steps: [
        {
          say: r`Salom, do'stim! Avval o'tgan darsni eslaylik. Yetti qo'shuv besh nechaga teng? Yettiga o'ngacha uchta yetmaydi, beshni uch va ikkiga bo'lamiz: o'n va ikki — o'n ikki. Bu bugun juda kerak bo'ladi.`,
          board: [
            { type: 'write', text: 'Eslaymiz', color: BLUE },
            { type: 'write', text: r`$7 + 5 = 7 + 3 + 2 = 12$` },
          ],
        },
        {
          say: r`Endi o'nliklar. O'ttiz qo'shuv qirq. O'ttiz — uchta tayoqcha, qirq — to'rtta tayoqcha. Hammasi bo'lib yettita tayoqcha — yetmish. Tayoqchalarni xuddi kubiklardek qo'shamiz: uch qo'shuv to'rt — yetti, faqat bular o'nliklar.`,
          board: [
            { type: 'write', text: r`$30 + 40 = 70$`, color: GREEN },
            { type: 'write', text: r`$3$ o'nlik $+ \ 4$ o'nlik $= 7$ o'nlik` },
            ...bars(3, -6, -3),
            ...bars(4, -1.5, -3),
            { type: 'point', at: [-2.4, -0.5], label: '+' },
          ],
        },
        {
          say: r`Qani, siz ayting: ellik qo'shuv o'ttiz nechaga teng?`,
          board: [{ type: 'write', text: r`$50 + 30 = \ ?$`, color: RED }],
          check: {
            question: r`$50 + 30$ nechaga teng?`,
            choices: ['$80$', '$8$', '$53$', '$800$'],
            answerIndex: 0,
            explanation: r`$5$ o'nlik $+ 3$ o'nlik $= 8$ o'nlik $= 80$. ($8$ — bu o'nliklar soni, son emas; $53$ va $800$ — xonalar adashtirilgan.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Sinf kutubxonasida $38$ ta ertak kitobi va $25$ ta she'r kitobi bor. Jami nechta kitob bor?
\end{example}
\begin{example}
Bog'da $52$ ta olma daraxti bor. Ulardan $27$ tasi gulladi. Nechta daraxt hali gullamadi?
\end{example}
Bu sonlarda birliklarni qo'shsak, $10$ dan oshib ketadi ($8 + 5 = 13$), ayirishda esa birliklar yetmaydi ($2$ dan $7$ ni ayirib bo'lmaydi). Nima qilamiz?`,
      steps: [
        {
          say: r`Sinf kutubxonasida o'ttiz sakkizta ertak kitobi va yigirma beshta she'r kitobi bor. Jami nechta? Tayoqchalarda ko'raylik: uchta tayoqcha va sakkizta kubik, ikkita tayoqcha va beshta kubik. Kubiklarni qo'shsak — o'n uchta! O'ndan ko'p. Nima qilamiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$38$ ta ertak, $25$ ta she'r kitobi`, color: BLUE },
            { type: 'write', text: r`$38 + 25 = \ ?$` },
            ...bars(3, -7, 1.5),
            ...cubes(8, -3.8, 1.5),
            ...bars(2, -7, -5),
            ...cubes(5, -3.8, -5),
          ],
        },
        {
          say: r`Ikkinchi masala. Bog'da ellik ikkita olma daraxti bor, yigirma yettitasi gulladi. Nechtasi hali gullamadi? Ellik ikkidan yigirma yettini ayirish kerak. Ammo ikkitadan yettitani qanday olamiz? Bugun ikkala jumboqni ham yechamiz.`,
          board: [
            { type: 'write', text: r`$52$ ta daraxt, $27$ tasi gulladi`, color: BLUE },
            { type: 'write', text: r`$52 - 27 = \ ?$` },
            { type: 'write', text: r`$2$ dan $7$ ni qanday ayiramiz?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$38 + 25$ ni tayoqchalar bilan qo'shamiz:
\begin{itemize}
\item tayoqchalar: $3 + 2 = 5$ o'nlik;
\item kubiklar: $8 + 5 = 13$ birlik $= 1$ o'nlik $3$ birlik;
\item yangi tayoqchani qo'shamiz: $5 + 1 = 6$ o'nlik va $3$ birlik.
\end{itemize}
Demak, $38 + 25 = 63$.`,
      steps: [
        {
          say: r`Keling, tayoqchalarni bir joyga to'playmiz. Tayoqchalar: uch va ikki — beshta. Kubiklar: sakkiz va besh — o'n uchta. Endi sehr: o'n uchta kubikdan o'ntasini yig'ib, yangi tayoqcha qilamiz! Uchta kubik qoldi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Tayoqchalar: $3 + 2 = 5$` },
            { type: 'write', text: r`Kubiklar: $8 + 5 = 13$` },
            { type: 'write', text: r`$13 = 10 + 3$ → yangi tayoqcha!`, color: RED },
            ...bars(5, -7, -2),
            ...cubes(13, -1, -4),
            rect(-1.2, -4.2, 0.6, -0.1),
          ],
        },
        {
          say: r`Endi sanaymiz: beshta tayoqcha va yangi bitta — oltita tayoqcha, ya'ni oltmish. Yana uchta kubik — oltmish uch. Kutubxonada oltmish uchta kitob bor ekan!`,
          board: [
            { type: 'write', text: r`$6$ o'nlik $3$ birlik $= 63$`, color: GREEN },
            { type: 'write', text: r`$38 + 25 = 63$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...bars(6, -7, -3),
            ...cubes(3, -0.5, -3),
          ],
        },
        {
          say: r`Endi o'zingiz: qirq olti qo'shuv yigirma yetti. Avval birliklarni qo'shing — o'ndan oshdimi? Oshsa, yangi o'nlikni unutmang!`,
          board: [{ type: 'write', text: r`$46 + 27 = \ ?$`, color: RED }],
          check: {
            question: r`$46 + 27$ nechaga teng?`,
            choices: ['$73$', '$63$', '$613$', '$72$'],
            answerIndex: 0,
            explanation: r`Birliklar: $6 + 7 = 13 = 1$ o'nlik $3$ birlik. O'nliklar: $4 + 2 + 1 = 7$. Javob $73$. ($63$ — yangi o'nlik unutilgan, $613$ — «$6$» va «$13$» yonma-yon yozilgan.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}[Qo'shish]
Birliklarni birliklarga, o'nliklarni o'nliklarga qo'shamiz. Birliklar $10$ yoki undan ko'p bo'lsa, $10$ birlikni $1$ o'nlikka almashtirib, o'nliklarga qo'shamiz.
\end{rule}
\begin{rule}[Ayirish]
Birliklardan birliklarni, o'nliklardan o'nliklarni ayiramiz. Birliklar yetmasa, $1$ o'nlikni $10$ birlikka maydalaymiz.
\end{rule}
\textbf{Nega bunday qilish mumkin?} $10$ ta birlik va $1$ ta o'nlik — bir xil miqdor. Almashtirganda son o'zgarmaydi, faqat yozilishi o'zgaradi:
\[ 52 = 5 \text{ o'nlik } 2 \text{ birlik} = 4 \text{ o'nlik } 12 \text{ birlik}. \]
Shuning uchun $52 - 27$: $\ 12 - 7 = 5$ birlik, $\ 4 - 2 = 2$ o'nlik, javob $25$.`,
      steps: [
        {
          say: r`Endi qoidani aytamiz. Qo'shganda birliklarni birliklarga, o'nliklarni o'nliklarga qo'shamiz. Agar birliklar o'n yoki undan ko'p bo'lsa, o'nta birlikni bitta o'nlikka almashtiramiz va uni o'nliklarga qo'shamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qo'shish qoidasi", color: BLUE },
            { type: 'write', text: "Birliklar + birliklar, o'nliklar + o'nliklar" },
            { type: 'write', text: "10 birlik → 1 o'nlik", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi ayirish: ellik ikki ayiruv yigirma yetti. Bizda beshta tayoqcha va ikkita kubik. Yettita kubik olish kerak, lekin ikkitasi bor xolos. Nima qilamiz? Bitta tayoqchani maydalaymiz — u o'nta kubikka aylanadi! Endi to'rtta tayoqcha va o'n ikkita kubik. Son o'zgarmadi — baribir ellik ikki.`,
          board: [
            { type: 'write', text: r`$52 = 5$ o'nlik $2$ birlik` },
            { type: 'write', text: r`$= 4$ o'nlik $12$ birlik`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...bars(5, -7, 2),
            ...cubes(2, -1.5, 2),
            ...bars(4, -7, -6),
            ...cubes(12, -2.5, -6),
          ],
        },
        {
          say: r`Endi bemalol olamiz: o'n ikkita kubikdan yettitasini — beshta qoladi. To'rtta tayoqchadan ikkitasini — ikkita qoladi. Ikki o'nlik va besh birlik — yigirma besh. Bog'da yigirma beshta daraxt hali gullamagan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Birliklar: $12 - 7 = 5$` },
            { type: 'write', text: r`O'nliklar: $4 - 2 = 2$` },
            { type: 'write', text: r`$52 - 27 = 25$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...bars(4, -7, -3),
            ...cubes(12, -2.5, -3),
            ...takeAway(2, -7, 7, -2.5, -3),
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Oltmish bir ayiruv yigirma to'rt. Birdan to'rtni ayirib bo'lmaydi — demak, bitta o'nlikni maydalash kerak. Javob qancha?`,
          board: [{ type: 'write', text: r`$61 - 24 = \ ?$`, color: RED }],
          check: {
            question: r`$61 - 24$ nechaga teng?`,
            choices: ['$37$', '$43$', '$47$', '$85$'],
            answerIndex: 0,
            explanation: r`$61 = 5$ o'nlik $11$ birlik. $11 - 4 = 7$, $\ 5 - 2 = 3$: javob $37$. Tekshiruv: $37 + 24 = 61$. ($43$ — birliklarda $4 - 1$ teskari ayirilgan; $47$ — maydalangan o'nlik o'nliklardan ayirilmagan; $85$ — qo'shib yuborilgan.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Ustun qilib yozish.} Birliklarni birliklar ostiga, o'nliklarni o'nliklar ostiga yozamiz va \emph{birliklardan} boshlaymiz.
\[ \begin{array}{r} 38 \\ +\;25 \\ \hline 63 \end{array} \qquad \begin{array}{r} 52 \\ -\;27 \\ \hline 25 \end{array} \]
Qo'shishda: $8 + 5 = 13$, $3$ ni yozamiz, $1$ o'nlikni «yodda saqlaymiz»: $3 + 2 + 1 = 6$. Ayirishda: $2$ dan $7$ ayirilmaydi, $1$ o'nlik olamiz: $12 - 7 = 5$; o'nliklarda $4$ qoldi: $4 - 2 = 2$.

\textbf{Og'zaki usul:} $38 + 25 = 38 + 20 + 5 = 58 + 5 = 63$; $\ 52 - 27 = 52 - 20 - 7 = 32 - 7 = 25$.

\textbf{Tekshiruv:} ayirmaga ayriluvchini qo'shsak, kamayuvchi chiqadi: $25 + 27 = 52$.`,
      steps: [
        {
          say: r`Endi tayoqchalarsiz, ustun qilib yozamiz. Birliklarni birliklar ostiga, o'nliklarni o'nliklar ostiga yozamiz. Doim birliklardan boshlaymiz: sakkiz qo'shuv besh — o'n uch. Uchni yozamiz, bitta o'nlikni yodda saqlaymiz — tepaga kichkina bir yozib qo'yamiz. O'nliklar: uch qo'shuv ikki — besh, yana yodimizdagi bir — olti. Oltmish uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ustun qilib qo'shish", color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{r} {\scriptstyle 1}\phantom{8} \\ 38 \\ +\;25 \\ \hline 63 \end{array}`,
            },
            { type: 'write', text: r`$8 + 5 = 13$: $3$ yozamiz, $1$ yodda` },
            { type: 'write', text: r`$3 + 2 + 1 = 6$`, color: GREEN },
          ],
        },
        {
          say: r`Ayirish ham ustunda. Ellik ikki ayiruv yigirma yetti. Ikkidan yetti ayirilmaydi — qo'shni o'nliklardan bitta o'nlik olamiz, beshning tepasiga nuqta qo'yamiz. O'n ikki ayiruv yetti — besh. O'nliklarda endi to'rt qoldi: to'rt ayiruv ikki — ikki. Yigirma besh.`,
          board: [
            { type: 'write', text: 'Ustun qilib ayirish', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{r} \dot{5}2 \\ -\;27 \\ \hline 25 \end{array}`,
            },
            { type: 'write', text: r`$12 - 7 = 5$, $\quad 4 - 2 = 2$`, color: GREEN },
          ],
        },
        {
          say: r`Og'zaki ham hisoblash mumkin: avval o'nliklarni, keyin birliklarni qo'shamiz. O'ttiz sakkizga yigirmani qo'shsak — ellik sakkiz, yana besh — oltmish uch. Ayirishda ham shunday: ellik ikkidan yigirmani ayirsak — o'ttiz ikki, yana yettini — yigirma besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Og'zaki usul", color: BLUE },
            { type: 'write', text: r`$38 + 25 = 38 + 20 + 5 = 58 + 5 = 63$` },
            { type: 'write', text: r`$52 - 27 = 52 - 20 - 7 = 32 - 7 = 25$` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Javobni qanday tekshiramiz? Ayirishni qo'shish bilan tekshirish mumkin. Ellik ikki ayiruv yigirma yetti — yigirma besh chiqdi. Qaysi yozuv buni tekshiradi?`,
          board: [{ type: 'write', text: r`$52 - 27 = 25$ — qanday tekshiramiz?`, color: RED }],
          check: {
            question: r`$52 - 27 = 25$ ni qaysi amal tekshiradi?`,
            choices: [r`$25 + 27 = 52$`, r`$25 - 27$`, r`$52 + 27 = 79$`, r`$25 + 52 = 77$`],
            answerIndex: 0,
            explanation: r`Ayirmaga ($25$) ayriluvchini ($27$) qo'shsak, kamayuvchi ($52$) chiqishi kerak: $25 + 27 = 52$ ✓. Boshqalari tekshiruv emas: ularda kerakli sonlar qo'shilmagan.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$47 + 36$.
\end{example}
\begin{solution}
$7 + 6 = 13$: $3$ yozamiz, $1$ yodda; $4 + 3 + 1 = 8$. Javob: $83$.
\end{solution}
\begin{example}
$70 - 26$.
\end{example}
\begin{solution}
$0$ dan $6$ ayirilmaydi: $70 = 6$ o'nlik $10$ birlik. $10 - 6 = 4$, $\ 6 - 2 = 4$. Javob: $44$.
\end{solution}
\begin{example}
Maktab bog'iga birinchi kuni $29$ ta, ikkinchi kuni $56$ ta ko'chat ekildi. Jami nechta ko'chat ekildi?
\end{example}
\begin{solution}
$29 + 56$: $\ 9 + 6 = 15$, $\ 2 + 5 + 1 = 8$. Jami $85$ ta ko'chat.
\end{solution}
\begin{example}
Kitob $93$ sahifadan iborat. Akbar $47$ sahifani o'qidi. Necha sahifa qoldi?
\end{example}
\begin{solution}
$93 - 47$: $\ 13 - 7 = 6$, $\ 8 - 4 = 4$. $46$ sahifa qoldi. Tekshiruv: $46 + 47 = 93$.
\end{solution}
\begin{example}
$\square - 28 = 35$. Kvadratchadagi sonni toping.
\end{example}
\begin{solution}
Kamayuvchi $=$ ayirma $+$ ayriluvchi: $35 + 28 = 63$. Tekshiruv: $63 - 28 = 35$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: qirq yetti qo'shuv o'ttiz olti. Birliklar: yetti qo'shuv olti — o'n uch. Uchni yozamiz, bir o'nlik yodda. O'nliklar: to'rt qo'shuv uch qo'shuv bir — sakkiz. Sakson uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $47 + 36$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{r} {\scriptstyle 1}\phantom{7} \\ 47 \\ +\;36 \\ \hline 83 \end{array}`,
            },
          ],
        },
        {
          say: r`Ikkinchisi qiziqroq: yetmish ayiruv yigirma olti. Birliklarda nol turibdi — noldan oltini ayirib bo'lmaydi. Bitta o'nlikni maydalaymiz. Qancha chiqadi?`,
          board: [{ type: 'write', text: r`2) $70 - 26 = \ ?$`, color: BLUE }],
          check: {
            question: r`$70 - 26$ nechaga teng?`,
            choices: ['$44$', '$56$', '$54$', '$96$'],
            answerIndex: 0,
            explanation: r`$70 = 6$ o'nlik $10$ birlik: $10 - 6 = 4$, $\ 6 - 2 = 4$, javob $44$. ($56$ — birliklarda $6 - 0$ teskari ayirilgan; $54$ — maydalangan o'nlik ayirilmagan; $96$ — qo'shib yuborilgan.)`,
          },
        },
        {
          say: r`Uchinchisi — masala. Maktab bog'iga birinchi kuni yigirma to'qqizta, ikkinchi kuni ellik oltita ko'chat ekildi. Jami nechta ko'chat ekildi? «Jami» — qo'shamiz.`,
          board: [
            { type: 'write', text: r`3) $1$-kun: $29$ ta, $2$-kun: $56$ ta ko'chat`, color: BLUE },
            { type: 'write', text: r`Jami: $29 + 56 = \ ?$` },
          ],
          check: {
            question: 'Jami nechta ko‘chat ekildi?',
            choices: ['$85$', '$75$', '$715$', '$27$'],
            answerIndex: 0,
            explanation: r`$9 + 6 = 15$: $5$ yoziladi, $1$ yodda; $2 + 5 + 1 = 8$. Javob $85$. ($75$ — yodda saqlangan o'nlik unutilgan; $715$ — $7$ va $15$ yonma-yon; $27 = 56 - 29$ — bu ayirma.)`,
          },
        },
        {
          say: r`To'rtinchisi. Kitob to'qson uch sahifadan iborat, Akbar qirq yetti sahifasini o'qidi. Necha sahifa qoldi? «Qoldi» — ayiramiz. Uchdan yettini ayirib bo'ladimi?`,
          board: [
            { type: 'write', text: r`4) $93$ sahifa, $47$ tasi o'qildi`, color: BLUE },
            { type: 'write', text: r`Qoldi: $93 - 47 = \ ?$` },
          ],
          check: {
            question: 'Necha sahifa qoldi?',
            choices: ['$46$', '$54$', '$56$', '$140$'],
            answerIndex: 0,
            explanation: r`$93 = 8$ o'nlik $13$ birlik: $13 - 7 = 6$, $\ 8 - 4 = 4$, javob $46$. Tekshiruv: $46 + 47 = 93$. ($54$ — birliklarda $7 - 3$ teskari ayirilgan; $56$ — o'nlik kamaytirilmagan; $140$ — qo'shilgan.)`,
          },
        },
        {
          say: r`Va eng qiyini. Kvadratchada son yashiringan: undan yigirma sakkizni ayirsak, o'ttiz besh qoladi. Qaysi son? O'ylang: agar sondan yigirma sakkiz olib tashlangan bo'lsa, uni qaytarib qo'ysak-chi?`,
          board: [
            { type: 'write', text: r`5) $\square - 28 = 35$`, color: BLUE },
            { type: 'write', text: r`Kamayuvchi $=$ ayirma $+$ ayriluvchi`, color: GREEN },
          ],
          check: {
            question: r`$\square - 28 = 35$. Kvadratchada qaysi son?`,
            choices: ['$63$', '$7$', '$53$', '$62$'],
            answerIndex: 0,
            explanation: r`$35 + 28 = 63$ ($5 + 8 = 13$, $3 + 2 + 1 = 6$). Tekshiruv: $63 - 28 = 35$. ($7 = 35 - 28$ — ayirilgan; $53$ — yodda saqlangan o'nlik unutilgan; $62 - 28 = 34$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Yodda saqlangan o'nlikni unutish: «$38 + 25 = 53$» — \emph{noto'g'ri}. $8 + 5 = 13$ dagi o'nlikni o'nliklarga qo'shish kerak: $63$.
\end{remark}
\begin{remark}[2-xato]
Birliklarda kichikdan kattani emas, kattadan kichikni ayirib qo'yish: «$52 - 27 = 35$» ($7 - 2 = 5$ deb) — \emph{noto'g'ri}. Ayirish tartibini almashtirib bo'lmaydi: $1$ o'nlikni maydalaymiz, $12 - 7 = 5$, $\ 4 - 2 = 2$, javob $25$.
\end{remark}
\begin{remark}[3-xato]
Xonalarni surib yozish: $45 + 3$ da $3$ ni o'nliklar ostiga yozib, «$75$» chiqarish — \emph{noto'g'ri}. $3$ — birlik, u $5$ ning ostiga yoziladi: $45 + 3 = 48$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolarni ko'raylik. Birinchisi: o'ttiz sakkiz qo'shuv yigirma beshda yodda saqlangan o'nlikni unutish — ellik uch chiqadi. Ikkinchisi: ellik ikki ayiruv yigirma yettida birliklarda «yettidan ikkini» ayirib qo'yish — o'ttiz besh chiqadi. Ammo ayirishda o'rinni almashtirib bo'lmaydi: ikkitadan yettitani olishimiz kerak edi, buning uchun o'nlikni maydalaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$38 + 25 = 53$ ✗ (o'nlik unutildi)`, color: RED },
            { type: 'write', text: r`To'g'ri: $63$`, color: GREEN },
            { type: 'write', text: r`$52 - 27 = 35$ ✗ ($7 - 2$ deb ayirilgan)`, color: RED },
            { type: 'write', text: r`To'g'ri: $12 - 7 = 5$, $\ 4 - 2 = 2$ → $25$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — xonalarni surib yozish. Qirq besh qo'shuv uchda uchni o'nliklar ostiga yozib qo'ysak, yetmish besh chiqadi. Lekin uch — bu uchta birlik, u beshning ostida turishi kerak. Qirq besh qo'shuv uch — qirq sakkiz. Ustun yozganda birliklar doim o'ng chetda tekis turadi.`,
          board: [
            {
              type: 'formula',
              latex: r`\begin{array}{l} 45 \\ +\,3 \\ \hline 75 \end{array} \ \text{xato} \qquad \begin{array}{r} 45 \\ +\;3 \\ \hline 48 \end{array} \ \checkmark`,
            },
            { type: 'write', text: 'Birliklar ostiga birliklar!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Siz hakam bo'ling: qaysi biri to'g'ri hisoblangan? Har birini o'zingiz tekshiring.`,
          board: [{ type: 'write', text: 'Qaysi biri to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi hisob to‘g‘ri?',
            choices: [r`$64 + 18 = 72$`, r`$64 - 18 = 46$`, r`$64 - 18 = 54$`, r`$64 + 8 = 144$`],
            answerIndex: 1,
            explanation: r`$64 - 18$: $\ 14 - 8 = 6$, $\ 5 - 1 = 4$ — $46$ ✓ (tekshiruv: $46 + 18 = 64$). $64 + 18 = 82$ (o'nlik unutilgan); $54$ — $8 - 4$ teskari ayirilgan; $64 + 8 = 72$, $144$ emas ($8$ o'nliklar ostiga surilgan).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Xonama-xona ishlaymiz: birliklar bilan birliklar, o'nliklar bilan o'nliklar; birliklardan boshlaymiz.
\item Qo'shishda birliklar $10$ dan oshsa: $10$ birlik $\to 1$ o'nlik (yodda saqlaymiz).
\item Ayirishda birliklar yetmasa: $1$ o'nlik $\to 10$ birlik (maydalaymiz).
\item Tekshiruv: $25 + 27 = 52$.
\end{itemize}
\textbf{Keyingi mavzular:} $1000$ gacha sonlarni yozma qo'shish va ayirish — xuddi shu qoida yuzliklarda ham ishlaydi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ikki xonali sonlarni xonama-xona qo'shamiz va ayiramiz, birliklardan boshlaymiz. Qo'shishda birliklar o'ndan oshsa, o'nta birlik bitta o'nlikka aylanadi. Ayirishda birliklar yetmasa, bitta o'nlikni o'nta birlikka maydalaymiz. Va doim tekshiramiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$38 + 25 = 63$: $\ 10$ birlik → $1$ o'nlik` },
            { type: 'write', text: r`$52 - 27 = 25$: $\ 1$ o'nlik → $10$ birlik` },
            { type: 'write', text: r`Tekshiruv: $25 + 27 = 52$`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keyingi yili ming gacha sonlarni ham xuddi shunday qo'shasiz — u yerda yuzliklar paydo bo'ladi, lekin qoida o'sha-o'sha. Bugun siz katta ish qildingiz, barakalla!`,
          board: [{ type: 'write', text: 'Keyingi: 1000 gacha yozma hisoblash', color: GRAY }],
        },
      ],
    },
  ],
};
