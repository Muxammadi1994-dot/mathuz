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
/** a rectangle cols × rows of unit squares (side s), bottom-left corner at (x, y), with grey grid lines */
const grid = (cols: number, rows: number, x: number, y: number, s = 1): A[] => [
  rect(x, y, x + cols * s, y + rows * s),
  ...range(1, cols).map(
    (c): A => ({ type: 'line', from: [x + c * s, y], to: [x + c * s, y + rows * s], color: GRAY }),
  ),
  ...range(1, rows).map(
    (k): A => ({ type: 'line', from: [x, y + k * s], to: [x + cols * s, y + k * s], color: GRAY }),
  ),
];
/** side labels of a rectangle drawn with grid(): width below, height on the left */
const sides = (cols: number, rows: number, x: number, y: number, s: number, unit: string): A[] => [
  { type: 'point', at: [x + (cols * s) / 2 - 0.6, y - 1.6], label: `${cols} ${unit}` },
  { type: 'point', at: [x - 2.2, y + (rows * s) / 2 - 0.4], label: `${rows} ${unit}` },
];

/** 3-sinf. Tushuncha darsi: to'g'ri to'rtburchakning yuzi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s3',
  conceptId: 'g3-area-rect',
  locale: 'uz',
  grade: 3,
  plan: {
    title: "To'g'ri to'rtburchakning yuzi",
    objectives: [
      "Yuza — shakl egallagan joy ekanini va uni kvadratchalar bilan o'lchashni tushuntira oladi",
      'Yuza birliklarini biladi: sm², dm², m²',
      "To'g'ri to'rtburchak yuzini S = a · b, kvadratnikini S = a · a formulasi bilan topa oladi",
      "Murakkab shakl yuzini to'g'ri to'rtburchaklarga bo'lib topa oladi",
      "Yuza va perimetrni farqlaydi; yuza va bir tomon bo'yicha ikkinchi tomonni topa oladi",
    ],
    prerequisites: ["To'g'ri to'rtburchak va kvadrat", 'Perimetr', "Ko'paytirish jadvali"],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: perimetr va qator-ustun',
        goal: "Perimetrni va ko'paytirishni qator-ustun sifatida yangilash",
        keyPoints: ['P = (a + b) · 2', '3 qator, har birida 5 tadan: 5 · 3 = 15'],
        exampleIdeas: ['4 sm va 2 sm → P = 12 sm'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Qaysi gilam katta?',
        goal: "Perimetri teng shakllar har xil joy egallashini ko'rsatish",
        keyPoints: ['6 × 2 va 4 × 4 — ikkalasida P = 16', 'Qaysi biri polni ko‘proq yopadi?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Kvadratchalar bilan qoplaymiz',
        goal: "Kataklarni sanash ko'paytirishga aylanishini kashf qilish",
        keyPoints: ['6 × 2 = 12 katak, 4 × 4 = 16 katak', 'Qatorlar × har qatordagi kataklar'],
        exampleIdeas: ['5 × 3 = 15 katak'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif va formula",
        goal: 'Yuza, yuza birliklari va S = a · b formulasining sababi',
        keyPoints: [
          'Yuza — shakl egallagan joy',
          '1 sm² — tomoni 1 sm kvadrat',
          'S = a · b, kvadrat: S = a · a',
          '1 dm² = 100 sm²',
        ],
        exampleIdeas: ['7 sm × 4 sm = 28 sm²'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Murakkab shakl va teskari masala',
        goal: "Shaklni to'g'ri to'rtburchaklarga bo'lish; yuzadan tomonni topish",
        keyPoints: [
          'L-shakl: 12 + 4 = 16 yoki 8 + 8 = 16',
          'b = S : a',
          'Birliklar bir xil bo‘lsin',
        ],
        exampleIdeas: ['S = 24 sm², a = 6 sm → b = 4 sm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Xona poli → kafel → har xil birliklar → yuza va perimetrni solishtirish → ikki bosqichli masala',
        keyPoints: [
          '5 m × 4 m',
          'Kvadrat kafel 3 dm',
          '1 dm × 3 sm',
          '1 × 9 va 3 × 3',
          'S = 36 m², a = 9 m, to‘siq?',
        ],
        exampleIdeas: ['20 m²', '9 dm²', '30 sm²', 'P: 20 va 12', '26 m'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Qo'shib qo'yish, birlikni noto'g'ri yozish, yuza va perimetrni adashtirish",
        keyPoints: ['S = 5 + 3 ✗', 'S = 15 sm ✗ (sm² bo‘lishi kerak)', 'S = (a + b) · 2 ✗'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ['S = a · b', 'Yuza — kvadrat birliklarda', 'Perimetr — atrof, yuza — ichi'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Perimetr} — shakl atrofining uzunligi: to'g'ri to'rtburchakda $P = (a + b) \cdot 2$. $\ 5$ sm va $3$ sm li to'g'ri to'rtburchak: $P = (5 + 3) \cdot 2 = 16$ sm.

Narsalar qator-qator terilgan bo'lsa, ularni ko'paytirib sanaymiz: $3$ qatorda $5$ tadan — $5 \cdot 3 = 15$ ta.`,
      steps: [
        {
          say: r`Salom, do'stim! Avval o'tgan narsani eslaylik. To'g'ri to'rtburchakning atrofi — perimetr. Uzunligi besh santimetr, eni uch santimetr bo'lsa: besh qo'shuv uch — sakkiz, karra ikki — o'n olti santimetr. Chumoli atrofini aylanib, o'n olti santimetr yuradi.`,
          board: [
            { type: 'write', text: r`$P = (5 + 3) \cdot 2 = 16$ sm`, color: BLUE },
            rect(-3.5, -2.1, 3.5, 2.1),
            { type: 'point', at: [-0.6, -3.7], label: '5 sm' },
            { type: 'point', at: [-5.7, -0.4], label: '3 sm' },
          ],
        },
        {
          say: r`Yana bir narsani eslaylik: bog'da daraxtlar uchta qatorda, har qatorda beshtadan ekilgan. Bittalab sanash shart emas — besh karra uch, o'n beshta daraxt. Bu ikkala bilim bugun birlashadi.`,
          board: [
            {
              type: 'write',
              text: r`$3$ qator, har birida $5$ ta: $5 \cdot 3 = 15$`,
              color: GREEN,
            },
            ...range(0, 15).map(
              (k): A => ({
                type: 'circle',
                center: [-3.2 + 1.6 * (k % 5), 1.6 - 1.6 * Math.floor(k / 5)],
                r: 0.45,
              }),
            ),
          ],
        },
        {
          say: r`Qani, eslaylik: to'g'ri to'rtburchakning tomonlari to'rt santimetr va ikki santimetr. Uning perimetri qancha?`,
          board: [{ type: 'write', text: r`$4$ sm va $2$ sm: $\ P = \ ?$`, color: RED }],
          check: {
            question: 'Tomonlari $4$ sm va $2$ sm bo‘lgan to‘g‘ri to‘rtburchakning perimetri:',
            choices: ['$12$ sm', '$8$ sm', '$6$ sm', '$10$ sm'],
            answerIndex: 0,
            explanation: r`$P = (4 + 2) \cdot 2 = 12$ sm. ($8 = 4 \cdot 2$ — ko'paytma; $6 = 4 + 2$ — faqat ikki tomon; $10 = 4 + 2 + 4$ — bitta tomon unutilgan.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Ikkita gilam bor: birinchisi $6$ m ga $2$ m, ikkinchisi $4$ m ga $4$ m. Ikkalasining perimetri $16$ m. Qaysi gilam polni ko'proq yopadi?
\end{example}
Perimetr atrofning uzunligini aytadi, lekin shakl \emph{ichida} qancha joy borligini aytmaydi. Buning uchun yangi kattalik kerak — \textbf{yuza}.`,
      steps: [
        {
          say: r`Oyim yangi gilam olmoqchi. Do'konda ikkita gilam bor: biri olti metrga ikki metr — uzun va tor, ikkinchisi to'rt metrga to'rt metr — kvadrat. Perimetrlarini hisoblaymiz: olti qo'shuv ikki — sakkiz, karra ikki — o'n olti. To'rt karra to'rt — ham o'n olti! Perimetrlar teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$6 \times 2$: $\ P = 16$ m`, color: BLUE },
            { type: 'write', text: r`$4 \times 4$: $\ P = 16$ m`, color: BLUE },
            rect(-7.5, -1, -1.5, 1),
            rect(1, -2, 5, 2),
          ],
        },
        {
          say: r`Lekin gilamlar bir xil joyni yopadimi? Ko'rinib turibdiki, yo'q. Perimetr faqat atrofni o'lchaydi, ichidagi joyni emas. Shakl ichidagi joyni o'lchash uchun yangi kattalik kerak — yuza. Bo'yoq, kafel, maysa, gilam — hammasida yuza kerak.`,
          board: [
            { type: 'write', text: 'Perimetr teng — joy ham tengmi?', color: RED },
            { type: 'write', text: 'Ichidagi joy — yuza', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Gilamlarni bir xil kvadratchalar bilan qoplaymiz (har bir kvadratchaning tomoni $1$ m):
\begin{itemize}
\item $6 \times 2$ gilam: $2$ qator, har birida $6$ ta — $6 \cdot 2 = 12$ kvadratcha;
\item $4 \times 4$ gilam: $4$ qator, har birida $4$ ta — $4 \cdot 4 = 16$ kvadratcha.
\end{itemize}
Ikkinchi gilam polni ko'proq yopadi. Kvadratchalarni bittalab sanash shart emas: qatorlar sonini bir qatordagi kvadratchalar soniga ko'paytiramiz.`,
      steps: [
        {
          say: r`Keling, gilamlarni bir xil kvadratchalar bilan qoplab chiqamiz. Har bir kvadratchaning tomoni bir metr. Birinchi gilamda ikkita qator, har birida oltita — o'n ikkita kvadratcha. Ikkinchisida to'rtta qator, har birida to'rttadan — o'n olti. Kvadrat gilam polni ko'proq yopadi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$6 \cdot 2 = 12$ kvadratcha`, color: BLUE },
            { type: 'write', text: r`$4 \cdot 4 = 16$ kvadratcha`, color: GREEN },
            ...grid(6, 2, -7.5, -1),
            ...grid(4, 4, 1, -2),
          ],
        },
        {
          say: r`Qarang, kvadratchalarni bittalab sanash shart emas. Har bir qatorda nechta kvadratcha bor — bu shaklning uzunligi. Nechta qator bor — bu eni. Uzunlikni enga ko'paytirsak, hammasi chiqadi. Sinfdagi partalarni sanaganday!`,
          board: [
            { type: 'write', text: 'Bir qatordagi kvadratchalar × qatorlar soni', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz: bu to'g'ri to'rtburchakda nechta kvadratcha bor? Bittalab sanamang — ko'paytiring!`,
          board: [
            { type: 'write', text: 'Nechta kvadratcha?', color: RED },
            ...grid(5, 3, -3.75, -2.25, 1.5),
          ],
          check: {
            question: 'To‘g‘ri to‘rtburchakda nechta kvadratcha bor?',
            choices: ['$15$', '$8$', '$16$', '$53$'],
            answerIndex: 0,
            explanation: r`$3$ qator, har birida $5$ ta: $5 \cdot 3 = 15$. ($8 = 5 + 3$ — qo'shilgan; $16$ — bu perimetr $(5 + 3) \cdot 2$; $53$ — raqamlar yonma-yon.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Shaklning \textbf{yuzi} — u egallagan joyning kattaligi. Yuza kvadratchalar bilan o'lchanadi: tomoni $1$ sm bo'lgan kvadratning yuzi — $1$ \textbf{kvadrat santimetr} ($1 \text{ sm}^2$). Shuningdek, $1 \text{ dm}^2$, $\ 1 \text{ m}^2$.
\end{definition}
\begin{rule}
To'g'ri to'rtburchakning yuzi uzunligi bilan enining ko'paytmasiga teng: $\ S = a \cdot b$. Kvadratniki: $\ S = a \cdot a$.
\end{rule}
\textbf{Nega?} $a \times b$ to'g'ri to'rtburchakda $b$ ta qator bor, har bir qatorda $a$ ta $1 \text{ sm}^2$ li kvadratcha. Jami $a \cdot b$ ta.

Masalan, tomoni $1$ dm $= 10$ sm bo'lgan kvadratda $10 \cdot 10 = 100$ ta kvadrat santimetr bor: $1 \text{ dm}^2 = 100 \text{ sm}^2$.`,
      steps: [
        {
          say: r`Endi aniq qilib aytamiz. Shaklning yuzi — u egallagan joyning kattaligi. Yuzani kvadratchalar bilan o'lchaymiz. Tomoni bir santimetr bo'lgan kvadratcha — bir kvadrat santimetr. Uni sm va yonida kichkina ikki deb yozamiz. Kattaroq birliklar ham bor: kvadrat detsimetr, kvadrat metr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Yuza — shakl egallagan joy', color: BLUE },
            { type: 'write', text: r`Birlik: $1 \text{ sm}^2$ — tomoni $1$ sm kvadrat` },
            { type: 'write', text: r`Yana: $\text{dm}^2$, $\ \text{m}^2$` },
            rect(-1, -1, 1, 1),
            { type: 'point', at: [-0.9, -2.6], label: '1 sm' },
            { type: 'point', at: [-0.9, 0], label: '1 sm²' },
          ],
        },
        {
          say: r`Endi formula. Uzunligi a, eni b bo'lgan to'g'ri to'rtburchakda b ta qator bor, har bir qatorda a tadan kvadratcha. Demak, yuza — a karra b. Uni katta S harfi bilan belgilaymiz. Kvadratda tomonlar teng: S teng a karra a.`,
          board: [
            { type: 'formula', latex: r`S = a \cdot b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Kvadrat: $S = a \cdot a$`, color: BLUE },
            ...grid(5, 3, -3.75, -2.25, 1.5),
            { type: 'point', at: [-0.4, -3.9], label: 'a' },
            { type: 'point', at: [-5, -0.4], label: 'b' },
          ],
        },
        {
          say: r`Bir qiziq narsa. Tomoni bir detsimetr — ya'ni o'n santimetr — bo'lgan kvadratga nechta kvadrat santimetr sig'adi? O'nta qator, har birida o'ntadan — yuzta! Demak, bir kvadrat detsimetr — yuz kvadrat santimetr. Kichkina kvadrat ko'rinadi-yu, ichida yuzta katak bor.`,
          board: [
            {
              type: 'write',
              text: r`$1 \text{ dm}^2 = 10 \cdot 10 = 100 \text{ sm}^2$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
            ...grid(10, 10, -3.5, -3.5, 0.7),
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Daftar varag'idagi to'g'ri to'rtburchakning uzunligi yetti santimetr, eni to'rt santimetr. Uning yuzi qancha? Birligini ham to'g'ri tanlang.`,
          board: [{ type: 'write', text: r`$a = 7$ sm, $\ b = 4$ sm, $\ S = \ ?$`, color: RED }],
          check: {
            question: 'To‘g‘ri to‘rtburchakning yuzi:',
            choices: [r`$28 \text{ sm}^2$`, '$28$ sm', r`$22 \text{ sm}^2$`, r`$11 \text{ sm}^2$`],
            answerIndex: 0,
            explanation: r`$S = 7 \cdot 4 = 28 \text{ sm}^2$. ($28$ sm — birlik noto'g'ri, yuza kvadrat birlikda; $22 = (7 + 4) \cdot 2$ — perimetr; $11 = 7 + 4$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Murakkab shakl.} Shaklni to'g'ri to'rtburchaklarga bo'lamiz va yuzlarini qo'shamiz. Rasmdagi shaklni gorizontal kessak: $6 \cdot 2 + 2 \cdot 2 = 12 + 4 = 16 \text{ sm}^2$; vertikal kessak: $2 \cdot 4 + 4 \cdot 2 = 8 + 8 = 16 \text{ sm}^2$. Javob bir xil!

\textbf{Teskari masala.} Yuza va bitta tomon ma'lum bo'lsa: $\ b = S : a$. Masalan, $S = 24 \text{ sm}^2$, $a = 6$ sm $\Rightarrow b = 24 : 6 = 4$ sm.

\textbf{Muhim:} ko'paytirishdan oldin tomonlarni bir xil birlikka keltiramiz.`,
      steps: [
        {
          say: r`Endi qiyinroq shakl: u «G» harfiga o'xshaydi. Bunday shakl uchun tayyor formula yo'q. Lekin uni ikkita to'g'ri to'rtburchakka bo'lish mumkin! Gorizontal kessak: pastki qism olti karra ikki — o'n ikki, tepadagi kichik qism ikki karra ikki — to'rt. Jami o'n olti kvadrat santimetr.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$6 \cdot 2 + 2 \cdot 2 = 12 + 4 = 16 \text{ sm}^2$`,
              color: GREEN,
            },
            {
              type: 'polygon',
              points: [
                [-3.6, -2.4],
                [3.6, -2.4],
                [3.6, 0],
                [-1.2, 0],
                [-1.2, 2.4],
                [-3.6, 2.4],
              ],
            },
            { type: 'line', from: [-3.6, 0], to: [-1.2, 0], color: RED },
            { type: 'point', at: [-0.6, -4], label: '6 sm' },
            { type: 'point', at: [3.9, -1.6], label: '2 sm' },
            { type: 'point', at: [-3.2, 2.6], label: '2 sm' },
            { type: 'point', at: [-6, -0.4], label: '4 sm' },
          ],
        },
        {
          say: r`Boshqacha ham kesish mumkin — vertikal. Chap qism ikki karra to'rt — sakkiz, o'ng qism to'rt karra ikki — sakkiz. Jami yana o'n olti! Qanday kessangiz ham, javob bir xil chiqadi — bu yaxshi tekshiruv. Teskari masala ham bor: yuza yigirma to'rt, bir tomon olti bo'lsa, ikkinchi tomon — yigirma to'rt bo'lingan olti, to'rt santimetr.`,
          board: [
            {
              type: 'write',
              text: r`$2 \cdot 4 + 4 \cdot 2 = 8 + 8 = 16 \text{ sm}^2$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: r`Teskari: $b = S : a$`, color: BLUE },
            { type: 'box', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-3.6, -2.4],
                [3.6, -2.4],
                [3.6, 0],
                [-1.2, 0],
                [-1.2, 2.4],
                [-3.6, 2.4],
              ],
            },
            { type: 'line', from: [-1.2, 0], to: [-1.2, -2.4], color: RED },
          ],
        },
        {
          say: r`Endi siz. To'g'ri to'rtburchakning yuzi yigirma to'rt kvadrat santimetr, uzunligi olti santimetr. Eni necha santimetr?`,
          board: [
            {
              type: 'write',
              text: r`$S = 24 \text{ sm}^2$, $\ a = 6$ sm, $\ b = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: 'To‘g‘ri to‘rtburchakning eni:',
            choices: ['$4$ sm', '$18$ sm', '$144$ sm', '$6$ sm'],
            answerIndex: 0,
            explanation: r`$b = S : a = 24 : 6 = 4$ sm; tekshiruv: $6 \cdot 4 = 24$. ($18 = 24 - 6$; $144 = 24 \cdot 6$; $6$ sm bo'lsa, $S = 36 \text{ sm}^2$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Xonaning uzunligi $5$ m, eni $4$ m. Polning yuzini toping.
\end{example}
\begin{solution}
$S = 5 \cdot 4 = 20 \text{ m}^2$.
\end{solution}
\begin{example}
Kvadrat shaklidagi kafelning tomoni $3$ dm. Uning yuzini toping.
\end{example}
\begin{solution}
$S = 3 \cdot 3 = 9 \text{ dm}^2$.
\end{solution}
\begin{example}
To'g'ri to'rtburchakning uzunligi $1$ dm, eni $3$ sm. Yuzini toping.
\end{example}
\begin{solution}
$1$ dm $= 10$ sm; $\ S = 10 \cdot 3 = 30 \text{ sm}^2$.
\end{solution}
\begin{example}
$1 \times 9$ va $3 \times 3$ (sm) shakllarining yuzlari va perimetrlarini solishtiring.
\end{example}
\begin{solution}
Yuzlar teng: $9 \text{ sm}^2$. Perimetrlar: $(1 + 9) \cdot 2 = 20$ sm va $3 \cdot 4 = 12$ sm.
\end{solution}
\begin{example}
To'g'ri to'rtburchak shaklidagi bog'ning yuzi $36 \text{ m}^2$, uzunligi $9$ m. Bog' atrofiga necha metr to'siq kerak?
\end{example}
\begin{solution}
Eni: $36 : 9 = 4$ m. To'siq — perimetr: $(9 + 4) \cdot 2 = 26$ m.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: xonaning uzunligi besh metr, eni to'rt metr. Polga nechta kvadrat metr gilam kerak? Besh karra to'rt — yigirma kvadrat metr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $S = 5 \cdot 4 = 20 \text{ m}^2$`, color: GREEN },
            ...grid(5, 4, -3, -2.4, 1.2),
            ...sides(5, 4, -3, -2.4, 1.2, 'm'),
          ],
        },
        {
          say: r`Ikkinchisi: kvadrat shaklidagi kafelning tomoni uch detsimetr. Uning yuzi qancha? Birlikka e'tibor bering.`,
          board: [{ type: 'write', text: r`2) Kvadrat kafel, $a = 3$ dm`, color: BLUE }],
          check: {
            question: 'Kafelning yuzi:',
            choices: [r`$9 \text{ dm}^2$`, r`$12 \text{ dm}^2$`, r`$6 \text{ dm}^2$`, '$9$ dm'],
            answerIndex: 0,
            explanation: r`$S = 3 \cdot 3 = 9 \text{ dm}^2$. ($12 = 3 \cdot 4$ — perimetr; $6 = 3 + 3$; $9$ dm — birlik noto'g'ri.)`,
          },
        },
        {
          say: r`Uchinchisi — ehtiyot bo'ling! Uzunligi bir detsimetr, eni uch santimetr. Birliklar har xil. Avval bir xil birlikka keltiring, keyin ko'paytiring.`,
          board: [{ type: 'write', text: r`3) $a = 1$ dm, $\ b = 3$ sm`, color: BLUE }],
          check: {
            question: 'Yuzi qancha?',
            choices: [
              r`$30 \text{ sm}^2$`,
              r`$3 \text{ sm}^2$`,
              r`$13 \text{ sm}^2$`,
              r`$26 \text{ sm}^2$`,
            ],
            answerIndex: 0,
            explanation: r`$1$ dm $= 10$ sm: $S = 10 \cdot 3 = 30 \text{ sm}^2$. ($3 = 1 \cdot 3$ — birliklar aralashgan; $13 = 10 + 3$; $26 = (10 + 3) \cdot 2$ — perimetr.)`,
          },
        },
        {
          say: r`To'rtinchisi — qiziq tajriba. To'qqizta kvadratchadan ikki xil shakl yasaymiz: bir qatorga terib, uzun tasma — bir karra to'qqiz; yoki uch qatorga — kvadrat, uch karra uch. Ikkalasining yuzi to'qqiz. Perimetrlari-chi? Qaysi birining perimetri katta?`,
          board: [
            {
              type: 'write',
              text: r`4) $1 \times 9$ va $3 \times 3$: $\ S = 9 \text{ sm}^2$`,
              color: BLUE,
            },
            ...grid(9, 1, -7.2, 2, 1.2),
            ...grid(3, 3, -1.8, -4.4, 1.2),
          ],
          check: {
            question: 'Qaysi shaklning perimetri katta?',
            choices: [
              r`$1 \times 9$ tasmaniki ($20$ sm)`,
              r`$3 \times 3$ kvadratniki ($12$ sm)`,
              'Teng, chunki yuzlar teng',
              'Ikkalasi 9 sm',
            ],
            answerIndex: 0,
            explanation: r`Tasma: $(1 + 9) \cdot 2 = 20$ sm; kvadrat: $3 \cdot 4 = 12$ sm. Yuzlari teng bo'lsa ham perimetrlar har xil — yuza va perimetr har xil narsalar.`,
          },
        },
        {
          say: r`Va ikki bosqichli masala. Bog'ning yuzi o'ttiz olti kvadrat metr, uzunligi to'qqiz metr. Bog' atrofiga necha metr to'siq kerak? Diqqat: to'siq — bu atrof, ya'ni perimetr. Uni topish uchun avval enini bilish kerak.`,
          board: [
            { type: 'write', text: r`5) $S = 36 \text{ m}^2$, $\ a = 9$ m`, color: BLUE },
            { type: 'write', text: r`$b = 36 : 9 = \ ?$, $\quad P = \ ?$` },
          ],
          check: {
            question: 'Necha metr to‘siq kerak?',
            choices: ['$26$ m', '$13$ m', '$4$ m', '$90$ m'],
            answerIndex: 0,
            explanation: r`Eni $36 : 9 = 4$ m; to'siq $P = (9 + 4) \cdot 2 = 26$ m. ($13 = 9 + 4$ — ikkiga ko'paytirilmagan; $4$ m — bu eni; $90 = (36 + 9) \cdot 2$ — yuza tomon o'rnida olingan.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Tomonlarni qo'shish: «$S = 5 + 3 = 8$» — \emph{noto'g'ri}. Yuza — kvadratchalar soni: $S = 5 \cdot 3 = 15 \text{ sm}^2$.
\end{remark}
\begin{remark}[2-xato]
Birlikni noto'g'ri yozish: «$S = 15$ sm» — \emph{noto'g'ri}. Santimetr — uzunlik birligi, yuza esa kvadrat santimetrda: $15 \text{ sm}^2$.
\end{remark}
\begin{remark}[3-xato]
Yuza va perimetrni adashtirish: yuza uchun «$(a + b) \cdot 2$» deb hisoblash. Perimetr — atrof (to'siq, ramka, lenta), yuza — ichi (gilam, bo'yoq, kafel).
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — tomonlarni qo'shib qo'yish: besh qo'shuv uch — sakkiz. Lekin besh karra uch to'rtburchakda o'n beshta kvadratcha bor! Ikkinchisi — birlikni noto'g'ri yozish: o'n besh santimetr. Santimetr — bu chiziqning uzunligi. Yuza kvadratchalarda, demak, o'n besh kvadrat santimetr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S = 5 + 3 = 8$ ✗`, color: RED },
            { type: 'write', text: r`$S = 15$ sm ✗`, color: RED },
            { type: 'write', text: r`To'g'ri: $S = 5 \cdot 3 = 15 \text{ sm}^2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — yuza va perimetrni adashtirish. Qanday ajratamiz? Atrofga kerak bo'ladigan narsalar — to'siq, ramka, lenta — perimetr. Ichini qoplaydigan narsalar — gilam, bo'yoq, kafel, maysa — yuza. Masalani o'qiganda o'zingizdan so'rang: menga atrof kerakmi yoki ichi?`,
          board: [
            { type: 'write', text: 'Atrof: to‘siq, ramka, lenta → perimetr', color: BLUE },
            { type: 'write', text: 'Ichi: gilam, bo‘yoq, kafel → yuza', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'g'ri to'rtburchakning tomonlari olti santimetr va ikki santimetr. Qaysi yozuv to'liq to'g'ri — ham son, ham birlik?`,
          board: [{ type: 'write', text: r`$6$ sm va $2$ sm — qaysi yozuv to'g'ri?`, color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$S = 6 \cdot 2 = 12 \text{ sm}^2$`,
              r`$S = 6 + 2 = 8 \text{ sm}^2$`,
              r`$S = 6 \cdot 2 = 12$ sm`,
              r`$S = (6 + 2) \cdot 2 = 16 \text{ sm}^2$`,
            ],
            answerIndex: 0,
            explanation: r`$S = 6 \cdot 2 = 12 \text{ sm}^2$ ✓. Ikkinchisida qo'shilgan; uchinchisida birlik noto'g'ri (sm — uzunlik); to'rtinchisi — perimetr, u $16$ sm bo'ladi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Yuza — shakl egallagan joy; birliklari $\text{sm}^2$, $\text{dm}^2$, $\text{m}^2$; $\ 1 \text{ dm}^2 = 100 \text{ sm}^2$.
\item To'g'ri to'rtburchak: $S = a \cdot b$; kvadrat: $S = a \cdot a$.
\item Murakkab shaklni to'g'ri to'rtburchaklarga bo'lamiz; teskari masala: $b = S : a$.
\item Perimetr — atrof (sm), yuza — ichi ($\text{sm}^2$).
\end{itemize}
\textbf{Keyingi mavzular:} katta sonlarni ko'paytirish; 5-sinfda — parallelepiped hajmi ($V = a \cdot b \cdot c$), u ham shu g'oyaga tayanadi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Yuza — shakl egallagan joy, u kvadrat birliklarda o'lchanadi. To'g'ri to'rtburchakda yuza — uzunlik karra en, kvadratda — tomon karra tomon. Murakkab shaklni to'g'ri to'rtburchaklarga bo'lamiz. Perimetr — atrof, yuza — ichi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`S = a \cdot b, \qquad S_{\text{kvadrat}} = a \cdot a` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Birliklar: $\text{sm}^2$, $\text{dm}^2$, $\text{m}^2$` },
            { type: 'write', text: 'Perimetr — atrof, yuza — ichi', color: GREEN },
          ],
        },
        {
          say: r`Uyda daftaringiz, kitobingiz yoki stolingizning yuzini hisoblab ko'ring — avval o'lchang, keyin ko'paytiring. Keyinroq hajmni ham xuddi shunday kubchalar bilan o'lchashni o'rganamiz. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'Keyingi: hajm — kubchalar bilan', color: GRAY }],
        },
      ],
    },
  ],
};
