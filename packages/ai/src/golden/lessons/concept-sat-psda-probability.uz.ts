import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Ikki o'yin kubigi natijalari jadvali: 6 × 6 katak, markazi (0; 0). */
const diceGrid = () => [
  {
    type: 'polygon' as const,
    points: [
      [-3, -3],
      [3, -3],
      [3, 3],
      [-3, 3],
    ] as P[],
  },
  ...[-2, -1, 0, 1, 2].flatMap((k) => [
    { type: 'line' as const, from: [k, -3] as P, to: [k, 3] as P },
    { type: 'line' as const, from: [-3, k] as P, to: [3, k] as P },
  ]),
  { type: 'point' as const, at: [-3.2, -3.8] as P, label: '1-kubik: 1 … 6' },
];

/** 9-sinf. Tushuncha darsi: ehtimollikning klassik ta'rifi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s3',
  conceptId: 'sat-psda-probability',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Ehtimollikning klassik ta’rifi',
    objectives: [
      'Tajriba, elementar natija, hodisa va qulay natijalarni ajrata oladi',
      'P(A) = m/n formulasini teng imkoniyatli natijalar uchun qo‘llay oladi',
      'Qarama-qarshi hodisa ehtimolligini P(Ā) = 1 − P(A) orqali topa oladi',
      'Ikki kubik, tanga va tanlash masalalarida natijalarni to‘g‘ri sanay oladi',
      'Natijalar teng imkoniyatli emasligi bilan bog‘liq xatoni taniy oladi',
    ],
    prerequisites: ['Oddiy kasrlar', 'Kombinatorika: ko‘paytirish qoidasi, guruhlashlar'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: variantlarni sanash',
        goal: 'Ko‘paytirish qoidasi va guruhlashlar sonini yangilash',
        keyPoints: ['Ikki kubik: 6 · 6 = 36', 'C(n, 2) = n(n − 1)/2'],
        exampleIdeas: ['Tanga 3 marta: 2³ = 8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Qaysi tikish foydaliroq?',
        goal: 'Imkoniyatni son bilan o‘lchash zaruratini ko‘rsatish',
        keyPoints: ['Ikki kubik: yig‘indi 7 mi yoki 8 mi?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Kubik tashlaymiz',
        goal: 'Chastota m/n ga yaqinlashishini payqash',
        keyPoints: ['«Juft son» — 3 ta natija 6 tadan', '600 tashlashda ≈ 300 marta'],
        exampleIdeas: ['«4 dan katta»'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Klassik ta’rif va xossalar',
        goal: 'P(A) = m/n ta’rifi, shartlari va xossalari; qarama-qarshi hodisa',
        keyPoints: [
          'Teng imkoniyatli elementar natijalar',
          'P(A) = m/n',
          '0 ≤ P(A) ≤ 1; mumkin bo‘lmagan — 0, muqarrar — 1',
          'P(Ā) = 1 − P(A)',
        ],
        exampleIdeas: ['3 qizil, 5 ko‘k, 2 yashil shar: ko‘k emas'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Hisoblash algoritmi',
        goal: 'Natijalarni yozish → n → m → bo‘lish; ikki kubik jadvali',
        keyPoints: [
          'Natijalar teng imkoniyatlimi?',
          'n ni sanash',
          'm ni sanash',
          'Tekshiruv: 0 ≤ P ≤ 1',
        ],
        exampleIdeas: ['Yig‘indi 7: 6/36'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Sonlar → ikki kubik → «hech bo‘lmaganda bitta» → guruhlash → imtihon',
        keyPoints: [
          '1–30: 4 ga bo‘linadi',
          'Ikki kubik: yig‘indi 8',
          'Tanga 3 marta: kamida bitta gerb',
          '10 o‘g‘il, 15 qiz: ikkalasi qiz',
          '20 chipta, 4 yutuqli, 2 ta olinadi: kamida bittasi yutuqli',
        ],
        exampleIdeas: ['7/30', '5/36', '7/8', '0,35', '7/19'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Teng imkoniyatli bo‘lmagan natijalar va tartibni hisobga olmaslik',
        keyPoints: [
          'Yig‘indi 2 … 12 — «11 ta natija»',
          '(2; 6) va (6; 2) ni bitta deb sanash',
          'Ehtimollik 1 dan katta chiqishi',
        ],
        exampleIdeas: ['Ikki tanga: bitta gerb, bitta raqam → 1/2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Tushunchani jamlash',
        keyPoints: [
          'P(A) = m/n — faqat teng imkoniyatli natijalar uchun.',
          '0 ≤ P(A) ≤ 1, P(Ā) = 1 − P(A).',
          '«Kamida bitta» — qarama-qarshi hodisa orqali.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Ko'paytirish qoidasi:} birinchi tanlovni $a$ usulda, ikkinchisini $b$ usulda qilish mumkin bo'lsa, ikkalasini birga $a \cdot b$ usulda qilish mumkin. Masalan, ikki o'yin kubigi tashlanganda $6 \cdot 6 = 36$ ta natija, tanga $3$ marta tashlanganda $2^3 = 8$ ta natija bor.

$n$ ta elementdan $2$ tasini tartibsiz tanlashlar soni: $C_n^2 = \frac{n(n - 1)}{2}$. Masalan, $C_{10}^2 = 45$.`,
      steps: [
        {
          say: r`Salom! Bugun tasodifni son bilan o'lchashni o'rganamiz — ehtimollik bilan tanishamiz. Buning uchun avval variantlarni sanay olishimiz kerak. Ko'paytirish qoidasini eslaylik: ikki kubik tashlansa, birinchisida olti natija, ikkinchisida ham olti — jami o'ttiz olti juftlik.`,
          board: [
            { type: 'write', text: "Ko'paytirish qoidasi", color: BLUE },
            { type: 'write', text: r`Ikki kubik: $6 \cdot 6 = 36$ natija` },
            { type: 'write', text: r`$(1; 1),\ (1; 2),\ \ldots,\ (6; 6)$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Yana bir formula kerak bo'ladi: en ta narsadan ikkitasini tartibsiz tanlash — en karra en ayiruv bir, bo'lingan ikki. Masalan, o'n kishidan ikki kishilik guruh tuzish — qirq besh usul.`,
          board: [
            {
              type: 'formula',
              latex: r`C_n^2 = \frac{n(n - 1)}{2},\qquad C_{10}^2 = \frac{10 \cdot 9}{2} = 45`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Tanga uch marta ketma-ket tashlanadi. Nechta turli natija bo'lishi mumkin — masalan, gerb, gerb, raqam?`,
          board: [{ type: 'write', text: r`Tanga $3$ marta: natijalar soni $= \ ?$`, color: RED }],
          check: {
            question: r`Tanga $3$ marta tashlanganda nechta turli natija bor?`,
            choices: ['$3$', '$6$', '$8$', '$9$'],
            answerIndex: 2,
            explanation: r`Har bir tashlashda $2$ natija: $2 \cdot 2 \cdot 2 = 8$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Ikki do'st ikkita o'yin kubigini tashlaydi. Ali «ochkolar yig'indisi $7$ chiqadi» deb, Vali «yig'indi $8$ chiqadi» deb tikadi. Kimning imkoniyati ko'proq? «Bir xil — ikkalasi ham bitta son» degan javob to'g'rimi? Imkoniyatni taxmin bilan emas, aniq son bilan o'lchash kerak.`,
      steps: [
        {
          say: r`Endi bir o'yin. Ali va Vali ikkita kubik tashlaydi. Ali ochkolar yig'indisi yetti chiqadi, deydi, Vali — sakkiz chiqadi, deydi. Kimning imkoniyati ko'proq? Ko'pchilik «bir xil» deb javob beradi. Shunday-mi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ikki kubik', color: BLUE },
            { type: 'write', text: r`Ali: yig'indi $= 7$, $\quad$ Vali: yig'indi $= 8$` },
            { type: 'write', text: 'Kimning imkoniyati ko‘proq?', color: RED },
          ],
        },
        {
          say: r`Bunday savollar sug'urtada, ob-havo bashoratida, sifat nazoratida har kuni beriladi. Ularga taxmin bilan emas, aniq son bilan javob berish kerak. Bu son — ehtimollik. Darsning oxirida Ali va Vali bahsiga aniq javob beramiz.`,
          board: [
            { type: 'write', text: 'Imkoniyatni son bilan o‘lchaymiz', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Bitta kubik tashlaganda $6$ ta natija bor va ularning hech biri boshqasidan afzal emas. «Juft son chiqadi» hodisasiga $3$ ta natija ($2$, $4$, $6$) qulay. Tajribada kubikni $600$ marta tashlasak, juft son taxminan $300$ marta chiqadi: chastota $\frac{300}{600} = \frac{1}{2}$ ga yaqin. Bu son qulay natijalar ulushi bilan bir xil: $\frac{3}{6} = \frac{1}{2}$.`,
      steps: [
        {
          say: r`Keling, kubikdan boshlaymiz. Bitta kubikda olti natija: birdan oltigacha, ularning hech biri boshqasidan afzal emas — kubik to'g'ri yasalgan. «Juft son chiqadi» hodisasiga uchta natija mos: ikki, to'rt, olti. Bunday natijalar qulay natijalar deyiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Natijalar: $1,\ 2,\ 3,\ 4,\ 5,\ 6$ — $6$ ta`, color: BLUE },
            { type: 'write', text: r`«Juft»: $2,\ 4,\ 6$ — $3$ ta qulay` },
          ],
        },
        {
          say: r`Endi tajriba. Kubikni olti yuz marta tashlaganmiz, deylik — juft son taxminan uch yuz marta chiqadi. Chastota uch yuz bo'lingan olti yuz, ya'ni yarim. Qarang: bu aynan qulay natijalar ulushi — uch bo'lingan olti! Tajriba qancha ko'p bo'lsa, chastota shu songa shuncha yaqin bo'ladi.`,
          board: [
            { type: 'write', text: r`$600$ tashlash: juft $\approx 300$ marta` },
            { type: 'formula', latex: r`\frac{300}{600} \approx \frac{1}{2} = \frac{3}{6}` },
            { type: 'write', text: 'Qulay natijalar ulushi!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: kubik tashlanganda to'rtdan katta son chiqishi imkoniyati qanday son bilan o'lchanadi? Qulay natijalarni sanang.`,
          board: [{ type: 'write', text: r`«$4$ dan katta» — ?`, color: RED }],
          check: {
            question: r`Kubikda $4$ dan katta son chiqish ehtimolligi:`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{1}{3}$`, r`$\frac{2}{3}$`, r`$\frac{1}{6}$`],
            answerIndex: 1,
            explanation: r`Qulay natijalar $5$ va $6$ — $2$ ta, jami $6$ ta: $\frac{2}{6} = \frac{1}{3}$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Tajribaning $n$ ta \textbf{teng imkoniyatli} elementar natijasi bo'lsin va ulardan $m$ tasi $A$ hodisaga \textbf{qulay} bo'lsin. U holda $A$ hodisaning \textbf{ehtimolligi}
\[ P(A) = \frac{m}{n}. \]
\end{definition}
\begin{property}
1) $0 \le m \le n$, shuning uchun $0 \le P(A) \le 1$. 2) Mumkin bo'lmagan hodisa ($m = 0$): $P = 0$; muqarrar hodisa ($m = n$): $P = 1$. 3) $A$ ga \textbf{qarama-qarshi} hodisa $\bar{A}$ («$A$ ro'y bermaydi») ga qolgan $n - m$ natija qulay:
\[ P(\bar{A}) = \frac{n - m}{n} = 1 - P(A). \]
\end{property}
\begin{example}
Xaltada $3$ qizil, $5$ ko'k va $2$ yashil shar. $P(\text{ko'k}) = \frac{5}{10} = \frac{1}{2}$, $\ P(\text{ko'k emas}) = 1 - \frac{1}{2} = \frac{1}{2}$.
\end{example}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Tajribaning en ta teng imkoniyatli natijasi bo'lsin, ulardan em tasi A hodisaga qulay. A hodisaning ehtimolligi — em bo'lingan en. Diqqat: «teng imkoniyatli» so'zi juda muhim — natijalarning hech biri boshqasidan afzal bo'lmasligi kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Klassik ta’rif', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$n$ — barcha teng imkoniyatli natijalar` },
            { type: 'write', text: r`$m$ — $A$ ga qulay natijalar` },
          ],
        },
        {
          say: r`Ta'rifdan xossalar chiqadi. Em nol va en orasida, shuning uchun ehtimollik nol va bir orasida. Mumkin bo'lmagan hodisa — masalan, kubikda yetti chiqishi — ehtimolligi nol. Muqarrar hodisa — oltidan katta bo'lmagan son chiqishi — bir. Va qarama-qarshi hodisaga qolgan natijalar qulay: uning ehtimolligi bir ayiruv P A.`,
          board: [
            { type: 'write', text: r`$0 \le P(A) \le 1$` },
            { type: 'write', text: r`Mumkin bo'lmagan: $P = 0$, muqarrar: $P = 1$` },
            { type: 'formula', latex: r`P(\bar{A}) = \frac{n - m}{n} = 1 - P(A)` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz. Xaltada uchta qizil, beshta ko'k va ikkita yashil shar. Tasodifan bitta shar olinadi. U ko'k bo'lmasligi ehtimolligi qancha?`,
          board: [
            {
              type: 'write',
              text: r`$3$ qizil, $5$ ko'k, $2$ yashil: $\ P(\text{ko'k emas})$`,
              color: RED,
            },
          ],
          check: {
            question: r`Olingan shar ko'k bo'lmasligi ehtimolligi:`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{3}{10}$`, r`$\frac{1}{5}$`, r`$\frac{2}{5}$`],
            answerIndex: 0,
            explanation: r`Ko'k bo'lmagan sharlar $3 + 2 = 5$ ta, jami $10$: $\frac{5}{10} = \frac{1}{2}$ (yoki $1 - \frac{5}{10}$).`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[ehtimollikni hisoblash]
\begin{enumerate}
\item Tajribaning elementar natijalarini tavsiflang va ular \emph{teng imkoniyatli} ekanini tekshiring.
\item Barcha natijalar sonini $n$ toping (sanash, ko'paytirish qoidasi, jadval, guruhlashlar).
\item Qulay natijalar sonini $m$ toping.
\item $P = \frac{m}{n}$; javob $0$ va $1$ orasida ekanini tekshiring.
\end{enumerate}
\end{rule}
Ikki kubik uchun natijalarni $6 \times 6$ jadvalda ko'rsatish qulay: $(a; b)$, $a$ — birinchi, $b$ — ikkinchi kubik. Yig'indisi $7$ bo'lgan kataklar diagonalda yotadi: $(1; 6), (2; 5), (3; 4), (4; 3), (5; 2), (6; 1)$.`,
      steps: [
        {
          say: r`Endi algoritm. Birinchi: natijalarni tavsiflang va ular teng imkoniyatli ekanini tekshiring. Ikkinchi: barcha natijalarni sanang. Uchinchi: qulay natijalarni sanang. To'rtinchi: bo'ling va javob nol bilan bir orasida ekanini tekshiring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Natijalar teng imkoniyatlimi?', color: RED },
            { type: 'write', text: r`2) $n$ — barcha natijalar`, color: BLUE },
            { type: 'write', text: r`3) $m$ — qulay natijalar`, color: BLUE },
            { type: 'write', text: r`4) $P = \frac{m}{n}$, $\ 0 \le P \le 1$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikki kubik uchun natijalarni jadvalda ko'rsatamiz: olti qator, olti ustun, o'ttiz olti katak. Yig'indisi yetti bo'lgan kataklar bitta diagonalda yotadi: bir va olti, ikki va besh, va hokazo olti va birgacha. Ularni sanang.`,
          board: [
            ...diceGrid(),
            { type: 'line', from: [-2.5, 2.5], to: [2.5, -2.5], color: RED },
            { type: 'write', text: r`$n = 36$; yig'indi $7$: $(1; 6),\ (2; 5),\ \ldots,\ (6; 1)$` },
          ],
          check: {
            question: r`Ikki kubik tashlanganda yig'indi $7$ chiqish ehtimolligi:`,
            choices: [r`$\frac{1}{11}$`, r`$\frac{7}{36}$`, r`$\frac{1}{6}$`, r`$\frac{1}{12}$`],
            answerIndex: 2,
            explanation: r`Qulay kataklar $6$ ta: $\frac{6}{36} = \frac{1}{6}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$1$ dan $30$ gacha sonlardan biri tasodifan tanlanadi. U $4$ ga bo'linishi ehtimolligi qancha?
\end{example}
\begin{solution}
$4, 8, \ldots, 28$ — $7$ ta son. $P = \frac{7}{30}$.
\end{solution}
\begin{example}
Ikki kubik: yig'indi $8$ chiqishi ehtimolligi. Ali va Vali bahsi.
\end{example}
\begin{solution}
$(2; 6), (3; 5), (4; 4), (5; 3), (6; 2)$ — $5$ ta: $P(8) = \frac{5}{36}$. $P(7) = \frac{6}{36}$ — Alining imkoniyati ko'proq.
\end{solution}
\begin{example}
Tanga $3$ marta tashlanadi. Kamida bir marta gerb tushishi ehtimolligi.
\end{example}
\begin{solution}
Qarama-qarshi hodisa — «hech bir marta gerb tushmadi»: bitta natija (RRR). $P = 1 - \frac{1}{8} = \frac{7}{8}$.
\end{solution}
\begin{example}
Sinfda $10$ o'g'il va $15$ qiz. Navbatchilikka tasodifan $2$ kishi tanlanadi. Ikkalasi ham qiz bo'lishi ehtimolligi.
\end{example}
\begin{solution}
$n = C_{25}^2 = \frac{25 \cdot 24}{2} = 300$, $\ m = C_{15}^2 = \frac{15 \cdot 14}{2} = 105$. $\ P = \frac{105}{300} = \frac{7}{20} = 0{,}35$.
\end{solution}
\begin{example}[imtihon darajasi]
$20$ ta lotereya chiptasidan $4$ tasi yutuqli. Tasodifan $2$ ta chipta olindi. Kamida bittasi yutuqli bo'lishi ehtimolligi.
\end{example}
\begin{solution}
Qarama-qarshi hodisa — ikkalasi ham yutuqsiz: $\frac{C_{16}^2}{C_{20}^2} = \frac{120}{190} = \frac{12}{19}$. $\ P = 1 - \frac{12}{19} = \frac{7}{19}$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: birdan o'ttizgacha sonlardan biri tanlanadi, u to'rtga bo'linishi ehtimolligi. Barcha natijalar — o'ttiz. Qulaylari: to'rt, sakkiz va hokazo yigirma sakkizgacha — yettita. Ehtimollik — yetti bo'lingan o'ttiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $n = 30$; $\ 4, 8, \ldots, 28$ — $m = 7$`, color: BLUE },
            { type: 'write', text: r`$P = \frac{7}{30}$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — Ali va Vali bahsi. Yig'indisi sakkiz bo'lgan kataklar ham diagonalda, lekin u qisqaroq: ikki va olti, uch va besh, to'rt va to'rt, besh va uch, olti va ikki. Sanang va yetti bilan solishtiring.`,
          board: [
            ...diceGrid(),
            { type: 'line', from: [-2.5, 2.5], to: [2.5, -2.5], color: RED },
            { type: 'line', from: [-1.5, 2.5], to: [2.5, -1.5], color: GREEN },
            {
              type: 'write',
              text: r`2) Yig'indi $8$: $(2; 6),\ (3; 5),\ (4; 4),\ (5; 3),\ (6; 2)$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Yig'indi $8$ chiqish ehtimolligi va bahs g'olibi:`,
            choices: [
              r`$\frac{5}{36}$ — Alining imkoniyati ko'proq`,
              r`$\frac{1}{6}$ — imkoniyatlar teng`,
              r`$\frac{5}{36}$ — Valining imkoniyati ko'proq`,
              r`$\frac{1}{11}$ — imkoniyatlar teng`,
            ],
            answerIndex: 0,
            explanation: r`$P(8) = \frac{5}{36} < P(7) = \frac{6}{36}$ — Ali yutadi.`,
          },
        },
        {
          say: r`Uchinchisi: tanga uch marta tashlanadi, kamida bir marta gerb tushishi ehtimolligi. «Kamida bitta» degan so'zni ko'rsangiz, darhol qarama-qarshi hodisani o'ylang: hech bir marta gerb tushmadi — bu faqat bitta natija, raqam, raqam, raqam. Uning ehtimolligi sakkizdan bir, demak javob — sakkizdan yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $n = 2^3 = 8$; «kamida bitta gerb»`, color: BLUE },
            { type: 'write', text: r`$\bar{A}$: «gerb yo'q» — RRR, $\ P(\bar{A}) = \frac{1}{8}$` },
            { type: 'write', text: r`$P(A) = 1 - \frac{1}{8} = \frac{7}{8}$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — guruhlashlar bilan. O'n o'g'il va o'n besh qiz, tasodifan ikki kishi tanlanadi. Barcha juftliklar — yigirma beshdan ikkitadan: uch yuz. Ikkalasi qiz bo'lgan juftliklar — o'n beshdan ikkitadan: bir yuz besh. Ehtimollik — bir yuz besh bo'lingan uch yuz, qisqartirsak yigirmadan yetti, ya'ni nol butun o'ttiz besh.`,
          board: [
            {
              type: 'write',
              text: r`4) $n = C_{25}^2 = 300$, $\ m = C_{15}^2 = 105$`,
              color: BLUE,
            },
            { type: 'write', text: r`$P = \frac{105}{300} = \frac{7}{20} = 0{,}35$`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Yigirma chiptadan to'rttasi yutuqli, ikkita chipta olindi. Kamida bittasi yutuqli bo'lishi ehtimolligi. Yana «kamida bitta» — qarama-qarshi hodisa: ikkalasi ham yutuqsiz. Yutuqsiz chiptalar o'n olti ta. Hisoblang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $20$ chipta, $4$ yutuqli, $2$ ta olinadi`, color: BLUE },
            {
              type: 'write',
              text: r`$\bar{A}$: ikkalasi yutuqsiz: $\ \frac{C_{16}^2}{C_{20}^2} = \frac{120}{190}$`,
            },
            { type: 'formula', latex: r`P(A) = 1 - \frac{120}{190} = \ ?` },
          ],
          check: {
            question: r`Kamida bitta chipta yutuqli bo'lishi ehtimolligi:`,
            choices: [r`$\frac{1}{5}$`, r`$\frac{12}{19}$`, r`$\frac{7}{19}$`, r`$\frac{2}{5}$`],
            answerIndex: 2,
            explanation: r`$1 - \frac{120}{190} = \frac{70}{190} = \frac{7}{19}$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Teng imkoniyatli bo'lmagan natijalardan foydalanish. «Ikki kubik yig'indisi $2$ dan $12$ gacha — $11$ ta natija, $P(7) = \frac{1}{11}$» \emph{noto'g'ri}: yig'indi $7$ olti usulda, $12$ esa bitta usulda chiqadi — bu natijalar teng imkoniyatli emas.
\end{remark}
\begin{remark}[2-xato]
Tartibni hisobga olmaslik: $(2; 6)$ va $(6; 2)$ — turli natijalar (birinchi kubikda $2$ yoki $6$).
\end{remark}
\begin{remark}[3-xato]
Ehtimollik $1$ dan katta yoki manfiy chiqsa — hisobda xato bor. Ko'pincha $m$ va $n$ ning o'rni almashgan bo'ladi.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Eng mashhuri — teng imkoniyatli bo'lmagan natijalarni sanash. Ikki kubik yig'indisi ikkidan o'n ikkigacha, o'n bitta qiymat. «Demak yettining ehtimolligi o'n birdan bir» — noto'g'ri! Yetti olti usulda chiqadi, o'n ikki esa faqat bitta usulda: olti va olti.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`«Yig'indilar $2, \ldots, 12$ — $11$ ta, $P(7) = \frac{1}{11}$» ✗`,
              color: RED,
            },
            { type: 'write', text: r`$7$ — $6$ usulda, $\ 12$ — $1$ usulda`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ikkinchi xato — tartibni hisobga olmaslik. Birinchi kubikda ikki, ikkinchisida olti va aksincha — bu ikki xil natija. Kubiklarni ikki xil rangda tasavvur qiling: qizil va ko'k — shunda farq aniq ko'rinadi. Uchinchi xato belgisi: ehtimollik birdan katta chiqsa, demak em va en adashgan.`,
          board: [
            { type: 'write', text: r`$(2; 6) \ne (6; 2)$ — ikki xil natija`, color: RED },
            { type: 'write', text: r`$P > 1$ yoki $P < 0$ — xato bor!`, color: RED },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ikki tanga tashlanadi. Bittasida gerb, ikkinchisida raqam tushishi ehtimolligi qancha? Natijalarni tartib bilan yozing.`,
          board: [{ type: 'write', text: r`Ikki tanga: «bitta G, bitta R»`, color: RED }],
          check: {
            question: r`Ikki tanga tashlanganda bittasida gerb, ikkinchisida raqam tushishi ehtimolligi:`,
            choices: [r`$\frac{1}{3}$`, r`$\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$\frac{2}{3}$`],
            answerIndex: 2,
            explanation: r`Natijalar: GG, GR, RG, RR — $4$ ta teng imkoniyatli. Qulay: GR, RG. $P = \frac{2}{4} = \frac{1}{2}$ («$3$ ta natija» deb sanash — 1-xato).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P(A) = \frac{m}{n}$, $n$ — barcha \emph{teng imkoniyatli} natijalar, $m$ — qulaylari.
\item $0 \le P(A) \le 1$; mumkin bo'lmagan hodisa — $0$, muqarrar — $1$.
\item $P(\bar{A}) = 1 - P(A)$; «kamida bitta» masalalarini qarama-qarshi hodisa orqali yechamiz.
\item Natijalarni sanash: ko'paytirish qoidasi, jadval, $C_n^2$.
\end{itemize}
\textbf{Keyingi mavzular:} hodisalar yig'indisi va ko'paytmasi, bog'liq bo'lmagan hodisalar, geometrik ehtimollik, statistik chastota.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ehtimollik — qulay natijalar sonining barcha teng imkoniyatli natijalar soniga nisbati. U doim nol va bir orasida. «Kamida bitta» degan so'z ko'rinsa, qarama-qarshi hodisaga o'ting. Va har doim tekshiring: natijalar haqiqatan teng imkoniyatlimi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n},\qquad P(\bar{A}) = 1 - P(A)` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Natijalar teng imkoniyatli bo‘lishi shart!', color: RED },
          ],
        },
        {
          say: r`Ehtimollik masalalari Milliy sertifikatda har yili bor va ular, odatda, ko'p ball beradi — lekin faqat diqqat bilan sanaganlarga. Keyingi mavzularda hodisalarni qo'shish va ko'paytirish qoidalarini o'rganamiz. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: hodisalar yig‘indisi va ko‘paytmasi' },
            { type: 'write', text: '«Kamida bitta» → qarama-qarshi hodisa', color: GREEN },
          ],
        },
      ],
    },
  ],
};
