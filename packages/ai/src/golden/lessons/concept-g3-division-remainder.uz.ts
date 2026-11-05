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
const ball = (x: number, y: number, rad = 0.4): A => ({ type: 'circle', center: [x, y], r: rad });
/** 5 plates (one per child) with `each` sweets on every plate and `left` sweets left over below */
const plates = (each: number, left: number): A[] => [
  ...range(0, 5).map((j): A => rect(-6.6 + 2.8 * j, -1.2, -4.6 + 2.8 * j, 4.6)),
  ...range(0, 5).flatMap((j) => range(0, each).map((i): A => ball(-5.6 + 2.8 * j, -0.4 + 1.3 * i))),
  ...range(0, left).map((i): A => ball(-1.2 + 1.2 * i, -3)),
  { type: 'line', from: [-2, -3.8], to: [2, -3.8], color: RED },
];
/** a boat at (x, y) with n children */
const boat = (x: number, y: number, n: number): A[] => [
  {
    type: 'polygon',
    points: [
      [x - 0.8, y],
      [x + 0.8, y],
      [x + 1.1, y + 0.6],
      [x - 1.1, y + 0.6],
    ],
  },
  ...range(0, n).map((i): A => ball(x - 0.6 + 0.4 * i, y + 1, 0.18)),
];

/** 3-sinf. Tushuncha darsi: qoldiqli bo'lish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s2',
  conceptId: 'g3-division-remainder',
  locale: 'uz',
  grade: 3,
  plan: {
    title: "Qoldiqli bo'lish",
    objectives: [
      "Sonni qoldiqli bo'la oladi: 23 : 5 = 4 (qoldiq 3)",
      "Qoldiq doim bo'luvchidan kichik ekanini tushuntira oladi",
      "Javobni bo'linuvchi = bo'luvchi · bo'linma + qoldiq tengligi bilan tekshira oladi",
      "Masalada javobni to'g'ri yaxlitlay oladi: qayiqlar uchun yuqoriga, bo'laklar uchun pastga",
      "Bo'linma va qoldiq bo'yicha bo'linuvchini topa oladi",
    ],
    prerequisites: ["Ko'paytirish jadvali", "Qoldiqsiz bo'lish — ko'paytirishga teskari amal"],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: teng bo'lish",
        goal: "Bo'lishni teng taqsimlash va ko'paytirishga teskari amal sifatida yangilash",
        keyPoints: ['12 : 3 = 4, chunki 3 · 4 = 12'],
        exampleIdeas: ['35 : 5 = 7'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Konfetlar teng bo'linmasa",
        goal: "Hamma son ham qoldiqsiz bo'linmasligini ko'rsatish",
        keyPoints: ['23 ta konfet, 5 bola', 'Har biriga 4 tadan, 3 ta ortib qoldi'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Beshtadan guruhlaymiz',
        goal: "Qoldiq 0, 1, 2, 3, 4 bo'lib takrorlanishini kuzatish",
        keyPoints: ['20 : 5 = 4, 21 : 5 = 4 (1), …, 24 : 5 = 4 (4), 25 : 5 = 5'],
        exampleIdeas: ['27 : 4 = 6 (qoldiq 3)'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif va qoldiq qoidasi",
        goal: "Atamalar, asosiy tenglik va nega qoldiq bo'luvchidan kichik",
        keyPoints: [
          "Bo'linuvchi, bo'luvchi, bo'linma, qoldiq",
          "Bo'linuvchi = bo'luvchi · bo'linma + qoldiq",
          "Qoldiq < bo'luvchi",
        ],
        exampleIdeas: ["6 ga bo'lishda qoldiq 6 bo'lmaydi"],
      },
      {
        id: 'method',
        kind: 'method',
        title: "Qoldiqli bo'lish rejasi",
        goal: 'Eng katta mos karralini jadvaldan topish va tekshirish',
        keyPoints: [
          '47 : 6: 6 · 7 = 42 ≤ 47 < 48 = 6 · 8',
          'Bo‘linma 7, qoldiq 5',
          '3 : 5 = 0 (qoldiq 3)',
        ],
        exampleIdeas: ['58 : 9 = 6 (qoldiq 4)'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Hisob → qayiqlar → lenta → bo'linuvchini topish → hafta kunlari",
        keyPoints: [
          '38 : 7',
          '26 bola, qayiqda 4 kishi',
          '50 sm lentadan 8 sm',
          '□ : 7 = 4 (qoldiq 5)',
          '10 kundan keyin',
        ],
        exampleIdeas: ['5 (3)', '7 qayiq', '6 bo‘lak', '33', 'payshanba'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Katta qoldiq, masalada noto'g'ri yaxlitlash, tekshiruvda qoldiqni unutish",
        keyPoints: [
          '23 : 5 = 3 (qoldiq 8) ✗',
          '26 bola → 6 qayiq ✗',
          '5 · 4 = 20 ≠ 23 — «xato» deyish ✗',
        ],
        exampleIdeas: ['29 : 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Qoidalarni jamlash',
        keyPoints: ['a = b · q + r', 'r < b', 'Masalada savolga qarab yaxlitlaymiz'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Bo'lish — teng taqsimlash. $12$ ta olmani $3$ ta bolaga teng bo'lsak, har biriga $4$ tadan tegadi: $12 : 3 = 4$. Bo'lish ko'paytirishga teskari amal: $12 : 3 = 4$, chunki $3 \cdot 4 = 12$.`,
      steps: [
        {
          say: r`Salom, do'stim! Avval eslaylik: bo'lish — bu teng taqsimlash. O'n ikkita olmani uchta bolaga teng bo'lsak, har biriga to'rttadan tegadi. O'n ikki bo'lingan uch — to'rt. Nega? Chunki uch karra to'rt — o'n ikki. Bo'lishni ko'paytirish jadvali bilan topamiz.`,
          board: [
            { type: 'write', text: r`$12 : 3 = 4$, chunki $3 \cdot 4 = 12$`, color: GREEN },
            ...range(0, 3).map((j): A => rect(-5.5 + 4 * j, -2, -2.5 + 4 * j, 2)),
            ...range(0, 3).flatMap((j) => [
              ball(-4.5 + 4 * j, 1),
              ball(-3.5 + 4 * j, 1),
              ball(-4.5 + 4 * j, -1),
              ball(-3.5 + 4 * j, -1),
            ]),
          ],
        },
        {
          say: r`Bo'lishda har bir sonning o'z nomi bor: bo'linayotgan son — bo'linuvchi, nechaga bo'linayotgani — bo'luvchi, natija — bo'linma. O'n ikki — bo'linuvchi, uch — bo'luvchi, to'rt — bo'linma.`,
          board: [
            { type: 'write', text: r`$12$ — bo'linuvchi, $\ 3$ — bo'luvchi, $\ 4$ — bo'linma` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Qani, eslaylik: o'ttiz besh bo'lingan besh nechaga teng? Qaysi son beshga ko'paytirilsa, o'ttiz besh chiqadi?`,
          board: [{ type: 'write', text: r`$35 : 5 = \ ?$`, color: RED }],
          check: {
            question: r`$35 : 5$ nechaga teng?`,
            choices: ['$7$', '$6$', '$40$', '$30$'],
            answerIndex: 0,
            explanation: r`$5 \cdot 7 = 35$, demak $35 : 5 = 7$. ($5 \cdot 6 = 30$; $40 = 35 + 5$ va $30 = 35 - 5$ — bo'lish emas.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Onam $23$ ta konfetni $5$ ta bolaga teng bo'lib bermoqchi. Har biriga nechtadan tegadi?
\end{example}
Har biriga $4$ tadan bersak, $5 \cdot 4 = 20$ ta tarqatiladi va $3$ ta konfet ortib qoladi. Har biriga $5$ tadan berishga esa konfet yetmaydi: $5 \cdot 5 = 25 > 23$. $23$ soni $5$ ga qoldiqsiz bo'linmaydi.`,
      steps: [
        {
          say: r`Onam yigirma uchta konfetni beshta bolaga teng bo'lmoqchi. Har bir likopchaga bittadan qo'yib chiqamiz, keyin yana bittadan… To'rt marta aylanib chiqdik — har bir likopchada to'rttadan. Qolgan uchta konfetni esa beshtaga teng bo'lib bo'lmaydi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$23$ ta konfet, $5$ ta bola`, color: BLUE },
            ...plates(4, 3),
          ],
        },
        {
          say: r`Demak, har biriga to'rttadan tegadi va uchta konfet ortib qoladi. Har biriga beshtadan bermoqchi bo'lsak, yigirma beshta kerak — bizda esa yigirma uchta. Hamma son ham teng bo'linavermas ekan. Bugun shunday bo'lishni — qoldiqli bo'lishni o'rganamiz.`,
          board: [
            { type: 'write', text: r`Har biriga $4$ ta, $\ 3$ ta ortdi`, color: GREEN },
            { type: 'write', text: r`$5 \cdot 5 = 25 > 23$ — yetmaydi`, color: RED },
            { type: 'write', text: "Qoldiqli bo'lish", color: BLUE },
            { type: 'underline', color: BLUE },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Sonlarni $5$ ga bo'lib, ortib qolganlarni yozamiz:
\begin{center}
\begin{tabular}{llll}
$20 : 5 = 4$ & qoldiq $0$ & \qquad $23 : 5 = 4$ & qoldiq $3$ \\
$21 : 5 = 4$ & qoldiq $1$ & \qquad $24 : 5 = 4$ & qoldiq $4$ \\
$22 : 5 = 4$ & qoldiq $2$ & \qquad $25 : 5 = 5$ & qoldiq $0$
\end{tabular}
\end{center}
Qoldiq $0, 1, 2, 3, 4$ bo'lib takrorlanadi va hech qachon $5$ ga yetmaydi: $5$ ta ortsa, yana bitta to'liq guruh tuziladi.`,
      steps: [
        {
          say: r`Konfetlarni beshtadan guruhlaymiz. Doskada to'rtta to'la guruh va uchta ortiqcha konfet. Endi bitta-bitta qo'shib boramiz. Yigirma to'rtta bo'lsa — to'rt guruh va to'rtta ortiqcha. Yigirma beshta bo'lsa-chi? Ortiqchalar beshta bo'ldi — ular yangi guruh bo'lib ketdi! Qoldiq yana nol.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$23 = 5 \cdot 4 + 3$`, color: BLUE },
            ...range(0, 4).map((i): A => rect(-3.7, 4.6 - 1.5 * i, 2.5, 3.4 - 1.5 * i)),
            ...range(0, 4).flatMap((i) =>
              range(0, 5).map((j): A => ball(-3 + 1.2 * j, 4 - 1.5 * i)),
            ),
            ...range(0, 3).map((j): A => ball(-3 + 1.2 * j, -2)),
            { type: 'line', from: [-3.7, -2.8], to: [-0.1, -2.8], color: RED },
          ],
        },
        {
          say: r`Jadval tuzamiz: yigirma — qoldiq nol, yigirma bir — qoldiq bir, yigirma ikki — ikki, yigirma uch — uch, yigirma to'rt — to'rt, yigirma besh — yana nol. Qarang: beshga bo'lganda qoldiq nol, bir, ikki, uch, to'rt bo'lib takrorlanadi va hech qachon beshga yetmaydi.`,
          board: [
            { type: 'write', text: r`$20 : 5 = 4$ (q. $0$), $\ 21 : 5 = 4$ (q. $1$)` },
            { type: 'write', text: r`$22 : 5 = 4$ (q. $2$), $\ 23 : 5 = 4$ (q. $3$)` },
            { type: 'write', text: r`$24 : 5 = 4$ (q. $4$), $\ 25 : 5 = 5$ (q. $0$)` },
            { type: 'write', text: r`Qoldiq: $0, 1, 2, 3, 4$ — beshga yetmaydi`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: yigirma yettini to'rtga bo'ling. To'rtga ko'paytirish jadvalidan yigirma yettidan oshmaydigan eng katta sonni toping.`,
          board: [{ type: 'write', text: r`$27 : 4 = \ ?$`, color: RED }],
          check: {
            question: r`$27 : 4$ nechaga teng?`,
            choices: [
              r`$6$ (qoldiq $3$)`,
              r`$7$ (qoldiq $1$)`,
              r`$6$ (qoldiq $4$)`,
              r`$5$ (qoldiq $7$)`,
            ],
            answerIndex: 0,
            explanation: r`$4 \cdot 6 = 24 \le 27 < 28 = 4 \cdot 7$: bo'linma $6$, qoldiq $27 - 24 = 3$. ($4 \cdot 7 = 28 > 27$; qoldiq $4$ va $7$ — bo'luvchidan kichik emas.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
$23 : 5 = 4$ (qoldiq $3$) yozuvida $23$ — \textbf{bo'linuvchi}, $5$ — \textbf{bo'luvchi}, $4$ — \textbf{to'liqsiz bo'linma}, $3$ — \textbf{qoldiq}.
\end{definition}
\begin{rule}
\[ \text{bo'linuvchi} = \text{bo'luvchi} \cdot \text{bo'linma} + \text{qoldiq}, \qquad \text{qoldiq} < \text{bo'luvchi}. \]
\end{rule}
\textbf{Nega qoldiq bo'luvchidan kichik?} Agar qoldiq bo'luvchiga teng yoki undan katta bo'lsa, ortib qolgan narsalardan yana bitta to'liq guruh tuzish mumkin edi — demak, bo'lish oxiriga yetkazilmagan. Masalan, $6$ ga bo'lishda qoldiq faqat $0, 1, 2, 3, 4, 5$ bo'lishi mumkin. Qoldiq $0$ bo'lsa, son qoldiqsiz bo'linadi.`,
      steps: [
        {
          say: r`Endi nom beramiz. Yigirma uch bo'lingan besh — to'rt, qoldiq uch. Yigirma uch — bo'linuvchi, besh — bo'luvchi, to'rt — to'liqsiz bo'linma, uch — qoldiq. «To'liqsiz» deymiz, chunki bo'lish oxirigacha teng bo'lmadi, nimadir ortib qoldi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$23 : 5 = 4$ (qoldiq $3$)`, color: BLUE },
            { type: 'write', text: r`$23$ — bo'linuvchi, $\ 5$ — bo'luvchi` },
            { type: 'write', text: r`$4$ — to'liqsiz bo'linma, $\ 3$ — qoldiq` },
          ],
        },
        {
          say: r`Eng muhim tenglik: bo'linuvchi teng bo'luvchi karra bo'linma qo'shuv qoldiq. Besh karra to'rt — yigirma, qo'shuv uch — yigirma uch. Ya'ni hamma likopchalardagi konfetlar va ortib qolganlar birga — boshidagi konfetlarning hammasi. Bu tenglik bilan har doim tekshiramiz.`,
          board: [
            {
              type: 'formula',
              latex: r`\text{bo'linuvchi} = \text{bo'luvchi} \cdot \text{bo'linma} + \text{qoldiq}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$5 \cdot 4 + 3 = 23$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi qoida: qoldiq doim bo'luvchidan kichik. Nega? Agar beshta konfet ortib qolsa, yana bittadan tarqatib chiqardik-ku! Demak, bo'lish tugamagan bo'lardi. Shuning uchun beshga bo'lganda qoldiq ko'pi bilan to'rt, oltiga bo'lganda — ko'pi bilan besh bo'ladi.`,
          board: [
            { type: 'write', text: "Qoldiq < bo'luvchi", color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$: 5$ → qoldiq $0, 1, 2, 3, 4$` },
            { type: 'write', text: r`$: 6$ → qoldiq $0, 1, 2, 3, 4, 5$` },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Biror sonni oltiga qoldiqli bo'ldik. Quyidagilardan qaysi biri qoldiq bo'la olmaydi?`,
          board: [{ type: 'write', text: r`$\dots : 6 = \dots$ (qoldiq $?$)`, color: RED }],
          check: {
            question: r`$6$ ga bo'lishda qaysi son qoldiq bo'la olmaydi?`,
            choices: ['$0$', '$3$', '$5$', '$6$'],
            answerIndex: 3,
            explanation: r`Qoldiq bo'luvchidan kichik: $0, 1, 2, 3, 4, 5$ bo'lishi mumkin. $6$ ta ortsa, yana bitta guruh tuziladi — qoldiq $6$ bo'lmaydi.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[Qoldiqli bo'lish rejasi: $a : b$]
\begin{enumerate}
\item Ko'paytirish jadvalidan $b$ ga karrali, $a$ dan katta bo'lmagan eng katta sonni toping.
\item Bo'linma — shu son $b$ ning nechanchi karralisi ekani.
\item Qoldiq — $a$ dan shu sonni ayirganda chiqadigan son.
\item Tekshiring: qoldiq $< b$ va $b \cdot \text{bo'linma} + \text{qoldiq} = a$.
\end{enumerate}
\end{rule}
\begin{example}
$47 : 6$.
\end{example}
\begin{solution}
$6 \cdot 7 = 42 \le 47$, $\ 6 \cdot 8 = 48 > 47$. Bo'linma $7$, qoldiq $47 - 42 = 5 < 6$. Tekshiruv: $6 \cdot 7 + 5 = 47$.
\end{solution}
Bo'linuvchi bo'luvchidan kichik bo'lsa, bo'linma $0$: $\ 3 : 5 = 0$ (qoldiq $3$).`,
      steps: [
        {
          say: r`Endi ish rejasi. Qirq yettini oltiga bo'lamiz. Birinchi qadam: oltiga ko'paytirish jadvalidan qirq yettidan oshmaydigan eng katta sonni topamiz. Olti karra yetti — qirq ikki, olti karra sakkiz — qirq sakkiz, bu esa ko'p. Demak, qirq ikki. Bo'linma — yetti. Qoldiq — qirq yetti ayiruv qirq ikki, besh. Tekshiramiz: besh oltidan kichik, olti karra yetti qo'shuv besh — qirq yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$47 : 6$`, color: BLUE },
            { type: 'write', text: r`$6 \cdot 7 = 42 \le 47$, $\quad 6 \cdot 8 = 48 > 47$` },
            { type: 'write', text: r`Bo'linma $7$, qoldiq $47 - 42 = 5$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $5 < 6$, $\ 6 \cdot 7 + 5 = 47$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Yana bir qiziq hol: uchni beshga bo'lsak-chi? Uchta konfetni beshta bolaga bittadan ham yetkazib bo'lmaydi. Hech kimga tegmaydi — bo'linma nol, uchala konfet ortib qoladi — qoldiq uch. Tekshiruv: besh karra nol qo'shuv uch — uch.`,
          board: [
            { type: 'write', text: r`$3 : 5 = 0$ (qoldiq $3$)`, color: BLUE },
            { type: 'write', text: r`$5 \cdot 0 + 3 = 3$ ✓` },
          ],
        },
        {
          say: r`Endi siz rejani bajaring: ellik sakkizni to'qqizga bo'ling. To'qqizga ko'paytirish jadvalini eslang.`,
          board: [{ type: 'write', text: r`$58 : 9 = \ ?$`, color: RED }],
          check: {
            question: r`$58 : 9$ nechaga teng?`,
            choices: [
              r`$6$ (qoldiq $4$)`,
              r`$5$ (qoldiq $13$)`,
              r`$6$ (qoldiq $3$)`,
              r`$7$ (qoldiq $1$)`,
            ],
            answerIndex: 0,
            explanation: r`$9 \cdot 6 = 54 \le 58 < 63 = 9 \cdot 7$: bo'linma $6$, qoldiq $4$; tekshiruv $9 \cdot 6 + 4 = 58$. ($13 > 9$ — qoldiq katta; $9 \cdot 6 + 3 = 57$; $9 \cdot 7 + 1 = 64$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$38 : 7$.
\end{example}
\begin{solution}
$7 \cdot 5 = 35 \le 38 < 42$: $\ 38 : 7 = 5$ (qoldiq $3$).
\end{solution}
\begin{example}
Ko'lda sayr qilish uchun $26$ bola keldi. Har bir qayiqqa $4$ kishi sig'adi. Hamma bola sayr qilishi uchun kamida nechta qayiq kerak?
\end{example}
\begin{solution}
$26 : 4 = 6$ (qoldiq $2$). $6$ ta qayiq to'ladi, qolgan $2$ bola uchun yana bitta qayiq kerak: $7$ ta qayiq.
\end{solution}
\begin{example}
$50$ sm lentadan $8$ sm li bo'laklar qirqildi. Nechta bo'lak chiqdi?
\end{example}
\begin{solution}
$50 : 8 = 6$ (qoldiq $2$). $2$ sm lentadan $8$ sm li bo'lak chiqmaydi: $6$ ta bo'lak.
\end{solution}
\begin{example}
Qaysi sonni $7$ ga bo'lganda bo'linma $4$, qoldiq $5$ chiqadi?
\end{example}
\begin{solution}
$7 \cdot 4 + 5 = 33$.
\end{solution}
\begin{example}
Bugun dushanba. $10$ kundan keyin haftaning qaysi kuni bo'ladi?
\end{example}
\begin{solution}
Haftada $7$ kun: $10 : 7 = 1$ (qoldiq $3$). Bir to'liq haftadan keyin yana dushanba, keyin yana $3$ kun: seshanba, chorshanba, payshanba. Javob: payshanba.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: o'ttiz sakkiz bo'lingan yetti. Yetti karra besh — o'ttiz besh, yetti karra olti — qirq ikki, bu ko'p. Bo'linma besh, qoldiq — o'ttiz sakkiz ayiruv o'ttiz besh, uch. Uch yettidan kichik — hammasi joyida.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $38 : 7 = 5$ (qoldiq $3$)`, color: GREEN },
            { type: 'write', text: r`$7 \cdot 5 + 3 = 38$ ✓` },
          ],
        },
        {
          say: r`Ikkinchisi: ko'lga yigirma oltita bola keldi, har bir qayiqqa to'rt kishi sig'adi. Hamma bola sayr qilishi uchun kamida nechta qayiq kerak? Bo'lib ko'ring — va qoldiqdagi bolalarni qirg'oqda qoldirib ketmang!`,
          board: [
            { type: 'write', text: r`2) $26$ bola, qayiqda $4$ kishi`, color: BLUE },
            ...boat(-5.4, 1, 4),
            ...boat(-1.8, 1, 4),
            ...boat(1.8, 1, 4),
            ...boat(5.4, 1, 4),
            ...boat(-3.6, -3, 4),
            ...boat(0, -3, 4),
            ...boat(3.6, -3, 2),
          ],
          check: {
            question: 'Kamida nechta qayiq kerak?',
            choices: ['$7$', '$6$', '$2$', '$8$'],
            answerIndex: 0,
            explanation: r`$26 : 4 = 6$ (qoldiq $2$): $6$ ta qayiq to'ladi, qolgan $2$ bola uchun yettinchi qayiq kerak. ($6$ ta qayiqda $2$ bola qirg'oqda qoladi; $2$ — qoldiq; $8$ — ortiqcha.)`,
          },
        },
        {
          say: r`Uchinchisi: ellik santimetrli lentadan sakkiz santimetrli bo'laklar qirqamiz. Nechta bo'lak chiqadi? Bu safar qoldiq bilan nima qilamiz — u ham bo'lak bo'la oladimi?`,
          board: [
            { type: 'write', text: r`3) $50$ sm lenta, bo'lak $8$ sm`, color: BLUE },
            { type: 'line', from: [-7.5, 0], to: [7.5, 0], color: BLUE },
            ...range(1, 7).map(
              (k): A => ({
                type: 'line',
                from: [-7.5 + 2.4 * k, 0.6],
                to: [-7.5 + 2.4 * k, -0.6],
                color: RED,
              }),
            ),
            { type: 'point', at: [6.2, -1.5], label: '2 sm' },
          ],
          check: {
            question: 'Nechta $8$ sm li bo‘lak chiqadi?',
            choices: ['$6$', '$7$', '$2$', '$42$'],
            answerIndex: 0,
            explanation: r`$50 : 8 = 6$ (qoldiq $2$). Qolgan $2$ sm dan $8$ sm li bo'lak chiqmaydi, shuning uchun $6$ ta. ($7$ ta bo'lakka $56$ sm kerak; $2$ — qoldiq; $42 = 50 - 8$.)`,
          },
        },
        {
          say: r`To'rtinchisi — teskari masala. Bir sonni yettiga bo'lishdi: bo'linma to'rt, qoldiq besh chiqdi. Qaysi son bo'lingan? Asosiy tenglikni eslang!`,
          board: [
            { type: 'write', text: r`4) $\square : 7 = 4$ (qoldiq $5$)`, color: BLUE },
            { type: 'write', text: r`$\square = 7 \cdot 4 + 5$` },
          ],
          check: {
            question: 'Qaysi son bo‘lingan?',
            choices: ['$33$', '$28$', '$16$', '$39$'],
            answerIndex: 0,
            explanation: r`$7 \cdot 4 + 5 = 28 + 5 = 33$; tekshiruv: $33 : 7 = 4$ (qoldiq $5$). ($28$ — qoldiq unutilgan; $16 = 7 + 4 + 5$; $39 = 7 \cdot 5 + 4$ — bo'linma va qoldiq almashgan.)`,
          },
        },
        {
          say: r`Va qiziq masala. Bugun dushanba. O'n kundan keyin haftaning qaysi kuni bo'ladi? Haftada yetti kun bor: yetti kundan keyin yana dushanba bo'ladi. O'nni yettiga qoldiqli bo'ling va qoldiq kunni sanang.`,
          board: [
            { type: 'write', text: r`5) Bugun dushanba, $10$ kundan keyin?`, color: BLUE },
            { type: 'write', text: r`$10 : 7 = 1$ (qoldiq $3$)` },
          ],
          check: {
            question: '10 kundan keyin haftaning qaysi kuni?',
            choices: ['Payshanba', 'Chorshanba', 'Juma', 'Dushanba'],
            answerIndex: 0,
            explanation: r`Bir hafta ($7$ kun) o'tib yana dushanba; qolgan $3$ kun: seshanba, chorshanba, payshanba. (Chorshanba — $2$ kun sanalgan; juma — $4$ kun; dushanba — qoldiq unutilgan.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Qoldiq bo'luvchidan katta: «$23 : 5 = 3$ (qoldiq $8$)» — \emph{noto'g'ri}, chunki $8 > 5$: sakkizta ortiqchadan yana bitta guruh chiqadi. To'g'ri: $4$ (qoldiq $3$).
\end{remark}
\begin{remark}[2-xato]
Masalada noto'g'ri yaxlitlash: $26$ bola, qayiqda $4$ kishi — «$6$ ta qayiq» \emph{noto'g'ri}, $2$ bola qirg'oqda qoladi. Savolga qarab o'ylaymiz: hammani joylash kerak bo'lsa — bittaga ko'paytiramiz, «nechta to'liq bo'lak chiqadi» deyilsa — qoldiqni tashlab yuboramiz.
\end{remark}
\begin{remark}[3-xato]
Tekshiruvda qoldiqni unutish: «$5 \cdot 4 = 20$, $20 \ne 23$, demak xato» — \emph{noto'g'ri} xulosa. Qoldiqni qo'shish kerak: $5 \cdot 4 + 3 = 23$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — juda katta qoldiq: yigirma uch bo'lingan besh — uch, qoldiq sakkiz. Sakkiz beshdan katta! Sakkizta ortiqcha konfetdan yana bittadan tarqatish mumkin edi. Ikkinchisi — tekshiruvda qoldiqni unutish: besh karra to'rt — yigirma, yigirma uch emas, demak xato deyishadi. Yo'q, qoldiqni qo'shish kerak: yigirma qo'shuv uch — yigirma uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$23 : 5 = 3$ (qoldiq $8$) ✗ $\quad 8 > 5$`, color: RED },
            { type: 'write', text: r`To'g'ri: $4$ (qoldiq $3$)`, color: GREEN },
            {
              type: 'write',
              text: r`Tekshiruv: $5 \cdot 4 + 3 = 23$ — qoldiqni qo'shamiz!`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — masalada qoldiqni o'ylamasdan tashlab yuborish. Yigirma olti bolaga oltita qayiq desak, ikkita bola qirg'oqda yig'lab qoladi! Har doim savolga qarang. Hammani joylash kerak bo'lsa — yana bitta qo'shamiz. «Nechta to'liq bo'lak chiqadi» deyilsa — qoldiqni tashlaymiz, xuddi lentadagidek.`,
          board: [
            { type: 'write', text: r`$26$ bola → $6$ qayiq ✗`, color: RED },
            { type: 'write', text: r`Hammani joylash → $6 + 1 = 7$ ✓`, color: GREEN },
            { type: 'write', text: r`To'liq bo'laklar → qoldiq tashlanadi`, color: BLUE },
          ],
        },
        {
          say: r`Siz hakam bo'ling. Yigirma to'qqizni to'rtga bo'lishdi. To'rtta javobdan qaysi biri to'g'ri? Ikkala qoida bilan tekshiring: qoldiq kichikmi va tenglik bajariladimi?`,
          board: [{ type: 'write', text: r`$29 : 4$ — qaysi javob to'g'ri?`, color: RED }],
          check: {
            question: r`$29 : 4$ uchun qaysi javob to'g'ri?`,
            choices: [
              r`$7$ (qoldiq $1$)`,
              r`$6$ (qoldiq $5$)`,
              r`$7$ (qoldiq $3$)`,
              r`$8$ (qoldiq $3$)`,
            ],
            answerIndex: 0,
            explanation: r`$4 \cdot 7 + 1 = 29$ va $1 < 4$ ✓. $6$ (qoldiq $5$): $5 > 4$ — qoldiq katta. $4 \cdot 7 + 3 = 31 \ne 29$; $\ 4 \cdot 8 + 3 = 35 \ne 29$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a : b = q$ (qoldiq $r$) $\iff a = b \cdot q + r$, bunda $r < b$.
\item Bo'linmani topish: $b$ ga karrali, $a$ dan oshmaydigan eng katta son.
\item Tekshiruv: qoldiq bo'luvchidan kichikmi, tenglik bajariladimi?
\item Masalada savolga qarab: hammani joylash — bittaga ko'paytiramiz, to'liq bo'laklar — qoldiqni tashlaymiz.
\end{itemize}
\textbf{Keyingi mavzular:} ikki xonali sonni bir xonali songa bo'lish; keyinroq — bo'linish belgilari.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Qoldiqli bo'lishda bo'luvchiga karrali, bo'linuvchidan oshmaydigan eng katta sonni topamiz. Bo'linuvchi teng bo'luvchi karra bo'linma qo'shuv qoldiq. Qoldiq doim bo'luvchidan kichik. Masalada esa savolga qarab, qoldiq bilan nima qilishni hal qilamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`\text{bo'linuvchi} = \text{bo'luvchi} \cdot \text{bo'linma} + \text{qoldiq}`,
            },
            { type: 'write', text: "Qoldiq < bo'luvchi", color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'Masalada — savolga qarab yaxlitlaymiz', color: GREEN },
          ],
        },
        {
          say: r`Qoldiqli bo'lish hayotda har kuni uchraydi: avtobuslarga joylashish, pullarni bo'lish, hafta kunlarini sanash. Keyingi darslarda katta sonlarni bo'lishni o'rganamiz — u ham shu rejaga tayanadi. Barakalla!`,
          board: [{ type: 'write', text: "Keyingi: ikki xonali sonni bo'lish", color: GRAY }],
        },
      ],
    },
  ],
};
