import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Birlik aylana doskada radiusi 4 katak bo'lib chiziladi (1 birlik = 4 katak). */
const U = 4;
const round = (x: number) => Math.round(x * 100) / 100;

/** Milliy sertifikat. Trigonometriya, logarifm, analiz bloki — imtihonga tayyorlov oltin darsi. */
export const lesson: GoldenLesson = {
  topicId: 'ms-s3-analysis',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Trigonometriya, logarifm, hosila va integral: imtihon topshiriqlari',
    objectives: [
      'Asosiy trigonometrik ayniyat va choraklar ishorasi bilan qiymatlarni topa oladi, trigonometrik tenglamalarning berilgan oraliqdagi ildizlarini sanay oladi',
      "Ko'rsatkichli va logarifmik tenglama va tengsizliklarni aniqlanish sohasini hisobga olib yecha oladi",
      'Urinma tenglamasini tuza oladi, kesmada funksiyaning eng katta va eng kichik qiymatini topa oladi',
      "Boshlang'ich funksiya va aniq integral yordamida yuzani hisoblay oladi",
      "Variantlarni o'rniga qo'yish va baholash bilan yopiq topshiriqlarni tez tekshira oladi",
    ],
    prerequisites: [
      'Trigonometrik funksiyalar va birlik aylana',
      'Daraja va logarifm xossalari',
      'Kvadrat tenglamalar',
      'Hosila va integral jadvali',
    ],
    durationMin: 45,
    segments: [
      {
        id: 'exam',
        kind: 'connect',
        title: 'Bu blok imtihonda',
        goal: '10–11-sinf analiz topshiriqlari testning qaysi qismida kelishini va ular eng qimmat ekanini bilish',
        keyPoints: [
          '10–11-sinf materiali: yopiq ≈ 27–35 va ochiq ≈ 41–45 topshiriqlar',
          "To'rt tur: trigonometriya, ko'rsatkichli/logarifmik, hosila, integral",
          "Bu topshiriqlarga ko'proq vaqt (4–6 daqiqa) ajratiladi",
        ],
        exampleIdeas: ['8^(2/3) + log_2 8 = 7'],
      },
      {
        id: 'trig',
        kind: 'method',
        title: '1-tur: trigonometrik qiymatlar va tenglamalar',
        goal: 'Ayniyat va chorak ishorasidan foydalanish, tenglamaning oraliqdagi ildizlarini birlik aylanada sanash',
        keyPoints: [
          r`$\sin^2\alpha + \cos^2\alpha = 1$ va chorak ishorasi`,
          r`$\cos x = a \Rightarrow x = \pm\arccos a + 2\pi n$; $\sin x = a \Rightarrow x = (-1)^n \arcsin a + \pi n$`,
          r`Kvadrat tenglamaga keltirish: $t = \sin x$, $|t| \le 1$`,
          'Oraliqdagi ildizlar — birlik aylanada',
        ],
        exampleIdeas: [
          'sin α = 3/5, α II chorakda → cos α = −4/5, tg α = −3/4',
          '2cos x − 1 = 0 → x = ±π/3 + 2πn',
          '2sin²x + sin x − 1 = 0 ning [0; 2π] dagi ildizlari: 3 ta',
        ],
      },
      {
        id: 'logexp',
        kind: 'method',
        title: "2-tur: ko'rsatkichli va logarifmik tenglamalar",
        goal: "Yangi o'zgaruvchi, aniqlanish sohasi va asos 1 dan kichik bo'lgan tengsizlikni to'g'ri yechish",
        keyPoints: [
          "$a^{2x}$ va $a^x$ — yangi o'zgaruvchi $t = a^x > 0$",
          'Logarifmik tenglama: AS → yechish → tekshirish',
          "Tengsizlikda $0 < a < 1$ bo'lsa, belgi almashadi",
        ],
        exampleIdeas: [
          "9^x − 4·3^x + 3 = 0 → x = 0; 1, ildizlar yig'indisi 1",
          'lg x + lg(x − 9) = 1 → x = 10',
          'log_{1/2}(x − 2) > −1 → 2 < x < 4',
        ],
      },
      {
        id: 'derivative',
        kind: 'method',
        title: '3-tur: hosila — urinma va eng katta qiymat',
        goal: "Urinma tenglamasi va kesmadagi eng katta/eng kichik qiymat algoritmini qo'llash",
        keyPoints: [
          "$y = f(x_0) + f'(x_0)(x - x_0)$, $k = f'(x_0)$",
          'Kesmada: kritik nuqtalar va uchlardagi qiymatlarni solishtirish',
          'Ekstremum nuqtasi ($x$) va ekstremum qiymati ($y$) — har xil narsa',
        ],
        exampleIdeas: [
          'f(x) = x² − 3x, x₀ = 1 → y = −x − 1',
          'f(x) = x³ − 3x² + 4, [−1; 3]: max 4, min 0',
          'f(x) = x³ − 12x: maksimum nuqtasi x = −2',
        ],
      },
      {
        id: 'integral',
        kind: 'method',
        title: "4-tur: boshlang'ich funksiya va integral",
        goal: "Shart bo'yicha boshlang'ich funksiyani topish va Nyuton–Leybnits formulasini qo'llash",
        keyPoints: [
          r`$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$`,
          'Nuqta berilsa — $C$ topiladi',
          r`$\int_a^b f(x)\,dx = F(b) - F(a)$`,
        ],
        exampleIdeas: ['f(x) = 2x + 1, F(1) = 5 → F(x) = x² + x + 3', '∫₀³ x² dx = 9'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Imtihonning eng qiyin topshiriqlari',
        goal: 'Bir necha mavzu birlashgan ochiq topshiriqlarni yechish',
        keyPoints: [
          r`$a\sin x + b\cos x$ ning eng katta qiymati $\sqrt{a^2 + b^2}$`,
          "Harakat: $v = s'$, $a = v'$",
          'Ikki chiziq orasidagi yuza',
        ],
        exampleIdeas: [
          'max(3 sin x + 4 cos x) = 5',
          's(t) = t³ − 6t² + 9t: v = 0 da t = 1; 3; a(3) = 6',
          'y = x² va y = 4 orasidagi yuza 32/3',
        ],
      },
      {
        id: 'tricks',
        kind: 'method',
        title: "Vaqtni tejash: variantni qo'yish va baholash",
        goal: "Yopiq topshiriqlarda to'liq yechmasdan to'g'ri variantni topish",
        keyPoints: [
          "Variantni tenglamaga qo'yish ko'pincha yechishdan tez",
          r`Baholash: $27 < 50 < 81 \Rightarrow 3 < \log_3 50 < 4$`,
          'Burchak qaysi chorakda — ishora shundan',
        ],
        exampleIdeas: ['log_3(x + 1) = 2: variant 8 → log_3 9 = 2', 'log_3 50 ∈ (3; 4)'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Analiz topshiriqlaridagi eng qimmatga tushadigan xatolarni ko'rish",
        keyPoints: [
          r`$\cos x = \frac{1}{2}$ da $-\frac{\pi}{3}$ va davrni yo'qotish`,
          "Asos 1 dan kichik bo'lganda tengsizlik belgisini almashtirmaslik",
          "$f'(x_0) = 0$ — har doim ham ekstremum emas; kesma uchlarini unutish",
        ],
        exampleIdeas: ['log_{1/2}(x − 2) > −1 → x > 4 (xato)', "y = x³: f′(0) = 0, ekstremum yo'q"],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va keyingi mashqlar',
        goal: 'Blokning asosiy algoritmlarini jamlash va mashq rejasini berish',
        keyPoints: [
          r`Trigonometrik tenglamalarda ildizlarni birlik aylanada sanaymiz va davrni hamda $\pm$ ni yo'qotmaymiz.`,
          "Logarifmik tenglama va tengsizliklarda avval aniqlanish sohasini yozamiz, asos $0 < a < 1$ bo'lsa esa tengsizlik belgisini almashtiramiz.",
          'Kesmadagi eng katta va eng kichik qiymat kritik nuqtalar va kesma uchlaridagi qiymatlarni solishtirib topiladi, yuza esa Nyuton–Leybnits formulasi bilan hisoblanadi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect — bu blok imtihonda */
    {
      materialLatex: r`Milliy sertifikat testining oxirgi qismlari 10--11-sinf materialidan tuziladi: taxminan yopiq $27$--$35$ va ochiq $41$--$45$ topshiriqlar. Bu topshiriqlar eng murakkab, shuning uchun ularga bittasiga $4$--$6$ daqiqa ajratish rejalashtiriladi.
\begin{remark}
Format rasmiy spetsifikatsiyaga yaqinlashtirilgan. Analiz bo'limida eng ko'p uchraydigan to'rt tur: trigonometrik qiymat va tenglamalar; ko'rsatkichli va logarifmik tenglama/tengsizliklar; hosila (urinma, eng katta qiymat, harakat); boshlang'ich funksiya va integral (yuza).
\end{remark}
\begin{example}
Hisoblang: $8^{2/3} + \log_2 8$.
\end{example}
\begin{solution}
$8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 4$, $\log_2 8 = 3$; jami $7$.
\end{solution}`,
      steps: [
        {
          say: r`Salom! Bugun imtihonning eng qimmat qismi — 10–11-sinf analiz topshiriqlari bilan ishlaymiz. Ular testning oxirida keladi va eng murakkab, lekin har biri bir xil algoritm bilan yechiladi. Bugun to'rt turni ko'rib chiqamiz.`,
          board: [
            { type: 'write', text: '10–11-sinf: yopiq ≈ 27–35, ochiq ≈ 41–45', color: BLUE },
            { type: 'write', text: '1) Trigonometriya' },
            { type: 'write', text: "2) Ko'rsatkichli va logarifmik" },
            { type: 'write', text: '3) Hosila: urinma, eng katta qiymat' },
            { type: 'write', text: '4) Integral: yuza' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu topshiriqlarga bittasiga 4–6 daqiqa ajratamiz, chunki oldingi oson topshiriqlarda vaqt tejaladi. Qizdirib olamiz: sakkizning uchdan ikki darajasi va ikki asosli logarifm sakkiz. Daraja va logarifm — butun blokning poydevori.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Har biriga 4–6 daqiqa', color: RED },
            { type: 'write', text: r`$8^{2/3} + \log_2 8 = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`$8^{2/3} + \log_2 8$ nimaga teng?`,
            choices: ['$7$', r`$\frac{19}{3}$`, '$5$', '$12$'],
            answerIndex: 0,
            explanation: r`$8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$, $\log_2 8 = 3$, jami $7$.`,
          },
        },
      ],
    },
    /* 2. trig */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item $\sin^2\alpha + \cos^2\alpha = 1$; ishorani chorakdan aniqlaymiz.
\item $\cos x = a$ ($|a| \le 1$): $x = \pm\arccos a + 2\pi n$; $\sin x = a$: $x = (-1)^n \arcsin a + \pi n$; $\operatorname{tg} x = a$: $x = \operatorname{arctg} a + \pi n$, $n \in \mathbb{Z}$.
\item $\sin x$ yoki $\cos x$ ga nisbatan kvadrat tenglama: $t = \sin x$, $-1 \le t \le 1$.
\item Oraliqdagi ildizlarni birlik aylanada belgilab sanaymiz.
\end{enumerate}
\end{rule}
\begin{example}
$\sin\alpha = \frac{3}{5}$, $\frac{\pi}{2} < \alpha < \pi$. $\cos\alpha$ va $\operatorname{tg}\alpha$ ni toping.
\end{example}
\begin{solution}
$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$. II chorakda $\cos\alpha < 0$: $\cos\alpha = -\frac{4}{5}$, $\operatorname{tg}\alpha = \frac{3/5}{-4/5} = -\frac{3}{4}$.
\end{solution}
\begin{example}[imtihon darajasi]
$2\sin^2 x + \sin x - 1 = 0$ tenglamaning $[0; 2\pi]$ kesmadagi ildizlari nechta?
\end{example}
\begin{solution}
$t = \sin x$: $2t^2 + t - 1 = 0$, $(2t - 1)(t + 1) = 0$, $t = \frac{1}{2}$ yoki $t = -1$. $\sin x = \frac{1}{2}$: $x = \frac{\pi}{6}$, $\frac{5\pi}{6}$; $\sin x = -1$: $x = \frac{3\pi}{2}$. Jami $3$ ta ildiz.
\end{solution}`,
      steps: [
        {
          say: r`Birinchi tur — trigonometrik qiymat. $\sin\alpha = \frac{3}{5}$, burchak ikkinchi chorakda. Asosiy ayniyatdan kosinus kvadrati $\frac{16}{25}$. Endi diqqat: ikkinchi chorakda kosinus manfiy! Demak $-\frac{4}{5}$, tangens esa $-\frac{3}{4}$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin\alpha = \frac{3}{5}$, $\ \frac{\pi}{2} < \alpha < \pi$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$` },
            {
              type: 'write',
              text: r`II chorak: $\cos\alpha < 0 \Rightarrow \cos\alpha = -\frac{4}{5}$`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\operatorname{tg}\alpha = \frac{3/5}{-4/5} = -\frac{3}{4}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$\cos\alpha = -\frac{5}{13}$, $\pi < \alpha < \frac{3\pi}{2}$. $\sin\alpha$ ni toping.`,
            choices: [
              r`$-\frac{12}{13}$`,
              r`$\frac{12}{13}$`,
              r`$-\frac{8}{13}$`,
              r`$\frac{5}{12}$`,
            ],
            answerIndex: 0,
            explanation: r`$\sin^2\alpha = 1 - \frac{25}{169} = \frac{144}{169}$. III chorakda sinus manfiy: $\sin\alpha = -\frac{12}{13}$.`,
          },
        },
        {
          say: r`Endi eng sodda tenglamalar formulalari. Kosinusda plyus-minus va davr ikki pi, sinusda $(-1)^n$ va davr pi. Masalan, $2\cos x - 1 = 0$: kosinus yarimga teng, demak $x = \pm\frac{\pi}{3} + 2\pi n$. Plyus-minusni unutish — eng ko'p uchraydigan xato.`,
          board: [
            { type: 'formula', latex: r`\cos x = a \Rightarrow x = \pm\arccos a + 2\pi n` },
            { type: 'formula', latex: r`\sin x = a \Rightarrow x = (-1)^n \arcsin a + \pi n` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$2\cos x = 1 \Rightarrow x = \pm\frac{\pi}{3} + 2\pi n$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Imtihon darajasi: $2\sin^2 x + \sin x - 1 = 0$ ning $[0; 2\pi]$ dagi ildizlari soni. $t = \sin x$ — kvadrat tenglama, ildizlar yarim va minus bir. Birlik aylanaga qarang: $y = \frac{1}{2}$ chizig'i aylanani ikki nuqtada kesadi, $-1$ esa eng pastki nuqta. Jami nechta?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$t = \sin x$: $(2t - 1)(t + 1) = 0$`, color: BLUE },
            { type: 'circle', center: [0, -1], r: U },
            { type: 'line', from: [-5, -1], to: [5, -1], color: GRAY },
            { type: 'line', from: [0, -5.5], to: [0, 3.5], color: GRAY },
            { type: 'line', from: [-5, 1], to: [5, 1], color: RED },
            { type: 'point', at: [round(U * Math.cos(Math.PI / 6)), 1], label: 'π/6' },
            { type: 'point', at: [-round(U * Math.cos(Math.PI / 6)), 1], label: '5π/6' },
            { type: 'point', at: [0, -1 - U], label: '3π/2' },
          ],
          check: {
            question: r`$2\sin^2 x + \sin x - 1 = 0$ tenglamaning $[0; 2\pi]$ dagi ildizlari nechta?`,
            choices: ['$3$', '$2$', '$4$', '$1$'],
            answerIndex: 0,
            explanation: r`$\sin x = \frac{1}{2}$: $\frac{\pi}{6}$ va $\frac{5\pi}{6}$; $\sin x = -1$: $\frac{3\pi}{2}$. Jami $3$ ta.`,
          },
        },
      ],
    },
    /* 3. logexp */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item $a^{2x}$ va $a^x$ qatnashsa: $t = a^x > 0$, kvadrat tenglama; manfiy $t$ tashlanadi.
\item Logarifmik tenglama: avval AS (logarifm ostidagi ifodalar musbat), so'ng xossalar, oxirida tekshirish.
\item $\log_a f(x) > \log_a g(x)$: $a > 1$ da $f(x) > g(x)$; $0 < a < 1$ da \textbf{belgi almashadi}: $f(x) < g(x)$. AS ham yoziladi.
\end{enumerate}
\end{rule}
\begin{example}
$9^x - 4 \cdot 3^x + 3 = 0$.
\end{example}
\begin{solution}
$t = 3^x > 0$: $t^2 - 4t + 3 = 0$, $t = 1$ yoki $t = 3$. Demak $x = 0$ yoki $x = 1$; ildizlar yig'indisi $1$.
\end{solution}
\begin{example}
$\lg x + \lg(x - 9) = 1$.
\end{example}
\begin{solution}
AS: $x > 9$. $\lg\big(x(x - 9)\big) = \lg 10$, $x^2 - 9x - 10 = 0$, $(x - 10)(x + 1) = 0$. $x = -1$ AS ga kirmaydi. Javob: $x = 10$.
\end{solution}
\begin{example}
$\log_{1/2}(x - 2) > -1$.
\end{example}
\begin{solution}
AS: $x > 2$. $-1 = \log_{1/2} 2$. Asos $\frac{1}{2} < 1$, belgi almashadi: $x - 2 < 2$, $x < 4$. Javob: $(2; 4)$.
\end{solution}`,
      steps: [
        {
          say: r`Ikkinchi tur — ko'rsatkichli tenglama. $9^x$ — bu $3^x$ ning kvadrati. Yangi o'zgaruvchi $t = 3^x$, va u doim musbat. Kvadrat tenglamaning ildizlari bir va uch, ikkalasi musbat. Demak $x = 0$ va $x = 1$, imtihon esa ko'pincha ildizlar yig'indisini so'raydi — bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$9^x - 4 \cdot 3^x + 3 = 0$`, color: BLUE },
            { type: 'write', text: r`$t = 3^x > 0$: $t^2 - 4t + 3 = 0$` },
            { type: 'write', text: r`$t = 1 \Rightarrow x = 0$; $\ t = 3 \Rightarrow x = 1$` },
            { type: 'write', text: r`Ildizlar yig'indisi: $0 + 1 = 1$`, color: GREEN },
          ],
        },
        {
          say: r`Logarifmik tenglama: $\lg x + \lg(x - 9) = 1$. Birinchi qator — doim aniqlanish sohasi: $x > 9$. Logarifmlarni birlashtiramiz, bir esa $\lg 10$. Ildizlar o'n va minus bir; minus bir sohaga kirmaydi. Javob — o'n.`,
          board: [
            { type: 'write', text: r`$\lg x + \lg(x - 9) = 1$`, color: BLUE },
            { type: 'write', text: r`AS: $x > 9$`, color: RED },
            { type: 'write', text: r`$x(x - 9) = 10 \Rightarrow (x - 10)(x + 1) = 0$` },
            { type: 'write', text: r`$x = -1$ — begona; javob: $x = 10$`, color: GREEN },
          ],
        },
        {
          say: r`Endi tengsizlik — bu yerda imtihon tuzog'i bor. $\log_{1/2}(x - 2) > -1$. Minus birni $\log_{1/2} 2$ deb yozamiz. Asos yarim, ya'ni birdan kichik — funksiya kamayuvchi, shuning uchun belgi almashadi! AS bilan birga: $2 < x < 4$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\log_{1/2}(x - 2) > -1$; AS: $x > 2$`, color: BLUE },
            { type: 'write', text: r`$\log_{1/2}(x - 2) > \log_{1/2} 2$` },
            { type: 'write', text: r`$0 < \frac{1}{2} < 1$: belgi almashadi!`, color: RED },
            {
              type: 'write',
              text: r`$x - 2 < 2 \Rightarrow x < 4$; javob: $(2; 4)$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$\log_{1/3}(x - 1) \ge -2$ tengsizlikning nechta butun yechimi bor?`,
            choices: ['$9$', '$10$', '$8$', "cheksiz ko'p"],
            answerIndex: 0,
            explanation: r`AS: $x > 1$. $-2 = \log_{1/3} 9$, asos $< 1$: $x - 1 \le 9$, $x \le 10$. Yechim $(1; 10]$, butun sonlar $2, 3, \ldots, 10$ — $9$ ta.`,
          },
        },
      ],
    },
    /* 4. derivative */
    {
      materialLatex: r`\begin{rule}[urinma]
$y = f(x)$ grafigiga $x_0$ nuqtada o'tkazilgan urinma: $y = f(x_0) + f'(x_0)(x - x_0)$. Urinmaning burchak koeffitsiyenti $k = f'(x_0) = \operatorname{tg}\alpha$.
\end{rule}
\begin{rule}[kesmadagi eng katta va eng kichik qiymat]
\begin{enumerate}
\item $f'(x)$ ni topib, $f'(x) = 0$ bo'ladigan kritik nuqtalarni aniqlaymiz;
\item kesmaga tegishli kritik nuqtalarda va kesma uchlarida $f$ ni hisoblaymiz;
\item eng kattasi va eng kichigini tanlaymiz.
\end{enumerate}
\end{rule}
\begin{example}
$f(x) = x^2 - 3x$ grafigiga $x_0 = 1$ nuqtada urinma tenglamasini yozing.
\end{example}
\begin{solution}
$f(1) = -2$, $f'(x) = 2x - 3$, $f'(1) = -1$. $y = -2 - (x - 1) = -x - 1$.
\end{solution}
\begin{example}
$f(x) = x^3 - 3x^2 + 4$ ning $[-1; 3]$ kesmadagi eng katta va eng kichik qiymatlari.
\end{example}
\begin{solution}
$f'(x) = 3x^2 - 6x = 3x(x - 2)$, kritik nuqtalar $0$ va $2$. $f(-1) = 0$, $f(0) = 4$, $f(2) = 0$, $f(3) = 4$. Eng katta qiymat $4$, eng kichigi $0$.
\end{solution}`,
      steps: [
        {
          say: r`Uchinchi tur — hosila. Urinma tenglamasini yodda tuting: funksiya qiymati qo'shuv hosila marta $x - x_0$. Misol: $f(x) = x^2 - 3x$, $x_0 = 1$. $f(1) = -2$, hosila $2x - 3$, birda minus bir. Urinma: $y = -x - 1$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`y = f(x_0) + f'(x_0)(x - x_0)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$f(x) = x^2 - 3x$, $\ x_0 = 1$`, color: BLUE },
            { type: 'write', text: r`$f(1) = -2$, $\ f'(x) = 2x - 3$, $\ f'(1) = -1$` },
            { type: 'write', text: r`$y = -2 - (x - 1) = -x - 1$`, color: GREEN },
          ],
          check: {
            question: r`$y = x^3$ grafigiga $x_0 = 2$ nuqtada o'tkazilgan urinmaning burchak koeffitsiyenti nechaga teng?`,
            choices: ['$12$', '$8$', '$6$', '$4$'],
            answerIndex: 0,
            explanation: r`$k = f'(x_0)$, $f'(x) = 3x^2$, $f'(2) = 12$. $8 = f(2)$ — funksiya qiymati, hosila emas.`,
          },
        },
        {
          say: r`Kesmadagi eng katta qiymat. $f(x) = x^3 - 3x^2 + 4$, kesma minus birdan uchgacha. Hosila $3x(x - 2)$, kritik nuqtalar nol va ikki. Endi to'rtta qiymat: kesma uchlari va kritik nuqtalar. Grafikka qarang: eng kattasi to'rt, eng kichigi nol.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f'(x) = 3x^2 - 6x = 3x(x - 2)$`, color: BLUE },
            { type: 'write', text: r`$f(-1) = 0$, $f(0) = 4$, $f(2) = 0$, $f(3) = 4$` },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 3*x^2 + 4', color: BLUE },
            { type: 'point', at: [0, 4], label: 'max' },
            { type: 'point', at: [2, 0], label: 'min' },
            { type: 'write', text: r`$\max = 4$, $\ \min = 0$`, color: GREEN },
          ],
        },
        {
          say: r`Diqqat: imtihonda «maksimum nuqtasi» va «maksimum qiymati» — har xil savollar! Nuqta — bu $x$, qiymat — bu $y$. $f(x) = x^3 - 12x$ uchun hosila ishorasini tekshiring: plyus, minus, plyus. Maksimum nuqtasi qaysi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f(x) = x^3 - 12x$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)$` },
            { type: 'write', text: r`$f'$: $\ + \ (-2) \ - \ (2) \ +$` },
            { type: 'write', text: 'Nuqta — $x$, qiymat — $y$!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`$f(x) = x^3 - 12x$ funksiyaning maksimum nuqtasini toping.`,
            choices: ['$-2$', '$2$', '$16$', '$0$'],
            answerIndex: 0,
            explanation: r`$f'$ ishorasi $-2$ dan o'tganda $+$ dan $-$ ga o'zgaradi — bu maksimum nuqtasi. $16 = f(-2)$ — maksimum qiymati, nuqta emas.`,
          },
        },
      ],
    },
    /* 5. integral */
    {
      materialLatex: r`\begin{property}
\[ \int x^n\,dx = \frac{x^{n+1}}{n+1} + C \ (n \ne -1), \qquad \int \cos x\,dx = \sin x + C, \qquad \int e^x\,dx = e^x + C. \]
\end{property}
\begin{rule}
Grafigi berilgan nuqtadan o'tuvchi boshlang'ich funksiya: umumiy ko'rinish $F(x) + C$ ga nuqtani qo'yib, $C$ topiladi. Aniq integral: $\int_a^b f(x)\,dx = F(b) - F(a)$ (Nyuton--Leybnits formulasi).
\end{rule}
\begin{example}
$f(x) = 2x + 1$ ning grafigi $(1; 5)$ nuqtadan o'tuvchi boshlang'ich funksiyasini toping.
\end{example}
\begin{solution}
$F(x) = x^2 + x + C$. $F(1) = 2 + C = 5$, $C = 3$. $F(x) = x^2 + x + 3$.
\end{solution}
\begin{example}
$\int_0^3 x^2\,dx = \frac{x^3}{3}\Big|_0^3 = 9 - 0 = 9$.
\end{example}`,
      steps: [
        {
          say: r`To'rtinchi tur — integral. Boshlang'ich funksiyada doim $+C$ bor, va nuqta berilsa, $C$ ni topamiz. $f(x) = 2x + 1$ uchun $F(x) = x^2 + x + C$. $(1; 5)$ nuqtani qo'yamiz: ikki qo'shuv $C$ beshga teng, demak $C = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C` },
            { type: 'write', text: r`$f(x) = 2x + 1$, $\ F(1) = 5$`, color: BLUE },
            { type: 'write', text: r`$F(x) = x^2 + x + C$; $\ 1 + 1 + C = 5$` },
            { type: 'write', text: r`$C = 3$: $\ F(x) = x^2 + x + 3$`, color: GREEN },
          ],
        },
        {
          say: r`Aniq integral — Nyuton–Leybnits formulasi: boshlang'ich funksiyaning yuqori chegaradagi qiymatidan quyi chegaradagi qiymatini ayiramiz. $\int_0^3 x^2\,dx$: $\frac{x^3}{3}$ uchda to'qqiz, nolda nol. Javob to'qqiz. Endi o'zingiz.`,
          board: [
            { type: 'formula', latex: r`\int_a^b f(x)\,dx = F(b) - F(a)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\int_0^3 x^2\,dx = \frac{27}{3} - 0 = 9$`, color: GREEN },
          ],
          check: {
            question: r`$\int_1^2 2x\,dx$ nimaga teng?`,
            choices: ['$3$', '$4$', '$2$', '$1$'],
            answerIndex: 0,
            explanation: r`$F(x) = x^2$: $F(2) - F(1) = 4 - 1 = 3$.`,
          },
        },
      ],
    },
    /* 6. examples — imtihon darajasi */
    {
      materialLatex: r`\begin{example}
$y = 3\sin x + 4\cos x$ funksiyaning eng katta qiymatini toping.
\end{example}
\begin{solution}
$a\sin x + b\cos x = \sqrt{a^2 + b^2}\,\sin(x + \varphi)$, bunda $\varphi$ — yordamchi burchak. Sinus $1$ dan oshmaydi, shuning uchun eng katta qiymat $\sqrt{9 + 16} = 5$.
\end{solution}
\begin{example}
Moddiy nuqta $s(t) = t^3 - 6t^2 + 9t$ (m) qonun bo'yicha harakatlanadi. Qaysi paytlarda u to'xtaydi va $t = 3$ s dagi tezlanishi qancha?
\end{example}
\begin{solution}
$v(t) = s'(t) = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$; $v = 0$ da $t = 1$ va $t = 3$ s. $a(t) = v'(t) = 6t - 12$, $a(3) = 6$ m/s$^2$.
\end{solution}
\begin{example}[ochiq topshiriq]
$y = x^2$ va $y = 4$ chiziqlar bilan chegaralangan figura yuzini toping.
\end{example}
\begin{solution}
Kesishish: $x^2 = 4$, $x = \pm 2$. $[-2; 2]$ da $4 \ge x^2$:
\[ S = \int_{-2}^{2} (4 - x^2)\,dx = \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2} = \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) = \frac{32}{3}. \]
Baholash: figura $4 \times 4 = 16$ to'g'ri to'rtburchak ichida, $\frac{32}{3} \approx 10{,}7 < 16$ — mos.
\end{solution}`,
      steps: [
        {
          say: r`Endi imtihonning eng qiyin topshiriqlari. Birinchisi: $3\sin x + 4\cos x$ ning eng katta qiymati. Bu ifodani $\sqrt{a^2 + b^2}$ marta bitta sinusga yig'ish mumkin. Sinus birdan oshmaydi, demak javob $\sqrt{9 + 16} = 5$. Yetti emas!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`a\sin x + b\cos x = \sqrt{a^2 + b^2}\,\sin(x + \varphi)` },
            { type: 'write', text: r`$\max(3\sin x + 4\cos x) = \sqrt{9 + 16} = 5$`, color: GREEN },
            { type: 'write', text: r`$3 + 4 = 7$ — xato: max bir vaqtda bo'lmaydi`, color: RED },
          ],
        },
        {
          say: r`Ikkinchisi — harakat. Tezlik yo'lning hosilasi, tezlanish tezlikning hosilasi. $v(t) = 3t^2 - 12t + 9$, nolga teng bo'lganda nuqta to'xtaydi: birinchi va uchinchi sekundlarda. Tezlanish $6t - 12$, uchinchi sekundda olti. Tezlikni ham o'zingiz toping.`,
          board: [
            { type: 'write', text: r`$s(t) = t^3 - 6t^2 + 9t$`, color: BLUE },
            { type: 'write', text: r`$v = s' = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$` },
            { type: 'write', text: r`$v = 0$: $t = 1$ va $t = 3$ s` },
            { type: 'write', text: r`$a = v' = 6t - 12$, $\ a(3) = 6$ m/s²`, color: GREEN },
          ],
          check: {
            question: r`$s(t) = t^3 - 6t^2 + 9t$ (m). $t = 4$ s dagi tezlik nechaga teng (m/s)?`,
            choices: ['$9$', '$4$', '$12$', '$6$'],
            answerIndex: 0,
            explanation: r`$v(4) = 3 \cdot 16 - 12 \cdot 4 + 9 = 48 - 48 + 9 = 9$. $4 = s(4)$ — bu yo'l, tezlik emas.`,
          },
        },
        {
          say: r`Uchinchisi — ochiq topshiriq: parabola $y = x^2$ va to'g'ri chiziq $y = 4$ orasidagi yuza. Avval chizamiz va kesishish nuqtalarini topamiz: $x^2 = 4$, ya'ni $x = \pm 2$. Bu oraliqda to'g'ri chiziq parabola ustida, shuning uchun integral ostida $4 - x^2$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '4', color: RED },
            { type: 'point', at: [-2, 4], label: '(−2; 4)' },
            { type: 'point', at: [2, 4], label: '(2; 4)' },
            { type: 'write', text: r`$x^2 = 4 \Rightarrow x = \pm 2$`, color: BLUE },
          ],
        },
        {
          say: r`Integralni hisoblaymiz: $4x - \frac{x^3}{3}$ ikkida $\frac{16}{3}$, minus ikkida $-\frac{16}{3}$. Ayirma $\frac{32}{3}$. Endi baholash bilan tekshiramiz: figura to'rtga to'rt kvadrat ichida, yuzi o'n oltidan kichik bo'lishi kerak. O'n butun uchdan ikki — mos keladi.`,
          board: [
            { type: 'formula', latex: r`S = \int_{-2}^{2} (4 - x^2)\,dx` },
            {
              type: 'write',
              text: r`$= \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) = \frac{32}{3}$`,
            },
            {
              type: 'write',
              text: r`Tekshiruv: $\frac{32}{3} \approx 10{,}7 < 4 \cdot 4 = 16$ ✓`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. tricks — vaqtni tejash */
    {
      materialLatex: r`\begin{rule}[yopiq topshiriqlarda vaqtni tejash]
\begin{itemize}
\item \textbf{Variantni qo'yish}: tenglama berilsa, variantlarni o'rniga qo'yib tekshiring. Masalan, $\log_3(x + 1) = 2$ uchun $x = 8$: $\log_3 9 = 2$ — to'g'ri.
\item \textbf{Baholash}: $27 < 50 < 81$ bo'lgani uchun $3 < \log_3 50 < 4$; $\sqrt{50} \approx 7{,}07$.
\item \textbf{Ishora}: burchak qaysi chorakda ekanini aniqlab, noto'g'ri ishorali variantlarni chiqaring.
\item \textbf{AS}: aniqlanish sohasiga kirmaydigan variantlar (logarifm ostida manfiy son, maxraj nol) darhol chiqadi.
\end{itemize}
\end{rule}`,
      steps: [
        {
          say: r`Endi vaqtni tejash. Yopiq topshiriqda to'liq yechim talab qilinmaydi — to'g'ri variantni topish kifoya. Tenglama berilsa, variantlarni qo'yib ko'ring: $\log_3(x + 1) = 2$ uchun sakkiz — $\log_3 9 = 2$, tayyor. Bu o'n besh soniya oladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "1) Variantni qo'yish", color: BLUE },
            { type: 'write', text: r`$\log_3(x + 1) = 2$; $\ x = 8$: $\log_3 9 = 2$ ✓` },
            { type: 'write', text: '2) AS: mos kelmagan variant — chiqadi', color: BLUE },
            { type: 'write', text: '3) Ishora: chorakdan aniqlang', color: BLUE },
          ],
        },
        {
          say: r`To'rtinchi usul — baholash. Logarifmning qiymatini asosning darajalari orasiga joylashtiramiz: yigirma yetti — uchning kubi, sakson bir — to'rtinchi darajasi. Ellik ular orasida, demak $\log_3 50$ uch bilan to'rt orasida. Ikkinchi savolni ham shunday yeching.`,
          board: [
            { type: 'write', text: '4) Baholash', color: BLUE },
            { type: 'write', text: r`$3^3 = 27 < 50 < 81 = 3^4$` },
            { type: 'write', text: r`$3 < \log_3 50 < 4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$\log_2 100$ qaysi oraliqda yotadi?`,
            choices: [r`$(6; 7)$`, r`$(5; 6)$`, r`$(7; 8)$`, r`$(49; 51)$`],
            answerIndex: 0,
            explanation: r`$2^6 = 64 < 100 < 128 = 2^7$, demak $6 < \log_2 100 < 7$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$\cos x = \frac{1}{2}$ ning yechimini faqat $x = \frac{\pi}{3}$ deb yozish. To'g'ri: $x = \pm\frac{\pi}{3} + 2\pi n$. Masalan, $[0; 2\pi]$ da ikkita ildiz bor: $\frac{\pi}{3}$ va $\frac{5\pi}{3}$.
\end{remark}
\begin{remark}[2-xato]
$\log_{1/2}(x - 2) > -1$ da belgini almashtirmay $x - 2 > 2$, $x > 4$ deb yozish. Asos $\frac{1}{2} < 1$ — funksiya kamayuvchi, belgi almashadi: $2 < x < 4$. Tekshiruv: $x = 6$ da $\log_{1/2} 4 = -2 < -1$ — demak $x > 4$ noto'g'ri.
\end{remark}
\begin{remark}[3-xato]
$f'(x_0) = 0$ bo'lsa, $x_0$ albatta ekstremum deb hisoblash. $y = x^3$ da $f'(0) = 0$, lekin $f' = 3x^2 \ge 0$, funksiya o'suvchi — ekstremum yo'q. Kesmadagi eng katta qiymatda esa kesma uchlarini ham tekshirish shart.
\end{remark}`,
      steps: [
        {
          say: r`Endi qimmatga tushadigan xatolar. Birinchisi: $\cos x = \frac{1}{2}$ ga faqat $\frac{\pi}{3}$ deb javob berish. Aylanada kosinus yarim bo'lgan ikkita nuqta bor: $\frac{\pi}{3}$ va $-\frac{\pi}{3}$, ya'ni $[0; 2\pi]$ da $\frac{5\pi}{3}$. Javobda plyus-minus va davr bo'lishi shart.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\cos x = \frac{1}{2} \Rightarrow x = \frac{\pi}{3}$ — chala!`,
              color: RED,
            },
            { type: 'write', text: r`$x = \pm\frac{\pi}{3} + 2\pi n$ ✓`, color: GREEN },
            { type: 'write', text: r`$[0; 2\pi]$: $\frac{\pi}{3}$ va $\frac{5\pi}{3}$` },
          ],
        },
        {
          say: r`Ikkinchi xato: asos birdan kichik bo'lganda belgini almashtirmaslik. $x > 4$ deb yozsak, tekshiramiz: $x = 6$ da $\log_{1/2} 4 = -2$, bu esa minus birdan kichik. Shart bajarilmadi! Bitta sonni qo'yib tekshirish xatoni darhol ko'rsatadi.`,
          board: [
            {
              type: 'write',
              text: r`$\log_{1/2}(x - 2) > -1 \Rightarrow x > 4$ — xato`,
              color: RED,
            },
            { type: 'write', text: r`$x = 6$: $\log_{1/2} 4 = -2 < -1$ ✗` },
            { type: 'write', text: r`To'g'ri: $2 < x < 4$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: hosila nolga teng bo'lsa, albatta ekstremum deb o'ylash. $y = x^3$ ni ko'ring: nolda hosila nol, lekin grafik u yerda ham o'sishda davom etadi. Hosila ishorasi o'zgarishi kerak! Xo'sh, $y = x^3$ ning nechta ekstremum nuqtasi bor?`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3', color: BLUE },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'write', text: r`$f'(0) = 0$, lekin $f' = 3x^2 \ge 0$`, color: RED },
            { type: 'write', text: "Ekstremum: f' ishorasi o'zgarishi shart", color: GREEN },
          ],
          check: {
            question: r`$y = x^3$ funksiyaning nechta ekstremum nuqtasi bor?`,
            choices: ['$0$', '$1$', '$2$', '$3$'],
            answerIndex: 0,
            explanation: r`$y' = 3x^2 \ge 0$ — ishora o'zgarmaydi, funksiya butun o'qda o'suvchi. $x = 0$ — kritik nuqta, lekin ekstremum emas.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Trigonometriya: $\sin^2\alpha + \cos^2\alpha = 1$ va chorak ishorasi; $\cos x = a \Rightarrow x = \pm\arccos a + 2\pi n$; oraliqdagi ildizlar — birlik aylanada.
\item Ko'rsatkichli/logarifmik: $t = a^x > 0$; AS $\to$ yechish $\to$ tekshirish; $0 < a < 1$ da tengsizlik belgisi almashadi.
\item Hosila: $y = f(x_0) + f'(x_0)(x - x_0)$; kesmada — kritik nuqtalar va uchlar.
\item Integral: $\int_a^b f(x)\,dx = F(b) - F(a)$; yuza $= \int (\text{yuqori} - \text{quyi})$.
\end{itemize}
\textbf{Keyingi mashqlar:} trigonometrik tenglamalarning kesmadagi ildizlari soni, logarifmik tengsizliklarning butun yechimlari, kesmadagi eng katta qiymat, ikki chiziq orasidagi yuza.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Trigonometriyada — ayniyat, chorak ishorasi va birlik aylana. Logarifmda — aniqlanish sohasi va asos birdan kichik bo'lsa belgi almashishi. Hosilada — urinma formulasi va kesma uchlari. Integralda — Nyuton–Leybnits formulasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$\cos x = a$: $\ \pm\arccos a + 2\pi n$` },
            { type: 'write', text: r`AS $\to$ yechish $\to$ tekshirish; $0 < a < 1$: belgi!` },
            { type: 'write', text: r`$y = f(x_0) + f'(x_0)(x - x_0)$` },
            { type: 'write', text: r`$\int_a^b f(x)\,dx = F(b) - F(a)$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keyingi mashqlar: kesmadagi ildizlar soni, logarifmik tengsizliklarning butun yechimlari, kesmadagi eng katta qiymat va ikki chiziq orasidagi yuza. Har bir javobni variantni qo'yish yoki baholash bilan tekshirishni odat qiling. Omad!`,
          board: [
            { type: 'write', text: 'Mashq qiling:', color: GREEN },
            { type: 'write', text: '1) Kesmadagi ildizlar soni' },
            { type: 'write', text: '2) Logarifmik tengsizlik: butun yechimlar' },
            { type: 'write', text: '3) Eng katta qiymat; 4) yuza' },
          ],
        },
      ],
    },
  ],
};
