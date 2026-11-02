import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Son o'qi: gorizontal chiziq (doska koordinatasi = sonning o'zi). */
const axis = (y: number) => ({ type: 'line' as const, from: [-7.5, y] as P, to: [7.5, y] as P });
/** Yopiq (bo'yalgan) nuqta — chegara yechimga kiradi. */
const dot = (x: number, y: number, label: string) => ({
  type: 'point' as const,
  at: [x, y] as P,
  label,
});
/** Ochiq (bo'sh) nuqta — chegara yechimga kirmaydi. */
const hole = (x: number, y: number) => ({
  type: 'circle' as const,
  center: [x, y] as P,
  r: 0.3,
});
/** Yechim oralig'ini o'q ustida rangli chiziq bilan "shtrixlash". */
const shade = (a: number, b: number, y: number, color: string) => ({
  type: 'line' as const,
  from: [a, y + 0.5] as P,
  to: [b, y + 0.5] as P,
  color,
});

/** 8-sinf. Sonli tengsizliklar, xossalari va chiziqli tengsizliklar sistemasi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s5',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Sonli tengsizliklar va tengsizliklar sistemasi',
    objectives: [
      r`Ikki sonni ayirma ishorasi orqali taqqoslay oladi: $a > b \iff a - b > 0$`,
      "Sonli tengsizliklar xossalarini (qo'shish, ko'paytirish, belgini almashtirish) asoslab qo'llay oladi",
      "Ifoda qiymatini berilgan chegaralar bo'yicha baholay oladi",
      "Chiziqli tengsizliklar sistemasini yechib, javobni son o'qida ko'rsata oladi",
      'Sistemaning butun yechimlarini va yechimi yo‘q holatni aniqlay oladi',
    ],
    prerequisites: [
      'Son o‘qi va sonlarni taqqoslash',
      'Chiziqli tenglama',
      'Chiziqli tengsizlikni yechish (7-sinf)',
      'Qisqa ko‘paytirish formulalari',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: sonlarni taqqoslash',
        goal: "Son o'qida taqqoslash va ayirma ishorasini bog'lash",
        keyPoints: [
          "Son o'qida o'ngdagi son katta",
          '$a > b$ faqat va faqat $a - b > 0$ bo‘lsa',
          r`Belgilar: $>$, $<$, $\ge$, $\le$`,
        ],
        exampleIdeas: ['$-3$ va $-7$', r`$\frac{3}{4}$ va $\frac{5}{7}$`],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'Hayotda shartlar ko‘pincha tenglik emas, tengsizlik ko‘rinishida bo‘ladi',
        keyPoints: [
          "Byudjetdan oshmaslik — '≤' sharti",
          "Kamida kerak — '≥' sharti",
          'Ikki shart birga — sistema',
        ],
        exampleIdeas: ['20 000 + 5 000x ≤ 60 000 va x ≥ 3'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Manfiy songa ko‘paytirsak nima bo‘ladi?',
        goal: 'O‘quvchi o‘zi belgining almashishini payqashi',
        keyPoints: [
          "Qo'shish belgini saqlaydi",
          "Musbat songa ko'paytirish belgini saqlaydi",
          "Manfiy songa ko'paytirish belgini teskarisiga o'zgartiradi",
        ],
        exampleIdeas: [r`$2 < 5 \Rightarrow -2 > -5$`],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Sonli tengsizliklarning xossalari',
        goal: 'Xossalarni aniq ifodalash va ayirma orqali isbotlash',
        keyPoints: [
          'Tranzitivlik, qo‘shish, ko‘paytirish xossalari',
          "Bir xil yo'nalishdagi tengsizliklarni qo'shish",
          r`$a^2 + b^2 \ge 2ab$ isboti`,
        ],
        exampleIdeas: [r`$(a - b)^2 \ge 0$`],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Tengsizliklar sistemasini yechish',
        goal: 'Algoritm: alohida yechish → son o‘qi → kesishma',
        keyPoints: [
          'Har bir tengsizlikni alohida yechamiz',
          'Yechimlarni bitta son o‘qida belgilaymiz',
          'Umumiy qismi (kesishma) — javob',
        ],
        exampleIdeas: [r`$x > 2$ va $x \le 5$ → $(2; 5]$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: baholash → sistema → qo‘sh tengsizlik → manfiy koeffitsiyent → imtihon',
        keyPoints: [
          '$3x - 1$ ni baholash',
          'Butun yechimlar soni',
          'Qo‘sh tengsizlik',
          'Ayirmani baholash',
        ],
        exampleIdeas: [
          r`$2 \le x \le 5 \Rightarrow 5 \le 3x - 1 \le 14$`,
          '$(2; 5]$ → 3 ta butun yechim',
          r`$-3 < 2x + 1 \le 7$`,
          r`$-1 \le x - y \le 4$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ko‘p uchraydigan xatolarni ko‘rib, sababini tushunish',
        keyPoints: [
          'Manfiy songa bo‘lganda belgini almashtirmaslik',
          'Tengsizliklarni ayirish',
          'Kesishma o‘rniga birlashmani olish',
        ],
        exampleIdeas: [r`$-2x < 6 \Rightarrow x > -3$`, '$5 > 2$, $4 > 1$ ammo $5 - 4 < 2 - 1$'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          "Ikki son ayirmasining ishorasi orqali taqqoslanadi: $a > b$ faqat va faqat $a - b > 0$ bo'lganda, manfiy songa ko'paytirganda esa tengsizlik belgisi teskarisiga o'zgaradi.",
          "Bir xil yo'nalishdagi tengsizliklarni qo'shish mumkin, ayirish esa mumkin emas — ayirmani baholashda avval $-y$ ning chegaralari topiladi.",
          "Tengsizliklar sistemasining yechimi har bir tengsizlik yechimlarining son o'qidagi umumiy qismi (kesishmasi); keyin kvadrat tengsizliklar va intervallar usulini o'rganamiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Son o'qida ikki sondan qaysi biri o'ngda joylashgan bo'lsa, o'shanisi katta. Masalan, $-3 > -7$, chunki $-3$ son o'qida $-7$ dan o'ngda.
\begin{definition}
Agar $a - b$ ayirma musbat bo'lsa, $a$ son $b$ sondan \textbf{katta} deyiladi va $a > b$ deb yoziladi; agar $a - b$ manfiy bo'lsa, $a < b$ deb yoziladi:
\[ a > b \iff a - b > 0. \]
\end{definition}
$>$ va $<$ — \textbf{qat'iy}, $\ge$ (katta yoki teng) va $\le$ (kichik yoki teng) — \textbf{noqat'iy} tengsizlik belgilari.
\begin{example}
$\frac{3}{4}$ va $\frac{5}{7}$ ni taqqoslang.
\end{example}
\begin{solution}
$\frac{3}{4} - \frac{5}{7} = \frac{21 - 20}{28} = \frac{1}{28} > 0$, demak $\frac{3}{4} > \frac{5}{7}$.
\end{solution}`,
      steps: [
        {
          say: r`Salom! Bugun tengsizliklar haqida gaplashamiz. Avval son o'qini chizaman. Qarang: o'ngdagi son har doim katta, shuning uchun $-3$ son $-7$ dan katta.`,
          board: [
            { type: 'write', text: "Son o'qida taqqoslash", color: BLUE },
            axis(0),
            dot(-7, 0, '-7'),
            dot(-3, 0, '-3'),
            dot(0, 0, '0'),
            { type: 'write', text: '$-3 > -7$: $-3$ o‘ngda', color: GREEN },
          ],
        },
        {
          say: r`Ammo kasrlarni son o'qida ko'z bilan taqqoslash qiyin. Shuning uchun matematiklar aniq qoida chiqarishgan: ayirmani hisoblaymiz. Ayirma musbat bo'lsa, birinchi son katta. Masalan, $\frac{3}{4}$ va $\frac{5}{7}$ ning ayirmasi $\frac{1}{28}$ — musbat.`,
          board: [
            { type: 'formula', latex: r`a > b \iff a - b > 0` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\frac{3}{4} - \frac{5}{7} = \frac{21 - 20}{28} = \frac{1}{28} > 0$`,
            },
            { type: 'write', text: r`$\frac{3}{4} > \frac{5}{7}$`, color: GREEN },
          ],
          check: {
            question: r`$a - b = -0{,}2$ bo'lsa, qaysi yozuv to'g'ri?`,
            choices: ['$a < b$', '$a > b$', '$a = b$'],
            answerIndex: 0,
            explanation: r`Ayirma manfiy, demak $a$ son $b$ dan kichik: $a < b$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Mobil tarif: oylik to'lov $20\,000$ so'm va har bir gigabayt uchun $5\,000$ so'm. Oyiga kamida $3$ GB kerak, lekin xarajat $60\,000$ so'mdan oshmasligi lozim. Necha gigabayt olish mumkin?
\end{example}
Bu yerda ikki shart bor: $20\,000 + 5\,000x \le 60\,000$ va $x \ge 3$. Ikkalasi \emph{bir vaqtda} bajarilishi kerak — bunday yozuv \textbf{tengsizliklar sistemasi} deyiladi:
\[ \begin{cases} 20\,000 + 5\,000x \le 60\,000, \\ x \ge 3. \end{cases} \]`,
      steps: [
        {
          say: r`Hayotiy savol. Telefon tarifida oylik to'lov 20 ming so'm, har bir gigabayt yana 5 ming so'm. Sizga kamida 3 gigabayt kerak, lekin 60 ming so'mdan ortiq sarflay olmaysiz. Necha gigabayt olish mumkin?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Mobil tarif masalasi', color: BLUE },
            { type: 'write', text: r`$20\,000 + 5\,000x \le 60\,000$ (byudjet)` },
            { type: 'write', text: r`$x \ge 3$ (kamida 3 GB)` },
          ],
        },
        {
          say: r`Qarang, bu yerda tenglama yo'q — "oshmasin", "kamida" degan shartlar bor. Va ular ikkita, ikkalasi bir vaqtda bajarilishi kerak. Bunday masalalarni yechishni bugun o'rganamiz, dars oxirida javobni topamiz.`,
          board: [
            {
              type: 'formula',
              latex: r`\begin{cases} 20\,000 + 5\,000x \le 60\,000 \\ x \ge 3 \end{cases}`,
            },
            { type: 'write', text: 'Ikki shart birga — sistema', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`To'g'ri tengsizlik $2 < 5$ ustida turli amallar bajarib ko'ramiz:
\begin{center}
\begin{tabular}{ccc}
Amal & Natija & Belgi \\
$+3$ & $5 < 8$ & saqlandi \\
$\cdot\, 2$ & $4 < 10$ & saqlandi \\
$\cdot\, (-1)$ & $-2 > -5$ & almashdi \\
$\cdot\, (-3)$ & $-6 > -15$ & almashdi
\end{tabular}
\end{center}
Son o'qida manfiy songa ko'paytirish nuqtalarni nolga nisbatan "ko'zgu"dagidek aks ettiradi, shuning uchun chapdagi son o'ngga, o'ngdagisi chapga o'tadi va tartib teskarisiga o'zgaradi.`,
      steps: [
        {
          say: r`Keling, o'zimiz tajriba qilamiz. $2 < 5$ — to'g'ri tengsizlik. Ikkala tomonga 3 qo'shsak, $5 < 8$ — belgi saqlandi. Ikkala tomonni 2 ga ko'paytirsak, $4 < 10$ — yana saqlandi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$2 < 5$', color: BLUE },
            { type: 'write', text: '$+3$: $5 < 8$ ✓' },
            { type: 'write', text: r`$\cdot 2$: $4 < 10$ ✓` },
          ],
        },
        {
          say: r`Endi ikkala tomonni $-1$ ga ko'paytiramiz: $-2$ va $-5$ hosil bo'ladi. Son o'qiga qarang: $-2$ o'ngda, demak $-2 > -5$! Belgi teskarisiga o'zgardi. Manfiy songa ko'paytirish nuqtalarni ko'zgudagidek aylantiradi.`,
          board: [
            axis(-2),
            dot(2, -2, '2'),
            dot(5, -2, '5'),
            dot(-2, -2, '-2'),
            dot(-5, -2, '-5'),
            { type: 'write', text: r`$\cdot(-1)$: $-2 > -5$ — belgi almashdi!`, color: RED },
          ],
        },
        {
          say: r`Sizningcha, qoida qanday? $7 > 3$ tengsizlikni $-2$ ga ko'paytirsak nima chiqadi? O'ylab ko'ring va javobni tanlang.`,
          board: [{ type: 'write', text: r`$7 > 3 \ \Big|\cdot(-2)$`, color: BLUE }],
          check: {
            question: r`$7 > 3$ tengsizlikning ikkala tomoni $-2$ ga ko'paytirildi. Natija qaysi?`,
            choices: ['$-14 < -6$', '$-14 > -6$', '$14 > 6$'],
            answerIndex: 0,
            explanation: r`Manfiy songa ko'paytirganda belgi almashadi: $-14 < -6$ (son o'qida $-14$ chaproqda).`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[sonli tengsizliklar xossalari]
\begin{enumerate}
\item Agar $a > b$ va $b > c$ bo'lsa, $a > c$.
\item Agar $a > b$ bo'lsa, istalgan $c$ uchun $a + c > b + c$.
\item Agar $a > b$ va $c > 0$ bo'lsa, $ac > bc$; agar $a > b$ va $c < 0$ bo'lsa, $ac < bc$.
\item Agar $a > b$ va $c > d$ bo'lsa, $a + c > b + d$ (bir xil yo'nalishdagi tengsizliklarni qo'shish mumkin).
\item Agar $a > b > 0$ va $c > d > 0$ bo'lsa, $ac > bd$.
\end{enumerate}
\end{theorem}
\begin{proof}
3-xossani isbotlaymiz: $ac - bc = (a - b)c$. Bu yerda $a - b > 0$. Agar $c > 0$ bo'lsa, ko'paytma musbat, ya'ni $ac > bc$; agar $c < 0$ bo'lsa, ko'paytma manfiy, ya'ni $ac < bc$. Qolgan xossalar ham ayirmaning ishorasini tekshirish orqali isbotlanadi.
\end{proof}
\begin{theorem}
Istalgan $a$ va $b$ uchun $a^2 + b^2 \ge 2ab$; tenglik faqat $a = b$ bo'lganda.
\end{theorem}
\begin{proof}
$a^2 + b^2 - 2ab = (a - b)^2 \ge 0$.
\end{proof}`,
      steps: [
        {
          say: r`Endi tajribada ko'rganlarimizni xossalar sifatida yozamiz. Ikkala tomonga bir xil son qo'shish belgini saqlaydi. Musbat songa ko'paytirish ham saqlaydi. Manfiy songa ko'paytirish esa belgini teskarisiga o'zgartiradi — buni ramkaga olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xossalar', color: BLUE },
            { type: 'write', text: r`$a > b \Rightarrow a + c > b + c$` },
            { type: 'write', text: r`$a > b,\ c > 0 \Rightarrow ac > bc$` },
            { type: 'write', text: r`$a > b,\ c < 0 \Rightarrow ac < bc$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Nega shunday? Isbotlaymiz. $ac - bc$ ayirmani $(a - b)c$ ko'rinishida yozamiz. $a - b$ musbat. Agar $c$ manfiy bo'lsa, musbat ko'paytiruv manfiy — ko'paytma manfiy. Demak $ac < bc$. Mana, qoida isbotlandi.`,
          board: [
            { type: 'write', text: r`$ac - bc = (a - b)\cdot c$` },
            { type: 'write', text: r`$(a - b) > 0,\ c < 0 \Rightarrow (a - b)c < 0$` },
            { type: 'write', text: r`$\Rightarrow ac < bc$`, color: GREEN },
          ],
        },
        {
          say: r`Bir xil yo'nalishdagi tengsizliklarni qo'shish mumkin: $a > b$ va $c > d$ dan $a + c > b + d$. Va bitta mashhur tengsizlik: $a^2 + b^2 \ge 2ab$. Isboti bir qatorda — ayirma to'la kvadrat, kvadrat esa manfiy emas.`,
          board: [
            { type: 'write', text: r`$a > b,\ c > d \Rightarrow a + c > b + d$` },
            { type: 'formula', latex: r`a^2 + b^2 - 2ab = (a - b)^2 \ge 0` },
            { type: 'write', text: r`$a^2 + b^2 \ge 2ab$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$x > y$ bo'lsa, quyidagilardan qaysi biri albatta to'g'ri?`,
            choices: [
              '$-3x < -3y$',
              '$-3x > -3y$',
              '$x - 5 < y - 5$',
              r`$\frac{x}{2} < \frac{y}{2}$`,
            ],
            answerIndex: 0,
            explanation: r`$-3 < 0$ ga ko'paytirganda belgi almashadi: $-3x < -3y$. Ayirish va musbat songa bo'lish belgini saqlaydi.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{definition}
Bir nechta tengsizlikni \emph{bir vaqtda} qanoatlantiruvchi $x$ ning qiymatlari \textbf{tengsizliklar sistemasining yechimi} deyiladi. Sistema figurali qavs bilan yoziladi.
\end{definition}
\begin{rule}
\begin{enumerate}
\item Har bir tengsizlikni alohida yeching.
\item Yechimlarni \textbf{bitta} son o'qida belgilang: qat'iy tengsizlik chegarasi — bo'sh (ochiq) nuqta, noqat'iy — bo'yalgan nuqta.
\item Barcha shtrixlar ustma-ust tushgan qism (kesishma) — javob.
\end{enumerate}
\end{rule}
\begin{example}
\[ \begin{cases} 2x - 3 > 1 \\ x + 4 \le 9 \end{cases} \;\Rightarrow\; \begin{cases} x > 2 \\ x \le 5 \end{cases} \;\Rightarrow\; x \in (2; 5]. \]
\end{example}
Agar kesishma bo'sh bo'lsa (masalan, $x > 5$ va $x < 2$), sistema \textbf{yechimga ega emas}. Qo'sh tengsizlik $a < kx + b \le c$ ham sistemadir: barcha qismlardan $b$ ayiriladi va $k$ ga bo'linadi.`,
      steps: [
        {
          say: r`Endi asosiy usul — tengsizliklar sistemasi. Misol: $2x - 3 > 1$ va $x + 4 \le 9$. Avval har birini alohida yechamiz. Birinchisidan $x > 2$, ikkinchisidan $x \le 5$ chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\begin{cases} 2x - 3 > 1 \\ x + 4 \le 9 \end{cases}` },
            { type: 'write', text: r`$2x > 4 \Rightarrow x > 2$` },
            { type: 'write', text: r`$x \le 9 - 4 \Rightarrow x \le 5$` },
          ],
        },
        {
          say: r`Endi ikkala yechimni bitta son o'qida belgilaymiz. $x > 2$ — qat'iy, shuning uchun 2 da bo'sh nuqta, o'ngga qizil shtrix. $x \le 5$ — noqat'iy, 5 bo'yalgan, chapga yashil shtrix. Ikkala shtrix ustma-ust tushgan joy — javob.`,
          board: [
            axis(-3),
            hole(2, -3),
            dot(5, -3, '5'),
            shade(2, 7.5, -3, RED),
            { type: 'line', from: [-7.5, -2], to: [5, -2], color: GREEN },
            { type: 'write', text: r`2 — bo'sh nuqta, 5 — bo'yalgan` },
            { type: 'write', text: r`Javob: $x \in (2; 5]$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Javobda 2 kirmaydi, 5 esa kiradi. Butun yechimlar: 3, 4 va 5 — jami uchta. Agar shtrixlar umuman ustma-ust tushmasa, sistema yechimga ega emas. Tekshirib ko'ring.`,
          board: [
            { type: 'write', text: 'Butun yechimlar: $3, 4, 5$ — 3 ta' },
            { type: 'write', text: r`$x > 5$ va $x < 2$ — yechim yo'q`, color: RED },
          ],
          check: {
            question: r`$\begin{cases} x \ge -1 \\ x < 3 \end{cases}$ sistemaning yechimi qaysi?`,
            choices: ['$[-1; 3)$', '$(-1; 3]$', r`$(-\infty; 3)$`, "Yechim yo'q"],
            answerIndex: 0,
            explanation: r`Kesishma: $-1$ kiradi (noqat'iy), $3$ kirmaydi (qat'iy), ya'ni $[-1; 3)$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$2 \le x \le 5$. $3x - 1$ ifodani baholang.
\end{example}
\begin{solution}
$3 > 0$ ga ko'paytiramiz: $6 \le 3x \le 15$; $1$ ni ayiramiz: $5 \le 3x - 1 \le 14$.
\end{solution}
\begin{example}[tarif masalasi]
\[ \begin{cases} 20\,000 + 5\,000x \le 60\,000 \\ x \ge 3 \end{cases} \]
\end{example}
\begin{solution}
$5\,000x \le 40\,000 \Rightarrow x \le 8$. Javob: $3 \le x \le 8$, ya'ni $3$ dan $8$ GB gacha.
\end{solution}
\begin{example}
$-3 < 2x + 1 \le 7$ qo'sh tengsizlikning butun yechimlari sonini toping.
\end{example}
\begin{solution}
Barcha qismlardan $1$ ni ayiramiz: $-4 < 2x \le 6$; $2$ ga bo'lamiz: $-2 < x \le 3$. Butun yechimlar: $-1, 0, 1, 2, 3$ — $5$ ta.
\end{solution}
\begin{example}
\[ \begin{cases} 5 - 2x < 1 \\ 3x - 4 \le 2x + 3 \end{cases} \]
\end{example}
\begin{solution}
$-2x < -4 \Rightarrow x > 2$ (manfiy songa bo'ldik — belgi almashdi); $x \le 7$. Javob: $(2; 7]$, butun yechimlar $3, 4, 5, 6, 7$.
\end{solution}
\begin{example}[imtihon darajasi]
$2 \le x \le 5$, $1 \le y \le 3$. $x - y$ ayirmani baholang.
\end{example}
\begin{solution}
Tengsizliklarni ayirib bo'lmaydi, shuning uchun avval $-1$ ga ko'paytiramiz: $-3 \le -y \le -1$. Endi qo'shamiz: $2 - 3 \le x - y \le 5 - 1$, ya'ni $-1 \le x - y \le 4$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: $x$ 2 bilan 5 orasida, $3x - 1$ qanday chegarada? Uchala qismni 3 ga ko'paytiramiz — 3 musbat, belgilar saqlanadi. Keyin 1 ni ayiramiz: 5 dan 14 gacha.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $2 \le x \le 5$, $3x - 1$ = ?`, color: BLUE },
            { type: 'write', text: r`$6 \le 3x \le 15$` },
            { type: 'write', text: r`$5 \le 3x - 1 \le 14$`, color: GREEN },
          ],
        },
        {
          say: r`Endi darsning boshidagi tarif masalasiga qaytamiz. Byudjet shartidan: $5\,000x \le 40\,000$, ya'ni $x \le 8$. Ikkinchi shart $x \ge 3$. Demak 3 dan 8 gigabaytgacha olish mumkin!`,
          board: [
            { type: 'write', text: '2) Tarif masalasi', color: BLUE },
            { type: 'write', text: r`$5\,000x \le 40\,000 \Rightarrow x \le 8$` },
            { type: 'write', text: r`$3 \le x \le 8$ GB`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — qo'sh tengsizlik: $-3 < 2x + 1 \le 7$. Bu ham sistema, lekin uni bir yo'la yechamiz: uchala qismdan 1 ni ayiramiz, keyin 2 ga bo'lamiz. $x$ minus 2 dan katta, 3 dan kichik yoki teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $-3 < 2x + 1 \le 7$`, color: BLUE },
            { type: 'write', text: r`$-4 < 2x \le 6$` },
            { type: 'write', text: r`$-2 < x \le 3$` },
            axis(-4),
            hole(-2, -4),
            dot(3, -4, '3'),
            shade(-2, 3, -4, GREEN),
          ],
          check: {
            question: r`$-2 < x \le 3$ oraliqda nechta butun son bor?`,
            choices: ['$5$', '$6$', '$4$'],
            answerIndex: 0,
            explanation: r`$-2$ kirmaydi, $3$ kiradi: $-1, 0, 1, 2, 3$ — $5$ ta butun son.`,
          },
        },
        {
          say: r`To'rtinchi misolda tuzoq bor. $5 - 2x < 1$ dan $-2x < -4$. Endi $-2$ ga bo'lamiz — manfiy son, belgi almashadi: $x > 2$. Ikkinchi tengsizlikdan $x \le 7$. Javob: 2 dan 7 gacha, 7 kiradi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\begin{cases} 5 - 2x < 1 \\ 3x - 4 \le 2x + 3 \end{cases}`,
            },
            { type: 'write', text: r`$-2x < -4 \ \big|:(-2) \Rightarrow x > 2$`, color: RED },
            { type: 'write', text: r`$3x - 2x \le 3 + 4 \Rightarrow x \le 7$` },
            { type: 'write', text: r`4) Javob: $(2; 7]$, butun: $3, \dots, 7$`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala: $x$ 2 bilan 5, $y$ esa 1 bilan 3 orasida. $x - y$ qanday chegarada? Tengsizliklarni ayirib bo'lmaydi! Avval $y$ ning chegaralarini $-1$ ga ko'paytiramiz, belgilar almashadi. So'ng qo'shamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $2 \le x \le 5$, $1 \le y \le 3$`, color: BLUE },
            { type: 'write', text: r`$-3 \le -y \le -1$` },
            { type: 'write', text: r`$2 + (-3) \le x - y \le 5 + (-1)$` },
            { type: 'write', text: r`$-1 \le x - y \le 4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$1 \le a \le 4$, $2 \le b \le 6$. $a - b$ ning eng katta qiymati?`,
            choices: ['$2$', '$-2$', '$-1$', '$3$'],
            answerIndex: 0,
            explanation: r`$-6 \le -b \le -2$, qo'shamiz: $-5 \le a - b \le 2$. Eng katta qiymat $4 - 2 = 2$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Manfiy songa bo'lganda belgini almashtirmaslik: $-2x < 6 \Rightarrow x < -3$ \emph{noto'g'ri}. To'g'risi: $x > -3$.
\end{remark}
\begin{remark}[2-xato]
Tengsizliklarni ayirish. $8 > 1$ va $7 > 0$ to'g'ri, lekin ayirsak $8 - 7 > 1 - 0$, ya'ni $1 > 1$ — yolg'on. Ayirmani baholashda $-y$ ning chegaralari topilib, \textbf{qo'shiladi}.
\end{remark}
\begin{remark}[3-xato]
Sistemada kesishma o'rniga birlashmani olish: $x > 2$ va $x \le 5$ uchun javob $(2; 5]$, "barcha sonlar" emas. Sistema — "va" degani.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: $-2x < 6$ ni $-2$ ga bo'lib, $x < -3$ deb yozish. Belgi almashmadi — xato! Tekshiring: $x = 0$ asl tengsizlikni qanoatlantiradi, lekin $0 < -3$ emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-2x < 6 \Rightarrow x < -3$ ✗`, color: RED },
            { type: 'write', text: r`$-2x < 6 \Rightarrow x > -3$ ✓`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $x = 0$: $0 < 6$ ✓` },
          ],
        },
        {
          say: r`Ikkinchi xato: tengsizliklarni ayirish. $8 > 1$ va $7 > 0$ — ikkalasi to'g'ri. Ayirsak: $8 - 7 = 1$ va $1 - 0 = 1$, ya'ni $1 > 1$ chiqadi — bu yolg'on! Shuning uchun faqat qo'shamiz, ayirmani esa $-y$ orqali baholaymiz.`,
          board: [
            { type: 'write', text: r`$8 > 1$, $7 > 0$` },
            { type: 'write', text: r`$8 - 7 > 1 - 0$ ?  $1 > 1$ ✗`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato: sistemada kesishma o'rniga birlashmani olish. Sistema — "va" degani: $x$ ikkala shartni ham bajarishi kerak. Tekshiramiz: qaysi javob to'g'ri?`,
          board: [{ type: 'write', text: r`Sistema = "va" = kesishma`, color: RED }],
          check: {
            question: r`$\begin{cases} -3x \le 6 \\ x - 1 < 2 \end{cases}$ sistemaning yechimi?`,
            choices: ['$[-2; 3)$', r`$(-\infty; -2]$`, '$(-2; 3]$', "Yechim yo'q"],
            answerIndex: 0,
            explanation: r`$-3x \le 6 \Rightarrow x \ge -2$ (belgi almashdi), $x < 3$. Kesishma: $[-2; 3)$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a > b \iff a - b > 0$ — taqqoslashning asosiy usuli.
\item Qo'shish va musbat songa ko'paytirish belgini saqlaydi; manfiy songa ko'paytirish (bo'lish) belgini teskarisiga o'zgartiradi.
\item Bir xil yo'nalishdagi tengsizliklarni qo'shish mumkin, ayirish mumkin emas.
\item $a^2 + b^2 \ge 2ab$, chunki $(a - b)^2 \ge 0$.
\item Sistema: har birini yechish $\to$ bitta son o'qi $\to$ kesishma. Qat'iy chegara — bo'sh nuqta, noqat'iy — bo'yalgan.
\end{itemize}
\textbf{Keyingi mavzular:} kvadrat tengsizliklar va intervallar usuli — ularda ham son o'qi va ishoralar asosiy vosita bo'ladi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Sonlar ayirmaning ishorasi orqali taqqoslanadi. Manfiy songa ko'paytirganda yoki bo'lganda belgi teskarisiga o'zgaradi — buni hech qachon unutmang. Tengsizliklarni qo'shish mumkin, ayirish esa mumkin emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`a > b \iff a - b > 0` },
            { type: 'write', text: r`$c < 0$: $a > b \Rightarrow ac < bc$`, color: RED },
            { type: 'write', text: r`Qo'shish ✓ · ayirish ✗` },
          ],
        },
        {
          say: r`Sistemani yechishda har bir tengsizlikni alohida yechamiz, bitta son o'qida belgilaymiz va umumiy qismini olamiz. Keyingi darslarda bu usul kvadrat tengsizliklarda ham kerak bo'ladi. Endi mashqlarni bajaring — omad!`,
          board: [
            { type: 'write', text: 'Sistema: yechish → son o‘qi → kesishma' },
            { type: 'write', text: 'Keyin: kvadrat tengsizliklar, intervallar usuli' },
          ],
        },
      ],
    },
  ],
};
