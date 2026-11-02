import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 3-sinf. To'liq ko'paytirish jadvali va qoldiqli bo'lish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s2',
  locale: 'uz',
  grade: 3,
  plan: {
    title: "Ko'paytirish jadvali va bo'lish",
    objectives: [
      "Ko'paytirish jadvalini 9 · 9 gacha bilib, unutilgan ko'paytmani qo'shni ko'paytmadan topa oladi",
      "Ko'paytuvchilar o'rnini almashtirish va 9 ga ko'paytirish sirlaridan foydalana oladi",
      "Sonni qoldiqli bo'la oladi va javobni tekshira oladi",
      "Qoldiq doim bo'luvchidan kichik ekanini biladi",
      "Olma, konfet, qayiq kabi hayotiy masalalarni ko'paytirish va bo'lish yordamida yecha oladi",
    ],
    prerequisites: [
      "Ko'paytirish — teng qo'shiluvchilarni qo'shish",
      "2, 3, 4, 5 ga ko'paytirish jadvali",
      "Teng bo'lish (qoldiqsiz bo'lish)",
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: ko'paytirish nima?",
        goal: "Ko'paytirishni teng qo'shiluvchilar yig'indisi sifatida eslash",
        keyPoints: [
          "4 + 4 + 4 = 4 · 3: bir xil son necha marta qo'shilsa, shuncha marta ko'paytiramiz",
          "Ko'paytuvchi, ko'paytma so'zlari",
        ],
        exampleIdeas: ['3 likopchada 4 tadan olma', '5 + 5 + 5 + 5 = 5 · 4 = 20'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Jadvalni bilish tez hisoblashga yordam berishini va hamma narsa teng bo'linmasligini ko'rsatish",
        keyPoints: [
          '8 bolaga 7 tadan konfet — jami nechta?',
          "17 olmani 5 savatga teng bo'lish mumkinmi?",
        ],
        exampleIdeas: ['8 · 7', '17 : 5'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Jadvalning sirlari',
        goal: "O'quvchi jadvaldagi qonuniyatlarni o'zi payqashi",
        keyPoints: [
          "Ko'paytuvchilar o'rnini almashtirsak, ko'paytma o'zgarmaydi: 3 · 4 = 4 · 3",
          "Qo'shni ko'paytmadan foydalanish: 8 · 7 = 8 · 6 + 8",
          "9 ga ko'paytmada raqamlar yig'indisi 9",
        ],
        exampleIdeas: ['3 · 4 = 4 · 3 = 12', '8 · 7 = 48 + 8 = 56', '9 · 7 = 63, 6 + 3 = 9'],
      },
      {
        id: 'rule',
        kind: 'define',
        title: "Qoldiqli bo'lish",
        goal: "Qoldiqli bo'lish, bo'linuvchi = bo'luvchi · bo'linma + qoldiq tengligi",
        keyPoints: [
          '17 : 5 = 3 (qoldiq 2), chunki 5 · 3 + 2 = 17',
          "Bo'linuvchi = bo'luvchi · bo'linma + qoldiq",
          "Qoldiq doim bo'luvchidan kichik",
        ],
        exampleIdeas: ['17 : 5 = 3 (q. 2)', '14 : 3 = 4 (q. 2)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "Qanday bo'lamiz?",
        goal: "Qoldiqli bo'lishning 3 qadamli tartibi",
        keyPoints: [
          "Bo'luvchiga karrali, bo'linuvchidan katta bo'lmagan eng katta sonni topamiz",
          'Ayirib, qoldiqni topamiz',
          "Qoldiq bo'luvchidan kichikligini va javobni tekshiramiz",
        ],
        exampleIdeas: ['38 : 7 = 5 (q. 3)'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: jadval va amallar tartibi → qoldiqli bo'lish → masala → topishmoq",
        keyPoints: [
          "Amallar tartibi: avval ko'paytirish",
          "Qoldiqli bo'lish",
          'Qayiq masalasi: qoldiq ham joy talab qiladi',
          "Bo'linma va qoldiq bo'yicha bo'linuvchini topish",
        ],
        exampleIdeas: [
          '4 + 3 · 6 = 22',
          '29 : 4 = 7 (q. 1)',
          '26 bola, qayiqda 4 kishi → 7 qayiq',
          '? : 6 = 7 (q. 5) → 47',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, to'g'risini topish",
        keyPoints: [
          '7 · 8 va 6 · 9 ni adashtirish',
          "Qoldiq bo'luvchidan katta bo'lib qolishi",
          'Amallar tartibini buzish',
        ],
        exampleIdeas: ['7 · 8 = 54 ✗', '17 : 5 = 2 (q. 7) ✗', '4 + 3 · 6 = 42 ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          "Ko'paytirish jadvalini yod bilamiz, unutilgan ko'paytmani esa qo'shni ko'paytmadan topamiz: 8 · 7 = 8 · 6 + 8 = 56.",
          "Bo'linuvchi = bo'luvchi · bo'linma + qoldiq, va qoldiq doim bo'luvchidan kichik bo'ladi.",
          "Masala yechganda qoldiq nimani anglatishini o'ylaymiz: ba'zan u uchun yana bitta qayiq yoki savat kerak bo'ladi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Bir xil sonlarni qo'shishni qisqa yozish mumkin. $3$ ta likopchada $4$ tadan olma bo'lsa, jami olmalar:
\[ 4 + 4 + 4 = 4\cdot 3 = 12. \]
\begin{definition}
$4\cdot 3 = 12$ yozuvida $4$ va $3$ — \textbf{ko'paytuvchilar}, $12$ — \textbf{ko'paytma}.
\end{definition}
\begin{example}
$5 + 5 + 5 + 5 = 5\cdot 4 = 20$.
\end{example}`,
      steps: [
        {
          say: r`Salom, aziz do'stim! Bugun ko'paytirish jadvalining sirlarini ochamiz va qoldiqli bo'lishni o'rganamiz. Avval doskaga qarang: uchta likopcha, har birida to'rttadan olma bor. Jami nechta olma?`,
          board: [
            { type: 'write', text: '3 likopcha, har birida 4 tadan olma', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-7, -4],
                [-3, -4],
                [-3, -1],
                [-7, -1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-2, -4],
                [2, -4],
                [2, -1],
                [-2, -1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -4],
                [7, -4],
                [7, -1],
                [3, -1],
              ],
            },
            { type: 'circle', center: [-6.2, -2.5], r: 0.35 },
            { type: 'circle', center: [-5.4, -2.5], r: 0.35 },
            { type: 'circle', center: [-4.6, -2.5], r: 0.35 },
            { type: 'circle', center: [-3.8, -2.5], r: 0.35 },
            { type: 'circle', center: [-1.2, -2.5], r: 0.35 },
            { type: 'circle', center: [-0.4, -2.5], r: 0.35 },
            { type: 'circle', center: [0.4, -2.5], r: 0.35 },
            { type: 'circle', center: [1.2, -2.5], r: 0.35 },
            { type: 'circle', center: [3.8, -2.5], r: 0.35 },
            { type: 'circle', center: [4.6, -2.5], r: 0.35 },
            { type: 'circle', center: [5.4, -2.5], r: 0.35 },
            { type: 'circle', center: [6.2, -2.5], r: 0.35 },
          ],
        },
        {
          say: r`To'rt qo'shuv to'rt qo'shuv to'rt — o'n ikki. Bir xil son uch marta qo'shilyapti, shuning uchun qisqa yozamiz: to'rt karra uch. To'rt va uch — ko'paytuvchilar, o'n ikki esa ko'paytma.`,
          board: [
            { type: 'write', text: r`$4 + 4 + 4 = 4\cdot 3 = 12$`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: "4 va 3 — ko'paytuvchilar, 12 — ko'paytma" },
          ],
        },
        {
          say: r`Endi siz ayting. Besh qo'shuv besh qo'shuv besh qo'shuv besh — bu qanday ko'paytma? Beshlar necha marta qo'shilganini sanang.`,
          board: [{ type: 'write', text: r`$5 + 5 + 5 + 5 = \ ?$`, color: RED }],
          check: {
            question: r`$5 + 5 + 5 + 5$ ni ko'paytma ko'rinishida yozing.`,
            choices: [r`$5\cdot 4 = 20$`, r`$5\cdot 5 = 25$`, r`$5 + 4 = 9$`, r`$4\cdot 4 = 16$`],
            answerIndex: 0,
            explanation: r`Besh soni $4$ marta qo'shilgan: $5\cdot 4 = 20$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[konfetlar]
Tug'ilgan kunda $8$ nafar bolaga $7$ tadan konfet berildi. Jami nechta konfet kerak bo'ldi?
\end{example}
Yetti sonini sakkiz marta qo'shib o'tirish uzoq. Ko'paytirish jadvalini bilsak, javob darrov chiqadi: $7\cdot 8 = 56$.
\begin{example}[olmalar]
$17$ ta olmani $5$ ta savatga teng qilib joylash mumkinmi?
\end{example}
Har bir savatga $3$ tadan qo'ysak, $15$ ta olma ketadi va $2$ tasi ortib qoladi. Bunday bo'lish \textbf{qoldiqli bo'lish} deyiladi.`,
      steps: [
        {
          say: r`Tug'ilgan kunda sakkiz nafar bolaga yettitadan konfet berildi. Jami nechta konfet kerak? Yettini sakkiz marta qo'shib o'tirish uzoq-ku! Jadvalni bilgan bola esa darrov aytadi: ellik olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '8 bola, har biriga 7 tadan konfet', color: BLUE },
            { type: 'write', text: r`$7 + 7 + 7 + 7 + 7 + 7 + 7 + 7 = \ ?$` },
            { type: 'write', text: r`Tezroq: $7\cdot 8 = 56$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi savol. O'n yetti olmani beshta savatga teng qilib joylash mumkinmi? Har biriga uchtadan qo'ysak, ikkita olma ortib qoladi. Mana shunday bo'lishni bugun o'rganamiz — qoldiqli bo'lish.`,
          board: [
            { type: 'write', text: "17 olma, 5 savat. Teng bo'linadimi?", color: BLUE },
            { type: 'write', text: "Qoldiqli bo'lish!", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{1-sir: o'rin almashtirish.} $3$ qator va $4$ ustunli katakchalarni qatorlab sanasak $4\cdot 3$, ustunlab sanasak $3\cdot 4$ chiqadi. Katakchalar soni bir xil — $12$ ta:
\[ 4\cdot 3 = 3\cdot 4 = 12. \]
Shuning uchun $7\cdot 6$ ni bilsak, $6\cdot 7$ ni ham bilamiz: ikkalasi $42$.

\textbf{2-sir: qo'shni ko'paytma.} $8\cdot 7$ — bu $8$ ning $7$ marta olingani. Agar $8\cdot 6 = 48$ ni bilsak, yana bitta $8$ qo'shamiz:
\[ 8\cdot 7 = 8\cdot 6 + 8 = 48 + 8 = 56. \]

\textbf{3-sir: to'qqizlar.} $9$ ga ko'paytmalarda raqamlar yig'indisi $9$ ga teng: $9\cdot 7 = 63$ ($6 + 3 = 9$), $9\cdot 4 = 36$ ($3 + 6 = 9$).

Yana: $a\cdot 1 = a$, $a\cdot 0 = 0$.`,
      steps: [
        {
          say: r`Keling, jadvalning sirlarini o'zimiz topamiz. Doskaga to'rtburchak chizib, uni uch qator va to'rt ustunga bo'laman. Qatorlab sanasak — to'rt karra uch. Ustunlab sanasak — uch karra to'rt. Katakchalar soni o'zgardimi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "1-sir: o'rin almashtirish", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -5],
                [4, -5],
                [4, 1],
                [-4, 1],
              ],
            },
            { type: 'line', from: [-2, -5], to: [-2, 1] },
            { type: 'line', from: [0, -5], to: [0, 1] },
            { type: 'line', from: [2, -5], to: [2, 1] },
            { type: 'line', from: [-4, -3], to: [4, -3] },
            { type: 'line', from: [-4, -1], to: [4, -1] },
            { type: 'write', text: r`$4\cdot 3 = 3\cdot 4 = 12$`, color: GREEN },
          ],
        },
        {
          say: r`Yo'q, baribir o'n ikkita! Demak ko'paytuvchilar o'rnini almashtirsak, ko'paytma o'zgarmaydi. Endi ikkinchi sir: sakkiz karra yettini unutdingizmi? Sakkiz karra oltini eslang — qirq sakkiz. Unga yana bitta sakkiz qo'shamiz — ellik olti!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "2-sir: qo'shni ko'paytma", color: BLUE },
            { type: 'write', text: r`$8\cdot 7 = 8\cdot 6 + 8$` },
            { type: 'write', text: r`$= 48 + 8$` },
            { type: 'write', text: r`$= 56$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi sir — to'qqizlar. To'qqiz karra yetti — oltmish uch. Olti qo'shuv uch — to'qqiz! To'qqiz karra to'rt — o'ttiz olti, uch qo'shuv olti — yana to'qqiz. To'qqizga ko'paytmalarda raqamlar yig'indisi doim to'qqiz bo'ladi.`,
          board: [
            { type: 'write', text: "3-sir: to'qqizlar", color: BLUE },
            { type: 'write', text: r`$9\cdot 7 = 63$, $\ 6 + 3 = 9$` },
            { type: 'write', text: r`$9\cdot 4 = 36$, $\ 3 + 6 = 9$` },
            { type: 'write', text: r`Yana: $a\cdot 1 = a$, $\ a\cdot 0 = 0$` },
          ],
        },
        {
          say: r`Qani, sinab ko'raylik. To'qqiz karra olti nechaga teng? Javobni topgach, raqamlarini qo'shib tekshiring — to'qqiz chiqishi kerak.`,
          board: [{ type: 'write', text: r`$9\cdot 6 = \ ?$`, color: RED }],
          check: {
            question: r`$9\cdot 6$ nimaga teng?`,
            choices: ['$54$', '$56$', '$45$', '$63$'],
            answerIndex: 0,
            explanation: r`$9\cdot 6 = 9\cdot 5 + 9 = 45 + 9 = 54$. Tekshiramiz: $5 + 4 = 9$.`,
          },
        },
      ],
    },
    /* 4. rule (define) */
    {
      materialLatex: r`Har doim ham sonni teng bo'lib bo'lmaydi. $17$ ta olmani $5$ ta savatga teng joylasak, har biriga $3$ tadan tushadi va $2$ tasi ortib qoladi.
\begin{definition}
$17 : 5 = 3$ (qoldiq $2$) yozuvida $17$ — \textbf{bo'linuvchi}, $5$ — \textbf{bo'luvchi}, $3$ — \textbf{bo'linma}, $2$ — \textbf{qoldiq}.
\end{definition}
\begin{rule}
\[ \text{bo'linuvchi} = \text{bo'luvchi}\cdot\text{bo'linma} + \text{qoldiq}. \]
Masalan, $5\cdot 3 + 2 = 17$. \textbf{Qoldiq doim bo'luvchidan kichik bo'ladi.}
\end{rule}
Agar qoldiq $0$ bo'lsa, son \emph{qoldiqsiz bo'linadi}: $15 : 5 = 3$.`,
      steps: [
        {
          say: r`Endi o'n yetti olmani beshta savatga joylaymiz. Har bir savatga bittadan, keyin yana bittadan qo'yib boramiz. Qarang: har bir savatda uchtadan olma, pastda esa ikkita olma ortib qoldi — ularni teng bo'lib bo'lmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '17 olma, 5 savat', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4.8, -4],
                [-3.2, -4],
                [-3.2, 2],
                [-4.8, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-2.8, -4],
                [-1.2, -4],
                [-1.2, 2],
                [-2.8, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-0.8, -4],
                [0.8, -4],
                [0.8, 2],
                [-0.8, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1.2, -4],
                [2.8, -4],
                [2.8, 2],
                [1.2, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3.2, -4],
                [4.8, -4],
                [4.8, 2],
                [3.2, 2],
              ],
            },
            { type: 'circle', center: [-4, 1], r: 0.5 },
            { type: 'circle', center: [-4, -1], r: 0.5 },
            { type: 'circle', center: [-4, -3], r: 0.5 },
            { type: 'circle', center: [-2, 1], r: 0.5 },
            { type: 'circle', center: [-2, -1], r: 0.5 },
            { type: 'circle', center: [-2, -3], r: 0.5 },
            { type: 'circle', center: [0, 1], r: 0.5 },
            { type: 'circle', center: [0, -1], r: 0.5 },
            { type: 'circle', center: [0, -3], r: 0.5 },
            { type: 'circle', center: [2, 1], r: 0.5 },
            { type: 'circle', center: [2, -1], r: 0.5 },
            { type: 'circle', center: [2, -3], r: 0.5 },
            { type: 'circle', center: [4, 1], r: 0.5 },
            { type: 'circle', center: [4, -1], r: 0.5 },
            { type: 'circle', center: [4, -3], r: 0.5 },
            { type: 'circle', center: [-1, -6], r: 0.5 },
            { type: 'circle', center: [1, -6], r: 0.5 },
            { type: 'line', from: [-2, -7], to: [2, -7], color: RED },
          ],
        },
        {
          say: r`Buni shunday yozamiz: o'n yetti bo'lingan beshga teng uch, qoldiq ikki. O'n yetti — bo'linuvchi, besh — bo'luvchi, uch — bo'linma, ikki — qoldiq. Tekshirish oson: besh karra uch — o'n besh, qo'shuv ikki — o'n yetti. Qoldiq doim bo'luvchidan kichik bo'ladi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$17 : 5 = 3$ (qoldiq $2$)`, color: GREEN },
            { type: 'write', text: r`Tekshiramiz: $5\cdot 3 + 2 = 17$` },
            { type: 'write', text: "bo'linuvchi = bo'luvchi · bo'linma + qoldiq", color: RED },
            { type: 'write', text: "Qoldiq < bo'luvchi", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bir savol. Biror sonni to'rtga qoldiqli bo'ldik. Qoldiq qanday son bo'lishi mumkin emas? O'ylab ko'ring: agar qoldiq to'rt yoki undan ko'p bo'lsa, savatlarga yana bittadan qo'shib bo'lardi.`,
          board: [{ type: 'write', text: r`$\dots : 4 = \dots$ (qoldiq $?$)`, color: RED }],
          check: {
            question: r`Son $4$ ga qoldiqli bo'lindi. Qaysi son qoldiq bo'la \textbf{olmaydi}?`,
            choices: ['$5$', '$3$', '$1$', '$2$'],
            answerIndex: 0,
            explanation: r`Qoldiq bo'luvchidan kichik bo'lishi kerak: $4$ ga bo'lishda qoldiq faqat $0, 1, 2, 3$ bo'ladi.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[qoldiqli bo'lish tartibi]
\begin{enumerate}
\item Bo'luvchiga karrali, bo'linuvchidan katta bo'lmagan \textbf{eng katta sonni} topamiz (ko'paytirish jadvalidan).
\item Bo'linuvchidan shu sonni ayirib, \textbf{qoldiqni} topamiz.
\item Qoldiq bo'luvchidan kichikligini tekshiramiz va javobni tekshiramiz.
\end{enumerate}
\end{rule}
\begin{example}
$38 : 7$. Yettiga karrali sonlar: $7, 14, 21, 28, 35, 42, \dots$ $38$ dan katta bo'lmagan eng kattasi — $35 = 7\cdot 5$. Qoldiq: $38 - 35 = 3$, $3 < 7$.
\[ 38 : 7 = 5 \ (\text{qoldiq } 3), \qquad 7\cdot 5 + 3 = 38. \]
\end{example}`,
      steps: [
        {
          say: r`Endi qoldiqli bo'lishni uch qadamda bajaramiz. Birinchi: jadvaldan bo'luvchiga karrali, bo'linuvchidan katta bo'lmagan eng katta sonni topamiz. Ikkinchi: ayirib, qoldiqni topamiz. Uchinchi: qoldiq bo'luvchidan kichikmi — tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qoldiqli bo'lish tartibi", color: BLUE },
            { type: 'write', text: "1) Jadvaldan eng yaqin kichik ko'paytma" },
            { type: 'write', text: '2) Ayirib, qoldiqni topamiz' },
            { type: 'write', text: "3) Qoldiq < bo'luvchi? Tekshiramiz" },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: o'ttiz sakkizni yettiga bo'lamiz. Yettiga karrali sonlarni sanaymiz: yetti, o'n to'rt, yigirma bir, yigirma sakkiz, o'ttiz besh, qirq ikki. Qirq ikki juda katta, demak o'ttiz besh — bu yetti karra besh. Qoldiq — uch. Endi siz bajarib ko'ring!`,
          board: [
            { type: 'write', text: r`$38 : 7$`, color: BLUE },
            { type: 'write', text: r`$7, 14, 21, 28, 35, 42$` },
            { type: 'write', text: r`$35 = 7\cdot 5$, $\ 38 - 35 = 3$` },
            { type: 'write', text: r`$38 : 7 = 5$ (qoldiq $3$)`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$23 : 4$ nimaga teng?`,
            choices: [
              r`$5$ (qoldiq $3$)`,
              r`$4$ (qoldiq $7$)`,
              r`$5$ (qoldiq $2$)`,
              r`$6$ (qoldiq $1$)`,
            ],
            answerIndex: 0,
            explanation: r`$4\cdot 5 = 20 \le 23$, $\ 4\cdot 6 = 24 > 23$. Qoldiq: $23 - 20 = 3$. Tekshiramiz: $4\cdot 5 + 3 = 23$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Hisoblang: $4 + 3\cdot 6$.
\end{example}
\begin{solution}
Avval ko'paytirish, keyin qo'shish: $3\cdot 6 = 18$, $4 + 18 = 22$.
\end{solution}
\begin{example}
Bo'ling: $29 : 4$.
\end{example}
\begin{solution}
$4\cdot 7 = 28 \le 29$, $4\cdot 8 = 32 > 29$. Qoldiq $29 - 28 = 1$. Javob: $29 : 4 = 7$ (qoldiq $1$). Tekshirish: $4\cdot 7 + 1 = 29$.
\end{solution}
\begin{example}[qayiqlar]
$26$ nafar bola qayiqda sayr qilmoqchi. Har bir qayiqqa $4$ kishi sig'adi. Eng kamida nechta qayiq kerak?
\end{example}
\begin{solution}
$26 : 4 = 6$ (qoldiq $2$). $6$ ta qayiq to'ladi, lekin $2$ bola qirg'oqda qolib ketmasligi uchun yana bitta qayiq kerak: $6 + 1 = 7$ ta qayiq.
\end{solution}
\begin{example}[topishmoq]
Qaysi sonni $6$ ga bo'lganda bo'linma $7$, qoldiq $5$ chiqadi?
\end{example}
\begin{solution}
Bo'linuvchi $=$ bo'luvchi $\cdot$ bo'linma $+$ qoldiq: $6\cdot 7 + 5 = 42 + 5 = 47$. Tekshiramiz: $47 : 6 = 7$ (qoldiq $5$).
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar — osondan qiyinga. Birinchisi: to'rt qo'shuv uch karra olti. Esda tuting: avval ko'paytirish, keyin qo'shish! Uch karra olti — o'n sakkiz, to'rt qo'shuv o'n sakkiz — yigirma ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $4 + 3\cdot 6$`, color: BLUE },
            { type: 'write', text: r`$= 4 + 18$` },
            { type: 'write', text: r`$= 22$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: yigirma to'qqizni to'rtga bo'lamiz. To'rt karra yetti — yigirma sakkiz, to'rt karra sakkiz — o'ttiz ikki, bu ko'p. Demak bo'linma yetti, qoldiq bir. Tekshiramiz: yigirma sakkiz qo'shuv bir — yigirma to'qqiz.`,
          board: [
            { type: 'write', text: r`2) $29 : 4$`, color: BLUE },
            { type: 'write', text: r`$4\cdot 7 = 28$, $\ 4\cdot 8 = 32$ — ko'p` },
            { type: 'write', text: r`$29 : 4 = 7$ (qoldiq $1$)`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $4\cdot 7 + 1 = 29$` },
          ],
        },
        {
          say: r`Uchinchisi — qayiq masalasi: yigirma olti bola, har bir qayiqqa to'rt kishi sig'adi. Yigirma oltini to'rtga bo'lsak, olti, qoldiq ikki. Olti qayiq to'ldi, lekin ikki bola qirg'oqda qolib ketsinmi? Yo'q! Ular uchun yana bitta qayiq kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) 26 bola, qayiqda 4 kishi', color: BLUE },
            { type: 'write', text: r`$26 : 4 = 6$ (qoldiq $2$)` },
            { type: 'write', text: '2 bola qolmasin: yana 1 qayiq' },
            { type: 'write', text: r`$6 + 1 = 7$ ta qayiq`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$50$ ta tuxumni $8$ tadan qutilarga joylashdi. Nechta qutini to'ldirish mumkin va nechta tuxum ortadi?`,
            choices: [
              r`$6$ quti, $2$ tuxum ortadi`,
              r`$5$ quti, $10$ tuxum ortadi`,
              r`$7$ quti, $6$ tuxum ortadi`,
              r`$6$ quti, $4$ tuxum ortadi`,
            ],
            answerIndex: 0,
            explanation: r`$8\cdot 6 = 48 \le 50$, $\ 8\cdot 7 = 56 > 50$. Qoldiq: $50 - 48 = 2$.`,
          },
        },
        {
          say: r`To'rtinchisi — topishmoq. Qaysi sonni oltiga bo'lsak, bo'linma yetti, qoldiq besh chiqadi? Bu yerda bo'linuvchini topamiz. Qoidani eslang: bo'luvchini bo'linmaga ko'paytirib, qoldiqni qo'shamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $? : 6 = 7$ (qoldiq $5$)`, color: BLUE },
            { type: 'write', text: r`$? = 6\cdot 7 + 5$` },
            { type: 'write', text: r`$= 42 + 5$` },
            { type: 'write', text: r`$= 47$`, color: GREEN },
          ],
        },
        {
          say: r`Qirq yetti chiqdi. Tekshirib ko'ramiz: qirq yettini oltiga bo'lamiz — olti karra yetti qirq ikki, qoldiq besh. To'g'ri! Endi o'xshash topishmoqni o'zingiz yeching.`,
          board: [
            { type: 'write', text: r`Tekshirish: $47 : 6 = 7$ (qoldiq $5$) ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Qaysi sonni $5$ ga bo'lganda bo'linma $8$, qoldiq $3$ chiqadi?`,
            choices: ['$43$', '$40$', '$37$', '$16$'],
            answerIndex: 0,
            explanation: r`$5\cdot 8 + 3 = 40 + 3 = 43$. Tekshiramiz: $43 : 5 = 8$ (qoldiq $3$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$7\cdot 8$ va $6\cdot 9$ ni adashtirish: $7\cdot 8 = 54$ \emph{noto'g'ri}. To'g'risi: $7\cdot 8 = 56$, $6\cdot 9 = 54$. Yodda saqlash uchun: $5, 6, 7, 8$ — $56 = 7\cdot 8$.
\end{remark}
\begin{remark}[2-xato]
$17 : 5 = 2$ (qoldiq $7$) \emph{noto'g'ri}: qoldiq $7 > 5$, demak yana bitta beshlik sig'adi. To'g'risi: $17 : 5 = 3$ (qoldiq $2$).
\end{remark}
\begin{remark}[3-xato]
Amallar tartibini buzish: $4 + 3\cdot 6 = 7\cdot 6 = 42$ \emph{noto'g'ri}. Avval ko'paytiramiz: $4 + 18 = 22$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: yetti karra sakkizni ellik to'rt deyish. Yo'q, ellik to'rt — bu olti karra to'qqiz! Bir sir bor: besh, olti, yetti, sakkiz — ellik olti teng yetti karra sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$7\cdot 8 = 54$ ✗`, color: RED },
            { type: 'write', text: r`$7\cdot 8 = 56$ ✓, $\ 6\cdot 9 = 54$`, color: GREEN },
            { type: 'write', text: r`Sir: $5, 6, 7, 8$ — $56 = 7\cdot 8$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Ikkinchi xato: o'n yetti bo'lingan besh — ikki, qoldiq yetti. Qarang, qoldiq yetti beshdan katta! Demak savatlarga yana bittadan olma sig'ardi. To'g'risi — uch, qoldiq ikki.`,
          board: [
            { type: 'write', text: r`$17 : 5 = 2$ (qoldiq $7$) ✗`, color: RED },
            { type: 'write', text: r`$7 > 5$ — yana bitta beshlik sig'adi!` },
            { type: 'write', text: r`$17 : 5 = 3$ (qoldiq $2$) ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: to'rt qo'shuv uch karra oltida avval to'rtga uchni qo'shib yuborish. Bu qirq ikki beradi — noto'g'ri! Avval ko'paytirish, keyin qo'shish. Qani, endi o'zingiz to'g'ri hisoblang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4 + 3\cdot 6 = 7\cdot 6 = 42$ ✗`, color: RED },
            { type: 'write', text: r`$4 + 3\cdot 6 = 4 + 18 = 22$ ✓`, color: GREEN },
            { type: 'write', text: "Avval ko'paytirish!", color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`$20 - 2\cdot 7$ nimaga teng?`,
            choices: ['$6$', '$126$', '$34$', '$16$'],
            answerIndex: 0,
            explanation: r`Avval ko'paytiramiz: $2\cdot 7 = 14$, keyin ayiramiz: $20 - 14 = 6$. $126$ — amallar tartibini buzish xatosi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ko'paytirish jadvalini yod bilamiz; ko'paytuvchilar o'rnini almashtirish mumkin: $7\cdot 6 = 6\cdot 7$.
\item Unutilgan ko'paytmani qo'shni ko'paytmadan topamiz: $8\cdot 7 = 8\cdot 6 + 8 = 56$.
\item Qoldiqli bo'lish: bo'linuvchi $=$ bo'luvchi $\cdot$ bo'linma $+$ qoldiq; qoldiq $<$ bo'luvchi.
\item Masalada qoldiq nimani bildirishini o'ylaymiz (qayiq masalasi).
\end{itemize}
\textbf{Keyingi mavzular:} ulush (kasr) tushunchasi, ko'p xonali sonlarni ko'paytirish va bo'lish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ko'paytirish jadvalini yod bilamiz, unutsak — qo'shni ko'paytmadan topamiz. Qoldiqli bo'lishda bo'linuvchi teng bo'luvchi karra bo'linma qo'shuv qoldiq. Qoldiq esa doim bo'luvchidan kichik!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$8\cdot 7 = 8\cdot 6 + 8 = 56$` },
            { type: 'write', text: r`$17 : 5 = 3$ (qoldiq $2$): $5\cdot 3 + 2 = 17$` },
            { type: 'write', text: "Qoldiq < bo'luvchi", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bugun konfetlar, olmalar va qayiqlar bilan ishladik. Masala yechganda qoldiq nimani bildirishini doim o'ylang — ba'zan u uchun yana bitta qayiq kerak bo'ladi. Barakalla, siz bugun juda yaxshi ishladingiz!`,
          board: [
            { type: 'write', text: 'Keyin: ulush, katta sonlar' },
            { type: 'write', text: r`26 bola $\to$ 7 qayiq`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
