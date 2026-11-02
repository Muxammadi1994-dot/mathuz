import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const O: P = [0, 0];
/** Markazi koordinata boshida, radiusi 4 bo'lgan aylana. */
const circle4 = { type: 'circle' as const, center: O, r: 4 };
const seg = (from: P, to: P, color?: string) => ({ type: 'line' as const, from, to, color });
const pt = (at: P, label: string) => ({ type: 'point' as const, at, label });

// Aylana (R = 4) ustidagi nuqtalar
const A: P = [-3.06, -2.57]; // 220°
const B: P = [3.06, -2.57]; // 320°
const C: P = [0, 4]; // 90°
const D: P = [-3.46, 2]; // 150°

/** 8-sinf. Markaziy va ichki chizilgan burchaklar; ichki va tashqi chizilgan aylanalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s6',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Aylana: ichki chizilgan burchaklar va aylanalar',
    objectives: [
      'Markaziy va ichki chizilgan burchakni ajrata oladi va yoy bilan bog‘lay oladi',
      'Ichki chizilgan burchak haqidagi teoremani aytib, isbotlay oladi',
      'Diametrga tiralgan burchak va ichki chizilgan to‘rtburchak xossalarini qo‘llay oladi',
      'Uchburchakka ichki va tashqi chizilgan aylana markazlarini aniqlay oladi',
      '$R$, $r$ va $S = pr$ formulalari yordamida masalalar yecha oladi',
    ],
    prerequisites: [
      'Aylana, radius, diametr, vatar',
      'Uchburchak burchaklari yig‘indisi',
      'Teng yonli uchburchak xossalari',
      'Pifagor teoremasi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: aylana va uning elementlari',
        goal: 'Radius, vatar, diametr, yoy tushunchalarini yangilash',
        keyPoints: [
          'Aylananing barcha nuqtalari markazdan bir xil masofada',
          'Vatar — aylananing ikki nuqtasini tutashtiruvchi kesma',
          r`Butun aylana $360^\circ$ li yoy`,
        ],
        exampleIdeas: ['Diametr — eng uzun vatar'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'Hayotiy savol: qayerdan qaraganda darvoza bir xil burchak ostida ko‘rinadi?',
        keyPoints: ['Futbolchi qaysi nuqtalardan bir xil burchakda zarba bera oladi?'],
        exampleIdeas: ['Darvoza ustunlari — vatar uchlari'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Qonuniyatni topamiz',
        goal: 'Ichki chizilgan burchak markaziy burchakning yarmi ekanini payqash',
        keyPoints: [
          r`Markaziy burchak $100^\circ$`,
          r`Ichki chizilgan burchak $50^\circ$`,
          'Bir yoyga tiralgan barcha ichki burchaklar teng',
        ],
        exampleIdeas: [r`$\angle AOB = 100^\circ$, $\angle ACB = \angle ADB = 50^\circ$`],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Ichki chizilgan burchak haqidagi teorema',
        goal: 'Teoremani ifodalash, isbotlash va natijalarini chiqarish',
        keyPoints: [
          r`$\angle ACB = \frac{1}{2}\angle AOB$`,
          'Isbot: teng yonli uchburchak va tashqi burchak',
          r`Diametrga tiralgan burchak $90^\circ$`,
          r`Ichki chizilgan to‘rtburchakda $\angle A + \angle C = 180^\circ$`,
        ],
        exampleIdeas: [],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Ichki va tashqi chizilgan aylanalar',
        goal: 'Markazlar qayerda yotishi va asosiy formulalar',
        keyPoints: [
          'Ichki aylana markazi — bissektrisalar kesishgan nuqta',
          'Tashqi aylana markazi — o‘rta perpendikulyarlar kesishgan nuqta',
          r`To‘g‘ri burchakli uchburchakda $R = \frac{c}{2}$, $r = \frac{a + b - c}{2}$`,
          '$S = pr$',
        ],
        exampleIdeas: ['6, 8, 10: $R = 5$, $r = 2$'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: burchak → to‘rtburchak → radiuslar → trapetsiya',
        keyPoints: [
          'Markaziy burchakdan ichki burchak',
          'Ichki chizilgan to‘rtburchak',
          'Teng yonli uchburchakda $r$',
          'Aylanaga tashqi chizilgan trapetsiya',
        ],
        exampleIdeas: [
          r`$110^\circ \to 55^\circ$`,
          r`$\angle A = 75^\circ \to \angle C = 105^\circ$`,
          '10, 10, 12: $r = 3$',
          'asoslar 2 va 8: yon tomon 5, $h = 4$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ko‘p uchraydigan xatolarni ko‘rib, sababini tushunish',
        keyPoints: [
          'Ichki burchakni markaziy burchakka teng deb olish',
          '$S = pr$ da to‘liq perimetrni qo‘yish',
          '$R$ va $r$ ni adashtirish',
        ],
        exampleIdeas: [r`$110^\circ$ ✗`, r`$S = 2\cdot 12 \cdot 2$ ✗`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          r`Ichki chizilgan burchak o'zi tiralgan yoyning yarmiga, ya'ni shu yoyga tiralgan markaziy burchakning yarmiga teng; diametrga tiralgan burchak $90^\circ$.`,
          r`Aylanaga ichki chizilgan to'rtburchakda qarama-qarshi burchaklar yig'indisi $180^\circ$, aylanaga tashqi chizilgan to'rtburchakda qarama-qarshi tomonlar yig'indilari teng.`,
          r`Ichki aylana markazi bissektrisalar, tashqi aylana markazi o'rta perpendikulyarlar kesishgan nuqtada yotadi; $S = pr$, to'g'ri burchakli uchburchakda $R = \frac{c}{2}$.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
Tekislikning berilgan $O$ nuqtadan bir xil $R$ masofada yotgan barcha nuqtalari \textbf{aylana} deyiladi; $O$ — markaz, $R$ — radius.
\end{definition}
Aylananing ikki nuqtasini tutashtiruvchi kesma \textbf{vatar}, markazdan o'tuvchi vatar \textbf{diametr} deyiladi ($d = 2R$, diametr — eng uzun vatar). Vatarning uchlari aylanani ikki \textbf{yoy}ga ajratadi; butun aylana $360^\circ$ ga teng.
\begin{definition}
Uchi aylana markazida bo'lgan burchak \textbf{markaziy burchak} deyiladi. Yoyning gradus o'lchovi unga tiralgan markaziy burchakka teng: $\smile AB = \angle AOB$.
\end{definition}`,
      steps: [
        {
          say: r`Salom! Bugun aylana bilan bog'liq burchaklarni o'rganamiz. Avval doskaga aylana chizaman: markazi $O$, radiusi 4. Aylananing har bir nuqtasi markazdan aynan 4 birlik uzoqlikda.`,
          board: [
            { type: 'write', text: 'Aylana va uning elementlari', color: BLUE },
            circle4,
            pt(O, 'O'),
            seg(O, C, BLUE),
            pt(C, 'C'),
            seg(A, B),
            pt(A, 'A'),
            pt(B, 'B'),
            { type: 'write', text: '$OC = R$ — radius, $AB$ — vatar' },
          ],
        },
        {
          say: r`$A$ va $B$ nuqtalar aylanani ikki yoyga bo'ladi. Uchi markazda bo'lgan $AOB$ burchak — markaziy burchak. Yoyning gradus o'lchovi aynan shu markaziy burchakka teng deb olinadi. Butun aylana esa $360^\circ$.`,
          board: [
            seg(O, A, RED),
            seg(O, B, RED),
            { type: 'angle', vertex: O, a: A, b: B },
            { type: 'write', text: r`$\smile AB = \angle AOB$`, color: RED },
            { type: 'write', text: r`Butun aylana: $360^\circ$` },
          ],
          check: {
            question: r`$\angle AOB = 100^\circ$ bo'lsa, katta $AB$ yoy necha gradus?`,
            choices: [r`$260^\circ$`, r`$100^\circ$`, r`$200^\circ$`],
            answerIndex: 0,
            explanation: r`Ikki yoy birgalikda butun aylana: $360^\circ - 100^\circ = 260^\circ$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Futbolchi darvozaga zarba bermoqchi. Darvoza ustunlari $A$ va $B$ nuqtalarda. Maydonning qaysi nuqtalaridan darvoza bir xil burchak ostida ko'rinadi?
\end{example}
Javob kutilmagan: $A$ va $B$ orqali o'tuvchi aylananing bir yoyidagi barcha nuqtalardan darvoza \emph{bir xil} burchak ostida ko'rinadi. Buning sababi — ichki chizilgan burchak haqidagi teorema.`,
      steps: [
        {
          say: r`Hayotiy savol. Futbolchi darvozaga zarba bermoqchi. Darvoza ustunlari $A$ va $B$. Futbolchi turgan joydan darvoza qandaydir burchak ostida ko'rinadi — burchak qancha katta bo'lsa, gol urish shuncha oson.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Darvoza qanday burchakda ko‘rinadi?', color: BLUE },
            seg([-2, -5], [2, -5], RED),
            pt([-2, -5], 'A'),
            pt([2, -5], 'B'),
            seg([-2, -5], [-1, 2]),
            seg([2, -5], [-1, 2]),
            pt([-1, 2], 'F'),
          ],
        },
        {
          say: r`Savol: maydonning qaysi nuqtalaridan darvoza aynan bir xil burchak ostida ko'rinadi? To'g'ri chiziqdami, aylanadami? Javob — aylana bo'ylab! Nega shunday ekanini bugungi teorema tushuntiradi.`,
          board: [
            { type: 'write', text: r`$\angle AFB$ — qaysi nuqtalarda bir xil?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{definition}
Uchi aylanada yotgan va tomonlari aylanani kesib o'tuvchi (vatarlardan iborat) burchak \textbf{ichki chizilgan burchak} deyiladi.
\end{definition}
Tajriba: $\angle AOB = 100^\circ$ bo'lgan aylanani chizamiz va katta yoyda $C$, $D$ nuqtalarni olamiz. Transportir bilan o'lchasak, $\angle ACB = 50^\circ$ va $\angle ADB = 50^\circ$ chiqadi. Ichki chizilgan burchak markaziy burchakning \emph{yarmiga} teng va nuqta qayerda olinishiga bog'liq emas.`,
      steps: [
        {
          say: r`Keling, o'zimiz qonuniyatni topamiz. Markaziy burchak $AOB$ 100 gradus. Endi aylananing yuqori qismida $C$ nuqtani olaman va uni $A$ va $B$ bilan tutashtiraman. Uchi aylanada yotgan bu burchak — ichki chizilgan burchak.`,
          board: [
            { type: 'newPage' },
            circle4,
            pt(O, 'O'),
            seg(O, A, RED),
            seg(O, B, RED),
            { type: 'angle', vertex: O, a: A, b: B },
            pt(A, 'A'),
            pt(B, 'B'),
            seg(C, A, BLUE),
            seg(C, B, BLUE),
            pt(C, 'C'),
            { type: 'angle', vertex: C, a: A, b: B },
          ],
        },
        {
          say: r`Transportir bilan o'lchasak, $ACB$ burchak 50 gradus chiqadi — markaziy burchakning aynan yarmi. Endi boshqa nuqta, $D$ ni olamiz. Yana 50 gradus! Nuqta qayerda bo'lmasin, bir yoyga tiralgan ichki burchaklar teng.`,
          board: [
            seg(D, A, GREEN),
            seg(D, B, GREEN),
            pt(D, 'D'),
            { type: 'write', text: r`$\angle AOB = 100^\circ$`, color: RED },
            { type: 'write', text: r`$\angle ACB = \angle ADB = 50^\circ$`, color: BLUE },
          ],
        },
        {
          say: r`Siz qanday o'ylaysiz, qanday qonuniyat bor? Markaziy burchak 140 gradus bo'lsa, shu yoyga tiralgan ichki chizilgan burchak necha gradus bo'ladi?`,
          board: [{ type: 'write', text: r`$\angle AOB = 140^\circ \Rightarrow \angle ACB = ?$` }],
          check: {
            question: r`Markaziy burchak $140^\circ$. Shu yoyga tiralgan ichki chizilgan burchak?`,
            choices: [r`$70^\circ$`, r`$140^\circ$`, r`$280^\circ$`, r`$40^\circ$`],
            answerIndex: 0,
            explanation: r`Ichki chizilgan burchak markaziy burchakning yarmi: $140^\circ : 2 = 70^\circ$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[ichki chizilgan burchak]
Ichki chizilgan burchak o'zi tiralgan yoyning yarmiga teng:
\[ \angle ACB = \tfrac{1}{2}\smile AB = \tfrac{1}{2}\angle AOB. \]
\end{theorem}
\begin{proof}
Burchakning bir tomoni diametr bo'lgan holni qaraymiz: $\angle ABC$, bunda $BC$ markaz $O$ dan o'tadi. $OA = OB = R$, demak $\triangle AOB$ teng yonli va $\angle OAB = \angle OBA = x$. $\angle AOC$ — $\triangle AOB$ ning tashqi burchagi, shuning uchun
\[ \angle AOC = \angle OAB + \angle OBA = 2x. \]
Demak $\angle ABC = x = \frac{1}{2}\angle AOC$. Umumiy holda burchak diametr yordamida ikki shunday burchakning yig'indisi yoki ayirmasiga ajratiladi.
\end{proof}
\begin{corollary}
\begin{enumerate}
\item Bir yoyga tiralgan ichki chizilgan burchaklar teng.
\item Diametrga tiralgan ichki chizilgan burchak to'g'ri burchak ($90^\circ$).
\item Aylanaga ichki chizilgan to'rtburchakning qarama-qarshi burchaklari yig'indisi $180^\circ$.
\end{enumerate}
\end{corollary}`,
      steps: [
        {
          say: r`Endi qonuniyatni teorema sifatida yozamiz: ichki chizilgan burchak o'zi tiralgan yoyning yarmiga teng. Isbotlaymiz. Eng sodda holni olamiz: burchakning bir tomoni $BC$ diametr, ya'ni markazdan o'tadi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\angle ACB = \tfrac{1}{2}\angle AOB` },
            { type: 'box', color: RED },
            circle4,
            seg([-4, 0], [4, 0]),
            seg([-4, 0], [1.37, 3.76], BLUE),
            seg(O, [1.37, 3.76], RED),
            pt([-4, 0], 'B'),
            pt([4, 0], 'C'),
            pt([1.37, 3.76], 'A'),
            pt(O, 'O'),
          ],
        },
        {
          say: r`$OA$ va $OB$ — ikkalasi radius, demak $AOB$ uchburchak teng yonli, asosidagi burchaklar teng — $x$ deymiz. $AOC$ burchak esa shu uchburchakning tashqi burchagi, u ikki ichki burchak yig'indisiga teng: $2x$. Demak $ABC$ burchak markaziy burchakning yarmi!`,
          board: [
            { type: 'write', text: r`$OA = OB = R \Rightarrow \angle OAB = \angle OBA = x$` },
            { type: 'write', text: r`$\angle AOC = x + x = 2x$ (tashqi burchak)` },
            { type: 'write', text: r`$\angle ABC = x = \frac{1}{2}\angle AOC$`, color: GREEN },
          ],
        },
        {
          say: r`Teoremadan uchta muhim natija chiqadi. Diametrga tiralgan burchak — yarim aylana, ya'ni 180 gradusning yarmi — 90 gradus. Ichki chizilgan to'rtburchakda qarama-qarshi burchaklar birgalikda butun aylanaga tiraladi, shuning uchun yig'indisi 180 gradus.`,
          board: [
            { type: 'newPage' },
            circle4,
            seg([-4, 0], [4, 0]),
            {
              type: 'polygon',
              points: [
                [-4, 0],
                [4, 0],
                [2, 3.46],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'angle', vertex: [2, 3.46], a: [-4, 0], b: [4, 0] },
            {
              type: 'write',
              text: r`$AB$ — diametr $\Rightarrow \angle ACB = 90^\circ$`,
              color: RED,
            },
            { type: 'write', text: r`To'rtburchakda: $\angle A + \angle C = 180^\circ$` },
          ],
          check: {
            question: r`$AB$ — aylana diametri, $C$ — aylanadagi nuqta, $\angle CAB = 35^\circ$. $\angle CBA$ = ?`,
            choices: [r`$55^\circ$`, r`$35^\circ$`, r`$145^\circ$`, r`$90^\circ$`],
            answerIndex: 0,
            explanation: r`Diametrga tiralgan $\angle ACB = 90^\circ$, shuning uchun $\angle CBA = 180^\circ - 90^\circ - 35^\circ = 55^\circ$.`,
          },
        },
      ],
    },
    /* 5. define */
    {
      materialLatex: r`\begin{definition}
Aylana uchburchakning barcha tomonlariga urinsa, u uchburchakka \textbf{ichki chizilgan} deyiladi; aylana uchburchakning barcha uchlaridan o'tsa, u uchburchakka \textbf{tashqi chizilgan} deyiladi.
\end{definition}
\begin{theorem}
Ichki chizilgan aylananing markazi — uchburchak bissektrisalarining kesishish nuqtasi; tashqi chizilgan aylananing markazi — tomonlarga o'tkazilgan o'rta perpendikulyarlarning kesishish nuqtasi.
\end{theorem}
\begin{property}
\begin{itemize}
\item Har qanday uchburchak uchun $S = pr$, bunda $p = \frac{a + b + c}{2}$ — yarim perimetr.
\item To'g'ri burchakli uchburchakda tashqi aylana markazi gipotenuza o'rtasida: $R = \frac{c}{2}$; ichki aylana radiusi $r = \frac{a + b - c}{2}$.
\item To'rtburchakka aylana ichki chizish mumkin $\iff$ $AB + CD = BC + AD$; tashqi chizish mumkin $\iff$ $\angle A + \angle C = 180^\circ$.
\end{itemize}
\end{property}
\begin{example}
Katetlari $6$ va $8$: $c = 10$, $R = 5$, $r = \frac{6 + 8 - 10}{2} = 2$. Tekshiruv: $S = 24$, $p = 12$, $pr = 24$.
\end{example}`,
      steps: [
        {
          say: r`Endi aylana va uchburchakning ikkinchi munosabati. Aylana uchburchakning uchlaridan o'tsa — tashqi chizilgan, tomonlariga urinsa — ichki chizilgan. Qarang: katetlari 6 va 8 bo'lgan uchburchak, ichida kichik aylana, tashqarisida katta aylana.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, 3],
                [4, -3],
                [-4, -3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [-4, 3] },
            { type: 'circle', center: [-2, -1], r: 2 },
            { type: 'circle', center: [0, 0], r: 5 },
            pt([0, 0], 'O'),
            pt([-2, -1], 'I'),
          ],
        },
        {
          say: r`Ichki aylana markazi $I$ — bissektrisalar kesishgan nuqta, chunki u barcha tomonlardan bir xil uzoqlikda. Tashqi aylana markazi $O$ — o'rta perpendikulyarlar kesishgan nuqta, u barcha uchlardan bir xil uzoqlikda. To'g'ri burchakli uchburchakda $O$ gipotenuzaning o'rtasida yotadi.`,
          board: [
            { type: 'write', text: '$I$ — bissektrisalar kesishmasi', color: GREEN },
            { type: 'write', text: '$O$ — o‘rta perpendikulyarlar kesishmasi', color: BLUE },
            { type: 'write', text: r`$R = \frac{c}{2} = \frac{10}{2} = 5$` },
          ],
        },
        {
          say: r`Ikki muhim formula: har qanday uchburchakda yuza yarim perimetr ko'paytirish ichki radiusga teng. To'g'ri burchakli uchburchakda esa $r$ ni tez topish mumkin: katetlar yig'indisidan gipotenuzani ayirib, ikkiga bo'lamiz. Bizda $r = 2$.`,
          board: [
            { type: 'formula', latex: r`S = pr, \quad p = \frac{a + b + c}{2}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$r = \frac{6 + 8 - 10}{2} = 2$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $S = 24 = 12 \cdot 2$ ✓` },
          ],
          check: {
            question: r`Katetlari $5$ va $12$ bo'lgan to'g'ri burchakli uchburchakda $R$ va $r$ nechaga teng?`,
            choices: [r`$R = 6{,}5$, $r = 2$`, r`$R = 13$, $r = 2$`, r`$R = 6{,}5$, $r = 4$`],
            answerIndex: 0,
            explanation: r`$c = \sqrt{25 + 144} = 13$, $R = \frac{13}{2} = 6{,}5$, $r = \frac{5 + 12 - 13}{2} = 2$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\angle AOB = 110^\circ$, $C$ nuqta katta $AB$ yoyda. $\angle ACB$ ni toping.
\end{example}
\begin{solution}
$\angle ACB = \frac{1}{2}\cdot 110^\circ = 55^\circ$.
\end{solution}
\begin{example}
$ABCD$ to'rtburchak aylanaga ichki chizilgan, $\angle A = 75^\circ$, $\angle B = 98^\circ$. $\angle C$ va $\angle D$ ni toping.
\end{example}
\begin{solution}
$\angle C = 180^\circ - 75^\circ = 105^\circ$, $\angle D = 180^\circ - 98^\circ = 82^\circ$.
\end{solution}
\begin{example}
Teng yonli uchburchakning yon tomonlari $10$, asosi $12$. Ichki chizilgan aylana radiusini toping.
\end{example}
\begin{solution}
Balandlik $h = \sqrt{10^2 - 6^2} = 8$, $S = \frac{1}{2}\cdot 12 \cdot 8 = 48$, $p = \frac{10 + 10 + 12}{2} = 16$, $r = \frac{S}{p} = \frac{48}{16} = 3$.
\end{solution}
\begin{example}[imtihon darajasi]
Teng yonli trapetsiya aylanaga tashqi chizilgan, asoslari $2$ va $8$. Yon tomoni va balandligini toping.
\end{example}
\begin{solution}
Aylana ichki chizilgani uchun $2 + 8 = 2c$, $c = 5$. Balandlikdan hosil bo'lgan to'g'ri burchakli uchburchakda katet $\frac{8 - 2}{2} = 3$: $h = \sqrt{25 - 9} = 4$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: markaziy burchak 110 gradus, ichki chizilgan burchak shu yoyga tiralgan. Teorema bo'yicha yarmini olamiz — 55 gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\angle AOB = 110^\circ$`, color: BLUE },
            {
              type: 'write',
              text: r`$\angle ACB = \frac{1}{2}\cdot 110^\circ = 55^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchisi — aylanaga ichki chizilgan to'rtburchak. $A$ burchak 75 gradus, $B$ esa 98. Qarama-qarshi burchaklar yig'indisi 180 gradus: $C$ burchak 105, $D$ burchak esa 82 gradus.`,
          board: [
            circle4,
            {
              type: 'polygon',
              points: [
                [-0.69, 3.94],
                [-3.76, -1.37],
                [1.37, -3.76],
                [3.76, 1.37],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: r`2) $\angle C = 180^\circ - 75^\circ = 105^\circ$` },
            { type: 'write', text: r`$\angle D = 180^\circ - 98^\circ = 82^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: teng yonli uchburchak, yon tomonlari 10, asosi 12. Avval balandlik: asosning yarmi 6, Pifagor bo'yicha balandlik 8. Yuza 48, yarim perimetr 16. Endi $r$ ni siz toping!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [0, 4],
              ],
              labels: ['A', 'C', 'B'],
            },
            seg([0, 4], [0, -4], RED),
            { type: 'circle', center: [0, -1], r: 3 },
            { type: 'write', text: r`3) $h = \sqrt{100 - 36} = 8$, $S = 48$` },
            { type: 'write', text: r`$p = \frac{10 + 10 + 12}{2} = 16$` },
          ],
          check: {
            question: r`$S = 48$, $p = 16$. Ichki chizilgan aylana radiusi $r$ = ?`,
            choices: ['$3$', '$6$', r`$1{,}5$`, '$4$'],
            answerIndex: 0,
            explanation: r`$S = pr \Rightarrow r = \frac{S}{p} = \frac{48}{16} = 3$.`,
          },
        },
        {
          say: r`Va imtihon masalasi: teng yonli trapetsiya aylanaga tashqi chizilgan, asoslari 2 va 8. Aylana ichki chizilgan bo'lsa, qarama-qarshi tomonlar yig'indilari teng: asoslar yig'indisi 10, demak har bir yon tomon 5.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -2],
                [4, -2],
                [1, 2],
                [-1, 2],
              ],
              labels: ['A', 'D', 'C', 'B'],
            },
            { type: 'circle', center: [0, 0], r: 2 },
            { type: 'write', text: r`4) $AB + CD = BC + AD$` },
            { type: 'write', text: r`$2c = 2 + 8 \Rightarrow c = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Balandlikni topish uchun yuqori uchdan pastga perpendikulyar tushiramiz. Pastki asosdan $\frac{8 - 2}{2} = 3$ birlik kesiladi. Yon tomon 5, katet 3 — balandlik 4. Murakkab masala ikki oddiy qadamga ajraldi.`,
          board: [
            seg([-1, 2], [-1, -2], RED),
            {
              type: 'write',
              text: r`$\frac{8 - 2}{2} = 3$, $h = \sqrt{5^2 - 3^2} = 4$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Aylanaga tashqi chizilgan to'rtburchakda $AB = 7$, $BC = 9$, $CD = 12$. $AD$ = ?`,
            choices: ['$10$', '$14$', '$16$', '$8$'],
            answerIndex: 0,
            explanation: r`$AB + CD = BC + AD$: $7 + 12 = 9 + AD$, $AD = 10$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ichki chizilgan burchakni markaziy burchakka teng deb olish: $\angle AOB = 110^\circ \Rightarrow \angle ACB = 110^\circ$ \emph{noto'g'ri}. To'g'risi: $55^\circ$.
\end{remark}
\begin{remark}[2-xato]
$S = pr$ da yarim perimetr o'rniga to'liq perimetrni qo'yish. 6, 8, 10 uchburchakda $P = 24$, $p = 12$: $r = \frac{24}{12} = 2$, $\frac{24}{24} = 1$ emas.
\end{remark}
\begin{remark}[3-xato]
$R$ va $r$ ni adashtirish: gipotenuzaning yarmi — \textbf{tashqi} aylana radiusi $R$. Ichki radius $r = \frac{a + b - c}{2}$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: ichki chizilgan burchakni markaziy burchakka teng deb olish. Markaziy burchak 110 bo'lsa, ichki burchak ham 110 deyishadi. Yo'q! Uchi aylanada bo'lsa — yarmi, 55 gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\angle ACB = 110^\circ$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\angle ACB = \frac{110^\circ}{2} = 55^\circ$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi xato: $S = pr$ formulasida to'liq perimetrni qo'yish. 6, 8, 10 uchburchakda perimetr 24, yarim perimetr esa 12. 24 ga bo'lsak $r = 1$ chiqadi — bu xato, to'g'ri javob 2.`,
          board: [
            { type: 'write', text: r`$r = \frac{24}{24} = 1$ ✗`, color: RED },
            { type: 'write', text: r`$r = \frac{S}{p} = \frac{24}{12} = 2$ ✓`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato: $R$ va $r$ ni adashtirish. Gipotenuzaning yarmi — tashqi aylana radiusi, chunki uning markazi gipotenuza o'rtasida. Tekshiramiz: qaysi tasdiq to'g'ri?`,
          board: [{ type: 'write', text: r`$R = \frac{c}{2}$ — tashqi, $r$ — ichki`, color: RED }],
          check: {
            question: r`To'g'ri burchakli uchburchakda gipotenuza $20$. Qaysi tasdiq to'g'ri?`,
            choices: [
              'Tashqi aylana radiusi $10$',
              'Ichki aylana radiusi $10$',
              'Tashqi aylana radiusi $20$',
            ],
            answerIndex: 0,
            explanation: r`Tashqi aylana markazi gipotenuza o'rtasida: $R = \frac{20}{2} = 10$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ichki chizilgan burchak $= \frac{1}{2}$ tiralgan yoy $= \frac{1}{2}$ markaziy burchak.
\item Bir yoyga tiralgan ichki burchaklar teng; diametrga tiralgan burchak $90^\circ$.
\item Ichki chizilgan to'rtburchak: $\angle A + \angle C = 180^\circ$; tashqi chizilgan to'rtburchak: $AB + CD = BC + AD$.
\item Ichki aylana markazi — bissektrisalar, tashqi aylana markazi — o'rta perpendikulyarlar kesishmasi.
\item $S = pr$; to'g'ri burchakli uchburchakda $R = \frac{c}{2}$, $r = \frac{a + b - c}{2}$.
\end{itemize}
\textbf{Keyingi mavzular:} aylana uzunligi va doira yuzi, sinuslar teoremasi ($\frac{a}{\sin A} = 2R$) — ular ham tashqi chizilgan aylanaga tayanadi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ichki chizilgan burchak o'zi tiralgan yoyning yarmiga teng. Shundan diametrga tiralgan burchak 90 gradus, ichki chizilgan to'rtburchakda esa qarama-qarshi burchaklar yig'indisi 180 gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\angle ACB = \tfrac{1}{2}\angle AOB` },
            { type: 'write', text: r`Diametrga tiralgan: $90^\circ$` },
            { type: 'write', text: r`$\angle A + \angle C = 180^\circ$` },
          ],
        },
        {
          say: r`Ichki aylana markazi bissektrisalar, tashqi aylana markazi o'rta perpendikulyarlar kesishgan nuqtada. Yuza esa yarim perimetr ko'paytirish ichki radius. Endi mashqlarni bajaring — omad!`,
          board: [
            { type: 'formula', latex: r`S = pr, \quad R = \frac{c}{2}` },
            { type: 'write', text: 'Keyin: aylana uzunligi, doira yuzi' },
          ],
        },
      ],
    },
  ],
};
