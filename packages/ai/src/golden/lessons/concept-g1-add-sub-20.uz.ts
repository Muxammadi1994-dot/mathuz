import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
type P = [number, number];
const S = 1.4; // cell size of the ten frame
/** "O'nlik qutisi": 2 rows × 5 cells, top-left corner at (x, y). */
const frame = (x: number, y: number): A[] => [
  {
    type: 'polygon',
    points: [
      [x, y],
      [x + 5 * S, y],
      [x + 5 * S, y - 2 * S],
      [x, y - 2 * S],
    ],
  },
  { type: 'line', from: [x, y - S], to: [x + 5 * S, y - S] },
  ...[1, 2, 3, 4].map(
    (i): A => ({ type: 'line', from: [x + i * S, y], to: [x + i * S, y - 2 * S] }),
  ),
];
/** centre of cell k (0..9, row by row) of the frame at (x, y) */
const cell = (x: number, y: number, k: number): P => [
  x + ((k % 5) + 0.5) * S,
  y - (Math.floor(k / 5) + 0.5) * S,
];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
/** round counters in cells a..b-1 */
const dots = (x: number, y: number, a: number, b: number): A[] =>
  range(a, b).map((k) => ({ type: 'circle', center: cell(x, y, k), r: 0.45 }));
/** square counters in cells a..b-1 (the second addend) */
const squares = (x: number, y: number, a: number, b: number): A[] =>
  range(a, b).map((k) => {
    const [cx, cy] = cell(x, y, k);
    return {
      type: 'polygon',
      points: [
        [cx - 0.4, cy - 0.4],
        [cx + 0.4, cy - 0.4],
        [cx + 0.4, cy + 0.4],
        [cx - 0.4, cy + 0.4],
      ],
    };
  });
/** red crosses over cells a..b-1 (taken away) */
const crosses = (x: number, y: number, a: number, b: number): A[] =>
  range(a, b).flatMap((k): A[] => {
    const [cx, cy] = cell(x, y, k);
    return [
      { type: 'line', from: [cx - 0.55, cy - 0.55], to: [cx + 0.55, cy + 0.55], color: RED },
      { type: 'line', from: [cx - 0.55, cy + 0.55], to: [cx + 0.55, cy - 0.55], color: RED },
    ];
  });
/** number line 0..20 at height y: mark k at x = -7 + 0.7k */
const X = (k: number) => -7 + 0.7 * k;
const numberLine = (y: number): A[] => [
  { type: 'line', from: [-7.6, y], to: [7.6, y] },
  ...range(0, 21).map((k): A => ({ type: 'line', from: [X(k), y + 0.2], to: [X(k), y - 0.2] })),
  ...[0, 5, 10, 15, 20].map((k): A => ({ type: 'point', at: [X(k), y], label: String(k) })),
];
/** a jump on the number line from a to b, drawn as a little roof */
const hop = (a: number, b: number, y: number, color: string): A[] => [
  { type: 'line', from: [X(a), y + 0.3], to: [(X(a) + X(b)) / 2, y + 1.6], color },
  { type: 'line', from: [(X(a) + X(b)) / 2, y + 1.6], to: [X(b), y + 0.3], color },
];

/** 1-sinf. Tushuncha darsi: o'nlikdan o'tib qo'shish va ayirish (20 ichida) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s3',
  conceptId: 'g1-add-sub-20',
  locale: 'uz',
  grade: 1,
  plan: {
    title: "O'nlikdan o'tib qo'shish va ayirish",
    objectives: [
      '10 ning juftlarini (1 + 9, 2 + 8, …, 5 + 5) darrov ayta oladi',
      "9 + 4, 7 + 6 kabi misollarni «avval 10 gacha to'ldirib» yecha oladi",
      '13 − 5, 16 − 9 kabi misollarni «avval 10 gacha tushib» yecha oladi',
      'Javobni teskari amal bilan tekshira oladi va son uychasini tuza oladi',
      "Noma'lum qo'shiluvchini topa oladi: □ + 6 = 14",
    ],
    prerequisites: [
      "10 ichida qo'shish va ayirish",
      "11–20 sonlari: bitta o'nlik va birliklar",
      "Sonni ikki qo'shiluvchiga ajratish",
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: 10 ning juftlari va 11–19 sonlari',
        goal: "10 ning tarkibini va «o'n va yana bir nechta» ko'rinishini yangilash",
        keyPoints: ['10 = 1 + 9 = 2 + 8 = 3 + 7 = 4 + 6 = 5 + 5', '13 = 10 + 3, 17 = 10 + 7'],
        exampleIdeas: ['7 ta doiracha — qutini to‘ldirishga 3 ta yetmaydi', '6 + ? = 10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Barmoqlar yetmay qolsa',
        goal: "Bittalab sanash uzoq va xatoli ekanini ko'rsatish",
        keyPoints: [
          '9 ta qalam va yana 4 ta — bittalab sanaymizmi?',
          '13 ta shar, 5 tasi uchib ketdi',
        ],
        exampleIdeas: ['9 + 4', '13 − 5'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Avval qutini to'ldiramiz",
        goal: "O'nlik qutisida ikkinchi qo'shiluvchini bo'lib, avval 10 ni yig'ish",
        keyPoints: ['9 + 4 = 9 + 1 + 3 = 13', '7 + 5 = 7 + 3 + 2 = 12'],
        exampleIdeas: ['9 + 6 = 15'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Qoida: o'nlik orqali o'tamiz",
        goal: "Qo'shish va ayirishda 10 dan «bekat» sifatida foydalanish qoidasi va nega bu qulay",
        keyPoints: [
          "Qo'shish: 10 gacha to'ldiramiz, qolganini qo'shamiz",
          'Ayirish: 10 gacha tushamiz, qolganini ayiramiz',
          "O'n va yana bir nechta — darrov aytiladi",
          "Qo'shiluvchilar o'rnini almashtirish mumkin: 4 + 9 = 9 + 4",
        ],
        exampleIdeas: ['13 − 5 = 13 − 3 − 2 = 8', '4 + 9 = 13'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Ayirish va tekshirish, son uychasi',
        goal: "Ayirishni qutida ko'rsatish, javobni qo'shish bilan tekshirish",
        keyPoints: ['14 − 6 = 14 − 4 − 2 = 8', 'Tekshiruv: 8 + 6 = 14', 'Son uychasi: 13, 8, 5'],
        exampleIdeas: ['15 − 7 = 8'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Hisob → ayirish → lolalar masalasi → avtobus masalasi → noma'lum qo'shiluvchi",
        keyPoints: [
          '7 + 6',
          '16 − 9',
          '9 ta va 7 ta lola',
          '12 yo‘lovchi, 5 tasi tushdi',
          '□ + 6 = 14',
        ],
        exampleIdeas: ['13', '7', '16', '7', '8'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Noto'g'ri ajratish, raqamlarni teskari ayirish, sanashni o'zidan boshlash",
        keyPoints: ['9 + 4 = 9 + 1 + 1 = 11 ✗', '13 − 5 = 12 ✗', '8 + 4: «8, 9, 10, 11» ✗'],
        exampleIdeas: ['7 + 5 ning to‘g‘ri yozuvi'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Qoidani jamlash',
        keyPoints: [
          "Qo'shish: 10 gacha to'ldir, qolganini qo'sh",
          'Ayirish: 10 gacha tush, qolganini ayir',
          'Tekshir!',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{10 ning juftlari} — bugungi darsning kaliti:
\[ 1 + 9 = 10, \quad 2 + 8 = 10, \quad 3 + 7 = 10, \quad 4 + 6 = 10, \quad 5 + 5 = 10. \]
$11$ dan $19$ gacha sonlar — bitta o'nlik va yana bir nechta birlik: $13 = 10 + 3$, $\ 17 = 10 + 7$.`,
      steps: [
        {
          say: r`Salom, do'stim! Doskaga qarang — bu o'nlik qutisi: ikki qator, har birida beshta katak. Qutida yettita doiracha bor. Qutini to'ldirish uchun yana nechta doiracha kerak? Bo'sh kataklarni sanang: bir, ikki, uch. Demak, yetti va uch — o'n.`,
          board: [
            { type: 'write', text: '10 ning juftlari', color: BLUE },
            { type: 'write', text: r`$7 + 3 = 10$` },
            ...frame(-3.5, 2),
            ...dots(-3.5, 2, 0, 7),
          ],
        },
        {
          say: r`O'nning hamma juftlarini doskaga yozib qo'yaman: bir va to'qqiz, ikki va sakkiz, uch va yetti, to'rt va olti, besh va besh. Bular bugun sehrli kalit bo'ladi. Yana eslaylik: o'n uch — bu to'la quti va yana uchta doiracha, ya'ni o'n qo'shuv uch.`,
          board: [
            {
              type: 'write',
              text: r`$1 + 9$, $\ 2 + 8$, $\ 3 + 7$, $\ 4 + 6$, $\ 5 + 5$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$13 = 10 + 3$, $\quad 17 = 10 + 7$` },
            ...frame(-7.2, 1.5),
            ...dots(-7.2, 1.5, 0, 10),
            ...frame(0.2, 1.5),
            ...dots(0.2, 1.5, 0, 3),
            { type: 'point', at: [0, -3], label: '10 + 3 = 13' },
          ],
        },
        {
          say: r`Qani, tekshirib ko'raylik. Oltiga qaysi son qo'shilsa, o'n bo'ladi? Juftlarni eslang.`,
          board: [{ type: 'write', text: r`$6 + \ ? = 10$`, color: RED }],
          check: {
            question: r`$6 + \ ? = 10$. Qaysi son yetmayapti?`,
            choices: ['$3$', '$4$', '$5$', '$6$'],
            answerIndex: 1,
            explanation: r`$6 + 4 = 10$. Boshqalari to'g'ri kelmaydi: $6 + 3 = 9$, $\ 6 + 5 = 11$, $\ 6 + 6 = 12$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Anvarda $9$ ta qalam bor edi. Onasi unga yana $4$ ta qalam olib berdi. Anvarda nechta qalam bo'ldi?
\end{example}
\begin{example}
Bayramda $13$ ta shar bor edi. $5$ tasi uchib ketdi. Nechta shar qoldi?
\end{example}
Bittalab sanash uzoq davom etadi va oson adashtiradi. Bugun tez va ishonchli usulni o'rganamiz.`,
      steps: [
        {
          say: r`Anvarda to'qqizta qalam bor edi. Onasi yana to'rtta qalam olib berdi. Endi qalamlar nechta? Barmoqlarda sanasak — to'qqizta barmoq band, to'rtta qo'shishga atigi bitta barmoq qoladi. Barmoqlar yetmay qoldi-ku!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$9$ ta qalam va yana $4$ ta`, color: BLUE },
            { type: 'write', text: r`$9 + 4 = \ ?$` },
            ...range(0, 9).map(
              (i): A => ({ type: 'line', from: [-7 + i, 3], to: [-7 + i, 0], color: BLUE }),
            ),
            ...range(0, 4).map(
              (i): A => ({ type: 'line', from: [3 + i, 3], to: [3 + i, 0], color: RED }),
            ),
          ],
        },
        {
          say: r`Yana bir masala. Bayramda o'n uchta shar bor edi, beshtasi uchib ketdi. Nechta qoldi? Sharlarni bittalab sanab chiqish uzoq, adashib ketish ham oson. Bugun shunday misollarni tez va xatosiz yechishni o'rganamiz. Yordamchimiz — o'n soni.`,
          board: [
            { type: 'write', text: r`$13$ ta shar, $5$ tasi uchib ketdi`, color: BLUE },
            { type: 'write', text: r`$13 - 5 = \ ?$` },
            ...range(0, 13).map((i): A => ({ type: 'circle', center: [-6 + i, 2], r: 0.4 })),
            ...range(0, 13).map((i): A => ({ type: 'line', from: [-6 + i, 1.6], to: [-6 + i, 0] })),
            { type: 'write', text: 'Yordamchimiz — 10', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Ikkita o'nlik qutisini olamiz. Birinchisiga $9$ ta doiracha qo'yamiz. $4$ ta kvadratchadan avval \emph{bittasi} birinchi qutini to'ldiradi, qolgan $3$ tasi ikkinchi qutiga tushadi:
\[ 9 + 4 = 9 + 1 + 3 = 10 + 3 = 13. \]
Xuddi shunday: $7 + 5 = 7 + 3 + 2 = 10 + 2 = 12$.`,
      steps: [
        {
          say: r`Keling, o'nlik qutisida ko'ramiz. Birinchi qutida to'qqizta doiracha — Anvarning qalamlari. Yangi to'rtta qalamni kvadratchalar bilan chizamiz. Birinchi qutida bitta bo'sh katak bor — bitta kvadratcha shu yerga o'tadi, quti to'ldi! Qolgan uchtasi ikkinchi qutiga tushadi. O'n va uch — o'n uch!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$9 + 4$`, color: BLUE },
            { type: 'write', text: r`$4 = 1 + 3$` },
            { type: 'write', text: r`$9 + 1 = 10$, $\quad 10 + 3 = 13$`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...frame(-7.2, 2),
            ...dots(-7.2, 2, 0, 9),
            ...squares(-7.2, 2, 9, 10),
            ...frame(0.2, 2),
            ...squares(0.2, 2, 0, 3),
          ],
        },
        {
          say: r`Yana bittasi: yetti qo'shuv besh. Yettiga o'ngacha nechta yetmaydi? Uchta. Shuning uchun beshni uch va ikkiga bo'lamiz. Yetti qo'shuv uch — o'n, o'n qo'shuv ikki — o'n ikki. Qarang, har gal avval qutini to'ldiramiz, keyin qolganini qo'shamiz.`,
          board: [
            { type: 'write', text: r`$7 + 5$`, color: BLUE },
            { type: 'write', text: r`$5 = 3 + 2$` },
            { type: 'write', text: r`$7 + 3 = 10$, $\quad 10 + 2 = 12$`, color: GREEN },
            ...frame(-7.2, 2),
            ...dots(-7.2, 2, 0, 7),
            ...squares(-7.2, 2, 7, 10),
            ...frame(0.2, 2),
            ...squares(0.2, 2, 0, 2),
          ],
        },
        {
          say: r`Endi o'zingiz sinab ko'ring: to'qqiz qo'shuv olti. To'qqizga o'ngacha nechta yetmaydi? Oltini shunga qarab bo'ling.`,
          board: [{ type: 'write', text: r`$9 + 6 = \ ?$`, color: RED }],
          check: {
            question: r`$9 + 6$ nechaga teng?`,
            choices: ['$14$', '$15$', '$16$', '$13$'],
            answerIndex: 1,
            explanation: r`$6 = 1 + 5$: $\ 9 + 1 = 10$, $\ 10 + 5 = 15$. ($14 = 9 + 5$, $\ 16 = 9 + 7$, $\ 13 = 9 + 4$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}[O'nlikdan o'tib qo'shish]
\begin{enumerate}
\item Birinchi songa $10$ gacha nechta yetmasligini toping.
\item Ikkinchi sonni shu son va qolganiga ajrating.
\item Avval $10$ gacha to'ldiring, keyin qolganini qo'shing.
\end{enumerate}
\end{rule}
\begin{rule}[O'nlikdan o'tib ayirish]
Avval birliklarni ayirib $10$ ga tushing, keyin qolganini $10$ dan ayiring: $\ 13 - 5 = 13 - 3 - 2 = 10 - 2 = 8$.
\end{rule}
\textbf{Nega bu qulay?} «O'n va yana uch» — o'n uch, buni hisoblamasdan darrov aytamiz. $10$ dan ayirish ham oson, chunki $10$ ning juftlarini bilamiz. $10$ — yo'ldagi qulay bekat.

Qo'shiluvchilar o'rnini almashtirsak, yig'indi o'zgarmaydi: $4 + 9 = 9 + 4$. Kattasidan boshlash qulay.`,
      steps: [
        {
          say: r`Endi qoidani aytamiz. O'nlikdan o'tib qo'shishda: birinchi, birinchi songa o'ngacha nechta yetmasligini topamiz. Ikkinchi, ikkinchi sonni shu son va qolganiga bo'lamiz. Uchinchi, avval o'ngacha to'ldiramiz, keyin qolganini qo'shamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qo'shish qoidasi", color: BLUE },
            { type: 'write', text: '1) 10 gacha nechta yetmaydi?' },
            { type: 'write', text: "2) Ikkinchi sonni bo'lamiz" },
            { type: 'write', text: '3) Avval 10, keyin qolgani' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Nega bunday qilamiz? Son nurida ko'ring. Sakkizdan o'ngacha — ikki qadam, bitta kichik sakrash. O'ndan keyin yana uch qadam — o'n uch. O'n — yo'ldagi qulay bekat: o'nga yetib olsak, «o'n va yana uch» deb darrov aytamiz, sanash shart emas.`,
          board: [
            { type: 'write', text: r`$8 + 5 = 8 + 2 + 3 = 13$`, color: GREEN },
            { type: 'write', text: '10 — qulay bekat', color: RED },
            ...numberLine(-1),
            ...hop(8, 10, -1, RED),
            ...hop(10, 13, -1, BLUE),
            { type: 'point', at: [X(8), 1.5], label: '+2' },
            { type: 'point', at: [X(12), 1.5], label: '+3' },
          ],
        },
        {
          say: r`Ayirish ham xuddi shunday, faqat orqaga yuramiz. O'n uchdan beshni ayiramiz. Avval o'ngacha tushamiz — buning uchun uchni ayiramiz. Beshdan yana ikkitasi qoldi: o'ndan ikkini ayiramiz — sakkiz. Demak, o'n uch ayiruv besh — sakkiz. Sharlardan sakkiztasi qoldi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ayirish qoidasi', color: BLUE },
            { type: 'write', text: 'Avval 10 gacha tushamiz, keyin qolganini ayiramiz' },
            { type: 'write', text: r`$13 - 5 = 13 - 3 - 2 = 10 - 2 = 8$`, color: GREEN },
            { type: 'box', color: RED },
            ...numberLine(-1),
            ...hop(13, 10, -1, RED),
            ...hop(10, 8, -1, BLUE),
            { type: 'point', at: [X(12), 1.5], label: '−3' },
            { type: 'point', at: [X(9), 1.5], label: '−2' },
          ],
        },
        {
          say: r`Yana bir sir: qo'shiluvchilarning o'rnini almashtirsak, yig'indi o'zgarmaydi. To'rt qo'shuv to'qqiz — to'qqiz qo'shuv to'rt bilan bir xil. Kattasidan boshlash qulay. Qani, to'rt qo'shuv to'qqiz nechaga teng?`,
          board: [
            { type: 'write', text: r`$4 + 9 = 9 + 4$`, color: BLUE },
            { type: 'write', text: r`$4 + 9 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$4 + 9$ nechaga teng?`,
            choices: ['$12$', '$13$', '$14$', '$5$'],
            answerIndex: 1,
            explanation: r`$4 + 9 = 9 + 4 = 9 + 1 + 3 = 13$. ($5$ — bu ayirma $9 - 4$, yig'indi emas; $12$ va $14$ — bittaga adashilgan.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{example}
$14 - 6$ ni hisoblang.
\end{example}
\begin{solution}
$6 = 4 + 2$. $\ 14 - 4 = 10$, $\ 10 - 2 = 8$. \textbf{Tekshiruv:} $8 + 6 = 14$.
\end{solution}
\textbf{Son uychasi.} Uch son $13$, $8$, $5$ to'rtta misolni beradi:
\[ 8 + 5 = 13, \quad 5 + 8 = 13, \quad 13 - 5 = 8, \quad 13 - 8 = 5. \]
Ayirishni doim qo'shish bilan tekshirish mumkin: ayirma va ayriluvchini qo'shsak, kamayuvchi chiqadi.`,
      steps: [
        {
          say: r`Ayirishni qutida ko'raylik: o'n to'rt ayiruv olti. To'la quti va yana to'rtta doiracha. Oltitasini olib tashlaymiz. Avval yolg'iz turgan to'rttasini o'chiramiz — o'nta qoldi. Yana ikkitasini to'la qutidan olamiz — sakkizta qoldi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$14 - 6$, $\quad 6 = 4 + 2$`, color: BLUE },
            { type: 'write', text: r`$14 - 4 = 10$, $\quad 10 - 2 = 8$`, color: GREEN },
            ...frame(-7.2, 2),
            ...dots(-7.2, 2, 0, 10),
            ...crosses(-7.2, 2, 8, 10),
            ...frame(0.2, 2),
            ...dots(0.2, 2, 0, 4),
            ...crosses(0.2, 2, 0, 4),
          ],
        },
        {
          say: r`Javobni tekshiraylik. Sakkizga oltini qo'shsak, o'n to'rt chiqishi kerak. Sakkiz qo'shuv ikki — o'n, yana to'rt — o'n to'rt. To'g'ri! Mana bu — son uychasi: tomida o'n uch, pastida sakkiz va besh. Bitta uychadan to'rtta misol chiqadi: ikkita qo'shish va ikkita ayirish.`,
          board: [
            { type: 'write', text: r`Tekshiruv: $8 + 6 = 14$ ✓`, color: GREEN },
            { type: 'write', text: r`$8 + 5 = 13$, $\ 5 + 8 = 13$` },
            { type: 'write', text: r`$13 - 5 = 8$, $\ 13 - 8 = 5$` },
            { type: 'box', color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 5],
                [-3.5, 2],
                [3.5, 2],
              ],
              labels: ['13', '', ''],
            },
            {
              type: 'polygon',
              points: [
                [-3, 2],
                [3, 2],
                [3, -2],
                [-3, -2],
              ],
            },
            { type: 'line', from: [0, 2], to: [0, -2] },
            { type: 'point', at: [-1.5, -0.3], label: '8' },
            { type: 'point', at: [1.5, -0.3], label: '5' },
          ],
        },
        {
          say: r`Endi siz: o'n besh ayiruv yetti. Avval o'ngacha tushing — buning uchun nechta ayirish kerak? Keyin yettidan qolganini o'ndan ayiring.`,
          board: [{ type: 'write', text: r`$15 - 7 = \ ?$`, color: RED }],
          check: {
            question: r`$15 - 7$ nechaga teng?`,
            choices: ['$7$', '$8$', '$9$', '$22$'],
            answerIndex: 1,
            explanation: r`$7 = 5 + 2$: $\ 15 - 5 = 10$, $\ 10 - 2 = 8$. Tekshiruv: $8 + 7 = 15$. ($7 + 7 = 14$, $\ 9 + 7 = 16$; $22$ — qo'shib yuborilgan.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$7 + 6$.
\end{example}
\begin{solution}
$6 = 3 + 3$: $\ 7 + 3 = 10$, $\ 10 + 3 = 13$.
\end{solution}
\begin{example}
$16 - 9$.
\end{example}
\begin{solution}
$9 = 6 + 3$: $\ 16 - 6 = 10$, $\ 10 - 3 = 7$. Tekshiruv: $7 + 9 = 16$.
\end{solution}
\begin{example}
Malikada $9$ ta qizil va $7$ ta sariq lola bor. Jami nechta lola bor?
\end{example}
\begin{solution}
$9 + 7 = 9 + 1 + 6 = 16$ ta lola.
\end{solution}
\begin{example}
Avtobusda $12$ ta yo'lovchi bor edi. Bekatda $5$ tasi tushdi. Nechta yo'lovchi qoldi?
\end{example}
\begin{solution}
$12 - 5 = 12 - 2 - 3 = 7$ ta yo'lovchi.
\end{solution}
\begin{example}
Qaysi son o'rniga qo'yilsa, tenglik to'g'ri bo'ladi: $\square + 6 = 14$?
\end{example}
\begin{solution}
Noma'lum qo'shiluvchini topish uchun yig'indidan ma'lum qo'shiluvchini ayiramiz: $14 - 6 = 8$. Tekshiruv: $8 + 6 = 14$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollarni osondan qiyinga qarab yechamiz. Birinchisi: yetti qo'shuv olti. Yettiga o'ngacha uchta yetmaydi. Oltini uch va uchga bo'lamiz. Yetti qo'shuv uch — o'n, o'n qo'shuv uch — o'n uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $7 + 6$, $\quad 6 = 3 + 3$`, color: BLUE },
            { type: 'write', text: r`$7 + 3 = 10$, $\ 10 + 3 = 13$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: o'n olti ayiruv to'qqiz. O'n oltidan o'ngacha tushish uchun oltini ayiramiz. To'qqizdan yana uchtasi qoldi: o'n ayiruv uch — yetti. Tekshiramiz: yetti qo'shuv to'qqiz — o'n olti. Juda yaxshi!`,
          board: [
            { type: 'write', text: r`2) $16 - 9$, $\quad 9 = 6 + 3$`, color: BLUE },
            { type: 'write', text: r`$16 - 6 = 10$, $\ 10 - 3 = 7$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $7 + 9 = 16$ ✓` },
          ],
        },
        {
          say: r`Uchinchisi — masala. Malikaning guldonida to'qqizta qizil va yettita sariq lola bor. Jami nechta lola? «Jami» so'zi — qo'shish kerak degani. Hisoblang!`,
          board: [
            { type: 'write', text: r`3) $9$ ta qizil va $7$ ta sariq lola`, color: BLUE },
            { type: 'write', text: r`Jami: $9 + 7 = \ ?$` },
            ...range(0, 9).map((i): A => ({ type: 'circle', center: [-7.5 + i, 2], r: 0.4 })),
            ...range(0, 9).map(
              (i): A => ({ type: 'line', from: [-7.5 + i, 1.6], to: [-7.5 + i, 0], color: GREEN }),
            ),
            ...range(0, 7).map((i): A => ({ type: 'circle', center: [1.5 + i, 2], r: 0.4 })),
            ...range(0, 7).map(
              (i): A => ({ type: 'line', from: [1.5 + i, 1.6], to: [1.5 + i, 0], color: GREEN }),
            ),
          ],
          check: {
            question: 'Malikada jami nechta lola bor?',
            choices: ['$15$', '$16$', '$17$', '$2$'],
            answerIndex: 1,
            explanation: r`$7 = 1 + 6$: $\ 9 + 1 = 10$, $\ 10 + 6 = 16$. ($15 = 9 + 6$, $\ 17 = 10 + 7$ — bittasi ikki marta sanalgan; $2$ — ayirma.)`,
          },
        },
        {
          say: r`To'rtinchisi. Avtobusda o'n ikkita yo'lovchi bor edi, bekatda beshtasi tushib qoldi. Nechta yo'lovchi qoldi? «Tushdi», «qoldi» — demak, ayiramiz. Avval o'ngacha tushing, keyin qolganini ayiring.`,
          board: [
            { type: 'write', text: r`4) $12$ yo'lovchi, $5$ tasi tushdi`, color: BLUE },
            { type: 'write', text: r`$12 - 5 = \ ?$` },
          ],
          check: {
            question: 'Avtobusda nechta yo‘lovchi qoldi?',
            choices: ['$7$', '$8$', '$17$', '$6$'],
            answerIndex: 0,
            explanation: r`$5 = 2 + 3$: $\ 12 - 2 = 10$, $\ 10 - 3 = 7$. Tekshiruv: $7 + 5 = 12$. ($17$ — qo'shib yuborilgan; $8 + 5 = 13$, $\ 6 + 5 = 11$.)`,
          },
        },
        {
          say: r`Va eng qiyini. Kvadratcha ichida qandaydir son yashiringan: shu songa oltini qo'shsak, o'n to'rt bo'ladi. Qaysi son? Maslahat: son uychasini eslang — tomida o'n to'rt, pastda olti va yashiringan son.`,
          board: [
            { type: 'write', text: r`5) $\square + 6 = 14$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 5],
                [-3.5, 2],
                [3.5, 2],
              ],
              labels: ['14', '', ''],
            },
            {
              type: 'polygon',
              points: [
                [-3, 2],
                [3, 2],
                [3, -2],
                [-3, -2],
              ],
            },
            { type: 'line', from: [0, 2], to: [0, -2] },
            { type: 'point', at: [-1.5, -0.3], label: '?' },
            { type: 'point', at: [1.5, -0.3], label: '6' },
          ],
          check: {
            question: r`$\square + 6 = 14$. Kvadratchada qaysi son?`,
            choices: ['$8$', '$20$', '$7$', '$9$'],
            answerIndex: 0,
            explanation: r`$14 - 6 = 8$, tekshiruv: $8 + 6 = 14$. ($20 = 14 + 6$ — qo'shib yuborilgan; $7 + 6 = 13$, $\ 9 + 6 = 15$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ikkinchi sonni noto'g'ri ajratish: «$9 + 4 = 9 + 1 + 1 = 11$» — \emph{noto'g'ri}, chunki $1 + 1 = 2$, to'rt emas. To'g'ri: $4 = 1 + 3$, $\ 9 + 4 = 13$.
\end{remark}
\begin{remark}[2-xato]
Raqamlarni teskari ayirish: «$13 - 5 = 12$» — \emph{noto'g'ri}. Bola $3$ dan $5$ ni ayira olmay, $5 - 3 = 2$ ni yozib qo'ygan. Javob $13$ dan kichik va $10$ dan ham kichik bo'lishi kerak: $13 - 5 = 8$.
\end{remark}
\begin{remark}[3-xato]
Sanashni o'zidan boshlash: $8 + 4$ ni «sakkiz, to'qqiz, o'n, o'n bir» deb sanab, $11$ deyish. Sanash keyingi sondan boshlanadi: «to'qqiz, o'n, o'n bir, o'n ikki» — $12$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolarni ko'ramiz. Birinchisi: to'qqiz qo'shuv to'rtda to'rtni bir va birga bo'lib yuborish. Bir va bir — ikki-ku, to'rt emas! To'rt — bu bir va uch. Ikkinchi xato: o'n uch ayiruv beshda uchdan beshni ayira olmay, beshdan uchni ayirib, o'n ikki deb yozish. O'ylab ko'ring: o'n uchtadan beshtasini olsak, o'n ikkitasi qolishi mumkinmi? Yo'q, javob o'ndan ham kichik — sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$9 + 4 = 9 + 1 + 1 = 11$ ✗`, color: RED },
            { type: 'write', text: r`To'g'ri: $4 = 1 + 3$, $\ 9 + 4 = 13$`, color: GREEN },
            { type: 'write', text: r`$13 - 5 = 12$ ✗`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`To'g'ri: $13 - 3 - 2 = 8$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — sanashni o'zidan boshlash. Sakkiz qo'shuv to'rtni barmoqda sanab: «sakkiz, to'qqiz, o'n, o'n bir». Bu xato! Sakkiz bizda allaqachon bor, sanash keyingi sondan boshlanadi: to'qqiz, o'n, o'n bir, o'n ikki. Son nurida ham to'rtta qadam sakkizdan o'n ikkiga olib boradi.`,
          board: [
            { type: 'write', text: r`$8 + 4$: «8, 9, 10, 11» ✗`, color: RED },
            { type: 'write', text: r`«9, 10, 11, 12» → $12$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            ...numberLine(-1),
            ...hop(8, 9, -1, BLUE),
            ...hop(9, 10, -1, BLUE),
            ...hop(10, 11, -1, BLUE),
            ...hop(11, 12, -1, BLUE),
          ],
        },
        {
          say: r`Endi siz hakam bo'lasiz. To'rtta bola yetti qo'shuv beshni har xil yozdi. Qaysi yozuv to'liq to'g'ri?`,
          board: [{ type: 'write', text: r`$7 + 5$ — qaysi yozuv to'g'ri?`, color: RED }],
          check: {
            question: r`Qaysi yozuv to'g'ri?`,
            choices: [
              r`$7 + 5 = 7 + 3 + 2 = 12$`,
              r`$7 + 5 = 7 + 3 + 3 = 13$`,
              r`$7 + 5 = 11$`,
              r`$7 + 5 = 10 + 5 = 15$`,
            ],
            answerIndex: 0,
            explanation: r`$5 = 3 + 2$, shuning uchun $7 + 3 = 10$, $\ 10 + 2 = 12$. Ikkinchisida $3 + 3 = 6$, besh emas; uchinchisida sanash o'zidan boshlangan; to'rtinchisida yettiga qo'shilgan uchta beshdan olinmagan.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $10$ ning juftlari: $1 + 9$, $2 + 8$, $3 + 7$, $4 + 6$, $5 + 5$.
\item Qo'shish: avval $10$ gacha to'ldiramiz, keyin qolganini qo'shamiz: $9 + 4 = 9 + 1 + 3 = 13$.
\item Ayirish: avval $10$ gacha tushamiz, keyin qolganini ayiramiz: $13 - 5 = 13 - 3 - 2 = 8$.
\item Ayirishni qo'shish bilan tekshiramiz: $8 + 5 = 13$.
\end{itemize}
\textbf{Keyingi mavzu:} $100$ ichida qo'shish va ayirish — u yerda ham o'nliklar yordam beradi.`,
      steps: [
        {
          say: r`Bugun nimalarni o'rgandik? O'n — qulay bekat. Qo'shishda avval o'ngacha to'ldiramiz, keyin qolganini qo'shamiz. Ayirishda avval o'ngacha tushamiz, keyin qolganini ayiramiz. Javobni teskari amal bilan tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`Qo'shish: $9 + 4 = 9 + 1 + 3 = 13$` },
            { type: 'write', text: r`Ayirish: $13 - 5 = 13 - 3 - 2 = 8$` },
            { type: 'write', text: r`Tekshiruv: $8 + 5 = 13$`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`O'nning juftlarini yaxshi yodlab oling — ular har kuni kerak bo'ladi. Keyingi darslarda yuzgacha sonlarda ham xuddi shunday o'nliklar yordam beradi. Siz bugun juda yaxshi ishladingiz, barakalla!`,
          board: [
            {
              type: 'write',
              text: r`$1 + 9$, $\ 2 + 8$, $\ 3 + 7$, $\ 4 + 6$, $\ 5 + 5$`,
              color: GREEN,
            },
            { type: 'write', text: "Keyingi: 100 ichida qo'shish va ayirish", color: GRAY },
          ],
        },
      ],
    },
  ],
};
