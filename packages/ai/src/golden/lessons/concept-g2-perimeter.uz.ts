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
/** A rectangle w × h (in cm, 1 cm = s grid units) centred at the origin, with its side lengths written around it. */
const box = (w: number, h: number, unit: string, s = 1.4): A[] => {
  const x = (w * s) / 2;
  const y = (h * s) / 2;
  return [
    rect(-x, -y, x, y),
    { type: 'point', at: [-0.6, -y - 1.6], label: `${w} ${unit}` },
    { type: 'point', at: [-0.6, y + 0.2], label: `${w} ${unit}` },
    { type: 'point', at: [-x - 2.2, -0.4], label: `${h} ${unit}` },
    { type: 'point', at: [x + 0.3, -0.4], label: `${h} ${unit}` },
  ];
};

/** 2-sinf. Tushuncha darsi: perimetr — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s3',
  conceptId: 'g2-perimeter',
  locale: 'uz',
  grade: 2,
  plan: {
    title: 'Perimetr',
    objectives: [
      "Perimetr — shakl barcha tomonlari uzunliklarining yig'indisi ekanini tushuntira oladi",
      "Uchburchak, to'g'ri to'rtburchak va kvadratning perimetrini topa oladi",
      "To'g'ri to'rtburchak perimetrini (a + b) · 2, kvadratnikini a · 4 qilib hisoblay oladi",
      'Tomonlar har xil birlikda berilsa, avval bir xil birlikka keltiradi',
      "Perimetr bo'yicha noma'lum tomonni topa oladi",
    ],
    prerequisites: [
      "Kesma uzunligini o'lchash: sm, dm, m",
      '1 dm = 10 sm',
      '2 ga va 4 ga ko‘paytirish',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: siniq chiziq uzunligi',
        goal: "Bir nechta kesma uzunliklarini qo'shishni yangilash",
        keyPoints: [
          "Siniq chiziq uzunligi — bo'g'inlar uzunliklarining yig'indisi",
          '2 + 3 + 4 = 9 sm',
        ],
        exampleIdeas: ['5 sm, 1 sm, 3 sm'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Bog'ga to'siq",
        goal: "Shakl atrofining uzunligini bilish nega kerakligini ko'rsatish",
        keyPoints: ["Bog' 6 m va 4 m: qancha to'r kerak?", 'Rasm ramkasi uchun lenta'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Chumoli shakl chetidan aylanadi',
        goal: "Aylanib chiqilgan yo'l — tomonlar yig'indisi; teng tomonlar juft bo'lib keladi",
        keyPoints: ['5 + 3 + 5 + 3 = 16', '(5 + 3) · 2 = 16', '4 + 4 + 4 + 4 = 4 · 4'],
        exampleIdeas: ['Uchburchak: 3, 4, 5 sm'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif va formulalar",
        goal: "Perimetr ta'rifi; to'g'ri to'rtburchak va kvadrat uchun qisqa formulalar va ularning sababi",
        keyPoints: [
          "P — barcha tomonlar yig'indisi",
          "To'g'ri to'rtburchak: P = (a + b) · 2 — qarama-qarshi tomonlar teng",
          'Kvadrat: P = a · 4',
          'Hamma tomonlar bir xil birlikda',
        ],
        exampleIdeas: ['7 sm va 2 sm → 18 sm'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Katakli shakl va teskari masala',
        goal: "Katakli qog'ozda perimetrni topish va perimetrdan tomonni topish",
        keyPoints: [
          'Kataklarni emas, tomonlarni sanaymiz',
          'Kvadrat: 20 : 4 = 5',
          "To'g'ri to'rtburchak: (16 − 5 − 5) : 2 = 3",
        ],
        exampleIdeas: ['Kvadrat perimetri 12 sm → tomoni 3 sm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Bog' → ramka → har xil birliklar → ikki shaklni solishtirish → noma'lum tomon",
        keyPoints: [
          '6 m va 4 m',
          'Kvadrat 8 sm',
          '1 dm va 4 sm',
          'Kvadrat 5 sm va 6 × 4 sm',
          'P = 18 sm, a = 6 sm',
        ],
        exampleIdeas: ['20 m', '32 sm', '28 sm', 'teng', '3 sm'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ikki tomonni qo'shib to'xtash, ko'paytirib qo'yish, birliklarni aralashtirish",
        keyPoints: ['5 + 3 = 8 ✗', '5 · 3 = 15 ✗', '1 dm va 4 sm: (1 + 4) · 2 ✗'],
        exampleIdeas: ['9 sm va 1 sm'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: ["P — tomonlar yig'indisi", '(a + b) · 2 va a · 4', 'Bir xil birlik'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Siniq chiziqning uzunligi} — uning barcha bo'g'inlari uzunliklarining yig'indisi. Masalan, bo'g'inlari $2$ sm, $3$ sm va $4$ sm bo'lsa, uzunligi $2 + 3 + 4 = 9$ sm.`,
      steps: [
        {
          say: r`Salom, do'stim! Doskada siniq chiziq — xuddi tog' yo'liga o'xshaydi. U uchta bo'g'indan iborat. Chizg'ich bilan o'lchadik: birinchi bo'g'in ikki santimetr, ikkinchisi uch santimetr, uchinchisi to'rt santimetr.`,
          board: [
            { type: 'write', text: 'Siniq chiziq', color: BLUE },
            { type: 'line', from: [-7, -4], to: [-7, -1] },
            { type: 'line', from: [-7, -1], to: [-2.5, -1] },
            { type: 'line', from: [-2.5, -1], to: [-2.5, 5] },
            { type: 'point', at: [-8.3, -3.2], label: '2 sm' },
            { type: 'point', at: [-5.5, -2.8], label: '3 sm' },
            { type: 'point', at: [-2.2, 1.5], label: '4 sm' },
          ],
        },
        {
          say: r`Chumoli shu yo'ldan yursa, qancha yo'l bosadi? Hamma bo'g'inlarni qo'shamiz: ikki qo'shuv uch qo'shuv to'rt — to'qqiz santimetr. Siniq chiziqning uzunligi — bo'g'inlar uzunliklarining yig'indisi.`,
          board: [
            { type: 'write', text: r`$2 + 3 + 4 = 9$ sm`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: "Uzunlik = bo'g'inlar yig'indisi" },
          ],
        },
        {
          say: r`Qani, siz hisoblang. Siniq chiziqning bo'g'inlari besh santimetr, bir santimetr va uch santimetr. Uning uzunligi qancha?`,
          board: [{ type: 'write', text: r`Bo'g'inlar: $5$ sm, $1$ sm, $3$ sm`, color: RED }],
          check: {
            question: 'Siniq chiziqning uzunligi qancha?',
            choices: ['$9$ sm', '$8$ sm', '$15$ sm', '$513$ sm'],
            answerIndex: 0,
            explanation: r`$5 + 1 + 3 = 9$ sm. ($8 = 5 + 3$ — bitta bo'g'in tushib qolgan; $15 = 5 \cdot 3$ — ko'paytirilgan; $513$ — raqamlar yonma-yon yozilgan.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bobomning bog'i to'g'ri to'rtburchak shaklida: uzunligi $6$ m, eni $4$ m. Bog' atrofini to'r bilan o'rab chiqish kerak. Necha metr to'r kerak?
\end{example}
Buning uchun bog'ning \emph{atrofi} qancha ekanini — perimetrini bilish kerak.`,
      steps: [
        {
          say: r`Bobomning bog'i bor. U to'g'ri to'rtburchak shaklida: uzunligi olti metr, eni to'rt metr. Bog'ga tovuqlar kirib, ko'chatlarni cho'qib qo'yyapti! Bobom bog' atrofini to'r bilan o'ramoqchi. Do'konga borib nechta metr to'r so'rash kerak?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Bog': $6$ m va $4$ m", color: BLUE },
            ...box(6, 4, 'm', 1.4),
            ...range(0, 3).map((i): A => ({ type: 'circle', center: [-2.5 + 2.5 * i, 0], r: 0.8 })),
          ],
        },
        {
          say: r`To'r bog'ning ichiga emas, chetiga — atrofiga tortiladi. Demak, bog'ning atrofi qancha uzun ekanini bilishimiz kerak. Shakl atrofining uzunligi — perimetr deyiladi. Bugun uni topishni o'rganamiz. Rasm ramkasi uchun lenta, xona atrofiga gul chizig'i — hammasi shu savol.`,
          board: [
            { type: 'write', text: 'Atrofi qancha? — perimetr', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Chumoli to'g'ri to'rtburchakning bir uchidan chiqib, chetidan yurib, yana o'sha uchiga qaytdi. Tomonlar: $5$ sm, $3$ sm, $5$ sm, $3$ sm. Chumoli yo'li:
\[ 5 + 3 + 5 + 3 = 16 \text{ sm}. \]
Qarama-qarshi tomonlar teng, shuning uchun $5 + 3$ ikki marta takrorlanadi: $(5 + 3) \cdot 2 = 8 \cdot 2 = 16$. Kvadratda to'rt tomon teng: $4 + 4 + 4 + 4 = 4 \cdot 4 = 16$.`,
      steps: [
        {
          say: r`Keling, chumolini kuzatamiz. U to'g'ri to'rtburchakning pastki chap burchagidan chiqdi. Pastki tomon bo'ylab besh santimetr, o'ng tomon bo'ylab uch, tepadagi tomon bo'ylab yana besh, chap tomon bo'ylab yana uch — va joyiga qaytdi. Besh, uch, besh, uch — jami o'n olti santimetr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5 + 3 + 5 + 3 = 16$ sm`, color: GREEN },
            ...box(5, 3, 'sm', 1.4),
            { type: 'point', at: [-3.5, -2.1], label: 'start' },
          ],
        },
        {
          say: r`Bir narsani payqadingizmi? To'g'ri to'rtburchakda qarama-qarshi tomonlar teng: besh va besh, uch va uch. Demak, besh qo'shuv uchni ikki marta olamiz: sakkiz karra ikki — o'n olti. Kvadratda esa to'rttala tomon teng: to'rt santimetrli kvadratda to'rt karra to'rt — o'n olti.`,
          board: [
            { type: 'write', text: r`$(5 + 3) \cdot 2 = 8 \cdot 2 = 16$`, color: BLUE },
            { type: 'write', text: r`Kvadrat: $4 + 4 + 4 + 4 = 4 \cdot 4 = 16$`, color: BLUE },
            ...box(4, 4, 'sm', 1.4),
          ],
        },
        {
          say: r`Endi uchburchakni aylanib chiqamiz. Uning tomonlari uch, to'rt va besh santimetr. Chumoli qancha yo'l bosadi?`,
          board: [
            { type: 'write', text: r`Uchburchak: $3$, $4$, $5$ sm`, color: RED },
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [-3, 5],
              ],
            },
            { type: 'point', at: [-0.6, -4.6], label: '3 sm' },
            { type: 'point', at: [-5.2, 0.4], label: '4 sm' },
            { type: 'point', at: [0.4, 1.2], label: '5 sm' },
          ],
          check: {
            question: 'Uchburchak tomonlari $3$, $4$, $5$ sm. Chumoli necha santimetr yuradi?',
            choices: ['$12$ sm', '$7$ sm', '$60$ sm', '$9$ sm'],
            answerIndex: 0,
            explanation: r`Hamma tomonlarni qo'shamiz: $3 + 4 + 5 = 12$ sm. ($7 = 3 + 4$ va $9 = 4 + 5$ — bitta tomon tushib qolgan; $60 = 3 \cdot 4 \cdot 5$ — ko'paytirilgan.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Ko'pburchakning \textbf{perimetri} — uning barcha tomonlari uzunliklarining yig'indisi. Perimetr $P$ harfi bilan belgilanadi.
\end{definition}
\begin{rule}
\begin{itemize}
\item To'g'ri to'rtburchak (tomonlari $a$ va $b$): $\ P = (a + b) \cdot 2$.
\item Kvadrat (tomoni $a$): $\ P = a \cdot 4$.
\end{itemize}
\end{rule}
\textbf{Nega?} To'g'ri to'rtburchakning qarama-qarshi tomonlari teng, shuning uchun $a + b + a + b = (a + b) \cdot 2$. Kvadratda to'rtala tomon teng: $a + a + a + a = a \cdot 4$.

\textbf{Muhim:} hamma tomonlar bir xil birlikda bo'lishi kerak (hammasi sm yoki hammasi m). Perimetr ham shu birlikda chiqadi.`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Shaklning perimetri — uning hamma tomonlari uzunliklarining yig'indisi. Uni katta P harfi bilan belgilaymiz. Siniq chiziqdan farqi: perimetrda yo'l yopiq — boshlagan joyimizga qaytib kelamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Perimetr — hamma tomonlar yig'indisi", color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: r`Belgisi: $P$` },
          ],
        },
        {
          say: r`To'g'ri to'rtburchak uchun qisqa formula bor. Uzunligini a, enini b deymiz. Qarama-qarshi tomonlar teng, shuning uchun a qo'shuv b ikki marta takrorlanadi: P teng a qo'shuv b, qavs, karra ikki. Avval qavs ichidagini hisoblaymiz!`,
          board: [
            { type: 'formula', latex: r`P = (a + b) \cdot 2` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Chunki $a + b + a + b$` },
            rect(-3.5, -2, 3.5, 2),
            { type: 'point', at: [-0.4, -3.6], label: 'a' },
            { type: 'point', at: [-0.4, 2.2], label: 'a' },
            { type: 'point', at: [-4.6, -0.4], label: 'b' },
            { type: 'point', at: [3.8, -0.4], label: 'b' },
          ],
        },
        {
          say: r`Kvadratda esa to'rtala tomon teng. Tomoni a bo'lsa, P teng a karra to'rt. Yana bir muhim qoida: barcha tomonlar bir xil birlikda bo'lishi kerak — hammasi santimetrda yoki hammasi metrda. Javob ham shu birlikda yoziladi.`,
          board: [
            { type: 'formula', latex: r`P = a \cdot 4` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Hamma tomonlar — bir xil birlikda!', color: GREEN },
            rect(-2.5, -2.5, 2.5, 2.5),
            { type: 'point', at: [-0.4, -4.1], label: 'a' },
            { type: 'point', at: [-3.6, -0.4], label: 'a' },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. To'g'ri to'rtburchakning uzunligi yetti santimetr, eni ikki santimetr. Perimetri qancha? Formulaga qo'ying: avval qavs ichida qo'shamiz.`,
          board: [{ type: 'write', text: r`$a = 7$ sm, $\ b = 2$ sm, $\ P = \ ?$`, color: RED }],
          check: {
            question: 'To‘g‘ri to‘rtburchak $7$ sm va $2$ sm. Perimetri:',
            choices: ['$18$ sm', '$9$ sm', '$14$ sm', '$11$ sm'],
            answerIndex: 0,
            explanation: r`$P = (7 + 2) \cdot 2 = 9 \cdot 2 = 18$ sm. ($9$ — faqat ikki tomon; $14 = 7 \cdot 2$ — ko'paytirilgan; $11 = 7 + 2 + 2$ — bitta tomon unutilgan.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Katakli qog'ozda} perimetrni topish uchun shakl chetidagi katak tomonlarini sanaymiz (ichidagi kataklarni emas!). Rasmdagi shakl tomonlari: $4, 2, 2, 1, 2, 3$ katak, $\ P = 14$.

\textbf{Teskari masala.} Perimetr ma'lum bo'lsa, tomonni topish mumkin:
\begin{itemize}
\item kvadrat, $P = 20$ sm: $\ a = 20 : 4 = 5$ sm;
\item to'g'ri to'rtburchak, $P = 16$ sm, $a = 5$ sm: ikki uzun tomon $5 + 5 = 10$, ikki qisqa tomon $16 - 10 = 6$, bittasi $6 : 2 = 3$ sm.
\end{itemize}`,
      steps: [
        {
          say: r`Katakli daftarda chizilgan shaklning perimetrini qanday topamiz? Kataklarning tomoni bir santimetr bo'lsin. Shakl chetini aylanib, tomonlarni sanaymiz: pastda to'rt, o'ngda ikki, keyin chapga ikki, yuqoriga bir, yana chapga ikki, pastga uch. Jami o'n to'rt santimetr. Diqqat: ichidagi kataklarni emas, chetini sanaymiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4 + 2 + 2 + 1 + 2 + 3 = 14$ sm`, color: GREEN },
            { type: 'write', text: 'Chetini sanaymiz, ichini emas!', color: RED },
            {
              type: 'polygon',
              points: [
                [-3, -2.25],
                [3, -2.25],
                [3, 0.75],
                [0, 0.75],
                [0, 2.25],
                [-3, 2.25],
              ],
            },
            ...[-1.5, 0, 1.5].map(
              (x): A => ({
                type: 'line',
                from: [x, -2.25],
                to: [x, x < 0 ? 2.25 : 0.75],
                color: GRAY,
              }),
            ),
            { type: 'line', from: [-3, -0.75], to: [3, -0.75], color: GRAY },
            { type: 'line', from: [-3, 0.75], to: [0, 0.75], color: GRAY },
            { type: 'point', at: [-0.4, -3.8], label: '4' },
            { type: 'point', at: [3.3, -1.2], label: '2' },
            { type: 'point', at: [1.2, 0.95], label: '2' },
            { type: 'point', at: [0.3, 1.1], label: '1' },
            { type: 'point', at: [-1.8, 2.45], label: '2' },
            { type: 'point', at: [-4, -0.4], label: '3' },
          ],
        },
        {
          say: r`Endi teskari masala. Kvadratning perimetri yigirma santimetr. Tomoni qancha? To'rtta teng tomon yigirmani tashkil qiladi: yigirma bo'lingan to'rt — besh. To'g'ri to'rtburchakda: perimetri o'n olti, uzunligi besh. Ikki uzun tomon — o'n. Qolgan olti — ikkita qisqa tomon, bittasi — uch santimetr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Kvadrat: $P = 20$ → $a = 20 : 4 = 5$ sm`, color: BLUE },
            { type: 'write', text: r`To'g'ri to'rtburchak: $P = 16$, $\ a = 5$` },
            { type: 'write', text: r`$16 - 5 - 5 = 6$, $\quad 6 : 2 = 3$ sm`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Siz topa olasizmi? Kvadratning perimetri o'n ikki santimetr. Uning bitta tomoni necha santimetr?`,
          board: [{ type: 'write', text: r`Kvadrat: $P = 12$ sm, $\ a = \ ?$`, color: RED }],
          check: {
            question: 'Kvadrat perimetri $12$ sm. Tomoni:',
            choices: ['$3$ sm', '$4$ sm', '$6$ sm', '$48$ sm'],
            answerIndex: 0,
            explanation: r`Kvadratning $4$ ta teng tomoni bor: $12 : 4 = 3$ sm. Tekshiruv: $3 \cdot 4 = 12$. ($6 = 12 : 2$ — tomonlar ikkita deb olingan; $48 = 12 \cdot 4$; $4$ sm bo'lsa, $P = 16$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Bobomning bog'i: $6$ m va $4$ m. Necha metr to'r kerak?
\end{example}
\begin{solution}
$P = (6 + 4) \cdot 2 = 20$ m.
\end{solution}
\begin{example}
Kvadrat shaklidagi rasmning tomoni $8$ sm. Atrofiga yopishtirish uchun necha santimetr lenta kerak?
\end{example}
\begin{solution}
$P = 8 \cdot 4 = 32$ sm.
\end{solution}
\begin{example}
To'g'ri to'rtburchakning uzunligi $1$ dm, eni $4$ sm. Perimetrini toping.
\end{example}
\begin{solution}
$1$ dm $= 10$ sm. $\ P = (10 + 4) \cdot 2 = 28$ sm.
\end{solution}
\begin{example}
Kvadratning tomoni $5$ sm. To'g'ri to'rtburchakning tomonlari $6$ sm va $4$ sm. Qaysi shaklning perimetri katta?
\end{example}
\begin{solution}
Kvadrat: $5 \cdot 4 = 20$ sm. To'g'ri to'rtburchak: $(6 + 4) \cdot 2 = 20$ sm. Perimetrlar teng.
\end{solution}
\begin{example}
To'g'ri to'rtburchakning perimetri $18$ sm, uzunligi $6$ sm. Enini toping.
\end{example}
\begin{solution}
$18 - 6 - 6 = 6$ sm — ikkita en; bitta en $6 : 2 = 3$ sm. Tekshiruv: $(6 + 3) \cdot 2 = 18$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi — bobomning bog'i. Uzunligi olti metr, eni to'rt metr. Olti qo'shuv to'rt — o'n, karra ikki — yigirma. Bobom do'kondan yigirma metr to'r so'rashi kerak. Muammo hal bo'ldi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $P = (6 + 4) \cdot 2 = 10 \cdot 2 = 20$ m`, color: GREEN },
            ...box(6, 4, 'm', 1.4),
          ],
        },
        {
          say: r`Ikkinchisi: kvadrat shaklidagi rasmning tomoni sakkiz santimetr. Uning atrofiga lenta yopishtiramiz. Necha santimetr lenta kerak?`,
          board: [{ type: 'write', text: r`2) Kvadrat, $a = 8$ sm, lenta $= \ ?$`, color: BLUE }],
          check: {
            question: 'Necha santimetr lenta kerak?',
            choices: ['$32$ sm', '$16$ sm', '$64$ sm', '$12$ sm'],
            answerIndex: 0,
            explanation: r`$P = 8 \cdot 4 = 32$ sm. ($16 = 8 \cdot 2$ — faqat ikki tomon; $64 = 8 \cdot 8$ — bu boshqa narsa, perimetr emas; $12 = 8 + 4$.)`,
          },
        },
        {
          say: r`Uchinchisi — ehtiyot bo'ling! To'g'ri to'rtburchakning uzunligi bir detsimetr, eni to'rt santimetr. Birliklar har xil. Avval bir detsimetrni santimetrga aylantiring.`,
          board: [{ type: 'write', text: r`3) $a = 1$ dm, $\ b = 4$ sm`, color: BLUE }],
          check: {
            question: 'Perimetr qancha?',
            choices: ['$28$ sm', '$10$ sm', '$14$ sm', '$40$ sm'],
            answerIndex: 0,
            explanation: r`$1$ dm $= 10$ sm: $\ P = (10 + 4) \cdot 2 = 28$ sm. ($10 = (1 + 4) \cdot 2$ — birliklar aralashtirilgan; $14 = 10 + 4$ — ikkiga ko'paytirilmagan; $40 = 10 \cdot 4$.)`,
          },
        },
        {
          say: r`To'rtinchisi — bahs. Malika tomoni besh santimetrli kvadrat chizdi, Sardor esa olti va to'rt santimetrli to'g'ri to'rtburchak chizdi. Ikkalasi «meniki atrofi uzunroq!» deyapti. Kim haq? Ikkala perimetrni hisoblang.`,
          board: [
            {
              type: 'write',
              text: r`4) Kvadrat $5$ sm va to'g'ri to'rtburchak $6 \times 4$ sm`,
              color: BLUE,
            },
            rect(-7.5, -2.5, -2.5, 2.5),
            rect(0, -2, 6, 2),
            { type: 'point', at: [-5.4, -4.1], label: '5' },
            { type: 'point', at: [2.6, -3.6], label: '6' },
            { type: 'point', at: [6.3, -0.4], label: '4' },
          ],
          check: {
            question: 'Qaysi shaklning perimetri katta?',
            choices: [
              'Kvadratniki',
              'To‘g‘ri to‘rtburchakniki',
              'Perimetrlar teng',
              'Solishtirib bo‘lmaydi',
            ],
            answerIndex: 2,
            explanation: r`Kvadrat: $5 \cdot 4 = 20$ sm; to'g'ri to'rtburchak: $(6 + 4) \cdot 2 = 20$ sm. Shakllar har xil, perimetrlar esa teng — ikkalasi ham haq emas.`,
          },
        },
        {
          say: r`Va eng qiyini. To'g'ri to'rtburchakning perimetri o'n sakkiz santimetr, uzunligi olti santimetr. Eni qancha? Teskari masalani eslang: avval ikkita uzun tomonni olib tashlang.`,
          board: [
            { type: 'write', text: r`5) $P = 18$ sm, $\ a = 6$ sm, $\ b = \ ?$`, color: BLUE },
            { type: 'write', text: r`$18 - 6 - 6 = \ ?$` },
          ],
          check: {
            question: 'To‘g‘ri to‘rtburchakning eni:',
            choices: ['$3$ sm', '$12$ sm', '$6$ sm', '$9$ sm'],
            answerIndex: 0,
            explanation: r`$18 - 6 - 6 = 6$ sm — bu ikkita en, bittasi $6 : 2 = 3$ sm. Tekshiruv: $(6 + 3) \cdot 2 = 18$ ✓. ($12 = 18 - 6$; $6$ — ikkiga bo'linmagan; $9 = 18 : 2$ — bu $a + b$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Faqat ikki tomonni qo'shish: $5$ sm va $3$ sm li to'g'ri to'rtburchak uchun «$P = 5 + 3 = 8$» — \emph{noto'g'ri}. Tomonlar to'rtta: $P = 16$ sm.
\end{remark}
\begin{remark}[2-xato]
Tomonlarni ko'paytirish: «$P = 5 \cdot 3 = 15$» — \emph{noto'g'ri}. Perimetr — yig'indi, atrofning uzunligi.
\end{remark}
\begin{remark}[3-xato]
Birliklarni aralashtirish: $1$ dm va $4$ sm uchun «$(1 + 4) \cdot 2 = 10$» — \emph{noto'g'ri}. Avval $1$ dm $= 10$ sm: $P = 28$ sm.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — faqat ikkita tomonni qo'shib to'xtash. Besh va uch santimetrli to'g'ri to'rtburchakda «sakkiz» deyish xato: chumoli yo'lning yarmini yurdi xolos! Ikkinchisi — tomonlarni ko'paytirib qo'yish: besh karra uch — o'n besh. Perimetr — bu yig'indi, atrofdagi yo'l!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$P = 5 + 3 = 8$ ✗ (yarmi xolos)`, color: RED },
            { type: 'write', text: r`$P = 5 \cdot 3 = 15$ ✗`, color: RED },
            { type: 'write', text: r`To'g'ri: $(5 + 3) \cdot 2 = 16$ sm`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — birliklarni aralashtirish. Bir detsimetr va to'rt santimetrni «bir qo'shuv to'rt» deb qo'shish mumkin emas: bir detsimetr — o'n santimetr! Avval hammasini bir xil birlikka keltiramiz, keyin qo'shamiz.`,
          board: [
            { type: 'write', text: r`$(1 + 4) \cdot 2 = 10$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$1$ dm $= 10$ sm: $\ (10 + 4) \cdot 2 = 28$ sm ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'g'ri to'rtburchakning tomonlari to'qqiz santimetr va bir santimetr. To'rtta bola perimetrni har xil hisobladi. Qaysi hisob to'g'ri?`,
          board: [{ type: 'write', text: r`$9$ sm va $1$ sm — qaysi hisob to'g'ri?`, color: RED }],
          check: {
            question: 'Qaysi hisob to‘g‘ri?',
            choices: [
              r`$9 + 1 = 10$ sm`,
              r`$9 \cdot 1 = 9$ sm`,
              r`$(9 + 1) \cdot 2 = 20$ sm`,
              r`$9 + 1 + 1 = 11$ sm`,
            ],
            answerIndex: 2,
            explanation: r`To'rtta tomon: $9 + 1 + 9 + 1 = (9 + 1) \cdot 2 = 20$ sm ✓. Birinchisida ikki tomon, ikkinchisida ko'paytma, to'rtinchisida uchta tomon olingan.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Perimetr — shaklning barcha tomonlari uzunliklarining yig'indisi.
\item To'g'ri to'rtburchak: $P = (a + b) \cdot 2$; kvadrat: $P = a \cdot 4$.
\item Avval hamma tomonlarni bir xil birlikka keltiramiz.
\item Perimetrdan tomonni topish mumkin: kvadratda $a = P : 4$.
\end{itemize}
\textbf{Keyingi mavzu:} to'g'ri to'rtburchakning \emph{yuzi} — shakl ichini qancha joy egallashi. Perimetr bilan adashtirmang!`,
      steps: [
        {
          say: r`Xulosa qilamiz. Perimetr — shaklning hamma tomonlari uzunliklarining yig'indisi, ya'ni atrofning uzunligi. To'g'ri to'rtburchakda a qo'shuv b, karra ikki. Kvadratda a karra to'rt. Hisoblashdan oldin birliklarni tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: "Perimetr — tomonlar yig'indisi" },
            { type: 'formula', latex: r`P = (a + b) \cdot 2, \qquad P = a \cdot 4` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Bir xil birlik!', color: GREEN },
          ],
        },
        {
          say: r`Uyda biror narsaning — kitob, stol, gilam — tomonlarini o'lchab, perimetrini hisoblab ko'ring. Keyingi yili shakl ichidagi joyni — yuzani o'rganamiz. Bugun juda yaxshi ishladingiz, barakalla!`,
          board: [{ type: 'write', text: 'Keyingi: yuza', color: GRAY }],
        },
      ],
    },
  ],
};
