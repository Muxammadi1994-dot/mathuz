import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 9-sinf. Arifmetik va geometrik progressiyalar: n-hadi, yig'indisi, cheksiz kamayuvchi progressiya — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s2',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Progressiyalar',
    objectives: [
      'Arifmetik va geometrik progressiyani ta’rifi bo‘yicha ajrata oladi',
      r`$n$-had formulalarini $a_n = a_1 + (n-1)d$, $b_n = b_1q^{n-1}$ keltirib chiqara oladi`,
      'Yig‘indi formulalarini isbotlab, qo‘llay oladi',
      'Ikki hadi berilganda $d$ yoki $q$ ni topa oladi',
      'Cheksiz kamayuvchi geometrik progressiya yig‘indisini va davriy kasrni hisoblay oladi',
    ],
    prerequisites: [
      'Sonli ketma-ketlik',
      'Daraja va uning xossalari',
      'Chiziqli funksiya',
      'Kasrlar bilan amallar',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: sonli ketma-ketlik',
        goal: 'Ketma-ketlik, uning hadi va $a_n$ belgilashini yangilash',
        keyPoints: [r`$a_1, a_2, \dots, a_n$`, 'Qonuniyat bo‘yicha keyingi hadni topish'],
        exampleIdeas: ['2, 5, 8, 11, … → 14'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'Gauss masalasi va shaxmat taxtasidagi bug‘doy donlari',
        keyPoints: ['1 + 2 + … + 100 = ?', '1 + 2 + 4 + … + 2⁶³ = ?'],
        exampleIdeas: ['5050', '2⁶⁴ − 1'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Ikki xil qonuniyat',
        goal: 'Ayirma doimiy yoki nisbat doimiy bo‘lgan ketma-ketliklarni ajratish',
        keyPoints: [
          '3, 7, 11, 15: +4',
          '3, 6, 12, 24: ×2',
          'Grafikda: to‘g‘ri chiziq va tez o‘suvchi egri',
        ],
        exampleIdeas: ['a_n = 2n − 3 nuqtalari', 'b_n = 0,5·2ⁿ⁻¹'],
      },
      {
        id: 'arith',
        kind: 'define',
        title: 'Arifmetik progressiya',
        goal: 'Ta’rif, $n$-had formulasi, yig‘indi formulasi va uning isboti',
        keyPoints: [
          '$a_{n+1} = a_n + d$',
          '$a_n = a_1 + (n-1)d$',
          r`$S_n = \frac{a_1 + a_n}{2}\cdot n$ — Gauss usuli`,
        ],
        exampleIdeas: ['a₁=4, d=−3 → a₁₀=−23', '2+4+…+20 = 110'],
      },
      {
        id: 'geom',
        kind: 'theorem',
        title: 'Geometrik progressiya',
        goal: 'Ta’rif, $n$-had, yig‘indi formulasi isboti, cheksiz kamayuvchi progressiya',
        keyPoints: [
          r`$b_{n+1} = b_n q$, $q \ne 0$`,
          '$b_n = b_1 q^{n-1}$',
          r`$S_n = \frac{b_1(q^n - 1)}{q - 1}$`,
          r`$|q| < 1$: $S = \frac{b_1}{1 - q}$`,
        ],
        exampleIdeas: ['b₁=3, q=2 → b₆=96', 'shaxmat: 2⁶⁴ − 1'],
      },
      {
        id: 'ex-arith',
        kind: 'example',
        title: 'Misollar: arifmetik progressiya',
        goal: 'Osondan qiyinga: had → ikki had → hadlar sonini sanash',
        keyPoints: [
          '$a_{20}$',
          '$a_3$ va $a_8$ dan $S_{10}$',
          'Ikki xonali 7 ga karrali sonlar yig‘indisi',
        ],
        exampleIdeas: ['a₁=5, d=3 → 62', 'a₃=7, a₈=22 → S₁₀=145', '14+21+…+98 = 728'],
      },
      {
        id: 'ex-geom',
        kind: 'example',
        title: 'Misollar: geometrik progressiya',
        goal: 'Ikki had → $q$; murakkab foiz; cheksiz yig‘indi va davriy kasr',
        keyPoints: ['$b_2$, $b_5$ dan $S_4$', 'Bank omonati', '$0{,}(36)$'],
        exampleIdeas: ['b₂=6, b₅=162 → S₄=80', '1 000 000 · 1,2³', '0,(36) = 4/11'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Formulalardagi $n-1$, hadlar soni va $|q| < 1$ shartidagi xatolarni tuzatish',
        keyPoints: [
          '$a_n = a_1 + nd$ deb yozish',
          'Hadlar sonida $+1$ ni unutish',
          r`$|q| \ge 1$ da cheksiz yig‘indi formulasini qo‘llash`,
        ],
        exampleIdeas: ['10, 15, …, 100: 19 ta had', '1 + 2 + 4 + … ≠ 1/(1−2)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Ikki progressiyani solishtirib jamlash',
        keyPoints: [
          r`Arifmetik progressiyada har bir had oldingisiga $d$ qo'shib hosil bo'ladi: $a_n = a_1 + (n-1)d$, $S_n = \frac{a_1 + a_n}{2}\cdot n$.`,
          r`Geometrik progressiyada har bir had oldingisini $q$ ga ko'paytirib hosil bo'ladi: $b_n = b_1 q^{n-1}$, $S_n = \frac{b_1(q^n - 1)}{q - 1}$.`,
          r`$|q| < 1$ bo'lganda cheksiz geometrik progressiya yig'indisi $S = \frac{b_1}{1 - q}$; bu davriy kasrlar va murakkab foizlar masalalarida qo'llaniladi.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Natural sonlarga mos qo'yilgan sonlar qatori \textbf{sonli ketma-ketlik} deyiladi: $a_1, a_2, a_3, \dots, a_n, \dots$ Bu yerda $a_1$ — birinchi had, $a_n$ — $n$-had ($n$ — hadning tartib raqami).
\begin{example}
$2, 5, 8, 11, \dots$ ketma-ketlikda har bir had oldingisidan $3$ ga katta, shuning uchun $a_5 = 14$.
\end{example}
Ketma-ketlik formula bilan ham berilishi mumkin: masalan, $a_n = n^2$ bo'lsa, $a_1 = 1$, $a_2 = 4$, $a_3 = 9$.`,
      steps: [
        {
          say: r`Salom! Bugungi darsimiz ketma-ketliklar haqida, aniqrog'i ularning ikki eng mashhur turi — progressiyalar haqida. Avval eslaymiz: sonli ketma-ketlik — tartib bilan yozilgan sonlar qatori, $a_n$ esa uning $n$-hadi.`,
          board: [
            { type: 'write', text: 'Sonli ketma-ketlik', color: BLUE },
            { type: 'write', text: r`$a_1,\ a_2,\ a_3,\ \dots,\ a_n,\ \dots$` },
            { type: 'write', text: r`$a_n = n^2$: $\ 1,\ 4,\ 9,\ 16,\ \dots$` },
          ],
        },
        {
          say: r`Mana bunday qator: 2, 5, 8, 11. Qarang, har safar nima o'zgaryapti? Har bir son oldingisidan bir xil songa katta. Keyingi hadni topa olasizmi?`,
          board: [{ type: 'write', text: r`$2,\ 5,\ 8,\ 11,\ ?$`, color: RED }],
          check: {
            question: r`$2, 5, 8, 11, \dots$ ketma-ketlikning beshinchi hadi?`,
            choices: ['$14$', '$13$', '$15$', '$22$'],
            answerIndex: 0,
            explanation: r`Har bir had oldingisidan $3$ ga katta: $11 + 3 = 14$.`,
          },
        },
        {
          say: r`To'g'ri, 14. Bunday qonuniyatni bilsak, istalgan hadni topish mumkin. Lekin 100-hadni topish uchun 99 marta qo'shib o'tirmaymiz — bugun buning formulasini chiqaramiz.`,
          board: [
            { type: 'write', text: r`$a_5 = 14$`, color: GREEN },
            { type: 'write', text: r`$a_{100} = ?$ — 99 marta qo'shmasdan!`, color: RED },
          ],
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Gauss masalasi]
Aytishlaricha, kichik Karl Gauss o'qituvchi bergan $1 + 2 + 3 + \dots + 100$ yig'indini bir necha soniyada hisoblagan. U qanday qilgan?
\end{example}
\begin{example}[shaxmat afsonasi]
Shaxmat ixtirochisi birinchi katak uchun $1$ ta, ikkinchisi uchun $2$ ta, uchinchisi uchun $4$ ta bug'doy donini — har safar ikki baravar ko'p — so'ragan. $64$ ta katak uchun jami qancha don bo'ladi?
\end{example}
Birinchi qatorda har safar bir xil son \emph{qo'shiladi}, ikkinchisida bir xil songa \emph{ko'paytiriladi}. Bu ikki qonuniyat — arifmetik va geometrik progressiyalar.`,
      steps: [
        {
          say: r`Ikki qiziq tarix. Birinchisi: yosh Gauss 1 dan 100 gacha sonlar yig'indisini bir necha soniyada topgan. Ikkinchisi: shaxmat ixtirochisi birinchi katakka 1 don, keyingisiga 2, keyin 4 — har safar ikki baravar ko'p so'ragan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1 + 2 + 3 + \dots + 100 = ?$`, color: BLUE },
            { type: 'write', text: r`$1 + 2 + 4 + \dots + 2^{63} = ?$`, color: BLUE },
          ],
        },
        {
          say: r`Siz qanday o'ylaysiz, qaysi yig'indi kattaroq? Ikkinchisi shunchalik kattaki, butun dunyo hosili ham yetmaydi! Ikkala yig'indini ham bugun bir qatorli formula bilan hisoblaymiz.`,
          board: [
            { type: 'write', text: r`1-qator: har safar $+1$; 2-qator: har safar $\times 2$` },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Ikki ketma-ketlikni solishtiramiz:
\begin{itemize}
\item $3, 7, 11, 15, \dots$ — qo'shni hadlar \textbf{ayirmasi} doimiy: $7 - 3 = 11 - 7 = 4$;
\item $3, 6, 12, 24, \dots$ — qo'shni hadlar \textbf{nisbati} doimiy: $\frac{6}{3} = \frac{12}{6} = 2$.
\end{itemize}
Agar $(n; a_n)$ nuqtalarni koordinata tekisligida belgilasak, birinchi turdagi ketma-ketlik nuqtalari bitta to'g'ri chiziqda yotadi (masalan, $a_n = 2n - 3$ uchun $y = 2x - 3$ chiziqda), ikkinchi turdagisi esa tez o'suvchi egri chiziqda (ko'rsatkichli funksiya grafigida).`,
      steps: [
        {
          say: r`Keling, ikki ketma-ketlikka qaraymiz. Birinchisida qo'shni hadlar ayirmasini hisoblang: 7 ayiruv 3 — 4, 11 ayiruv 7 — yana 4. Ikkinchisida esa bo'lamiz: 6 bo'lingan 3 ga — 2, 12 bo'lingan 6 ga — yana 2.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3,\ 7,\ 11,\ 15$: ayirma $+4$`, color: BLUE },
            { type: 'write', text: r`$3,\ 6,\ 12,\ 24$: nisbat $\times 2$`, color: RED },
          ],
        },
        {
          say: r`Endi bunday ketma-ketlikni grafikda ko'ramiz. $a_n = 2n - 3$ ning hadlari: $-1, 1, 3, 5, 7$. Nuqtalarni belgilasak, ular bitta to'g'ri chiziqda yotadi! Doimiy qo'shish — bu chiziqli o'sish.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '2*x - 3', color: BLUE },
            { type: 'point', at: [1, -1], label: 'a1' },
            { type: 'point', at: [2, 1], label: 'a2' },
            { type: 'point', at: [3, 3], label: 'a3' },
            { type: 'point', at: [4, 5], label: 'a4' },
          ],
        },
        {
          say: r`Ikkinchi turdagi ketma-ketlik nuqtalari esa egri chiziqda yotadi: $0{,}5;\ 1;\ 2;\ 4;\ 8$ — ular avval sekin, keyin tobora tez o'sadi. Qaysi ketma-ketlik qaysi turga kirishini aniqlay olasizmi?`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '0.25 * 2^x', color: RED },
            { type: 'point', at: [1, 0.5], label: 'b1' },
            { type: 'point', at: [3, 2], label: 'b3' },
            { type: 'point', at: [4, 4], label: 'b4' },
            { type: 'point', at: [5, 8], label: 'b5' },
          ],
          check: {
            question: r`Qaysi ketma-ketlikda qo'shni hadlar nisbati doimiy?`,
            choices: [r`$5,\ 15,\ 45,\ 135$`, r`$5,\ 10,\ 15,\ 20$`, r`$1,\ 4,\ 9,\ 16$`],
            answerIndex: 0,
            explanation: r`$\frac{15}{5} = \frac{45}{15} = \frac{135}{45} = 3$. Ikkinchisida ayirma doimiy, uchinchisida esa na ayirma, na nisbat doimiy.`,
          },
        },
      ],
    },
    /* 4. arith */
    {
      materialLatex: r`\begin{definition}
Har bir hadi, ikkinchisidan boshlab, oldingi hadga bir xil $d$ sonni qo'shish bilan hosil bo'ladigan ketma-ketlik \textbf{arifmetik progressiya} deyiladi: $a_{n+1} = a_n + d$. $d$ — progressiya \textbf{ayirmasi}.
\end{definition}
\begin{theorem}
$a_n = a_1 + (n - 1)d$.
\end{theorem}
\begin{proof}
$a_2 = a_1 + d$, $a_3 = a_1 + 2d$, $a_4 = a_1 + 3d$, \dots: $n$-hadgacha $d$ soni $n - 1$ marta qo'shiladi.
\end{proof}
\begin{property}
$a_n = \frac{a_{n-1} + a_{n+1}}{2}$ — har bir had qo'shnilarining o'rta arifmetigi. Ikki had uchun: $a_k - a_m = (k - m)d$.
\end{property}
\begin{theorem}
Dastlabki $n$ ta had yig'indisi: $S_n = \frac{a_1 + a_n}{2}\cdot n = \frac{2a_1 + (n-1)d}{2}\cdot n$.
\end{theorem}
\begin{proof}
Yig'indini ikki marta — to'g'ri va teskari tartibda — yozamiz:
\[ S_n = a_1 + a_2 + \dots + a_n, \qquad S_n = a_n + a_{n-1} + \dots + a_1. \]
Ustma-ust turgan har bir juft yig'indisi $a_1 + a_n$ ga teng (bir qo'shiluvchi $d$ ga oshsa, ikkinchisi $d$ ga kamayadi). Bunday juftlar $n$ ta: $2S_n = (a_1 + a_n)\cdot n$.
\end{proof}
Gauss: $1 + 2 + \dots + 100 = \frac{1 + 100}{2}\cdot 100 = 5050$.`,
      steps: [
        {
          say: r`Endi ta'rif. Har bir hadi oldingisiga bir xil $d$ sonni qo'shib hosil bo'ladigan ketma-ketlik arifmetik progressiya deyiladi, $d$ esa uning ayirmasi. $n$-hadgacha $d$ necha marta qo'shiladi? Qarang: $a_2$ da bir marta, $a_3$ da ikki marta.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Arifmetik progressiya: $a_{n+1} = a_n + d$`, color: BLUE },
            { type: 'write', text: r`$a_2 = a_1 + d$, $a_3 = a_1 + 2d$, $a_4 = a_1 + 3d$` },
            { type: 'formula', latex: r`a_n = a_1 + (n - 1)d` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi Gaussning g'oyasi. Yig'indini ikki marta yozamiz: oldinga va orqaga. Ustma-ust turgan sonlar yig'indisi har doim bir xil — $a_1 + a_n$, chunki biri oshsa, ikkinchisi xuddi shuncha kamayadi. Bunday juftlar $n$ ta.`,
          board: [
            { type: 'write', text: r`$S = 1 + 2 + \dots + 100$` },
            { type: 'write', text: r`$S = 100 + 99 + \dots + 1$` },
            { type: 'write', text: r`$2S = 101 \cdot 100 \Rightarrow S = 5050$`, color: GREEN },
            { type: 'formula', latex: r`S_n = \frac{a_1 + a_n}{2}\cdot n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Formulani darrov sinab ko'ramiz. Birinchi hadi 4, ayirmasi manfiy — $-3$. O'ninchi hadni toping. Ehtiyot bo'ling: $d$ ni necha marta qo'shamiz?`,
          board: [{ type: 'write', text: r`$a_1 = 4$, $d = -3$, $a_{10} = ?$`, color: BLUE }],
          check: {
            question: r`$a_1 = 4$, $d = -3$ bo'lsa, $a_{10}$ nechaga teng?`,
            choices: ['$-23$', '$-26$', '$34$', '$-27$'],
            answerIndex: 0,
            explanation: r`$a_{10} = a_1 + 9d = 4 + 9\cdot(-3) = 4 - 27 = -23$.`,
          },
        },
      ],
    },
    /* 5. geom */
    {
      materialLatex: r`\begin{definition}
Noldan farqli hadlari har biri, ikkinchisidan boshlab, oldingisini bir xil $q \ne 0$ songa ko'paytirish bilan hosil bo'ladigan ketma-ketlik \textbf{geometrik progressiya} deyiladi: $b_{n+1} = b_n q$. $q$ — progressiya \textbf{maxraji}.
\end{definition}
\begin{theorem}
$b_n = b_1 q^{n-1}$; \quad xossa: $b_n^2 = b_{n-1} b_{n+1}$; \quad ikki had uchun $\frac{b_k}{b_m} = q^{k-m}$.
\end{theorem}
\begin{theorem}
$q \ne 1$ bo'lsa, dastlabki $n$ ta had yig'indisi $S_n = \frac{b_1(q^n - 1)}{q - 1}$.
\end{theorem}
\begin{proof}
$S_n = b_1 + b_1q + \dots + b_1q^{n-1}$. Ikkala tomonni $q$ ga ko'paytiramiz: $qS_n = b_1q + b_1q^2 + \dots + b_1q^n$. Ayirsak, o'rtadagi barcha hadlar qisqaradi: $qS_n - S_n = b_1q^n - b_1$, ya'ni $S_n(q - 1) = b_1(q^n - 1)$.
\end{proof}
\begin{theorem}[cheksiz kamayuvchi progressiya]
$|q| < 1$ bo'lsa, $q^n$ nolga intiladi va barcha hadlar yig'indisi $S = \frac{b_1}{1 - q}$.
\end{theorem}
Shaxmat: $b_1 = 1$, $q = 2$, $n = 64$: $S_{64} = \frac{2^{64} - 1}{2 - 1} = 2^{64} - 1 \approx 1{,}8\cdot 10^{19}$ don.`,
      steps: [
        {
          say: r`Endi ikkinchi tur. Har bir hadi oldingisini bir xil $q$ songa ko'paytirib hosil bo'ladigan ketma-ketlik geometrik progressiya, $q$ — maxraj. Xuddi avvalgidek: $n$-hadgacha $q$ ga $n - 1$ marta ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Geometrik progressiya: $b_{n+1} = b_n q$, $q \ne 0$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`b_n = b_1 q^{n-1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Yig'indi uchun boshqa hiyla. $S_n$ ni yozamiz va uni $q$ ga ko'paytiramiz. Qarang, ikkala qatorda o'rtadagi hadlar bir xil! Ayirsak, faqat ikkitasi qoladi: $b_1q^n$ va $b_1$.`,
          board: [
            { type: 'write', text: r`$S_n = b_1 + b_1q + \dots + b_1q^{n-1}$` },
            { type: 'write', text: r`$qS_n = b_1q + \dots + b_1q^{n-1} + b_1q^n$` },
            { type: 'write', text: r`$qS_n - S_n = b_1q^n - b_1$` },
            { type: 'formula', latex: r`S_n = \frac{b_1(q^n - 1)}{q - 1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Shaxmat masalasining javobi: $b_1 = 1$, $q = 2$, 64 ta had — yig'indi $2^{64} - 1$, taxminan 18 kvintillion don! Agar $|q| < 1$ bo'lsa, $q^n$ nolga yaqinlashadi va cheksiz yig'indi chekli son bo'ladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Shaxmat: $S_{64} = 2^{64} - 1 \approx 1{,}8\cdot 10^{19}$`,
              color: GREEN,
            },
            { type: 'formula', latex: r`|q| < 1: \quad S = \frac{b_1}{1 - q}` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$b_1 = 3$, $q = 2$. $b_6$ nechaga teng?`,
            choices: ['$96$', '$192$', '$36$', '$48$'],
            answerIndex: 0,
            explanation: r`$b_6 = b_1 q^5 = 3\cdot 32 = 96$. Daraja $n - 1 = 5$, $6$ emas.`,
          },
        },
      ],
    },
    /* 6. ex-arith */
    {
      materialLatex: r`\begin{example}
$a_1 = 5$, $d = 3$. $a_{20}$ ni toping.
\end{example}
\begin{solution}
$a_{20} = 5 + 19\cdot 3 = 62$.
\end{solution}
\begin{example}
$a_3 = 7$, $a_8 = 22$. $S_{10}$ ni toping.
\end{example}
\begin{solution}
$a_8 - a_3 = 5d = 15$, $d = 3$; $a_1 = a_3 - 2d = 1$; $a_{10} = 1 + 27 = 28$; $S_{10} = \frac{1 + 28}{2}\cdot 10 = 145$.
\end{solution}
\begin{example}[imtihon darajasi]
Barcha ikki xonali $7$ ga karrali sonlar yig'indisini toping.
\end{example}
\begin{solution}
Bu sonlar $14, 21, \dots, 98$ — $d = 7$ bo'lgan arifmetik progressiya. Hadlar soni: $n = \frac{98 - 14}{7} + 1 = 13$. $S = \frac{14 + 98}{2}\cdot 13 = 56\cdot 13 = 728$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi oddiy: $a_1 = 5$, $d = 3$, yigirmanchi hadni topamiz. Formula bo'yicha $d$ ni 19 marta qo'shamiz: 5 qo'shuv 57 — 62.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $a_{20} = 5 + 19\cdot 3 = 62$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: uchinchi hadi 7, sakkizinchisi 22. Bu ikki had orasida $d$ necha marta qo'shilgan? 8 ayiruv 3 — 5 marta. Demak $5d = 15$, $d = 3$. Keyin $a_1$, $a_{10}$ va yig'indi.`,
          board: [
            { type: 'write', text: r`2) $a_8 - a_3 = 5d = 22 - 7 = 15$`, color: BLUE },
            { type: 'write', text: r`$d = 3$, $a_1 = a_3 - 2d = 1$` },
            { type: 'write', text: r`$a_{10} = 1 + 9\cdot 3 = 28$` },
            { type: 'write', text: r`$S_{10} = \frac{1 + 28}{2}\cdot 10 = 145$`, color: GREEN },
          ],
        },
        {
          say: r`Imtihon masalasi: barcha ikki xonali 7 ga karrali sonlar yig'indisi. Eng kichigi 14, eng kattasi 98. Eng muhim joyi — hadlar sonini to'g'ri sanash: oraliqdagi qadamlar soniga bir qo'shiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $14,\ 21,\ \dots,\ 98$, $d = 7$`, color: BLUE },
            { type: 'write', text: r`$n = \frac{98 - 14}{7} + 1 = 13$` },
            {
              type: 'write',
              text: r`$S = \frac{14 + 98}{2}\cdot 13 = 56\cdot 13 = 728$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$2 + 4 + 6 + \dots + 20$ yig'indi nechaga teng?`,
            choices: ['$110$', '$220$', '$100$', '$200$'],
            answerIndex: 0,
            explanation: r`$n = \frac{20 - 2}{2} + 1 = 10$ ta had, $S = \frac{2 + 20}{2}\cdot 10 = 110$.`,
          },
        },
      ],
    },
    /* 7. ex-geom */
    {
      materialLatex: r`\begin{example}
$b_2 = 6$, $b_5 = 162$. $S_4$ ni toping.
\end{example}
\begin{solution}
$\frac{b_5}{b_2} = q^3 = 27$, $q = 3$, $b_1 = \frac{6}{3} = 2$. $S_4 = \frac{2(3^4 - 1)}{3 - 1} = 80$. Tekshiruv: $2 + 6 + 18 + 54 = 80$.
\end{solution}
\begin{example}[murakkab foiz]
Bankka $1\,000\,000$ so'm yillik $20\%$ ga qo'yildi (foiz har yili qo'shiladi). $3$ yildan keyin hisobda qancha bo'ladi?
\end{example}
\begin{solution}
Har yili summa $1{,}2$ ga ko'payadi: $1\,000\,000\cdot 1{,}2^3 = 1\,728\,000$ so'm.
\end{solution}
\begin{example}[imtihon darajasi]
$0{,}(36)$ davriy kasrni oddiy kasrga aylantiring.
\end{example}
\begin{solution}
$0{,}(36) = \frac{36}{100} + \frac{36}{100^2} + \dots$ — $b_1 = \frac{36}{100}$, $q = \frac{1}{100}$. $S = \frac{36/100}{1 - 1/100} = \frac{36}{99} = \frac{4}{11}$.
\end{solution}`,
      steps: [
        {
          say: r`Geometrik progressiya misollari. $b_2 = 6$, $b_5 = 162$. Bu yerda bo'lamiz: $b_5$ ni $b_2$ ga bo'lsak, $q$ ning kubi chiqadi — 27. Demak $q = 3$, $b_1 = 2$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{b_5}{b_2} = q^3 = \frac{162}{6} = 27$`,
              color: BLUE,
            },
            { type: 'write', text: r`$q = 3$, $b_1 = 2$` },
            { type: 'write', text: r`$S_4 = \frac{2(81 - 1)}{3 - 1} = 80$`, color: GREEN },
          ],
        },
        {
          say: r`Hayotiy misol: bankka million so'm yillik 20 foizga qo'yildi va foizlar har yili qo'shib boriladi. Har yili summa 1,2 ga ko'payadi — bu maxraji 1,2 bo'lgan geometrik progressiya.`,
          board: [
            { type: 'write', text: r`2) $1\,000\,000 \cdot 1{,}2^3$`, color: BLUE },
            {
              type: 'write',
              text: r`$= 1\,000\,000 \cdot 1{,}728 = 1\,728\,000$ so'm`,
              color: GREEN,
            },
          ],
          check: {
            question:
              'Omonat 500 000 so‘m, yillik 10% (foiz har yili qo‘shiladi). 2 yildan keyin qancha bo‘ladi?',
            choices: [r`$605\,000$`, r`$600\,000$`, r`$550\,000$`, r`$610\,000$`],
            answerIndex: 0,
            explanation: r`$500\,000\cdot 1{,}1^2 = 500\,000\cdot 1{,}21 = 605\,000$. Ikkinchi yili foiz yangi summaga hisoblanadi.`,
          },
        },
        {
          say: r`Imtihon masalasi: $0{,}(36)$ ni oddiy kasrga aylantiramiz. Uni cheksiz yig'indi deb yozamiz: 36 yuzdan, keyin 36 o'n mingdan va hokazo. Bu $q = \frac{1}{100}$ bo'lgan cheksiz kamayuvchi progressiya.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $0{,}(36) = \frac{36}{100} + \frac{36}{100^2} + \dots$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`S = \frac{36/100}{1 - 1/100} = \frac{36}{99} = \frac{4}{11}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Yana bitta cheksiz yig'indini o'zingiz hisoblang. Birinchi hadi 9, har bir keyingisi uch marta kichik. $|q| < 1$, demak formula ishlaydi.`,
          board: [{ type: 'write', text: r`$9 + 3 + 1 + \frac{1}{3} + \dots = ?$`, color: BLUE }],
          check: {
            question: r`$9 + 3 + 1 + \frac{1}{3} + \dots$ cheksiz yig'indi nechaga teng?`,
            choices: [r`$\frac{27}{2}$`, '$27$', '$12$', r`$\frac{27}{4}$`],
            answerIndex: 0,
            explanation: r`$b_1 = 9$, $q = \frac{1}{3}$: $S = \frac{9}{1 - 1/3} = \frac{9}{2/3} = \frac{27}{2} = 13{,}5$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$a_n = a_1 + nd$ yoki $b_n = b_1 q^n$ deb yozish. To'g'risi: $a_n = a_1 + (n-1)d$, $b_n = b_1 q^{n-1}$ — birinchi hadga hali hech narsa qo'shilmagan.
\end{remark}
\begin{remark}[2-xato]
Hadlar sonini sanashda $+1$ ni unutish. $10, 15, \dots, 100$ da $\frac{100 - 10}{5} = 18$ ta \emph{qadam}, hadlar esa $19$ ta.
\end{remark}
\begin{remark}[3-xato]
$|q| \ge 1$ bo'lganda cheksiz yig'indi formulasini qo'llash: $1 + 2 + 4 + \dots$ uchun $\frac{1}{1 - 2} = -1$ — bema'nilik, bu yig'indi cheksiz katta.
\end{remark}
\begin{remark}[4-xato]
Manfiy $q$ da ishorani yo'qotish: $(-2)^4 = 16$, lekin $(-2)^5 = -32$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: $n - 1$ o'rniga $n$ yozish. Birinchi hadning o'ziga hali $d$ qo'shilmagan! Masalan, $a_1 = 2$, $d = 3$ bo'lsa, $a_5 = 14$, 17 emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a_5 = 2 + 5\cdot 3 = 17$ ✗`, color: RED },
            { type: 'write', text: r`$a_5 = 2 + 4\cdot 3 = 14$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: cheksiz yig'indi formulasini $|q| \ge 1$ da qo'llash. $1 + 2 + 4 + \dots$ uchun formula $-1$ beradi — musbat sonlar yig'indisi manfiy bo'lishi mumkinmi? Yo'q! Bu yig'indi cheksiz o'sadi.`,
          board: [
            { type: 'write', text: r`$1 + 2 + 4 + \dots = \frac{1}{1 - 2} = -1$ ✗`, color: RED },
            { type: 'write', text: r`Formula faqat $|q| < 1$ da!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — hadlar sonini sanash. Qadamlar soni bilan hadlar sonini adashtirmang: hadlar har doim bittaga ko'p. Tekshiramiz.`,
          board: [{ type: 'write', text: r`$n = \frac{a_n - a_1}{d} + 1$`, color: BLUE }],
          check: {
            question: r`$10, 15, 20, \dots, 100$ ketma-ketlikda nechta had bor?`,
            choices: ['$19$', '$18$', '$20$', '$90$'],
            answerIndex: 0,
            explanation: r`$\frac{100 - 10}{5} = 18$ ta qadam, hadlar esa bittaga ko'p: $18 + 1 = 19$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Arifmetik progressiya: $a_{n+1} = a_n + d$, $a_n = a_1 + (n-1)d$, $S_n = \frac{a_1 + a_n}{2}\cdot n$.
\item Geometrik progressiya: $b_{n+1} = b_n q$, $b_n = b_1 q^{n-1}$, $S_n = \frac{b_1(q^n - 1)}{q - 1}$ ($q \ne 1$).
\item Cheksiz kamayuvchi ($|q| < 1$): $S = \frac{b_1}{1 - q}$.
\item Ikki had ma'lum bo'lsa: $a_k - a_m = (k - m)d$, $\frac{b_k}{b_m} = q^{k-m}$.
\end{itemize}
\textbf{Keyingi mavzular:} ko'rsatkichli funksiya (geometrik progressiya uning "diskret" ko'rinishi), murakkab foizlar, ketma-ketlik limiti.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Arifmetik progressiyada bir xil son qo'shiladi, geometrik progressiyada bir xil songa ko'paytiriladi. Ikkalasida ham $n$-had formulasida $n - 1$ turadi, yig'indi formulalari esa Gauss va $q$ ga ko'paytirish hiylasidan kelib chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$a_n = a_1 + (n-1)d$, $\ S_n = \frac{a_1 + a_n}{2}\cdot n$` },
            { type: 'write', text: r`$b_n = b_1 q^{n-1}$, $\ S_n = \frac{b_1(q^n - 1)}{q - 1}$` },
            { type: 'write', text: r`$|q| < 1$: $S = \frac{b_1}{1 - q}$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Arifmetik progressiya chiziqli funksiyaga, geometrik esa ko'rsatkichli funksiyaga o'xshaydi — buni grafikda ko'rdik. Endi uy vazifasidagi masalalarni yeching: avval qaysi progressiya ekanini aniqlang. Omad!`,
          board: [{ type: 'write', text: 'Keyin: ko‘rsatkichli funksiya, murakkab foizlar' }],
        },
      ],
    },
  ],
};
