import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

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

/** 10-sinf. Trigonometrik funksiyalar, ayniyatlar va eng sodda tenglamalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  locale: 'uz',
  grade: 10,
  plan: {
    title: 'Trigonometriya: birlik aylana, ayniyatlar va tenglamalar',
    objectives: [
      "Burchakning radian o'lchovini va birlik aylana yordamida istalgan burchak sinusi, kosinusi, tangensini ta'riflay oladi",
      'Choraklar bo‘yicha ishoralarni, juft-toqlik va davriylikni grafikda ko‘rsata oladi',
      "Asosiy ayniyat, qo'shish va ikkilangan burchak formulalarini isbotlab qo'llay oladi",
      'sin x = a, cos x = a, tan x = a tenglamalarni va kvadrat tenglamaga keltiriladigan tenglamalarni yecha oladi',
    ],
    prerequisites: [
      "To'g'ri burchakli uchburchakda sinus, kosinus, tangens",
      'Koordinatalar tekisligi, Pifagor teoremasi',
      "Vektorlarning skalyar ko'paytmasi",
      'Kvadrat tenglamalar',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: o'tkir burchak trigonometriyasi",
        goal: "To'g'ri burchakli uchburchakdagi ta'riflar va jadval qiymatlarini yangilash",
        keyPoints: [
          'sin = qarshi katet / gipotenuza, cos = yopishgan katet / gipotenuza',
          'sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2',
          "Bu ta'rif faqat 0° < α < 90° uchun ishlaydi",
        ],
        exampleIdeas: ['sin 60° = √3/2'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Charxpalak savoli',
        goal: "90° dan katta va manfiy burchaklar, takrorlanuvchi jarayonlar uchun yangi ta'rif kerakligini ko'rsatish",
        keyPoints: [
          'Charxpalak kabinasi aylanadi: burchak 0° dan 360° gacha va undan ortiq',
          'Balandlik har bir to‘liq aylanishda takrorlanadi',
          "Uchburchakli ta'rif 150° yoki 400° uchun ma'nosiz",
        ],
        exampleIdeas: ['150° burilgan kabina balandligi'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Radian va birlik aylanadagi ta'rif",
        goal: "Radian o'lchovni kiritish va sin, cos, tan ni birlik aylana nuqtasi koordinatalari sifatida ta'riflash",
        keyPoints: [
          '180° = π radian, 1 rad ≈ 57°',
          'P_α — (1;0) nuqtani α ga burish natijasi',
          'cos α = x, sin α = y, tan α = sin α / cos α',
          "O'tkir burchakda eski ta'rif bilan mos keladi",
        ],
        exampleIdeas: ['150° = 5π/6', 'sin(5π/6) = 1/2', 'cos π = −1'],
      },
      {
        id: 'properties',
        kind: 'discover',
        title: 'Ishoralar, juft-toqlik va sinus grafigi',
        goal: "Birlik aylanadan funksiyalar xossalarini o'qib olish va y = sin x grafigini chizish",
        keyPoints: [
          'Choraklar bo‘yicha ishoralar',
          '−1 ≤ sin x ≤ 1, −1 ≤ cos x ≤ 1',
          'sin(−x) = −sin x, cos(−x) = cos x',
          'sin va cos davri 2π, tan davri π',
        ],
        exampleIdeas: ['cos 200° < 0', 'sin x grafigi: (π/2; 1), (π; 0), (3π/2; −1)'],
      },
      {
        id: 'identities',
        kind: 'theorem',
        title: 'Asosiy ayniyatlar va qo‘shish formulalari',
        goal: "sin²α + cos²α = 1 ni, cos(α − β) formulasini skalyar ko'paytma orqali isbotlash",
        keyPoints: [
          'x² + y² = 1 ⇒ sin²α + cos²α = 1',
          'cos(α − β) = cos α cos β + sin α sin β (skalyar ko‘paytma orqali)',
          'sin(α ± β), cos(α + β)',
          'sin 2α = 2 sin α cos α, cos 2α = cos²α − sin²α',
        ],
        exampleIdeas: ['2 sin 15° cos 15° = 1/2', 'cos 75° = (√6 − √2)/4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Eng sodda trigonometrik tenglamalar',
        goal: 'sin x = a, cos x = a, tan x = a tenglamalarning yechim formulalarini birlik aylanadan chiqarish',
        keyPoints: [
          'sin x = a: gorizontal chiziq aylanani ikki nuqtada kesadi',
          'x = (−1)ⁿ arcsin a + πn; x = ±arccos a + 2πn; x = arctan a + πn',
          '|a| > 1 da sin x = a va cos x = a yechimga ega emas',
          'Xususiy hollar: sin x = 0, cos x = 0, sin x = 1',
        ],
        exampleIdeas: ['sin x = 1/2', 'cos x = 1/2 → x = ±π/3 + 2πn'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: chorak ishorasi → tan orqali ifoda → qo‘shish formulasi → sin kx = a → kvadratga keltiriladigan tenglama',
        keyPoints: [
          'Asosiy ayniyat va chorak ishorasi',
          'Kasrni cos α ga bo‘lish',
          'Qo‘shish formulasi bilan aniq qiymat',
          'Argumenti kx bo‘lgan tenglama',
          'Yangi o‘zgaruvchi va |t| ≤ 1 sharti',
        ],
        exampleIdeas: [
          'sin α = 3/5, π/2 < α < π → cos α = −4/5, tan α = −3/4',
          'tan α = 2 → (sin α + cos α)/(sin α − cos α) = 3',
          'cos 75° = (√6 − √2)/4',
          'sin 2x = √3/2 → x = (−1)ⁿ π/6 + πn/2',
          '2cos²x − 3 sin x = 0 → x = (−1)ⁿ π/6 + πn',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Imtihonda ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          'Ildiz chiqarishda chorak ishorasini unutish',
          'sin 2α = 2 sin α deb yozish',
          'sin x = 1/2 ning ikkinchi seriyasini unutish',
          'sin x = 2 ni yechishga urinish',
        ],
        exampleIdeas: ['sin 60° = √3/2 ≠ 2 sin 30° = 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy g'oyalarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          'Birlik aylanada α burchakka burilgan nuqtaning abssissasi cos α, ordinatasi sin α, shuning uchun sinus va kosinus istalgan burchak uchun aniqlangan va qiymatlari −1 dan 1 gacha.',
          "Asosiy ayniyat sin²α + cos²α = 1 aylana tenglamasidan, qo'shish formulalari esa skalyar ko'paytmadan kelib chiqadi; ishorani doim chorakdan aniqlaymiz.",
          'sin x = a tenglamasi |a| ≤ 1 da x = (−1)ⁿ arcsin a + πn, cos x = a esa x = ±arccos a + 2πn yechimlarga ega, va ikkala seriyani ham yozish kerak.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`To'g'ri burchakli uchburchakda o'tkir burchak $\alpha$ uchun
\[ \sin\alpha = \frac{\text{qarshi katet}}{\text{gipotenuza}}, \qquad \cos\alpha = \frac{\text{yopishgan katet}}{\text{gipotenuza}}, \qquad \operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}. \]
\begin{center}
\begin{tabular}{ccc}
$\alpha$ & $\sin\alpha$ & $\cos\alpha$ \\
$30^\circ$ & $\frac{1}{2}$ & $\frac{\sqrt{3}}{2}$ \\
$45^\circ$ & $\frac{\sqrt{2}}{2}$ & $\frac{\sqrt{2}}{2}$ \\
$60^\circ$ & $\frac{\sqrt{3}}{2}$ & $\frac{1}{2}$
\end{tabular}
\end{center}
\begin{remark}
Bu ta'rif faqat $0^\circ < \alpha < 90^\circ$ uchun ma'noga ega: to'g'ri burchakli uchburchakda $150^\circ$ li burchak bo'lmaydi.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun trigonometriyani yangi bosqichga olib chiqamiz. Avval eslaymiz: to'g'ri burchakli uchburchakda sinus — qarshi katetning gipotenuzaga nisbati, kosinus — yopishgan katetning gipotenuzaga nisbati. Doskada asosiy qiymatlar jadvali.`,
          board: [
            { type: 'write', text: "O'tkir burchak uchun", color: BLUE },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \frac{1}{2}$, $\ \cos 30^\circ = \frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            {
              type: 'write',
              text: r`$\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\ \cos 60^\circ = \frac{1}{2}$`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qarang, $30^\circ$ ning sinusi $60^\circ$ ning kosinusiga teng. Bu tasodif emas: $\sin\alpha = \cos(90^\circ - \alpha)$, chunki bir burchakning qarshi kateti ikkinchisiga yopishgan katet. Endi tez savol.`,
          board: [{ type: 'write', text: r`$\sin\alpha = \cos(90^\circ - \alpha)$`, color: GREEN }],
          check: {
            question: r`$\cos 30^\circ \cdot \operatorname{tg} 60^\circ$ nimaga teng?`,
            choices: [r`$\frac{3}{2}$`, r`$\frac{\sqrt{3}}{2}$`, '$1$', r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{\sqrt{3}}{2} \cdot \sqrt{3} = \frac{3}{2}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Charxpalak radiusi $100$ m, uni $1$ birlik deb olamiz, markazi koordinatalar boshida. Kabina $(1; 0)$ nuqtadan soat miliga teskari yo'nalishda aylanadi. U $30^\circ$, $150^\circ$, $390^\circ$ ga burilganda markazga nisbatan qanday balandlikda bo'ladi?
\end{example}
$30^\circ$ uchun javob $\sin 30^\circ = \frac{1}{2}$. Lekin $150^\circ$ va $390^\circ$ li burchakli to'g'ri burchakli uchburchak yo'q. Shu bilan birga, kabina har to'liq aylanishda ($360^\circ$) o'sha joyga qaytadi — jarayon takrorlanadi. Bunday hollar uchun sinusning yangi, umumiyroq ta'rifi kerak.`,
      steps: [
        {
          say: r`Endi bir savol. Charxpalak aylanmoqda, kabina $30^\circ$ ga burildi — balandligi sinus $30^\circ$, ya'ni yarim. $150^\circ$ ga burilsa-chi? Yoki bir to'liq aylanib, yana $30^\circ$ — jami $390^\circ$? Uchburchakda bunday burchaklar yo'q-ku!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Charxpalak', color: BLUE },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(30), color: BLUE },
            { type: 'point', at: onCircle(30), label: '30°' },
            { type: 'line', from: [0, 0], to: onCircle(150), color: RED },
            { type: 'point', at: onCircle(150), label: '150°' },
          ],
        },
        {
          say: r`Qarang: $150^\circ$ dagi kabina ham $30^\circ$ dagidek balandlikda, faqat chap tomonda. $390^\circ$ da esa u aynan $30^\circ$ dagi joyda. Demak sinusni aylana yordamida ta'riflasak, u istalgan burchak uchun ishlaydi va takrorlanadi. Hozir buni aniq qilamiz.`,
          board: [
            { type: 'write', text: r`$h(150^\circ) = h(30^\circ) = \ ?$` },
            {
              type: 'write',
              text: r`$390^\circ = 360^\circ + 30^\circ$ — takrorlanadi`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
Radiusga teng uzunlikdagi yoyga tiralgan markaziy burchak \textbf{1 radian} deyiladi. To'liq aylana $2\pi$ radian, shuning uchun
\[ 180^\circ = \pi \text{ rad}, \qquad 1^\circ = \frac{\pi}{180} \text{ rad}, \qquad 1 \text{ rad} = \frac{180^\circ}{\pi} \approx 57^\circ. \]
\end{definition}
\begin{definition}
Markazi koordinatalar boshida, radiusi $1$ bo'lgan aylana \textbf{birlik aylana} deyiladi. $P_\alpha$ — $(1; 0)$ nuqtani $O$ atrofida $\alpha$ burchakka burishdan hosil bo'lgan nuqta ($\alpha > 0$ — soat miliga teskari). U holda
\[ \cos\alpha = x_{P_\alpha}, \qquad \sin\alpha = y_{P_\alpha}, \qquad \operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha} \ (\cos\alpha \ne 0). \]
\end{definition}
\begin{remark}
$0 < \alpha < \frac{\pi}{2}$ bo'lsa, $P_\alpha$ dan $Ox$ ga perpendikulyar tushirib, gipotenuzasi $1$ bo'lgan to'g'ri burchakli uchburchak olamiz: yangi ta'rif eskisi bilan mos keladi.
\end{remark}
\begin{example}
$150^\circ = \frac{5\pi}{6}$; $P_{5\pi/6} = \left(-\frac{\sqrt{3}}{2}; \frac{1}{2}\right)$, demak $\sin\frac{5\pi}{6} = \frac{1}{2}$, $\cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2}$. $P_\pi = (-1; 0)$: $\cos\pi = -1$, $\sin\pi = 0$.
\end{example}`,
      steps: [
        {
          say: r`Avval burchakni yangi birlikda o'lchaymiz. Radiusga teng yoyga tiralgan markaziy burchak — bir radian. Aylana uzunligi $2\pi R$, shuning uchun to'liq aylana $2\pi$ radian, yarim aylana esa $\pi$. Demak $180^\circ = \pi$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Radian o'lchov", color: BLUE },
            { type: 'formula', latex: r`180^\circ = \pi \text{ rad}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$90^\circ = \frac{\pi}{2}$, $\ 60^\circ = \frac{\pi}{3}$, $\ 30^\circ = \frac{\pi}{6}$`,
            },
            { type: 'write', text: r`$1 \text{ rad} = \frac{180^\circ}{\pi} \approx 57^\circ$` },
          ],
          check: {
            question: r`$150^\circ$ necha radian?`,
            choices: [
              r`$\frac{5\pi}{6}$`,
              r`$\frac{3\pi}{4}$`,
              r`$\frac{5\pi}{3}$`,
              r`$\frac{2\pi}{3}$`,
            ],
            answerIndex: 0,
            explanation: r`$150^\circ = 150 \cdot \frac{\pi}{180} = \frac{5\pi}{6}$.`,
          },
        },
        {
          say: r`Endi asosiy ta'rif. Radiusi bir bo'lgan birlik aylanani olamiz. $(1; 0)$ nuqtani $\alpha$ burchakka buramiz va $P_\alpha$ nuqtani olamiz. Uning abssissasi — kosinus, ordinatasi — sinus. Doskada aylana 4 katak radius bilan chizilgan: bir birlik — to'rt katak.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(30), color: RED },
            { type: 'line', from: onCircle(30), to: [onCircle(30)[0], 0], color: BLUE },
            { type: 'point', at: onCircle(30), label: 'Pα' },
            { type: 'angle', vertex: [0, 0], a: [U, 0], b: onCircle(30) },
            { type: 'formula', latex: r`P_\alpha = (\cos\alpha;\ \sin\alpha)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`O'tkir burchakda bu eski ta'rifning o'zi: gipotenuza bir, demak sinus — shunchaki qarshi katet uzunligi. Lekin endi istalgan burchak ishlaydi. $\frac{5\pi}{6}$ da nuqta chapda: $x = -\frac{\sqrt{3}}{2}$, $y = \frac{1}{2}$. $\pi$ da esa nuqta $(-1; 0)$.`,
          board: [
            {
              type: 'write',
              text: r`$\sin\frac{5\pi}{6} = \frac{1}{2}$, $\ \cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$P_\pi = (-1; 0)$: $\ \cos\pi = -1$, $\sin\pi = 0$` },
            {
              type: 'write',
              text: r`$\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$, $\ \cos\alpha \ne 0$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Charxpalak savoliga javob: $150^\circ$ da balandlik ham yarim, chunki $\sin\frac{5\pi}{6} = \frac{1}{2}$. $390^\circ$ da esa nuqta $30^\circ$ dagi joyda. Endi o'zingiz: $\frac{3\pi}{2}$ nuqtasi qayerda va uning sinusi nechaga teng?`,
          board: [
            {
              type: 'write',
              text: r`$\sin 390^\circ = \sin 30^\circ = \frac{1}{2}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$\sin\frac{3\pi}{2}$ nimaga teng?`,
            choices: ['$-1$', '$0$', '$1$', r`$\frac{3}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{3\pi}{2} = 270^\circ$: $P_{3\pi/2} = (0; -1)$, ordinatasi $-1$.`,
          },
        },
      ],
    },
    /* 4. properties (discover) */
    {
      materialLatex: r`\begin{property}
\begin{itemize}
\item Ishoralar: I chorakda hammasi musbat; II da faqat $\sin$; III da faqat $\operatorname{tg}$ va $\operatorname{ctg}$; IV da faqat $\cos$.
\item $-1 \le \sin x \le 1$, $\ -1 \le \cos x \le 1$ (nuqta birlik aylanada).
\item $\sin(-x) = -\sin x$ (toq), $\cos(-x) = \cos x$ (juft): $P_{-x}$ nuqta $P_x$ ga $Ox$ o'qqa nisbatan simmetrik.
\item $\sin(x + 2\pi) = \sin x$, $\cos(x + 2\pi) = \cos x$ — davr $2\pi$; $\operatorname{tg}(x + \pi) = \operatorname{tg} x$ — davr $\pi$.
\end{itemize}
\end{property}
$y = \sin x$ grafigi (sinusoida) $(0; 0)$, $\left(\frac{\pi}{2}; 1\right)$, $(\pi; 0)$, $\left(\frac{3\pi}{2}; -1\right)$, $(2\pi; 0)$ nuqtalardan o'tadi va har $2\pi$ da takrorlanadi; u koordinatalar boshiga nisbatan simmetrik (toq funksiya).`,
      steps: [
        {
          say: r`Birlik aylanadan funksiyalar xossalarini o'qib olamiz. Birinchi chorakda $x$ ham, $y$ ham musbat — hammasi musbat. Ikkinchida $y$ musbat, $x$ manfiy — faqat sinus musbat. Uchinchida ikkalasi manfiy, ularning bo'linmasi tangens musbat. To'rtinchida faqat kosinus.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: U },
            { type: 'point', at: [2.5, 2.5], label: 'I: hammasi +' },
            { type: 'point', at: [-6, 2.5], label: 'II: sin +' },
            { type: 'point', at: [-6, -2.5], label: 'III: tan +' },
            { type: 'point', at: [2.5, -2.5], label: 'IV: cos +' },
          ],
          check: {
            question: r`$\cos 200^\circ$ ning ishorasi qanday?`,
            choices: ['Manfiy', 'Musbat', 'Nolga teng'],
            answerIndex: 0,
            explanation: r`$180^\circ < 200^\circ < 270^\circ$ — III chorak, u yerda abssissa manfiy, demak $\cos 200^\circ < 0$.`,
          },
        },
        {
          say: r`Yana ikki xossa. Nuqta aylanada yotadi, shuning uchun sinus ham, kosinus ham minus bir va bir orasida. Burchak ishorasini almashtirsak, nuqta $Ox$ o'qqa nisbatan aks etadi: kosinus o'zgarmaydi — juft, sinus ishorasini almashtiradi — toq.`,
          board: [
            { type: 'write', text: r`$-1 \le \sin x \le 1$, $\ -1 \le \cos x \le 1$` },
            { type: 'write', text: r`$\sin(-x) = -\sin x$ — toq`, color: BLUE },
            { type: 'write', text: r`$\cos(-x) = \cos x$ — juft`, color: BLUE },
            {
              type: 'write',
              text: r`Davr: $\sin, \cos$ — $2\pi$; $\ \operatorname{tg}$ — $\pi$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi sinusni funksiya sifatida chizamiz: gorizontal o'qda burchak radianlarda, vertikalda uning sinusi. Qarang: $\frac{\pi}{2}$ da maksimum bir, $\pi$ da nol, $\frac{3\pi}{2}$ da minimum minus bir, $2\pi$ da yana nol — va to'lqin takrorlanadi. Bu sinusoida.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = \sin x$ — sinusoida`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'sin(x)', color: BLUE },
            { type: 'point', at: [1.57, 1], label: 'π/2' },
            { type: 'point', at: [3.14, 0], label: 'π' },
            { type: 'point', at: [4.71, -1], label: '3π/2' },
            { type: 'point', at: [6.28, 0], label: '2π' },
          ],
        },
      ],
    },
    /* 5. identities (theorem) */
    {
      materialLatex: r`\begin{theorem}[asosiy trigonometrik ayniyat]
Istalgan $\alpha$ uchun $\sin^2\alpha + \cos^2\alpha = 1$.
\end{theorem}
\begin{proof}
$P_\alpha(\cos\alpha; \sin\alpha)$ nuqta birlik aylanada yotadi, aylana tenglamasi esa $x^2 + y^2 = 1$.
\end{proof}
Natija: $1 + \operatorname{tg}^2\alpha = \frac{1}{\cos^2\alpha}$ (ayniyatni $\cos^2\alpha$ ga bo'lamiz).
\begin{theorem}[ayirmaning kosinusi]
$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.
\end{theorem}
\begin{proof}
$\vec{OP_\alpha} = (\cos\alpha; \sin\alpha)$ va $\vec{OP_\beta} = (\cos\beta; \sin\beta)$ vektorlarning uzunligi $1$, ular orasidagi burchak $\alpha - \beta$ (umumiy holda burchak $\alpha - \beta$ dan $2\pi$ ga karrali songa va ishorasi bilan farq qilishi mumkin, kosinus esa juft va davriy). Skalyar ko'paytmani ikki usulda yozamiz:
\[ 1 \cdot 1 \cdot \cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta. \]
\end{proof}
\begin{property}
$\beta$ ni $-\beta$ ga almashtirib va $\cos\left(\frac{\pi}{2} - x\right) = \sin x$ dan foydalanib:
\[ \cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta, \qquad \sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta, \]
\[ \sin 2\alpha = 2\sin\alpha\cos\alpha, \qquad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1. \]
\end{property}`,
      steps: [
        {
          say: r`Endi teoremalar. Birinchisi — asosiy ayniyat, va uning isboti bir qatorda! $P_\alpha$ nuqta birlik aylanada yotadi, aylana tenglamasi esa $x^2 + y^2 = 1$. $x$ o'rniga kosinus, $y$ o'rniga sinus qo'yamiz — tamom.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$P_\alpha(\cos\alpha; \sin\alpha)$: $\ x^2 + y^2 = 1$` },
            { type: 'formula', latex: r`\sin^2\alpha + \cos^2\alpha = 1` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\cos^2\alpha$ ga bo'lamiz:` },
            { type: 'write', text: r`$1 + \operatorname{tg}^2\alpha = \frac{1}{\cos^2\alpha}$` },
          ],
        },
        {
          say: r`Ikkinchisi chiroyli: o'tgan yilgi vektorlar yordam beradi. $\vec{OP_\alpha}$ va $\vec{OP_\beta}$ — uzunligi bir bo'lgan vektorlar, orasidagi burchak $\alpha - \beta$. Skalyar ko'paytmani ta'rif bo'yicha va koordinatalar bo'yicha yozamiz — ayirmaning kosinusi formulasi tayyor!`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(70), color: BLUE },
            { type: 'line', from: [0, 0], to: onCircle(20), color: GREEN },
            { type: 'point', at: onCircle(70), label: 'Pα' },
            { type: 'point', at: onCircle(20), label: 'Pβ' },
            {
              type: 'write',
              text: r`$\vec{OP_\alpha} \cdot \vec{OP_\beta} = 1 \cdot 1 \cdot \cos(\alpha - \beta)$`,
            },
            {
              type: 'formula',
              latex: r`\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bundan qolgan formulalar kelib chiqadi: $\beta$ o'rniga $-\beta$ qo'ysak, yig'indining kosinusi chiqadi. $\alpha = \beta$ desak — ikkilangan burchak formulalari. Masalan, $2\sin 15^\circ\cos 15^\circ$ — bu $\sin 30^\circ$. Qani, hisoblang.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$`,
            },
            {
              type: 'write',
              text: r`$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$`,
            },
            { type: 'formula', latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha` },
            { type: 'formula', latex: r`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$2\sin 15^\circ \cos 15^\circ$ nimaga teng?`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{\sqrt{3}}{2}$`, '$1$', r`$2\sin 15^\circ$`],
            answerIndex: 0,
            explanation: r`$2\sin\alpha\cos\alpha = \sin 2\alpha$, demak $\sin 30^\circ = \frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[eng sodda tenglamalar, $n \in \mathbb{Z}$]
\begin{itemize}
\item $\sin x = a$, $|a| \le 1$: $\ x = (-1)^n \arcsin a + \pi n$ (ya'ni $x = \arcsin a + 2\pi n$ yoki $x = \pi - \arcsin a + 2\pi n$).
\item $\cos x = a$, $|a| \le 1$: $\ x = \pm\arccos a + 2\pi n$.
\item $\operatorname{tg} x = a$: $\ x = \arctan a + \pi n$.
\item $|a| > 1$ bo'lsa, $\sin x = a$ va $\cos x = a$ yechimga ega emas.
\end{itemize}
\end{rule}
Bu yerda $\arcsin a \in \left[-\frac{\pi}{2}; \frac{\pi}{2}\right]$ — sinusi $a$ ga teng burchak, $\arccos a \in [0; \pi]$ — kosinusi $a$ ga teng burchak.
\begin{remark}
Xususiy hollar: $\sin x = 0 \iff x = \pi n$; $\ \cos x = 0 \iff x = \frac{\pi}{2} + \pi n$; $\ \sin x = 1 \iff x = \frac{\pi}{2} + 2\pi n$.
\end{remark}
\begin{example}
$\sin x = \frac{1}{2}$: $x = \frac{\pi}{6} + 2\pi n$ yoki $x = \frac{5\pi}{6} + 2\pi n$, qisqacha $x = (-1)^n \frac{\pi}{6} + \pi n$.
\end{example}`,
      steps: [
        {
          say: r`Endi tenglamalar. $\sin x = \frac{1}{2}$ ni birlik aylanada yechamiz: ordinatasi yarim bo'lgan nuqtalarni qidiramiz. Qarang, $y = \frac{1}{2}$ gorizontal chiziq aylanani ikki nuqtada kesadi: $\frac{\pi}{6}$ va $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$. Va har biriga $2\pi n$ qo'shiladi.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [-6, 2], to: [6, 2], color: RED },
            { type: 'point', at: onCircle(30), label: 'π/6' },
            { type: 'point', at: onCircle(150), label: '5π/6' },
            {
              type: 'write',
              text: r`$\sin x = \frac{1}{2}$: $\ x = \frac{\pi}{6} + 2\pi n$, $\ x = \frac{5\pi}{6} + 2\pi n$`,
            },
          ],
        },
        {
          say: r`Umumiy holda ikkala seriyani bitta formulaga yig'ishadi: $(-1)^n \arcsin a + \pi n$. Kosinus uchun esa vertikal chiziq aylanani $Ox$ o'qqa simmetrik ikki nuqtada kesadi, shuning uchun plyus-minus. Tangens davri $\pi$, demak bitta seriya yetarli.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n \in \mathbb{Z}$`, color: BLUE },
            { type: 'formula', latex: r`\sin x = a \Rightarrow x = (-1)^n \arcsin a + \pi n` },
            { type: 'formula', latex: r`\cos x = a \Rightarrow x = \pm\arccos a + 2\pi n` },
            {
              type: 'formula',
              latex: r`\operatorname{tg} x = a \Rightarrow x = \arctan a + \pi n`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Muhim ogohlantirish: sinus va kosinus minus bir va bir orasida, shuning uchun $\sin x = 2$ ning yechimi yo'q. Xususiy hollarni ham eslab qoling — ularda formula soddaroq. Endi $\cos x = \frac{1}{2}$ ni o'zingiz yeching.`,
          board: [
            { type: 'write', text: r`$|a| > 1$: yechim yo'q!`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$\sin x = 0 \iff x = \pi n$` },
            { type: 'write', text: r`$\cos x = 0 \iff x = \frac{\pi}{2} + \pi n$` },
          ],
          check: {
            question: r`$\cos x = \frac{1}{2}$ tenglamaning yechimlari qaysi?`,
            choices: [
              r`$x = \pm\frac{\pi}{3} + 2\pi n$`,
              r`$x = \frac{\pi}{3} + \pi n$`,
              r`$x = \pm\frac{\pi}{6} + 2\pi n$`,
              r`$x = (-1)^n \frac{\pi}{3} + \pi n$`,
            ],
            answerIndex: 0,
            explanation: r`$\arccos\frac{1}{2} = \frac{\pi}{3}$, kosinus uchun $x = \pm\arccos a + 2\pi n$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$\sin\alpha = \frac{3}{5}$, $\frac{\pi}{2} < \alpha < \pi$. $\cos\alpha$ va $\operatorname{tg}\alpha$ ni toping.
\end{example}
\begin{solution}
$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$. II chorakda $\cos\alpha < 0$, demak $\cos\alpha = -\frac{4}{5}$, $\operatorname{tg}\alpha = \frac{3/5}{-4/5} = -\frac{3}{4}$.
\end{solution}
\begin{example}
$\operatorname{tg}\alpha = 2$. $\frac{\sin\alpha + \cos\alpha}{\sin\alpha - \cos\alpha}$ ni hisoblang.
\end{example}
\begin{solution}
Surat va maxrajni $\cos\alpha \ne 0$ ga bo'lamiz: $\frac{\operatorname{tg}\alpha + 1}{\operatorname{tg}\alpha - 1} = \frac{3}{1} = 3$.
\end{solution}
\begin{example}
$\cos 75^\circ$ ni hisoblang.
\end{example}
\begin{solution}
\[ \cos(45^\circ + 30^\circ) = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}. \]
\end{solution}
\begin{example}
$\sin 2x = \frac{\sqrt{3}}{2}$ tenglamani yeching.
\end{example}
\begin{solution}
$2x = (-1)^n \frac{\pi}{3} + \pi n$, demak $x = (-1)^n \frac{\pi}{6} + \frac{\pi n}{2}$, $n \in \mathbb{Z}$.
\end{solution}
\begin{example}[imtihon darajasi]
$2\cos^2 x - 3\sin x = 0$ tenglamani yeching.
\end{example}
\begin{solution}
$\cos^2 x = 1 - \sin^2 x$: $2 - 2\sin^2 x - 3\sin x = 0$, ya'ni $2\sin^2 x + 3\sin x - 2 = 0$. $t = \sin x$, $|t| \le 1$: $2t^2 + 3t - 2 = 0$, $t = \frac{1}{2}$ yoki $t = -2$ (yaroqsiz). $\sin x = \frac{1}{2}$, $x = (-1)^n \frac{\pi}{6} + \pi n$. Tekshirish ($x = \frac{\pi}{6}$): $2 \cdot \frac{3}{4} - 3 \cdot \frac{1}{2} = 0$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: $\sin\alpha = \frac{3}{5}$, burchak ikkinchi chorakda. Asosiy ayniyatdan kosinus kvadrati $\frac{16}{25}$. Ildiz chiqarganda ishora chorakdan olinadi: ikkinchi chorakda kosinus manfiy!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\sin\alpha = \frac{3}{5}$, $\ \frac{\pi}{2} < \alpha < \pi$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$` },
            {
              type: 'write',
              text: r`II chorak: $\cos\alpha < 0 \Rightarrow \cos\alpha = -\frac{4}{5}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\operatorname{tg}\alpha = \frac{3}{5} : \left(-\frac{4}{5}\right) = -\frac{3}{4}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchisi: faqat tangens ma'lum, ikki. Hiyla — surat va maxrajni kosinusga bo'lamiz, shunda hamma joyda tangens qoladi. $\frac{2 + 1}{2 - 1}$ — uch. Uchinchisi: $75^\circ = 45^\circ + 30^\circ$, yig'indining kosinusi formulasi.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{\sin\alpha + \cos\alpha}{\sin\alpha - \cos\alpha} = \frac{\operatorname{tg}\alpha + 1}{\operatorname{tg}\alpha - 1} = \frac{3}{1} = 3$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`3) $\cos 75^\circ = \cos 45^\circ \cos 30^\circ - \sin 45^\circ \sin 30^\circ$`,
            },
            {
              type: 'write',
              text: r`$= \frac{\sqrt{6}}{4} - \frac{\sqrt{2}}{4} = \frac{\sqrt{6} - \sqrt{2}}{4}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$\operatorname{tg}\alpha = 3$ bo'lsa, $\frac{2\sin\alpha - \cos\alpha}{\sin\alpha + \cos\alpha}$ nimaga teng?`,
            choices: [r`$\frac{5}{4}$`, r`$\frac{5}{2}$`, '$1$', r`$\frac{7}{4}$`],
            answerIndex: 0,
            explanation: r`$\cos\alpha$ ga bo'lamiz: $\frac{2 \cdot 3 - 1}{3 + 1} = \frac{5}{4}$.`,
          },
        },
        {
          say: r`To'rtinchisi: $\sin 2x = \frac{\sqrt{3}}{2}$. Avval $2x$ ni butunligicha topamiz: $(-1)^n \frac{\pi}{3} + \pi n$. Keyin hammasini ikkiga bo'lamiz — e'tibor bering, $\pi n$ ham bo'linadi va $\frac{\pi n}{2}$ bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $\sin 2x = \frac{\sqrt{3}}{2}$`, color: BLUE },
            { type: 'write', text: r`$2x = (-1)^n \frac{\pi}{3} + \pi n$` },
            {
              type: 'write',
              text: r`$x = (-1)^n \frac{\pi}{6} + \frac{\pi n}{2}$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasi: $2\cos^2 x - 3\sin x = 0$. Ikki xil funksiya bor — bittasiga keltiramiz: kosinus kvadratini $1 - \sin^2 x$ bilan almashtiramiz. Natijada sinusga nisbatan kvadrat tenglama chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $2\cos^2 x - 3\sin x = 0$`, color: BLUE },
            { type: 'write', text: r`$2(1 - \sin^2 x) - 3\sin x = 0$` },
            { type: 'write', text: r`$2\sin^2 x + 3\sin x - 2 = 0$` },
            { type: 'write', text: r`$t = \sin x$, $\ |t| \le 1$: $\ 2t^2 + 3t - 2 = 0$` },
          ],
        },
        {
          say: r`Diskriminant $9 + 16 = 25$, ildizlar yarim va minus ikki. Minus ikki yaroqsiz — sinus bunday qiymat qabul qilmaydi. Demak $\sin x = \frac{1}{2}$ va javob ikki seriya. Tekshiramiz: $2 \cdot \frac{3}{4} - 3 \cdot \frac{1}{2} = 0$ — to'g'ri!`,
          board: [
            { type: 'write', text: r`$t_1 = \frac{1}{2}$, $\ t_2 = -2$ — yaroqsiz`, color: RED },
            { type: 'write', text: r`$\sin x = \frac{1}{2}$` },
            {
              type: 'write',
              text: r`$x = (-1)^n \frac{\pi}{6} + \pi n$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$[0; 2\pi)$ oraliqda $2\cos^2 x - 3\sin x = 0$ tenglamaning nechta ildizi bor?`,
            choices: ['$2$', '$1$', '$4$', '$0$'],
            answerIndex: 0,
            explanation: r`$\sin x = \frac{1}{2}$: oraliqda $x = \frac{\pi}{6}$ va $x = \frac{5\pi}{6}$ — ikkita ildiz.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ildiz chiqarishda ishorani chorakdan aniqlamaslik: $\sin\alpha = \frac{3}{5}$, $\frac{\pi}{2} < \alpha < \pi$ bo'lsa, $\cos\alpha = +\frac{4}{5}$ emas, $-\frac{4}{5}$.
\end{remark}
\begin{remark}[2-xato]
$\sin 2\alpha = 2\sin\alpha$ deb yozish. Masalan, $\sin 60^\circ = \frac{\sqrt{3}}{2} \approx 0{,}87$, lekin $2\sin 30^\circ = 1$. To'g'risi: $\sin 2\alpha = 2\sin\alpha\cos\alpha$.
\end{remark}
\begin{remark}[3-xato]
$\sin x = \frac{1}{2}$ ning faqat $x = \frac{\pi}{6} + 2\pi n$ seriyasini yozib, $x = \frac{5\pi}{6} + 2\pi n$ ni unutish. Gorizontal chiziq aylanani \emph{ikki} nuqtada kesadi.
\end{remark}
\begin{remark}[4-xato]
$\sin x = 2$ yoki yordamchi tenglamaning $t = -2$ ildizidan $x$ izlash: $|\sin x| \le 1$, bunday $x$ yo'q.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — ishora. Ko'pchilik ildizdan doim musbat sonni yozadi. Lekin chorak ishorani hal qiladi: ikkinchi chorakda kosinus manfiy. Ikkinchi xato: $\sin 2\alpha$ ni $2\sin\alpha$ deb yozish. Tekshiring: $\sin 60^\circ$ taxminan 0,87, $2\sin 30^\circ$ esa bir.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`II chorak: $\cos\alpha = +\frac{4}{5}$ ✗ $\ -\frac{4}{5}$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$\sin 2\alpha = 2\sin\alpha$ ✗`, color: RED },
            { type: 'write', text: r`$\sin 60^\circ \approx 0{,}87 \ne 2\sin 30^\circ = 1$` },
            { type: 'write', text: r`$\sin 2\alpha = 2\sin\alpha\cos\alpha$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — seriyani yo'qotish. Kalkulyator yoki jadval faqat bitta burchakni beradi: $\frac{\pi}{6}$. Lekin aylanaga qarang: ordinatasi yarim bo'lgan ikkinchi nuqta ham bor — $\frac{5\pi}{6}$. Uni unutsangiz, yarim javob yo'qoladi.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [-6, 2], to: [6, 2], color: RED },
            { type: 'point', at: onCircle(30), label: 'π/6 ✓' },
            { type: 'point', at: onCircle(150), label: '5π/6 ✓' },
            {
              type: 'write',
              text: r`Faqat $x = \frac{\pi}{6} + 2\pi n$ — yarim javob!`,
              color: RED,
            },
          ],
        },
        {
          say: r`To'rtinchisi: sinus ikkiga teng bo'la olmaydi. Yordamchi tenglamada $t = -2$ chiqsa, uni darhol tashlaymiz. Qani, qaysi tenglama yechimga ega emasligini toping.`,
          board: [
            { type: 'write', text: r`$|\sin x| \le 1$, $\ |\cos x| \le 1$`, color: GRAY },
            { type: 'write', text: r`$\sin x = 2$ — yechim yo'q`, color: RED },
          ],
          check: {
            question: 'Qaysi tenglama yechimga ega emas?',
            choices: [
              r`$\cos x = \frac{\pi}{3}$`,
              r`$\sin x = -\frac{\sqrt{2}}{2}$`,
              r`$\operatorname{tg} x = 5$`,
              r`$\cos x = -1$`,
            ],
            answerIndex: 0,
            explanation: r`$\frac{\pi}{3} \approx 1{,}05 > 1$, kosinus esa $1$ dan katta bo'lmaydi. Tangens istalgan qiymatni qabul qiladi.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $180^\circ = \pi$; $P_\alpha = (\cos\alpha; \sin\alpha)$ — birlik aylana nuqtasi; $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.
\item Ishoralar choraklar bo'yicha; $\sin$ toq, $\cos$ juft; davr $2\pi$ ($\operatorname{tg}$ uchun $\pi$).
\item $\sin^2\alpha + \cos^2\alpha = 1$; $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$; $\sin 2\alpha = 2\sin\alpha\cos\alpha$.
\item $\sin x = a$: $x = (-1)^n\arcsin a + \pi n$; $\cos x = a$: $x = \pm\arccos a + 2\pi n$; $|a| > 1$ da yechim yo'q.
\end{itemize}
\textbf{Keyingi mavzular:} trigonometrik tengsizliklar, $y = \cos x$ va $y = \operatorname{tg} x$ grafiklari, garmonik tebranishlar.`,
      steps: [
        {
          say: r`Xulosa. Birlik aylana — trigonometriyaning yuragi: nuqtaning abssissasi kosinus, ordinatasi sinus. Undan ishoralar, juft-toqlik, davriylik va asosiy ayniyat bevosita kelib chiqadi, qo'shish formulalari esa skalyar ko'paytmadan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`P_\alpha = (\cos\alpha;\ \sin\alpha)` },
            { type: 'write', text: r`$\sin^2\alpha + \cos^2\alpha = 1$` },
            {
              type: 'write',
              text: r`$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$`,
            },
            { type: 'write', text: r`$\sin x = a$: $(-1)^n\arcsin a + \pi n$` },
          ],
        },
        {
          say: r`Tenglamalarda uch qoida: $|a| \le 1$ ni tekshiring, ikkala seriyani yozing, ishorani chorakdan oling. Keyingi darsda trigonometrik tengsizliklarni yechamiz — u yerda ham birlik aylana asosiy yordamchimiz bo'ladi. Omad!`,
          board: [
            { type: 'write', text: r`$|a| \le 1$ → ikki seriya → chorak ishorasi`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Keyin: trigonometrik tengsizliklar' },
          ],
        },
      ],
    },
  ],
};
