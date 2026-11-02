import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** Yuzani shtrixlash: x nuqtalarda pastki va yuqori chegara orasida vertikal chiziqchalar. */
const hatch = (xs: number[], lo: (x: number) => number, hi: (x: number) => number) =>
  xs.map((x) => ({
    type: 'line' as const,
    from: [x, Math.round(lo(x) * 100) / 100] as P,
    to: [x, Math.round(hi(x) * 100) / 100] as P,
    color: GREEN,
  }));
const zero = () => 0;

/** 11-sinf. Boshlang'ich funksiya va integral: Nyuton–Leybnits formulasi, egri chiziqli trapetsiya yuzi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s2',
  locale: 'uz',
  grade: 11,
  plan: {
    title: "Boshlang'ich funksiya va integral",
    objectives: [
      "Boshlang'ich funksiya ta'rifini biladi va F(x) + C ko'rinishidagi umumiy ko'rinishini tushuntira oladi",
      "Boshlang'ichlar jadvali va integrallash qoidalari yordamida aniqmas integrallarni topa oladi",
      'Nyuton–Leybnits formulasi bilan aniq integralni hisoblay oladi',
      'Egri chiziqli trapetsiya va ikki chiziq orasidagi figura yuzini integral orqali topa oladi',
    ],
    prerequisites: [
      'Hosila va hosilalar jadvali',
      'Murakkab funksiya hosilasi',
      'Kvadrat tenglamalar, funksiya grafiklari',
      "Uchburchak va to'g'ri to'rtburchak yuzi",
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: hosilalar jadvali',
        goal: "Hosilalar jadvalini yangilab, teskari savolni qo'yish",
        keyPoints: [
          "(x^n)' = n x^(n−1), (sin x)' = cos x, (cos x)' = −sin x, (e^x)' = e^x",
          "Teskari savol: hosilasi 2x bo'lgan funksiya qaysi?",
        ],
        exampleIdeas: ["(x^2)' = 2x, (x^2 + 5)' = 2x"],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Tezlikdan yo'lga",
        goal: "Tezlik grafigi ostidagi yuz bosib o'tilgan yo'lga tengligini ko'rsatish",
        keyPoints: [
          "v o'zgarmas: yo'l = to'g'ri to'rtburchak yuzi",
          "v(t) = 2t: yo'l = uchburchak yuzi = 9 = s(3) − s(0), s(t) = t^2",
          "Yuz = boshlang'ich funksiya orttirmasi",
        ],
        exampleIdeas: ['v = 3, t ∈ [0; 4]: s = 12', 'v = 2t, t ∈ [0; 3]: s = 9'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Boshlang'ich funksiya",
        goal: "Ta'rif, umumiy ko'rinish F(x) + C va berilgan nuqtadan o'tuvchi boshlang'ich",
        keyPoints: [
          "F'(x) = f(x) bo'lsa, F — f ning boshlang'ichi",
          "Barcha boshlang'ichlar: F(x) + C; ∫ f(x) dx = F(x) + C",
          "Shart bo'yicha C ni topish",
        ],
        exampleIdeas: ['f = 3x^2: F = x^3 + C', 'f = 2x, F(1) = 5: F = x^2 + 4'],
      },
      {
        id: 'table',
        kind: 'theorem',
        title: "Boshlang'ichlar jadvali va qoidalar",
        goal: 'Jadval formulalari, yig‘indi va o‘zgarmas ko‘paytuvchi qoidasi, chiziqli argument',
        keyPoints: [
          '∫ x^n dx = x^(n+1)/(n+1) + C (n ≠ −1), ∫ dx/x = ln|x| + C',
          '∫ e^x dx = e^x + C, ∫ sin x dx = −cos x + C, ∫ cos x dx = sin x + C',
          '∫ f(kx + b) dx = (1/k) F(kx + b) + C',
        ],
        exampleIdeas: [
          '∫(4x^3 − 6x + 2)dx = x^4 − 3x^2 + 2x + C',
          '∫ cos 2x dx = (1/2) sin 2x + C',
        ],
      },
      {
        id: 'newton',
        kind: 'theorem',
        title: 'Nyuton–Leybnits formulasi va egri chiziqli trapetsiya',
        goal: 'Aniq integralni hisoblash va uni yuz sifatida talqin qilish',
        keyPoints: [
          '∫_a^b f(x) dx = F(b) − F(a)',
          "f ≥ 0 bo'lsa, S = ∫_a^b f(x) dx",
          'y = x^2, [0; 2]: S = 8/3',
        ],
        exampleIdeas: ['∫_0^2 (3x^2 − 2x) dx = 4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Ikki chiziq orasidagi yuz',
        goal: 'Ikki grafik bilan chegaralangan figura yuzini topish algoritmi',
        keyPoints: [
          'Kesishish nuqtalari — integrallash chegaralari',
          'Qaysi grafik yuqorida ekanini aniqlash',
          'S = ∫_a^b (f(x) − g(x)) dx, f ≥ g',
        ],
        exampleIdeas: ['y = x^2 va y = 2x: S = 4/3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: aniq integral → trigonometrik → parabola ostidagi yuz → ikki chiziq orasidagi yuz',
        keyPoints: [
          "Ko'phaddan aniq integral",
          'Trigonometrik funksiyadan integral',
          'Parabola va Ox o‘qi bilan chegaralangan yuz',
          "Parabola va to'g'ri chiziq orasidagi yuz",
        ],
        exampleIdeas: [
          '∫_1^3 (2x + 1) dx = 10',
          '∫_0^π sin x dx = 2',
          'y = 4 − x^2 va Ox: S = 32/3',
          'y = x^2 va y = x + 2: S = 9/2',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Integralda ko'p uchraydigan xatolarni ko'rib, tuzatish",
        keyPoints: [
          'F(b) − F(a) o‘rniga F(a) − F(b) olish',
          '1/k ko‘paytuvchini unutish',
          "Grafik Ox dan pastda bo'lsa, integralni yuz deb olish",
        ],
        exampleIdeas: ['∫ cos 2x dx ≠ sin 2x + C', '∫_{−2}^{2} (x^2 − 4) dx = −32/3, yuz 32/3'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          "F'(x) = f(x) bo'lsa, F — f ning boshlang'ich funksiyasi, barcha boshlang'ichlar F(x) + C ko'rinishida yoziladi.",
          'Aniq integral Nyuton–Leybnits formulasi bilan hisoblanadi: ∫_a^b f(x) dx = F(b) − F(a).',
          "f ≥ 0 bo'lsa, integral egri chiziqli trapetsiya yuziga teng, ikki chiziq orasidagi yuz esa yuqori va pastki funksiyalar ayirmasining integrali bo'ladi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`O'tgan darsda hosilani o'rgandik:
\[ (x^n)' = n x^{n-1}, \quad (\sin x)' = \cos x, \quad (\cos x)' = -\sin x, \quad (e^x)' = e^x, \quad (\ln x)' = \frac{1}{x}. \]
Endi teskari savolni qo'yamiz: \emph{hosilasi berilgan funksiyaga teng bo'lgan funksiyani topish mumkinmi?} Masalan, hosilasi $2x$ bo'lgan funksiya: $x^2$, chunki $(x^2)' = 2x$. Lekin $(x^2 + 5)' = 2x$ ham — javob yagona emas.`,
      steps: [
        {
          say: r`Salom! O'tgan darsda hosila olishni o'rgandik. Jadvalni eslaymiz: darajada ko'rsatkich oldinga tushadi, sinusning hosilasi kosinus, kosinusniki minus sinus, $e^x$ esa o'zgarmaydi. Bugun shu jadvalni teskari tomonga o'qiymiz.`,
          board: [
            { type: 'write', text: 'Hosilalar', color: BLUE },
            { type: 'formula', latex: r`(x^n)' = n x^{n-1}, \quad (e^x)' = e^x` },
            { type: 'formula', latex: r`(\sin x)' = \cos x, \quad (\cos x)' = -\sin x` },
          ],
        },
        {
          say: r`Savol: qaysi funksiyaning hosilasi $2x$? Albatta $x^2$. Lekin qarang, $x^2 + 5$ ning hosilasi ham $2x$, chunki o'zgarmasning hosilasi nol. Demak javob bitta emas. Shu savolni o'zingiz yechib ko'ring.`,
          board: [
            { type: 'write', text: r`$(\ ?\ )' = 2x$`, color: RED },
            { type: 'write', text: r`$(x^2)' = 2x$, $\quad (x^2 + 5)' = 2x$`, color: GREEN },
          ],
          check: {
            question: r`Qaysi funksiyaning hosilasi $\cos x$ ga teng?`,
            choices: [r`$\sin x + 7$`, r`$-\sin x$`, r`$\cos x$`, r`$-\cos x$`],
            answerIndex: 0,
            explanation: r`$(\sin x + 7)' = \cos x + 0 = \cos x$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Jism o'zgarmas $v = 3$ m/s tezlik bilan $4$ s harakatlansa, $s = 3 \cdot 4 = 12$ m yo'l bosadi. Bu son $v(t)$ grafigi ostidagi to'g'ri to'rtburchak yuziga teng.
\begin{example}
Tezlik $v(t) = 2t$ bo'lsin. $[0; 3]$ da grafik ostidagi figura — katetlari $3$ va $6$ bo'lgan uchburchak, uning yuzi $\frac{1}{2} \cdot 3 \cdot 6 = 9$. Boshqa tomondan, $s'(t) = v(t) = 2t$ bo'lgan funksiya $s(t) = t^2$ va $s(3) - s(0) = 9$.
\end{example}
\begin{remark}
Tezlik grafigi ostidagi yuz yo'lning orttirmasiga, ya'ni \emph{hosilasi tezlik bo'lgan funksiyaning} orttirmasiga teng. Bu kuzatish keyinroq Nyuton–Leybnits formulasiga aylanadi.
\end{remark}`,
      steps: [
        {
          say: r`Nega bu teskari amal kerak? Fizikadan misol. Tezlik o'zgarmas, sekundiga uch metr bo'lsa, to'rt sekundda o'n ikki metr yuramiz. Grafikda qarang: bu son tezlik chizig'i ostidagi to'g'ri to'rtburchakning yuziga teng.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$v = 3$ m/s, $t \in [0; 4]$: $\ s = 3 \cdot 4 = 12$`,
              color: BLUE,
            },
            { type: 'axes' },
            { type: 'plot', expr: '3', color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 0],
                [4, 0],
                [4, 3],
                [0, 3],
              ],
            },
            ...hatch([0.5, 1, 1.5, 2, 2.5, 3, 3.5], zero, () => 3),
          ],
        },
        {
          say: r`Endi tezlik bir xil emas: $v(t) = 2t$. Uch sekundgacha grafik ostida uchburchak hosil bo'ladi, yuzi $\frac{1}{2} \cdot 3 \cdot 6 = 9$. Qiziq tomoni: hosilasi $2t$ bo'lgan funksiya $t^2$, va $3^2 - 0^2$ ham to'qqiz! Yuz boshlang'ich funksiyaning orttirmasiga teng chiqdi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$v(t) = 2t$: yuz $= \frac{1}{2} \cdot 3 \cdot 6 = 9$`,
              color: BLUE,
            },
            { type: 'write', text: r`$s(t) = t^2$: $\ s(3) - s(0) = 9$`, color: GREEN },
            { type: 'box', color: RED },
            { type: 'axes' },
            { type: 'plot', expr: '2*x', color: BLUE },
            { type: 'line', from: [3, 0], to: [3, 6] },
            ...hatch([0.5, 1, 1.5, 2, 2.5], zero, (x) => 2 * x),
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
Agar biror oraliqning barcha nuqtalarida $F'(x) = f(x)$ bo'lsa, $F$ funksiya shu oraliqda $f$ ning \textbf{boshlang'ich funksiyasi} deyiladi.
\end{definition}
\begin{theorem}
$F$ — $f$ ning boshlang'ichi bo'lsa, $f$ ning barcha boshlang'ichlari $F(x) + C$ ko'rinishida bo'ladi, $C$ — ixtiyoriy o'zgarmas.
\end{theorem}
\begin{proof}
$(F + C)' = F' = f$. Aksincha, $G$ ham boshlang'ich bo'lsa, $(G - F)' = f - f = 0$, hosilasi oraliqda nolga teng funksiya esa o'zgarmas: $G - F = C$.
\end{proof}
Barcha boshlang'ichlar to'plami \textbf{aniqmas integral} deyiladi: $\int f(x)\,dx = F(x) + C$.
\begin{example}
$f(x) = 2x$ ning grafigi $(1; 5)$ nuqtadan o'tuvchi boshlang'ichini toping. $F(x) = x^2 + C$, $F(1) = 1 + C = 5$, $C = 4$: $F(x) = x^2 + 4$.
\end{example}`,
      steps: [
        {
          say: r`Ta'rif: agar $F$ ning hosilasi $f$ ga teng bo'lsa, $F$ funksiya $f$ ning boshlang'ich funksiyasi deyiladi. Masalan, $x^3$ funksiya $3x^2$ ning boshlang'ichi, chunki $(x^3)' = 3x^2$. Buni ramkaga olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ta'rif", color: BLUE },
            { type: 'formula', latex: r`F'(x) = f(x)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$f = 3x^2$: $\ F = x^3$, chunki $(x^3)' = 3x^2$` },
          ],
        },
        {
          say: r`Boshlang'ich yagona emas: istalgan o'zgarmasni qo'shsak ham hosila o'zgarmaydi. Teorema aytadiki, boshqa boshlang'ichlar yo'q: ikki boshlang'ichning ayirmasining hosilasi nol, demak ayirma o'zgarmas. Barcha boshlang'ichlarni integral belgisi bilan yozamiz.`,
          board: [
            { type: 'write', text: r`$(G - F)' = f - f = 0 \Rightarrow G = F + C$` },
            { type: 'formula', latex: r`\int f(x)\,dx = F(x) + C` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Agar grafik berilgan nuqtadan o'tishi kerak bo'lsa, $C$ aniq topiladi. $f(x) = 2x$ ning $(1; 5)$ nuqtadan o'tuvchi boshlang'ichi: $x^2 + C$ ga birni qo'yamiz, $1 + C = 5$, demak $C = 4$. Qani, keyingisini o'zingiz toping.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f(x) = 2x$, $\ F(1) = 5$`, color: BLUE },
            { type: 'write', text: r`$F(x) = x^2 + C$, $\ 1 + C = 5$, $\ C = 4$` },
            { type: 'write', text: r`$F(x) = x^2 + 4$`, color: GREEN },
          ],
          check: {
            question: r`$f(x) = 3x^2$ ning $F(2) = 10$ shartni qanoatlantiruvchi boshlang'ichi qaysi?`,
            choices: [r`$x^3 + 2$`, r`$x^3 + 10$`, r`$6x - 2$`, r`$x^3 - 2$`],
            answerIndex: 0,
            explanation: r`$F = x^3 + C$, $8 + C = 10$, $C = 2$.`,
          },
        },
      ],
    },
    /* 4. table (theorem) */
    {
      materialLatex: r`\begin{property}[boshlang'ichlar jadvali]
\[ \int x^n\,dx = \frac{x^{n+1}}{n+1} + C \ (n \ne -1), \qquad \int \frac{dx}{x} = \ln|x| + C, \qquad \int e^x\,dx = e^x + C, \]
\[ \int \sin x\,dx = -\cos x + C, \qquad \int \cos x\,dx = \sin x + C. \]
\end{property}
Har bir formulani hosila olib tekshirish mumkin: masalan $\left(\frac{x^{n+1}}{n+1}\right)' = x^n$.
\begin{rule}
\[ \int (f \pm g)\,dx = \int f\,dx \pm \int g\,dx, \qquad \int k f\,dx = k \int f\,dx, \qquad \int f(kx + b)\,dx = \frac{1}{k} F(kx + b) + C. \]
\end{rule}
\begin{example}
$\int (4x^3 - 6x + 2)\,dx = x^4 - 3x^2 + 2x + C$; $\quad \int \cos 2x\,dx = \frac{1}{2}\sin 2x + C$.
\end{example}`,
      steps: [
        {
          say: r`Hosilalar jadvalini teskari o'qisak, boshlang'ichlar jadvali chiqadi. Darajada ko'rsatkichni bittaga oshirib, yangi ko'rsatkichga bo'lamiz. Faqat $n = -1$ bundan mustasno — u holda $\ln|x|$ chiqadi. Sinusning boshlang'ichi minus kosinus, kosinusniki esa sinus.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \ \ (n \ne -1)` },
            { type: 'box', color: RED },
            {
              type: 'formula',
              latex: r`\int \frac{dx}{x} = \ln|x| + C, \quad \int e^x\,dx = e^x + C`,
            },
            {
              type: 'formula',
              latex: r`\int \sin x\,dx = -\cos x + C, \quad \int \cos x\,dx = \sin x + C`,
            },
          ],
          check: {
            question: r`$\int (4x^3 - 6x + 2)\,dx$ nimaga teng?`,
            choices: [
              r`$x^4 - 3x^2 + 2x + C$`,
              r`$12x^2 - 6 + C$`,
              r`$x^4 - 6x^2 + 2x + C$`,
              r`$4x^4 - 3x^2 + C$`,
            ],
            answerIndex: 0,
            explanation: r`Har bir hadni alohida: $4 \cdot \frac{x^4}{4} - 6 \cdot \frac{x^2}{2} + 2x + C = x^4 - 3x^2 + 2x + C$.`,
          },
        },
        {
          say: r`Qoidalar: yig'indini hadma-had integrallaymiz, o'zgarmas ko'paytuvchi chiqariladi. Argument chiziqli bo'lsa, $kx + b$, boshlang'ichni $k$ ga bo'lamiz. Tekshiring: $\frac{1}{2}\sin 2x$ ning hosilasi murakkab funksiya qoidasi bilan aynan $\cos 2x$.`,
          board: [
            { type: 'formula', latex: r`\int f(kx + b)\,dx = \frac{1}{k} F(kx + b) + C` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\int \cos 2x\,dx = \frac{1}{2}\sin 2x + C$`, color: GREEN },
            {
              type: 'write',
              text: r`Tekshiruv: $\left(\frac{1}{2}\sin 2x\right)' = \frac{1}{2} \cdot 2\cos 2x$ ✓`,
            },
          ],
          check: {
            question: r`$\int e^{3x}\,dx$ nimaga teng?`,
            choices: [
              r`$\frac{1}{3}e^{3x} + C$`,
              r`$3e^{3x} + C$`,
              r`$e^{3x} + C$`,
              r`$\frac{e^{3x+1}}{3x+1} + C$`,
            ],
            answerIndex: 0,
            explanation: r`$k = 3$: $\frac{1}{3}e^{3x} + C$. Tekshiruv: $\left(\frac{1}{3}e^{3x}\right)' = e^{3x}$.`,
          },
        },
      ],
    },
    /* 5. newton (theorem) */
    {
      materialLatex: r`\begin{definition}
$[a; b]$ kesmada uzluksiz $f(x) \ge 0$ funksiya grafigi, $Ox$ o'qi va $x = a$, $x = b$ to'g'ri chiziqlar bilan chegaralangan figura \textbf{egri chiziqli trapetsiya} deyiladi.
\end{definition}
\begin{theorem}[Nyuton–Leybnits formulasi]
$f$ funksiya $[a; b]$ da uzluksiz va $F$ — uning boshlang'ichi bo'lsa,
\[ \int_a^b f(x)\,dx = F(x)\Big|_a^b = F(b) - F(a). \]
$f \ge 0$ bo'lsa, egri chiziqli trapetsiya yuzi $S = \int_a^b f(x)\,dx$.
\end{theorem}
\begin{remark}
Formula $C$ ga bog'liq emas: $(F(b) + C) - (F(a) + C) = F(b) - F(a)$.
\end{remark}
\begin{example}
$\int_0^2 (3x^2 - 2x)\,dx = (x^3 - x^2)\Big|_0^2 = (8 - 4) - 0 = 4$.
\end{example}
\begin{example}
$y = x^2$, $Ox$ o'qi va $x = 2$ bilan chegaralangan yuz: $S = \int_0^2 x^2\,dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3}$.
\end{example}`,
      steps: [
        {
          say: r`Endi darsning asosiy teoremasi — Nyuton–Leybnits formulasi. Funksiyadan $a$ dan $b$ gacha olingan aniq integral boshlang'ich funksiyaning $b$ dagi va $a$ dagi qiymatlari ayirmasiga teng. Tezlik misolida ko'rganimiz aynan shu edi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Nyuton–Leybnits formulasi', color: BLUE },
            { type: 'formula', latex: r`\int_a^b f(x)\,dx = F(x)\Big|_a^b = F(b) - F(a)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$C$ qisqarib ketadi: $(F(b) + C) - (F(a) + C)$` },
          ],
        },
        {
          say: r`Hisoblaymiz: $3x^2 - 2x$ ning boshlang'ichi $x^3 - x^2$. Yuqori chegara ikkini qo'yamiz: sakkiz minus to'rt, to'rt. Pastki chegara nolda nol. Demak integral to'rtga teng. Tartibga e'tibor bering: avval yuqori chegara, keyin pastki.`,
          board: [
            { type: 'write', text: r`$\int_0^2 (3x^2 - 2x)\,dx = (x^3 - x^2)\Big|_0^2$` },
            { type: 'write', text: r`$= (8 - 4) - (0 - 0) = 4$`, color: GREEN },
          ],
          check: {
            question: r`$\int_1^2 2x\,dx$ nimaga teng?`,
            choices: ['$3$', '$2$', '$4$', '$1$'],
            answerIndex: 0,
            explanation: r`$x^2 \Big|_1^2 = 4 - 1 = 3$.`,
          },
        },
        {
          say: r`Geometrik ma'nosi: funksiya musbat bo'lsa, integral grafik ostidagi egri chiziqli trapetsiya yuziga teng. $y = x^2$ parabola, $Ox$ o'qi va $x = 2$ to'g'ri chiziq bilan chegaralangan figurani qarang. Uning yuzi $\frac{x^3}{3}$ ning ikki va noldagi qiymatlari ayirmasi, ya'ni sakkizdan uch.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$S = \int_0^2 x^2\,dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3}$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [2, 0], to: [2, 4] },
            ...hatch([0.5, 0.8, 1.1, 1.4, 1.7], zero, (x) => x * x),
          ],
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}
$y = f(x)$ va $y = g(x)$ grafiklari bilan chegaralangan figura yuzi:
\begin{enumerate}
\item $f(x) = g(x)$ tenglamadan kesishish nuqtalari $a$ va $b$ ni topamiz;
\item $[a; b]$ da qaysi grafik yuqorida ekanini aniqlaymiz (oraliqdagi bitta nuqtada solishtirish yetarli);
\item $S = \int_a^b \big(f(x) - g(x)\big)\,dx$, bunda $f \ge g$.
\end{enumerate}
\end{rule}
\begin{example}
$y = x^2$ va $y = 2x$: $x^2 = 2x \Rightarrow x = 0,\ x = 2$. $x = 1$ da $2x = 2 > 1 = x^2$, demak to'g'ri chiziq yuqorida.
\[ S = \int_0^2 (2x - x^2)\,dx = \left(x^2 - \frac{x^3}{3}\right)\Big|_0^2 = 4 - \frac{8}{3} = \frac{4}{3}. \]
\end{example}`,
      steps: [
        {
          say: r`Ikki chiziq orasidagi yuz uchun algoritm. Birinchi — kesishish nuqtalarini topamiz, ular integral chegaralari bo'ladi. Ikkinchi — qaysi grafik yuqorida ekanini aniqlaymiz. Uchinchi — yuqoridagidan pastdagini ayirib, integrallaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f(x) = g(x)$ — chegaralar $a$, $b$`, color: BLUE },
            { type: 'write', text: '2) qaysi grafik yuqorida?', color: BLUE },
            {
              type: 'formula',
              latex: r`3)\ \ S = \int_a^b \big(f(x) - g(x)\big)\,dx, \ \ f \ge g`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: $y = x^2$ va $y = 2x$. Tenglashtiramiz: $x = 0$ va $x = 2$. Orada, masalan birda, to'g'ri chiziq ikki, parabola esa bir — to'g'ri chiziq yuqorida. Integral: to'rt minus sakkizdan uch, ya'ni uchdan to'rt.`,
          board: [
            { type: 'write', text: r`$x^2 = 2x \Rightarrow x = 0,\ x = 2$` },
            {
              type: 'write',
              text: r`$S = \int_0^2 (2x - x^2)\,dx = 4 - \frac{8}{3} = \frac{4}{3}$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '2*x', color: RED },
            ...hatch(
              [0.4, 0.8, 1.2, 1.6],
              (x) => x * x,
              (x) => 2 * x,
            ),
          ],
          check: {
            question: r`$y = x^2$ va $y = 2x$ grafiklari qaysi nuqtalarda kesishadi?`,
            choices: [r`$(0; 0)$ va $(2; 4)$`, r`$(0; 0)$ va $(1; 2)$`, r`$(2; 4)$ va $(4; 8)$`],
            answerIndex: 0,
            explanation: r`$x^2 = 2x \Rightarrow x(x - 2) = 0$, $x = 0$ yoki $x = 2$; $y = 0$ va $y = 4$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Hisoblang: $\int_1^3 (2x + 1)\,dx$.
\end{example}
\begin{solution}
$(x^2 + x)\Big|_1^3 = (9 + 3) - (1 + 1) = 10$.
\end{solution}
\begin{example}
Hisoblang: $\int_0^{\pi} \sin x\,dx$.
\end{example}
\begin{solution}
$-\cos x\Big|_0^{\pi} = -\cos \pi + \cos 0 = 1 + 1 = 2$.
\end{solution}
\begin{example}
$y = 4 - x^2$ parabola va $Ox$ o'qi bilan chegaralangan figura yuzini toping.
\end{example}
\begin{solution}
$4 - x^2 = 0 \Rightarrow x = \pm 2$; $[-2; 2]$ da $4 - x^2 \ge 0$.
\[ S = \int_{-2}^{2} (4 - x^2)\,dx = \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2} = \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) = \frac{32}{3}. \]
\end{solution}
\begin{example}[imtihon darajasi]
$y = x^2$ va $y = x + 2$ chiziqlar bilan chegaralangan figura yuzini toping.
\end{example}
\begin{solution}
$x^2 = x + 2 \Rightarrow x^2 - x - 2 = 0 \Rightarrow x = -1,\ x = 2$. $x = 0$ da $x + 2 = 2 > 0$, to'g'ri chiziq yuqorida.
\[ S = \int_{-1}^{2} (x + 2 - x^2)\,dx = \left(\frac{x^2}{2} + 2x - \frac{x^3}{3}\right)\Big|_{-1}^{2} = \frac{10}{3} - \left(-\frac{7}{6}\right) = \frac{9}{2}. \]
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: $2x + 1$ ning boshlang'ichi $x^2 + x$. Uchda o'n ikki, birda ikki. Ayirma — o'n. Har doim avval boshlang'ichni yozing, keyin chegaralarni qo'ying.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\int_1^3 (2x + 1)\,dx = (x^2 + x)\Big|_1^3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 12 - 2 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi trigonometrik: sinusning boshlang'ichi minus kosinus. $\pi$ da minus kosinus pi — bu bir, nolda minus bir. Bir minus minus bir — ikki. Demak sinusoidaning bitta "do'ngligi" ostidagi yuz roppa-rosa ikkiga teng.`,
          board: [
            {
              type: 'write',
              text: r`2) $\int_0^{\pi} \sin x\,dx = -\cos x\Big|_0^{\pi}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= -\cos \pi + \cos 0 = 1 + 1 = 2$`, color: GREEN },
          ],
          check: {
            question: r`$\int_0^{\pi/2} \cos x\,dx$ nimaga teng?`,
            choices: ['$1$', '$0$', '$-1$', r`$\frac{\pi}{2}$`],
            answerIndex: 0,
            explanation: r`$\sin x \Big|_0^{\pi/2} = \sin\frac{\pi}{2} - \sin 0 = 1$.`,
          },
        },
        {
          say: r`Uchinchisi: $y = 4 - x^2$ parabola va $Ox$ o'qi. Avval chegaralarni topamiz: parabola o'qni minus ikki va ikkida kesadi, orada u o'qdan yuqorida. Boshlang'ich $4x - \frac{x^3}{3}$. Hisoblasak, uchdan o'ttiz ikki chiqadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $y = 4 - x^2$, $\ 4 - x^2 = 0 \Rightarrow x = \pm 2$`,
              color: BLUE,
            },
            { type: 'write', text: r`$S = \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2}$` },
            {
              type: 'write',
              text: r`$= \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) = \frac{32}{3}$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'plot', expr: '4 - x^2', color: BLUE },
            ...hatch([-1.5, -1, -0.5, 0, 0.5, 1, 1.5], zero, (x) => 4 - x * x),
          ],
        },
        {
          say: r`Endi imtihon darajasi: $y = x^2$ va $y = x + 2$ orasidagi yuz. Tenglashtiramiz: $x^2 - x - 2 = 0$, ildizlar minus bir va ikki. Nolda to'g'ri chiziq ikki, parabola nol — to'g'ri chiziq yuqorida. Rasmda bu figura shtrixlangan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $y = x^2$, $\ y = x + 2$`, color: BLUE },
            { type: 'write', text: r`$x^2 - x - 2 = 0 \Rightarrow x = -1,\ x = 2$` },
            { type: 'write', text: r`$S = \int_{-1}^{2} (x + 2 - x^2)\,dx$` },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: 'x + 2', color: RED },
            ...hatch(
              [-0.5, 0, 0.5, 1, 1.5],
              (x) => x * x,
              (x) => x + 2,
            ),
          ],
        },
        {
          say: r`Boshlang'ich: $\frac{x^2}{2} + 2x - \frac{x^3}{3}$. Ikkida: ikki qo'shuv to'rt minus sakkizdan uch — uchdan o'n. Minus birda: yarim minus ikki qo'shuv uchdan bir — oltidan minus yetti. Ayirma oltidan yigirma yetti, ya'ni to'rt yarim.`,
          board: [
            { type: 'write', text: r`$F(x) = \frac{x^2}{2} + 2x - \frac{x^3}{3}$` },
            { type: 'write', text: r`$F(2) = 2 + 4 - \frac{8}{3} = \frac{10}{3}$` },
            { type: 'write', text: r`$F(-1) = \frac{1}{2} - 2 + \frac{1}{3} = -\frac{7}{6}$` },
            {
              type: 'write',
              text: r`$S = \frac{10}{3} + \frac{7}{6} = \frac{27}{6} = \frac{9}{2}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$a > 0$ bo'lsa, $\int_0^a 2x\,dx = 9$ tenglikdan $a$ ni toping.`,
            choices: ['$3$', '$9$', r`$\pm 3$`, r`$\frac{9}{2}$`],
            answerIndex: 0,
            explanation: r`$x^2 \Big|_0^a = a^2 = 9$, $a > 0$ bo'lgani uchun $a = 3$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Chegaralar tartibini almashtirish: $F(a) - F(b)$ olish. Masalan, $\int_1^3 2x\,dx = 9 - 1 = 8$, $1 - 9 = -8$ emas. Umuman $\int_b^a f\,dx = -\int_a^b f\,dx$.
\end{remark}
\begin{remark}[2-xato]
Chiziqli argumentda $\frac{1}{k}$ ni unutish: $\int \cos 2x\,dx \ne \sin 2x + C$. Tekshiruv: $(\sin 2x)' = 2\cos 2x$. To'g'risi: $\frac{1}{2}\sin 2x + C$.
\end{remark}
\begin{remark}[3-xato]
Grafik $Ox$ o'qidan pastda bo'lsa, integral manfiy chiqadi, yuz esa musbat. Masalan, $\int_{-2}^{2} (x^2 - 4)\,dx = -\frac{32}{3}$, figura yuzi esa $S = \frac{32}{3}$. Yuz hisoblashda doim "yuqoridagi minus pastdagi" olinadi: bu yerda $S = \int_{-2}^{2} \big(0 - (x^2 - 4)\big)\,dx$.
\end{remark}`,
      steps: [
        {
          say: r`Tipik xatolar. Birinchisi — chegaralarni almashtirib yuborish. Nyuton–Leybnits formulasida doim yuqori chegaradagi qiymatdan pastkisini ayiramiz. $\int_1^3 2x\,dx$ — to'qqiz minus bir, sakkiz; minus sakkiz emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\int_1^3 2x\,dx = 1 - 9 = -8$ ✗`, color: RED },
            { type: 'write', text: r`$\int_1^3 2x\,dx = 9 - 1 = 8$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — chiziqli argumentda $k$ ga bo'lishni unutish. $\cos 2x$ ning boshlang'ichini $\sin 2x$ deb yozishadi. Hosila olib tekshiring: $2\cos 2x$ chiqadi, ikki marta ko'p! Shuning uchun yarimga ko'paytiramiz.`,
          board: [
            { type: 'write', text: r`$\int \cos 2x\,dx = \sin 2x + C$ ✗`, color: RED },
            { type: 'write', text: r`$(\sin 2x)' = 2\cos 2x \ne \cos 2x$` },
            { type: 'write', text: r`$\int \cos 2x\,dx = \frac{1}{2}\sin 2x + C$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato yashirin: grafik o'qdan pastda bo'lsa, integral manfiy chiqadi. $y = x^2 - 4$ uchun minus ikkidan ikkigacha integral uchdan minus o'ttiz ikki. Lekin yuz manfiy bo'lolmaydi! Bu yerda yuqoridagi chiziq — $Ox$ o'qi, ya'ni $y = 0$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\int_{-2}^{2} (x^2 - 4)\,dx = -\frac{32}{3}$`, color: RED },
            {
              type: 'write',
              text: r`$S = \int_{-2}^{2} \big(0 - (x^2 - 4)\big)\,dx = \frac{32}{3}$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4', color: BLUE },
            ...hatch([-1.5, -1, -0.5, 0, 0.5, 1, 1.5], (x) => x * x - 4, zero),
          ],
          check: {
            question: r`$y = x^2 - 1$ va $Ox$ o'qi bilan chegaralangan figura yuzi qancha?`,
            choices: [r`$\frac{4}{3}$`, r`$-\frac{4}{3}$`, r`$\frac{2}{3}$`, '$0$'],
            answerIndex: 0,
            explanation: r`$[-1; 1]$ da grafik o'qdan pastda: $S = \int_{-1}^{1} (1 - x^2)\,dx = \left(x - \frac{x^3}{3}\right)\Big|_{-1}^{1} = \frac{2}{3} + \frac{2}{3} = \frac{4}{3}$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $F'(x) = f(x)$ — $F$ boshlang'ich funksiya; $\int f(x)\,dx = F(x) + C$.
\item $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$ ($n \ne -1$), $\int f(kx + b)\,dx = \frac{1}{k}F(kx + b) + C$.
\item Nyuton–Leybnits: $\int_a^b f(x)\,dx = F(b) - F(a)$.
\item Yuz: $S = \int_a^b \big(f(x) - g(x)\big)\,dx$, $f \ge g$; chegaralar — kesishish nuqtalari.
\end{itemize}
\textbf{Keyingi mavzular:} aylanma jismlar hajmi, integralning fizikadagi tatbiqlari (ish, yo'l).`,
      steps: [
        {
          say: r`Xulosa. Boshlang'ich funksiya — hosilaga teskari amal natijasi, barcha boshlang'ichlar bir-biridan o'zgarmasga farq qiladi. Aniq integral Nyuton–Leybnits formulasi bilan hisoblanadi: boshlang'ichning yuqori va pastki chegaradagi qiymatlari ayirmasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`F' = f, \quad \int f(x)\,dx = F(x) + C` },
            { type: 'formula', latex: r`\int_a^b f(x)\,dx = F(b) - F(a)` },
            { type: 'write', text: r`$S = \int_a^b (f - g)\,dx$, $\ f \ge g$` },
          ],
        },
        {
          say: r`Yuz hisoblashda uchta qadamni yodda tuting: kesishish nuqtalari, qaysi grafik yuqorida, keyin integral. Integral fizikada ham kerak: tezlikdan yo'lni, kuchdan ishni topamiz. Keyingi darslarda jismlar hajmini o'rganamiz. Omad!`,
          board: [
            { type: 'write', text: 'Chegaralar → yuqoridagi − pastdagi → integral', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Keyin: jismlar va ularning hajmi', color: GRAY },
          ],
        },
      ],
    },
  ],
};
