import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 11-sinf. Moliyaviy matematika: murakkab foiz, omonat, annuitet va differensial kredit — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s5',
  locale: 'uz',
  grade: 11,
  plan: {
    title: 'Moliyaviy matematika: murakkab foizlar, omonat va kredit',
    objectives: [
      'Oddiy va murakkab foizni farqlay oladi va omonatdagi summani hisoblay oladi',
      "Ketma-ket foiz o'zgarishlarini ko'paytuvchilar zanjiri bilan hisoblay oladi va teskari masalalarni yecha oladi",
      "Annuitet (teng to'lovli) kredit uchun yillik to'lovni geometrik progressiya orqali topa oladi",
      "Differensial to'lovli kreditda jami to'lov va ortiqcha to'lovni arifmetik progressiya orqali hisoblay oladi",
      'Milliy sertifikat darajasidagi «iqtisodiy» masalalarni yecha oladi',
    ],
    prerequisites: [
      'Foiz tushunchasi va sonning foizini topish',
      'Geometrik progressiya va uning yig‘indisi',
      'Arifmetik progressiya yig‘indisi',
      'Chiziqli tenglamalar',
    ],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Foiz — bu ko‘paytuvchi',
        goal: 'Foizni ko‘paytuvchi sifatida ko‘rishni eslash',
        keyPoints: [
          'p% = p/100',
          'p% ga oshirish — 1 + p/100 ga ko‘paytirish',
          'p% ga kamaytirish — 1 − p/100 ga ko‘paytirish',
        ],
        exampleIdeas: ['250 000 ning 20% i = 50 000', '+15% → ×1,15'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Ikki bank: qaysi biri foydaliroq?',
        goal: 'Oddiy va murakkab foiz farqini sezdirish',
        keyPoints: [
          'Ikkala bank ham «yiliga 10%»',
          '2 yilda farq 10 000 so‘m, 10 yilda — 593 742 so‘m',
          'Chiziqli o‘sish va ko‘rsatkichli o‘sish',
        ],
        exampleIdeas: ['1 000 000 so‘m, 10%: 1 200 000 va 1 210 000'],
      },
      {
        id: 'compound',
        kind: 'define',
        title: 'Oddiy va murakkab foiz',
        goal: 'Formulalarni keltirib chiqarish va geometrik progressiya bilan bog‘lash',
        keyPoints: [
          'Oddiy foiz: S(1 + pn/100) — arifmetik progressiya',
          'Murakkab foiz: S(1 + p/100)ⁿ — geometrik progressiya',
          'b = 1 + p/100 — o‘sish ko‘paytuvchisi',
        ],
        exampleIdeas: ['2 000 000 so‘m, 10%, 2 yil → 2 420 000'],
      },
      {
        id: 'chain',
        kind: 'method',
        title: 'Ko‘paytuvchilar zanjiri va teskari masalalar',
        goal: "Ketma-ket o'zgarishlar, boshlang'ich summa va stavkani topish",
        keyPoints: [
          '+p%, keyin −q%: ×(1 + p/100)(1 − q/100)',
          "Boshlang'ich summa: yakuniy summani bⁿ ga bo'lish",
          'Stavka: bⁿ = F/S dan ildiz chiqarish',
        ],
        exampleIdeas: ['+20%, −20% → −4%', '1 331 000, 10%, 3 yil → 1 000 000'],
      },
      {
        id: 'annuity',
        kind: 'theorem',
        title: "Annuitet kredit: teng to'lovlar",
        goal: "Teng yillik to'lov formulasini keltirib chiqarish",
        keyPoints: [
          "Har yil: qarz b marta oshadi, so'ng X to'lanadi",
          '2 yil: (Sb − X)b − X = 0 ⇒ X = Sb²/(b + 1)',
          'n yil: X = Sbⁿ(b − 1)/(bⁿ − 1)',
        ],
        exampleIdeas: ['2 100 000 so‘m, 10%, 2 yil → X = 1 210 000'],
      },
      {
        id: 'differentiated',
        kind: 'theorem',
        title: "Differensial to'lovlar",
        goal: "Asosiy qarz teng kamayadigan sxemada jami to'lovni topish",
        keyPoints: [
          'Qarz qoldiqlari S, (n−1)S/n, …, S/n — arifmetik progressiya',
          "Har to'lov: S/n + joriy qarz foizi",
          "Jami to'lov: S(1 + r(n + 1)/200)",
        ],
        exampleIdeas: ['3 000 000 so‘m, 10%, 3 yil → 1 300 000, 1 200 000, 1 100 000'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Omonat → stavkani topish → annuitet → differensial (Milliy sertifikat)',
        keyPoints: [
          'Murakkab foizli omonat',
          'Stavkani topish',
          "Annuitet to'lov va ortiqcha to'lov",
          "Differensial kreditda stavkani ortiqcha to'lovdan topish",
        ],
        exampleIdeas: [
          '5 000 000, 20%, 2 yil → 7 200 000',
          '500 000 → 720 000, 2 yil → 20%',
          '2 200 000, 20%, 2 yil → X = 1 440 000, ortiqcha 680 000',
          "15 oy, jami to'lov 24% ko'p → r = 3",
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Foiz masalalaridagi eng ko'p uchraydigan xatolarni tahlil qilish",
        keyPoints: [
          "Murakkab foiz o'rniga p·n",
          '+p% va −p% bir-birini yo‘qotadi deb o‘ylash',
          "Boshlang'ich summani topishda foizni ayirish",
          "Kreditda foizni boshlang'ich qarzdan hisoblash",
        ],
        exampleIdeas: ['1 200 000 dan 20% ayirish → 960 000 ✗, 1 000 000 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy formulalar va yechish rejasini jamlash',
        keyPoints: [
          "Foizli o'zgarish — ko'paytirish: murakkab foizda summa har yili b = 1 + p/100 marta oshadi, n yildan keyin S·bⁿ bo'ladi, ya'ni summalar geometrik progressiya tashkil etadi.",
          "Annuitet kreditda to'lovlar teng bo'ladi va X = Sbⁿ(b − 1)/(bⁿ − 1) formula qarzni yilma-yil yozib, oxirgi qoldiqni nolga tenglashtirishdan kelib chiqadi.",
          "Differensial kreditda asosiy qarz teng ulushlarda kamayadi, foizlar arifmetik progressiya tashkil etadi va jami to'lov S(1 + r(n + 1)/200) ga teng.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Sonning $p\%$ i — uning $\frac{p}{100}$ qismi. Moliyaviy matematikada foizni \textbf{ko'paytuvchi} sifatida ko'rish qulay:
\begin{rule}
\begin{itemize}
\item $A$ ni $p\%$ ga oshirish: $A\cdot\left(1+\frac{p}{100}\right)$;
\item $A$ ni $p\%$ ga kamaytirish: $A\cdot\left(1-\frac{p}{100}\right)$.
\end{itemize}
\end{rule}
\begin{example}
$250\,000$ ning $20\%$ i: $250\,000\cdot0{,}2=50\,000$. $15\%$ ga oshirish — $1{,}15$ ga ko'paytirish, $15\%$ ga kamaytirish — $0{,}85$ ga ko'paytirish.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugungi dars hayotga eng yaqin mavzulardan biri — pul: omonat, kredit, foizlar. Milliy sertifikatda ham bunday «iqtisodiy» masalalar albatta uchraydi. Avval bitta muhim odatni shakllantiramiz: foizni ko'paytuvchi sifatida ko'rish.`,
          board: [
            { type: 'write', text: 'Foiz — bu ko‘paytuvchi', color: BLUE },
            { type: 'write', text: r`$+p\%$: $\ A\cdot\left(1+\frac{p}{100}\right)$` },
            { type: 'write', text: r`$-p\%$: $\ A\cdot\left(1-\frac{p}{100}\right)$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Masalan, narx $15\%$ ga oshsa, uni $1{,}15$ ga ko'paytiramiz, $15\%$ ga kamaysa — $0{,}85$ ga. Qo'shib-ayirib o'tirishdan ko'ra bir marta ko'paytirish ancha tez. Qani, isinish uchun bitta savol.`,
          board: [
            {
              type: 'write',
              text: r`$+15\% \to \times1{,}15$, $\quad -15\% \to \times0{,}85$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Narx $40\,000$ so'm edi va $20\%$ ga oshdi. Yangi narx qancha?`,
            choices: [r`$48\,000$`, r`$40\,800$`, r`$32\,000$`, r`$60\,000$`],
            answerIndex: 0,
            explanation: r`$40\,000\cdot1{,}2=48\,000$ so'm.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Ikki bank yiliga $10\%$ va'da qiladi. Birinchisi foizni har yili faqat boshlang'ich summadan hisoblaydi, ikkinchisi esa yig'ilgan summadan. $1\,000\,000$ so'm qo'yamiz:
\begin{center}
\begin{tabular}{ccc}
Yil & 1-bank & 2-bank \\
1 & $1\,100\,000$ & $1\,100\,000$ \\
2 & $1\,200\,000$ & $1\,210\,000$ \\
10 & $2\,000\,000$ & $\approx 2\,593\,742$ \\
\end{tabular}
\end{center}
\begin{remark}
Birinchi bankda summa chiziqli (arifmetik progressiya), ikkinchisida ko'rsatkichli (geometrik progressiya) o'sadi. Vaqt o'tgan sari farq tez kattalashadi.
\end{remark}`,
      steps: [
        {
          say: r`Ikki bank, ikkalasi ham «yiliga $10\%$» deydi. Birinchisi foizni har yili faqat siz qo'ygan bir milliondan hisoblaydi. Ikkinchisi esa foizni hisobdagi butun summadan — foizga ham foiz qo'shiladi. Siz qaysi bankni tanlaysiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1\,000\,000$ so'm, yiliga $10\%$`, color: BLUE },
            { type: 'write', text: r`1-bank: har yil $+100\,000$` },
            { type: 'write', text: r`2-bank: har yil $\times1{,}1$` },
            { type: 'write', text: r`2 yil: $1\,200\,000$ va $1\,210\,000$` },
            { type: 'write', text: r`10 yil: $2\,000\,000$ va $\approx2\,593\,742$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ikki yilda farq atigi o'n ming so'm, o'n yilda esa deyarli olti yuz ming! Grafikka qarang: kulrang to'g'ri chiziq — oddiy foiz, ko'k egri chiziq — murakkab foiz. Masshtab shartli, lekin ko'rsatkichli o'sish chiziqlini doim quvib o'tishi aniq ko'rinadi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '1 + 0.25*x', color: GRAY },
            { type: 'plot', expr: '1.25^x', color: BLUE },
          ],
        },
      ],
    },
    /* 3. compound (define) */
    {
      materialLatex: r`\begin{definition}
\textbf{Oddiy foiz}da foiz har yili faqat boshlang'ich $S$ summadan hisoblanadi:
\[S_n=S\left(1+\frac{pn}{100}\right).\]
\textbf{Murakkab foiz}da (kapitallashuv) foiz har yili joriy summaga qo'shiladi va keyingi yil foiz yangi summadan hisoblanadi:
\[S_n=S\left(1+\frac{p}{100}\right)^n=S\cdot b^n,\qquad b=1+\frac{p}{100}.\]
\end{definition}
\begin{proof}[Keltirib chiqarish]
$S_1=S\cdot b$, $S_2=S_1\cdot b=Sb^2$, \dots, $S_n=Sb^n$. Demak $S, S_1, S_2, \dots$ — maxraji $b$ bo'lgan geometrik progressiya. Oddiy foizda esa har yili bir xil $\frac{Sp}{100}$ qo'shiladi — arifmetik progressiya.
\end{proof}
\begin{example}
$2\,000\,000$ so'm yiliga $10\%$ murakkab foiz bilan: $S_2=2\,000\,000\cdot1{,}1^2=2\,000\,000\cdot1{,}21=2\,420\,000$ so'm.
\end{example}`,
      steps: [
        {
          say: r`Endi formulalar. Oddiy foizda har yili bir xil summa qo'shiladi — bu arifmetik progressiya. $n$ yilda $n$ marta $\frac{Sp}{100}$ qo'shiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Oddiy foiz', color: BLUE },
            { type: 'formula', latex: r`S_n=S\left(1+\frac{pn}{100}\right)` },
          ],
        },
        {
          say: r`Murakkab foizda esa har yili summa $b$ marta oshadi. Bir yildan keyin $Sb$, ikki yildan keyin $Sb\cdot b=Sb^2$, va hokazo. Bu maxraji $b$ bo'lgan geometrik progressiya! Shuning uchun bu mavzu progressiyalar bilan chambarchas bog'liq.`,
          board: [
            { type: 'write', text: 'Murakkab foiz', color: BLUE },
            { type: 'write', text: r`$S_1=Sb$, $\ S_2=Sb\cdot b=Sb^2$, $\ \dots$` },
            { type: 'formula', latex: r`S_n=S\left(1+\frac{p}{100}\right)^n=S\cdot b^n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bir misolda sinab ko'ramiz: ikki million so'm, yiliga $10\%$, ikki yil. Ko'paytuvchi $1{,}1$, uning kvadrati $1{,}21$. Endi o'zingiz hisoblang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S=2\,000\,000$, $p=10$, $n=2$`, color: BLUE },
            { type: 'write', text: r`$S_2=2\,000\,000\cdot1{,}1^2=2\,000\,000\cdot1{,}21$` },
          ],
          check: {
            question: r`$2\,000\,000$ so'm yiliga $10\%$ murakkab foiz bilan $2$ yilga qo'yildi. Oxirida qancha bo'ladi?`,
            choices: [r`$2\,420\,000$`, r`$2\,400\,000$`, r`$2\,200\,000$`, r`$2\,441\,000$`],
            answerIndex: 0,
            explanation: r`$2\,000\,000\cdot1{,}21=2\,420\,000$. $2\,400\,000$ — oddiy foiz javobi.`,
          },
        },
      ],
    },
    /* 4. chain (method) */
    {
      materialLatex: r`\begin{rule}[ko'paytuvchilar zanjiri]
Miqdor avval $p\%$ ga oshib, keyin $q\%$ ga kamaysa, natija $A\cdot\left(1+\frac{p}{100}\right)\left(1-\frac{q}{100}\right)$. Ikkinchi foiz \emph{yangi} miqdordan olinadi.
\end{rule}
\begin{example}
$+20\%$, keyin $-20\%$: $1{,}2\cdot0{,}8=0{,}96$, ya'ni miqdor $4\%$ ga \emph{kamaydi}.
\end{example}
\begin{rule}[teskari masalalar]
\begin{itemize}
\item Boshlang'ich summa: $S=\dfrac{S_n}{b^n}$ (bo'linadi, foiz ayirilmaydi!).
\item Stavka: $b^n=\dfrac{S_n}{S}$, $b=\sqrt[n]{S_n/S}$, $p=100(b-1)$.
\end{itemize}
\end{rule}
\begin{example}
$3$ yilda yiliga $10\%$ murakkab foiz bilan $1\,331\,000$ so'm bo'ldi. Boshida: $1\,331\,000:1{,}331=1\,000\,000$ so'm.
\end{example}`,
      steps: [
        {
          say: r`Ketma-ket o'zgarishlarda ko'paytuvchilarni shunchaki ko'paytiramiz. Mashhur tuzoq: narx $20\%$ oshdi, keyin $20\%$ tushdi. Ko'pchilik «joyiga qaytdi» deydi. Aslida $1{,}2\cdot0{,}8=0{,}96$ — narx $4\%$ ga arzonlashdi! Chunki ikkinchi foiz kattaroq summadan olinadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$+p\%$, keyin $-q\%$:`, color: BLUE },
            {
              type: 'formula',
              latex: r`A\cdot\left(1+\frac{p}{100}\right)\left(1-\frac{q}{100}\right)`,
            },
            { type: 'write', text: r`$+20\%,\ -20\%$: $\ 1{,}2\cdot0{,}8=0{,}96$`, color: RED },
            { type: 'write', text: r`Natija: $-4\%$`, color: GREEN },
          ],
        },
        {
          say: r`Teskari masalalar. Boshlang'ich summani topish uchun yakuniy summani $b^n$ ga bo'lamiz. Masalan, uch yilda $10\%$ dan bir million uch yuz o'ttiz bir ming bo'lgan bo'lsa, $1{,}1^3=1{,}331$ ga bo'lamiz — rosa bir million. Stavkani topish uchun esa ildiz chiqaramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`S=\frac{S_n}{b^n},\qquad b=\sqrt[n]{\frac{S_n}{S}}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$1{,}1^3=1{,}21\cdot1{,}1=1{,}331$` },
            { type: 'write', text: r`$S=1\,331\,000:1{,}331=1\,000\,000$`, color: GREEN },
          ],
          check: {
            question: r`Narx $25\%$ ga tushdi. Avvalgi narxga qaytish uchun yangi narxni necha foizga oshirish kerak?`,
            choices: [r`$33\frac13\%$`, r`$25\%$`, r`$20\%$`, r`$30\%$`],
            answerIndex: 0,
            explanation: r`$0{,}75\cdot x=1$, $x=\frac43=1+\frac13$, ya'ni $33\frac13\%$ ga oshirish kerak.`,
          },
        },
      ],
    },
    /* 5. annuity (theorem) */
    {
      materialLatex: r`\begin{definition}
\textbf{Annuitet} kreditda qarz har yil (oy) boshida $b=1+\frac{p}{100}$ marta oshadi, so'ng mijoz \emph{bir xil} $X$ summa to'laydi; oxirgi to'lovdan keyin qarz nolga teng.
\end{definition}
\begin{theorem}
$S$ kredit $n$ yilga olinsa,
\[X=\frac{S\,b^n\,(b-1)}{b^n-1};\qquad n=2 \text{ da } X=\frac{S\,b^2}{b+1}.\]
\end{theorem}
\begin{proof}
1-yil oxirida qarz $Sb-X$, 2-yil oxirida $(Sb-X)b-X=Sb^2-X(b+1)$, \dots, $n$-yil oxirida
\[Sb^n-X\left(b^{n-1}+\dots+b+1\right)=Sb^n-X\cdot\frac{b^n-1}{b-1}.\]
Bu nolga teng, bundan formula kelib chiqadi. $n=2$ da $b^2-1=(b-1)(b+1)$ ga qisqaradi.
\end{proof}
\begin{example}
$2\,100\,000$ so'm, yiliga $10\%$, $2$ yil: $X=\frac{2\,100\,000\cdot1{,}21}{2{,}1}=1\,210\,000$ so'm.
\begin{center}
\begin{tabular}{cccc}
Yil & Foizdan keyin & To'lov & Qoldiq \\
1 & $2\,310\,000$ & $1\,210\,000$ & $1\,100\,000$ \\
2 & $1\,210\,000$ & $1\,210\,000$ & $0$ \\
\end{tabular}
\end{center}
\end{example}`,
      steps: [
        {
          say: r`Endi kredit. Annuitet sxemasi: har yil qarz $b$ marta oshadi, keyin mijoz har safar bir xil $X$ to'laydi. Asosiy usul — qarzni yilma-yil yozish. Birinchi yil oxirida $Sb-X$, ikkinchi yil oxirida $(Sb-X)b-X$, va bu nolga teng bo'lishi kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Annuitet: har yil $\\times b$, keyin $-X$', color: BLUE },
            { type: 'write', text: r`1-yil oxiri: $Sb-X$` },
            { type: 'write', text: r`2-yil oxiri: $(Sb-X)b-X=0$` },
            { type: 'write', text: r`$Sb^2=X(b+1)$` },
            { type: 'formula', latex: r`X=\frac{S\,b^2}{b+1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`$n$ yil uchun ham xuddi shunday. Qavs ichida $1+b+\dots+b^{n-1}$ — geometrik progressiya yig'indisi! Uni formula bilan yig'sak, umumiy annuitet formulasi chiqadi. Lekin imtihonda ko'pincha 2–3 yil bo'ladi, qarzni qadamma-qadam yozish ishonchliroq.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$Sb^n-X(b^{n-1}+\dots+b+1)=0$` },
            {
              type: 'write',
              text: r`$b^{n-1}+\dots+1=\frac{b^n-1}{b-1}$ (geom. progr.)`,
              color: BLUE,
            },
            { type: 'formula', latex: r`X=\frac{S\,b^n\,(b-1)}{b^n-1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misolda tekshiramiz: $2\,100\,000$ so'm, $10\%$, ikki yil. $X=\frac{2\,100\,000\cdot1{,}21}{2{,}1}=1\,210\,000$. Jadval: birinchi yil qarz $2\,310\,000$ ga yetdi, to'lovdan keyin $1\,100\,000$ qoldi; ikkinchi yil u $1\,210\,000$ bo'ldi va to'liq uzildi. Ortiqcha to'lov qancha bo'ldi?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$X=\frac{2\,100\,000\cdot1{,}21}{2{,}1}=1\,210\,000$`,
              color: BLUE,
            },
            { type: 'write', text: r`1: $2\,310\,000-1\,210\,000=1\,100\,000$` },
            { type: 'write', text: r`2: $1\,210\,000-1\,210\,000=0$ ✓`, color: GREEN },
          ],
          check: {
            question: r`Bu kreditda ortiqcha to'lov (jami to'lov minus kredit) qancha?`,
            choices: [r`$320\,000$`, r`$210\,000$`, r`$420\,000$`, r`$110\,000$`],
            answerIndex: 0,
            explanation: r`$2\cdot1\,210\,000-2\,100\,000=2\,420\,000-2\,100\,000=320\,000$ so'm.`,
          },
        },
      ],
    },
    /* 6. differentiated (theorem) */
    {
      materialLatex: r`\begin{definition}
\textbf{Differensial} to'lovli kreditda $S$ qarz $n$ davrga olinadi; har davr boshida qarz $r\%$ ga oshadi, davr oxirida to'lov qilinadi va qarz har safar \emph{bir xil} $\frac{S}{n}$ ga kamayadi.
\end{definition}
\begin{theorem}
Jami to'lov
\[P=S\left(1+\frac{r(n+1)}{200}\right),\qquad \text{ortiqcha to'lov } \frac{S\,r(n+1)}{200}.\]
\end{theorem}
\begin{proof}
Qarz qoldiqlari $S,\ \frac{n-1}{n}S,\ \dots,\ \frac1nS$ — arifmetik progressiya. Har davrda to'lov $=\frac{S}{n}+\frac{r}{100}\cdot(\text{joriy qarz})$. Foizlar yig'indisi:
\[\frac{r}{100}\cdot\frac{S}{n}\,(n+(n-1)+\dots+1)=\frac{r}{100}\cdot\frac{S}{n}\cdot\frac{n(n+1)}{2}=\frac{S\,r(n+1)}{200}.\]
\end{proof}
\begin{example}
$3\,000\,000$ so'm, yiliga $10\%$, $3$ yil. To'lovlar: $1\,000\,000+300\,000$, $1\,000\,000+200\,000$, $1\,000\,000+100\,000$; jami $3\,600\,000=3\,000\,000\left(1+\frac{10\cdot4}{200}\right)$.
\end{example}`,
      steps: [
        {
          say: r`Ikkinchi sxema — differensial to'lovlar. Bu yerda asosiy qarz teng bo'laklarda uziladi: har safar $\frac{S}{n}$, ustiga joriy qarzning foizi. Misol: uch million, $10\%$, uch yil. Har yili bir million asosiy qarz, foizlar esa qolgan qarzdan: uch yuz ming, ikki yuz ming, yuz ming.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S=3\,000\,000$, $r=10\%$, $n=3$`, color: BLUE },
            { type: 'write', text: r`1: $1\,000\,000+300\,000=1\,300\,000$` },
            { type: 'write', text: r`2: $1\,000\,000+200\,000=1\,200\,000$` },
            { type: 'write', text: r`3: $1\,000\,000+100\,000=1\,100\,000$` },
            { type: 'write', text: r`Jami: $3\,600\,000$`, color: GREEN },
          ],
        },
        {
          say: r`Umumiy holda qoldiqlar $S$, $\frac{n-1}{n}S$, ..., $\frac{1}{n}S$ — arifmetik progressiya. Foizlarni yig'amiz: $1$ dan $n$ gacha sonlar yig'indisi $\frac{n(n+1)}{2}$. Natijada juda chiroyli formula chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Qoldiqlar: $S,\ \frac{n-1}{n}S,\ \dots,\ \frac1nS$` },
            {
              type: 'formula',
              latex: r`\frac{r}{100}\cdot\frac{S}{n}\cdot\frac{n(n+1)}{2}=\frac{S\,r(n+1)}{200}`,
            },
            { type: 'formula', latex: r`P=S\left(1+\frac{r(n+1)}{200}\right)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Formulani tekshiramiz: $3\,000\,000\cdot\left(1+\frac{10\cdot4}{200}\right)=3\,000\,000\cdot1{,}2=3\,600\,000$ — jadval bilan bir xil. E'tibor bering: differensial to'lovlar kamayib boradi, birinchisi eng katta. Savol: $6\,000\,000$ so'm, $6$ oy, oyiga $2\%$ — jami qancha to'lanadi?`,
          board: [{ type: 'write', text: r`$3\,000\,000\cdot1{,}2=3\,600\,000$ ✓`, color: GREEN }],
          check: {
            question: r`$6\,000\,000$ so'm kredit $6$ oyga, har oy qarz $2\%$ ga oshadi, to'lovlar differensial. Jami qancha to'lanadi?`,
            choices: [r`$6\,420\,000$`, r`$6\,720\,000$`, r`$6\,360\,000$`, r`$6\,120\,000$`],
            answerIndex: 0,
            explanation: r`$\frac{6\,000\,000\cdot2\cdot7}{200}=420\,000$, jami $6\,420\,000$ so'm.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$5\,000\,000$ so'm yiliga $20\%$ murakkab foiz bilan $2$ yilga qo'yildi. Oxirida qancha bo'ladi?
\end{example}
\begin{solution}
$5\,000\,000\cdot1{,}2^2=5\,000\,000\cdot1{,}44=7\,200\,000$ so'm (oddiy foizda $7\,000\,000$ bo'lardi).
\end{solution}
\begin{example}
$500\,000$ so'm omonat $2$ yilda murakkab foiz bilan $720\,000$ so'mga yetdi. Yillik stavkani toping.
\end{example}
\begin{solution}
$b^2=\frac{720\,000}{500\,000}=1{,}44$, $b=1{,}2$, $p=20\%$.
\end{solution}
\begin{example}
$2\,200\,000$ so'm kredit $2$ yilga, yiliga $20\%$ dan, ikki teng to'lov bilan olindi. Yillik to'lovni va ortiqcha to'lovni toping.
\end{example}
\begin{solution}
$X=\frac{2\,200\,000\cdot1{,}44}{2{,}2}=1\,440\,000$. Ortiqcha to'lov: $2\cdot1\,440\,000-2\,200\,000=680\,000$ so'm.
\end{solution}
\begin{example}[imtihon darajasi]
Kredit $15$ oyga olindi. Har oy boshida qarz $r\%$ ga oshadi, oy oxirida to'lov qilinadi va qarz har oy bir xil miqdorga kamayadi. Jami to'lovlar kredit summasidan $24\%$ ko'p. $r$ ni toping.
\end{example}
\begin{solution}
Ortiqcha to'lov $\frac{S\,r(n+1)}{200}=\frac{S\cdot r\cdot16}{200}=0{,}08\,rS$. Shartga ko'ra $0{,}08\,rS=0{,}24\,S$, $r=3$.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi oddiy: besh million, $20\%$, ikki yil. Ko'paytuvchi $1{,}2$, kvadrati $1{,}44$. Natija yetti million ikki yuz ming. Oddiy foizda yetti million bo'lardi — farq foizga foiz hisobidan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $S=5\,000\,000$, $p=20$, $n=2$`, color: BLUE },
            { type: 'write', text: r`$S_2=5\,000\,000\cdot1{,}2^2=5\,000\,000\cdot1{,}44$` },
            { type: 'write', text: r`$S_2=7\,200\,000$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — teskari: besh yuz ming ikki yilda yetti yuz yigirma ming bo'ldi. Yakuniy summani boshlang'ichga bo'lamiz: $1{,}44$. Bu $b^2$, demak $b=1{,}2$ va stavka $20\%$. Ildiz chiqarishni unutmang — $44\%$ emas!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $500\,000\cdot b^2=720\,000$`, color: BLUE },
            { type: 'write', text: r`$b^2=1{,}44$` },
            { type: 'write', text: r`$b=1{,}2 \Rightarrow p=20\%$`, color: GREEN },
          ],
          check: {
            question: r`$400\,000$ so'm omonat $2$ yilda murakkab foiz bilan $484\,000$ so'mga yetdi. Yillik stavka necha foiz?`,
            choices: [r`$10\%$`, r`$21\%$`, r`$11\%$`, r`$12\%$`],
            answerIndex: 0,
            explanation: r`$b^2=\frac{484\,000}{400\,000}=1{,}21$, $b=1{,}1$, $p=10\%$.`,
          },
        },
        {
          say: r`Uchinchisi — annuitet: ikki million ikki yuz ming, $20\%$, ikki teng to'lov. Formula: $X=\frac{Sb^2}{b+1}$. Hisoblaymiz va albatta jadval bilan tekshiramiz: birinchi yil qarz ikki million olti yuz qirq mingga yetadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $S=2\,200\,000$, $b=1{,}2$`, color: BLUE },
            { type: 'write', text: r`$X=\frac{2\,200\,000\cdot1{,}44}{2{,}2}=1\,440\,000$` },
            { type: 'write', text: r`1: $2\,640\,000-1\,440\,000=1\,200\,000$` },
            { type: 'write', text: r`2: $1\,440\,000-1\,440\,000=0$ ✓` },
            { type: 'write', text: r`Ortiqcha: $2\,880\,000-2\,200\,000=680\,000$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi imtihon darajasi — Milliy sertifikatdagi «iqtisodiy» masalaga o'xshash. Kredit $15$ oyga, differensial to'lovlar, jami to'lov kreditdan $24\%$ ko'p. Stavkani toping. Summa noma'lum — lekin u kerak ham emas, $S$ qisqarib ketadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $n=15$, ortiqcha to'lov $=0{,}24\,S$`, color: BLUE },
            {
              type: 'write',
              text: r`$\frac{S\,r(n+1)}{200}=\frac{S\cdot r\cdot16}{200}=0{,}08\,rS$`,
            },
          ],
        },
        {
          say: r`Tenglama: $0{,}08\,rS=0{,}24\,S$. Ikkala tomonni $S$ ga bo'lamiz — $r=3$. Demak oylik stavka $3\%$. Bunday masalalarda formula esdan chiqsa ham qo'rqmang: qoldiqlarni yozib, foizlarni arifmetik progressiya sifatida yig'ish har doim ishlaydi.`,
          board: [
            { type: 'write', text: r`$0{,}08\,rS=0{,}24\,S$` },
            { type: 'write', text: r`$r=3$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Xuddi shu sxemada kredit $9$ oyga, oyiga $2\%$ dan olindi. Jami to'lov kreditdan necha foiz ko'p?`,
            choices: [r`$10\%$`, r`$18\%$`, r`$9\%$`, r`$20\%$`],
            answerIndex: 0,
            explanation: r`$\frac{r(n+1)}{200}=\frac{2\cdot10}{200}=0{,}1$, ya'ni $10\%$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Murakkab foiz o'rniga $p\cdot n$ ni qo'llash: $20\%$ dan $2$ yil — $\times1{,}4$ emas, $\times1{,}44$.
\end{remark}
\begin{remark}[2-xato]
$+p\%$ va $-p\%$ bir-birini yo'qotadi deb o'ylash: $1{,}2\cdot0{,}8=0{,}96\ne1$.
\end{remark}
\begin{remark}[3-xato]
Boshlang'ich summani topishda foizni ayirish. $20\%$ dan bir yilda $1\,200\,000$ bo'lgan bo'lsa, boshida $1\,200\,000\cdot0{,}8=960\,000$ emas, $1\,200\,000:1{,}2=1\,000\,000$ edi.
\end{remark}
\begin{remark}[4-xato]
Kreditda foizni har yili boshlang'ich qarzdan hisoblash. Foiz har doim \emph{joriy} qarzdan olinadi.
\end{remark}`,
      steps: [
        {
          say: r`Tipik xatolar. Birinchisi: murakkab foizda foizlarni shunchaki qo'shish — $20\%$ ikki yilda $40\%$ emas, $44\%$. Ikkinchisi: plus yigirma va minus yigirma foiz bir-birini yo'qotmaydi. Uchinchisi eng ko'p uchraydi: boshlang'ich summani topishda foizni ayirish.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$S\cdot1{,}4$ ✗ $\quad S\cdot1{,}2^2=S\cdot1{,}44$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$1{,}2\cdot0{,}8=1$ ✗ $\quad =0{,}96$ ✓`, color: RED },
            { type: 'write', text: r`$1\,200\,000\cdot0{,}8=960\,000$ ✗`, color: RED },
            { type: 'write', text: r`$1\,200\,000:1{,}2=1\,000\,000$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`To'rtinchi xato kreditda: foizni har yili boshlang'ich qarzdan hisoblash. Bank foizni doim hozirgi, joriy qarzdan oladi — shuning uchun qarzni yilma-yil yozish shart. Qani, oxirgi tekshiruv.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Foiz — joriy qarzdan!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$S \to Sb-X \to (Sb-X)b-X \to \dots$`, color: GREEN },
          ],
          check: {
            question: r`Omonat yiliga $10\%$ murakkab foiz bilan bir yilda $1\,650\,000$ so'm bo'ldi. Boshida qancha qo'yilgan?`,
            choices: [r`$1\,500\,000$`, r`$1\,485\,000$`, r`$1\,600\,000$`, r`$1\,515\,000$`],
            answerIndex: 0,
            explanation: r`$1\,650\,000:1{,}1=1\,500\,000$. $1\,485\,000$ — foizni ayirib topilgan noto'g'ri javob.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Foizli o'zgarish — ko'paytirish: $+p\% \to \times\left(1+\frac{p}{100}\right)$, $-p\% \to \times\left(1-\frac{p}{100}\right)$.
\item Oddiy foiz: $S\left(1+\frac{pn}{100}\right)$; murakkab foiz: $S\,b^n$, $b=1+\frac{p}{100}$.
\item Annuitet: $X=\frac{S\,b^n(b-1)}{b^n-1}$, $n=2$ da $X=\frac{Sb^2}{b+1}$.
\item Differensial: jami to'lov $S\left(1+\frac{r(n+1)}{200}\right)$.
\item Reja: qarzni (summani) davrma-davr yozish, so'ng tenglama tuzish.
\end{itemize}`,
      steps: [
        {
          say: r`Xulosa. Foiz — bu ko'paytuvchi. Murakkab foizda summalar geometrik progressiya tashkil etadi. Annuitet kreditda to'lovlar teng va formula geometrik progressiya yig'indisidan chiqadi, differensial kreditda esa foizlar arifmetik progressiya.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`Murakkab foiz: $S_n=S\,b^n$, $\ b=1+\frac{p}{100}$` },
            { type: 'write', text: r`Annuitet: $X=\frac{S\,b^2}{b+1}$ ($n=2$)` },
            { type: 'write', text: r`Differensial: $P=S\left(1+\frac{r(n+1)}{200}\right)$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Eng muhim reja esa formulalardan ham kuchliroq: qarzni yoki omonatni davrma-davr yozing, so'ng shartdan tenglama tuzing. Shunday qilsangiz, Milliy sertifikatdagi har qanday moliyaviy masala sizga bo'ysunadi. Endi bu bilimlar sizning shaxsiy moliyangizda ham asqotadi. Omad!`,
          board: [
            { type: 'write', text: 'davrma-davr yozish → tenglama → javob', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
