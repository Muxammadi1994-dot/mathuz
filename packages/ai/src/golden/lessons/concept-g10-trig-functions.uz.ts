import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** Birlik aylana doskada radiusi 4 katak bo'lib chiziladi (1 birlik = 4 katak). */
const U = 4;
const onCircle = (deg: number): P => [
  round(U * Math.cos((deg * Math.PI) / 180)),
  round(U * Math.sin((deg * Math.PI) / 180)),
];
const unitCircle = () => [
  { type: 'axes' as const },
  { type: 'circle' as const, center: [0, 0] as P, r: U },
  { type: 'point' as const, at: [U, 0] as P, label: '1' },
];

/** 10-sinf. Tushuncha darsi: birlik aylana va istalgan burchakning trigonometrik funksiyalari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  conceptId: 'g10-trig-functions',
  locale: 'uz',
  grade: 10,
  plan: {
    title: 'Birlik aylana va trigonometrik funksiyalar qiymatlari',
    objectives: [
      "Istalgan burchakning sinusi, kosinusi, tangensi va kotangensini birlik aylana orqali ta'riflay oladi",
      'Asosiy trigonometrik ayniyat sin²α + cos²α = 1 ni aylana tenglamasidan keltirib chiqara oladi',
      "Choraklar bo'yicha ishoralarni aniqlay oladi",
      "Istalgan burchakning (gradus va radianda) trigonometrik qiymatlarini o'tkir burchakka keltirib hisoblay oladi",
      "Bitta funksiya qiymati va chorak bo'yicha qolganlarini topa oladi",
    ],
    prerequisites: [
      "To'g'ri burchakli uchburchakda sinus, kosinus, tangens",
      '30°, 45°, 60° burchaklar qiymatlari',
      'Radian o‘lchov',
      'Koordinata tekisligi, Pifagor teoremasi',
    ],
    durationMin: 34,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: to'g'ri burchakli uchburchak va radian",
        goal: "O'tkir burchak uchun ta'riflar va radian o'lchovni yangilash",
        keyPoints: [
          'sin = qarshi katet / gipotenuza',
          'cos = yopishgan katet / gipotenuza',
          '180° = π',
        ],
        exampleIdeas: ['sin 30° = 1/2', '60° = π/3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'sin 120° nimaga teng?',
        goal: "To'g'ri burchakli uchburchakda o'tmas burchak yo'qligini va yangi ta'rif zarurligini ko'rsatish",
        keyPoints: [
          'Charxpalak: kabina 120° burilgandan keyingi balandlik',
          'Uchburchak ta‘rifi yetmaydi',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Aylanadagi nuqta koordinatalari',
        goal: "O'tkir burchakda nuqta koordinatalari (cos α; sin α) ekanini payqash va buni davom ettirish",
        keyPoints: ['Gipotenuza 1: x = cos α, y = sin α', '30° → (√3/2; 1/2)', '90°, 120°, 180°'],
        exampleIdeas: ['cos 180° = −1'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif, asosiy ayniyat va ishoralar",
        goal: "Istalgan burchak uchun ta'rif, sin²α + cos²α = 1 va choraklar bo'yicha ishoralar",
        keyPoints: [
          'P(1; 0) ni α ga burish: Pα(cos α; sin α)',
          'tg α = sin α / cos α, ctg α = cos α / sin α',
          'sin²α + cos²α = 1 — aylana tenglamasi',
          '−1 ≤ sin α, cos α ≤ 1',
          'Ishoralar choraklar bo‘yicha',
        ],
        exampleIdeas: ['cos 200° < 0'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "O'tkir burchakka keltirish",
        goal: 'Chorak → asos burchak → qiymat → ishora algoritmi',
        keyPoints: [
          'II chorak: 180° − α',
          'III: α − 180°',
          'IV: 360° − α',
          'Ishorani chorak bo‘yicha qo‘yish',
        ],
        exampleIdeas: ['sin 150° = 1/2', 'cos 240° = −1/2', 'sin 210° = −1/2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Gradus → radian → bitta qiymatdan qolganlari → manfiy va katta burchaklar → ifoda',
        keyPoints: [
          'cos 135°, tg 135°',
          'sin(7π/6), cos(5π/3)',
          'sin α = 3/5, II chorak',
          'cos(−60°), sin 390°',
          '2 sin 30° + cos² 45° − tg 60° · ctg 60°',
        ],
        exampleIdeas: ['−√2/2; −1', '−1/2; 1/2', 'cos α = −4/5, tg α = −3/4', '1/2; 1/2', '1/2'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ishora, aniqlanmagan qiymatlar va chegaralar bilan bog‘liq xatolar',
        keyPoints: [
          'cos 120° = 1/2 deb ishorani unutish',
          'tg 90° = 0 deb yozish',
          'sin x = 1,5 ni yechishga urinish',
        ],
        exampleIdeas: ['cos 300° = 1/2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          'cos α va sin α — birlik aylanadagi Pα nuqtaning abssissasi va ordinatasi.',
          'sin²α + cos²α = 1; tg α = sin α / cos α.',
          'Istalgan burchak chorak va asos burchak yordamida o‘tkir burchakka keltiriladi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`To'g'ri burchakli uchburchakda o'tkir burchak $\alpha$ uchun:
\[ \sin\alpha = \frac{\text{qarshi katet}}{\text{gipotenuza}}, \quad \cos\alpha = \frac{\text{yopishgan katet}}{\text{gipotenuza}}, \quad \text{tg}\,\alpha = \frac{\sin\alpha}{\cos\alpha}. \]
Asosiy qiymatlar: $\sin 30^\circ = \frac{1}{2}$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$, $\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$, $\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\cos 60^\circ = \frac{1}{2}$.

\textbf{Radian.} $180^\circ = \pi$ rad, shuning uchun $\alpha^\circ = \frac{\pi\alpha}{180}$ rad: $30^\circ = \frac{\pi}{6}$, $45^\circ = \frac{\pi}{4}$, $60^\circ = \frac{\pi}{3}$, $90^\circ = \frac{\pi}{2}$.`,
      steps: [
        {
          say: r`Salom! Bugun trigonometriyaning poydevori — birlik aylana bilan ishlaymiz. Avval 8–9-sinfni eslaylik: to'g'ri burchakli uchburchakda sinus — qarshi katetning gipotenuzaga nisbati, kosinus — yopishgan katetning gipotenuzaga nisbati.`,
          board: [
            { type: 'write', text: "To'g'ri burchakli uchburchakda", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [4, 3],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [4, 3] },
            {
              type: 'write',
              text: r`$\sin\alpha = \frac{BC}{AB}$, $\ \cos\alpha = \frac{AC}{AB}$`,
            },
          ],
        },
        {
          say: r`Asosiy qiymatlarni ham eslaymiz: sinus o'ttiz gradus — yarim, kosinus oltmish gradus — ham yarim, qirq besh gradusda ikkalasi ildiz ikkining yarmi. Burchaklarni radianda ham o'lchaymiz: bir yuz sakson gradus — pi radian.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \frac{1}{2}$, $\ \cos 30^\circ = \frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            {
              type: 'write',
              text: r`$\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\ \cos 60^\circ = \frac{1}{2}$`,
            },
            { type: 'formula', latex: r`180^\circ = \pi \ \text{rad}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Oltmish gradus necha radian? Bir yuz sakson gradus pi ekanini eslang.`,
          board: [{ type: 'write', text: r`$60^\circ = \ ?$ rad`, color: RED }],
          check: {
            question: r`$60^\circ$ necha radian?`,
            choices: [
              r`$\frac{\pi}{6}$`,
              r`$\frac{\pi}{3}$`,
              r`$\frac{\pi}{2}$`,
              r`$\frac{2\pi}{3}$`,
            ],
            answerIndex: 1,
            explanation: r`$60^\circ = \frac{180^\circ}{3} = \frac{\pi}{3}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Charxpalakning radiusi $1$ (birlik). Kabina eng o'ng nuqtadan soat miliga teskari $120^\circ$ ga burildi. U markazdan qancha balandlikda?
\end{example}
$30^\circ$ yoki $60^\circ$ da javob — sinus. Lekin $120^\circ$ li burchak to'g'ri burchakli uchburchakda bo'lishi mumkin emas: uning o'tkir burchaklari $90^\circ$ dan kichik. Demak, «$\sin 120^\circ$» ni uchburchak orqali ta'riflab bo'lmaydi. Bizga istalgan burchak — o'tmas, $180^\circ$ dan katta, hatto manfiy burchak uchun ham ishlaydigan ta'rif kerak.`,
      steps: [
        {
          say: r`Endi savol. Charxpalak radiusi bir birlik. Kabina o'ng nuqtadan bir yuz yigirma gradusga burildi. Markazdan qancha balandda? O'ttiz yoki oltmish gradus bo'lsa, javob — sinus. Bir yuz yigirma gradusda-chi?`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(120), color: RED },
            { type: 'point', at: onCircle(120), label: 'kabina' },
            { type: 'write', text: r`Burilish $120^\circ$, balandlik $= \ ?$`, color: BLUE },
          ],
        },
        {
          say: r`Muammo shundaki, to'g'ri burchakli uchburchakda bir yuz yigirma gradusli burchak bo'lmaydi — o'tkir burchaklar to'qson gradusdan kichik. Demak, eski ta'rif bu yerda ishlamaydi. Bizga istalgan burchak uchun yangi ta'rif kerak — bugun shuni yaratamiz.`,
          board: [
            { type: 'write', text: r`$\sin 120^\circ$ — uchburchakda ta'riflanmaydi!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Markazi koordinatalar boshida, radiusi $1$ bo'lgan aylana \textbf{birlik aylana} deyiladi. $P_0(1; 0)$ nuqtani markaz atrofida o'tkir burchak $\alpha$ ga burib, $P_\alpha(x; y)$ nuqtani olamiz. $P_\alpha$ dan $Ox$ o'qiga perpendikulyar tushirsak, gipotenuzasi $1$ bo'lgan to'g'ri burchakli uchburchak hosil bo'ladi:
\[ \cos\alpha = \frac{x}{1} = x, \qquad \sin\alpha = \frac{y}{1} = y. \]
Masalan, $P_{30^\circ}\left(\frac{\sqrt{3}}{2}; \frac{1}{2}\right)$. Endi bu tenglikni \emph{istalgan} burchak uchun ta'rif sifatida olamiz: $P_{90^\circ}(0; 1)$, $P_{120^\circ}\left(-\frac{1}{2}; \frac{\sqrt{3}}{2}\right)$, $P_{180^\circ}(-1; 0)$.`,
      steps: [
        {
          say: r`Keling, yo'lni o'zimiz topamiz. Radiusi bir bo'lgan aylana chizamiz — birlik aylana. Bir, nol nuqtani o'ttiz gradusga buramiz. Nuqtadan iks o'qiga perpendikulyar tushirsak, gipotenuzasi bir bo'lgan uchburchak hosil bo'ladi. Uning katetlari — nuqtaning koordinatalari!`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(30), color: RED },
            { type: 'line', from: onCircle(30), to: [onCircle(30)[0], 0], color: BLUE },
            { type: 'point', at: onCircle(30), label: 'P₃₀°' },
            {
              type: 'write',
              text: r`$x = \cos 30^\circ = \frac{\sqrt{3}}{2}$, $\ y = \sin 30^\circ = \frac{1}{2}$`,
            },
          ],
        },
        {
          say: r`Demak, o'tkir burchakda kosinus — nuqtaning abssissasi, sinus — ordinatasi. Endi g'oyani davom ettiramiz: istalgan burchak uchun ham shunday deymiz. To'qson gradus — nuqta nol, bir: kosinus nol, sinus bir. Bir yuz yigirma gradus — minus yarim, ildiz uchning yarmi. Charxpalak savolining javobi — ildiz uchning yarmi!`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'point', at: onCircle(90), label: '90°: (0; 1)' },
            { type: 'point', at: onCircle(120), label: '120°' },
            { type: 'line', from: [0, 0], to: onCircle(120), color: RED },
            {
              type: 'write',
              text: r`$P_{120^\circ}\left(-\frac{1}{2}; \frac{\sqrt{3}}{2}\right)$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\sin 120^\circ = \frac{\sqrt{3}}{2}$, $\ \cos 120^\circ = -\frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Endi o'zingiz: bir nol nuqtani bir yuz sakson gradusga bursak, qayerga tushadi? Shundan kosinus bir yuz sakson gradusni toping.`,
          board: [
            { type: 'write', text: r`$P_{180^\circ} = \ ?$, $\ \cos 180^\circ = \ ?$`, color: RED },
          ],
          check: {
            question: r`$\cos 180^\circ$ nimaga teng?`,
            choices: ['$0$', '$1$', '$-1$', 'Aniqlanmagan'],
            answerIndex: 2,
            explanation: r`$P_{180^\circ}(-1; 0)$: abssissa $-1$, demak $\cos 180^\circ = -1$ (va $\sin 180^\circ = 0$).`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Birlik aylanada $P_0(1; 0)$ nuqtani markaz atrofida $\alpha$ burchakka (musbat $\alpha$ da soat miliga teskari, manfiy $\alpha$ da soat mili bo'yicha) burib, $P_\alpha(x; y)$ nuqta hosil qilinsin. U holda
\[ \cos\alpha = x, \qquad \sin\alpha = y, \qquad \text{tg}\,\alpha = \frac{y}{x}\ (x \ne 0), \qquad \text{ctg}\,\alpha = \frac{x}{y}\ (y \ne 0). \]
\end{definition}
\begin{theorem}[asosiy trigonometrik ayniyat]
Istalgan $\alpha$ uchun $\sin^2\alpha + \cos^2\alpha = 1$.
\end{theorem}
\begin{proof}
$P_\alpha(x; y)$ nuqta markazi $O$, radiusi $1$ bo'lgan aylanada yotadi, shuning uchun $OP_\alpha^2 = x^2 + y^2 = 1$ (Pifagor teoremasi). $x = \cos\alpha$, $y = \sin\alpha$ ni qo'yamiz.
\end{proof}
\begin{property}
$-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$. Ishoralar: I chorakda hammasi musbat; II chorakda faqat $\sin\alpha > 0$; III chorakda faqat $\text{tg}\,\alpha$ va $\text{ctg}\,\alpha$ musbat; IV chorakda faqat $\cos\alpha > 0$.
\end{property}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Bir, nol nuqtani alfa burchakka buramiz: musbat burchakda soat miliga teskari, manfiyda — soat mili bo'yicha. Hosil bo'lgan nuqtaning abssissasi — kosinus alfa, ordinatasi — sinus alfa. Tangens — ordinataning abssissaga nisbati, kotangens — teskarisi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ta'rif", color: BLUE },
            { type: 'formula', latex: r`P_\alpha(\cos\alpha;\ \sin\alpha)` },
            { type: 'box', color: RED },
            {
              type: 'formula',
              latex: r`\text{tg}\,\alpha = \frac{\sin\alpha}{\cos\alpha},\qquad \text{ctg}\,\alpha = \frac{\cos\alpha}{\sin\alpha}`,
            },
          ],
        },
        {
          say: r`Bu ta'rifdan darhol eng muhim ayniyat chiqadi. Nuqta birlik aylanada yotadi, demak markazdan masofa bir: iks kvadrat qo'shuv igrek kvadrat — bir. Iks o'rniga kosinus, igrek o'rniga sinus qo'yamiz. Va yana: koordinatalar minus birdan birgacha, shuning uchun sinus va kosinus ham shu oraliqda.`,
          board: [
            { type: 'write', text: r`$x^2 + y^2 = 1$ — aylana tenglamasi` },
            { type: 'formula', latex: r`\sin^2\alpha + \cos^2\alpha = 1` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$` },
          ],
        },
        {
          say: r`Ishoralar choraklarga bog'liq. Birinchi chorakda ikkala koordinata musbat — hammasi musbat. Ikkinchi chorakda iks manfiy — faqat sinus musbat. Uchinchida ikkalasi manfiy — faqat tangens va kotangens musbat. To'rtinchida faqat kosinus musbat.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'point', at: [2.5, 2.5], label: 'I: hammasi +' },
            { type: 'point', at: [-6, 2.5], label: 'II: sin +' },
            { type: 'point', at: [-6, -2.5], label: 'III: tg, ctg +' },
            { type: 'point', at: [2.5, -2.5], label: 'IV: cos +' },
          ],
        },
        {
          say: r`Tekshiramiz. Ikki yuz gradusli burchak qaysi chorakda? Shundan kosinus ikki yuz gradusning ishorasini aniqlang.`,
          board: [{ type: 'write', text: r`$\cos 200^\circ$: ishorasi?`, color: RED }],
          check: {
            question: r`$\cos 200^\circ$ ning ishorasi qanday?`,
            choices: ['Musbat', 'Manfiy', 'Nolga teng'],
            answerIndex: 1,
            explanation: r`$180^\circ < 200^\circ < 270^\circ$ — III chorak, abssissa manfiy: $\cos 200^\circ < 0$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`Birlik aylana $Ox$ va $Oy$ o'qlariga nisbatan simmetrik. Shuning uchun istalgan burchakning qiymati o'tkir \textbf{asos burchak} qiymatiga teng yoki unga qarama-qarshi bo'ladi.
\begin{rule}[o'tkir burchakka keltirish]
\begin{enumerate}
\item Burchak qaysi chorakda ekanini aniqlang.
\item Asos burchakni toping: II chorakda $180^\circ - \alpha$, III chorakda $\alpha - 180^\circ$, IV chorakda $360^\circ - \alpha$.
\item Asos burchakning qiymatini yozing.
\item Ishorani chorak bo'yicha qo'ying.
\end{enumerate}
\end{rule}
\begin{example}
$\sin 150^\circ = \sin 30^\circ = \frac{1}{2}$ (II chorak, sinus musbat); $\ \cos 150^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$; $\ \cos 240^\circ = -\cos 60^\circ = -\frac{1}{2}$ (III chorak).
\end{example}`,
      steps: [
        {
          say: r`Endi istalgan burchakni qanday hisoblaymiz? Aylana o'qlarga nisbatan simmetrik. Bir yuz ellik gradusli nuqta o'ttiz gradusli nuqtaning igrek o'qiga nisbatan aksi: balandligi bir xil, abssissasi qarama-qarshi. Demak, sinus bir yuz ellik — yarim, kosinus esa minus ildiz uchning yarmi.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'point', at: onCircle(30), label: '30°' },
            { type: 'point', at: onCircle(150), label: '150°' },
            { type: 'line', from: onCircle(150), to: onCircle(30), color: RED },
            {
              type: 'write',
              text: r`$\sin 150^\circ = \sin 30^\circ = \frac{1}{2}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\cos 150^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Umumiy reja to'rt qadam: chorak, asos burchak, asos burchakning qiymati va ishora. Masalan, kosinus ikki yuz qirq gradus: uchinchi chorak, asos burchak — ikki yuz qirq ayiruv bir yuz sakson, oltmish. Kosinus oltmish — yarim, uchinchi chorakda kosinus manfiy: minus yarim.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Keltirish rejasi', color: BLUE },
            { type: 'write', text: '1) chorak  2) asos burchak  3) qiymat  4) ishora' },
            {
              type: 'write',
              text: r`II: $180^\circ - \alpha$; III: $\alpha - 180^\circ$; IV: $360^\circ - \alpha$`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\cos 240^\circ$: III, $60^\circ$, $\frac{1}{2}$, minus $\Rightarrow -\frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Endi siz rejani qo'llang: sinus ikki yuz o'n gradus nimaga teng? Chorak va ishorani unutmang.`,
          board: [{ type: 'write', text: r`$\sin 210^\circ = \ ?$`, color: RED }],
          check: {
            question: r`$\sin 210^\circ$ nimaga teng?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$-\frac{1}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`III chorak, asos burchak $210^\circ - 180^\circ = 30^\circ$, sinus manfiy: $-\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\cos 135^\circ$ va $\text{tg}\,135^\circ$.
\end{example}
\begin{solution}
II chorak, asos burchak $45^\circ$: $\cos 135^\circ = -\frac{\sqrt{2}}{2}$, $\sin 135^\circ = \frac{\sqrt{2}}{2}$, $\text{tg}\,135^\circ = -1$.
\end{solution}
\begin{example}
$\sin\frac{7\pi}{6}$ va $\cos\frac{5\pi}{3}$.
\end{example}
\begin{solution}
$\frac{7\pi}{6} = 210^\circ$: $\sin 210^\circ = -\frac{1}{2}$. $\ \frac{5\pi}{3} = 300^\circ$ (IV chorak, asos $60^\circ$): $\cos 300^\circ = \frac{1}{2}$.
\end{solution}
\begin{example}
$\sin\alpha = \frac{3}{5}$, $\frac{\pi}{2} < \alpha < \pi$. $\cos\alpha$, $\text{tg}\,\alpha$, $\text{ctg}\,\alpha$ ni toping.
\end{example}
\begin{solution}
$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$. II chorakda $\cos\alpha < 0$: $\cos\alpha = -\frac{4}{5}$. $\ \text{tg}\,\alpha = \frac{3/5}{-4/5} = -\frac{3}{4}$, $\ \text{ctg}\,\alpha = -\frac{4}{3}$.
\end{solution}
\begin{example}
$\cos(-60^\circ)$, $\sin(-30^\circ)$, $\sin 390^\circ$.
\end{example}
\begin{solution}
$P_{-\alpha}$ nuqta $P_\alpha$ ga $Ox$ o'qiga nisbatan simmetrik: $\cos(-\alpha) = \cos\alpha$, $\sin(-\alpha) = -\sin\alpha$. Demak $\cos(-60^\circ) = \frac{1}{2}$, $\sin(-30^\circ) = -\frac{1}{2}$. To'liq aylanish nuqtani joyiga qaytaradi: $\sin 390^\circ = \sin(360^\circ + 30^\circ) = \frac{1}{2}$.
\end{solution}
\begin{example}[imtihon darajasi]
$2\sin 30^\circ + \cos^2 45^\circ - \text{tg}\,60^\circ \cdot \text{ctg}\,60^\circ$ ni hisoblang.
\end{example}
\begin{solution}
$2 \cdot \frac{1}{2} + \left(\frac{\sqrt{2}}{2}\right)^2 - 1 = 1 + \frac{1}{2} - 1 = \frac{1}{2}$ ($\text{tg}\,\alpha \cdot \text{ctg}\,\alpha = 1$).
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: kosinus va tangens bir yuz o'ttiz besh gradus. Ikkinchi chorak, asos burchak — qirq besh. Kosinus manfiy: minus ildiz ikkining yarmi. Sinus musbat, shuning uchun tangens — minus bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $135^\circ$: II chorak, asos $45^\circ$`, color: BLUE },
            {
              type: 'write',
              text: r`$\cos 135^\circ = -\frac{\sqrt{2}}{2}$, $\ \sin 135^\circ = \frac{\sqrt{2}}{2}$`,
            },
            { type: 'write', text: r`$\text{tg}\,135^\circ = -1$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — radianlarda. Yetti pi bo'lingan olti — bir yuz sakson qo'shuv o'ttiz, ikki yuz o'n gradus: sinus — minus yarim. Besh pi bo'lingan uch — uch yuz gradus, to'rtinchi chorak: kosinus musbat, yarim.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{7\pi}{6} = 210^\circ$: $\ \sin\frac{7\pi}{6} = -\frac{1}{2}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{5\pi}{3} = 300^\circ$: $\ \cos\frac{5\pi}{3} = \frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Uchinchisi — bitta qiymatdan qolganlarini topish. Sinus alfa — beshdan uch, alfa ikkinchi chorakda. Asosiy ayniyatdan kosinus kvadrat — yigirma beshdan o'n olti. Kosinus — plyus yoki minus beshdan to'rt. Qaysi ishorani olamiz? Ikkinchi chorakda kosinus manfiy! Endi tangensni o'zingiz toping.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\sin\alpha = \frac{3}{5}$, $\ \alpha \in$ II chorak`,
              color: BLUE,
            },
            { type: 'write', text: r`$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$` },
            { type: 'write', text: r`II chorak: $\cos\alpha = -\frac{4}{5}$`, color: RED },
          ],
          check: {
            question: r`Shu $\alpha$ uchun $\text{tg}\,\alpha$ nimaga teng?`,
            choices: [r`$\frac{3}{4}$`, r`$-\frac{3}{4}$`, r`$-\frac{4}{3}$`, r`$\frac{4}{3}$`],
            answerIndex: 1,
            explanation: r`$\text{tg}\,\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{3/5}{-4/5} = -\frac{3}{4}$.`,
          },
        },
        {
          say: r`To'rtinchisi — manfiy va katta burchaklar. Minus alfaga burish — iks o'qiga nisbatan aks: abssissa o'zgarmaydi, ordinata ishorasi almashadi. Shuning uchun kosinus juft, sinus toq. Uch yuz to'qson gradus esa — to'liq aylanish qo'shuv o'ttiz, nuqta o'ttiz gradusdagi joyiga tushadi.`,
          board: [
            {
              type: 'write',
              text: r`4) $\cos(-\alpha) = \cos\alpha$, $\ \sin(-\alpha) = -\sin\alpha$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\cos(-60^\circ) = \frac{1}{2}$, $\ \sin(-30^\circ) = -\frac{1}{2}$`,
            },
            {
              type: 'write',
              text: r`$\sin 390^\circ = \sin(360^\circ + 30^\circ) = \frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi misol: ikki sinus o'ttiz qo'shuv kosinus kvadrat qirq besh ayiruv tangens oltmish karra kotangens oltmish. Har bir qismni alohida hisoblang. Maslahat: tangens va kotangens ko'paytmasi har doim bir.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`2\sin 30^\circ + \cos^2 45^\circ - \text{tg}\,60^\circ \cdot \text{ctg}\,60^\circ`,
            },
          ],
          check: {
            question: r`Ifodaning qiymati:`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{3}{2}$`, r`$1$`, r`$0$`],
            answerIndex: 0,
            explanation: r`$2 \cdot \frac{1}{2} + \frac{2}{4} - 1 = 1 + \frac{1}{2} - 1 = \frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ishorani unutish: $\cos 120^\circ = \cos 60^\circ = \frac{1}{2}$ \emph{noto'g'ri}. $120^\circ$ — II chorak, kosinus manfiy: $\cos 120^\circ = -\frac{1}{2}$.
\end{remark}
\begin{remark}[2-xato]
$\text{tg}\,90^\circ = 0$ deb yozish \emph{noto'g'ri}. $P_{90^\circ}(0; 1)$, $\text{tg}\,90^\circ = \frac{1}{0}$ — aniqlanmagan. Xuddi shunday $\text{ctg}\,0^\circ$ va $\text{ctg}\,180^\circ$ aniqlanmagan.
\end{remark}
\begin{remark}[3-xato]
$\sin x = 1{,}5$ yoki $\cos x = -2$ tenglamalarni yechishga urinish. Sinus va kosinus $[-1; 1]$ oraliqdan chiqmaydi — bunday tenglamalarning yechimi yo'q.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Eng ko'p uchraydigani — asos burchakni to'g'ri topib, ishorani unutish. Kosinus bir yuz yigirma — bu yarim emas, minus yarim, chunki ikkinchi chorakda abssissa manfiy. Har safar o'zingizga savol bering: nuqta aylananing qaysi qismida?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\cos 120^\circ = \frac{1}{2}$ ✗`, color: RED },
            { type: 'write', text: r`$\cos 120^\circ = -\frac{1}{2}$ ✓ (II chorak)`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: tangens to'qson gradusni nol deb yozish. To'qson gradusda nuqta nol, bir — kosinus nol, nolga bo'lib bo'lmaydi. Tangens to'qson aniqlanmagan. Uchinchi xato: sinus iks teng bir butun o'ndan beshni yechishga urinish. Ordinata birdan katta bo'lmaydi — yechim yo'q.`,
          board: [
            {
              type: 'write',
              text: r`$\text{tg}\,90^\circ = 0$ ✗ $\quad$ aniqlanmagan ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\sin x = 1{,}5$ — yechim yo'q, chunki $|\sin x| \le 1$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Kosinus uch yuz gradus nimaga teng? Chorakni aniqlab, ishorani to'g'ri qo'ying.`,
          board: [{ type: 'write', text: r`$\cos 300^\circ = \ ?$`, color: RED }],
          check: {
            question: r`$\cos 300^\circ$ nimaga teng?`,
            choices: [
              r`$-\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
              r`$\frac{1}{2}$`,
            ],
            answerIndex: 3,
            explanation: r`IV chorak, asos burchak $360^\circ - 300^\circ = 60^\circ$, kosinus musbat: $\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P_\alpha(\cos\alpha; \sin\alpha)$ — birlik aylanadagi nuqta; $\text{tg}\,\alpha = \frac{\sin\alpha}{\cos\alpha}$, $\text{ctg}\,\alpha = \frac{\cos\alpha}{\sin\alpha}$.
\item $\sin^2\alpha + \cos^2\alpha = 1$; $\ -1 \le \sin\alpha, \cos\alpha \le 1$.
\item Ishoralar: I — hammasi $+$, II — $\sin$, III — $\text{tg}, \text{ctg}$, IV — $\cos$.
\item Keltirish: chorak $\to$ asos burchak $\to$ qiymat $\to$ ishora.
\item $\cos(-\alpha) = \cos\alpha$, $\sin(-\alpha) = -\sin\alpha$; $360^\circ$ ga burish qiymatni o'zgartirmaydi.
\end{itemize}
\textbf{Keyingi mavzular:} trigonometrik formulalar (qo'shish, ikkilangan burchak), trigonometrik funksiyalar grafiklari, trigonometrik tenglamalar — hammasi birlik aylanaga tayanadi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Birlik aylanada nuqtaning abssissasi — kosinus, ordinatasi — sinus. Bu ta'rif istalgan burchak uchun ishlaydi. Undan asosiy ayniyat va ishoralar kelib chiqadi. Istalgan burchakni esa chorak va asos burchak orqali o'tkir burchakka keltiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`P_\alpha(\cos\alpha;\ \sin\alpha), \quad \sin^2\alpha + \cos^2\alpha = 1`,
            },
            { type: 'write', text: 'Chorak → asos burchak → qiymat → ishora' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keyingi darslarda shu aylana yordamida trigonometrik formulalar va tenglamalarni o'rganamiz. Birlik aylanani daftaringizga katta qilib chizing va asosiy burchaklardagi nuqtalarni belgilab qo'ying — bu sizning eng yaxshi yordamchingiz bo'ladi. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: formulalar, grafiklar, tenglamalar' },
            { type: 'formula', latex: r`\sin x = \frac{1}{2} \ \Rightarrow\ x = ?` },
          ],
        },
      ],
    },
  ],
};
