import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
type P = [number, number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const round = (v: number) => Math.round(v * 100) / 100;
/** the point at angle a (degrees, counter-clockwise from the x-axis) and distance d from (cx, cy) */
const polar = (a: number, d: number, cx: number, cy: number): P => [
  round(cx + d * Math.cos((a * Math.PI) / 180)),
  round(cy + d * Math.sin((a * Math.PI) / 180)),
];
/** A clock face showing h:m — short blue hour hand, long red minute hand. */
const clock = (h: number, m: number, cx = 0, cy = 0, R = 4.5): A[] => [
  { type: 'circle', center: [cx, cy], r: R },
  ...range(1, 13).map(
    (n): A => ({ type: 'point', at: polar(90 - 30 * n, 0.78 * R, cx, cy), label: String(n) }),
  ),
  { type: 'line', from: [cx, cy], to: polar(90 - 6 * m, 0.85 * R, cx, cy), color: RED },
  {
    type: 'line',
    from: [cx, cy],
    to: polar(90 - 30 * ((h % 12) + m / 60), 0.5 * R, cx, cy),
    color: BLUE,
  },
];
/** a time line: marks at the given x positions with labels, and roofs between neighbours */
const timeline = (marks: [number, string][], spans: [number, number, string, string][]): A[] => [
  { type: 'line', from: [-7.5, -2], to: [7.5, -2] },
  ...marks.map(([x, l]): A => ({ type: 'point', at: [x, -2], label: l })),
  ...spans.flatMap(([a, b, l, c]): A[] => [
    { type: 'line', from: [a, -1.4], to: [(a + b) / 2, 0.4], color: c },
    { type: 'line', from: [(a + b) / 2, 0.4], to: [b, -1.4], color: c },
    { type: 'point', at: [(a + b) / 2 - 0.6, 1.2], label: l },
  ]),
];

/** 2-sinf. Tushuncha darsi: vaqt va soat — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s3',
  conceptId: 'g2-time',
  locale: 'uz',
  grade: 2,
  plan: {
    title: 'Vaqt va soat',
    objectives: [
      'Soat millarini farqlay oladi: qisqa mil — soat, uzun mil — minut',
      "Soatdagi vaqtni 5 minut aniqligida o'qiy va yoza oladi: 7:15, 4:30",
      '1 soat = 60 minut ekanini biladi va tushuntira oladi',
      "Ikki vaqt orasida qancha vaqt o'tganini hisoblay oladi",
      'Soat va minutlarni almashtira oladi: 1 soat 15 minut = 75 minut',
    ],
    prerequisites: ['5 talab sanash: 5, 10, 15, …, 60', '100 ichida qo‘shish va ayirish'],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: soat siferblati',
        goal: "Siferblat, ikki mil va to'liq soatlarni yangilash",
        keyPoints: ['12 ta son, ikki mil', 'Uzun mil 12 da — «roppa-rosa»'],
        exampleIdeas: ['3:00', '7:00', '9:00'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'To‘garakka kechikmaslik uchun',
        goal: "Faqat to'liq soatni bilish yetmasligini ko'rsatish",
        keyPoints: ['To‘garak 4:30 da boshlanadi', 'Avtobus 7:15 da jo‘naydi'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Uzun mil qanday yuradi?',
        goal: "Uzun milning har bir sonda 5 minut o'tishini va qisqa milning sekin yurishini kashf qilish",
        keyPoints: [
          '5, 10, 15, …, 60',
          '6 da — 30 minut (yarim)',
          '4:30 da qisqa mil 4 va 5 orasida',
        ],
        exampleIdeas: ['Uzun mil 3 da — 15 minut'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Qoida: soat qanday o‘qiladi',
        goal: "1 soat = 60 minut va vaqtni o'qish qoidasi",
        keyPoints: [
          '1 soat = 60 minut, chunki 12 · 5 = 60',
          "Qisqa mil — o'tgan soat, uzun mil — minut (son · 5)",
          'Yozuv: 7:15',
          '1 sutka = 24 soat',
        ],
        exampleIdeas: ['7:15', '2:45', '10:20'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qancha vaqt o‘tdi?',
        goal: "Ikki vaqt orasidagi vaqtni to'liq soatlar orqali hisoblash",
        keyPoints: [
          "Avval to'liq soatgacha, keyin to'liq soatlar",
          '10:30 → 12:00 = 1 soat 30 minut',
        ],
        exampleIdeas: ['4:10 → 4:40'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "O'qish → dars tugashi → poyezd yo'li → almashtirish → avtobuslar jadvali",
        keyPoints: ['6:30', '8:00 + 45 minut', '9:20 → 11:50', '1 soat 15 minut', 'Har 20 minutda'],
        exampleIdeas: ['8:45', '2 soat 30 minut', '75 minut', '4 ta avtobus'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Millarni adashtirish, 5 ga ko'paytirmaslik, qisqa milni keyingi songa yaxlitlash",
        keyPoints: [
          'Uzun milni soat deb o‘qish',
          'Uzun mil 4 da — «4 minut» ✗',
          '2:45 ni 3:45 deb o‘qish ✗',
          '1 soat = 100 minut ✗',
        ],
        exampleIdeas: ['5:50 da qisqa mil qayerda?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          'Qisqa mil — soat, uzun mil — minut',
          '1 soat = 60 minut',
          'Har bir son — 5 minut',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Soat siferblatida $1$ dan $12$ gacha sonlar bor. Soatning ikkita mili bor: \textbf{qisqa mil} soatni, \textbf{uzun mil} minutni ko'rsatadi. Uzun mil $12$ da tursa, vaqt «roppa-rosa»: masalan, qisqa mil $3$ da bo'lsa — soat roppa-rosa uch, $3{:}00$.`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun soat bilan do'stlashamiz. Doskaga qarang: bu soat siferblati. Unda birdan o'n ikkigacha sonlar aylana bo'ylab joylashgan. Ikkita mil bor: qisqa ko'k mil soatni ko'rsatadi, uzun qizil mil esa minutni.`,
          board: [
            { type: 'write', text: 'Qisqa mil — soat', color: BLUE },
            { type: 'write', text: 'Uzun mil — minut', color: RED },
            ...clock(3, 0),
          ],
        },
        {
          say: r`Uzun mil o'n ikkida tursa, vaqt roppa-rosa bo'ladi. Chapdagi soatda qisqa mil uchda — soat roppa-rosa uch. O'ngdagisida qisqa mil yettida — soat roppa-rosa yetti. Biz buni uch, ikki nuqta, nol nol deb yozamiz.`,
          board: [
            { type: 'write', text: r`$3{:}00$ va $7{:}00$`, color: GREEN },
            { type: 'write', text: 'Uzun mil 12 da — roppa-rosa' },
            ...clock(3, 0, -4, 0, 3.3),
            ...clock(7, 0, 4, 0, 3.3),
          ],
        },
        {
          say: r`Qani, ayting-chi: bu soat nechani ko'rsatyapti? Avval qisqa milni, keyin uzun milni toping.`,
          board: [{ type: 'write', text: 'Soat necha?', color: RED }, ...clock(9, 0)],
          check: {
            question: 'Soat nechani ko‘rsatyapti?',
            choices: [r`$9{:}00$`, r`$12{:}45$`, r`$3{:}00$`, r`$12{:}09$`],
            answerIndex: 0,
            explanation: r`Qisqa mil $9$ da, uzun mil $12$ da — roppa-rosa $9{:}00$. ($12{:}45$ — millar adashtirilgan; $3{:}00$ — soat teskari o'qilgan; $12{:}09$ — millar ham adashgan, minut ham noto'g'ri.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bobur shaxmat to'garagiga boradi. To'garak soat $4{:}30$ da boshlanadi. Soatga qarab, qachon chiqish kerakligini qanday bilamiz?
\end{example}
Kundalik hayotda vaqt ko'pincha roppa-rosa bo'lmaydi: avtobus $7{:}15$ da jo'naydi, dars $8{:}30$ da boshlanadi. Buning uchun uzun milni o'qishni o'rganamiz.`,
      steps: [
        {
          say: r`Bobur shaxmat to'garagiga qatnaydi. Murabbiy aytdi: «Mashg'ulot to'rt yarimda boshlanadi». Bobur soatga qaradi — uzun mil o'n ikkida emas, boshqa joyda turibdi. Hozir necha bo'ldi? Kechikib qolmaydimi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`To'garak: $4{:}30$ da`, color: BLUE },
            { type: 'write', text: 'Uzun mil 12 da emas — necha bo‘ldi?' },
            ...clock(4, 10),
          ],
        },
        {
          say: r`Hayotda vaqt ko'pincha roppa-rosa bo'lmaydi: avtobus yettidan o'n besh minut o'tganda jo'naydi, dars sakkiz yarimda boshlanadi. Shuning uchun bugun uzun milni o'qishni va qancha vaqt o'tganini hisoblashni o'rganamiz.`,
          board: [
            { type: 'write', text: r`Avtobus: $7{:}15$, dars: $8{:}30$` },
            { type: 'write', text: 'Uzun milni o‘qishni o‘rganamiz!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Uzun mil bir soatda to'liq aylanib chiqadi. U bir sondan keyingi songacha $5$ minutda yuradi. Shuning uchun minutlarni beshlab sanaymiz:
\[ 1 \to 5, \quad 2 \to 10, \quad 3 \to 15, \quad 6 \to 30, \quad 9 \to 45, \quad 12 \to 60. \]
Uzun mil $6$ da — yarim soat o'tdi. Bu paytda qisqa mil ham yurib, ikki son o'rtasida turadi: $4{:}30$ da u $4$ va $5$ orasida.`,
      steps: [
        {
          say: r`Keling, uzun milni kuzatamiz. U o'n ikkidan bir raqamiga yetguncha besh minut o'tadi. Ikkiga yetsa — o'n minut, uchga — o'n besh. Beshlab sanaymiz: besh, o'n, o'n besh, yigirma, yigirma besh, o'ttiz… va yana o'n ikkiga qaytganda — oltmish minut. Bu bir soat!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Har bir son — 5 minut', color: RED },
            { type: 'write', text: r`$5, 10, 15, 20, \dots, 60$` },
            { type: 'circle', center: [0, 0], r: 4 },
            ...range(1, 13).map(
              (n): A => ({ type: 'point', at: polar(90 - 30 * n, 3.1, 0, 0), label: String(n) }),
            ),
            ...range(1, 13).map(
              (n): A => ({
                type: 'point',
                at: polar(90 - 30 * n, 5.5, 0, 0),
                label: String(5 * n),
              }),
            ),
          ],
        },
        {
          say: r`Endi Boburning soatiga qaytamiz. To'rt yarimda uzun mil oltida turadi — beshlab sanasak, o'ttiz minut. Bu soatning yarmi. Qisqa milga qarang: u ham sekin yurgan, endi to'rt bilan besh o'rtasida. Soat to'rtdan o'ttiz minut o'tdi — to'rt yarim.`,
          board: [
            { type: 'write', text: r`$4{:}30$ — to'rt yarim`, color: GREEN },
            { type: 'write', text: 'Uzun mil 6 da — 30 minut' },
            { type: 'write', text: 'Qisqa mil 4 va 5 orasida', color: BLUE },
            ...clock(4, 30),
          ],
        },
        {
          say: r`Endi o'zingiz sanang: uzun mil uchda turibdi. O'n ikkidan buyon necha minut o'tdi?`,
          board: [
            { type: 'write', text: 'Uzun mil 3 da — necha minut?', color: RED },
            ...clock(7, 15),
          ],
          check: {
            question: 'Uzun mil $3$ da turibdi. Necha minut o‘tdi?',
            choices: ['$3$', '$15$', '$30$', '$20$'],
            answerIndex: 1,
            explanation: r`Beshlab sanaymiz: $5, 10, 15$ — uchta son, $15$ minut ($3 \cdot 5 = 15$). $3$ — bu son o'zi, minut emas; $30$ — mil $6$ da bo'lardi; $20$ — mil $4$ da bo'lardi.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
$1$ soat $= 60$ minut. $\quad 1$ sutka $= 24$ soat.
\end{rule}
\textbf{Nega $60$?} Siferblat $12$ ta teng bo'lakka bo'lingan, uzun mil har bir bo'lakni $5$ minutda o'tadi: $12 \cdot 5 = 60$.
\begin{rule}[Vaqtni o'qish]
\begin{enumerate}
\item Qisqa milga qaraymiz: u turgan son yoki undan \emph{oldingi} son — o'tgan soat.
\item Uzun milga qaraymiz: u turgan sonni $5$ ga ko'paytiramiz — o'tgan minutlar.
\item Yozamiz: soat, ikki nuqta, minut. Masalan, $7{:}15$ — «yettidan o'n besh minut o'tdi».
\end{enumerate}
\end{rule}
$2{:}45$ da qisqa mil $3$ ga juda yaqin, lekin hali yetmagan — soat hali $2$. «Uchga o'n besh minut qoldi» deb ham aytiladi.`,
      steps: [
        {
          say: r`Endi qoidani aytamiz. Bir soatda oltmish minut bor. Nega oltmish? Siferblatda o'n ikkita bo'lak, uzun mil har birini besh minutda o'tadi: o'n ikki karra besh — oltmish. Bir sutka — yigirma to'rt soat: qisqa mil kunduzi bir marta, kechasi yana bir marta aylanadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1$ soat $= 60$ minut`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`Chunki $12 \cdot 5 = 60$` },
            { type: 'write', text: r`$1$ sutka $= 24$ soat` },
          ],
        },
        {
          say: r`Vaqtni o'qish qoidasi. Birinchi, qisqa milga qaraymiz: u turgan son yoki o'zidan oldingi son — bu soat. Ikkinchi, uzun milga qaraymiz: u turgan sonni beshga ko'paytiramiz — bu minut. Uchinchi, yozamiz: soat, ikki nuqta, minut. Bu soatda: qisqa mil yetti bilan sakkiz orasida — yetti. Uzun mil uchda — o'n besh. Yettidan o'n besh minut o'tdi.`,
          board: [
            { type: 'write', text: "1) Qisqa mil → soat (o'tgan son)", color: BLUE },
            { type: 'write', text: '2) Uzun mil → son · 5 minut', color: RED },
            { type: 'write', text: r`3) $7{:}15$`, color: GREEN },
            ...clock(7, 15),
          ],
        },
        {
          say: r`Endi qiyinrog'i. Bu soatda qisqa mil uchga juda yaqin, lekin hali yetib bormagan. Demak, soat hali ikki! Uzun mil to'qqizda — to'qqiz karra besh, qirq besh minut. Soat ikkidan qirq besh minut o'tdi. Buni «uchga o'n besh minut qoldi» deb ham aytishadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2{:}45$`, color: GREEN },
            { type: 'write', text: 'Qisqa mil 3 ga yetmagan — hali 2', color: BLUE },
            { type: 'write', text: '«Uchga 15 minut qoldi»' },
            ...clock(2, 45),
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Bu soat nechani ko'rsatyapti? Qoidaning uchala qadamini bajaring.`,
          board: [{ type: 'write', text: 'Soat necha?', color: RED }, ...clock(10, 20)],
          check: {
            question: 'Soat nechani ko‘rsatyapti?',
            choices: [r`$10{:}20$`, r`$4{:}50$`, r`$10{:}04$`, r`$11{:}20$`],
            answerIndex: 0,
            explanation: r`Qisqa mil $10$ va $11$ orasida — $10$ soat; uzun mil $4$ da — $4 \cdot 5 = 20$ minut: $10{:}20$. ($4{:}50$ — millar adashtirilgan; $10{:}04$ — $5$ ga ko'paytirilmagan; $11{:}20$ — qisqa mil keyingi songa yaxlitlangan.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[Qancha vaqt o'tdi?]
Boshlanish vaqtidan avval eng yaqin to'liq soatgacha sanaymiz, keyin to'liq soatlarni, oxirida qolgan minutlarni qo'shamiz.
\end{rule}
\begin{example}
Sayohat $10{:}30$ da boshlanib, $12{:}00$ da tugadi. U qancha davom etdi?
\end{example}
\begin{solution}
$10{:}30 \to 11{:}00$ — $30$ minut; $\ 11{:}00 \to 12{:}00$ — $1$ soat. Jami $1$ soat $30$ minut.
\end{solution}
Agar ikkala vaqt bir soat ichida bo'lsa, faqat minutlarni ayiramiz: $4{:}10 \to 4{:}40$ — $40 - 10 = 30$ minut.`,
      steps: [
        {
          say: r`Endi muhim savol: qancha vaqt o'tdi? Usul shunday: boshlanish vaqtidan eng yaqin to'liq soatgacha sanaymiz, keyin to'liq soatlarni sanaymiz, oxirida qolgan minutlarni qo'shamiz. Xuddi yo'lda bekatma-bekat yurgandek.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qancha vaqt o‘tdi?', color: BLUE },
            { type: 'write', text: "1) To'liq soatgacha" },
            { type: 'write', text: "2) To'liq soatlar" },
            { type: 'write', text: '3) Qolgan minutlar' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: hayvonot bog'iga sayohat o'n yarimda boshlanib, o'n ikkida tugadi. O'n yarimdan o'n birgacha — o'ttiz minut. O'n birdan o'n ikkigacha — bir soat. Jami bir soat o'ttiz minut.`,
          board: [
            { type: 'write', text: r`$10{:}30 \to 12{:}00$`, color: BLUE },
            { type: 'write', text: r`$30$ minut $+ \ 1$ soat $= 1$ soat $30$ minut`, color: GREEN },
            ...timeline(
              [
                [-6, '10:30'],
                [-1.5, '11:00'],
                [6, '12:00'],
              ],
              [
                [-6, -1.5, '30 min', RED],
                [-1.5, 6, '1 soat', BLUE],
              ],
            ),
          ],
        },
        {
          say: r`Endi siz. Multfilm to'rtdan o'n minut o'tganda boshlanib, to'rtdan qirq minut o'tganda tugadi. Ikkala vaqt ham bir soat ichida. Multfilm necha minut davom etdi?`,
          board: [{ type: 'write', text: r`$4{:}10 \to 4{:}40$ — necha minut?`, color: RED }],
          check: {
            question: 'Multfilm necha minut davom etdi?',
            choices: ['$30$', '$40$', '$50$', '$10$'],
            answerIndex: 0,
            explanation: r`Soat bir xil ($4$), minutlarni ayiramiz: $40 - 10 = 30$ minut. ($50 = 40 + 10$ — qo'shib yuborilgan; $40$ va $10$ — bu tugash va boshlanish minutlari.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Dilshod uyg'onganda soat millari rasmdagidek edi: qisqa mil $6$ va $7$ orasida, uzun mil $6$ da. Dilshod soat nechada uyg'ongan?
\end{example}
\begin{solution}
$6{:}30$ — olti yarim.
\end{solution}
\begin{example}
Dars $8{:}00$ da boshlanadi va $45$ minut davom etadi. Dars qachon tugaydi?
\end{example}
\begin{solution}
$8{:}00 + 45$ minut $= 8{:}45$.
\end{solution}
\begin{example}
Poyezd $9{:}20$ da jo'nab, $11{:}50$ da yetib keldi. U yo'lda qancha vaqt bo'ldi?
\end{example}
\begin{solution}
$9{:}20 \to 11{:}20$ — $2$ soat; $\ 11{:}20 \to 11{:}50$ — $30$ minut. Jami $2$ soat $30$ minut.
\end{solution}
\begin{example}
$1$ soat $15$ minut necha minut bo'ladi?
\end{example}
\begin{solution}
$60 + 15 = 75$ minut.
\end{solution}
\begin{example}
Bekatdan avtobus har $20$ minutda jo'naydi. Birinchisi $7{:}00$ da jo'nadi. $7{:}00$ dan $8{:}00$ gacha ($8{:}00$ ham kiradi) nechta avtobus jo'naydi?
\end{example}
\begin{solution}
$7{:}00$, $7{:}20$, $7{:}40$, $8{:}00$ — $4$ ta avtobus.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi: Dilshod uyg'onganda soat mana bunday edi. Qisqa mil olti bilan yetti orasida — demak, olti. Uzun mil oltida — o'ttiz minut. Dilshod olti yarimda uyg'ongan. Barvaqt turibdi, barakalla!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $6{:}30$ — olti yarim`, color: GREEN },
            ...clock(6, 30),
          ],
        },
        {
          say: r`Ikkinchisi: dars soat sakkizda boshlanadi va qirq besh minut davom etadi. Dars qachon tugaydi? Uzun mil o'n ikkidan qirq besh minut yursa, qaysi songa keladi?`,
          board: [{ type: 'write', text: r`2) $8{:}00$ + $45$ minut $= \ ?$`, color: BLUE }],
          check: {
            question: 'Dars soat nechada tugaydi?',
            choices: [r`$8{:}45$`, r`$9{:}45$`, r`$8{:}04$`, r`$12{:}45$`],
            answerIndex: 0,
            explanation: r`Soat o'zgarmaydi, chunki $45 < 60$: $8{:}45$. ($9{:}45$ — ortiqcha soat qo'shilgan; $8{:}04$ — $45$ minut emas; $12{:}45$ — $8 + 4$ qo'shib yuborilgan.)`,
          },
        },
        {
          say: r`Uchinchisi: poyezd to'qqizdan yigirma minut o'tganda jo'nab, o'n birdan ellik minut o'tganda yetib keldi. To'qqiz yigirmadan o'n bir yigirmagacha — ikki soat. Yana o'n bir yigirmadan o'n bir ellikkacha — necha minut? Jamini toping.`,
          board: [
            { type: 'write', text: r`3) $9{:}20 \to 11{:}50$`, color: BLUE },
            ...timeline(
              [
                [-6, '9:20'],
                [3, '11:20'],
                [6.5, '11:50'],
              ],
              [
                [-6, 3, '2 soat', BLUE],
                [3, 6.5, '?', RED],
              ],
            ),
          ],
          check: {
            question: 'Poyezd yo‘lda qancha vaqt bo‘ldi?',
            choices: ['2 soat 30 minut', '1 soat 30 minut', '2 soat 70 minut', '3 soat 30 minut'],
            answerIndex: 0,
            explanation: r`$9{:}20 \to 11{:}20$ — $2$ soat, $\ 11{:}20 \to 11{:}50$ — $50 - 20 = 30$ minut. ($70 = 50 + 20$ — minutlar qo'shib yuborilgan; $1$ va $3$ soat — soatlar noto'g'ri sanalgan.)`,
          },
        },
        {
          say: r`To'rtinchisi: bir soat o'n besh minut — bu necha minut? Bir soatda nechta minut borligini eslang.`,
          board: [{ type: 'write', text: r`4) $1$ soat $15$ minut $= \ ?$ minut`, color: BLUE }],
          check: {
            question: r`$1$ soat $15$ minut necha minut?`,
            choices: ['$75$', '$115$', '$65$', '$16$'],
            answerIndex: 0,
            explanation: r`$1$ soat $= 60$ minut: $60 + 15 = 75$. ($115$ — soat $100$ minut deb olingan; $65 = 50 + 15$; $16 = 1 + 15$ — soat minutga aylantirilmagan.)`,
          },
        },
        {
          say: r`Va qiziq masala. Bekatdan avtobus har yigirma minutda jo'naydi. Birinchisi roppa-rosa yettida ketdi. Yettidan sakkizgacha, sakkizning o'zini ham qo'shib, nechta avtobus jo'naydi? Hammasini ketma-ket yozib chiqing.`,
          board: [
            { type: 'write', text: r`5) Har $20$ minutda, birinchisi $7{:}00$ da`, color: BLUE },
            { type: 'write', text: r`$7{:}00, \ 7{:}20, \ \dots$` },
          ],
          check: {
            question: r`$7{:}00$ dan $8{:}00$ gacha (ikkalasi ham kiradi) nechta avtobus jo'naydi?`,
            choices: ['$4$', '$3$', '$20$', '$60$'],
            answerIndex: 0,
            explanation: r`$7{:}00$, $7{:}20$, $7{:}40$, $8{:}00$ — $4$ ta. ($3$ — bu oraliqlar soni, bitta avtobus sanalmay qolgan; $20$ va $60$ — minutlar, avtobuslar soni emas.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Millarni adashtirish: uzun milni soat deb o'qish. Uzun mil — minut, qisqa mil — soat!
\end{remark}
\begin{remark}[2-xato]
Uzun mil turgan sonni $5$ ga ko'paytirmaslik: mil $4$ da — «$4$ minut» \emph{noto'g'ri}, $4 \cdot 5 = 20$ minut.
\end{remark}
\begin{remark}[3-xato]
Qisqa milni keyingi songa yaxlitlash: $2{:}45$ da qisqa mil $3$ ga yaqin, lekin soat hali $2$. «$3{:}45$» \emph{noto'g'ri}.
\end{remark}
\begin{remark}[4-xato]
«$1$ soat $= 100$ minut» — \emph{noto'g'ri}. $1$ soat $= 60$ minut.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — millarni adashtirish: uzun milni soat deb o'qish. Esda tuting: uzun mil — minut, qisqa mil — soat. Ikkinchisi — uzun mil to'rtda turganda «to'rt minut» deyish. Yo'q! Har bir son besh minut: to'rt karra besh — yigirma minut. Yana bittasi: bir soatni yuz minut deb o'ylash. Bir soat — oltmish minut!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Uzun milni soat deb o‘qish ✗', color: RED },
            { type: 'write', text: 'Uzun mil 4 da — «4 minut» ✗', color: RED },
            { type: 'write', text: r`To'g'ri: $4 \cdot 5 = 20$ minut`, color: GREEN },
            { type: 'write', text: r`$1$ soat $= 100$ minut ✗ $\quad 1$ soat $= 60$ minut ✓` },
          ],
        },
        {
          say: r`Uchinchi xato eng ayyori. Bu soatga qarang: qisqa mil uchga juda yaqin. Ko'pchilik «uch qirq besh» deydi. Lekin qisqa mil uchga hali yetib bormagan! Demak, soat hali ikki, vaqt — ikki qirq besh. Qisqa mil ikki son orasida bo'lsa, doim kichigini olamiz.`,
          board: [
            { type: 'write', text: r`$3{:}45$ ✗ $\quad 2{:}45$ ✓`, color: RED },
            { type: 'write', text: 'Ikki son orasida — kichigini olamiz', color: GREEN },
            { type: 'box', color: GREEN },
            ...clock(2, 45),
          ],
        },
        {
          say: r`Siz o'ylab ko'ring: soat besh ellikni ko'rsatganda qisqa mil qayerda turadi? Ellik minut — bir soatning katta qismi.`,
          board: [{ type: 'write', text: r`$5{:}50$ — qisqa mil qayerda?`, color: RED }],
          check: {
            question: r`Soat $5{:}50$ da qisqa mil qayerda?`,
            choices: [
              '5 va 6 orasida, 6 ga yaqin',
              '5 va 6 orasida, 5 ga yaqin',
              'Roppa-rosa 6 da',
              '10 da',
            ],
            answerIndex: 0,
            explanation: r`$50$ minut — soatning ko'p qismi, shuning uchun qisqa mil $5$ dan ancha uzoqlashib, $6$ ga yaqinlashgan, lekin hali yetmagan ($6$ ga $10$ minut bor). $10$ da uzun mil turadi ($10 \cdot 5 = 50$).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Qisqa mil — soat, uzun mil — minut.
\item $1$ soat $= 60$ minut: siferblatda $12$ bo'lak, har biri $5$ minut.
\item Qisqa mil ikki son orasida bo'lsa — kichik son olinadi.
\item Qancha vaqt o'tganini to'liq soatlar orqali sanaymiz.
\end{itemize}
\textbf{Keyingi mavzular:} vaqt, massa va uzunlik birliklarini almashtirish; harakat masalalari (tezlik, vaqt, masofa).`,
      steps: [
        {
          say: r`Xulosa qilamiz. Qisqa mil soatni, uzun mil minutni ko'rsatadi. Bir soat — oltmish minut, har bir son — besh minut. Qisqa mil ikki son orasida bo'lsa, kichigini olamiz. Qancha vaqt o'tganini to'liq soatlar orqali sanaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Qisqa mil — soat, uzun mil — minut' },
            { type: 'write', text: r`$1$ soat $= 60$ minut, har bir son — $5$ minut` },
            { type: 'write', text: 'Orasida — kichik son', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bugundan boshlab uydagi soatga tez-tez qarang va vaqtni ovoz chiqarib ayting — bir haftada usta bo'lib ketasiz. Keyingi darslarda vaqtdan tezlik va masofa masalalarida foydalanamiz. Barakalla!`,
          board: [
            { type: 'write', text: 'Keyingi: vaqt birliklari va harakat masalalari', color: GRAY },
          ],
        },
      ],
    },
  ],
};
