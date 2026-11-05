import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 9-sinf. Tushuncha darsi: geometrik progressiya, n-hadi va yig'indisi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s2',
  conceptId: 'g9-geom-prog',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Geometrik progressiya',
    objectives: [
      'Geometrik progressiyani ta’rif bo‘yicha taniy oladi va maxrajini topa oladi',
      "n-had formulasini keltirib chiqara oladi va qo'llay oladi",
      "Dastlabki n ta had yig'indisi formulasini isbotlay oladi",
      'Ikki had bo‘yicha b₁ va q ni topa oladi, q² = 9 da ikki holni ko‘radi',
      'Xarakteristik xossa bₙ² = bₙ₋₁ · bₙ₊₁ dan foydalana oladi',
    ],
    prerequisites: ['Arifmetik progressiya', 'Daraja va uning xossalari'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: arifmetik progressiya',
        goal: 'Arifmetik progressiya va daraja xossalarini yangilash',
        keyPoints: ['aₙ = a₁ + (n − 1)d', 'Har bir had oldingisiga d qo‘shib hosil qilinadi'],
        exampleIdeas: ['a₁ = 3, d = 4 → a₅ = 19'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Shaxmat taxtasidagi bug‘doy',
        goal: 'Ikki marta ortib boruvchi ketma-ketlik va uning yig‘indisi savolini qo‘yish',
        keyPoints: ['1, 2, 4, 8, … 64 katak', 'Jami nechta don?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Qo‘shish emas — ko‘paytirish',
        goal: 'Qo‘shni hadlar nisbati o‘zgarmas ekanini payqash',
        keyPoints: ['3, 6, 12, 24: × 2', '81, 27, 9, 3: × 1/3', 'Arifmetik bilan solishtirish'],
        exampleIdeas: ['5, 15, 45, ?'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Ta’rif, n-had va yig‘indi formulalari',
        goal: 'Ta’rif; bₙ = b₁qⁿ⁻¹; Sₙ ni S − qS usulida isbotlash; xarakteristik xossa',
        keyPoints: [
          'bₙ₊₁ = bₙ · q, b₁ ≠ 0, q ≠ 0',
          'bₙ = b₁ · qⁿ⁻¹',
          'Sₙ = b₁(qⁿ − 1)/(q − 1), q ≠ 1',
          'bₙ² = bₙ₋₁ · bₙ₊₁',
        ],
        exampleIdeas: ['b₁ = 2, q = 3 → b₄'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'b₁ va q ni topish',
        goal: 'Ikki had berilganda bo‘lish usuli; yig‘indini hisoblash',
        keyPoints: ['bₘ/bₖ = qᵐ⁻ᵏ', 'Juft daraja — ikki ishora', 'Sₙ formulasi'],
        exampleIdeas: ['b₁ = 1, q = 2 → S₆'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Shaxmat → kasr maxraj → xarakteristik xossa → had soni va yig‘indi → ikki javobli masala',
        keyPoints: [
          'Shaxmat: b₆₄ va S₆₄',
          'b₁ = 81, q = 1/3 → b₅',
          '4, x, 9',
          '3 + 6 + 12 + … + 384',
          'b₂ = 6, b₄ = 54 → S₅',
        ],
        exampleIdeas: ['2⁶³; 2⁶⁴ − 1', '1', '±6', 'n = 8, S = 765', '242 yoki −122'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Daraja ko‘rsatkichi, manfiy q ni yo‘qotish, yig‘indi formulasidagi xato',
        keyPoints: ['bₙ = b₁ · qⁿ deb yozish', 'q² = 9 → faqat q = 3', 'Sₙ da qⁿ⁻¹ yozish'],
        exampleIdeas: ['b₁ = 5, q = 2 → b₆ = 160'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: [
          'bₙ₊₁ = bₙ · q, bₙ = b₁qⁿ⁻¹.',
          'Sₙ = b₁(qⁿ − 1)/(q − 1).',
          'bₙ² = bₙ₋₁ · bₙ₊₁.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Arifmetik progressiyada} har bir had oldingisiga bir xil $d$ sonni \emph{qo'shish} bilan hosil qilinadi: $a_n = a_1 + (n - 1)d$, $\ S_n = \frac{a_1 + a_n}{2} \cdot n$.
\begin{example}
$a_1 = 3$, $d = 4$: $3, 7, 11, 15, 19, \ldots$; $\ a_5 = 3 + 4 \cdot 4 = 19$.
\end{example}
Daraja xossalari ham kerak bo'ladi: $q^m \cdot q^n = q^{m+n}$, $\frac{q^m}{q^n} = q^{m - n}$, $2^{10} = 1024$.`,
      steps: [
        {
          say: r`Salom! Bugun geometrik progressiyani o'rganamiz — u foizlar, bakteriyalar, kredit va hatto shaxmat afsonasida yashiringan. Avval arifmetik progressiyani eslaylik: har bir had oldingisiga bir xil d sonni qo'shish bilan hosil qilinadi.`,
          board: [
            { type: 'write', text: 'Arifmetik progressiya', color: BLUE },
            { type: 'write', text: r`$3,\ 7,\ 11,\ 15,\ \ldots$ — har safar $+4$` },
            { type: 'formula', latex: r`a_n = a_1 + (n - 1)d` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bugun daraja xossalari ham kerak bo'ladi: bir xil asosli darajalarni ko'paytirganda ko'rsatkichlar qo'shiladi, bo'lganda ayiriladi. Ikkining o'ninchi darajasi — bir ming yigirma to'rt, buni eslab qolish foydali.`,
          board: [
            { type: 'write', text: r`$q^m \cdot q^n = q^{m+n}$, $\ \frac{q^m}{q^n} = q^{m - n}$` },
            { type: 'write', text: r`$2^5 = 32$, $\ 2^{10} = 1024$, $\ 3^5 = 243$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Arifmetik progressiyada birinchi had uch, ayirma to'rt. Beshinchi had nechaga teng?`,
          board: [{ type: 'write', text: r`$a_1 = 3$, $\ d = 4$: $\ a_5 = \ ?$`, color: RED }],
          check: {
            question: r`$a_1 = 3$, $d = 4$ bo'lsa, $a_5 = \ ?$`,
            choices: ['$23$', '$19$', '$20$', '$15$'],
            answerIndex: 1,
            explanation: r`$a_5 = 3 + (5 - 1) \cdot 4 = 3 + 16 = 19$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Afsonaga ko'ra, shaxmat ixtirochisi podshohdan shunday mukofot so'ragan: birinchi katakka $1$ ta bug'doy doni, ikkinchisiga $2$ ta, uchinchisiga $4$ ta — har bir keyingi katakka oldingisidan ikki marta ko'p, va shunday $64$ ta katakka. Podshoh bu iltimosni kamtarona deb o'ylagan. $64$-katakda nechta don bo'ladi va jami qancha?`,
      steps: [
        {
          say: r`Endi bir afsona. Shaxmat ixtirochisi podshohdan mukofot so'radi: birinchi katakka bitta bug'doy doni, ikkinchisiga ikkita, uchinchisiga to'rtta — har bir keyingi katakka oldingisidan ikki marta ko'p. Podshoh kulib yubordi: atigi bir hovuch bug'doy-ku!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1,\ 2,\ 4,\ 8,\ 16,\ \ldots$ — $64$ katak`, color: BLUE },
            { type: 'write', text: r`$64$-katakda nechta? Jami nechta?`, color: RED },
          ],
        },
        {
          say: r`Lekin hisobchilar sanab, dahshatga tushishdi: bunchalik bug'doy butun dunyoda ham yo'q edi! Qanday qilib tez sanash mumkin? Oltmish to'rtta sonni birma-bir qo'shib chiqish shart emas — bugun buning formulasini topamiz.`,
          board: [
            { type: 'write', text: r`$1 + 2 + 4 + \ldots$ — $64$ ta had` },
            { type: 'write', text: 'Birma-bir qo‘shmasdan — formula bilan!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Ketma-ketliklarni solishtiramiz:
\begin{center}
\begin{tabular}{cc}
ketma-ketlik & qoida \\
$3,\ 6,\ 12,\ 24,\ \ldots$ & $\times 2$ \\
$81,\ 27,\ 9,\ 3,\ \ldots$ & $\times \frac{1}{3}$ \\
$2,\ -6,\ 18,\ -54,\ \ldots$ & $\times (-3)$
\end{tabular}
\end{center}
Har birida qo'shni hadlar nisbati o'zgarmas: $\frac{6}{3} = \frac{12}{6} = 2$. Arifmetik progressiyada ayirma o'zgarmas edi, bu yerda esa \emph{bo'linma}. Grafikda arifmetik progressiya hadlari to'g'ri chiziqda yotadi, bunday ketma-ketlik hadlari esa tobora tezroq o'sadi.`,
      steps: [
        {
          say: r`Keling, qonuniyatni topamiz. Uch, olti, o'n ikki, yigirma to'rt — bu yerda qo'shilayotgan son har safar boshqa: uch, olti, o'n ikki. Lekin nisbat bir xil: har bir had oldingisidan ikki marta katta. Sakson bir, yigirma yetti, to'qqiz, uch: har safar uchga bo'linadi, ya'ni uchdan birga ko'paytiriladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$3,\ 6,\ 12,\ 24$: $\ \frac{6}{3} = \frac{12}{6} = \frac{24}{12} = 2$`,
            },
            { type: 'write', text: r`$81,\ 27,\ 9,\ 3$: $\ \times \frac{1}{3}$` },
            { type: 'write', text: r`$2,\ -6,\ 18,\ -54$: $\ \times (-3)$` },
            { type: 'write', text: 'Qo‘shni hadlar nisbati o‘zgarmas!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Grafikda farq yaqqol ko'rinadi. Arifmetik progressiya hadlari — bir, uch, besh, yetti — ko'k to'g'ri chiziqda yotadi: har qadamda bir xil ko'tariladi. Bir, ikki, to'rt, sakkiz esa qizil egri chiziqda: har qadamda oldingisidan ikki marta ko'proq ko'tariladi. Bu o'sish juda tez.`,
          board: [
            { type: 'axes' },
            { type: 'point', at: [2, 3], label: '' },
            { type: 'point', at: [3, 5], label: '' },
            { type: 'point', at: [4, 7], label: '' },
            { type: 'line', from: [1, 1], to: [4, 7], color: BLUE },
            { type: 'point', at: [1, 1], label: '1' },
            { type: 'point', at: [2, 2], label: '2' },
            { type: 'point', at: [3, 4], label: '4' },
            { type: 'point', at: [4, 8], label: '8' },
            { type: 'plot', expr: '2^(x - 1)', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: besh, o'n besh, qirq besh... Keyingi had qanday?`,
          board: [{ type: 'write', text: r`$5,\ 15,\ 45,\ ?$`, color: RED }],
          check: {
            question: r`$5,\ 15,\ 45,\ \ldots$ ketma-ketlikning keyingi hadi:`,
            choices: ['$75$', '$135$', '$90$', '$60$'],
            answerIndex: 1,
            explanation: r`Nisbat $\frac{15}{5} = 3$: $45 \cdot 3 = 135$. ($75$ — ayirma $30$ deb o'ylash xatosi.)`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
Birinchi hadi noldan farqli bo'lib, har bir hadi oldingi hadni bir xil $q \ne 0$ songa ko'paytirish bilan hosil qilinadigan ketma-ketlik \textbf{geometrik progressiya} deyiladi: $b_{n+1} = b_n \cdot q$. $q$ — progressiyaning \textbf{maxraji}, $q = \frac{b_{n+1}}{b_n}$.
\end{definition}
\begin{theorem}[$n$-had formulasi]
$b_n = b_1 \cdot q^{n-1}$.
\end{theorem}
\begin{proof}
$b_2 = b_1q$, $b_3 = b_2q = b_1q^2$, $b_4 = b_1q^3$, … $b_n$ gacha $b_1$ ni $q$ ga $n - 1$ marta ko'paytiramiz.
\end{proof}
\begin{theorem}[yig'indi formulasi]
$q \ne 1$ bo'lsa, $S_n = b_1 + b_2 + \ldots + b_n = \frac{b_1(q^n - 1)}{q - 1}$.
\end{theorem}
\begin{proof}
$S_n = b_1 + b_1q + \ldots + b_1q^{n-1}$. Ikkala tomonni $q$ ga ko'paytiramiz: $qS_n = b_1q + b_1q^2 + \ldots + b_1q^n$. Ayiramiz — o'rtadagi hadlar qisqaradi: $qS_n - S_n = b_1q^n - b_1$, $\ S_n(q - 1) = b_1(q^n - 1)$.
\end{proof}
\begin{property}[xarakteristik xossa]
$b_n^2 = b_{n-1} \cdot b_{n+1}$, chunki $b_{n-1} \cdot b_{n+1} = \frac{b_n}{q} \cdot b_nq = b_n^2$. Musbat hadli progressiyada har bir had qo'shnilarining o'rta geometrigi: $b_n = \sqrt{b_{n-1}b_{n+1}}$.
\end{property}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Birinchi hadi noldan farqli, har bir hadi oldingisini bir xil q songa ko'paytirish bilan hosil bo'ladigan ketma-ketlik geometrik progressiya deyiladi. Q — maxraj, u ham noldan farqli. Uni topish oson: istalgan hadni oldingisiga bo'lamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Geometrik progressiya', color: BLUE },
            { type: 'write', text: r`$b_{n+1} = b_n \cdot q$, $\ b_1 \ne 0$, $\ q \ne 0$` },
            { type: 'write', text: r`$q = \frac{b_{n+1}}{b_n}$ — maxraj`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`En-had formulasi. Ikkinchi had — b bir karra q, uchinchisi — b bir karra q kvadrat, to'rtinchisi — q kub. Qarang: q ning darajasi had nomeridan bitta kam. Demak, b en teng b bir karra q ning en ayiruv bir darajasi.`,
          board: [
            {
              type: 'write',
              text: r`$b_2 = b_1q$, $\ b_3 = b_1q^2$, $\ b_4 = b_1q^3$, $\ \ldots$`,
            },
            { type: 'formula', latex: r`b_n = b_1 \cdot q^{n-1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi yig'indi — eng chiroyli isbot. Es en ni yozamiz, keyin ikkala tomonni q ga ko'paytiramiz. Ikki qatorni bir-birining tagiga yozing: o'rtadagi hadlar bir xil! Ayirsak, ular qisqaradi va faqat b bir q ning en darajasi va b bir qoladi. Q ayiruv birga bo'lsak — formula tayyor.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`S_n = b_1 + b_1q + \ldots + b_1q^{n-1}` },
            {
              type: 'formula',
              latex: r`qS_n = \phantom{b_1 + {}} b_1q + \ldots + b_1q^{n-1} + b_1q^n`,
            },
            { type: 'formula', latex: r`qS_n - S_n = b_1q^n - b_1` },
            { type: 'formula', latex: r`S_n = \frac{b_1(q^n - 1)}{q - 1},\quad q \ne 1` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Yana bir xossa: o'rtadagi had kvadrati qo'shnilari ko'paytmasiga teng. Chunki chap qo'shni — b en bo'lingan q, o'ng qo'shni — b en karra q, ko'paytmasida q qisqaradi. Endi tekshiramiz: b bir — ikki, q — uch. To'rtinchi had nechaga teng?`,
          board: [
            { type: 'write', text: r`$b_n^2 = b_{n-1} \cdot b_{n+1}$`, color: GREEN },
            { type: 'write', text: r`$b_1 = 2$, $\ q = 3$: $\ b_4 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$b_1 = 2$, $q = 3$ bo'lsa, $b_4 = \ ?$`,
            choices: ['$162$', '$54$', '$24$', '$18$'],
            answerIndex: 1,
            explanation: r`$b_4 = 2 \cdot 3^{4-1} = 2 \cdot 27 = 54$. ($162 = 2 \cdot 3^4$ — ko'rsatkichni $n$ deb olish xatosi.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[$b_1$ va $q$ ni topish]
Ikki had berilgan bo'lsa, ularni $n$-had formulasi bo'yicha yozamiz va \emph{bo'lamiz} — $b_1$ qisqaradi:
\[ \frac{b_m}{b_k} = q^{m - k}. \]
Juft darajada ($q^2 = 9$) ikkita qiymat bor: $q = 3$ va $q = -3$ — ikkalasini ham tekshiring. Keyin $b_1 = \frac{b_k}{q^{k-1}}$.
\end{rule}
\begin{example}
$b_1 = 1$, $q = 2$: $\ S_6 = \frac{1 \cdot (2^6 - 1)}{2 - 1} = 63$.
\end{example}`,
      steps: [
        {
          say: r`Endi usul. Ko'pincha ikki had beriladi va b bir hamda q ni topish kerak. Ikkala hadni formula bo'yicha yozamiz va bir-biriga bo'lamiz — b bir qisqarib ketadi va faqat q ning darajasi qoladi. Diqqat: daraja juft bo'lsa, q ikki xil ishorali bo'lishi mumkin.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{b_m}{b_k} = \frac{b_1q^{m-1}}{b_1q^{k-1}} = q^{m - k}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$q^2 = 9 \Rightarrow q = \pm 3$ — ikkala hol!`, color: RED },
          ],
        },
        {
          say: r`Yig'indi uchun esa faqat uchta narsa kerak: birinchi had, maxraj va hadlar soni. Masalan, bir, ikki, to'rt va hokazo oltita had. Ikkining oltinchi darajasi oltmish to'rt, ayiruv bir — oltmish uch, maxraj ikki ayiruv bir — bir. Endi o'zingiz hisoblab, tekshiring.`,
          board: [
            { type: 'write', text: r`$S_n$: kerak $b_1$, $q$, $n$`, color: BLUE },
            { type: 'write', text: r`$1 + 2 + 4 + 8 + 16 + 32 = \ ?$` },
          ],
          check: {
            question: r`$b_1 = 1$, $q = 2$ bo'lsa, $S_6 = \ ?$`,
            choices: ['$64$', '$63$', '$32$', '$127$'],
            answerIndex: 1,
            explanation: r`$S_6 = \frac{2^6 - 1}{2 - 1} = 63$. Tekshiruv: $1 + 2 + 4 + 8 + 16 + 32 = 63$ ✓.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Shaxmat afsonasi: $b_1 = 1$, $q = 2$, $n = 64$.
\end{example}
\begin{solution}
$b_{64} = 2^{63}$, $\ S_{64} = \frac{2^{64} - 1}{2 - 1} = 2^{64} - 1 \approx 1{,}8 \cdot 10^{19}$ don — Yer yuzidagi bug'doyning ming yillik hosilidan ham ko'p.
\end{solution}
\begin{example}
$b_1 = 81$, $q = \frac{1}{3}$. $b_5$ ni toping.
\end{example}
\begin{solution}
$b_5 = 81 \cdot \left(\frac{1}{3}\right)^4 = \frac{81}{81} = 1$.
\end{solution}
\begin{example}
$4$, $x$, $9$ sonlari geometrik progressiya tashkil qiladi. $x$ ni toping.
\end{example}
\begin{solution}
$x^2 = 4 \cdot 9 = 36$, $x = \pm 6$ ($q = \frac{3}{2}$ yoki $q = -\frac{3}{2}$).
\end{solution}
\begin{example}
$3 + 6 + 12 + \ldots + 384$ yig'indini toping.
\end{example}
\begin{solution}
$q = 2$; $\ 3 \cdot 2^{n-1} = 384$, $2^{n-1} = 128 = 2^7$, $n = 8$. $\ S_8 = \frac{3(2^8 - 1)}{2 - 1} = 3 \cdot 255 = 765$.
\end{solution}
\begin{example}[imtihon darajasi]
$b_2 = 6$, $b_4 = 54$. $S_5$ ni toping.
\end{example}
\begin{solution}
$\frac{b_4}{b_2} = q^2 = 9$, $q = \pm 3$. $q = 3$: $b_1 = 2$, $S_5 = \frac{2(3^5 - 1)}{3 - 1} = 242$. $\ q = -3$: $b_1 = -2$, $S_5 = \frac{-2((-3)^5 - 1)}{-3 - 1} = \frac{-2 \cdot (-244)}{-4} = -122$. Javob: $242$ yoki $-122$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — shaxmat afsonasi. Oltmish to'rtinchi katakda ikkining oltmish uchinchi darajasi don. Jami — ikkining oltmish to'rtinchi darajasi ayiruv bir: bu taxminan o'n sakkiz kvintillion! Butun dunyo ming yil bug'doy eksa ham, bunchalik hosil olmaydi. Podshoh adashgan edi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $b_{64} = 1 \cdot 2^{63}$`, color: BLUE },
            {
              type: 'write',
              text: r`$S_{64} = \frac{2^{64} - 1}{2 - 1} = 2^{64} - 1 \approx 1{,}8 \cdot 10^{19}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — kasr maxraj: sakson bir, maxraj uchdan bir. Beshinchi had — sakson bir karra uchdan birning to'rtinchi darajasi. Uchning to'rtinchi darajasi sakson bir, demak beshinchi had — bir. Uchinchisi: to'rt, iks, to'qqiz — geometrik progressiya. Xarakteristik xossani qo'llang.`,
          board: [
            {
              type: 'write',
              text: r`2) $b_5 = 81 \cdot \left(\frac{1}{3}\right)^4 = \frac{81}{81} = 1$`,
              color: GREEN,
            },
            { type: 'write', text: r`3) $4,\ x,\ 9$: $\ x^2 = 4 \cdot 9$`, color: BLUE },
          ],
          check: {
            question: r`$4$, $x$, $9$ geometrik progressiya bo'lsa, $x = \ ?$`,
            choices: [r`$6{,}5$`, '$6$', r`$\pm 6$`, '$36$'],
            answerIndex: 2,
            explanation: r`$x^2 = 36$, $x = \pm 6$: $4, 6, 9$ ($q = 1{,}5$) va $4, -6, 9$ ($q = -1{,}5$). $6{,}5$ — arifmetik o'rta, bu boshqa progressiya.`,
          },
        },
        {
          say: r`To'rtinchisi: uch qo'shuv olti qo'shuv o'n ikki va hokazo uch yuz sakson to'rtgacha. Avval hadlar sonini topamiz: uch karra ikkining en ayiruv bir darajasi teng uch yuz sakson to'rt. Ikkining en ayiruv bir darajasi — bir yuz yigirma sakkiz, ya'ni ikkining yettinchi darajasi. Demak en — sakkiz. Endi yig'indi: uch karra ikki yuz ellik besh — yetti yuz oltmish besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $3 + 6 + 12 + \ldots + 384$, $\ q = 2$`, color: BLUE },
            { type: 'write', text: r`$3 \cdot 2^{n-1} = 384$, $\ 2^{n-1} = 128 = 2^7$, $\ n = 8$` },
            {
              type: 'write',
              text: r`$S_8 = \frac{3(2^8 - 1)}{2 - 1} = 3 \cdot 255 = 765$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Ikkinchi had olti, to'rtinchisi ellik to'rt, birinchi beshta had yig'indisi. Bo'lamiz: q kvadrat teng to'qqiz. Bu yerda tuzoq bor: q uch ham, minus uch ham bo'lishi mumkin! Har bir hol uchun b bir ni toping va yig'indini hisoblang.`,
          board: [
            {
              type: 'write',
              text: r`5) $b_2 = 6$, $\ b_4 = 54$: $\ q^2 = 9$, $\ q = \pm 3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$q = 3$: $\ b_1 = 2$; $\quad q = -3$: $\ b_1 = -2$` },
            { type: 'formula', latex: r`S_5 = \frac{b_1(q^5 - 1)}{q - 1}` },
          ],
          check: {
            question: r`$S_5$ nechaga teng?`,
            choices: [r`faqat $242$`, r`$242$ yoki $-122$`, r`$242$ yoki $122$`, r`faqat $-122$`],
            answerIndex: 1,
            explanation: r`$q = 3$: $\frac{2 \cdot 242}{2} = 242$. $\ q = -3$: $\frac{-2 \cdot (-243 - 1)}{-4} = -122$ (hadlar: $-2, 6, -18, 54, -162$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Daraja ko'rsatkichida adashish: «$b_n = b_1 \cdot q^n$» \emph{noto'g'ri}. $b_1 = 5$, $q = 2$ da $b_6 = 5 \cdot 2^5 = 160$, $5 \cdot 2^6 = 320$ emas.
\end{remark}
\begin{remark}[2-xato]
$q^2 = 9$ dan faqat $q = 3$ ni olish — ikkinchi javob yo'qoladi. $x^2 = 36$ da ham $x = \pm 6$.
\end{remark}
\begin{remark}[3-xato]
Yig'indi formulasida $q^{n-1}$ yozish: «$S_n = \frac{b_1(q^{n-1} - 1)}{q - 1}$» \emph{noto'g'ri} — bu $S_{n-1}$. Tekshiruv: $1 + 2 + 4 = 7 = 2^3 - 1$, $2^2 - 1 = 3$ emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — en-had formulasida ko'rsatkichni en deb yozish. Ikkinchi hadda q birinchi darajada, demak en-hadda — en ayiruv birinchi darajada. Ikkinchisi — q kvadrat to'qqizdan faqat uchni olish. Manfiy maxrajli progressiya ham bor: ishoralar almashinib keladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$b_n = b_1q^n$ ✗ $\qquad b_n = b_1q^{n-1}$ ✓`, color: RED },
            { type: 'write', text: r`$q^2 = 9$: $\ q = 3$ ✗ $\qquad q = \pm 3$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — yig'indi formulasida ham en ayiruv birni yozish. Yig'indida q ning en darajasi turadi. Oson tekshiruv: bir qo'shuv ikki qo'shuv to'rt — yetti, bu ikkining kubi ayiruv bir. Shubha bo'lsa, kichik en uchun qo'lda qo'shib tekshiring.`,
          board: [
            { type: 'write', text: r`$S_n$: $\ q^{n-1}$ ✗ $\qquad q^n$ ✓`, color: RED },
            { type: 'write', text: r`$1 + 2 + 4 = 7 = 2^3 - 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Birinchi had besh, maxraj ikki. Oltinchi had nechaga teng?`,
          board: [{ type: 'write', text: r`$b_1 = 5$, $\ q = 2$: $\ b_6 = \ ?$`, color: RED }],
          check: {
            question: r`$b_1 = 5$, $q = 2$ bo'lsa, $b_6 = \ ?$`,
            choices: ['$320$', '$160$', '$60$', '$80$'],
            answerIndex: 1,
            explanation: r`$b_6 = 5 \cdot 2^{6-1} = 5 \cdot 32 = 160$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Geometrik progressiya: $b_{n+1} = b_n \cdot q$, $b_1 \ne 0$, $q \ne 0$.
\item $n$-had: $b_n = b_1 q^{n-1}$; $\ \frac{b_m}{b_k} = q^{m-k}$.
\item Yig'indi: $S_n = \frac{b_1(q^n - 1)}{q - 1}$, $q \ne 1$ (isbot: $qS_n - S_n$).
\item Xarakteristik xossa: $b_n^2 = b_{n-1}b_{n+1}$.
\item Juft darajada maxrajning ikki ishorasini ham tekshiring.
\end{itemize}
\textbf{Keyingi mavzular:} cheksiz kamayuvchi geometrik progressiya $S = \frac{b_1}{1 - q}$ ($|q| < 1$), murakkab foizlar $S = S_0(1 + p)^n$.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Geometrik progressiyada har bir had oldingisini q ga ko'paytirish bilan hosil bo'ladi. En-had — b bir karra q ning en ayiruv bir darajasi. Yig'indi formulasini es ayiruv q es usuli bilan isbotladik. Juft darajada maxrajning ikki ishorasini ham tekshirishni unutmang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`b_n = b_1 q^{n-1},\qquad S_n = \frac{b_1(q^n - 1)}{q - 1}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$b_n^2 = b_{n-1}b_{n+1}$, $\ q^2 = 9 \Rightarrow q = \pm 3$` },
          ],
        },
        {
          say: r`Geometrik progressiya bank omonati va kreditdagi murakkab foizlarning matematik asosi — har yili summa bir xil songa ko'payadi. Keyingi mavzuda cheksiz kamayuvchi progressiyani ko'ramiz: cheksiz ko'p hadlarni qo'shib, chekli son olish mumkin ekan! Omad!`,
          board: [
            { type: 'write', text: r`Keyin: $|q| < 1$: $\ S = \frac{b_1}{1 - q}$` },
            { type: 'write', text: r`Murakkab foiz: $S = S_0(1 + p)^n$`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
