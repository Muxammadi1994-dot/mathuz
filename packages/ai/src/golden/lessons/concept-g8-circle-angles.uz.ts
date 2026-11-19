import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Aylana doskada markazi (0; 0), radiusi 5 katak; nuqta aylanada gradus bo'yicha. */
const R = 5;
const on = (deg: number): P => [
  Math.round(R * Math.cos((deg * Math.PI) / 180) * 100) / 100,
  Math.round(R * Math.sin((deg * Math.PI) / 180) * 100) / 100,
];
const circle = () => [
  { type: 'circle' as const, center: [0, 0] as P, r: R },
  { type: 'point' as const, at: [0, 0] as P, label: 'O' },
];

/** 8-sinf. Tushuncha darsi: markaziy va ichki chizilgan burchaklar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s6',
  conceptId: 'g8-circle-angles',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Markaziy va ichki chizilgan burchaklar',
    objectives: [
      'Markaziy va ichki chizilgan burchakni, ular tiralgan yoyni ajrata oladi',
      'Ichki chizilgan burchak haqidagi teoremani isbotlay oladi',
      "Bir yoyga tiralgan burchaklar tengligi va diametrga tiralgan burchak to'g'ri ekanini qo'llay oladi",
      'Yoylar nisbati berilgan masalalarda uchburchak burchaklarini topa oladi',
      'Vatar radiusga teng bo‘lgan holdagi ikki javobni (30° va 150°) ajrata oladi',
    ],
    prerequisites: [
      'Aylana, radius, vatar, diametr',
      'Teng yonli uchburchak xossasi',
      'Uchburchak tashqi burchagi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: aylana va tashqi burchak',
        goal: 'Aylana elementlari va uchburchak tashqi burchagini yangilash',
        keyPoints: [
          'Radius, vatar, yoy, 360°',
          'Tashqi burchak = ikki qo‘shni bo‘lmagan burchak yig‘indisi',
        ],
        exampleIdeas: ['30° va 30° → tashqi burchak 60°'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Darvozani bir xil burchakda ko‘ramiz',
        goal: 'Aylanadagi turli nuqtalardan vatar bir xil burchakda ko‘rinishini savol qilib qo‘yish',
        keyPoints: ['Darvoza ustunlari aylanada, futbolchilar ham aylanada'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'O‘lchab ko‘ramiz',
        goal: 'Markaziy burchak 90° bo‘lganda ichki chizilgan burchaklar 45° ekanini payqash',
        keyPoints: ['∠AOB = 90°', 'Uch xil C nuqta: hammasida 45°'],
        exampleIdeas: ['∠AOB = 120° → ?'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Teorema va uning isboti',
        goal: 'Ichki chizilgan burchak yoyning yarmi; isbot uch holda; natijalar',
        keyPoints: [
          'Ta’riflar',
          'Isbot: tomon diametr bo‘yicha (teng yonli uchburchak)',
          'Markaz ichkarida/tashqarida — diametr o‘tkazamiz',
          'Natijalar: bir yoyga tiralgan burchaklar teng; diametrga tiralgan burchak 90°',
        ],
        exampleIdeas: ['Diametrga tiralgan burchak'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qaysi yoy? — algoritm',
        goal: 'Burchak tiralgan yoyni to‘g‘ri tanlash va hisoblash',
        keyPoints: [
          'Yoy burchak ichida, uchi esa yoyda emas',
          'Markaziy = yoy, ichki = yoy/2',
          'Ikkinchi yoy 360° − yoy',
        ],
        exampleIdeas: ['Yoy 140°'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'To‘g‘ridan hisoblash → diametr → yoylar nisbati → vatar = radius',
        keyPoints: [
          'Markaziy 80° → ichki',
          'Ichki 35° → markaziy',
          'AB diametr, ∠CAB = 28°',
          'Yoylar 2 : 3 : 4',
          'Vatar radiusga teng',
        ],
        exampleIdeas: ['40°', '70°', '62°', '40°, 60°, 80°', '30° yoki 150°'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Yarmini unutish, teskari ko‘paytirish, noto‘g‘ri yoyni olish',
        keyPoints: [
          'Ichki burchakni markaziyga teng deb olish',
          'Ikki marta katta deb olish',
          'Uchi yotgan yoyni olish',
        ],
        exampleIdeas: ['Markaziy 100°, uchi kichik yoyda → 130°'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Tushunchani jamlash',
        keyPoints: [
          'Markaziy burchak = yoy, ichki chizilgan = yoyning yarmi.',
          'Bir yoyga tiralgan ichki burchaklar teng.',
          'Diametrga tiralgan burchak — 90°.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Aylana} — markaz $O$ dan bir xil $R$ masofada yotgan nuqtalar. Aylananing ikki nuqtasini tutashtiruvchi kesma — \textbf{vatar}, markazdan o'tuvchi vatar — \textbf{diametr}. Ikki nuqta aylanani ikki \textbf{yoy}ga bo'ladi; butun aylana $360^\circ$.

Uchburchakning \textbf{tashqi burchagi} unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng. Ikki radius va vatar hosil qilgan $AOB$ uchburchak teng yonli: $OA = OB = R$, demak $\angle A = \angle B$.`,
      steps: [
        {
          say: r`Salom! Bugun aylanadagi burchaklar bilan tanishamiz — geometriyaning eng chiroyli teoremalaridan biri shu yerda. Avval aylana elementlarini eslaylik: markaz, radius, vatar va yoy. Butun aylana uch yuz oltmish gradus.`,
          board: [
            ...circle(),
            { type: 'line', from: [0, 0], to: on(53.13), color: BLUE },
            { type: 'line', from: on(216.87), to: on(323.13), color: RED },
            { type: 'point', at: on(216.87), label: 'A' },
            { type: 'point', at: on(323.13), label: 'B' },
            { type: 'write', text: r`$OA = OB = R$ — radius`, color: BLUE },
            { type: 'write', text: r`$AB$ — vatar, butun aylana $360^\circ$` },
          ],
        },
        {
          say: r`Ikki radius va vatar teng yonli uchburchak hosil qiladi, chunki radiuslar teng — demak asosidagi burchaklar ham teng. Yana bir fakt kerak bo'ladi: uchburchakning tashqi burchagi unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng.`,
          board: [
            { type: 'write', text: r`$OA = OB \Rightarrow \angle A = \angle B$` },
            {
              type: 'write',
              text: 'Tashqi burchak = qo‘shni bo‘lmagan ikkisi yig‘indisi',
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Uchburchakning ikki burchagi o'ttiz gradusdan. Uchinchi uchidagi tashqi burchak necha gradus?`,
          board: [
            {
              type: 'write',
              text: r`$30^\circ$, $\ 30^\circ$ → tashqi burchak $= \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`Ikki burchagi $30^\circ$ dan bo'lgan uchburchakning uchinchi uchidagi tashqi burchagi:`,
            choices: [r`$120^\circ$`, r`$60^\circ$`, r`$30^\circ$`, r`$150^\circ$`],
            answerIndex: 1,
            explanation: r`Tashqi burchak $= 30^\circ + 30^\circ = 60^\circ$ (ichki burchak $120^\circ$, $180^\circ - 120^\circ = 60^\circ$).`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Futbol maydonida darvoza ustunlari $A$ va $B$ nuqtalarda. Murabbiy futbolchilarni shunday joylashtirmoqchi: har biri darvozani bir xil burchak ostida ko'rsin. Futbolchilar $A$ va $B$ dan o'tuvchi aylanada tursa, bunga erishiladimi? Boshqacha aytganda: aylananing $AB$ vatarini aylanadagi turli nuqtalardan qaraganda ko'rish burchagi o'zgaradimi?`,
      steps: [
        {
          say: r`Endi bir masala. Darvoza ustunlari A va B nuqtalarda. Ikki futbolchi A va B dan o'tuvchi aylananing turli joylarida turibdi: biri o'rtada, ikkinchisi chetroqda. Kim darvozani kengroq burchakda ko'radi? Birinchi qarashda o'rtadagi futbolchi kabi tuyuladi.`,
          board: [
            { type: 'newPage' },
            ...circle(),
            { type: 'line', from: on(233.13), to: on(306.87), color: BLUE },
            { type: 'point', at: on(233.13), label: 'A' },
            { type: 'point', at: on(306.87), label: 'B' },
            { type: 'line', from: on(90), to: on(233.13) },
            { type: 'line', from: on(90), to: on(306.87) },
            { type: 'line', from: on(143.13), to: on(233.13), color: RED },
            { type: 'line', from: on(143.13), to: on(306.87), color: RED },
            { type: 'write', text: 'Kim darvozani kengroq ko‘radi?', color: BLUE },
          ],
        },
        {
          say: r`Transportir bilan o'lchasak, hayron qolasiz: aylananing bir yoyidagi hamma nuqtalardan darvoza bir xil burchakda ko'rinadi! Nega bunday? Va bu burchak markaziy burchak bilan qanday bog'langan? Bugun shuni aniqlaymiz.`,
          board: [
            { type: 'write', text: 'O‘lchasak — burchaklar bir xil!', color: RED },
            { type: 'write', text: 'Nega? Markaziy burchak bilan bog‘lanish?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Aylanada $A$ va $B$ nuqtalarni $\angle AOB = 90^\circ$ bo'ladigan qilib olamiz. Katta yoyda uch xil $C_1$, $C_2$, $C_3$ nuqtani olib, $\angle AC_1B$, $\angle AC_2B$, $\angle AC_3B$ ni transportir bilan o'lchaymiz: har safar $45^\circ$. $\angle AOB = 120^\circ$ uchun tajriba $60^\circ$ beradi. Uchi aylanada bo'lgan burchak markaziy burchakning yarmiga teng chiqmoqda.`,
      steps: [
        {
          say: r`Keling, o'zimiz tajriba qilamiz. A va B nuqtalarni markaziy burchak A O B to'qson gradus bo'ladigan qilib olamiz. Endi aylananing katta yoyida C nuqtani olib, A C B burchakni o'lchaymiz: qirq besh gradus.`,
          board: [
            { type: 'newPage' },
            ...circle(),
            { type: 'line', from: [0, 0], to: on(0), color: BLUE },
            { type: 'line', from: [0, 0], to: on(90), color: BLUE },
            { type: 'angle', vertex: [0, 0], a: on(0), b: on(90) },
            { type: 'point', at: on(0), label: 'A' },
            { type: 'point', at: on(90), label: 'B' },
            { type: 'line', from: on(233.13), to: on(0), color: RED },
            { type: 'line', from: on(233.13), to: on(90), color: RED },
            { type: 'angle', vertex: on(233.13), a: on(0), b: on(90) },
            { type: 'point', at: on(233.13), label: 'C' },
            { type: 'write', text: r`$\angle AOB = 90^\circ$, $\ \angle ACB = 45^\circ$` },
          ],
        },
        {
          say: r`C nuqtani boshqa joyga — chapga, keyin pastga suramiz. Har safar qirq besh gradus! Markaziy burchakni bir yuz yigirma gradus qilsak, aylanadagi burchak oltmish gradus chiqadi. Qonuniyat ko'rindi: uchi aylanada bo'lgan burchak markaziy burchakning yarmiga teng.`,
          board: [
            { type: 'write', text: r`$C_1, C_2, C_3$: $\ 45^\circ$, $\ 45^\circ$, $\ 45^\circ$` },
            { type: 'write', text: r`$\angle AOB = 120^\circ$: $\ \angle ACB = 60^\circ$` },
            { type: 'write', text: r`$\angle ACB = \frac{1}{2}\angle AOB$ ?`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qonuniyatni sinab ko'ring. Markaziy burchak A O B bir yuz qirq gradus. Katta yoydagi C nuqtadan A B vatar qanday burchakda ko'rinadi?`,
          board: [
            { type: 'write', text: r`$\angle AOB = 140^\circ$: $\ \angle ACB = \ ?$`, color: RED },
          ],
          check: {
            question: r`$\angle AOB = 140^\circ$ bo'lsa, katta yoydagi $C$ uchun $\angle ACB$:`,
            choices: [r`$140^\circ$`, r`$280^\circ$`, r`$70^\circ$`, r`$40^\circ$`],
            answerIndex: 2,
            explanation: r`Markaziy burchakning yarmi: $140^\circ : 2 = 70^\circ$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
Uchi aylana markazida bo'lgan burchak \textbf{markaziy burchak}, uchi aylanada yotib, tomonlari aylanani kesadigan burchak \textbf{ichki chizilgan burchak} deyiladi. Burchak ichida yotgan yoy — burchak \textbf{tiralgan yoy}. Yoyning gradus o'lchovi unga tiralgan markaziy burchakka teng.
\end{definition}
\begin{theorem}[ichki chizilgan burchak]
Ichki chizilgan burchak o'zi tiralgan yoyning yarmiga, ya'ni shu yoyga tiralgan markaziy burchakning yarmiga teng: $\angle ACB = \frac{1}{2}\angle AOB$.
\end{theorem}
\begin{proof}
\emph{1-hol: $CA$ tomon diametr.} $\triangle OCB$ da $OC = OB$, demak $\angle OCB = \angle OBC$. $\angle AOB$ — shu uchburchakning tashqi burchagi: $\angle AOB = \angle OCB + \angle OBC = 2\angle ACB$.

\emph{2-hol: markaz burchak ichida.} $CD$ diametrni o'tkazamiz: $\angle ACB = \angle ACD + \angle DCB = \frac{1}{2}\angle AOD + \frac{1}{2}\angle DOB = \frac{1}{2}\angle AOB$.

\emph{3-hol: markaz burchakdan tashqarida} — xuddi shunday, yig'indi o'rniga ayirma olinadi.
\end{proof}
\begin{property}[natijalar]
1) Bir yoyga tiralgan ichki chizilgan burchaklar teng. 2) Diametrga tiralgan ichki chizilgan burchak to'g'ri: $\frac{1}{2} \cdot 180^\circ = 90^\circ$.
\end{property}`,
      steps: [
        {
          say: r`Avval aniq nomlar. Uchi markazda bo'lgan burchak — markaziy burchak. Uchi aylanada yotgani — ichki chizilgan burchak. Burchak ichida qolgan yoy — u tiralgan yoy. Teorema: ichki chizilgan burchak o'zi tiralgan yoyning yarmiga teng.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: 'Markaziy: uchi $O$ da; ichki chizilgan: uchi aylanada',
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\angle ACB = \frac{1}{2}\angle AOB = \frac{1}{2}\smile AB`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Isbotni eng oddiy holdan boshlaymiz: burchakning bir tomoni diametr. O C B uchburchakda O C va O B radiuslar, demak u teng yonli va C hamda B dagi burchaklar teng. A O B burchak esa shu uchburchakning tashqi burchagi — u ikki ichki burchak yig'indisi, ya'ni C burchakning ikki karrasi.`,
          board: [
            ...circle(),
            { type: 'line', from: on(180), to: on(0), color: BLUE },
            { type: 'line', from: on(180), to: on(53.13), color: RED },
            { type: 'line', from: [0, 0], to: on(53.13), color: RED },
            { type: 'point', at: on(180), label: 'C' },
            { type: 'point', at: on(0), label: 'A' },
            { type: 'point', at: on(53.13), label: 'B' },
            { type: 'angle', vertex: on(180), a: on(0), b: on(53.13) },
            { type: 'angle', vertex: [0, 0], a: on(0), b: on(53.13) },
            { type: 'write', text: r`$OC = OB \Rightarrow \angle OCB = \angle OBC$` },
            {
              type: 'write',
              text: r`$\angle AOB = \angle OCB + \angle OBC = 2\angle ACB$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Markaz burchak ichida bo'lsa, C dan diametr o'tkazamiz. Burchak ikki bo'lakka bo'linadi, har bir bo'lak birinchi holga to'g'ri keladi — ularni qo'shamiz. Markaz tashqarida bo'lsa, ayiramiz. Ikki muhim natija: bir yoyga tiralgan burchaklar teng — futbolchilar sirri shu! Va diametrga tiralgan burchak to'qson gradus.`,
          board: [
            { type: 'newPage' },
            ...circle(),
            { type: 'line', from: on(270), to: on(90), color: BLUE },
            { type: 'line', from: on(270), to: on(143.13), color: RED },
            { type: 'line', from: on(270), to: on(36.87), color: RED },
            { type: 'point', at: on(270), label: 'C' },
            { type: 'point', at: on(90), label: 'D' },
            { type: 'point', at: on(143.13), label: 'A' },
            { type: 'point', at: on(36.87), label: 'B' },
            {
              type: 'write',
              text: r`$\angle ACB = \frac{1}{2}\angle AOD + \frac{1}{2}\angle DOB$`,
            },
            { type: 'write', text: r`Diametrga tiralgan burchak $= 90^\circ$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz. A B — aylana diametri, C esa aylananing boshqa nuqtasi. A C B burchak necha gradus? Diametr qanday yoyga tiralishini o'ylang.`,
          board: [{ type: 'write', text: r`$AB$ — diametr: $\ \angle ACB = \ ?$`, color: RED }],
          check: {
            question: r`$AB$ diametr, $C$ aylanada. $\angle ACB$ nechaga teng?`,
            choices: [r`$180^\circ$`, r`$90^\circ$`, r`$45^\circ$`, r`$C$ ga bog'liq`],
            answerIndex: 1,
            explanation: r`Diametr aylanani $180^\circ$ li ikki yoyga bo'ladi: $\angle ACB = \frac{1}{2} \cdot 180^\circ = 90^\circ$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[aylanadagi burchakni topish]
\begin{enumerate}
\item Burchak qaysi yoyga tiralganini aniqlang: yoy burchak \emph{ichida} yotadi, burchak uchi bu yoyda \emph{yotmaydi}.
\item Markaziy burchak $=$ yoy; ichki chizilgan burchak $= \frac{1}{2}$ yoy.
\item Kerak bo'lsa, ikkinchi yoyni toping: $360^\circ -$ yoy.
\item Bir yoyga tiralgan boshqa ichki chizilgan burchaklarni qidiring — ular teng.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Endi usul. Eng muhim qadam — burchak qaysi yoyga tiralganini topish. A va B nuqtalar aylanani ikki yoyga bo'ladi. Burchak tiralgan yoy burchak ichida yotadi, burchakning uchi esa unda emas, ikkinchi yoyda bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Tiralgan yoy — burchak ichida', color: BLUE },
            { type: 'write', text: 'Uchi bu yoyda yotmaydi!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`2) Markaziy $=$ yoy, ichki $= \frac{1}{2}$ yoy`, color: BLUE },
            { type: 'write', text: r`3) Ikkinchi yoy: $360^\circ -$ yoy`, color: BLUE },
          ],
        },
        {
          say: r`Masalan, A B kichik yoyi bir yuz qirq gradus. Uchi katta yoyda bo'lgan burchak kichik yoyga tiraladi — yetmish gradus. Uchi kichik yoyda bo'lgan burchak esa katta yoyga tiraladi: uch yuz oltmish ayiruv bir yuz qirq — ikki yuz yigirma, yarmi — bir yuz o'n gradus.`,
          board: [
            ...circle(),
            { type: 'point', at: on(-20), label: 'A' },
            { type: 'point', at: on(120), label: 'B' },
            { type: 'line', from: on(230), to: on(-20), color: RED },
            { type: 'line', from: on(230), to: on(120), color: RED },
            { type: 'point', at: on(230), label: 'C' },
            { type: 'line', from: on(50), to: on(-20), color: GREEN },
            { type: 'line', from: on(50), to: on(120), color: GREEN },
            { type: 'point', at: on(50), label: 'D' },
            { type: 'write', text: r`$\smile AB = 140^\circ$: $\ \angle ACB = 70^\circ$` },
            {
              type: 'write',
              text: r`$\angle ADB = \frac{1}{2}(360^\circ - 140^\circ) = 110^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Endi siz. Chizmadagi C va D burchaklarining yig'indisi necha gradus? Bu tasodifiy son emas — yetmish qo'shuv bir yuz o'nni hisoblab, sababini o'ylang.`,
          board: [{ type: 'write', text: r`$\angle ACB + \angle ADB = \ ?$`, color: RED }],
          check: {
            question: r`Bir vatarga aylananing turli yoylaridan qaragan ikki ichki chizilgan burchak yig'indisi:`,
            choices: [r`$360^\circ$`, r`$90^\circ$`, r`$180^\circ$`, r`yoyga bog'liq`],
            answerIndex: 2,
            explanation: r`$\frac{1}{2}x + \frac{1}{2}(360^\circ - x) = 180^\circ$. Masalan, $70^\circ + 110^\circ = 180^\circ$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\angle AOB = 80^\circ$. Shu yoyga tiralgan ichki chizilgan burchakni toping. Ichki chizilgan burchak $35^\circ$ bo'lsa, markaziy burchak qancha?
\end{example}
\begin{solution}
$\frac{80^\circ}{2} = 40^\circ$; $\ 2 \cdot 35^\circ = 70^\circ$.
\end{solution}
\begin{example}
$AB$ — diametr, $C$ aylanada, $\angle CAB = 28^\circ$. $\angle ABC$ ni toping.
\end{example}
\begin{solution}
$\angle ACB = 90^\circ$ (diametrga tiralgan). $\ \angle ABC = 90^\circ - 28^\circ = 62^\circ$.
\end{solution}
\begin{example}
$A$, $B$, $C$ nuqtalar aylanani $2 : 3 : 4$ nisbatdagi yoylarga bo'ladi. $\triangle ABC$ burchaklarini toping.
\end{example}
\begin{solution}
$2x + 3x + 4x = 360^\circ$, $x = 40^\circ$: yoylar $80^\circ$, $120^\circ$, $160^\circ$. Har bir burchak qarshisidagi yoyning yarmi: $40^\circ$, $60^\circ$, $80^\circ$ (yig'indi $180^\circ$ — tekshiruv).
\end{solution}
\begin{example}[imtihon darajasi]
Aylananing $AB$ vatari radiusga teng. $AB$ vatar aylana nuqtalaridan qanday burchak ostida ko'rinadi?
\end{example}
\begin{solution}
$OA = OB = AB = R$ — $\triangle AOB$ teng tomonli, $\angle AOB = 60^\circ$. Kichik yoy $60^\circ$, katta yoy $300^\circ$. Uchi katta yoyda: $30^\circ$; uchi kichik yoyda: $150^\circ$. Javob: $30^\circ$ yoki $150^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi to'g'ridan-to'g'ri: markaziy burchak sakson gradus — shu yoyga tiralgan ichki chizilgan burchak qirq gradus. Teskarisi: ichki chizilgan burchak o'ttiz besh bo'lsa, markaziy — yetmish. Yarmi va ikki karrasi — chalkashtirmang.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\angle AOB = 80^\circ \Rightarrow \angle ACB = 40^\circ$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\angle ACB = 35^\circ \Rightarrow \angle AOB = 70^\circ$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: A B diametr, C A B burchak yigirma sakkiz gradus. C burchak diametrga tiralgan — demak to'qson gradus. Qolgan burchakni uchburchak burchaklari yig'indisidan toping.`,
          board: [
            ...circle(),
            { type: 'line', from: on(180), to: on(0), color: BLUE },
            { type: 'line', from: on(180), to: on(53.13), color: RED },
            { type: 'line', from: on(0), to: on(53.13), color: RED },
            { type: 'point', at: on(180), label: 'A' },
            { type: 'point', at: on(0), label: 'B' },
            { type: 'point', at: on(53.13), label: 'C' },
            { type: 'angle', vertex: on(53.13), a: on(180), b: on(0) },
            { type: 'write', text: r`2) $AB$ — diametr, $\ \angle CAB = 28^\circ$`, color: BLUE },
            { type: 'write', text: r`$\angle ACB = 90^\circ$` },
          ],
          check: {
            question: r`$\angle ABC$ nechaga teng?`,
            choices: [r`$28^\circ$`, r`$62^\circ$`, r`$152^\circ$`, r`$56^\circ$`],
            answerIndex: 1,
            explanation: r`$\angle ABC = 180^\circ - 90^\circ - 28^\circ = 62^\circ$.`,
          },
        },
        {
          say: r`Uchinchisi: A, B, C nuqtalar aylanani ikkiga uchga to'rt nisbatdagi yoylarga bo'ladi. To'qqizta teng qism uch yuz oltmish gradus, bir qism — qirq. Yoylar sakson, bir yuz yigirma va bir yuz oltmish. Uchburchakning har bir burchagi qarshisidagi yoyning yarmi: qirq, oltmish, sakson. Yig'indisi bir yuz sakson — tekshiruv o'tdi.`,
          board: [
            { type: 'newPage' },
            ...circle(),
            {
              type: 'polygon',
              points: [on(210), on(290), on(50)],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'write',
              text: r`3) $2x + 3x + 4x = 360^\circ$, $\ x = 40^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`Yoylar: $80^\circ$, $\ 120^\circ$, $\ 160^\circ$` },
            {
              type: 'write',
              text: r`Burchaklar: $40^\circ$, $\ 60^\circ$, $\ 80^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Vatar radiusga teng. U aylana nuqtalaridan qanday burchakda ko'rinadi? A O B uchburchakda uchala tomon radiusga teng — u teng tomonli, markaziy burchak oltmish gradus. Endi diqqat: aylananing ikki yoyi bor. Ikkala holni ham ko'rib chiqing.`,
          board: [
            { type: 'newPage' },
            ...circle(),
            { type: 'polygon', points: [[0, 0], on(-30), on(30)] },
            { type: 'point', at: on(-30), label: 'A' },
            { type: 'point', at: on(30), label: 'B' },
            { type: 'line', from: on(180), to: on(-30), color: RED },
            { type: 'line', from: on(180), to: on(30), color: RED },
            { type: 'point', at: on(180), label: 'C' },
            {
              type: 'write',
              text: r`4) $OA = OB = AB = R$, $\ \angle AOB = 60^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`Yoylar: $60^\circ$ va $300^\circ$` },
          ],
          check: {
            question: r`Radiusga teng vatar aylana nuqtalaridan qanday burchakda ko'rinadi?`,
            choices: [
              r`faqat $30^\circ$`,
              r`faqat $60^\circ$`,
              r`$30^\circ$ yoki $150^\circ$`,
              r`$60^\circ$ yoki $120^\circ$`,
            ],
            answerIndex: 2,
            explanation: r`Uchi katta yoyda: $\frac{60^\circ}{2} = 30^\circ$; uchi kichik yoyda: $\frac{300^\circ}{2} = 150^\circ$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ichki chizilgan burchakni markaziy burchakka teng deb olish: $\angle AOB = 80^\circ$ da «$\angle ACB = 80^\circ$» \emph{noto'g'ri}, $40^\circ$.
\end{remark}
\begin{remark}[2-xato]
Teskari tomonga hisoblash: ichki chizilgan burchak $35^\circ$ bo'lsa, «markaziy $17{,}5^\circ$» \emph{noto'g'ri}. Markaziy burchak har doim \emph{katta}: $70^\circ$.
\end{remark}
\begin{remark}[3-xato]
Noto'g'ri yoyni olish. Uchi kichik yoyda yotgan burchak katta yoyga tiraladi. $\angle AOB = 100^\circ$ bo'lsa, uchi kichik yoyda bo'lgan $\angle ADB = \frac{1}{2}(360^\circ - 100^\circ) = 130^\circ$, $50^\circ$ emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — yarmini unutish: ichki chizilgan burchakni markaziyga teng deb yozish. Ikkinchisi — teskari hisoblash: ichki chizilgan burchakdan markaziyni topishda ikkiga bo'lib yuborish. Eslab qoling: markaziy burchak har doim ikki marta katta.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\angle AOB = 80^\circ$: $\ \angle ACB = 80^\circ$ ✗ $\quad 40^\circ$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\angle ACB = 35^\circ$: $\ \angle AOB = 17{,}5^\circ$ ✗ $\quad 70^\circ$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'Markaziy — doim 2 marta katta', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato eng nozik — noto'g'ri yoyni olish. Agar burchak uchi kichik yoyda yotsa, burchak katta yoyga tiraladi va o'tmas bo'ladi. Chizmaga qarang: D nuqta kichik yoyda, uning burchagi katta yoyning yarmi.`,
          board: [
            ...circle(),
            { type: 'point', at: on(-50), label: 'A' },
            { type: 'point', at: on(50), label: 'B' },
            { type: 'line', from: [0, 0], to: on(-50), color: BLUE },
            { type: 'line', from: [0, 0], to: on(50), color: BLUE },
            { type: 'line', from: on(0), to: on(-50), color: RED },
            { type: 'line', from: on(0), to: on(50), color: RED },
            { type: 'point', at: on(0), label: 'D' },
            { type: 'write', text: r`Uchi kichik yoyda → katta yoyga tiraladi`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Chizmada markaziy burchak A O B yuz gradus. D nuqta kichik yoyda yotadi. A D B burchak necha gradus?`,
          board: [
            { type: 'write', text: r`$\angle AOB = 100^\circ$, $\ D$ — kichik yoyda`, color: RED },
          ],
          check: {
            question: r`$\angle ADB$ nechaga teng?`,
            choices: [r`$50^\circ$`, r`$100^\circ$`, r`$130^\circ$`, r`$260^\circ$`],
            answerIndex: 2,
            explanation: r`$\angle ADB$ katta yoyga tiralgan: $\frac{1}{2}(360^\circ - 100^\circ) = 130^\circ$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Markaziy burchak $=$ tiralgan yoy; ichki chizilgan burchak $= \frac{1}{2}$ yoy.
\item Bir yoyga tiralgan ichki chizilgan burchaklar teng.
\item Diametrga tiralgan ichki chizilgan burchak $90^\circ$.
\item Bir vatarga turli yoylardan qaragan ichki chizilgan burchaklar yig'indisi $180^\circ$.
\item Avval burchak qaysi yoyga tiralganini aniqlang.
\end{itemize}
\textbf{Keyingi mavzular:} aylanaga ichki chizilgan to'rtburchak (qarama-qarshi burchaklar yig'indisi $180^\circ$), urinma va vatar orasidagi burchak, sinuslar teoremasi $\frac{a}{\sin A} = 2R$.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Markaziy burchak yoyga teng, ichki chizilgan burchak — yoyning yarmi. Shundan ikki muhim natija chiqadi: bir yoyga tiralgan burchaklar teng, diametrga tiralgan burchak esa to'g'ri burchak. Har safar avval burchak qaysi yoyga tiralganini aniqlang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`\angle ACB = \frac{1}{2}\angle AOB = \frac{1}{2}\smile AB`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Bir yoyga tiralganlar teng' },
            { type: 'write', text: r`Diametrga tiralgan $= 90^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Bu teorema keyingi mavzularning kaliti: aylanaga ichki chizilgan to'rtburchakda qarama-qarshi burchaklar yig'indisi bir yuz sakson gradus ekani ham, sinuslar teoremasi ham shundan chiqadi. Milliy sertifikatda aylana masalalarining deyarli yarmi shu teoremaga tayanadi. Omad!`,
          board: [
            {
              type: 'write',
              text: r`Keyin: ichki chizilgan to'rtburchak, $\frac{a}{\sin A} = 2R$`,
            },
          ],
        },
      ],
    },
  ],
};
