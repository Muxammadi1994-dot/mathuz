import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A row of n small circles ("apples", "candies") starting at x0, step dx. */
const row = (n: number, y: number, x0 = -6, dx = 1.8, rad = 0.7) =>
  Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + i * dx, y] as P,
    r: rad,
  }));
/** x-coordinate of the number k on the number line 0..10. */
const nx = (k: number) => -7.5 + 1.5 * k;
/** Number line 0..10 at height y. */
const numberLine = (y: number) => [
  { type: 'line' as const, from: [-8, y] as P, to: [8, y] as P },
  ...Array.from({ length: 11 }, (_, k) => ({
    type: 'point' as const,
    at: [nx(k), y] as P,
    label: String(k),
  })),
];
/** Hops of size 1 on the number line from a to b (forward or backward), drawn as little roofs. */
const hops = (a: number, b: number, y: number, color: string) => {
  const s = b > a ? 1 : -1;
  return Array.from({ length: Math.abs(b - a) }, (_, i) => {
    const k = a + s * i;
    return [
      {
        type: 'line' as const,
        from: [nx(k), y] as P,
        to: [(nx(k) + nx(k + s)) / 2, y + 0.9] as P,
        color,
      },
      {
        type: 'line' as const,
        from: [(nx(k) + nx(k + s)) / 2, y + 0.9] as P,
        to: [nx(k + s), y] as P,
        color,
      },
    ];
  }).flat();
};

/** 1-sinf. 10 ichida qo'shish va ayirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s2',
  locale: 'uz',
  grade: 1,
  plan: {
    title: "10 ichida qo'shish va ayirish",
    objectives: [
      "Ikki guruh narsani birlashtirib, jami nechta bo'lganini topa oladi (qo'shish)",
      'Bir qismi olib ketilganda nechta qolganini topa oladi (ayirish)',
      'Katta sondan oldinga va orqaga sanab, 10 ichida hisoblay oladi',
      "Ayirishni qo'shish bilan tekshira oladi",
      "Masaladagi «yana», «jami», «berdi», «qoldi» so'zlaridan amalni tanlay oladi",
    ],
    prerequisites: ['10 gacha sanash', 'Son qatori', 'Keyingi va oldingi son'],
    durationMin: 24,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: bitta ko'p, bitta kam",
        goal: 'Son qatori va keyingi/oldingi sonni yangilash',
        keyPoints: [
          "Keyingi son — bitta ko'p",
          'Oldingi son — bitta kam',
          "Son qatorida o'ngga yursak, son kattalashadi",
        ],
        exampleIdeas: ['5 dan keyin 6', '8 dan oldin 7'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Alining olmalari',
        goal: "Qo'shish va ayirish kerak bo'ladigan hayotiy vaziyat",
        keyPoints: [
          'Alida 3 ta olma bor edi, onasi yana 2 ta berdi',
          "Keyin u 1 tasini do'stiga berdi",
        ],
        exampleIdeas: ['3 va 2', '5 dan 1 ta berdi'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Birlashtiramiz va olib tashlaymiz',
        goal: "Qo'shish — birlashtirish, ayirish — olib tashlash ekanini rasmda ko'rish",
        keyPoints: [
          '3 ta va 4 ta olmani birlashtirsak — 7 ta',
          'Katta sondan boshlab oldinga sanash: 5, keyin 6, 7, 8',
          '6 ta qushdan 2 tasi uchib ketdi — 4 ta qoldi',
        ],
        exampleIdeas: ['3 + 4 = 7', '5 + 3 = 8', '6 − 2 = 4'],
      },
      {
        id: 'names',
        kind: 'define',
        title: "Qo'shish va ayirish: belgilar va nomlar",
        goal: '+, −, = belgilari va komponentlar nomlarini tanishtirish',
        keyPoints: [
          "+ — qo'shish, − — ayirish, = — teng",
          "3 + 4 = 7: qo'shiluvchilar va yig'indi",
          '9 − 4 = 5: kamayuvchi, ayriluvchi, ayirma',
          "O'rin almashtirsak, yig'indi o'zgarmaydi: 2 + 6 = 6 + 2",
        ],
        exampleIdeas: ['3 + 4 = 7', '9 − 4 = 5', '2 + 6 = 6 + 2 = 8'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qanday hisoblaymiz?',
        goal: "Son qatorida oldinga va orqaga sanash, ayirishni qo'shish bilan tekshirish",
        keyPoints: [
          "Qo'shish: katta sondan boshlab oldinga sanaymiz",
          'Ayirish: kamayuvchidan orqaga sanaymiz',
          'Tekshirish: ayirma + ayriluvchi = kamayuvchi',
          "«Yana», «jami» — qo'shish; «berdi», «yedi», «qoldi» — ayirish",
        ],
        exampleIdeas: ['5 + 3: 6, 7, 8', '8 − 3: 7, 6, 5', '5 + 3 = 8'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: rasm → o'rin almashtirish → ayirish va tekshirish → masala → ikki amalli masala → topishmoq",
        keyPoints: [
          "Rasm bo'yicha qo'shish",
          "Kichik sonni katta songa qo'shish — o'rin almashtiramiz",
          'Ayirish va tekshirish',
          'Konfet masalasi',
          'Avtobus masalasi (ikki amal)',
          'Yashiringan sonni topish',
        ],
        exampleIdeas: [
          '4 + 2 = 6',
          '2 + 7 = 7 + 2 = 9',
          '9 − 4 = 5, 5 + 4 = 9',
          '8 − 3 = 5',
          '6 − 3 + 4 = 7',
          '3 + ? = 8',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: "Ehtiyot bo'ling: tipik xatolar",
        goal: "Sanashdagi va amal tanlashdagi xatolarni ko'rib, tuzatish",
        keyPoints: [
          'Birinchi sonni ham sanab yuborish: 5 + 3 = 7',
          "Orqaga sanashni kamayuvchining o'zidan boshlash: 8 − 3 = 6",
          "«Qoldi» so'zida qo'shib yuborish",
        ],
        exampleIdeas: ['5 + 3 = 7 ✗', '8 − 3 = 6 ✗', '7 ta, 2 tasini yedi: 9 ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Darsda o'rganilganlarni jamlash",
        keyPoints: [
          "Qo'shish — ikki guruhni birlashtirish: katta sondan boshlab oldinga sanaymiz, o'rin almashtirsak yig'indi o'zgarmaydi.",
          'Ayirish — bir qismini olib tashlash: kamayuvchidan keyingi sondan boshlab orqaga sanaymiz.',
          "Ayirishni qo'shish bilan tekshiramiz: ayirmaga ayriluvchini qo'shsak, kamayuvchi chiqadi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`O'tgan darsda son qatorini o'rgandik:
\[ 0,\ 1,\ 2,\ 3,\ 4,\ 5,\ 6,\ 7,\ 8,\ 9,\ 10. \]
\begin{rule}
Keyingi son — \textbf{bitta ko'p}: $5$ dan keyin $6$. Oldingi son — \textbf{bitta kam}: $8$ dan oldin $7$.
\end{rule}
Son qatorida o'ngga bir qadam yursak, son bittaga kattalashadi; chapga yursak — bittaga kichiklashadi.`,
      steps: [
        {
          say: r`Salom, do'stim! Avval son qatorini eslaymiz. Qarang: noldan o'ngacha sonlar tartib bilan turibdi. O'ngga bir qadam yursak, son bittaga kattalashadi, chapga yursak — bittaga kichiklashadi.`,
          board: [
            { type: 'write', text: 'Son qatori', color: BLUE },
            ...numberLine(0),
            { type: 'write', text: "O'ngga — bitta ko'p, chapga — bitta kam", color: GREEN },
          ],
        },
        {
          say: r`Kichkina savol. Beshdan keyin qaysi son keladi? Barmog'ingiz bilan son qatorida beshni toping va o'ngga bir qadam yuring.`,
          board: [{ type: 'write', text: '5 dan keyin qaysi son?', color: RED }],
          check: {
            question: '5 dan keyin qaysi son keladi?',
            choices: ['6', '4', '7'],
            answerIndex: 0,
            explanation: "Keyingi son bitta ko'p: $5$ dan keyin $6$.",
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Alining olmalari]
Alida $3$ ta olma bor edi. Onasi unga yana $2$ ta olma berdi. Alida jami nechta olma bo'ldi? Keyin Ali $1$ ta olmani do'stiga berdi. Unda nechta olma qoldi?
\end{example}
Birinchi savolda narsalar \textbf{qo'shildi}, ikkinchisida bittasi \textbf{olib ketildi}. Bunday savollarni \textbf{qo'shish} va \textbf{ayirish} yordamida yechamiz.`,
      steps: [
        {
          say: r`Endi Alining olmalari haqida. Alida uchta olma bor edi. Onasi unga yana ikkita olma berdi. Alida jami nechta olma bo'ldi? Doskaga qarab o'ylab ko'ring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Alining olmalari', color: BLUE },
            ...row(3, 1, -6),
            ...row(2, 1, 1),
            { type: 'write', text: '3 ta bor edi, yana 2 ta berdi. Jami?' },
          ],
        },
        {
          say: r`Keyin Ali bitta olmasini do'stiga berdi. Endi unda nechta qoldi? Birinchi savolda olmalar ko'paydi, ikkinchisida kamaydi. Bugun shunday savollarni tez yechishni — qo'shish va ayirishni o'rganamiz!`,
          board: [
            { type: 'write', text: "1 tasini do'stiga berdi. Nechta qoldi?" },
            { type: 'write', text: "Ko'paydi — qo'shish, kamaydi — ayirish", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Birlashtirish.} Bir likopchada $3$ ta, ikkinchisida $4$ ta olma. Hammasini bitta savatga solsak, sanaymiz: $1, 2, \dots, 7$. Jami $7$ ta. Yozamiz: $3+4=7$.

\textbf{Oldinga sanash.} Har safar boshidan sanash shart emas. $5+3$ ni topish uchun $5$ ni eslab qolamiz va yana $3$ ta sanaymiz: «$6, 7, 8$». Javob: $8$.

\textbf{Olib tashlash.} Daraxtda $6$ ta qush o'tirgan edi, $2$ tasi uchib ketdi. Qolganini sanaymiz: $4$ ta. Yozamiz: $6-2=4$.`,
      steps: [
        {
          say: r`Keling, rasmda ko'ramiz. Chapda uchta olma, o'ngda to'rtta olma. Ularni bitta savatga solsak, nechta bo'ladi? Sanaymiz: bir, ikki, uch, to'rt, besh, olti, yetti. Uch qo'shuv to'rt — yetti!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Birlashtiramiz', color: BLUE },
            ...row(3, 2, -7, 1.6),
            ...row(4, 2, 1, 1.6),
            { type: 'write', text: '3 ta va 4 ta — jami 7 ta' },
            { type: 'formula', latex: r`3 + 4 = 7` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Har safar boshidan sanash uzoq. Aqlli usul bor: beshni eslab qolamiz va yana uchta qadam yuramiz — olti, yetti, sakkiz. Son qatoridagi sakrashlarga qarang. Besh qo'shuv uch — sakkiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Oldinga sanaymiz: $5 + 3$', color: BLUE },
            ...numberLine(-2),
            ...hops(5, 8, -2, GREEN),
            { type: 'write', text: '5 ... 6, 7, 8. Javob: 8', color: GREEN },
          ],
        },
        {
          say: r`Endi olib tashlash. Daraxtda oltita qush o'tirgan edi, ikkitasi uchib ketdi — ularni qizil bilan o'chirdim. Nechta qoldi? To'rtta. Olti ayiruv ikki — to'rt. Qani, o'zingiz sinab ko'ring!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Olib tashlaymiz', color: BLUE },
            ...row(6, 2, -6, 2.2),
            { type: 'line', from: [2.2, 1.2], to: [3.8, 2.8], color: RED },
            { type: 'line', from: [4.4, 1.2], to: [6, 2.8], color: RED },
            { type: 'write', text: '6 ta qush, 2 tasi uchdi — 4 ta qoldi' },
            { type: 'formula', latex: r`6 - 2 = 4` },
          ],
          check: {
            question: 'Savatda 5 ta olma bor edi, 2 ta olmani olib ketishdi. Nechta qoldi?',
            choices: ['3', '7', '2'],
            answerIndex: 0,
            explanation: r`Olib ketishdi — ayiramiz: $5-2=3$. Orqaga sanaymiz: «$4, 3$».`,
          },
        },
      ],
    },
    /* 4. names (define) */
    {
      materialLatex: r`\begin{definition}[qo'shish]
Ikki guruhni birlashtirib, jami nechta bo'lganini topish \textbf{qo'shish} deyiladi. Belgisi: $+$ («qo'shuv»).
\[ 3 + 4 = 7 \]
$3$ va $4$ — \textbf{qo'shiluvchilar}, $7$ — \textbf{yig'indi}.
\end{definition}
\begin{definition}[ayirish]
Bor narsadan bir qismini olib tashlab, nechta qolganini topish \textbf{ayirish} deyiladi. Belgisi: $-$ («ayiruv»).
\[ 9 - 4 = 5 \]
$9$ — \textbf{kamayuvchi}, $4$ — \textbf{ayriluvchi}, $5$ — \textbf{ayirma}.
\end{definition}
\begin{property}
Qo'shiluvchilarning o'rnini almashtirsak, yig'indi o'zgarmaydi: $2+6=6+2=8$.
\end{property}`,
      steps: [
        {
          say: r`Endi bu amallarning nomlarini bilib olamiz. Qo'shishning belgisi — plyus, «qo'shuv» deb o'qiymiz. Uch qo'shuv to'rt teng yetti. Uch va to'rt — qo'shiluvchilar, yetti — yig'indi, ya'ni jami.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qo'shish", color: BLUE },
            { type: 'formula', latex: r`3 + 4 = 7` },
            { type: 'write', text: "3 va 4 — qo'shiluvchilar, 7 — yig'indi" },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ayirishning belgisi — kichkina chiziqcha, «ayiruv» deb o'qiymiz. To'qqiz ayiruv to'rt teng besh. To'qqiz — kamayuvchi, chunki u kamayadi. To'rt — ayriluvchi, besh — ayirma, ya'ni qolgani.`,
          board: [
            { type: 'write', text: 'Ayirish', color: BLUE },
            { type: 'formula', latex: r`9 - 4 = 5` },
            { type: 'write', text: '9 — kamayuvchi, 4 — ayriluvchi' },
            { type: 'write', text: '5 — ayirma (qolgani)' },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Bir sehrli qoida. Ikkita qizil va oltita ko'k konfetni sanaymiz — sakkizta. Endi oltita ko'k va ikkita qizil — yana sakkizta! O'rnini almashtirsak, yig'indi o'zgarmaydi.`,
          board: [
            { type: 'newPage' },
            ...row(2, 3, -7, 1.6),
            ...row(6, 3, -3, 1.6),
            { type: 'formula', latex: r`2 + 6 = 6 + 2 = 8` },
            { type: 'box', color: RED },
            { type: 'write', text: "O'rin almashsa, yig'indi o'zgarmaydi" },
          ],
          check: {
            question: r`$1 + 7 = 8$. Unda $7 + 1$ nechaga teng?`,
            choices: ['8', '6', '7'],
            answerIndex: 0,
            explanation: r`O'rin almashtirsak, yig'indi o'zgarmaydi: $7+1=1+7=8$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[qo'shish]
Katta sondan boshlaymiz va kichik son marta \textbf{oldinga} sanaymiz: $5+3$: «$6, 7, 8$» — javob $8$.
\end{rule}
\begin{rule}[ayirish]
Kamayuvchidan \textbf{orqaga} sanaymiz — uning o'zidan emas, oldingi sondan boshlab: $8-3$: «$7, 6, 5$» — javob $5$.
\end{rule}
\begin{rule}[tekshirish]
Ayirishni qo'shish bilan tekshiramiz: ayirmaga ayriluvchini qo'shsak, kamayuvchi chiqishi kerak: $5+3=8$ — to'g'ri!
\end{rule}
\begin{remark}[yordamchi so'zlar]
«Yana», «qo'shildi», «jami» — ko'pincha qo'shish. «Berdi», «yedi», «ketdi», «qoldi» — ko'pincha ayirish.
\end{remark}`,
      steps: [
        {
          say: r`Endi hisoblash usulini yozamiz. Qo'shganda katta sondan boshlab oldinga sanaymiz. Ayirganda esa orqaga sanaymiz: sakkiz ayiruv uch — yetti, olti, besh. Son qatorida qizil sakrashlar orqaga ketyapti, qarang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qo'shish — oldinga, ayirish — orqaga", color: BLUE },
            { type: 'write', text: '$8 - 3$: 7, 6, 5. Javob: 5', color: GREEN },
            ...numberLine(-2),
            ...hops(8, 5, -2, RED),
          ],
        },
        {
          say: r`Javobimiz to'g'rimi? Tekshiramiz! Ayirmaga, ya'ni beshga, ayriluvchi uchni qo'shamiz: besh qo'shuv uch — sakkiz. Boshidagi son chiqdi, demak to'g'ri! Masalada esa so'zlarga qarang: «yana» — qo'shamiz, «qoldi» — ayiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tekshirish:', color: BLUE },
            { type: 'formula', latex: r`8 - 3 = 5 \quad\Rightarrow\quad 5 + 3 = 8` },
            { type: 'box', color: GREEN },
            { type: 'write', text: "«yana», «jami» → qo'shish" },
            { type: 'write', text: '«berdi», «yedi», «qoldi» → ayirish' },
          ],
          check: {
            question:
              '«Dilshodda 4 ta qalam bor edi, yana 3 ta qalam olib keldi». Qaysi amal kerak?',
            choices: ["Qo'shish: $4+3=7$", 'Ayirish: $4-3=1$'],
            answerIndex: 0,
            explanation: r`«Yana olib keldi» — qalamlar ko'paydi, qo'shamiz: $4+3=7$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Rasmda $4$ ta qizil va $2$ ta ko'k koptok. Jami nechta?
\end{example}
\begin{solution}
$4$ dan oldinga sanaymiz: «$5, 6$». $4+2=6$.
\end{solution}
\begin{example}
Hisoblang: $2+7$.
\end{example}
\begin{solution}
O'rin almashtiramiz — katta sondan boshlash oson: $7+2$: «$8, 9$». Javob: $9$.
\end{solution}
\begin{example}
Hisoblang va tekshiring: $9-4$.
\end{example}
\begin{solution}
Orqaga sanaymiz: «$8, 7, 6, 5$». $9-4=5$. Tekshirish: $5+4=9$.
\end{solution}
\begin{example}[konfetlar]
Malikada $8$ ta konfet bor edi. U $3$ tasini yedi. Nechta konfet qoldi?
\end{example}
\begin{solution}
«Yedi», «qoldi» — ayiramiz: $8-3=5$. Javob: $5$ ta konfet qoldi.
\end{solution}
\begin{example}[avtobus]
Avtobusda $6$ kishi bor edi. Bekatda $3$ kishi tushdi, $4$ kishi chiqdi. Avtobusda nechta kishi bo'ldi?
\end{example}
\begin{solution}
Avval tushganlarni ayiramiz: $6-3=3$. Keyin chiqqanlarni qo'shamiz: $3+4=7$. Javob: $7$ kishi.
\end{solution}
\begin{example}[yashiringan son]
$3 + \square = 8$. Kvadrat ichida qaysi son yashiringan?
\end{example}
\begin{solution}
$3$ dan $8$ gacha oldinga sanaymiz: «$4, 5, 6, 7, 8$» — $5$ ta qadam. Demak $3+5=8$, yashiringan son — $5$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar — osondan qiyinga. Birinchisi: to'rtta qizil va ikkita ko'k koptok. To'rtni eslab qolamiz va oldinga sanaymiz: besh, olti. Jami oltita!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Nechta koptok?', color: BLUE },
            ...row(4, 2, -7, 1.6),
            ...row(2, 2, 1, 1.6),
            { type: 'write', text: '$4 + 2$: 5, 6', color: GREEN },
            { type: 'write', text: '$4 + 2 = 6$', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: ikki qo'shuv yetti. Ikkidan boshlab yettita sanash uzoq-ku! Ayyorlik qilamiz: o'rnini almashtiramiz — yetti qo'shuv ikki. Yettidan oldinga: sakkiz, to'qqiz. Javob — to'qqiz.`,
          board: [
            { type: 'write', text: '2) $2 + 7 = \\ ?$', color: BLUE },
            { type: 'write', text: '$2 + 7 = 7 + 2$: 8, 9' },
            { type: 'write', text: '$2 + 7 = 9$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: to'qqiz ayiruv to'rt. To'qqizdan orqaga to'rt qadam: sakkiz, yetti, olti, besh. Javob — besh. Tekshiramiz: besh qo'shuv to'rt — to'qqiz. To'g'ri!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) $9 - 4 = \\ ?$', color: BLUE },
            ...numberLine(1),
            ...hops(9, 5, 1, RED),
            { type: 'write', text: '8, 7, 6, 5. $9 - 4 = 5$', color: GREEN },
            { type: 'write', text: 'Tekshirish: $5 + 4 = 9$ ✓' },
          ],
          check: {
            question: r`$7 - 3$ nechaga teng?`,
            choices: ['4', '5', '10'],
            answerIndex: 0,
            explanation: r`Orqaga sanaymiz: «$6, 5, 4$». Tekshirish: $4+3=7$.`,
          },
        },
        {
          say: r`To'rtinchisi — masala. Malikada sakkizta konfet bor edi, u uchtasini yedi. Nechta qoldi? «Yedi» va «qoldi» so'zlari ayirishni bildiradi. Sakkiz ayiruv uch — besh. Beshta konfet qoldi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) 8 ta konfet, 3 tasini yedi', color: BLUE },
            ...row(8, 2, -7, 2, 0.6),
            { type: 'line', from: [4.4, 1.4], to: [5.6, 2.6], color: RED },
            { type: 'line', from: [6.4, 1.4], to: [7.6, 2.6], color: RED },
            { type: 'line', from: [2.4, 1.4], to: [3.6, 2.6], color: RED },
            { type: 'write', text: '$8 - 3 = 5$ ta konfet qoldi', color: GREEN },
          ],
        },
        {
          say: r`Beshinchisi qiyinroq — avtobus. Avtobusda olti kishi bor edi. Bekatda uch kishi tushdi, keyin to'rt kishi chiqdi. Avval tushganlarni ayiramiz: uch qoldi. Keyin chiqqanlarni qo'shamiz: uch qo'shuv to'rt — yetti kishi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) Avtobus: 6 kishi', color: BLUE },
            { type: 'write', text: '3 kishi tushdi: $6 - 3 = 3$' },
            { type: 'write', text: '4 kishi chiqdi: $3 + 4 = 7$' },
            { type: 'write', text: 'Javob: 7 kishi', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va oxirgi — topishmoq! Uch qo'shuv qandaydir son sakkiz bo'ladi. Qaysi son yashiringan? Uchdan sakkizgacha oldinga qadam sanaymiz: to'rt, besh, olti, yetti, sakkiz — beshta qadam. Yashiringan son — besh!`,
          board: [
            { type: 'write', text: '6) Yashiringan son', color: BLUE },
            { type: 'formula', latex: r`3 + \square = 8` },
            { type: 'write', text: '4, 5, 6, 7, 8 — 5 ta qadam' },
            { type: 'write', text: '$3 + 5 = 8$', color: GREEN },
          ],
          check: {
            question: r`$\square + 2 = 6$. Kvadratda qaysi son?`,
            choices: ['4', '8', '3'],
            answerIndex: 0,
            explanation: r`$6-2=4$. Tekshirish: $4+2=6$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Birinchi sonni ham sanab yuborish: $5+3$ ni «$5, 6, 7$» deb sanab, $7$ chiqarish — \emph{noto'g'ri}. $5$ allaqachon bor, uning \textbf{keyingi} sonidan boshlaymiz: «$6, 7, 8$». $5+3=8$.
\end{remark}
\begin{remark}[2-xato]
Orqaga sanashni kamayuvchining o'zidan boshlash: $8-3$ ni «$8, 7, 6$» deb, $6$ chiqarish — \emph{noto'g'ri}. To'g'risi: «$7, 6, 5$». $8-3=5$.
\end{remark}
\begin{remark}[3-xato]
Amalni noto'g'ri tanlash. «$7$ ta olma bor edi, $2$ tasini yedi» — olmalar \textbf{kamaydi}, demak ayiramiz: $7-2=5$, $7+2=9$ emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi ehtiyot bo'ladigan joylar. Birinchi xato: besh qo'shuv uchni «besh, olti, yetti» deb sanash. Natija yetti chiqadi — bu xato! Besh bizda allaqachon bor, keyingi sondan boshlaymiz: olti, yetti, sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$5 + 3$: 5, 6, 7 → 7 ✗', color: RED },
            { type: 'write', text: '$5 + 3$: 6, 7, 8 → 8 ✓', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato ayirishda: sakkiz ayiruv uchni «sakkiz, yetti, olti» deb sanash. Yo'q! Orqaga ham keyingi qadamdan boshlaymiz: yetti, olti, besh. Tekshirish ham yordam beradi: olti qo'shuv uch to'qqiz, sakkiz emas.`,
          board: [
            { type: 'write', text: '$8 - 3$: 8, 7, 6 → 6 ✗', color: RED },
            { type: 'write', text: '$8 - 3$: 7, 6, 5 → 5 ✓', color: GREEN },
            { type: 'write', text: 'Tekshirish: $5 + 3 = 8$ ✓' },
          ],
        },
        {
          say: r`Uchinchi xato: amalni adashtirish. Yettita olma bor edi, ikkitasini yedi. Ba'zilar qo'shib, to'qqiz deyishadi. Lekin yegan olma kamayadi-ku! Demak ayiramiz: yetti ayiruv ikki — besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '7 ta olma, 2 tasini yedi', color: BLUE },
            { type: 'write', text: '$7 + 2 = 9$ ✗', color: RED },
            { type: 'write', text: '$7 - 2 = 5$ ✓', color: GREEN },
            { type: 'write', text: 'Yedi — kamaydi — ayiramiz!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'Jasurda 6 ta daftar bor edi, 4 tasini singlisiga berdi. Nechta qoldi?',
            choices: ['2', '10', '3'],
            answerIndex: 0,
            explanation: r`«Berdi» — daftarlar kamaydi, ayiramiz: $6-4=2$. Tekshirish: $2+4=6$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Qo'shish — birlashtirish: $3+4=7$; qo'shiluvchilar va yig'indi. Katta sondan oldinga sanaymiz.
\item O'rin almashtirsak, yig'indi o'zgarmaydi: $2+6=6+2$.
\item Ayirish — olib tashlash: $9-4=5$; kamayuvchi, ayriluvchi, ayirma. Orqaga sanaymiz.
\item Tekshirish: $5+4=9$.
\end{itemize}
\textbf{Keyingi dars:} $20$ gacha sonlar — o'nlik va birliklar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Qo'shish — birlashtirish: katta sondan boshlab oldinga sanaymiz. Ayirish — olib tashlash: orqaga sanaymiz. Ayirishni esa doim qo'shish bilan tekshirib olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`3 + 4 = 7 \qquad 9 - 4 = 5` },
            { type: 'write', text: "Qo'shish — oldinga, ayirish — orqaga" },
            { type: 'write', text: 'Tekshirish: $5 + 4 = 9$', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Alining olmalariga qaytamiz: uch qo'shuv ikki — besh olma bo'ldi, bittasini berdi — to'rtta qoldi. Siz endi bu masalani o'zingiz yecha olasiz! Keyingi darsda yigirmagacha sonlar bilan tanishamiz.`,
          board: [
            { type: 'write', text: '$3 + 2 = 5$, $5 - 1 = 4$', color: GREEN },
            { type: 'write', text: 'Alida 4 ta olma qoldi' },
            { type: 'write', text: 'Keyingi dars: 20 gacha sonlar' },
          ],
        },
      ],
    },
  ],
};
