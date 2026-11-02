import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A row of n small circles ("apples", "balls") starting at x0, step dx. */
const row = (n: number, y: number, x0 = -6, dx = 1.8, rad = 0.7) =>
  Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + i * dx, y] as P,
    r: rad,
  }));
/** Number line 0..10 at height y. */
const numberLine = (y: number) => [
  { type: 'line' as const, from: [-8, y] as P, to: [8, y] as P },
  ...Array.from({ length: 11 }, (_, k) => ({
    type: 'point' as const,
    at: [-7.5 + 1.5 * k, y] as P,
    label: String(k),
  })),
];

/** 1-sinf. 10 gacha sonlar: sanash va taqqoslash — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s1',
  locale: 'uz',
  grade: 1,
  plan: {
    title: '10 gacha sonlar: sanash va taqqoslash',
    objectives: [
      "Narsalarni bittadan ko'rsatib, 10 gacha to'g'ri sanay oladi",
      "Sondan keyingi va oldingi sonni ayta oladi (bitta ko'p, bitta kam)",
      "0 soni «hech narsa yo'q» ekanini tushunadi",
      "Ikki sonni taqqoslab, >, < yoki = belgisini to'g'ri qo'ya oladi",
      "Ikki guruh narsani juftlab, qaysi biri ko'p ekanini aniqlay oladi",
    ],
    prerequisites: ['Barmoqlar bilan 5 gacha sanash', "«Ko'p», «kam», «bir xil» so'zlari"],
    durationMin: 22,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: barmoqlar bilan sanash',
        goal: 'Bolaning bilgan sanashini yangilash va darsga kirish',
        keyPoints: [
          "Qo'limizda 5 ta barmoq, ikki qo'lda 10 ta",
          "Narsalarni bittadan ko'rsatib sanaymiz",
        ],
        exampleIdeas: ['3 ta olma', '4 ta koptok'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega sanash kerak?',
        goal: 'Hayotiy savol: piyolalar mehmonlarga yetadimi?',
        keyPoints: [
          "Malikaning tug'ilgan kuniga 6 ta mehmon keladi",
          'Stolda 5 ta piyola bor — yetadimi?',
        ],
        exampleIdeas: ['6 mehmon, 5 piyola'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Sanab ko'ramiz",
        goal: "Oxirgi aytilgan son — jami son; keyingi son bitta ko'p ekanini o'quvchi o'zi payqashi",
        keyPoints: [
          "Har bir narsani bir marta ko'rsatamiz",
          'Oxirgi aytilgan son — narsalarning jami soni',
          "Bitta qo'shsak — keyingi son, bitta olsak — oldingi son",
          "0 — hech narsa yo'q",
        ],
        exampleIdeas: ['7 ta koptok', "7 ga bittasi qo'shilsa 8", "bo'sh tarelka — 0"],
      },
      {
        id: 'numberline',
        kind: 'define',
        title: 'Son qatori va taqqoslash belgilari',
        goal: 'Son qatorini, >, <, = belgilarini aniq tanishtirish',
        keyPoints: [
          'Son qatori: 0, 1, 2, …, 10',
          'Keyinroq turgan son katta',
          '> — katta, < — kichik, = — teng',
          "Belgining og'zi katta son tomonga ochiladi",
        ],
        exampleIdeas: ['7 > 4', '2 < 5', '6 = 6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qanday taqqoslaymiz?',
        goal: 'Taqqoslashning ikki usuli: sanab va juftlab',
        keyPoints: [
          'Har bir guruhni sanaymiz',
          'Son qatorida qaysi biri keyin turishini qaraymiz',
          "Belgini qo'yamiz: og'zi katta son tomonga",
          "Juftlash: har biriga bittadan juft topamiz, juftsiz qolgan tomon ko'p",
        ],
        exampleIdeas: ['5 olma va 3 nok', '4 qush va 4 uya'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Zinapoya: sanash → keyingi/oldingi son → taqqoslash → juftlash → topishmoq',
        keyPoints: [
          'Yulduzchalarni sanash',
          '6 dan keyin va 6 dan oldin',
          "Rasm bo'yicha taqqoslash",
          'Qushlar va uyalar',
          "4 dan katta, 6 dan kichik son — o'ylab topish",
        ],
        exampleIdeas: ['5 ta yulduzcha', '7 va 5', '7 > 4', '5 qush, 3 uya', '4 < ? < 6'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: "Ehtiyot bo'ling: tipik xatolar",
        goal: "Ko'p uchraydigan xatolarni ko'rib, tuzatish",
        keyPoints: [
          'Bitta narsani ikki marta sanash',
          "Belgini teskari qo'yish: 3 > 8",
          "Katta narsa — ko'p degani emas",
        ],
        exampleIdeas: ['5 ta olmani 6 deb sanash', '3 > 8', '2 tarvuz va 5 gilos'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Darsda o'rganilganlarni jamlash",
        keyPoints: [
          "Narsalarni bittadan ko'rsatib sanaymiz, oxirgi aytilgan son esa jami nechta narsa borligini bildiradi.",
          "Son qatorida har bir keyingi son bitta ko'p, oldingi son esa bitta kam, 0 esa hech narsa yo'q degani.",
          "Ikki sonni taqqoslaganda >, < yoki = belgisini qo'yamiz va belgining og'zi doim katta son tomonga ochiladi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Bizning qo'limizda $5$ ta barmoq bor. Ikki qo'limizda esa $10$ ta barmoq. Barmoqlar — eng qulay sanoq!
\begin{rule}[sanash]
Narsalarni sanaganda har birini \textbf{bir marta} barmoq bilan ko'rsatamiz va sonlarni tartib bilan aytamiz: bir, ikki, uch, \dots
\end{rule}
\begin{example}
Savatda olmalar bor. Sanaymiz: bir, ikki, uch. Savatda $3$ ta olma.
\end{example}`,
      steps: [
        {
          say: r`Salom, aziz do'stim! Bugun biz sonlar bilan do'stlashamiz. Qo'lingizni ko'taring: barmoqlaringizni sanang — bir, ikki, uch, to'rt, besh. Bir qo'limizda beshta barmoq, ikki qo'limizda esa o'nta!`,
          board: [
            { type: 'write', text: 'Salom! Sanaymiz!', color: BLUE },
            { type: 'write', text: "Bir qo'lda: 5 ta barmoq" },
            { type: 'write', text: "Ikki qo'lda: 10 ta barmoq", color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi doskaga qarang. Men olmalar chizdim. Har bir olmani barmog'ingiz bilan ko'rsatib sanang: bir, ikki, uch. Uchta olma! Endi siz sanang: pastdagi koptoklar nechta?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Olmalar:', color: BLUE },
            ...row(3, 2),
            { type: 'write', text: '1, 2, 3 — 3 ta olma', color: GREEN },
            ...row(4, -4),
          ],
          check: {
            question: 'Pastdagi qatorda nechta koptok bor?',
            choices: ['4', '3', '5'],
            answerIndex: 0,
            explanation:
              "Har birini ko'rsatib sanaymiz: bir, ikki, uch, to'rt. Jami $4$ ta koptok.",
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[tug'ilgan kun]
Malikaning tug'ilgan kuniga $6$ ta mehmon keladi. Stolda $5$ ta piyola bor. Har bir mehmonga piyola yetadimi?
\end{example}
Bu savolga javob berish uchun \textbf{sanash} va \textbf{taqqoslash} kerak: qaysi biri ko'p — mehmonlarmi yoki piyolalar?`,
      steps: [
        {
          say: r`Bir qiziq voqea. Malikaning tug'ilgan kuni! Unga oltita mehmon keladi. Stolda esa beshta piyola bor. Qarang: yuqorida mehmonlar, pastda piyolalar.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Malikaning tug'ilgan kuni", color: BLUE },
            ...row(6, 1),
            { type: 'write', text: 'Yuqorida mehmonlar, pastda piyolalar' },
            ...row(5, -3, -6, 1.8, 0.5),
          ],
        },
        {
          say: r`Har bir mehmonga piyola yetadimi? Siz qanday o'ylaysiz? Buni bilish uchun sanash va taqqoslashni o'rganamiz. Bugungi darsimiz shu haqida!`,
          board: [
            { type: 'write', text: 'Piyola yetadimi?', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: "Sanash va taqqoslashni o'rganamiz!" },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Sanash.} Har bir narsani bir marta ko'rsatib, sonlarni tartib bilan aytamiz. \emph{Oxirgi aytilgan son} — narsalarning jami soni.

\textbf{Bitta ko'p, bitta kam.} $7$ ta koptokka yana bitta qo'shsak, $8$ ta bo'ladi: $8$ — $7$ dan keyingi son. Bittasini olsak, $6$ ta qoladi: $6$ — $7$ dan oldingi son.
\begin{definition}
$0$ (nol) soni \textbf{hech narsa yo'q} degani. Bo'sh tarelkada $0$ ta olma bor.
\end{definition}`,
      steps: [
        {
          say: r`Keling, birga sanaymiz. Doskada koptoklar. Har birini barmog'imiz bilan ko'rsatamiz: bir, ikki, uch, to'rt, besh, olti, yetti. Oxirgi aytgan sonimiz — yetti. Demak, jami yettita koptok!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Koptoklarni sanaymiz', color: BLUE },
            ...row(7, 1, -6, 2),
            { type: 'write', text: '1, 2, 3, 4, 5, 6, 7' },
            { type: 'write', text: 'Oxirgi son — jami: 7 ta', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi yana bitta koptok qo'shaman, uning tagiga qizil chiziq chizaman. Nechta bo'ldi? Sakkizta! Sakkiz — yettidan keyingi son, u bitta ko'p. Bittasini olib qo'ysak-chi? Oltita qoladi: olti — yettidan oldingi son.`,
          board: [
            { type: 'newPage' },
            ...row(8, 3, -7, 2),
            { type: 'line', from: [6, 1.9], to: [8, 1.9], color: RED },
            { type: 'write', text: "7 ta + yana 1 ta = 8 ta (bitta ko'p)" },
            { type: 'write', text: '7 ta, bittasini olsak — 6 ta (bitta kam)' },
            { type: 'write', text: "6, 7, 8 — qo'shni sonlar", color: GREEN },
          ],
        },
        {
          say: r`Endi bo'sh tarelkaga qarang. Unda nechta olma bor? Hech narsa yo'q! Hech narsa yo'qligini nol soni bilan belgilaymiz. Qani, savolga javob bering.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 3 },
            { type: 'write', text: "Bo'sh tarelka: 0 ta olma", color: BLUE },
            { type: 'write', text: "0 — hech narsa yo'q", color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'Qaysi son 4 dan keyin keladi?',
            choices: ['5', '3', '6'],
            answerIndex: 0,
            explanation: "Keyingi son bitta ko'p bo'ladi: $4+1=5$.",
          },
        },
      ],
    },
    /* 4. number line (define) */
    {
      materialLatex: r`\begin{definition}
Sonlarni tartib bilan bir qatorga yozsak, \textbf{son qatori} hosil bo'ladi:
\[ 0,\ 1,\ 2,\ 3,\ 4,\ 5,\ 6,\ 7,\ 8,\ 9,\ 10. \]
\end{definition}
\begin{rule}[taqqoslash]
Son qatorida \textbf{keyinroq} turgan son katta. Belgilar:
\begin{itemize}
\item $>$ — «katta»: $7>4$ (yetti to'rtdan katta);
\item $<$ — «kichik»: $2<5$ (ikki beshdan kichik);
\item $=$ — «teng»: $6=6$.
\end{itemize}
Belgining «og'zi» doim \textbf{katta son} tomonga ochiladi.
\end{rule}`,
      steps: [
        {
          say: r`Qarang, sonlarni bir qatorga terib chiqdim — bu son qatori. Noldan boshlanadi va o'ngga qarab sonlar kattalashadi. Har bir qadam — yana bitta.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Son qatori', color: BLUE },
            ...numberLine(0),
            { type: 'write', text: "O'ngga yurgan sari son kattalashadi", color: GREEN },
          ],
        },
        {
          say: r`Yetti va to'rtni taqqoslaymiz. Son qatorida yetti to'rtdan keyinroq turibdi, demak yetti katta. Buni shunday yozamiz: yetti, katta belgisi, to'rt. Ikki esa beshdan kichik. Olti va olti esa teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Taqqoslash belgilari', color: BLUE },
            { type: 'formula', latex: r`7 > 4 \qquad 2 < 5 \qquad 6 = 6` },
            { type: 'write', text: '> katta,  < kichik,  = teng' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bir sir aytaman: belgi — och qolgan qushchaning tumshug'i! U doim ko'proq donni yemoqchi, shuning uchun og'zini katta son tomonga ochadi. Qani, endi o'zingiz belgini tanlang.`,
          board: [
            { type: 'line', from: [-1, 1], to: [1, 0], color: RED },
            { type: 'line', from: [1, 0], to: [-1, -1], color: RED },
            { type: 'point', at: [-3, 0], label: '7' },
            { type: 'point', at: [3, 0], label: '4' },
            { type: 'write', text: "Og'zi katta son tomonga: $7 > 4$", color: GREEN },
          ],
          check: {
            question: r`$3 \ \square\ 8$ — qaysi belgi to'g'ri?`,
            choices: ['$<$', '$>$', '$=$'],
            answerIndex: 0,
            explanation: r`$8$ son qatorida $3$ dan keyin turadi, demak $8$ katta: $3<8$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[ikki guruhni taqqoslash]
\begin{enumerate}
\item Har bir guruhni sanaymiz.
\item Son qatorida qaysi son keyinroq turishini qaraymiz.
\item Belgini qo'yamiz: og'zi katta son tomonga.
\end{enumerate}
\end{rule}
\begin{remark}[juftlash]
Sanamasdan ham bilish mumkin: har bir olmaga bittadan nok juftlaymiz. Juftsiz qolgan narsalar qaysi tomonda bo'lsa, o'sha tomonda \textbf{ko'p}. Hammasi juft bo'lsa — \textbf{teng}.
\end{remark}
\begin{example}
$5$ ta olma va $3$ ta nok: $2$ ta olma juftsiz qoldi, demak $5>3$.
\end{example}`,
      steps: [
        {
          say: r`Ikki guruhni qanday taqqoslaymiz? Uch qadam bor. Birinchi: har bir guruhni sanaymiz. Ikkinchi: son qatorida qaysi biri keyin turishini qaraymiz. Uchinchi: belgini qo'yamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Taqqoslash tartibi', color: BLUE },
            { type: 'write', text: '1) Har bir guruhni sanaymiz' },
            { type: 'write', text: '2) Son qatorida qaysi biri keyin?' },
            { type: 'write', text: "3) Belgi: og'zi katta son tomonga" },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Yana bir ajoyib usul — juftlash. Yuqorida beshta olma, pastda uchta nok. Har bir nokni bitta olma bilan chiziq orqali juftlayman. Qarang: ikkita olma juftsiz qoldi. Demak olma ko'p: besh uchdan katta!`,
          board: [
            { type: 'newPage' },
            ...row(5, 3, -6, 2.5),
            ...row(3, -2, -6, 2.5),
            { type: 'line', from: [-6, 2.2], to: [-6, -1.2], color: GREEN },
            { type: 'line', from: [-3.5, 2.2], to: [-3.5, -1.2], color: GREEN },
            { type: 'line', from: [-1, 2.2], to: [-1, -1.2], color: GREEN },
            { type: 'write', text: '2 ta olma juftsiz: $5 > 3$', color: GREEN },
          ],
          check: {
            question:
              "4 ta qush va 4 ta uya juftlandi, hech kim juftsiz qolmadi. Qaysi yozuv to'g'ri?",
            choices: ['$4=4$', '$4>4$', '$4<4$'],
            answerIndex: 0,
            explanation: "Hammasi juft bo'ldi — demak teng: $4=4$.",
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Nechta yulduzcha bor: $\star\ \star\ \star\ \star\ \star$?
\end{example}
\begin{solution}
Bittadan ko'rsatib sanaymiz: $1, 2, 3, 4, 5$. Jami $5$ ta.
\end{solution}
\begin{example}
$6$ dan keyin va $6$ dan oldin qaysi sonlar turadi?
\end{example}
\begin{solution}
Keyingi son bitta ko'p: $6+1=7$. Oldingi son bitta kam: $6-1=5$. Demak $5,\ 6,\ 7$.
\end{solution}
\begin{example}
Bir savatda $7$ ta olma, ikkinchisida $4$ ta. Qaysi savatda ko'p?
\end{example}
\begin{solution}
$7$ son qatorida $4$ dan keyin turadi: $7>4$. Birinchi savatda ko'p.
\end{solution}
\begin{example}[qushlar va uyalar]
$5$ ta qush va $3$ ta uya bor. Har bir qushga uya yetadimi?
\end{example}
\begin{solution}
Juftlaymiz: $3$ ta qush uyaga kirdi, $2$ tasi juftsiz qoldi. $5>3$ — uya yetmaydi.
\end{solution}
\begin{example}[topishmoq]
Men $4$ dan katta, ammo $6$ dan kichik sonman. Men qaysi sonman?
\end{example}
\begin{solution}
Son qatorida $4$ va $6$ orasida faqat bitta son bor — $5$. Javob: $5$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar — osondan qiyinga qarab. Birinchi misol: doskada yulduzchalar. Birga sanaymiz: bir, ikki, uch, to'rt, besh. Jami beshta yulduzcha!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Nechta yulduzcha?', color: BLUE },
            { type: 'formula', latex: r`\star\ \star\ \star\ \star\ \star` },
            { type: 'write', text: '1, 2, 3, 4, 5 — jami 5 ta', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi misol: oltining qo'shnilari. Oltidan keyin bitta ko'p son — yetti. Oltidan oldin bitta kam son — besh. Son qatorida ularni ko'rib turibmiz: besh, olti, yetti.`,
          board: [
            { type: 'write', text: "2) 6 ning qo'shnilari", color: BLUE },
            { type: 'write', text: '6 dan keyin: 7,  6 dan oldin: 5' },
            ...numberLine(-4),
            { type: 'write', text: '5, 6, 7', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi misol. Bir savatda yettita olma, ikkinchisida to'rtta. Qaysi savatda ko'p? Yetti son qatorida to'rtdan keyin turadi, demak yetti katta. Qushchaning og'zi yetti tomonga ochiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "3) Qaysi savatda ko'p?", color: BLUE },
            ...row(7, 2, -6, 1.8, 0.6),
            ...row(4, -1, -6, 1.8, 0.6),
            { type: 'write', text: "$7 > 4$ — birinchi savatda ko'p", color: GREEN },
          ],
          check: {
            question: r`Qaysi yozuv to'g'ri?`,
            choices: ['$9>6$', '$9<6$', '$9=6$'],
            answerIndex: 0,
            explanation: r`$9$ son qatorida $6$ dan keyin turadi, demak $9$ katta: $9>6$.`,
          },
        },
        {
          say: r`To'rtinchi misol: beshta qush va uchta uya. Har bir qushga uya yetadimi? Juftlaymiz: uchta qush uyaga kirdi, ikkitasi juftsiz qoldi. Demak uya yetmaydi, chunki besh uchdan katta.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) 5 ta qush, 3 ta uya', color: BLUE },
            ...row(5, 2, -6, 2.5, 0.6),
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-5, -3],
                [-5, -2],
                [-7, -2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-4.5, -3],
                [-2.5, -3],
                [-2.5, -2],
                [-4.5, -2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-2, -3],
                [0, -3],
                [0, -2],
                [-2, -2],
              ],
            },
            { type: 'write', text: '2 ta qush juftsiz: $5 > 3$', color: RED },
          ],
        },
        {
          say: r`Endi topishmoq! Men to'rtdan katta, ammo oltidan kichik sonman. Men kimman? Son qatoriga qarang: to'rt va olti orasida faqat bitta son bor — besh!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) Topishmoq', color: BLUE },
            { type: 'formula', latex: r`4 < \ ? \ < 6` },
            ...numberLine(-3),
            { type: 'write', text: '4 va 6 orasida: 5', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: '7 dan katta, ammo 9 dan kichik son qaysi?',
            choices: ['8', '6', '10'],
            answerIndex: 0,
            explanation: r`Son qatorida $7$ va $9$ orasida faqat $8$ turadi: $7<8<9$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Bitta narsani ikki marta sanash. Beshta olmani sanab, bittasini ikki marta ko'rsatsak, «$6$» chiqadi — \emph{noto'g'ri}. Sanalgan narsani barmoq bilan belgilab boring.
\end{remark}
\begin{remark}[2-xato]
Belgini teskari qo'yish: $3>8$ \emph{noto'g'ri}. Avval qaysi son katta ekanini aniqlaymiz, keyin belgini qo'yamiz: $3<8$.
\end{remark}
\begin{remark}[3-xato]
«Katta narsa — ko'p» deb o'ylash. $2$ ta katta tarvuz va $5$ ta kichkina gilos: gilos \textbf{ko'p}, chunki $5>2$. Biz narsaning kattaligini emas, \textbf{sonini} taqqoslaymiz.
\end{remark}`,
      steps: [
        {
          say: r`Endi ehtiyot bo'lish kerak bo'lgan joylar. Birinchi xato: bitta olmani ikki marta sanab qo'yish. Shunda beshta olma oltita bo'lib qoladi! Har bir sanalgan narsani barmoq bilan belgilab boring.`,
          board: [
            { type: 'newPage' },
            ...row(5, 3, -6, 2),
            { type: 'write', text: '1, 2, 3, 3, 4, 5... «6 ta» ✗', color: RED },
            { type: 'write', text: '1, 2, 3, 4, 5 — 5 ta ✓', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: belgini teskari qo'yish. Uch sakkizdan katta deb yozish xato! Avval o'ylaymiz: qaysi son katta? Sakkiz. Qushchaning og'zi sakkiz tomonga ochiladi: uch sakkizdan kichik.`,
          board: [
            { type: 'write', text: '$3 > 8$ ✗', color: RED },
            { type: 'write', text: '$3 < 8$ ✓', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato juda qiziq. Ikkita katta tarvuz va beshta kichkina gilos. Tarvuzlar katta, lekin ular ko'pmi? Yo'q! Biz o'lchamini emas, nechta ekanini taqqoslaymiz: besh ikkidan katta, gilos ko'p.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [-5, 3], r: 2 },
            { type: 'circle', center: [-0.5, 3], r: 2 },
            ...row(5, -2, -6, 1.6, 0.4),
            { type: 'write', text: '2 ta tarvuz, 5 ta gilos: $5 > 2$', color: GREEN },
            { type: 'write', text: 'Kattaligini emas, sonini taqqoslaymiz!', color: RED },
          ],
          check: {
            question: "3 ta katta fil va 6 ta kichkina sichqoncha. Qaysilari ko'p?",
            choices: ['Sichqonchalar', 'Fillar', 'Teng'],
            answerIndex: 0,
            explanation: r`Sonini taqqoslaymiz: $6>3$, demak sichqonchalar ko'p.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Narsalarni bittadan ko'rsatib sanaymiz; oxirgi aytilgan son — jami son.
\item Son qatori: $0, 1, 2, \dots, 10$. Keyingi son bitta ko'p, oldingi son bitta kam.
\item $0$ — hech narsa yo'q.
\item Taqqoslash: $>$ katta, $<$ kichik, $=$ teng; belgining og'zi katta son tomonga.
\end{itemize}
\textbf{Keyingi dars:} $10$ ichida qo'shish va ayirish — «yana qo'shildi» va «olib ketildi».`,
      steps: [
        {
          say: r`Bugun ko'p narsani o'rgandik! Narsalarni bittadan ko'rsatib sanaymiz, oxirgi son esa jami nechta ekanini aytadi. Son qatorida keyingi son bitta ko'p, oldingisi bitta kam. Nol esa hech narsa yo'q degani.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Oxirgi aytilgan son — jami' },
            { type: 'write', text: "0, 1, 2, ..., 10: har biri bitta ko'p" },
            { type: 'formula', latex: r`7 > 4 \qquad 2 < 5 \qquad 6 = 6` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Malikaning savoliga qaytamiz: oltita mehmon va beshta piyola. Olti beshdan katta, demak bitta piyola yetmaydi! Siz bugun juda yaxshi ishladingiz, keyingi darsda qo'shish va ayirishni o'rganamiz.`,
          board: [
            { type: 'write', text: '6 mehmon, 5 piyola: $6 > 5$', color: GREEN },
            { type: 'write', text: 'Bitta piyola yetmaydi!', color: RED },
            { type: 'write', text: "Keyingi dars: qo'shish va ayirish" },
          ],
        },
      ],
    },
  ],
};
