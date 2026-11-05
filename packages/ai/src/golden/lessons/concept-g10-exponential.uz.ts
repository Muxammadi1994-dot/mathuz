import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 10-sinf. Tushuncha darsi: ko'rsatkichli funksiya va ko'rsatkichli tenglamalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s2',
  conceptId: 'g10-exponential',
  locale: 'uz',
  grade: 10,
  plan: {
    title: 'Ko‘rsatkichli funksiya va ko‘rsatkichli tenglamalar',
    objectives: [
      'y = aˣ funksiyaning xossalarini (aniqlanish sohasi, qiymatlar sohasi, monotonlik) biladi va grafigini chiza oladi',
      'aᶠ⁽ˣ⁾ = aᵍ⁽ˣ⁾ ⇔ f(x) = g(x) ekanini monotonlik orqali asoslay oladi',
      'Tenglamalarni bir xil asosga keltirish usulida yecha oladi',
      "Umumiy ko'paytuvchini chiqarish va t = aˣ almashtirish usullarini qo'llay oladi",
      't = aˣ > 0 shartidan foydalanib, chet ildizlarni tashlay oladi',
    ],
    prerequisites: [
      'Darajaning xossalari, manfiy va kasr ko‘rsatkichli daraja',
      'Kvadrat tenglama',
      'Funksiyaning monotonligi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: daraja xossalari',
        goal: 'Darajaning asosiy xossalarini va sonni daraja ko‘rinishida yozishni yangilash',
        keyPoints: ['aᵐ · aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ', 'a⁻ⁿ = 1/aⁿ, a⁰ = 1, √a = a^½'],
        exampleIdeas: ['1/27 = 3^?'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Bakteriyalar qachon 1024 ta bo‘ladi?',
        goal: 'Noma’lum ko‘rsatkichda turgan tenglamaga ehtiyojni ko‘rsatish',
        keyPoints: ['Har 20 daqiqada ikki marta ko‘payadi', '2ⁿ = 1024'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'y = 2ˣ grafigi',
        goal: 'Jadval va grafikdan funksiya o‘suvchi va har bir qiymatni bir marta qabul qilishini payqash',
        keyPoints: ['x: −2 … 3 → 1/4 … 8', 'Grafik doim Ox dan yuqorida', '(1/2)ˣ — kamayuvchi'],
        exampleIdeas: ['2ˣ = 1/8'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Xossalar va asosiy teorema',
        goal: 'Ko‘rsatkichli funksiya xossalari; teng darajalar teoremasi isboti',
        keyPoints: [
          'a > 0, a ≠ 1; D = ℝ, E = (0; +∞)',
          'a > 1 — o‘sadi, 0 < a < 1 — kamayadi',
          'aᶠ = aᵍ ⇔ f = g (monotonlikdan)',
          'aˣ = −9 — yechim yo‘q',
        ],
        exampleIdeas: ['3ˣ = −9'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Uch asosiy usul',
        goal: 'Bir xil asosga keltirish, umumiy ko‘paytuvchini chiqarish, almashtirish',
        keyPoints: [
          'Bir xil asos',
          '2ˣ⁺¹ + 2ˣ = 12 → 3 · 2ˣ = 12',
          't = 2ˣ > 0: 4ˣ − 3 · 2ˣ − 4 = 0',
        ],
        exampleIdeas: ['2ˣ⁺² − 2ˣ = 24'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Bakteriya → bir xil asos → kasr asos → kvadrat ko‘rsatkich → ko‘paytuvchi → almashtirish',
        keyPoints: [
          '2ⁿ = 1024',
          '3²ˣ⁻¹ = 27',
          '(1/4)ˣ = 8',
          '5^(x² − 3x) = 1/25',
          '3ˣ⁺¹ + 3ˣ = 36',
          '9ˣ − 4 · 3ˣ + 3 = 0',
        ],
        exampleIdeas: ['n = 10, 200 daqiqa', 'x = 2', 'x = −1,5', 'x = 1; 2', 'x = 2', 'x = 0; 1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Daraja xossalarini buzish va manfiy t ni olib qolish',
        keyPoints: [
          '3 · 2ˣ = 6ˣ deb yozish',
          '2ˣ⁺¹ = 2ˣ + 2 deb yozish',
          't = −1 dan x topishga urinish',
        ],
        exampleIdeas: ['4ˣ + 2ˣ − 6 = 0 → x = 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Usullarni jamlash',
        keyPoints: [
          'aˣ > 0, a > 1 da o‘sadi, 0 < a < 1 da kamayadi.',
          'aᶠ = aᵍ ⇔ f = g.',
          'Usullar: bir xil asos, ko‘paytuvchini chiqarish, t = aˣ > 0.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Darajaning xossalari ($a > 0$):
\[ a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \qquad a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}, \qquad a^{\frac{1}{2}} = \sqrt{a}. \]
\begin{example}
$8 = 2^3$, $\ \frac{1}{4} = 2^{-2}$, $\ \sqrt{2} = 2^{\frac{1}{2}}$, $\ 27 = 3^3$, $\ \frac{1}{27} = 3^{-3}$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun noma'lum daraja ko'rsatkichida turgan tenglamalarni yechishni o'rganamiz. Buning uchun daraja xossalarini juda yaxshi bilish kerak. Eslaylik: bir xil asosli darajalar ko'paytirilganda ko'rsatkichlar qo'shiladi, darajani darajaga ko'targanda — ko'paytiriladi.`,
          board: [
            { type: 'write', text: 'Daraja xossalari', color: BLUE },
            {
              type: 'formula',
              latex: r`a^m \cdot a^n = a^{m+n},\qquad \frac{a^m}{a^n} = a^{m-n},\qquad (a^m)^n = a^{mn}`,
            },
            {
              type: 'formula',
              latex: r`a^0 = 1,\qquad a^{-n} = \frac{1}{a^n},\qquad a^{\frac{1}{2}} = \sqrt{a}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bugungi asosiy ko'nikma — sonni daraja ko'rinishida yozish. Sakkiz — ikkining kubi. To'rtdan bir — ikkining minus ikkinchi darajasi. Ildiz ikki — ikkining yarim darajasi. Bu yozuvlarni tez ko'ra bilish tenglamalarning yarmini yechib beradi.`,
          board: [
            {
              type: 'write',
              text: r`$8 = 2^3$, $\ \frac{1}{4} = 2^{-2}$, $\ \sqrt{2} = 2^{\frac{1}{2}}$`,
            },
            { type: 'write', text: r`$27 = 3^3$, $\ \frac{1}{9} = 3^{-2}$, $\ 25 = 5^2$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Yigirma yettidan birni uchning darajasi ko'rinishida yozing. Ko'rsatkich nechaga teng?`,
          board: [{ type: 'write', text: r`$\frac{1}{27} = 3^{\,?}$`, color: RED }],
          check: {
            question: r`$\frac{1}{27} = 3^n$ bo'lsa, $n = \ ?$`,
            choices: ['$3$', '$-3$', r`$\frac{1}{3}$`, '$-9$'],
            answerIndex: 1,
            explanation: r`$27 = 3^3$, $\ \frac{1}{27} = \frac{1}{3^3} = 3^{-3}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bakteriya har $20$ daqiqada bo'linib, ikki marta ko'payadi. Bitta bakteriyadan qancha vaqtda $1024$ ta bakteriya hosil bo'ladi?
\end{example}
$n$ ta bo'linishdan keyin bakteriyalar soni $2^n$: $\ 2^n = 1024$. Bu tenglamada noma'lum daraja \emph{ko'rsatkichida} turibdi — bunday tenglama \textbf{ko'rsatkichli} tenglama deyiladi. Uni qanday yechish mumkin va yechim yagonami?`,
      steps: [
        {
          say: r`Endi hayotiy masala. Bakteriya har yigirma daqiqada bo'linib, ikki marta ko'payadi. Bitta bakteriyadan boshlasak: yigirma daqiqadan keyin ikkita, qirq daqiqadan keyin to'rtta, bir soatdan keyin sakkizta. Qachon bir ming yigirma to'rtta bo'ladi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1 \to 2 \to 4 \to 8 \to \ldots$`, color: BLUE },
            { type: 'write', text: r`$n$ bo'linishdan keyin: $2^n$` },
            { type: 'write', text: r`$2^n = 1024$, $\ n = \ ?$`, color: RED },
          ],
        },
        {
          say: r`Bu tenglamada noma'lum daraja ko'rsatkichida turibdi — bunday tenglama ko'rsatkichli tenglama deyiladi. Ikkini ketma-ket ko'paytirib, javobni topish mumkin. Lekin ko'rsatkichda iks kvadrat yoki ikki iks ayiruv bir tursa-chi? Yechim yagonami? Buning uchun avval ko'rsatkichli funksiyani o'rganamiz.`,
          board: [
            { type: 'write', text: r`Noma'lum — ko'rsatkichda: $\ 2^x = 1024$` },
            {
              type: 'write',
              text: r`$3^{2x - 1} = 27$, $\ 5^{x^2 - 3x} = \frac{1}{25}$ — ?`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$y = 2^x$ funksiyaning qiymatlari jadvali:
\begin{center}
\begin{tabular}{ccc}
$x$ & $-2$, $-1$, $0$ & $1$, $2$, $3$ \\
$2^x$ & $\frac{1}{4}$, $\frac{1}{2}$, $1$ & $2$, $4$, $8$
\end{tabular}
\end{center}
$x$ ortishi bilan $2^x$ ham ortadi; barcha qiymatlar musbat; grafik $(0; 1)$ nuqtadan o'tadi va $Ox$ o'qiga chapda cheksiz yaqinlashadi, lekin uni kesmaydi. Funksiya o'suvchi bo'lgani uchun har bir musbat qiymatni faqat \emph{bir marta} qabul qiladi: $2^x = 8$ tenglamaning yagona yechimi $x = 3$. $y = \left(\frac{1}{2}\right)^x$ esa kamayuvchi.`,
      steps: [
        {
          say: r`Keling, igrek teng ikkining iks darajasi grafigini chizamiz. Jadval: minus ikkida to'rtdan bir, minus birda yarim, nolda bir, birda ikki, ikkida to'rt, uchda sakkiz. Iks ortgan sari qiymat tez o'sadi. Barcha qiymatlar musbat — grafik doim iks o'qidan yuqorida.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2^x', color: BLUE },
            { type: 'point', at: [0, 1], label: '(0; 1)' },
            { type: 'point', at: [2, 4], label: '(2; 4)' },
            { type: 'point', at: [3, 8], label: '(3; 8)' },
            { type: 'write', text: r`$x$: $\ -2,\ -1,\ 0,\ 1,\ 2,\ 3$` },
            { type: 'write', text: r`$2^x$: $\ \frac{1}{4},\ \frac{1}{2},\ 1,\ 2,\ 4,\ 8$` },
          ],
        },
        {
          say: r`Grafikka qarang: funksiya o'suvchi, shuning uchun gorizontal chiziq uni faqat bir marta kesadi. Demak, ikkining iks darajasi teng sakkiz tenglamaning yagona yechimi — uch. Asosi yarim bo'lsa, grafik ko'zgudagidek aks etadi — funksiya kamayuvchi, lekin u ham har bir qiymatni bir marta oladi.`,
          board: [
            { type: 'plot', expr: '0.5^x', color: RED },
            { type: 'write', text: r`$2^x = 8 \iff x = 3$ — yagona`, color: GREEN },
            { type: 'write', text: r`$\left(\frac{1}{2}\right)^x$ — kamayuvchi`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: ikkining iks darajasi teng sakkizdan bir. Sakkizdan birni ikkining darajasi ko'rinishida yozing.`,
          board: [{ type: 'write', text: r`$2^x = \frac{1}{8}$`, color: RED }],
          check: {
            question: r`$2^x = \frac{1}{8}$ tenglamaning yechimi:`,
            choices: ['$x = 3$', '$x = -3$', r`$x = \frac{1}{3}$`, 'yechim yo‘q'],
            answerIndex: 1,
            explanation: r`$\frac{1}{8} = 2^{-3}$, demak $x = -3$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
$y = a^x$ ($a > 0$, $a \ne 1$) funksiya \textbf{ko'rsatkichli funksiya} deyiladi.
\end{definition}
\begin{property}
1) Aniqlanish sohasi $\mathbb{R}$, qiymatlar sohasi $(0;\ +\infty)$: $a^x > 0$ har doim. 2) $a > 1$ da funksiya o'sadi, $0 < a < 1$ da kamayadi. 3) Grafik $(0; 1)$ nuqtadan o'tadi.
\end{property}
\begin{theorem}[teng darajalar]
$a > 0$, $a \ne 1$ bo'lsa, $\ a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$.
\end{theorem}
\begin{proof}
Agar $f(x) = g(x)$ bo'lsa, darajalar teng — bu ravshan. Teskarisi: $f(x) \ne g(x)$ bo'lsin, masalan $f(x) < g(x)$. $a > 1$ da funksiya o'sadi, demak $a^{f(x)} < a^{g(x)}$; $0 < a < 1$ da kamayadi, $a^{f(x)} > a^{g(x)}$. Ikkala holda ham darajalar teng emas — ziddiyat.
\end{proof}
$a^x > 0$ bo'lgani uchun $a^x = b$ tenglama $b \le 0$ da yechimga ega emas: masalan, $3^x = -9$.`,
      steps: [
        {
          say: r`Endi aniq ta'rif va xossalar. Igrek teng a ning iks darajasi, bu yerda a musbat va birga teng emas. Iks istalgan son bo'lishi mumkin, qiymat esa doim musbat. A birdan katta bo'lsa — funksiya o'sadi, noldan bir oralig'ida bo'lsa — kamayadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = a^x$, $\ a > 0$, $\ a \ne 1$`, color: BLUE },
            { type: 'write', text: r`$D = \mathbb{R}$, $\ E = (0;\ +\infty)$: $\ a^x > 0$` },
            { type: 'write', text: r`$a > 1$ — o'sadi, $\ 0 < a < 1$ — kamayadi` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Bundan asosiy teorema chiqadi: asoslari bir xil bo'lgan ikki daraja teng bo'lsa, ko'rsatkichlar ham teng. Isbot: ko'rsatkichlar har xil bo'lsa, masalan f kichik g, funksiya monoton bo'lgani uchun darajalar ham har xil chiqadi. Demak teng darajalar faqat teng ko'rsatkichlardan kelib chiqadi.`,
          board: [
            { type: 'formula', latex: r`a^{f(x)} = a^{g(x)} \iff f(x) = g(x)` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Isbot: $f < g \Rightarrow a^f < a^g$ ($a > 1$) yoki $a^f > a^g$ ($a < 1$)`,
            },
          ],
        },
        {
          say: r`Yana bir muhim natija: a ning iks darajasi doim musbat. Shuning uchun daraja manfiy songa yoki nolga teng bo'lgan tenglamaning yechimi yo'q. Bu fakt keyin almashtirish usulida chet ildizlarni tashlashga yordam beradi.`,
          board: [
            { type: 'write', text: r`$a^x = b$, $\ b \le 0$ — yechim yo'q`, color: RED },
            { type: 'write', text: r`$2^x = -4$, $\ 5^x = 0$ — yechim yo'q` },
          ],
        },
        {
          say: r`Tekshiramiz. Uchning iks darajasi teng minus to'qqiz. Bu tenglamaning yechimi qanday?`,
          board: [{ type: 'write', text: r`$3^x = -9$`, color: RED }],
          check: {
            question: r`$3^x = -9$ tenglamaning yechimi:`,
            choices: ['$x = 2$', '$x = -2$', 'yechim yo‘q', r`$x = \frac{1}{2}$`],
            answerIndex: 2,
            explanation: r`$3^x > 0$ har qanday $x$ da, $-9 < 0$ — yechim yo'q.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[ko'rsatkichli tenglamalarni yechish usullari]
\begin{enumerate}
\item \textbf{Bir xil asosga keltirish:} $a^{f(x)} = a^{g(x)} \Rightarrow f(x) = g(x)$.
\item \textbf{Umumiy ko'paytuvchini chiqarish:} $2^{x+1} + 2^x = 12$: $\ 2^x(2 + 1) = 12$, $2^x = 4$, $x = 2$.
\item \textbf{Almashtirish} $t = a^x$, $t > 0$: $4^x - 3 \cdot 2^x - 4 = 0$ da $4^x = (2^x)^2 = t^2$: $\ t^2 - 3t - 4 = 0$, $t = 4$ yoki $t = -1$. $t > 0$ bo'lgani uchun faqat $2^x = 4$, $x = 2$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Endi uchta asosiy usul. Birinchisi — ikkala tomonni bir xil asosga keltirish, keyin ko'rsatkichlarni tenglash. Ikkinchisi — umumiy ko'paytuvchini chiqarish. Ikkining iks qo'shuv bir darajasi — bu ikki karra ikkining iks darajasi. Qavsdan ikkining iks darajasini chiqarsak, ikki qo'shuv bir, ya'ni uch qoladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) Bir xil asos: $\ a^{f} = a^{g} \Rightarrow f = g$`,
              color: BLUE,
            },
            { type: 'write', text: r`2) $2^{x+1} + 2^x = 12$`, color: BLUE },
            { type: 'write', text: r`$2^x(2 + 1) = 12$, $\ 2^x = 4$, $\ x = 2$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — almashtirish. To'rtning iks darajasi ayiruv uch karra ikkining iks darajasi ayiruv to'rt teng nol. To'rtning iks darajasi — bu ikkining iks darajasining kvadrati. Te teng ikkining iks darajasi deb belgilaymiz, te albatta musbat. Kvadrat tenglama: te kvadrat ayiruv uch te ayiruv to'rt. Ildizlar to'rt va minus bir. Minus birni tashlaymiz!`,
          board: [
            {
              type: 'write',
              text: r`3) $4^x - 3 \cdot 2^x - 4 = 0$, $\ t = 2^x > 0$`,
              color: BLUE,
            },
            { type: 'write', text: r`$t^2 - 3t - 4 = 0$: $\ t = 4$, $\ t = -1$ ✗` },
            { type: 'write', text: r`$2^x = 4$, $\ x = 2$`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi siz: ikkining iks qo'shuv ikki darajasi ayiruv ikkining iks darajasi teng yigirma to'rt. Ikkining iks darajasini qavsdan chiqaring — qavs ichida nima qoladi?`,
          board: [{ type: 'write', text: r`$2^{x+2} - 2^x = 24$`, color: RED }],
          check: {
            question: r`$2^{x+2} - 2^x = 24$ tenglamaning yechimi:`,
            choices: ['$x = 3$', '$x = 2$', r`$x = \log_2 24$`, '$x = 4$'],
            answerIndex: 0,
            explanation: r`$2^x(4 - 1) = 24$, $\ 2^x = 8$, $\ x = 3$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Darsning boshidagi masala: $2^n = 1024$.
\end{example}
\begin{solution}
$1024 = 2^{10}$, $n = 10$ bo'linish, ya'ni $10 \cdot 20 = 200$ daqiqa ($3$ soat $20$ daqiqa).
\end{solution}
\begin{example}
$3^{2x - 1} = 27$ va $\left(\frac{1}{4}\right)^x = 8$.
\end{example}
\begin{solution}
$3^{2x-1} = 3^3$: $2x - 1 = 3$, $x = 2$. $\ \left(\frac{1}{4}\right)^x = 2^{-2x}$, $8 = 2^3$: $-2x = 3$, $x = -1{,}5$.
\end{solution}
\begin{example}
$5^{x^2 - 3x} = \frac{1}{25}$.
\end{example}
\begin{solution}
$\frac{1}{25} = 5^{-2}$: $x^2 - 3x = -2$, $x^2 - 3x + 2 = 0$, $x_1 = 1$, $x_2 = 2$.
\end{solution}
\begin{example}
$3^{x+1} + 3^x = 36$.
\end{example}
\begin{solution}
$3^x(3 + 1) = 36$, $3^x = 9$, $x = 2$.
\end{solution}
\begin{example}[imtihon darajasi]
$9^x - 4 \cdot 3^x + 3 = 0$ tenglama ildizlari yig'indisini toping.
\end{example}
\begin{solution}
$t = 3^x > 0$, $9^x = t^2$: $t^2 - 4t + 3 = 0$, $t = 1$ yoki $t = 3$ (ikkalasi ham musbat). $3^x = 1 \Rightarrow x = 0$; $3^x = 3 \Rightarrow x = 1$. Yig'indi $1$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — bakteriyalar. Bir ming yigirma to'rt — ikkining o'ninchi darajasi. Demak, o'nta bo'linish kerak, har biri yigirma daqiqa: ikki yuz daqiqa, ya'ni uch soatu yigirma daqiqa. Ikkinchisi: uchning ikki iks ayiruv bir darajasi teng yigirma yetti. Yigirma yetti — uchning kubi, ko'rsatkichlarni tenglaymiz: iks — ikki.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $2^n = 1024 = 2^{10}$, $\ n = 10$ → $200$ daqiqa`,
              color: GREEN,
            },
            { type: 'write', text: r`2) $3^{2x - 1} = 27 = 3^3$`, color: BLUE },
            { type: 'write', text: r`$2x - 1 = 3$, $\ x = 2$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: to'rtdan birning iks darajasi teng sakkiz. Asoslar har xil, lekin ikkalasini ham ikkining darajasi qilib yozish mumkin. To'rtdan bir — ikkining minus ikkinchi darajasi, demak chap tomon ikkining minus ikki iks darajasi. Sakkiz — ikkining kubi. Iksni toping.`,
          board: [
            { type: 'write', text: r`3) $\left(\frac{1}{4}\right)^x = 8$`, color: BLUE },
            { type: 'write', text: r`$2^{-2x} = 2^3$` },
          ],
          check: {
            question: r`$\left(\frac{1}{4}\right)^x = 8$ tenglamaning yechimi:`,
            choices: ['$x = 2$', r`$x = -1{,}5$`, r`$x = 1{,}5$`, '$x = -2$'],
            answerIndex: 1,
            explanation: r`$-2x = 3$, $\ x = -\frac{3}{2} = -1{,}5$.`,
          },
        },
        {
          say: r`To'rtinchisi: beshning iks kvadrat ayiruv uch iks darajasi teng yigirma beshdan bir. Yigirma beshdan bir — beshning minus ikkinchi darajasi. Ko'rsatkichlarni tenglaymiz va kvadrat tenglama hosil bo'ladi: iks kvadrat ayiruv uch iks qo'shuv ikki teng nol. Ildizlar bir va ikki. Beshinchisi: uchning iks qo'shuv bir darajasi qo'shuv uchning iks darajasi teng o'ttiz olti. Qavsdan chiqaramiz: to'rt karra uchning iks darajasi, iks — ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $5^{x^2 - 3x} = 5^{-2}$`, color: BLUE },
            { type: 'write', text: r`$x^2 - 3x + 2 = 0$: $\ x_1 = 1$, $\ x_2 = 2$`, color: GREEN },
            { type: 'write', text: r`5) $3^{x+1} + 3^x = 36$`, color: BLUE },
            { type: 'write', text: r`$3^x(3 + 1) = 36$, $\ 3^x = 9$, $\ x = 2$`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. To'qqizning iks darajasi ayiruv to'rt karra uchning iks darajasi qo'shuv uch teng nol. To'qqizning iks darajasi — uchning iks darajasining kvadrati. Te teng uchning iks darajasi, te musbat. Kvadrat tenglamani yeching, ikkala te ni tekshiring va ildizlar yig'indisini toping.`,
          board: [
            {
              type: 'write',
              text: r`6) $9^x - 4 \cdot 3^x + 3 = 0$, $\ t = 3^x > 0$`,
              color: BLUE,
            },
            { type: 'write', text: r`$t^2 - 4t + 3 = 0$` },
          ],
          check: {
            question: r`Tenglama ildizlarining yig'indisi:`,
            choices: ['$4$', '$1$', '$3$', '$0$'],
            answerIndex: 1,
            explanation: r`$t = 1$ yoki $t = 3$. $3^x = 1 \Rightarrow x = 0$, $3^x = 3 \Rightarrow x = 1$. Yig'indi $0 + 1 = 1$ ($4$ — bu $t$ lar yig'indisi, $x$ larniki emas).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Asoslarni ko'paytirish: «$3 \cdot 2^x = 6^x$» \emph{noto'g'ri}. Tekshiruv: $x = 2$ da $3 \cdot 4 = 12$, lekin $6^2 = 36$. Darajaga faqat $2$ ko'tarilgan.
\end{remark}
\begin{remark}[2-xato]
«$2^{x+1} = 2^x + 2$» \emph{noto'g'ri}: $2^{x+1} = 2^x \cdot 2$. Ko'rsatkichlar qo'shilishi — darajalar \emph{ko'paytmasi}.
\end{remark}
\begin{remark}[3-xato]
Almashtirishda manfiy $t$ ni olib qolish: $t = 2^x = -1$ dan «$x$» izlash — yechim yo'q, chunki $2^x > 0$. Bunday $t$ ni darhol tashlang.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — uch karra ikkining iks darajasini oltining iks darajasi deb yozish. Darajaga faqat ikki ko'tarilgan, uch emas! Iks ikki bo'lsa tekshiring: o'n ikki va o'ttiz olti — teng emas. Ikkinchisi — ikkining iks qo'shuv bir darajasini ikkining iks darajasi qo'shuv ikki deb yozish. Ko'rsatkichlar qo'shilsa, darajalar ko'paytiriladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$3 \cdot 2^x = 6^x$ ✗ $\quad (x = 2$: $12 \ne 36)$`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$2^{x+1} = 2^x + 2$ ✗ $\quad 2^{x+1} = 2 \cdot 2^x$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — almashtirishdan keyin manfiy te ni olib qolish. Ikkining iks darajasi minus birga teng bo'lishi mumkin emas, chunki daraja doim musbat. Bunday ildizni darhol tashlaymiz. Shuning uchun almashtirish yozilganda yonida doim te musbat shartini yozing.`,
          board: [
            { type: 'write', text: r`$t = 2^x = -1$ → yechim yo'q`, color: RED },
            { type: 'write', text: r`Har doim: $\ t = a^x > 0$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. To'rtning iks darajasi qo'shuv ikkining iks darajasi ayiruv olti teng nol. Almashtiring, kvadrat tenglamani yeching va ortiqcha ildizni tashlang.`,
          board: [{ type: 'write', text: r`$4^x + 2^x - 6 = 0$`, color: RED }],
          check: {
            question: r`$4^x + 2^x - 6 = 0$ tenglamaning yechimi:`,
            choices: [r`$x = 1$ va $x = \log_2 3$`, '$x = 1$', '$x = 2$', 'yechim yo‘q'],
            answerIndex: 1,
            explanation: r`$t = 2^x > 0$: $t^2 + t - 6 = 0$, $t = 2$ yoki $t = -3$ (tashlaymiz). $2^x = 2$, $x = 1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $y = a^x$ ($a > 0$, $a \ne 1$): $a^x > 0$; $a > 1$ da o'sadi, $0 < a < 1$ da kamayadi; grafik $(0; 1)$ dan o'tadi.
\item $a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$.
\item Usullar: bir xil asosga keltirish; umumiy ko'paytuvchini chiqarish; $t = a^x > 0$ almashtirish.
\item $a^x = b$, $b \le 0$ — yechim yo'q.
\end{itemize}
\textbf{Keyingi mavzular:} logarifm ($2^x = 1000$ kabi tenglamalar uchun: $x = \log_2 1000$), ko'rsatkichli tengsizliklar ($a > 1$ da belgi saqlanadi, $0 < a < 1$ da almashadi).`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ko'rsatkichli funksiya doim musbat va monoton, shuning uchun bir xil asosli darajalar teng bo'lsa, ko'rsatkichlar ham teng. Uchta usul: bir xil asosga keltirish, umumiy ko'paytuvchini chiqarish va almashtirish. Almashtirishda te musbat shartini unutmang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`a^{f(x)} = a^{g(x)} \iff f(x) = g(x)` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Bir xil asos · ko‘paytuvchi · almashtirish' },
            { type: 'write', text: r`$t = a^x > 0$`, color: RED },
          ],
        },
        {
          say: r`Ikkining iks darajasi ming bo'lsa-chi? Mingni ikkining butun darajasi qilib yozib bo'lmaydi — bunday tenglamalar uchun keyingi mavzuda logarifmni o'rganamiz. Ko'rsatkichli tenglamalar Milliy sertifikatda deyarli har yili bor. Mashqlarda avval asoslarga qarang: qaysi sonning darajasi? Omad!`,
          board: [
            { type: 'write', text: r`Keyin: $2^x = 1000 \Rightarrow x = \log_2 1000$` },
            { type: 'write', text: 'Avval: qaysi asosga keltiramiz?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
