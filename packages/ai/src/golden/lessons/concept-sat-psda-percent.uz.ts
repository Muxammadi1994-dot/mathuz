import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 5–6-sinf. Tushuncha darsi: foizlar (uch asosiy masala, foiz o'zgarishi) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s4',
  conceptId: 'sat-psda-percent',
  locale: 'uz',
  grade: 5,
  plan: {
    title: 'Foizlar: uch asosiy masala va foiz o‘zgarishi',
    objectives: [
      "Foizni yuzdan bir ulush sifatida tushuntira oladi va uni o'nli kasr hamda oddiy kasrga aylantira oladi",
      'Sonning foizini, foiziga ko‘ra sonni va ikki sonning foiz nisbatini topa oladi',
      "Narxning foiz o'zgarishini va ketma-ket o'zgarishlarni hisoblay oladi",
      'Chegirma, aralashma, sinf tarkibi kabi hayotiy masalalarni yecha oladi',
    ],
    prerequisites: [
      "O'nli kasrlar ustida amallar",
      'Oddiy kasrlar, kasrning asosiy xossasi',
      'Proporsiya',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: yuzdan bir ulush',
        goal: "O'nli kasr, oddiy kasr va foiz orasidagi bog'lanishni yangilash",
        keyPoints: ['1% = 1/100 = 0,01', '0,25 = 25/100 = 1/4 = 25%'],
        exampleIdeas: ['0,07 = 7%', '50% = 1/2'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Qaysi chegirma foydaliroq?',
        goal: 'Foizni bilmasdan to‘g‘ri tanlov qilib bo‘lmasligini ko‘rsatish',
        keyPoints: [
          '20% chegirma yoki 25 000 so‘m chegirma',
          'Foiz — nisbiy, so‘m — mutlaq miqdor',
        ],
        exampleIdeas: ['150 000 so‘mlik krossovka'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Sonning foizini topamiz',
        goal: 'Aniq sonlarda «a ning p foizi = a · p/100» qonuniyatini kashf qilish',
        keyPoints: ['10% — o‘ndan bir', '1% — yuzdan bir', '25% — to‘rtdan bir'],
        exampleIdeas: ['300 ning 10% i = 30', '80 ning 25% i = 20', '200 ning 15% i = 30'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Foiz ta'rifi va uch asosiy masala",
        goal: "Ta'rifni berish va uch asosiy masalani bitta proporsiyadan keltirib chiqarish",
        keyPoints: [
          'Foiz — yuzdan bir ulush',
          'a ning p% i: b = a·p/100',
          'p% i b ga teng son: a = b·100/p',
          'b soni a ning necha foizi: p = b/a · 100%',
        ],
        exampleIdeas: ['18 soni 72 ning 25% i'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "Foiz o'zgarishi",
        goal: "Oshirish/kamaytirish koeffitsiyenti va o'zgarish foizini hisoblash",
        keyPoints: [
          'p% ga oshirish: a · (1 + p/100)',
          'p% ga kamaytirish: a · (1 − p/100)',
          "O'zgarish foizi = (yangi − eski) : eski · 100%",
        ],
        exampleIdeas: ['80 000 → 92 000: +15%', '50 000 ni 10% oshirish'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Uch asosiy masala, ketma-ket o‘zgarish va aralashma masalasi',
        keyPoints: [
          '240 ning 35% i',
          '12% i 54 bo‘lgan son',
          'Sinfdagi qizlar',
          '+20%, keyin −20%',
          'Tuzli suv',
        ],
        exampleIdeas: ['84', '450', '40%', '−4%', '10%'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Foizlarda ko'p uchraydigan xatolarni tushunish",
        keyPoints: [
          "«+20% va −20% bir-birini yo'qotadi» degan fikr",
          "Foizni noto'g'ri asosdan hisoblash",
          '5% ni 0,5 deb yozish',
        ],
        exampleIdeas: ['125 → 100: −20%, 100 → 125: +25%'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy formulalarni jamlash',
        keyPoints: [
          'Foiz — yuzdan bir ulush: p% = p/100.',
          'Uch asosiy masala bitta proporsiyadan chiqadi: a — 100%, b — p%.',
          "Ketma-ket o'zgarishlarda koeffitsiyentlar ko'paytiriladi, foizlar qo'shilmaydi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`So'z lotincha \emph{pro centum} — «yuzdan» degan iboradan kelib chiqqan.
\begin{definition}
Sonning yuzdan bir qismi uning bir \textbf{foizi} deyiladi va $1\%$ deb yoziladi: $1\% = \frac{1}{100} = 0{,}01$.
\end{definition}
Demak, $p\% = \frac{p}{100}$. Masalan:
\[ 25\% = \frac{25}{100} = \frac{1}{4} = 0{,}25, \qquad 50\% = \frac{1}{2} = 0{,}5, \qquad 7\% = 0{,}07. \]
\begin{rule}
O'nli kasrni foizga aylantirish uchun uni $100$ ga ko'paytiramiz: $0{,}35 = 35\%$. Foizni o'nli kasrga aylantirish uchun $100$ ga bo'lamiz: $8\% = 0{,}08$.
\end{rule}`,
      steps: [
        {
          say: r`Salom! Bugun hayotda eng ko'p uchraydigan matematik tushunchalardan biri — foizlar bilan ishlaymiz. Do'konda chegirma, bankda omonat, imtihonda natija — hammasi foizda. Avval eslab olaylik: foiz so'zi «yuzdan» degan ma'noni bildiradi.`,
          board: [
            { type: 'write', text: 'Foiz — yuzdan bir ulush', color: BLUE },
            { type: 'formula', latex: r`1\% = \frac{1}{100} = 0{,}01` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Demak, istalgan foizni kasr qilib yozish mumkin. Yigirma besh foiz — yuzdan yigirma besh, ya'ni to'rtdan bir. Ellik foiz — yarim. O'nli kasrdan foizga o'tish uchun 100 ga ko'paytiramiz, teskarisiga — 100 ga bo'lamiz.`,
          board: [
            { type: 'write', text: r`$25\% = \frac{25}{100} = \frac{1}{4} = 0{,}25$` },
            {
              type: 'write',
              text: r`$50\% = \frac{1}{2} = 0{,}5$, $\ 10\% = \frac{1}{10} = 0{,}1$`,
            },
            {
              type: 'write',
              text: r`$0{,}35 \cdot 100 = 35\%$; $\ 8\% : 100 = 0{,}08$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Nol butun yuzdan yetti necha foizga teng? Vergulni ikki xona o'ngga suramiz.`,
          board: [{ type: 'write', text: r`$0{,}07 = \ ?\ \%$`, color: RED }],
          check: {
            question: r`$0{,}07$ soni necha foiz?`,
            choices: [r`$70\%$`, r`$0{,}7\%$`, r`$7\%$`, r`$0{,}07\%$`],
            answerIndex: 2,
            explanation: r`$0{,}07 \cdot 100 = 7$, demak $0{,}07 = \frac{7}{100} = 7\%$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Krossovka $150\,000$ so'm turadi. «A» do'konida unga $20\%$ chegirma, «B» do'konida esa $25\,000$ so'm chegirma bor. Qaysi do'konda arzonroq?
\end{example}
Bir chegirma \emph{foizda}, ikkinchisi \emph{so'mda} berilgan — ularni to'g'ridan-to'g'ri solishtirib bo'lmaydi. «$20$ kichik, $25\,000$ katta» degan xulosa xato bo'lishi mumkin. Avval $150\,000$ ning $20\%$ i necha so'm ekanini bilishimiz kerak.`,
      steps: [
        {
          say: r`Endi hayotiy savol. Krossovka bir yuz ellik ming so'm. Bir do'konda yigirma foiz chegirma, boshqasida yigirma besh ming so'm chegirma. Sizningcha, qaysi biri foydaliroq?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Krossovka: 150 000 so‘m', color: BLUE },
            { type: 'write', text: '«A» do‘koni: 20% chegirma' },
            { type: 'write', text: '«B» do‘koni: 25 000 so‘m chegirma' },
          ],
        },
        {
          say: r`Bir chegirma foizda, ikkinchisi so'mda — xuddi metr bilan kilogrammni solishtirgandek. Javob berish uchun yigirma foiz necha so'm ekanini topishimiz kerak. Darsning birinchi qismida aynan shuni o'rganamiz, keyin bu savolga qaytamiz.`,
          board: [
            { type: 'write', text: '150 000 ning 20% i = ? so‘m', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$10\% = \frac{1}{10}$, shuning uchun sonning $10\%$ ini topish uchun uni $10$ ga bo'lamiz: $300$ ning $10\%$ i $30$ ga teng. $1\%$ — yuzdan bir: $300$ ning $1\%$ i $3$. $25\% = \frac{1}{4}$: $80$ ning $25\%$ i $20$.

Har safar bir xil ish qildik: sonni $p$ ga ko'paytirib, $100$ ga bo'ldik:
\[ 300 \cdot \frac{10}{100} = 30, \qquad 80 \cdot \frac{25}{100} = 20, \qquad 200 \cdot \frac{15}{100} = 30. \]
Endi motivatsiya masalasiga javob bera olamiz: $150\,000 \cdot 0{,}2 = 30\,000$ so'm. «A» do'konida narx $120\,000$, «B» do'konida $125\,000$ so'm — «A» arzonroq.`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. O'n foiz — o'ndan bir. Demak, 300 ning o'n foizi — 300 ni 10 ga bo'lamiz, 30. Bir foiz — yuzdan bir: 300 ning bir foizi 3. Yigirma besh foiz — to'rtdan bir: 80 ning chorak qismi — 20.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$300$ ning $10\%$ i: $300 : 10 = 30$` },
            { type: 'write', text: r`$300$ ning $1\%$ i: $300 : 100 = 3$` },
            { type: 'write', text: r`$80$ ning $25\%$ i: $80 : 4 = 20$` },
            { type: 'write', text: r`Har doim: $a \cdot \frac{p}{100}$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Qarang: har safar sonni foizga ko'paytirib, yuzga bo'ldik. Endi krossovka savoliga qaytamiz. Bir yuz ellik mingning yigirma foizi — bir yuz ellik mingni nol butun ikkiga ko'paytiramiz: o'ttiz ming so'm. Demak, «A» do'konida narx bir yuz yigirma ming, «B» da bir yuz yigirma besh ming.`,
          board: [
            { type: 'formula', latex: r`150\,000 \cdot \frac{20}{100} = 30\,000` },
            { type: 'write', text: '«A»: 120 000 so‘m, «B»: 125 000 so‘m' },
            { type: 'write', text: '«A» do‘koni arzonroq!', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz hisoblang: 200 ning o'n besh foizi nechaga teng? Maslahat: avval bir foizini toping.`,
          board: [{ type: 'write', text: r`$200$ ning $15\%$ i $= \ ?$`, color: RED }],
          check: {
            question: r`$200$ ning $15\%$ i nechaga teng?`,
            choices: ['$15$', '$30$', '$3$', '$185$'],
            answerIndex: 1,
            explanation: r`$1\%$ i $2$ ga teng, demak $15\%$ i $15 \cdot 2 = 30$. Yoki $200 \cdot 0{,}15 = 30$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`Butun son $a$ ni $100\%$ deb olsak, uning bir qismi $b$ ga $p\%$ mos keladi. Bu proporsiya:
\[ \frac{b}{a} = \frac{p}{100}. \]
Undan uchta asosiy masala kelib chiqadi.
\begin{rule}[uch asosiy masala]
\begin{enumerate}
\item \textbf{Sonning foizini topish:} $a$ ning $p\%$ i \quad $b = a \cdot \frac{p}{100}$.
\item \textbf{Foiziga ko'ra sonni topish:} $p\%$ i $b$ ga teng son \quad $a = b \cdot \frac{100}{p}$.
\item \textbf{Foiz nisbatini topish:} $b$ soni $a$ ning necha foizi \quad $p = \frac{b}{a} \cdot 100\%$.
\end{enumerate}
\end{rule}
\begin{example}
$18$ soni $72$ ning necha foizi? $p = \frac{18}{72} \cdot 100\% = \frac{1}{4} \cdot 100\% = 25\%$.
\end{example}`,
      steps: [
        {
          say: r`Endi hammasini bitta g'oyaga yig'amiz. Butun sonni yuz foiz deb olamiz. Uning bir qismi necha foizga mos kelishini proporsiya ko'rsatadi: qism butunga qanday nisbatda bo'lsa, foiz yuzga shunday nisbatda.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a$ — $100\%$ (butun)`, color: BLUE },
            { type: 'write', text: r`$b$ — $p\%$ (qism)`, color: BLUE },
            { type: 'formula', latex: r`\frac{b}{a} = \frac{p}{100}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu bitta proporsiyadan uchta masala chiqadi. Qaysi kattalik noma'lum bo'lsa, o'shani ifodalaymiz. Butun ma'lum bo'lsa, qismni topamiz; qism ma'lum bo'lsa, butunni; ikkalasi ma'lum bo'lsa, foizni.`,
          board: [
            { type: 'write', text: r`1) Qism: $b = a \cdot \frac{p}{100}$` },
            { type: 'write', text: r`2) Butun: $a = b \cdot \frac{100}{p}$` },
            { type: 'write', text: r`3) Foiz: $p = \frac{b}{a} \cdot 100\%$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Misol: 18 soni 72 ning necha foizi? Qismni butunga bo'lamiz: 18 ni 72 ga — bu to'rtdan bir. Yuz foizga ko'paytirsak, yigirma besh foiz chiqadi. Javob mantiqqa mosmi? 72 ning choragi haqiqatan ham 18.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{18}{72} \cdot 100\% = \frac{1}{4} \cdot 100\% = 25\%$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Endi siz: biror sonning o'ttiz foizi 24 ga teng. Shu son nechaga teng? Bu ikkinchi turdagi masala — qism ma'lum, butun noma'lum.`,
          board: [{ type: 'write', text: r`$30\%$ i $24$ bo'lgan son $= \ ?$`, color: RED }],
          check: {
            question: r`$30\%$ i $24$ ga teng sonni toping.`,
            choices: ['$7{,}2$', '$72$', '$80$', '$54$'],
            answerIndex: 2,
            explanation: r`$a = 24 \cdot \frac{100}{30} = 80$. Tekshiruv: $80 \cdot 0{,}3 = 24$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[foiz o'zgarishi]
$a$ sonni $p\%$ ga \textbf{oshirsak}: $a \cdot \left(1 + \frac{p}{100}\right)$; \quad $p\%$ ga \textbf{kamaytirsak}: $a \cdot \left(1 - \frac{p}{100}\right)$.
\end{rule}
Masalan, $10\%$ ga oshirish — $1{,}1$ ga ko'paytirish, $20\%$ ga kamaytirish — $0{,}8$ ga ko'paytirish.
\begin{rule}[o'zgarish foizi]
\[ \text{o'zgarish} = \frac{\text{yangi} - \text{eski}}{\text{eski}} \cdot 100\%. \]
Asos har doim \textbf{eski} (dastlabki) qiymat.
\end{rule}
\begin{example}
Narx $80\,000$ so'mdan $92\,000$ so'mga oshdi: $\frac{92\,000 - 80\,000}{80\,000} \cdot 100\% = \frac{12\,000}{80\,000} \cdot 100\% = 15\%$.
\end{example}`,
      steps: [
        {
          say: r`Endi foiz o'zgarishi. Narx o'n foizga oshsa, yangi narx eski narxning yuz o'n foizi, ya'ni bir butun o'ndan bir karrasi. Yigirma foizga kamaysa — eski narxning sakson foizi qoladi, ya'ni nol butun sakkizga ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$+p\%$: $\ a \cdot \left(1 + \frac{p}{100}\right)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$-p\%$: $\ a \cdot \left(1 - \frac{p}{100}\right)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$+10\% \to \cdot 1{,}1$; $\ -20\% \to \cdot 0{,}8$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Teskari savol: narx 80 mingdan 92 mingga oshdi. Necha foizga? O'zgarishni topamiz — 12 ming, va uni eski narxga bo'lamiz. 12 mingni 80 mingga bo'lsak, nol butun o'n besh — o'n besh foiz. Esda tuting: asos doim eski qiymat!`,
          board: [
            { type: 'formula', latex: r`\frac{92\,000 - 80\,000}{80\,000} \cdot 100\% = 15\%` },
            { type: 'write', text: 'Asos — ESKI qiymat!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Tekshiramiz. Ish haqi ellik ming so'm edi, u o'n foizga oshdi. Yangi ish haqi qancha? Bir butun o'ndan birga ko'paytiring.`,
          board: [{ type: 'write', text: r`$50\,000 \cdot 1{,}1 = \ ?$`, color: RED }],
          check: {
            question: r`$50\,000$ so'mni $10\%$ ga oshirsak, qancha bo'ladi?`,
            choices: [r`$50\,010$`, r`$60\,000$`, r`$55\,000$`, r`$5\,000$`],
            answerIndex: 2,
            explanation: r`$50\,000 \cdot 1{,}1 = 55\,000$ so'm ($10\%$ i — $5\,000$ so'm, qo'shamiz).`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$240$ ning $35\%$ ini toping.
\end{example}
\begin{solution}
$240 \cdot 0{,}35 = 84$.
\end{solution}
\begin{example}
Sonning $12\%$ i $54$ ga teng. Sonni toping.
\end{example}
\begin{solution}
$54 : 0{,}12 = 450$. Tekshiruv: $450 \cdot 0{,}12 = 54$.
\end{solution}
\begin{example}
Sinfda $30$ o'quvchi bor, ulardan $12$ tasi qiz. Qizlar sinfning necha foizini tashkil qiladi?
\end{example}
\begin{solution}
$\frac{12}{30} \cdot 100\% = 0{,}4 \cdot 100\% = 40\%$.
\end{solution}
\begin{example}
Mahsulot narxi avval $20\%$ ga oshirildi, keyin $20\%$ ga kamaytirildi. Narx dastlabkiga nisbatan qanday o'zgardi?
\end{example}
\begin{solution}
$a \cdot 1{,}2 \cdot 0{,}8 = 0{,}96\,a$. Narx $4\%$ ga \emph{kamaydi}. Masalan, $100\,000 \to 120\,000 \to 96\,000$ so'm.
\end{solution}
\begin{example}[imtihon darajasi]
$200$ g $15\%$ li tuzli suvga $100$ g toza suv qo'shildi. Hosil bo'lgan eritmada tuz necha foiz?
\end{example}
\begin{solution}
Tuz: $200 \cdot 0{,}15 = 30$ g, u o'zgarmaydi. Yangi eritma $300$ g: $\frac{30}{300} \cdot 100\% = 10\%$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — birinchi turdagi masala: 240 ning o'ttiz besh foizi. Nol butun o'ttiz beshga ko'paytiramiz. 240 ning o'ttiz foizi 72, besh foizi 12, jami 84.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $240$ ning $35\%$ i`, color: BLUE },
            { type: 'write', text: r`$240 \cdot 0{,}35 = 72 + 12 = 84$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — ikkinchi turdagi masala: o'n ikki foizi 54 bo'lgan son. 54 ni nol butun o'n ikkiga bo'lamiz — 450. Tekshiramiz: 450 ning o'n ikki foizi 54. To'g'ri!`,
          board: [
            { type: 'write', text: r`2) $12\%$ i $54$: $\ 54 : 0{,}12 = 450$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $450 \cdot 0{,}12 = 54$ ✓` },
          ],
        },
        {
          say: r`Uchinchisi — uchinchi turdagi masala. Sinfda 30 o'quvchi, ulardan 12 tasi qiz. Qizlar necha foiz? Qismni butunga bo'lib, yuz foizga ko'paytiring.`,
          board: [{ type: 'write', text: r`3) $\frac{12}{30} \cdot 100\% = \ ?$`, color: BLUE }],
          check: {
            question: r`$30$ o'quvchidan $12$ tasi qiz. Qizlar necha foiz?`,
            choices: [r`$12\%$`, r`$40\%$`, r`$36\%$`, r`$60\%$`],
            answerIndex: 1,
            explanation: r`$\frac{12}{30} = 0{,}4 = 40\%$.`,
          },
        },
        {
          say: r`To'rtinchisi — qiziqarli savol. Narx avval yigirma foizga oshdi, keyin yigirma foizga kamaydi. Ko'pchilik «narx o'zgarmadi» deydi. Keling, hisoblaymiz: yuz ming yigirma foizga oshib, bir yuz yigirma ming bo'ldi. Endi yigirma foiz — bir yuz yigirma mingning yigirma foizi, ya'ni yigirma to'rt ming!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) +20%, keyin −20%', color: BLUE },
            { type: 'write', text: '100 000 → 120 000 → 120 000 − 24 000 = 96 000' },
            { type: 'formula', latex: r`a \cdot 1{,}2 \cdot 0{,}8 = 0{,}96\,a` },
            { type: 'write', text: 'Narx 4% ga kamaydi!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. 200 gramm o'n besh foizli tuzli suvga 100 gramm toza suv qo'shildi. Eng muhim fikr: tuzning miqdori o'zgarmaydi! Tuz 200 ning o'n besh foizi — 30 gramm. Yangi eritma esa 300 gramm.`,
          board: [
            { type: 'write', text: '5) 200 g, 15% tuz; + 100 g suv', color: BLUE },
            { type: 'write', text: r`Tuz: $200 \cdot 0{,}15 = 30$ g (o'zgarmaydi)` },
            { type: 'write', text: 'Yangi eritma: 300 g' },
          ],
        },
        {
          say: r`Endi 30 gramm tuz 300 grammning necha foizi ekanini o'zingiz toping. Sizningcha, eritma kuchsizroq bo'ldimi yoki kuchliroq?`,
          board: [{ type: 'write', text: r`$\frac{30}{300} \cdot 100\% = \ ?$`, color: RED }],
          check: {
            question: r`Yangi eritmada tuz necha foiz?`,
            choices: [r`$15\%$`, r`$7{,}5\%$`, r`$10\%$`, r`$30\%$`],
            answerIndex: 2,
            explanation: r`$\frac{30}{300} = 0{,}1 = 10\%$. Suv qo'shilgani uchun eritma kuchsizlandi: $15\% \to 10\%$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
«Avval $+20\%$, keyin $-20\%$ — narx o'zgarmaydi» \emph{noto'g'ri}. Ikkinchi foiz yangi (kattaroq) narxdan olinadi: $1{,}2 \cdot 0{,}8 = 0{,}96$, narx $4\%$ ga kamayadi.
\end{remark}
\begin{remark}[2-xato]
Asosni noto'g'ri tanlash. Narx $125\,000$ dan $100\,000$ so'mga tushdi: kamayish $\frac{25\,000}{125\,000} = 20\%$, \emph{$25\%$ emas}. Teskari o'zgarish esa $100\,000 \to 125\,000$: $\frac{25\,000}{100\,000} = 25\%$ oshish.
\end{remark}
\begin{remark}[3-xato]
Foizni o'nli kasrga noto'g'ri aylantirish: $5\% = 0{,}5$ \emph{noto'g'ri}, to'g'risi $5\% = 0{,}05$; $0{,}5 = 50\%$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisini hozirgina ko'rdik: yigirma foiz oshib, yigirma foiz kamaysa, narx joyiga qaytmaydi. Chunki ikkinchi foiz boshqa, kattaroq sondan olinadi. Ketma-ket o'zgarishlarda koeffitsiyentlar ko'paytiriladi, foizlar qo'shilmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$+20\%$, $-20\% \Rightarrow 0\%$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$1{,}2 \cdot 0{,}8 = 0{,}96 \Rightarrow -4\%$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi xato — asosni noto'g'ri tanlash. Narx bir yuz yigirma besh mingdan yuz mingga tushdi. Farq yigirma besh ming, lekin uni eski narxga — bir yuz yigirma besh mingga bo'lamiz: yigirma foiz. Uchinchi xato: besh foizni nol butun besh deb yozish. Besh foiz — yuzdan besh, ya'ni nol butun yuzdan besh.`,
          board: [
            {
              type: 'write',
              text: r`$125\,000 \to 100\,000$: $\frac{25\,000}{100\,000} = 25\%$ ✗`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{25\,000}{125\,000} = 20\%$ ✓`, color: GREEN },
            { type: 'write', text: r`$5\% = 0{,}5$ ✗ $\quad 5\% = 0{,}05$ ✓`, color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Narx yuz mingdan bir yuz yigirma besh ming so'mga ko'tarildi. Necha foizga oshdi? Asosni to'g'ri tanlang!`,
          board: [{ type: 'write', text: r`$100\,000 \to 125\,000$: $\ ?\ \%$`, color: RED }],
          check: {
            question: r`Narx $100\,000$ so'mdan $125\,000$ so'mga oshdi. Necha foizga?`,
            choices: [r`$20\%$`, r`$25\%$`, r`$125\%$`, r`$2{,}5\%$`],
            answerIndex: 1,
            explanation: r`Asos — eski narx: $\frac{25\,000}{100\,000} \cdot 100\% = 25\%$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $p\% = \frac{p}{100}$; $\ 1\% = 0{,}01$.
\item Uch asosiy masala proporsiyadan: $\frac{b}{a} = \frac{p}{100}$ ($a$ — butun, $b$ — qism).
\item $p\%$ ga oshirish — $1 + \frac{p}{100}$ ga, kamaytirish — $1 - \frac{p}{100}$ ga ko'paytirish.
\item O'zgarish foizi eski qiymatga nisbatan hisoblanadi.
\item Ketma-ket o'zgarishlarda koeffitsiyentlar ko'paytiriladi.
\end{itemize}
\textbf{Keyingi mavzular:} nisbat va proporsiya, murakkab foizlar (bank omonati va kredit), statistika va diagrammalar — hammasida foiz asosiy vosita.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Foiz — yuzdan bir ulush. Uchta asosiy masala bitta proporsiyadan chiqadi: butun — yuz foiz, qism — p foiz. Oshirish va kamaytirish — koeffitsiyentga ko'paytirish, asos esa doim eski qiymat.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\frac{b}{a} = \frac{p}{100}` },
            {
              type: 'write',
              text: r`$+p\%$: $\cdot\left(1 + \frac{p}{100}\right)$, $\ -p\%$: $\cdot\left(1 - \frac{p}{100}\right)$`,
            },
            { type: 'write', text: 'Asos — eski qiymat', color: RED },
          ],
        },
        {
          say: r`Foizlar keyin bank omonati, kredit, statistika va Milliy sertifikat masalalarida doim uchraydi. Do'konga borganingizda chegirmalarni o'zingiz hisoblab ko'ring — bu eng yaxshi mashq. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: murakkab foizlar, statistika' },
            { type: 'formula', latex: r`a \cdot \left(1 + \frac{p}{100}\right)^n` },
          ],
        },
      ],
    },
  ],
};
