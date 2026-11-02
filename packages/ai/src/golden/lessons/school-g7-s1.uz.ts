import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 7-sinf. Algebraik ifodalar (teng kuchli ifodalar) va bir o'zgaruvchili chiziqli tenglamalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s1',
  locale: 'uz',
  grade: 7,
  plan: {
    title: 'Algebraik ifodalar va chiziqli tenglamalar',
    objectives: [
      "Qavslarni ochib, o'xshash hadlarni ixchamlab, ifodani soddalashtira oladi",
      'Ikki ifoda teng kuchli (aynan teng) ekanini tekshira va asoslay oladi',
      'Tenglikning xossalari yordamida $ax + b = c$ ko‘rinishidagi tenglamani yecha oladi',
      'Qavsli va kasrli chiziqli tenglamalarni yecha oladi, javobni tekshira oladi',
      "Tenglama yechimga ega emasligini yoki cheksiz ko'p yechimga ega ekanini aniqlay oladi",
    ],
    prerequisites: [
      'Ratsional sonlar ustida amallar va ishoralar qoidasi',
      'Taqsimot qonuni $a(b + c) = ab + ac$',
      '6-sinfdagi oddiy tenglamalar',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: taqsimot qonuni va ishoralar',
        goal: "Qavs oldidagi sonni har bir hadga ko'paytirish va ishoralar qoidasini yangilash",
        keyPoints: [
          'a(b + c) = ab + ac',
          "Minusga minus ko'paytirilsa — plyus",
          'Qavs oldida minus bo‘lsa, ishoralar almashadi',
        ],
        exampleIdeas: ['3(x + 4) = 3x + 12', '−3(x − 4) = −3x + 12'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Nega kerak? «O'ylagan sonni topaman» fokusi",
        goal: 'Fokus nega har doim ishlashini tushuntirish uchun ifodalar tili kerakligini his qilish',
        keyPoints: [
          "Son o'ylang, 3 qo'shing, 2 ga ko'paytiring, 4 ni ayiring, 2 ga bo'ling, o'ylagan sonni ayiring",
          'Javob doim 1',
        ],
        exampleIdeas: ['x = 5: 8, 16, 12, 6, 1', 'x = 10: 13, 26, 22, 11, 1'],
      },
      {
        id: 'equivalent',
        kind: 'define',
        title: 'Teng kuchli ifodalar',
        goal: "Algebraik ifoda, o'xshash hadlar va teng kuchli ifodalar tushunchasini kiritish",
        keyPoints: [
          "Ifodaning qiymati o'zgaruvchining qiymatiga bog'liq",
          "Barcha qiymatlarda teng bo'lgan ifodalar — teng kuchli (aynan teng)",
          'Bitta qiymatda teng chiqishi yetarli emas',
          "O'xshash hadlar: 5x + 2x = 7x",
        ],
        exampleIdeas: ['2(x + 3) va 2x + 6', '2x + 3 va 5x: x = 1 da teng, x = 2 da emas'],
      },
      {
        id: 'simplify',
        kind: 'method',
        title: 'Ifodani soddalashtirish algoritmi',
        goal: "Qavslarni ochish va o'xshash hadlarni ixchamlash; fokusni isbotlash",
        keyPoints: ['1) qavslarni ochamiz', "2) o'xshash hadlarni guruhlaymiz", '3) ixchamlaymiz'],
        exampleIdeas: [
          '3(2x − 1) − 2(x − 4) = 4x + 5',
          '(2(x + 3) − 4) : 2 − x = 1',
          '5(a + 2) − 3(a − 1) = 2a + 13',
        ],
      },
      {
        id: 'linear-eq',
        kind: 'define',
        title: 'Chiziqli tenglama va uni yechish',
        goal: 'Chiziqli tenglama, ildiz, tenglik xossalari va yechim soni haqidagi qoidalar',
        keyPoints: [
          'ax + b = c — chiziqli tenglama',
          "Ikkala tomonga bir xil son qo'shish/ayirish, nolmas songa ko'paytirish/bo'lish mumkin",
          "Hadni boshqa tomonga o'tkazganda ishorasi o'zgaradi",
          "ax = b: a ≠ 0 — bitta ildiz; 0·x = b, b ≠ 0 — ildiz yo'q; 0·x = 0 — cheksiz ko'p",
        ],
        exampleIdeas: ['3x + 7 = 22 → x = 5'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: qavsli → kasrli → matnli → parametrli tenglama',
        keyPoints: [
          '5(x − 2) = 2x + 11',
          '(x + 1)/3 = (x − 2)/2 + 1',
          'Ota va o‘g‘il yoshi',
          'a ning qaysi qiymatida yechim yo‘q',
        ],
        exampleIdeas: ['x = 7', 'x = 2', '16 yildan keyin', 'a = 2'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          '−(2x − 3) ni −2x − 3 deb ochish',
          "Hadni o'tkazganda ishorasini o'zgartirmaslik",
          "Faqat bitta hadni bo'lish",
        ],
        exampleIdeas: ['−(2x − 3) = −2x + 3', '3x + 5 = 11 → 3x = 6', '2x + 6 = 10 → x + 3 = 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Ifodani soddalashtirish uchun qavslarni ochamiz (minus oldida ishoralar almashadi) va o'xshash hadlarni ixchamlaymiz; teng kuchli ifodalar barcha qiymatlarda teng.",
          "Chiziqli tenglamani yechishda ikkala tomonga bir xil amal bajaramiz: hadlarni o'tkazamiz (ishorasi o'zgaradi) va x oldidagi koeffitsiyentga bo'lamiz, so'ng javobni tekshiramiz.",
          "ax = b tenglama a ≠ 0 da bitta ildizga ega, 0·x = b (b ≠ 0) da ildizi yo'q, 0·x = 0 da cheksiz ko'p ildizga ega; bu bilimlar ko'phadlar va tenglamalar sistemalarining asosi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}[taqsimot qonuni]
Har qanday $a$, $b$, $c$ sonlar uchun
\[ a(b + c) = ab + ac, \qquad a(b - c) = ab - ac. \]
\end{property}
Ishoralar qoidasi: $(+)\cdot(+) = (+)$, $(-)\cdot(-) = (+)$, $(+)\cdot(-) = (-)$.
\begin{example}
$3(x + 4) = 3x + 12$, \quad $-3(x - 4) = -3x + 12$, \quad $-(a - b + 2) = -a + b - 2$.
\end{example}
\begin{remark}
Qavs oldida minus turgan bo'lsa, qavs ichidagi \textbf{har bir} hadning ishorasi qarama-qarshisiga o'zgaradi.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun algebraning eng asosiy ikki ko'nikmasini o'rganamiz: ifodalarni soddalashtirish va tenglama yechish. Avval taqsimot qonunini eslaylik: qavs oldidagi son qavs ichidagi har bir hadga ko'paytiriladi.`,
          board: [
            { type: 'write', text: 'Taqsimot qonuni', color: BLUE },
            { type: 'formula', latex: 'a(b + c) = ab + ac' },
            { type: 'write', text: '$3(x + 4) = 3x + 12$' },
          ],
        },
        {
          say: r`Endi manfiy son bilan. Minus uchni $x$ ga ko'paytirsak — minus $3x$. Minus uchni minus to'rtga ko'paytirsak — plyus o'n ikki, chunki minusga minus plyus beradi. Qavs oldida yolg'iz minus tursa, barcha ishoralar almashadi.`,
          board: [
            { type: 'write', text: '$-3(x - 4) = -3x + 12$' },
            { type: 'write', text: '$-(a - b + 2) = -a + b - 2$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Tekshirib ko'ramiz. Quyidagi qavsni o'zingiz oching: minus besh ko'paytirish $2x$ ayiruv bir. Har bir hadni alohida ko'paytiring.`,
          board: [],
          check: {
            question: r`$-5(2x - 1)$ ni qavssiz yozing.`,
            choices: ['$-10x + 5$', '$-10x - 1$', '$-10x - 5$', '$10x + 5$'],
            answerIndex: 0,
            explanation: r`$-5 \cdot 2x = -10x$, $-5 \cdot (-1) = +5$. Natija: $-10x + 5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[fokus]
Istalgan son o'ylang. Unga $3$ ni qo'shing, natijani $2$ ga ko'paytiring, $4$ ni ayiring, $2$ ga bo'ling va o'ylagan sonni ayiring. Javob har doim $1$ chiqadi!
\end{example}
\begin{itemize}
\item $5$: $\ 8 \to 16 \to 12 \to 6 \to 1$;
\item $10$: $\ 13 \to 26 \to 22 \to 11 \to 1$.
\end{itemize}
Ikki-uch misolda tekshirish — bu isbot emas: son cheksiz ko'p. Fokus \emph{har qanday} sonda ishlashini isbotlash uchun o'ylangan sonni harf bilan belgilab, ifoda bilan ishlash kerak.`,
      steps: [
        {
          say: r`Keling, fokus ko'rsataman. Istalgan son o'ylang. Unga 3 ni qo'shing, 2 ga ko'paytiring, 4 ni ayiring, 2 ga bo'ling va o'ylagan sonni ayiring. Javobingiz 1 chiqdimi? Men bilaman — ha!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Fokus: son o'ylang", color: BLUE },
            { type: 'write', text: '$+3$, $\\times 2$, $-4$, $:2$, $-$(o‘ylagan son)' },
            { type: 'write', text: '$5$: $8 \\to 16 \\to 12 \\to 6 \\to 1$' },
            { type: 'write', text: '$10$: $13 \\to 26 \\to 22 \\to 11 \\to 1$' },
          ],
        },
        {
          say: r`Ikki marta ishladi. Lekin minglab sonni tekshirib chiqolmaymiz-ku! Qanday qilib har qanday son uchun 1 chiqishini isbotlaymiz? Buning uchun o'ylangan sonni $x$ deb belgilab, ifodalar bilan ishlashni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Nega har doim $1$?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. equivalent expressions */
    {
      materialLatex: r`\begin{definition}
Sonlar va harflar (o'zgaruvchilar) amal belgilari bilan bog'langan yozuv \textbf{algebraik ifoda} deyiladi: $2(x + 3)$, $5a - b$, $\frac{x + 1}{3}$.
\end{definition}
\begin{definition}
O'zgaruvchilarning \textbf{barcha} qiymatlarida qiymatlari teng bo'lgan ikki ifoda \textbf{teng kuchli} (aynan teng) ifodalar deyiladi.
\end{definition}
Masalan, $2(x + 3)$ va $2x + 6$ teng kuchli: bu taqsimot qonunidan kelib chiqadi.
\begin{remark}
Bitta qiymatda teng chiqishi yetarli emas: $2x + 3$ va $5x$ ifodalar $x = 1$ da teng ($5 = 5$), lekin $x = 2$ da $7 \ne 10$. Ular teng kuchli emas.
\end{remark}
\begin{definition}
Harf qismi bir xil hadlar \textbf{o'xshash hadlar} deyiladi. Ular koeffitsiyentlarni qo'shib ixchamlanadi: $5x + 2x = 7x$, $\ 4a - 7a = -3a$.
\end{definition}`,
      steps: [
        {
          say: r`Ikki ifodani solishtiramiz: $2(x + 3)$ va $2x + 6$. $x$ ga 1 ni qo'ysak, ikkalasi 8. 5 ni qo'ysak, ikkalasi 16. Aslida har qanday $x$ da teng — taqsimot qonuni shuni aytadi. Bunday ifodalar teng kuchli deyiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$2(x + 3)$ va $2x + 6$', color: BLUE },
            { type: 'write', text: '$x = 1$: $8$ va $8$' },
            { type: 'write', text: '$x = 5$: $16$ va $16$' },
            { type: 'write', text: 'Barcha $x$ da teng — teng kuchli', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ehtiyot bo'ling: bitta qiymatda tenglik yetarli emas. $2x + 3$ va $5x$ ni qarang: $x = 1$ da ikkalasi 5, ammo $x = 2$ da 7 va 10. Demak ular teng kuchli emas. Ifodani soddalashtirganda esa o'xshash hadlarni qo'shamiz: $5x + 2x = 7x$.`,
          board: [
            { type: 'write', text: '$2x + 3$ va $5x$: $x = 2$ da $7 \\ne 10$', color: RED },
            { type: 'write', text: "O'xshash hadlar: $5x + 2x = 7x$" },
            { type: 'write', text: '$4a - 7a = -3a$' },
          ],
        },
        {
          say: r`Sinab ko'ring: qaysi ifoda $3(x - 2) + x$ ga teng kuchli? Avval qavsni oching, keyin o'xshash hadlarni qo'shing.`,
          board: [],
          check: {
            question: r`Qaysi ifoda $3(x - 2) + x$ ga teng kuchli?`,
            choices: ['$4x - 6$', '$4x - 2$', '$3x - 6$', '$4x - 5$'],
            answerIndex: 0,
            explanation: r`$3(x - 2) + x = 3x - 6 + x = 4x - 6$.`,
          },
        },
      ],
    },
    /* 4. simplify */
    {
      materialLatex: r`\begin{rule}[ifodani soddalashtirish]
\begin{enumerate}
\item Qavslarni ochamiz (qavs oldida minus bo'lsa, ichidagi ishoralar almashadi).
\item O'xshash hadlarni yonma-yon yozamiz.
\item Koeffitsiyentlarni qo'shib, ixchamlaymiz.
\end{enumerate}
\end{rule}
\begin{example}
$3(2x - 1) - 2(x - 4)$ ni soddalashtiring.
\end{example}
\begin{solution}
\[ 3(2x - 1) - 2(x - 4) = 6x - 3 - 2x + 8 = 4x + 5. \]
\end{solution}
\begin{example}[fokusning isboti]
O'ylangan son $x$ bo'lsin. Amallar ketma-ketligi quyidagi ifodani beradi:
\[ \frac{2(x + 3) - 4}{2} - x = \frac{2x + 2}{2} - x = x + 1 - x = 1. \]
Natija $x$ ga bog'liq emas, demak fokus har qanday sonda ishlaydi.
\end{example}`,
      steps: [
        {
          say: r`Soddalashtirish algoritmi uch qadam: qavslarni ochamiz, o'xshash hadlarni yonma-yon qo'yamiz va ixchamlaymiz. Misol: $3(2x - 1) - 2(x - 4)$. Qarang, ikkinchi qavs oldida minus ikki turibdi — minus to'rtga ko'paytirganda plyus sakkiz chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$3(2x - 1) - 2(x - 4)$', color: BLUE },
            { type: 'write', text: '$= 6x - 3 - 2x + 8$' },
            { type: 'write', text: '$= (6x - 2x) + (-3 + 8)$' },
            { type: 'write', text: '$= 4x + 5$', color: GREEN },
          ],
        },
        {
          say: r`Endi fokusni isbotlaymiz. O'ylangan son $x$. Uch qo'shsak $x + 3$, ikkiga ko'paytirsak $2x + 6$, to'rtni ayirsak $2x + 2$, ikkiga bo'lsak $x + 1$. Va nihoyat $x$ ni ayiramiz: $x$ lar yo'qoladi, faqat 1 qoladi!`,
          board: [
            { type: 'write', text: '$x \\to x + 3 \\to 2x + 6$' },
            { type: 'write', text: '$\\to 2x + 2 \\to x + 1$' },
            { type: 'write', text: '$x + 1 - x = 1$', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ko'rdingizmi, ifoda tili har qanday son uchun birdaniga gapirishga imkon beradi. Endi o'zingiz soddalashtiring: $5(a + 2) - 3(a - 1)$. Ikkinchi qavsdagi minus birga e'tibor bering.`,
          board: [],
          check: {
            question: r`$5(a + 2) - 3(a - 1)$ ni soddalashtiring.`,
            choices: ['$2a + 13$', '$2a + 7$', '$2a + 9$', '$8a + 13$'],
            answerIndex: 0,
            explanation: r`$5a + 10 - 3a + 3 = 2a + 13$. $-3 \cdot (-1) = +3$, shuning uchun $10 + 3 = 13$.`,
          },
        },
      ],
    },
    /* 5. linear equation */
    {
      materialLatex: r`\begin{definition}
$ax + b = c$ ko'rinishiga keltiriladigan tenglama \textbf{bir o'zgaruvchili chiziqli tenglama} deyiladi. Tenglamani to'g'ri tenglikka aylantiradigan $x$ ning qiymati uning \textbf{ildizi} (yechimi) deyiladi.
\end{definition}
\begin{property}[tenglik xossalari]
\begin{enumerate}
\item Tenglamaning ikkala tomoniga bir xil sonni qo'shish yoki ayirish mumkin. Natijada had bir tomondan ikkinchisiga \emph{qarama-qarshi ishora bilan} o'tadi.
\item Ikkala tomonni nolga teng bo'lmagan bir xil songa ko'paytirish yoki bo'lish mumkin.
\end{enumerate}
\end{property}
\begin{example}
$3x + 7 = 22 \;\Rightarrow\; 3x = 22 - 7 = 15 \;\Rightarrow\; x = 5$. Tekshirish: $3 \cdot 5 + 7 = 22$.
\end{example}
\begin{theorem}[yechimlar soni]
Tenglama $ax = b$ ko'rinishga keltirilgan bo'lsin.
\begin{itemize}
\item $a \ne 0$ bo'lsa, yagona ildiz $x = \frac{b}{a}$;
\item $a = 0$, $b \ne 0$ bo'lsa, ildiz yo'q ($0 \cdot x = b$ hech qachon bajarilmaydi);
\item $a = 0$, $b = 0$ bo'lsa, istalgan son ildiz (cheksiz ko'p ildiz).
\end{itemize}
\end{theorem}`,
      steps: [
        {
          say: r`Endi tenglamalarga o'tamiz. Tenglamani tarozi deb tasavvur qiling: ikkala pallaga bir xil narsa qo'shsangiz yoki olsangiz, muvozanat buzilmaydi. $3x + 7 = 22$ da ikkala tomondan 7 ni ayiramiz: $3x = 15$. Keyin ikkala tomonni 3 ga bo'lamiz: $x = 5$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Chiziqli tenglama: $ax + b = c$', color: BLUE },
            { type: 'write', text: '$3x + 7 = 22 \\quad | -7$' },
            { type: 'write', text: '$3x = 15 \\quad | :3$' },
            { type: 'write', text: '$x = 5$', color: GREEN },
          ],
        },
        {
          say: r`Javobni doim tekshiramiz: $3 \cdot 5 + 7 = 22$ — to'g'ri. E'tibor bering: 7 chap tomondan o'ng tomonga minus ishora bilan o'tdi. Bu qoida: hadni boshqa tomonga o'tkazsak, ishorasi o'zgaradi.`,
          board: [
            { type: 'write', text: 'Tekshirish: $3 \\cdot 5 + 7 = 22$ ✓', color: GREEN },
            { type: 'write', text: "Had o'tganda ishorasi o'zgaradi!", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Har bir tenglama oxir-oqibat $ax = b$ ko'rinishga keladi. Agar $a$ noldan farqli bo'lsa — bitta ildiz. Agar $0 \cdot x = 5$ chiqsa — ildiz yo'q, chunki nolga ko'paytma hech qachon 5 bo'lmaydi. $0 \cdot x = 0$ bo'lsa esa istalgan son ildiz.`,
          board: [
            { type: 'write', text: '$a \\ne 0$: $x = \\frac{b}{a}$ — bitta ildiz' },
            { type: 'write', text: "$0 \\cdot x = 5$ — ildiz yo'q" },
            { type: 'write', text: "$0 \\cdot x = 0$ — cheksiz ko'p ildiz" },
          ],
          check: {
            question: r`Qaysi tenglama ildizga ega emas?`,
            choices: ['$2(x + 1) = 2x + 5$', '$3x + 1 = 3x + 1$', '$2x = 0$'],
            answerIndex: 0,
            explanation: r`$2x + 2 = 2x + 5 \Rightarrow 0 \cdot x = 3$ — bajarilmaydi. Ikkinchisida cheksiz ko'p ildiz, uchinchisida $x = 0$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$5(x - 2) = 2x + 11$ tenglamani yeching.
\end{example}
\begin{solution}
\[ 5x - 10 = 2x + 11 \;\Rightarrow\; 5x - 2x = 11 + 10 \;\Rightarrow\; 3x = 21 \;\Rightarrow\; x = 7. \]
Tekshirish: $5 \cdot 5 = 25$, $14 + 11 = 25$.
\end{solution}
\begin{example}
$\frac{x + 1}{3} = \frac{x - 2}{2} + 1$ tenglamani yeching.
\end{example}
\begin{solution}
Ikkala tomonni maxrajlarning EKUK i $6$ ga ko'paytiramiz:
\[ 2(x + 1) = 3(x - 2) + 6 \;\Rightarrow\; 2x + 2 = 3x \;\Rightarrow\; x = 2. \]
\end{solution}
\begin{example}
Ota $40$ yoshda, o'g'li $12$ yoshda. Necha yildan keyin ota o'g'lidan $2$ marta katta bo'ladi?
\end{example}
\begin{solution}
$x$ yildan keyin: $40 + x = 2(12 + x) \Rightarrow 40 + x = 24 + 2x \Rightarrow x = 16$. Tekshirish: $56 = 2 \cdot 28$.
\end{solution}
\begin{example}[imtihon darajasi]
$a$ ning qanday qiymatida $3(x - 2) + ax = 5x + 1$ tenglama ildizga ega emas?
\end{example}
\begin{solution}
$3x - 6 + ax = 5x + 1 \Rightarrow (a - 2)x = 7$. $a = 2$ da $0 \cdot x = 7$ — ildiz yo'q. Javob: $a = 2$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi qavsli: $5(x - 2) = 2x + 11$. Qavsni ochamiz, $x$ li hadlarni chapga, sonlarni o'ngga o'tkazamiz — ishoralarni o'zgartirib. Natijada $3x = 21$, demak $x = 7$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $5(x - 2) = 2x + 11$', color: BLUE },
            { type: 'write', text: '$5x - 10 = 2x + 11$' },
            { type: 'write', text: '$5x - 2x = 11 + 10$' },
            { type: 'write', text: '$3x = 21$' },
            { type: 'write', text: '$x = 7$', color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz: chapda $5 \cdot 5 = 25$, o'ngda $14 + 11 = 25$. To'g'ri! Endi siz shunga o'xshash tenglamani yeching.`,
          board: [{ type: 'write', text: '$5 \\cdot 5 = 25 = 14 + 11$ ✓', color: GREEN }],
          check: {
            question: r`$4(x + 1) = x + 13$ tenglamani yeching.`,
            choices: ['$x = 3$', '$x = 9$', '$x = -3$'],
            answerIndex: 0,
            explanation: r`$4x + 4 = x + 13 \Rightarrow 3x = 9 \Rightarrow x = 3$. Tekshirish: $16 = 16$.`,
          },
        },
        {
          say: r`Ikkinchisi kasrli. Kasrlardan qutulish uchun ikkala tomonni maxrajlar 3 va 2 ning EKUK i — 6 ga ko'paytiramiz. Diqqat: o'ngdagi 1 ham 6 ga ko'payadi! Natijada $2x + 2 = 3x$, ya'ni $x = 2$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: '\\frac{x + 1}{3} = \\frac{x - 2}{2} + 1 \\quad | \\cdot 6' },
            { type: 'write', text: '$2(x + 1) = 3(x - 2) + 6$' },
            { type: 'write', text: '$2x + 2 = 3x - 6 + 6$' },
            { type: 'write', text: '$2x + 2 = 3x \\Rightarrow x = 2$', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi matnli masala. Ota 40 yoshda, o'g'li 12 yoshda. $x$ yildan keyin otaning yoshi $40 + x$, o'g'liniki $12 + x$. Ota ikki marta katta bo'lishi kerak — tenglama tuzamiz va yechamiz: 16 yildan keyin.`,
          board: [
            { type: 'write', text: '3) $40 + x = 2(12 + x)$', color: BLUE },
            { type: 'write', text: '$40 + x = 24 + 2x$' },
            { type: 'write', text: '$x = 16$; tekshirish: $56 = 2 \\cdot 28$', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasi: $a$ ning qanday qiymatida tenglama ildizga ega emas? Hammasini chapga yig'ib, $x$ ni qavsdan chiqaramiz: $(a - 2)x = 7$. Qachon ildiz yo'q bo'ladi? Yechimlar soni qoidasini eslang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) $3(x - 2) + ax = 5x + 1$', color: BLUE },
            { type: 'write', text: '$3x - 6 + ax = 5x + 1$' },
            { type: 'write', text: '$(a - 2)x = 7$' },
          ],
          check: {
            question: r`$a$ ning qanday qiymatida $(a - 2)x = 7$ tenglama ildizga ega emas?`,
            choices: ['$a = 2$', '$a = 7$', '$a = 0$', '$a = -2$'],
            answerIndex: 0,
            explanation: r`$a = 2$ da $0 \cdot x = 7$ hosil bo'ladi — bu hech qanday $x$ da bajarilmaydi. Boshqa qiymatlarda $x = \frac{7}{a - 2}$ yagona ildiz.`,
          },
        },
        {
          say: r`To'g'ri, $a = 2$ da $0 \cdot x = 7$ — ildiz yo'q. Agar o'ng tomonda ham 0 chiqqanida, cheksiz ko'p ildiz bo'lardi. Imtihonda bunday savollar tez-tez uchraydi: avval $ax = b$ ko'rinishga keltiring, keyin $a$ ga qarang.`,
          board: [
            { type: 'write', text: "$a = 2$: $0 \\cdot x = 7$ — ildiz yo'q", color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Minusli qavsni ochishda faqat birinchi hadning ishorasini o'zgartirish: $-(2x - 3) = -2x - 3$ \emph{noto'g'ri}. To'g'risi: $-(2x - 3) = -2x + 3$.
\end{remark}
\begin{remark}[2-xato]
Hadni o'tkazganda ishorasini o'zgartirmaslik: $3x + 5 = 11 \Rightarrow 3x = 11 + 5$ \emph{noto'g'ri}. To'g'risi: $3x = 11 - 5 = 6$, $x = 2$.
\end{remark}
\begin{remark}[3-xato]
Ikkala tomonni bo'lishda faqat bitta hadni bo'lish: $2x + 6 = 10 \Rightarrow x + 6 = 5$ \emph{noto'g'ri}. \textbf{Har bir} had bo'linadi: $x + 3 = 5$, $x = 2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: minusli qavsni ochishda faqat birinchi hadning ishorasini o'zgartirish. $-(2x - 3)$ ni $-2x - 3$ deb yozishadi. Xato! Minus qavsdagi har bir hadga ta'sir qiladi: $-2x + 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$-(2x - 3) = -2x - 3$ ✗', color: RED },
            { type: 'write', text: '$-(2x - 3) = -2x + 3$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: hadni o'tkazganda ishorani unutish. $3x + 5 = 11$ dan $3x = 16$ deb yozishadi. Yo'q — ikkala tomondan 5 ni ayiramiz: $3x = 6$. Uchinchi xato: bo'lishda faqat bitta hadni bo'lish. $2x + 6 = 10$ ni 2 ga bo'lsak, 6 ham bo'linadi: $x + 3 = 5$.`,
          board: [
            { type: 'write', text: '$3x + 5 = 11 \\Rightarrow 3x = 16$ ✗', color: RED },
            { type: 'write', text: '$3x = 11 - 5 = 6$ ✓', color: GREEN },
            { type: 'write', text: '$2x + 6 = 10 \\Rightarrow x + 6 = 5$ ✗', color: RED },
            { type: 'write', text: '$x + 3 = 5$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Endi xatolardan qochib yeching: $7 - 2(x - 3) = 1$. Qavs oldida minus ikki turibdi — ehtiyot bo'ling!`,
          board: [{ type: 'write', text: '$7 - 2(x - 3) = 1$', color: BLUE }],
          check: {
            question: r`$7 - 2(x - 3) = 1$ tenglamaning ildizini toping.`,
            choices: ['$x = 6$', '$x = 0$', '$x = 3$'],
            answerIndex: 0,
            explanation: r`$7 - 2x + 6 = 1 \Rightarrow 13 - 2x = 1 \Rightarrow 2x = 12 \Rightarrow x = 6$. $x = 0$ — qavsni $-2x - 6$ deb ochish xatosidan chiqadi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Teng kuchli ifodalar o'zgaruvchining \textbf{barcha} qiymatlarida teng.
\item Soddalashtirish: qavslarni ochish (minus oldida ishoralar almashadi) va o'xshash hadlarni ixchamlash.
\item Chiziqli tenglama: hadlarni o'tkazamiz (ishora o'zgaradi), $ax = b$ ga keltiramiz, $a$ ga bo'lamiz va tekshiramiz.
\item $ax = b$: $a \ne 0$ — bitta ildiz; $a = 0$, $b \ne 0$ — ildiz yo'q; $a = b = 0$ — cheksiz ko'p ildiz.
\end{itemize}
\textbf{Keyingi mavzular:} birhad va ko'phadlar, qisqa ko'paytirish formulalari, ikki o'zgaruvchili tenglamalar sistemalari.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ifodani soddalashtirishda qavslarni ochamiz va o'xshash hadlarni qo'shamiz. Tenglama yechishda ikkala tomonga bir xil amal bajaramiz: had o'tganda ishorasi o'zgaradi, oxirida $x$ oldidagi songa bo'lamiz va albatta tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: '1) qavslarni ochish, 2) ixchamlash' },
            { type: 'write', text: '3) $ax = b$ ga keltirish, 4) tekshirish' },
            { type: 'formula', latex: 'ax = b,\\ a \\ne 0 \\;\\Rightarrow\\; x = \\frac{b}{a}' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Esda tuting: $0 \cdot x = b$ holatida ildiz yo'q yoki cheksiz ko'p. Bu ko'nikmalar keyingi mavzular — ko'phadlar va tenglamalar sistemalarining poydevori. Endi mashqlarni bajaring, omad!`,
          board: [{ type: 'write', text: "Keyin: ko'phadlar, sistemalar", color: GREEN }],
        },
      ],
    },
  ],
};
