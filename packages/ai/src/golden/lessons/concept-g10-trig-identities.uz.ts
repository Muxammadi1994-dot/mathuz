import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 10-sinf. Tushuncha darsi: qo'shish formulalari va ikkilangan burchak formulalari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  conceptId: 'g10-trig-identities',
  locale: 'uz',
  grade: 10,
  plan: {
    title: 'Qo‘shish formulalari va ikkilangan burchak',
    objectives: [
      'cos(α − β) formulasini birlik aylana va skalyar ko‘paytma orqali isbotlay oladi',
      'Undan cos(α + β), sin(α ± β), tg(α + β) formulalarini keltirib chiqara oladi',
      'Ikkilangan burchak formulalarini yozib, qo‘llay oladi',
      'Jadvalda yo‘q burchaklarning (15°, 75°, 105°) qiymatini topa oladi',
      'Formulalarni teskari o‘qib, ifodalarni soddalashtira oladi',
    ],
    prerequisites: [
      'Birlik aylana, sin va cos ta’rifi',
      'sin²α + cos²α = 1',
      'Vektorlarning skalyar ko‘paytmasi',
      'Asosiy burchaklar qiymatlari',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: birlik aylana va asosiy qiymatlar',
        goal: 'Nuqta koordinatalari (cos α; sin α), asosiy ayniyat va jadval qiymatlarini yangilash',
        keyPoints: [
          'P(cos α; sin α)',
          'sin²α + cos²α = 1',
          'sin 30° = 1/2, cos 30° = √3/2, sin 45° = √2/2',
        ],
        exampleIdeas: ['sin²17° + cos²17° = 1'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'sin 75° nimaga teng?',
        goal: '«Sinuslarni qo‘shish» noto‘g‘ri ekanini ko‘rsatish',
        keyPoints: ['75° = 45° + 30°', 'sin 45° + sin 30° ≈ 1,21 > 1 — mumkin emas'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Qonuniyatni sinab ko‘ramiz',
        goal: 'cos(α − β) = cos α cos β + sin α sin β ni sonlarda payqash',
        keyPoints: [
          'cos(60° − 30°) = √3/2',
          'cos 60° cos 30° + sin 60° sin 30° = √3/2',
          'cos(90° − 30°) = 1/2',
        ],
        exampleIdeas: ['cos(90° − 60°) = √3/2'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Formulalar va ularning isboti',
        goal: 'cos(α − β) ni skalyar ko‘paytma orqali isbotlash, qolganlarini undan chiqarish',
        keyPoints: [
          'OA · OB = cos α cos β + sin α sin β = cos(α − β)',
          'cos(α + β): β → −β',
          'sin(α ± β): sin x = cos(90° − x)',
          'tg(α + β)',
          'Ikkilangan burchak: β = α',
        ],
        exampleIdeas: ['sin 2α = 2 sin α cos α'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Formulalarni qo‘llash',
        goal: 'Burchakni yoyish, formulani teskari o‘qish, sin 2α ni chorak bo‘yicha topish',
        keyPoints: [
          '15° = 45° − 30°',
          '2 sin 15° cos 15° = sin 30°',
          'sin α = 3/5, I chorak → sin 2α = 24/25',
        ],
        exampleIdeas: ['cos 2α = 7/25'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'sin 75° → cos 105° → teskari o‘qish → II chorakda sin 2α → tg(α + β)',
        keyPoints: [
          'sin 75°',
          'cos 105°',
          'sin 50° cos 20° − cos 50° sin 20°',
          'cos α = −3/5, II chorak',
          'tg α = 2, tg β = 3, α, β — o‘tkir',
        ],
        exampleIdeas: ['(√6 + √2)/4', '(√2 − √6)/4', '1/2', '−24/25', '135°'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Hadlab yoyish, ishorani adashtirish, sin 2α = 2 sin α',
        keyPoints: ['sin(α + β) = sin α + sin β ✗', 'cos(α + β) da minus', 'sin 2α ≠ 2 sin α'],
        exampleIdeas: ['sin α = 1/3 → cos 2α = 7/9'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: [
          'sin(α ± β) = sin α cos β ± cos α sin β.',
          'cos(α ± β) = cos α cos β ∓ sin α sin β.',
          'sin 2α = 2 sin α cos α, cos 2α = cos²α − sin²α.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Birlik aylanada $Ox$ o'qidan $\alpha$ burchakka burilgan nuqta $P(\cos\alpha; \sin\alpha)$ koordinatalarga ega. Nuqta aylanada yotgani uchun $\sin^2\alpha + \cos^2\alpha = 1$. Asosiy qiymatlar:
\begin{center}
\begin{tabular}{c|ccccc}
$\alpha$ & $0^\circ$ & $30^\circ$ & $45^\circ$ & $60^\circ$ & $90^\circ$ \\ \hline
$\sin\alpha$ & $0$ & $\frac{1}{2}$ & $\frac{\sqrt{2}}{2}$ & $\frac{\sqrt{3}}{2}$ & $1$ \\
$\cos\alpha$ & $1$ & $\frac{\sqrt{3}}{2}$ & $\frac{\sqrt{2}}{2}$ & $\frac{1}{2}$ & $0$
\end{tabular}
\end{center}
Shuningdek, $\cos(-\alpha) = \cos\alpha$, $\ \sin(-\alpha) = -\sin\alpha$, $\ \sin(90^\circ - \alpha) = \cos\alpha$, $\ \cos(90^\circ - \alpha) = \sin\alpha$.`,
      steps: [
        {
          say: r`Salom! Bugun trigonometriyaning eng kuchli formulalarini — qo'shish formulalarini o'rganamiz. Avval birlik aylanani eslaylik. Iks o'qidan alfa burchakka burilgan nuqtaning koordinatalari — kosinus alfa va sinus alfa. Nuqta radiusi bir bo'lgan aylanada yotgani uchun sinus kvadrat qo'shuv kosinus kvadrat — bir.`,
          board: [
            { type: 'write', text: 'Birlik aylana', color: BLUE },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'line', from: [0, 0], to: [3, 4], color: RED },
            { type: 'point', at: [3, 4], label: 'P(cos α; sin α)' },
            { type: 'angle', vertex: [0, 0], a: [5, 0], b: [3, 4] },
            { type: 'formula', latex: r`\sin^2\alpha + \cos^2\alpha = 1` },
          ],
        },
        {
          say: r`Asosiy qiymatlar jadvali kerak bo'ladi: o'ttiz gradus sinusi — yarim, kosinusi — uch ildizining yarmi; qirq besh gradusda ikkalasi ham ikki ildizining yarmi; oltmish gradusda o'ttizdagining teskarisi. Yana: minus alfa kosinusi — kosinus alfa, sinusi esa ishorasini almashtiradi. To'qson ayiruv alfa sinusi — kosinus alfa.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \cos 60^\circ = \frac{1}{2}$, $\ \sin 60^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            {
              type: 'write',
              text: r`$\cos(-\alpha) = \cos\alpha$, $\ \sin(-\alpha) = -\sin\alpha$`,
            },
            {
              type: 'write',
              text: r`$\sin(90^\circ - \alpha) = \cos\alpha$, $\ \cos(90^\circ - \alpha) = \sin\alpha$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. O'n yetti gradus sinusining kvadrati qo'shuv o'n yetti gradus kosinusining kvadrati nechaga teng? Hech narsa hisoblamang.`,
          board: [{ type: 'formula', latex: r`\sin^2 17^\circ + \cos^2 17^\circ = \ ?` }],
          check: {
            question: r`$\sin^2 17^\circ + \cos^2 17^\circ$ nechaga teng?`,
            choices: ['$1$', '$0$', r`$\sin 34^\circ$`, '$2$'],
            answerIndex: 0,
            explanation: r`Asosiy ayniyat istalgan burchak uchun: $\sin^2\alpha + \cos^2\alpha = 1$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Kalkulyatorsiz $\sin 75^\circ$ ni toping.
\end{example}
$75^\circ = 45^\circ + 30^\circ$ — ikkalasi ham jadvalda bor. Lekin «$\sin 75^\circ = \sin 45^\circ + \sin 30^\circ = \frac{\sqrt{2}}{2} + \frac{1}{2} \approx 1{,}21$» bo'lishi mumkin emas: sinus $1$ dan katta bo'lmaydi! Demak, yig'indining sinusi sinuslar yig'indisiga teng emas — u qanday hisoblanadi?`,
      steps: [
        {
          say: r`Mana savol: yetmish besh gradus sinusini kalkulyatorsiz toping. Jadvalda yo'q. Lekin yetmish besh — qirq besh qo'shuv o'ttiz, ikkalasi ham jadvalda bor. Birinchi xayol: sinuslarni qo'shamiz — ikki ildizining yarmi qo'shuv yarim. Hisoblasak, taxminan bir butun yuzdan yigirma bir.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin 75^\circ = \ ?$ $\quad 75^\circ = 45^\circ + 30^\circ$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`«$\sin 45^\circ + \sin 30^\circ$» $= \frac{\sqrt{2}}{2} + \frac{1}{2} \approx 1{,}21$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Lekin to'xtang: sinus birdan katta bo'la olmaydi — u aylanadagi nuqtaning ordinatasi! Demak, yig'indining sinusi sinuslar yig'indisiga teng emas. Unda u qanday hisoblanadi? Bugun shu formulani topamiz va isbotlaymiz.`,
          board: [
            { type: 'write', text: r`$1{,}21 > 1$ — mumkin emas!`, color: RED },
            { type: 'underline', color: RED },
            {
              type: 'write',
              text: r`$\sin(\alpha + \beta) \ne \sin\alpha + \sin\beta$`,
              color: RED,
            },
            { type: 'write', text: 'To‘g‘ri formula kerak', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Ayirma kosinusini jadvaldagi burchaklarda tekshiramiz:
\begin{itemize}
\item $\cos(60^\circ - 30^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}$; $\ \cos 60^\circ\cos 30^\circ + \sin 60^\circ\sin 30^\circ = \frac{1}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2} \cdot \frac{1}{2} = \frac{\sqrt{3}}{2}$.
\item $\cos(90^\circ - 30^\circ) = \cos 60^\circ = \frac{1}{2}$; $\ \cos 90^\circ\cos 30^\circ + \sin 90^\circ\sin 30^\circ = 0 + \frac{1}{2} = \frac{1}{2}$.
\item $\cos(60^\circ - 60^\circ) = 1$; $\ \cos^2 60^\circ + \sin^2 60^\circ = 1$.
\end{itemize}
Gipoteza: $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.`,
      steps: [
        {
          say: r`Keling, qonuniyatni sonlarda qidiramiz. Oltmish ayiruv o'ttiz kosinusi — o'ttiz gradus kosinusi, uch ildizining yarmi. Endi bunday ifodani hisoblaymiz: oltmish kosinusi karra o'ttiz kosinusi qo'shuv oltmish sinusi karra o'ttiz sinusi. Yarim karra uch ildizining yarmi — ikki marta, jami uch ildizining yarmi. Bir xil chiqdi!`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\cos(60^\circ - 30^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}`,
            },
            {
              type: 'formula',
              latex: r`\cos 60^\circ\cos 30^\circ + \sin 60^\circ\sin 30^\circ = \frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} = \frac{\sqrt{3}}{2}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Yana ikki tekshiruv. To'qson ayiruv o'ttiz kosinusi — oltmish kosinusi, yarim. Ifodamiz: to'qson kosinusi nol, to'qson sinusi bir karra o'ttiz sinusi — yarim. Yana mos! Oltmish ayiruv oltmish — nol, kosinusi bir; ifoda esa kosinus kvadrat qo'shuv sinus kvadrat — asosiy ayniyat bo'yicha bir. Gipoteza: ayirma kosinusi — kosinuslar ko'paytmasi qo'shuv sinuslar ko'paytmasi.`,
          board: [
            {
              type: 'write',
              text: r`$\cos(90^\circ - 30^\circ) = \frac{1}{2}$; $\ 0 \cdot \frac{\sqrt{3}}{2} + 1 \cdot \frac{1}{2} = \frac{1}{2}$ ✓`,
            },
            {
              type: 'write',
              text: r`$\cos 0^\circ = 1$; $\ \cos^2 60^\circ + \sin^2 60^\circ = 1$ ✓`,
            },
            {
              type: 'formula',
              latex: r`\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta \ \ ?`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz gipotezani qo'llang: to'qson ayiruv oltmish kosinusini shu formula bo'yicha hisoblang.`,
          board: [
            {
              type: 'formula',
              latex: r`\cos 90^\circ\cos 60^\circ + \sin 90^\circ\sin 60^\circ = \ ?`,
            },
          ],
          check: {
            question: r`Formula bo'yicha $\cos(90^\circ - 60^\circ)$ nechaga teng?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              '$0$',
              r`$\frac{1 + \sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`$0 \cdot \frac{1}{2} + 1 \cdot \frac{\sqrt{3}}{2} = \frac{\sqrt{3}}{2}$ — va haqiqatan $\cos 30^\circ = \frac{\sqrt{3}}{2}$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
Istalgan $\alpha$, $\beta$ uchun $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.
\end{theorem}
\begin{proof}
Birlik aylanada $A(\cos\alpha; \sin\alpha)$ va $B(\cos\beta; \sin\beta)$ nuqtalarni olamiz. $\vec{OA}$ va $\vec{OB}$ vektorlar uzunligi $1$, ular orasidagi burchak $\alpha - \beta$ (yoki unga $360^\circ$ gacha to'ldiruvchi — kosinusi bir xil). Skalyar ko'paytmani ikki usulda yozamiz:
\[ \vec{OA} \cdot \vec{OB} = \cos\alpha\cos\beta + \sin\alpha\sin\beta, \qquad \vec{OA} \cdot \vec{OB} = |\vec{OA}| \cdot |\vec{OB}| \cdot \cos(\alpha - \beta) = \cos(\alpha - \beta). \]
\end{proof}
\textbf{Qolgan formulalar.} $\beta$ ni $-\beta$ ga almashtirib: $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$. $\ \sin x = \cos(90^\circ - x)$ dan:
\[ \sin(\alpha + \beta) = \cos\big((90^\circ - \alpha) - \beta\big) = \sin\alpha\cos\beta + \cos\alpha\sin\beta, \qquad \sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta. \]
Bo'lib, surat va maxrajni $\cos\alpha\cos\beta$ ga bo'lsak: $\operatorname{tg}(\alpha + \beta) = \dfrac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}$.

\textbf{Ikkilangan burchak} ($\beta = \alpha$): $\ \sin 2\alpha = 2\sin\alpha\cos\alpha$, $\ \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1$.`,
      steps: [
        {
          say: r`Gipotezani isbotlaymiz — 9-sinfdagi skalyar ko'paytma yordamida. Birlik aylanada ikki nuqta: A — alfa burchakda, B — beta burchakda. O A va O B vektorlarning koordinatalari — kosinus va sinuslar. Skalyar ko'paytma koordinatalar orqali: kosinus alfa kosinus beta qo'shuv sinus alfa sinus beta. Ikkinchi tomondan — uzunliklar ko'paytmasi karra orasidagi burchak kosinusi. Uzunliklar bir, burchak — alfa ayiruv beta. Isbot tayyor!`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'line', from: [0, 0], to: [1.71, 4.7], color: RED },
            { type: 'line', from: [0, 0], to: [4.7, 1.71], color: BLUE },
            { type: 'point', at: [1.71, 4.7], label: 'A(cos α; sin α)' },
            { type: 'point', at: [4.7, 1.71], label: 'B(cos β; sin β)' },
            { type: 'angle', vertex: [0, 0], a: [4.7, 1.71], b: [1.71, 4.7] },
            {
              type: 'formula',
              latex: r`\vec{OA} \cdot \vec{OB} = \cos\alpha\cos\beta + \sin\alpha\sin\beta = 1 \cdot 1 \cdot \cos(\alpha - \beta)`,
            },
          ],
        },
        {
          say: r`Qolgan formulalar shundan kelib chiqadi. Betani minus betaga almashtiramiz: kosinus o'zgarmaydi, sinus ishorasini almashtiradi — yig'indi kosinusida minus paydo bo'ladi. Sinus uchun: sinus iks — to'qson ayiruv iks kosinusi. Shu yo'l bilan yig'indi sinusi: sinus alfa kosinus beta qo'shuv kosinus alfa sinus beta.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta`,
            },
            {
              type: 'formula',
              latex: r`\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tangens uchun yig'indi sinusini yig'indi kosinusiga bo'lamiz va surat bilan maxrajni kosinus alfa kosinus betaga bo'lamiz. Va eng ko'p ishlatiladigan holat — beta teng alfa. Ikkilangan burchak: sinus ikki alfa — ikki sinus alfa kosinus alfa; kosinus ikki alfa — kosinus kvadrat ayiruv sinus kvadrat. Asosiy ayniyat bilan uni yana ikki ko'rinishda yozish mumkin.`,
          board: [
            {
              type: 'formula',
              latex: r`\operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}`,
            },
            { type: 'write', text: r`$\beta = \alpha$:`, color: BLUE },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha, \quad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Yig'indi sinusi formulasida beta o'rniga alfa qo'ysak, sinus ikki alfa nimaga teng bo'ladi?`,
          board: [{ type: 'formula', latex: r`\sin(\alpha + \alpha) = \ ?` }],
          check: {
            question: r`$\sin 2\alpha$ ga teng ifoda:`,
            choices: [
              r`$2\sin\alpha$`,
              r`$\sin^2\alpha + \cos^2\alpha$`,
              r`$2\sin\alpha\cos\alpha$`,
              r`$\cos^2\alpha - \sin^2\alpha$`,
            ],
            answerIndex: 2,
            explanation: r`$\sin(\alpha + \alpha) = \sin\alpha\cos\alpha + \cos\alpha\sin\alpha = 2\sin\alpha\cos\alpha$. ($\cos^2\alpha - \sin^2\alpha = \cos 2\alpha$, $\ \sin^2\alpha + \cos^2\alpha = 1$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[qo'llash usullari]
\begin{enumerate}
\item Jadvalda yo'q burchakni jadvaldagi burchaklar yig'indisi yoki ayirmasi ko'rinishida yozing: $15^\circ = 45^\circ - 30^\circ$, $75^\circ = 45^\circ + 30^\circ$, $105^\circ = 60^\circ + 45^\circ$.
\item Formulani teskari o'qing: $2\sin 15^\circ\cos 15^\circ = \sin 30^\circ = \frac{1}{2}$, $\ \cos^2 15^\circ - \sin^2 15^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}$.
\item $\sin 2\alpha$ yoki $\cos 2\alpha$ uchun avval $\sin\alpha$ va $\cos\alpha$ ni toping; ishorani chorak bo'yicha aniqlang.
\end{enumerate}
\end{rule}
Masalan: $\sin\alpha = \frac{3}{5}$, $\alpha$ — I chorakda. $\cos\alpha = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$; $\ \sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}$, $\ \cos 2\alpha = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$.`,
      steps: [
        {
          say: r`Endi formulalarni qanday ishlatishni ko'ramiz. Birinchi usul — burchakni jadvaldagi burchaklarga yoyish: o'n besh — qirq besh ayiruv o'ttiz, yetmish besh — qirq besh qo'shuv o'ttiz, bir yuz besh — oltmish qo'shuv qirq besh. Ikkinchi usul — formulani teskari o'qish: ikki sinus o'n besh kosinus o'n besh — bu o'ttiz gradus sinusi, yarim. Hech qanday ildizsiz!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $15^\circ = 45^\circ - 30^\circ$, $\ 75^\circ = 45^\circ + 30^\circ$, $\ 105^\circ = 60^\circ + 45^\circ$`,
            },
            { type: 'write', text: '2) Teskari o‘qish:', color: BLUE },
            {
              type: 'formula',
              latex: r`2\sin 15^\circ\cos 15^\circ = \sin 30^\circ = \frac{1}{2}`,
            },
            {
              type: 'formula',
              latex: r`\cos^2 15^\circ - \sin^2 15^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}`,
            },
          ],
        },
        {
          say: r`Uchinchi usul — ikkilangan burchak berilgan sinus bo'yicha. Sinus alfa beshdan uch, alfa birinchi chorakda. Avval kosinusni topamiz: bir ayiruv yigirma beshdan to'qqizning ildizi — beshdan to'rt, birinchi chorakda musbat. Sinus ikki alfa — ikki karra beshdan uch karra beshdan to'rt, yigirma beshdan yigirma to'rt.`,
          board: [
            { type: 'write', text: r`3) $\sin\alpha = \frac{3}{5}$, I chorak`, color: BLUE },
            {
              type: 'formula',
              latex: r`\cos\alpha = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}, \qquad \sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz: shu alfa uchun kosinus ikki alfani toping. Kosinus kvadrat ayiruv sinus kvadrat formulasidan foydalaning.`,
          board: [{ type: 'formula', latex: r`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = \ ?` }],
          check: {
            question: r`$\sin\alpha = \frac{3}{5}$, $\cos\alpha = \frac{4}{5}$ bo'lsa, $\cos 2\alpha$:`,
            choices: [r`$\frac{1}{5}$`, r`$\frac{7}{25}$`, r`$-\frac{7}{25}$`, r`$\frac{8}{5}$`],
            answerIndex: 1,
            explanation: r`$\cos 2\alpha = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$. ($\frac{1}{5} = \frac{4}{5} - \frac{3}{5}$ — kvadratlar unutilgan, $\frac{8}{5} = 2\cos\alpha$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\sin 75^\circ$ ni toping.
\end{example}
\begin{solution}
$\sin(45^\circ + 30^\circ) = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4} \approx 0{,}966$.
\end{solution}
\begin{example}
$\cos 105^\circ$ ni toping.
\end{example}
\begin{solution}
$\cos(60^\circ + 45^\circ) = \frac{1}{2} \cdot \frac{\sqrt{2}}{2} - \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{2} - \sqrt{6}}{4} \approx -0{,}259$ (II chorak — manfiy ✓).
\end{solution}
\begin{example}
$\sin 50^\circ\cos 20^\circ - \cos 50^\circ\sin 20^\circ$ ni hisoblang.
\end{example}
\begin{solution}
Bu $\sin(50^\circ - 20^\circ) = \sin 30^\circ = \frac{1}{2}$.
\end{solution}
\begin{example}
$\cos\alpha = -\frac{3}{5}$, $90^\circ < \alpha < 180^\circ$. $\sin 2\alpha$ ni toping.
\end{example}
\begin{solution}
II chorakda $\sin\alpha > 0$: $\sin\alpha = \frac{4}{5}$. $\ \sin 2\alpha = 2 \cdot \frac{4}{5} \cdot \left(-\frac{3}{5}\right) = -\frac{24}{25}$.
\end{solution}
\begin{example}[imtihon darajasi]
$\alpha$ va $\beta$ — o'tkir burchaklar, $\operatorname{tg}\alpha = 2$, $\operatorname{tg}\beta = 3$. $\alpha + \beta$ ni toping.
\end{example}
\begin{solution}
$\operatorname{tg}(\alpha + \beta) = \frac{2 + 3}{1 - 2 \cdot 3} = \frac{5}{-5} = -1$. $\ 0^\circ < \alpha + \beta < 180^\circ$ va tangens $-1$ — demak $\alpha + \beta = 135^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi — darsning boshidagi savol: yetmish besh gradus sinusi. Qirq besh qo'shuv o'ttiz: sinus qirq besh kosinus o'ttiz qo'shuv kosinus qirq besh sinus o'ttiz. Natija — olti ildizi qo'shuv ikki ildizi, to'rtga bo'lingan. Taxminan nol butun mingdan to'qqiz yuz oltmish olti — birdan kichik, hammasi joyida!`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ \sin 75^\circ = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4} \approx 0{,}966`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: bir yuz besh gradus kosinusi. Oltmish qo'shuv qirq besh — yig'indi kosinusi, demak o'rtada minus! Hisoblang va ishorani tekshiring: bir yuz besh gradus ikkinchi chorakda, kosinus u yerda qanday ishorali?`,
          board: [
            {
              type: 'formula',
              latex: r`2)\ \ \cos 105^\circ = \cos 60^\circ\cos 45^\circ - \sin 60^\circ\sin 45^\circ`,
            },
          ],
          check: {
            question: r`$\cos 105^\circ$ nechaga teng?`,
            choices: [
              r`$\frac{\sqrt{6} + \sqrt{2}}{4}$`,
              r`$\frac{\sqrt{6} - \sqrt{2}}{4}$`,
              r`$\frac{\sqrt{2} - \sqrt{6}}{4}$`,
              r`$-\frac{\sqrt{6} + \sqrt{2}}{4}$`,
            ],
            answerIndex: 2,
            explanation: r`$\frac{1}{2} \cdot \frac{\sqrt{2}}{2} - \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{2} - \sqrt{6}}{4} \approx -0{,}259$; II chorakda kosinus manfiy ✓. ($\frac{\sqrt{6} - \sqrt{2}}{4} = \cos 75^\circ$ — musbat, ishorasi teskari; $\frac{\sqrt{6} + \sqrt{2}}{4}$ — formulada minus o'rniga plyus yozilgan.)`,
          },
        },
        {
          say: r`Uchinchisi — formulani teskari o'qish. Sinus ellik kosinus yigirma ayiruv kosinus ellik sinus yigirma — bu aynan ayirma sinusi: ellik ayiruv yigirma, o'ttiz gradus sinusi, yarim. To'rtinchisi: kosinus alfa minus beshdan uch, alfa ikkinchi chorakda. Sinus u yerda musbat — beshdan to'rt. Sinus ikki alfa — ikki karra beshdan to'rt karra minus beshdan uch, minus yigirma beshdan yigirma to'rt.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \ \sin 50^\circ\cos 20^\circ - \cos 50^\circ\sin 20^\circ = \sin 30^\circ = \frac{1}{2}`,
            },
            {
              type: 'write',
              text: r`4) $\cos\alpha = -\frac{3}{5}$, II chorak → $\sin\alpha = \frac{4}{5}$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2 \cdot \frac{4}{5} \cdot \left(-\frac{3}{5}\right) = -\frac{24}{25}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Alfa va beta o'tkir burchaklar, tangens alfa ikki, tangens beta uch. Alfa qo'shuv betani toping. Yig'indi tangensi formulasi: suratda tangenslar yig'indisi, maxrajda bir ayiruv ko'paytmasi. Keyin burchakni tanlang — ikki o'tkir burchak yig'indisi qaysi oraliqda yotadi?`,
          board: [
            {
              type: 'write',
              text: r`5) $\operatorname{tg}\alpha = 2$, $\ \operatorname{tg}\beta = 3$, $\ \alpha, \beta$ — o'tkir`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\operatorname{tg}(\alpha + \beta) = \frac{2 + 3}{1 - 2 \cdot 3}`,
            },
          ],
          check: {
            question: r`$\alpha + \beta$ nechaga teng?`,
            choices: [r`$45^\circ$`, r`$135^\circ$`, r`$-45^\circ$`, r`$75^\circ$`],
            answerIndex: 1,
            explanation: r`$\operatorname{tg}(\alpha + \beta) = \frac{5}{-5} = -1$. Ikki o'tkir burchak yig'indisi $0^\circ$ va $180^\circ$ orasida; u yerda tangensi $-1$ bo'lgan burchak — $135^\circ$. ($45^\circ$ da tangens $+1$; $-45^\circ$ — musbat burchaklar yig'indisi manfiy bo'lmaydi.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Hadlab yoyish: «$\sin(\alpha + \beta) = \sin\alpha + \sin\beta$», «$\cos 2\alpha = 2\cos\alpha$» — \emph{noto'g'ri}. Tekshiruv: $\sin(30^\circ + 60^\circ) = 1$, lekin $\frac{1}{2} + \frac{\sqrt{3}}{2} \approx 1{,}37$.
\end{remark}
\begin{remark}[2-xato]
Kosinus formulasida ishorani adashtirish: yig'indi kosinusida \emph{minus}, ayirma kosinusida \emph{plyus}: $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$. Sinusda esa ishora saqlanadi.
\end{remark}
\begin{remark}[3-xato]
«$\sin 2\alpha = 2\sin\alpha$» — \emph{noto'g'ri}: $\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\ 2\sin 30^\circ = 1$. To'g'risi $2\sin\alpha\cos\alpha$. Shuningdek, $\cos 2\alpha = 1 - 2\sin^2\alpha$ da $2\sin^2\alpha \ne (2\sin\alpha)^2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — hadlab yoyish. Sinus — ko'paytirish emas, uni qavsga «kiritib» bo'lmaydi. Tekshiruv: o'ttiz qo'shuv oltmish sinusi — to'qson gradus sinusi, bir. Sinuslar yig'indisi esa bir butun yuzdan o'ttiz yetti. Ikkinchi xato — kosinusda ishorani adashtirish: yig'indi kosinusida minus, ayirmada plyus — teskari! Sinusda esa ishora saqlanadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin(\alpha + \beta) = \sin\alpha + \sin\beta$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\sin 90^\circ = 1$, $\ \sin 30^\circ + \sin 60^\circ \approx 1{,}37$`,
              color: RED,
            },
            { type: 'underline', color: RED },
            {
              type: 'write',
              text: r`$\cos(\alpha + \beta)$ — minus, $\ \cos(\alpha - \beta)$ — plyus`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — sinus ikki alfani ikki sinus alfa deb yozish. Oltmish gradus sinusi — uch ildizining yarmi, ikki karra o'ttiz sinusi esa bir. Teng emas! Kosinus ikki alfa formulasida ham ehtiyot bo'ling: ikki sinus kvadrat — ikki karra sinus kvadrat, ikki sinusning kvadrati emas.`,
          board: [
            {
              type: 'write',
              text: r`$\sin 2\alpha = 2\sin\alpha$ ✗: $\ \sin 60^\circ = \frac{\sqrt{3}}{2} \ne 2\sin 30^\circ = 1$`,
              color: RED,
            },
            { type: 'write', text: r`$2\sin^2\alpha \ne (2\sin\alpha)^2$`, color: RED },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha, \qquad \cos 2\alpha = 1 - 2\sin^2\alpha`,
            },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Sinus alfa uchdan bir. Kosinus ikki alfani toping — mos formulani tanlang va kvadratga ehtiyot bo'ling.`,
          board: [
            {
              type: 'write',
              text: r`$\sin\alpha = \frac{1}{3}$: $\ \cos 2\alpha = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$\sin\alpha = \frac{1}{3}$ bo'lsa, $\cos 2\alpha$:`,
            choices: [r`$\frac{2}{3}$`, r`$\frac{5}{9}$`, r`$\frac{7}{9}$`, r`$-\frac{7}{9}$`],
            answerIndex: 2,
            explanation: r`$\cos 2\alpha = 1 - 2\sin^2\alpha = 1 - 2 \cdot \frac{1}{9} = \frac{7}{9}$. ($\frac{2}{3} = 1 - \frac{1}{3}$ — kvadrat va $2$ unutilgan; $\frac{5}{9} = 1 - \left(\frac{2}{3}\right)^2$ — $(2\sin\alpha)^2$ xatosi.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$ (isbot — skalyar ko'paytma).
\item $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$.
\item $\operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}$.
\item $\sin 2\alpha = 2\sin\alpha\cos\alpha$, $\ \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1$.
\item Formulalarni ikki tomonga o'qiymiz: yoyish va yig'ish.
\end{itemize}
\textbf{Keyingi mavzular:} darajani pasaytirish formulalari, yig'indini ko'paytmaga aylantirish, trigonometrik tenglamalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Asosiy formula — ayirma kosinusi, uni skalyar ko'paytma orqali isbotladik. Qolganlari undan kelib chiqadi: yig'indi kosinusi — minus bilan, sinus formulalari — ishora saqlanadi. Beta teng alfa bo'lsa — ikkilangan burchak formulalari. Ularni chapdan o'ngga ham, o'ngdan chapga ham o'qing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta`,
            },
            {
              type: 'formula',
              latex: r`\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta`,
            },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha, \qquad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu formulalar trigonometrik tenglamalar va ifodalarni soddalashtirishning asosiy quroli. Milliy sertifikatda deyarli har yili teskari o'qish kerak bo'lgan misol bor — ifodada formulaning «yarmi»ni ko'rsangiz, uni yig'ing. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: darajani pasaytirish, tenglamalar' },
            { type: 'write', text: 'Formulani ikki tomonga o‘qing!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
