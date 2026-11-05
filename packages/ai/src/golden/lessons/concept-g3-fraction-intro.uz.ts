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
/** a paper strip from x1 to x2 (bottom at y, height h) cut into n equal parts */
const strip = (y: number, n: number, x1 = -6, x2 = 6, h = 1.2): A[] => [
  rect(x1, y, x2, y + h),
  ...range(1, n).map((k): A => {
    const x = x1 + ((x2 - x1) * k) / n;
    return { type: 'line', from: [x, y], to: [x, y + h] };
  }),
];
/** marks a piece as "taken": a green cross over the cell */
const mark = (x1: number, y1: number, x2: number, y2: number): A[] => [
  { type: 'line', from: [x1 + 0.15, y1 + 0.15], to: [x2 - 0.15, y2 - 0.15], color: GREEN },
  { type: 'line', from: [x1 + 0.15, y2 - 0.15], to: [x2 - 0.15, y1 + 0.15], color: GREEN },
];
/** a chocolate bar rows × cols (cell 1.5), top-left at (x, y); the first `taken` cells (row by row) are marked */
const bar = (rows: number, cols: number, taken: number, x = -3, y = 1.5): A[] => [
  rect(x, y, x + 1.5 * cols, y - 1.5 * rows),
  ...range(1, cols).map(
    (c): A => ({ type: 'line', from: [x + 1.5 * c, y], to: [x + 1.5 * c, y - 1.5 * rows] }),
  ),
  ...range(1, rows).map(
    (k): A => ({ type: 'line', from: [x, y - 1.5 * k], to: [x + 1.5 * cols, y - 1.5 * k] }),
  ),
  ...range(0, taken).flatMap((k) => {
    const cx = x + 1.5 * (k % cols);
    const cy = y - 1.5 * Math.floor(k / cols);
    return mark(cx, cy - 1.5, cx + 1.5, cy);
  }),
];
const ball = (x: number, y: number): A => ({ type: 'circle', center: [x, y], r: 0.35 });

/** 3-sinf. Tushuncha darsi: ulush va kasr tushunchasi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s3',
  conceptId: 'g3-fraction-intro',
  locale: 'uz',
  grade: 3,
  plan: {
    title: 'Ulush va kasr',
    objectives: [
      "Ulush — butunning teng bo'laklaridan biri ekanini tushuntira oladi; teng bo'lmagan bo'laklarni farqlaydi",
      "Yarim, chorak, uchdan bir ulushlarni rasmda ko'rsata va 1/2, 1/4, 1/3 deb yoza oladi",
      '3/4 kabi kasrda surat va maxraj nimani bildirishini ayta oladi',
      'Bir xil butunning ulushlarini taqqoslay oladi: 1/3 > 1/5',
      'Sonning ulushini topa oladi: 12 ning 3/4 qismi 9',
    ],
    prerequisites: ["Teng bo'lish", "Ko'paytirish jadvali", "Qoldiqsiz bo'lish"],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: teng bo'lish va «yarim»",
        goal: "Teng bo'lishni va kundalik «yarim» so'zini yangilash",
        keyPoints: ['12 ta konfet 2 bolaga — 6 tadan', 'Yarim non, yarim soat'],
        exampleIdeas: ['12 : 2 = 6'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Bitta pirog — to'rt kishi",
        goal: "Butunni bo'lganda yangi sonlar kerakligini ko'rsatish",
        keyPoints: ['1 pirog, 4 kishi — har biriga butun pirog tegmaydi'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Qog'ozni buklaymiz",
        goal: "Bo'laklar soni ortgani sari bo'lak kichrayishini va teng bo'laklar shartini kashf qilish",
        keyPoints: [
          '1 → 2 → 4 → 8 bo‘lak',
          "Bo'lak ko'p — bo'lak kichik",
          "Teng bo'lmasa — yarim emas",
        ],
        exampleIdeas: ["Shokolad 6 teng bo'lakka — 1/6"],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif: ulush, surat, maxraj",
        goal: "Ulush va kasrning ta'rifi va yozilishi",
        keyPoints: [
          "Ulush — butunning teng bo'laklaridan biri: 1/4",
          'Maxraj — nechta teng bo‘lakka bo‘lingan',
          'Surat — nechta bo‘lak olingan',
          '4/4 = 1 butun',
        ],
        exampleIdeas: ['Tortning 3/8 qismi'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Sonning ulushini topish va taqqoslash',
        goal: "Maxrajga bo'lib, suratga ko'paytirish; ulushlarni taqqoslash",
        keyPoints: [
          '12 ning 1/4 qismi: 12 : 4 = 3',
          '12 ning 3/4 qismi: 3 · 3 = 9',
          '1/3 > 1/5',
          '2/5 < 4/5',
        ],
        exampleIdeas: ['15 ning 1/3 qismi = 5'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Taqqoslash → sinf → yo'l → bo'lagiga ko'ra butun → tartiblash",
        keyPoints: [
          '1/2 va 1/4 pitsa',
          '24 o‘quvchining 1/6 qismi',
          '20 km ning 3/4 qismi',
          '1/5 qismi 3 sm',
          '1/2, 1/8, 1/4',
        ],
        exampleIdeas: ['1/2', '4', '15 km', '15 sm', '1/8'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Teng bo'lmagan bo'laklar, maxraj katta — kasr katta degan xato, surat/maxrajni almashtirish",
        keyPoints: [
          "Teng bo'lmagan bo'lak — «yarim» ✗",
          '1/8 > 1/4 ✗',
          '3 bo‘lak 8 dan — 8/3 ✗',
          '12 ning 1/4 qismi = 48 ✗',
        ],
        exampleIdeas: ['To‘g‘ri taqqoslash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          "Ulush — teng bo'lak",
          'Maxraj — nechta bo‘lak, surat — nechtasi olingan',
          'Bo‘lamiz, keyin ko‘paytiramiz',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Teng bo'lishni eslaymiz: $12$ ta konfetni $2$ ta bolaga teng bo'lsak, har biriga $12 : 2 = 6$ tadan tegadi. Kundalik hayotda «yarim» so'zini ko'p ishlatamiz: yarim non, yarim soat, yarim stakan suv. Yarim — butunni ikkita \emph{teng} bo'lakka bo'lgandagi bitta bo'lak.`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun sonlar oilasiga yangi a'zolar qo'shiladi — ulushlar. Avval eslaylik: o'n ikkita konfetni ikkita bolaga teng bo'lsak, har biriga nechtadan tegadi? Oltitadan. O'n ikki bo'lingan ikki — olti.`,
          board: [
            { type: 'write', text: r`$12 : 2 = 6$`, color: GREEN },
            rect(-6.5, -2.5, -0.5, 2.5),
            rect(0.5, -2.5, 6.5, 2.5),
            ...range(0, 6).map((k): A => ball(-5.3 + 1.6 * (k % 3), 1.2 - 2.2 * Math.floor(k / 3))),
            ...range(0, 6).map((k): A => ball(1.7 + 1.6 * (k % 3), 1.2 - 2.2 * Math.floor(k / 3))),
          ],
        },
        {
          say: r`«Yarim» so'zini ham bilasiz: yarim non, yarim soat. Onangiz nonni o'rtasidan sindirib, ikkita teng bo'lak qilsa — har biri yarim non. Muhim so'z — teng. Agar bir bo'lak katta, biri kichik bo'lsa, ular yarim emas.`,
          board: [
            { type: 'write', text: "Yarim — 2 ta TENG bo'lakdan biri", color: BLUE },
            { type: 'underline', color: BLUE },
            { type: 'circle', center: [0, 0], r: 3.5 },
            { type: 'line', from: [0, 3.5], to: [0, -3.5], color: RED },
          ],
        },
        {
          say: r`Qani, eslaylik: o'n ikkita konfetni to'rtta bolaga teng bo'lsak, har biriga nechtadan tegadi?`,
          board: [{ type: 'write', text: r`$12 : 4 = \ ?$`, color: RED }],
          check: {
            question: r`$12$ ta konfetni $4$ ta bolaga teng bo'lsak, har biriga nechtadan tegadi?`,
            choices: ['$3$', '$4$', '$8$', '$48$'],
            answerIndex: 0,
            explanation: r`$12 : 4 = 3$, chunki $4 \cdot 3 = 12$. ($4 \cdot 4 = 16$; $8 = 12 - 4$; $48 = 12 \cdot 4$ — ko'paytirilgan.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Buvim bitta pirog pishirdi. Uni $4$ kishi teng bo'lib yemoqchi. Har biriga qancha pirog tegadi?
\end{example}
Har biriga butun pirog tegmaydi — pirog bitta, kishilar to'rtta. Javobni yozish uchun yangi sonlar kerak: \textbf{ulushlar}.`,
      steps: [
        {
          say: r`Buvim bitta katta pirog pishirdi. Dasturxon atrofida to'rt kishi o'tiribdi. Har biriga qancha pirog tegadi? Bitta butun pirog — to'rt kishiga yetmaydi-ku! Bir bo'lingan to'rt — biz bilgan sonlar bilan buni yozib bo'lmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1$ pirog, $4$ kishi`, color: BLUE },
            { type: 'write', text: r`$1 : 4 = \ ?$`, color: RED },
            { type: 'circle', center: [0, 0], r: 3.5 },
          ],
        },
        {
          say: r`Buvim pirogni pichoq bilan to'rtta teng bo'lakka bo'ldi. Har kimga bittadan bo'lak tegdi. Bu bo'lak qanday son bilan yoziladi? Bugun shunday sonlarni — ulushlarni o'rganamiz. Ular pishiriqda ham, vaqtda ham, pulda ham kerak.`,
          board: [
            { type: 'write', text: 'Ulushlar kerak!', color: RED },
            { type: 'underline', color: RED },
            { type: 'circle', center: [0, 0], r: 3.5 },
            { type: 'line', from: [-3.5, 0], to: [3.5, 0] },
            { type: 'line', from: [0, -3.5], to: [0, 3.5] },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Bir xil qog'oz tasmalarini buklaymiz: birinchisini $2$ ta, ikkinchisini $4$ ta, uchinchisini $8$ ta teng bo'lakka. Bitta bo'lak mos ravishda $\frac{1}{2}$ (yarim), $\frac{1}{4}$ (chorak), $\frac{1}{8}$ bo'ladi.

Bo'laklar soni qancha ko'p bo'lsa, bitta bo'lak shuncha kichik: $\frac{1}{2} > \frac{1}{4} > \frac{1}{8}$.

\textbf{Muhim:} bo'laklar teng bo'lishi shart. Tasmani teng bo'lmagan ikki bo'lakka qirqsak, hech biri yarim emas.`,
      steps: [
        {
          say: r`Keling, qog'oz tasmalarini buklaymiz. Birinchisi butun. Ikkinchisini o'rtasidan buklaymiz — ikkita teng bo'lak, har biri yarim. Uchinchisini yana bir marta buklaymiz — to'rtta bo'lak, har biri chorak. To'rtinchisini yana — sakkizta bo'lak. Qarang: bo'laklar ko'paygan sari bitta bo'lak kichrayib boryapti!`,
          board: [
            { type: 'newPage' },
            ...strip(4.5, 1),
            ...strip(2, 2),
            ...strip(-0.5, 4),
            ...strip(-3, 8),
            { type: 'point', at: [-7.8, 5], label: '1' },
            { type: 'point', at: [-7.8, 2.5], label: '1/2' },
            { type: 'point', at: [-7.8, 0], label: '1/4' },
            { type: 'point', at: [-7.8, -2.5], label: '1/8' },
            { type: 'write', text: "Bo'lak ko'p — bo'lak kichik", color: RED },
          ],
        },
        {
          say: r`Endi bu tasmaga qarang: uni ikki bo'lakka qirqishdi, lekin bir bo'lagi katta, biri kichik. Bular yarimlar emas! Ulush deyish uchun bo'laklar albatta teng bo'lishi kerak. Do'stingizga «yarmini beraman» deb kichik bo'lakni bersangiz, u xafa bo'ladi-ku!`,
          board: [
            { type: 'write', text: 'Teng emas — yarim emas!', color: RED },
            ...strip(1, 1),
            { type: 'line', from: [-2, 1], to: [-2, 2.2], color: RED },
            ...strip(-2, 2),
            { type: 'point', at: [6.3, 1.2], label: '✗' },
            { type: 'point', at: [6.3, -1.8], label: '✓' },
          ],
        },
        {
          say: r`Endi siz ayting. Shokolad oltita teng bo'lakka bo'lingan. Bitta bo'lak butun shokoladning qanday ulushi?`,
          board: [
            { type: 'write', text: "Shokolad 6 teng bo'lakka bo'lingan", color: RED },
            ...bar(2, 3, 1),
          ],
          check: {
            question: 'Bitta bo‘lak butun shokoladning qanday ulushi?',
            choices: [r`$\frac{1}{6}$`, '$6$', r`$\frac{1}{5}$`, r`$\frac{5}{6}$`],
            answerIndex: 0,
            explanation: r`Butun $6$ ta teng bo'lakka bo'lingan, bitta bo'lak — $\frac{1}{6}$ (oltidan bir). $6$ — bo'laklar soni; $\frac{1}{5}$ — beshga bo'lganda; $\frac{5}{6}$ — qolgan bo'laklar.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Butunni bir nechta \textbf{teng} bo'laklarga bo'lsak, har bir bo'lak — \textbf{ulush}. Butunni $4$ ta teng bo'lakka bo'lganda bitta bo'lak $\frac{1}{4}$ deb yoziladi va «to'rtdan bir» (chorak) deb o'qiladi.
\end{definition}
\begin{definition}
$\frac{3}{4}$ yozuvi \textbf{kasr} deyiladi. Chiziq ostidagi son — \textbf{maxraj}: butun nechta teng bo'lakka bo'linganini ko'rsatadi. Chiziq ustidagi son — \textbf{surat}: shunday bo'laklardan nechtasi olinganini ko'rsatadi.
\end{definition}
$\frac{1}{2}$ — yarim, $\ \frac{1}{4}$ — chorak. Hamma bo'laklarni olsak, butun chiqadi: $\frac{4}{4} = 1$.`,
      steps: [
        {
          say: r`Endi aniq qilib aytamiz. Butunni teng bo'laklarga bo'lsak, har bir bo'lak — ulush. Pirogni to'rtta teng bo'lakka bo'ldik, bitta bo'lak — to'rtdan bir. Shunday yozamiz: tepada bir, chiziq, pastda to'rt. Uni chorak ham deymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ulush — butunning teng bo'lagi", color: BLUE },
            { type: 'formula', latex: r`\frac{1}{4} \ \text{— to'rtdan bir (chorak)}` },
            { type: 'box', color: RED },
            ...bar(1, 4, 1, -3, 1),
          ],
        },
        {
          say: r`Agar to'rtta bo'lakdan uchtasini olsak-chi? Uchta chorak — to'rtdan uch. Pastdagi son — maxraj: butun nechta teng bo'lakka bo'linganini aytadi. Tepadagi son — surat: nechta bo'lak olinganini aytadi. To'rttala bo'lakni olsak — to'rtdan to'rt, ya'ni butun pirog.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{3}{4} \quad \begin{array}{l} \leftarrow \text{surat: nechtasi olingan} \\ \leftarrow \text{maxraj: nechta bo'lak} \end{array}`,
            },
            { type: 'formula', latex: r`\frac{4}{4} = 1 \ \text{butun}` },
            ...bar(1, 4, 3, -3, 1),
          ],
        },
        {
          say: r`Qisqa eslatma: yarim — ikkidan bir, chorak — to'rtdan bir. Bo'laklar doim teng bo'lishi shart. Teng bo'lmasa — bu ulush emas.`,
          board: [
            {
              type: 'write',
              text: r`Yarim $= \frac{1}{2}$, $\quad$ chorak $= \frac{1}{4}$`,
              color: GREEN,
            },
            { type: 'write', text: "Bo'laklar doim TENG", color: RED },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. To'rtburchak tort sakkizta teng bo'lakka kesildi. Mehmonlar uchta bo'lakni yeyishdi — ular belgilangan. Tortning qanday qismi yeyildi?`,
          board: [
            { type: 'write', text: "Tort: 8 bo'lak, 3 tasi yeyildi", color: RED },
            ...bar(2, 4, 3),
          ],
          check: {
            question: 'Tortning qanday qismi yeyildi?',
            choices: [r`$\frac{3}{8}$`, r`$\frac{8}{3}$`, r`$\frac{3}{5}$`, r`$\frac{5}{8}$`],
            answerIndex: 0,
            explanation: r`Maxraj — jami bo'laklar ($8$), surat — yeyilganlari ($3$): $\frac{3}{8}$. ($\frac{8}{3}$ — surat va maxraj almashgan; $\frac{5}{8}$ — qolgan qismi; $\frac{3}{5}$ — maxrajga qolgan bo'laklar yozilgan.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[Sonning ulushini topish]
$12$ ning $\frac{1}{4}$ qismi: $\ 12 : 4 = 3$. $\quad 12$ ning $\frac{3}{4}$ qismi: $\ 12 : 4 \cdot 3 = 3 \cdot 3 = 9$.

Avval \emph{maxrajga bo'lamiz} (bitta bo'lak qancha), keyin \emph{suratga ko'paytiramiz} (nechta bo'lak olingan).
\end{rule}
\begin{rule}[Taqqoslash]
Bir xil butunning ulushlari: maxraj katta — bo'lak kichik: $\frac{1}{3} > \frac{1}{5}$. Maxrajlar bir xil bo'lsa, surati katta kasr katta: $\frac{2}{5} < \frac{4}{5}$.
\end{rule}`,
      steps: [
        {
          say: r`Endi sonning ulushini topamiz. O'n ikkita konfetning to'rtdan biri qancha? Konfetlarni to'rtta teng guruhga bo'lamiz — har bir guruhda uchtadan. O'n ikki bo'lingan to'rt — uch. To'rtdan uch qismi-chi? Uchta guruh: uch karra uch — to'qqiz. Qoida: avval maxrajga bo'lamiz, keyin suratga ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$12$ ning $\frac{1}{4}$ qismi: $12 : 4 = 3$`, color: BLUE },
            {
              type: 'write',
              text: r`$12$ ning $\frac{3}{4}$ qismi: $3 \cdot 3 = 9$`,
              color: GREEN,
            },
            { type: 'write', text: "Maxrajga bo'lamiz, suratga ko'paytiramiz", color: RED },
            { type: 'box', color: RED },
            ...range(0, 4).map((j): A => rect(-7 + 3.6 * j, -1, -4.4 + 3.6 * j, 1)),
            ...range(0, 4).flatMap((j) =>
              range(0, 3).map((i): A => ball(-6.5 + 3.6 * j + 0.8 * i, 0)),
            ),
            ...range(0, 3).flatMap((j) => mark(-7 + 3.6 * j, -1, -4.4 + 3.6 * j, 1)),
          ],
        },
        {
          say: r`Ulushlarni taqqoslash. Bir xil pitsaning uchdan biri kattami yoki beshdan biri? Beshga bo'lganda bo'laklar ko'proq, demak har biri kichikroq. Uchdan bir katta! Maxrajlar bir xil bo'lsa esa oson: beshdan to'rt beshdan ikkidan katta, chunki bo'laklar bir xil, to'rttasi ikkitadan ko'p.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{3} > \frac{1}{5}$ — maxraj katta, bo'lak kichik`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{2}{5} < \frac{4}{5}$ — bo'laklar bir xil`,
              color: BLUE,
            },
            ...strip(1.5, 3, -6, 6),
            ...strip(-1.5, 5, -6, 6),
            ...mark(-6, 1.5, -2, 2.7),
            ...mark(-6, -1.5, -3.6, -0.3),
          ],
        },
        {
          say: r`Endi siz: o'n besh ta qalamning uchdan bir qismi nechta qalam?`,
          board: [{ type: 'write', text: r`$15$ ning $\frac{1}{3}$ qismi $= \ ?$`, color: RED }],
          check: {
            question: r`$15$ ning $\frac{1}{3}$ qismi nechaga teng?`,
            choices: ['$5$', '$45$', '$3$', '$12$'],
            answerIndex: 0,
            explanation: r`Maxrajga bo'lamiz: $15 : 3 = 5$. ($45 = 15 \cdot 3$ — ko'paytirilgan; $3$ — bu maxraj; $12 = 15 - 3$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Qaysi biri katta: pitsaning $\frac{1}{2}$ qismimi yoki shu pitsaning $\frac{1}{4}$ qismimi?
\end{example}
\begin{solution}
$\frac{1}{2} > \frac{1}{4}$: ikkiga bo'lganda bo'lak kattaroq.
\end{solution}
\begin{example}
Sinfda $24$ o'quvchi bor. Ularning $\frac{1}{6}$ qismi a'lochilar. Sinfda nechta a'lochi bor?
\end{example}
\begin{solution}
$24 : 6 = 4$ ta a'lochi.
\end{solution}
\begin{example}
Yo'lning uzunligi $20$ km. Sayyohlar uning $\frac{3}{4}$ qismini bosib o'tishdi. Ular necha kilometr yurishgan?
\end{example}
\begin{solution}
$20 : 4 = 5$ km — bitta chorak; $\ 5 \cdot 3 = 15$ km.
\end{solution}
\begin{example}
Lentaning $\frac{1}{5}$ qismi $3$ sm ga teng. Butun lenta necha santimetr?
\end{example}
\begin{solution}
Butun lenta — $5$ ta shunday bo'lak: $3 \cdot 5 = 15$ sm.
\end{solution}
\begin{example}
$\frac{1}{2}$, $\frac{1}{8}$, $\frac{1}{4}$ ulushlarining eng kichigini toping.
\end{example}
\begin{solution}
Maxraj eng katta — bo'lak eng kichik: $\frac{1}{8}$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi: Akmal pitsaning yarmini oldi, Laylo esa shu pitsaning to'rtdan birini. Kimning bo'lagi katta? Rasmda ko'rib, javob bering.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\frac{1}{2}$ yoki $\frac{1}{4}$?`, color: BLUE },
            { type: 'circle', center: [-4, 0], r: 3 },
            { type: 'line', from: [-4, 3], to: [-4, -3] },
            { type: 'circle', center: [4, 0], r: 3 },
            { type: 'line', from: [1, 0], to: [7, 0] },
            { type: 'line', from: [4, 3], to: [4, -3] },
          ],
          check: {
            question: 'Kimning bo‘lagi katta?',
            choices: [
              r`Akmalniki, $\frac{1}{2}$`,
              r`Layloniki, $\frac{1}{4}$`,
              'Teng',
              'Bilib bo‘lmaydi',
            ],
            answerIndex: 0,
            explanation: r`Bir xil pitsa: ikkiga bo'lganda bo'lak kattaroq, $\frac{1}{2} > \frac{1}{4}$. To'rt katta son, lekin u bo'laklar ko'pligini, ya'ni har biri kichikligini bildiradi.`,
          },
        },
        {
          say: r`Ikkinchisi: sinfda yigirma to'rt o'quvchi bor, ularning oltidan bir qismi a'lochilar. Sinfda nechta a'lochi bor?`,
          board: [{ type: 'write', text: r`2) $24$ ning $\frac{1}{6}$ qismi`, color: BLUE }],
          check: {
            question: 'Sinfda nechta a‘lochi bor?',
            choices: ['$4$', '$6$', '$18$', '$144$'],
            answerIndex: 0,
            explanation: r`$24 : 6 = 4$. ($6$ — bu maxraj; $18 = 24 - 6$; $144 = 24 \cdot 6$ — ko'paytirilgan.)`,
          },
        },
        {
          say: r`Uchinchisi: yo'lning uzunligi yigirma kilometr. Sayyohlar uning to'rtdan uch qismini bosib o'tishdi. Ular qancha yurishgan? Qoidani eslang: avval bo'lamiz, keyin ko'paytiramiz.`,
          board: [
            { type: 'write', text: r`3) $20$ km ning $\frac{3}{4}$ qismi`, color: BLUE },
            ...strip(-1, 4, -6, 6),
            ...mark(-6, -1, -3, 0.2),
            ...mark(-3, -1, 0, 0.2),
            ...mark(0, -1, 3, 0.2),
          ],
          check: {
            question: 'Sayyohlar necha kilometr yurishgan?',
            choices: ['$15$ km', '$5$ km', '$80$ km', '$17$ km'],
            answerIndex: 0,
            explanation: r`$20 : 4 = 5$ km — bitta chorak, $5 \cdot 3 = 15$ km. ($5$ km — faqat $\frac{1}{4}$ qismi; $80 = 20 \cdot 4$; $17 = 20 - 3$.)`,
          },
        },
        {
          say: r`To'rtinchisi — teskari masala. Lentaning beshdan bir qismi uch santimetr. Butun lenta necha santimetr? O'ylang: butun lentada shunday bo'laklardan nechta bor?`,
          board: [
            {
              type: 'write',
              text: r`4) $\frac{1}{5}$ qismi $= 3$ sm, butuni $= \ ?$`,
              color: BLUE,
            },
            ...strip(-1, 5, -6, 6),
            { type: 'point', at: [-5.2, 0.8], label: '3 sm' },
          ],
          check: {
            question: 'Butun lenta necha santimetr?',
            choices: ['$15$ sm', '$8$ sm', '$2$ sm', r`$\frac{3}{5}$ sm`],
            answerIndex: 0,
            explanation: r`Butun — $5$ ta teng bo'lak, har biri $3$ sm: $3 \cdot 5 = 15$ sm. ($8 = 3 + 5$, $\ 2 = 5 - 3$ — ma'nosiz amallar; $\frac{3}{5}$ — ulush bilan son aralashtirilgan.)`,
          },
        },
        {
          say: r`Beshinchisi: ikkidan bir, sakkizdan bir va to'rtdan bir. Qaysi biri eng kichik? Qog'oz tasmalarini eslang.`,
          board: [
            {
              type: 'write',
              text: r`5) $\frac{1}{2}, \ \frac{1}{8}, \ \frac{1}{4}$ — eng kichigi?`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Eng kichik ulushni toping.',
            choices: [r`$\frac{1}{8}$`, r`$\frac{1}{2}$`, r`$\frac{1}{4}$`, 'Hammasi teng'],
            answerIndex: 0,
            explanation: r`Surati bir xil, maxraj eng katta — bo'lak eng kichik: $\frac{1}{8} < \frac{1}{4} < \frac{1}{2}$. Suratlar teng bo'lgani bilan ulushlar teng emas.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Teng bo'lmagan bo'laklarni ulush deyish: katta va kichik bo'lak «yarim» emas. Ulush — faqat \emph{teng} bo'lak.
\end{remark}
\begin{remark}[2-xato]
«Maxraj katta — kasr katta»: «$\frac{1}{8} > \frac{1}{4}$, chunki $8 > 4$» — \emph{noto'g'ri}. Bo'laklar ko'p bo'lsa, har biri kichik: $\frac{1}{8} < \frac{1}{4}$.
\end{remark}
\begin{remark}[3-xato]
Surat va maxrajni almashtirish: $8$ bo'lakdan $3$ tasi — «$\frac{8}{3}$» \emph{noto'g'ri}, to'g'risi $\frac{3}{8}$. Pastda — jami bo'laklar.
\end{remark}
\begin{remark}[4-xato]
Ulushni topishda ko'paytirish: «$12$ ning $\frac{1}{4}$ qismi $= 48$» — \emph{noto'g'ri}. Qism butundan kichik! $12 : 4 = 3$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — teng bo'lmagan bo'laklarni ulush deyish. Ikkinchisi — «sakkiz to'rtdan katta, demak sakkizdan bir to'rtdan birdan katta» deb o'ylash. Yo'q! Pitsani sakkizga bo'lsak, bo'laklar mayda bo'ladi. Uchinchisi — surat va maxrajni almashtirish: sakkiz bo'lakdan uchtasi — sakkizdan uch, maxrajda doim jami bo'laklar soni.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{1}{8} > \frac{1}{4}$ ✗ $\quad \frac{1}{8} < \frac{1}{4}$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$8$ dan $3$ bo'lak $= \frac{8}{3}$ ✗ $\quad \frac{3}{8}$ ✓`,
              color: RED,
            },
            ...strip(1.5, 4, -6, 6),
            ...strip(-1.5, 8, -6, 6),
            ...mark(-6, 1.5, -3, 2.7),
            ...mark(-6, -1.5, -4.5, -0.3),
          ],
        },
        {
          say: r`To'rtinchi xato — sonning ulushini topishda ko'paytirib yuborish. O'n ikkining to'rtdan biri qirq sakkiz emas! Qism hech qachon butundan katta bo'lmaydi — bu oson tekshiruv. O'n ikkini to'rtga bo'lamiz: uch.`,
          board: [
            { type: 'write', text: r`$12$ ning $\frac{1}{4}$ qismi $= 48$ ✗`, color: RED },
            { type: 'write', text: r`$12 : 4 = 3$ ✓ — qism butundan kichik`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Siz hakam bo'ling. Bolalar to'rtta fikr aytishdi. Qaysi biri to'g'ri? Shoshmang, har birini o'ylab ko'ring.`,
          board: [{ type: 'write', text: 'Qaysi fikr to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi fikr to‘g‘ri?',
            choices: [
              r`$\frac{1}{8} > \frac{1}{4}$`,
              r`$12$ ning $\frac{1}{4}$ qismi $48$`,
              r`$\frac{1}{3} > \frac{1}{6}$`,
              r`$4$ bo'lakdan $1$ tasi $= \frac{4}{1}$`,
            ],
            answerIndex: 2,
            explanation: r`Uchga bo'lganda bo'laklar oltiga bo'lgandagidan katta: $\frac{1}{3} > \frac{1}{6}$ ✓. Qolganlari: $\frac{1}{8} < \frac{1}{4}$; $12 : 4 = 3$; to'rt bo'lakdan bittasi — $\frac{1}{4}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ulush — butunning \emph{teng} bo'laklaridan biri: $\frac{1}{2}$ (yarim), $\frac{1}{4}$ (chorak).
\item Kasr $\frac{3}{4}$: maxraj ($4$) — nechta teng bo'lakka bo'lingan, surat ($3$) — nechtasi olingan.
\item Bir xil butunda: maxraj katta — bo'lak kichik.
\item Sonning ulushi: maxrajga bo'lamiz, suratga ko'paytiramiz: $12$ ning $\frac{3}{4}$ qismi $= 9$.
\end{itemize}
\textbf{Keyingi mavzular:} kasrlarni taqqoslash va qo'shish, bo'lagiga ko'ra butunni topish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ulush — butunning teng bo'laklaridan biri. Kasrda pastdagi son — maxraj — nechta teng bo'lakka bo'linganini, tepadagi son — surat — nechtasi olinganini bildiradi. Bir xil butunda maxraj qancha katta bo'lsa, bo'lak shuncha kichik. Sonning ulushini topish uchun maxrajga bo'lamiz, suratga ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: "Ulush — butunning TENG bo'lagi" },
            { type: 'write', text: r`$\frac{3}{4}$: $3$ — surat, $4$ — maxraj` },
            { type: 'write', text: r`$\frac{1}{3} > \frac{1}{5}$` },
            {
              type: 'write',
              text: r`$12$ ning $\frac{3}{4}$ qismi: $12 : 4 \cdot 3 = 9$`,
              color: GREEN,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bugun uyda tushlikda kuzating: non, olma, tarvuz qanday bo'laklarga bo'linadi, ular tengmi? Keyingi darslarda kasrlarni taqqoslash va qo'shishni o'rganamiz. Barakalla, juda yaxshi ishladingiz!`,
          board: [
            { type: 'write', text: "Keyingi: kasrlarni taqqoslash va qo'shish", color: GRAY },
          ],
        },
      ],
    },
  ],
};
