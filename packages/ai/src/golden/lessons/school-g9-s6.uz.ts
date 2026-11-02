import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const O: P = [0, 0];
const pt = (at: P, label: string) => ({ type: 'point' as const, at, label });
const seg = (from: P, to: P, color?: string) => ({ type: 'line' as const, from, to, color });
const tri = (points: P[], labels: string[]) => ({ type: 'polygon' as const, points, labels });

/** 9-sinf. Aylana uzunligi, doira va sektor yuzi; harakatlar (simmetriya, burish, parallel ko'chirish) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s6',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Doira o‘lchovlari va tekislikdagi harakatlar',
    objectives: [
      r`Aylana uzunligi $C = 2\pi R$ va doira yuzi $S = \pi R^2$ formulalarini qo'llay oladi`,
      r`Yoy uzunligi va sektor yuzini markaziy burchak bo'yicha hisoblay oladi`,
      'Halqa yuzini va hayotiy masalalarni (g‘ildirak, pitsa) yecha oladi',
      'Harakat ta’rifini bilib, simmetriya, burish va parallel ko‘chirishni koordinatalarda bajara oladi',
    ],
    prerequisites: [
      'Aylana, radius, diametr',
      'Markaziy burchak va yoy',
      'Muntazam ko‘pburchaklar',
      'Koordinata tekisligi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: aylana va doira',
        goal: r`Aylana va doira farqini, $\pi$ sonini yangilash`,
        keyPoints: [
          'Aylana — chiziq, doira — u bilan chegaralangan soha',
          r`$\pi = \frac{C}{d} \approx 3{,}14$`,
        ],
        exampleIdeas: [r`$d = 10 \Rightarrow C = 10\pi$`],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'Hayotiy savollar: g‘ildirak yo‘li, pitsa bo‘lagi, naqshlar',
        keyPoints: [
          'Velosiped g‘ildiragi bir aylanishda qancha yuradi?',
          'Naqshlar simmetriya va burish orqali quriladi',
        ],
        exampleIdeas: ['$d = 70$ sm g‘ildirak'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Doira yuzini topamiz',
        goal: 'Ichki chizilgan oltiburchak va sektorlarga bo‘lish orqali formulalarni his qilish',
        keyPoints: [
          r`Oltiburchak perimetri $6R < C$`,
          'Doirani sektorlarga bo‘lib, “to‘g‘ri to‘rtburchak” yig‘amiz',
          r`$S \approx \pi R \cdot R$`,
        ],
        exampleIdeas: [],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Yoy uzunligi va sektor yuzi',
        goal: 'Formulalarni proporsiya orqali keltirib chiqarish',
        keyPoints: [
          r`$\ell = \frac{\pi R\alpha}{180}$`,
          r`$S_{\text{sektor}} = \frac{\pi R^2\alpha}{360} = \frac{\ell R}{2}$`,
          r`Halqa: $S = \pi(R^2 - r^2)$`,
        ],
        exampleIdeas: [r`$R = 6$, $\alpha = 120^\circ$`],
      },
      {
        id: 'motions',
        kind: 'define',
        title: 'Harakatlar',
        goal: 'Harakat ta’rifi va koordinatalardagi qoidalar',
        keyPoints: [
          'Harakat masofani saqlaydi',
          r`Simmetriyalar: $(x;-y)$, $(-x;y)$, $(-x;-y)$, $(y;x)$`,
          r`Burish $90^\circ$: $(x;y) \to (-y;x)$; ko'chirish: $(x + m; y + n)$`,
        ],
        exampleIdeas: [r`$A(2;5) \to A'(-5;2)$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: sektor → g‘ildirak → halqa → simmetriyalar → imtihon',
        keyPoints: ['Sektor', 'G‘ildirak yo‘li', 'Halqa', 'Simmetriyalar', 'Yoydan burchak'],
        exampleIdeas: [
          r`$\ell = 4\pi$, $S = 12\pi$`,
          r`$700\pi$ m $\approx 2{,}2$ km`,
          r`$16\pi$`,
          r`$\ell = 6\pi$, $R = 9$: $\alpha = 120^\circ$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ko‘p uchraydigan xatolarni ko‘rib, sababini tushunish',
        keyPoints: [
          'Diametrni radius o‘rniga qo‘yish',
          'Sektor formulasida 360 va 180 ni adashtirish',
          'Ox va Oy simmetriyalarini adashtirish',
        ],
        exampleIdeas: [r`$d = 10$: $S = 100\pi$ ✗`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          r`Radiusi $R$ bo'lgan aylana uzunligi $C = 2\pi R$, doira yuzi $S = \pi R^2$; formulalarga doim radius qo'yiladi, diametr emas.`,
          r`Markaziy burchagi $\alpha^\circ$ bo'lgan yoy va sektor butun aylananing $\frac{\alpha}{360}$ qismi: $\ell = \frac{\pi R\alpha}{180}$, $S = \frac{\pi R^2\alpha}{360} = \frac{\ell R}{2}$.`,
          r`Harakat masofani saqlaydi: simmetriya, burish va parallel ko'chirish shaklni o'ziga teng shaklga o'tkazadi va koordinatalarda oddiy qoidalar bilan bajariladi.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Aylana} — markazdan $R$ masofadagi nuqtalar to'plami (chiziq), \textbf{doira} — aylana va uning ichki qismi (soha).
\begin{definition}
Har qanday aylana uzunligining diametriga nisbati bir xil son bo'lib, u $\pi$ bilan belgilanadi:
\[ \pi = \frac{C}{d} \approx 3{,}14. \]
\end{definition}
Bundan $C = \pi d = 2\pi R$. Masalan, diametri $10$ sm bo'lgan aylana uzunligi $10\pi \approx 31{,}4$ sm.`,
      steps: [
        {
          say: r`Salom! Bugungi darsda ikki mavzu bor: doira o'lchovlari va tekislikdagi harakatlar. Avval eslaymiz: aylana — bu chiziq, doira esa aylana bilan chegaralangan butun soha. Aylanani ip bilan o'lchab, diametrga bo'lsak, har doim bir xil son chiqadi — $\pi$.`,
          board: [
            { type: 'write', text: 'Aylana va doira', color: BLUE },
            { type: 'circle', center: O, r: 4 },
            seg([-4, 0], [4, 0], RED),
            pt(O, 'O'),
            { type: 'formula', latex: r`\pi = \frac{C}{d} \approx 3{,}14` },
          ],
        },
        {
          say: r`Demak aylana uzunligi diametr ko'paytirish $\pi$, yoki ikki radius ko'paytirish $\pi$. Qani, tez hisoblang: diametri 10 bo'lgan aylana uzunligi qancha?`,
          board: [
            { type: 'formula', latex: r`C = \pi d = 2\pi R` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Diametri $10$ sm bo'lgan aylana uzunligi?`,
            choices: [r`$10\pi$ sm`, r`$20\pi$ sm`, r`$5\pi$ sm`, r`$100\pi$ sm`],
            answerIndex: 0,
            explanation: r`$C = \pi d = 10\pi \approx 31{,}4$ sm.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Velosiped g'ildiragining diametri $70$ sm. G'ildirak $1000$ marta aylansa, velosiped qancha yo'l bosadi?
\end{example}
Bunday savollarga aylana uzunligi javob beradi. Pitsaning bir bo'lagi — \emph{sektor}, uning yuzini esa markaziy burchak orqali topamiz. Me'moriy naqshlarda (masalan, Registon peshtoqlaridagi girihlarda) bitta bo'lak simmetriya va burish orqali takrorlanadi — bular \emph{harakatlar}dir.`,
      steps: [
        {
          say: r`Hayotiy savollar. Velosiped g'ildiragining diametri 70 santimetr. U ming marta aylansa, velosiped qancha yo'l bosadi? Pitsani 6 ta teng bo'lakka bo'lsak, bitta bo'lak yuzi qancha?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'G‘ildirak: $d = 70$ sm, 1000 aylanish', color: BLUE },
            { type: 'write', text: 'Pitsa bo‘lagi — sektor' },
            { type: 'circle', center: O, r: 4 },
            seg(O, [4, 0]),
            seg(O, [2, 3.46]),
          ],
        },
        {
          say: r`Yana bir savol: Registon peshtoqlaridagi naqshlarga qarang — bitta bo'lak aylantirilib, ko'zgudagidek aks ettirilib, ko'p marta takrorlanadi. Bunday almashtirishlar harakatlar deyiladi. Bugun ikkalasini o'rganamiz.`,
          board: [
            { type: 'write', text: 'Naqsh: bitta bo‘lak + harakatlar', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Aylanaga ichki chizilgan muntazam oltiburchakning tomoni $R$ ga teng, perimetri $6R$. Aylana oltiburchakdan uzunroq: $C > 6R$, ya'ni $\pi > 3$. Tomonlar sonini oshirgan sari ko'pburchak perimetri aylana uzunligiga yaqinlashadi.

Doira yuzini topish uchun uni ko'p sondagi ingichka sektorlarga bo'lamiz va ularni navbatma-navbat (biri uchi bilan yuqoriga, biri pastga) terib chiqamiz. Deyarli to'g'ri to'rtburchak hosil bo'ladi: uzunligi — yarim aylana $\pi R$, balandligi — $R$. Demak
\[ S = \pi R \cdot R = \pi R^2. \]`,
      steps: [
        {
          say: r`Keling, $\pi$ nima uchun 3 dan katta ekanini ko'ramiz. Aylanaga muntazam oltiburchak chizaman. Uning har bir tomoni radiusga teng, perimetri $6R$. Aylana esa oltiburchakdan uzunroq, demak $2\pi R > 6R$ va $\pi > 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: O, r: 4 },
            {
              type: 'polygon',
              points: [
                [4, 0],
                [2, 3.46],
                [-2, 3.46],
                [-4, 0],
                [-2, -3.46],
                [2, -3.46],
              ],
            },
            seg(O, [4, 0], RED),
            seg(O, [2, 3.46], RED),
            { type: 'write', text: r`$P_6 = 6R < C = 2\pi R \Rightarrow \pi > 3$` },
          ],
        },
        {
          say: r`Endi doira yuzi. Doirani pitsa kabi juda ko'p ingichka bo'lakka kesamiz va ularni navbatma-navbat terib chiqamiz. Deyarli to'g'ri to'rtburchak hosil bo'ladi: uzunligi yarim aylana, ya'ni $\pi R$, balandligi esa $R$.`,
          board: [
            { type: 'write', text: 'Sektorlarni teramiz → to‘rtburchak', color: BLUE },
            { type: 'write', text: r`uzunligi $\pi R$, balandligi $R$` },
            { type: 'formula', latex: r`S = \pi R \cdot R = \pi R^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Siz qanday o'ylaysiz: radiusni ikki marta oshirsak, doira yuzi necha marta oshadi? Formulaga qarab javob bering.`,
          board: [{ type: 'write', text: r`$R \to 2R$: $S$ = ?`, color: BLUE }],
          check: {
            question: r`Doira radiusi $2$ marta oshirildi. Yuzi necha marta oshadi?`,
            choices: ['$4$ marta', '$2$ marta', '$8$ marta'],
            answerIndex: 0,
            explanation: r`$\pi(2R)^2 = 4\pi R^2$ — yuza radius kvadratiga proporsional, $4$ marta oshadi.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`Butun aylana $360^\circ$ li yoy. Markaziy burchagi $\alpha^\circ$ bo'lgan yoy butun aylananing $\frac{\alpha}{360}$ qismi, sektor esa butun doiraning $\frac{\alpha}{360}$ qismi.
\begin{theorem}
Radiusi $R$, markaziy burchagi $\alpha^\circ$ bo'lgan yoy uzunligi va sektor yuzi:
\[ \ell = \frac{2\pi R\cdot\alpha}{360} = \frac{\pi R\alpha}{180}, \qquad S_{\text{sektor}} = \frac{\pi R^2\alpha}{360} = \frac{\ell R}{2}. \]
\end{theorem}
\begin{property}
Radiuslari $R$ va $r$ bo'lgan ikki konsentrik aylana orasidagi soha — \textbf{halqa}; uning yuzi $S = \pi R^2 - \pi r^2 = \pi(R^2 - r^2)$.
\end{property}`,
      steps: [
        {
          say: r`Endi yoy va sektor. Butun aylana 360 gradus. Markaziy burchagi $\alpha$ bo'lgan yoy — butun aylananing $\frac{\alpha}{360}$ qismi. Shuning uchun aylana uzunligini shu ulushga ko'paytiramiz va qisqartiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: O, r: 4 },
            seg(O, [4, 0], RED),
            seg(O, [-2, 3.46], RED),
            { type: 'angle', vertex: O, a: [4, 0], b: [-2, 3.46] },
            pt(O, 'O'),
            {
              type: 'formula',
              latex: r`\ell = 2\pi R\cdot\frac{\alpha}{360} = \frac{\pi R\alpha}{180}`,
            },
          ],
        },
        {
          say: r`Sektor yuzi ham xuddi shunday: doira yuzining $\frac{\alpha}{360}$ qismi. Qiziq tomoni — uni yoy uzunligi orqali ham yozish mumkin: $\frac{\ell R}{2}$. Bu uchburchak yuzi formulasiga o'xshaydi: asos — yoy, balandlik — radius.`,
          board: [
            { type: 'formula', latex: r`S = \frac{\pi R^2\alpha}{360} = \frac{\ell R}{2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Va halqa — ikki konsentrik aylana orasidagi soha. Katta doira yuzidan kichigini ayiramiz. Endi tekshiring: $90^\circ$ li sektor butun doiraning qancha qismi?`,
          board: [{ type: 'formula', latex: r`S_{\text{halqa}} = \pi(R^2 - r^2)` }],
          check: {
            question: r`Radiusi $4$, markaziy burchagi $90^\circ$ bo'lgan sektor yuzi?`,
            choices: [r`$4\pi$`, r`$16\pi$`, r`$8\pi$`, r`$2\pi$`],
            answerIndex: 0,
            explanation: r`$90^\circ$ — doiraning choragi: $\frac{\pi\cdot 16\cdot 90}{360} = 4\pi$.`,
          },
        },
      ],
    },
    /* 5. motions */
    {
      materialLatex: r`\begin{definition}
Tekislikning nuqtalar orasidagi masofani saqlovchi almashtirishi \textbf{harakat} deyiladi: agar $A \to A'$, $B \to B'$ bo'lsa, $A'B' = AB$.
\end{definition}
Harakat kesmani teng kesmaga, burchakni teng burchakka, shaklni unga teng shaklga o'tkazadi.
\begin{rule}
\begin{itemize}
\item $Ox$ ga nisbatan simmetriya: $(x; y) \to (x; -y)$; $Oy$ ga nisbatan: $(x; y) \to (-x; y)$.
\item Koordinata boshiga nisbatan simmetriya: $(x; y) \to (-x; -y)$; $y = x$ ga nisbatan: $(x; y) \to (y; x)$.
\item $C(a; b)$ markazga nisbatan simmetriya: $(x; y) \to (2a - x; 2b - y)$.
\item $\vec p(m; n)$ vektorga parallel ko'chirish: $(x; y) \to (x + m; y + n)$.
\item $O$ atrofida soat mili harakatiga qarshi $90^\circ$ ga burish: $(x; y) \to (-y; x)$; $180^\circ$ ga — $(-x; -y)$.
\end{itemize}
\end{rule}`,
      steps: [
        {
          say: r`Endi ikkinchi mavzu — harakatlar. Harakat — masofani saqlovchi almashtirish: shakl joyini o'zgartiradi, lekin o'lchami va shakli o'zgarmaydi. Uchburchak $ABC$ ni olib, uni $Oy$ o'qiga nisbatan aks ettiramiz: $x$ ishorasi almashadi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            tri(
              [
                [1, 1],
                [4, 1],
                [1, 3],
              ],
              ['A', 'B', 'C'],
            ),
            tri(
              [
                [-1, 1],
                [-4, 1],
                [-1, 3],
              ],
              ["A'", "B'", "C'"],
            ),
            { type: 'write', text: r`$Oy$: $(x;y) \to (-x;y)$`, color: BLUE },
            { type: 'write', text: r`$Ox$: $(x;y) \to (x;-y)$` },
          ],
        },
        {
          say: r`Endi koordinata boshi atrofida soat miliga qarshi 90 gradusga buramiz. Qoida: $(x;y)$ nuqta $(-y;x)$ ga o'tadi. $B(4;1)$ nuqta $(-1;4)$ ga keldi. Qarang, uchburchak o'lchami o'zgarmadi — faqat burildi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            tri(
              [
                [1, 1],
                [4, 1],
                [1, 3],
              ],
              ['A', 'B', 'C'],
            ),
            tri(
              [
                [-1, 1],
                [-1, 4],
                [-3, 1],
              ],
              ["A'", "B'", "C'"],
            ),
            { type: 'write', text: r`$90^\circ$: $(x;y) \to (-y;x)$`, color: RED },
            { type: 'write', text: r`$B(4;1) \to B'(-1;4)$` },
          ],
        },
        {
          say: r`Parallel ko'chirishda esa har bir nuqtaga bir xil vektor qo'shiladi: $(x;y) \to (x + m; y + n)$. Endi tekshiring: $A(2;5)$ nuqtani koordinata boshi atrofida $90^\circ$ ga bursak, qayerga tushadi?`,
          board: [
            { type: 'write', text: r`$\vec p(m;n)$: $(x;y) \to (x + m;\ y + n)$`, color: GREEN },
          ],
          check: {
            question: r`$A(2;5)$ ni $O$ atrofida soat miliga qarshi $90^\circ$ ga bursak?`,
            choices: ['$(-5;2)$', '$(5;-2)$', '$(-2;5)$', '$(5;2)$'],
            answerIndex: 0,
            explanation: r`$(x;y) \to (-y;x)$: $(2;5) \to (-5;2)$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$R = 6$ sm, $\alpha = 120^\circ$. Yoy uzunligi va sektor yuzini toping.
\end{example}
\begin{solution}
$\ell = \frac{\pi\cdot 6\cdot 120}{180} = 4\pi$ sm, $S = \frac{\pi\cdot 36\cdot 120}{360} = 12\pi$ sm².
\end{solution}
\begin{example}[g'ildirak]
Diametri $70$ sm bo'lgan g'ildirak $1000$ marta aylandi. Bosib o'tilgan yo'l?
\end{example}
\begin{solution}
Bir aylanishda $C = 70\pi$ sm. Jami $70\,000\pi$ sm $= 700\pi$ m $\approx 2199$ m $\approx 2{,}2$ km.
\end{solution}
\begin{example}
Halqa: $R = 5$, $r = 3$. Yuzini toping.
\end{example}
\begin{solution}
$S = \pi(25 - 9) = 16\pi$.
\end{solution}
\begin{example}
$A(3; -2)$ nuqtaga $Ox$, $Oy$, koordinata boshi va $y = x$ ga nisbatan simmetrik nuqtalarni toping.
\end{example}
\begin{solution}
$(3; 2)$, $(-3; -2)$, $(-3; 2)$, $(-2; 3)$.
\end{solution}
\begin{example}[imtihon darajasi]
Radiusi $9$ bo'lgan aylanada yoy uzunligi $6\pi$. Markaziy burchakni va sektor yuzini toping.
\end{example}
\begin{solution}
$\frac{\pi\cdot 9\cdot\alpha}{180} = 6\pi \Rightarrow \alpha = \frac{6\cdot 180}{9} = 120^\circ$; $S = \frac{\ell R}{2} = \frac{6\pi\cdot 9}{2} = 27\pi$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: radius 6, markaziy burchak 120 gradus. Yoy uzunligi: $\pi$ ko'paytirish 6 ko'paytirish 120, bo'linadi 180 ga — $4\pi$. Sektor yuzi: 36 ko'paytirish 120, bo'linadi 360 ga — $12\pi$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $R = 6$, $\alpha = 120^\circ$`, color: BLUE },
            { type: 'write', text: r`$\ell = \frac{\pi\cdot 6\cdot 120}{180} = 4\pi$` },
            {
              type: 'write',
              text: r`$S = \frac{\pi\cdot 36\cdot 120}{360} = 12\pi$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Endi darsning boshidagi g'ildirakka qaytamiz. Bir aylanishda g'ildirak o'z aylana uzunligicha yo'l bosadi: $70\pi$ santimetr. Ming aylanishda — $700\pi$ metr, bu taxminan 2,2 kilometr!`,
          board: [
            { type: 'write', text: r`2) $C = 70\pi$ sm`, color: BLUE },
            { type: 'write', text: r`$1000\cdot 70\pi$ sm $= 700\pi$ m` },
            { type: 'write', text: r`$\approx 2199$ m $\approx 2{,}2$ km`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — halqa: tashqi radius 5, ichki radius 3. Katta doira yuzidan kichigini ayiramiz. Siz hisoblang!`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: O, r: 5 },
            { type: 'circle', center: O, r: 3 },
            pt(O, 'O'),
            seg(O, [5, 0], RED),
            seg(O, [0, 3], BLUE),
            { type: 'write', text: r`3) $R = 5$, $r = 3$`, color: BLUE },
          ],
          check: {
            question: r`$R = 5$, $r = 3$ bo'lgan halqa yuzi?`,
            choices: [r`$16\pi$`, r`$4\pi$`, r`$2\pi$`, r`$34\pi$`],
            answerIndex: 0,
            explanation: r`$S = \pi(5^2 - 3^2) = \pi(25 - 9) = 16\pi$.`,
          },
        },
        {
          say: r`To'rtinchisi — simmetriyalar. $A(3;-2)$ nuqta. $Ox$ ga nisbatan — $y$ ishorasi almashadi: $(3;2)$. $Oy$ ga nisbatan — $x$ ishorasi: $(-3;-2)$. Boshga nisbatan — ikkalasi: $(-3;2)$. $y = x$ ga nisbatan — o'rin almashadi: $(-2;3)$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            pt([3, -2], 'A'),
            pt([3, 2], '(3;2)'),
            pt([-3, -2], '(-3;-2)'),
            pt([-3, 2], '(-3;2)'),
            pt([-2, 3], '(-2;3)'),
            { type: 'plot', expr: 'x', color: GREEN },
            { type: 'write', text: r`4) $A(3;-2)$: $(3;2)$, $(-3;-2)$, $(-3;2)$, $(-2;3)$` },
          ],
        },
        {
          say: r`Va imtihon masalasi: radius 9, yoy uzunligi $6\pi$. Avval markaziy burchak: yoy formulasiga qo'yib, $\alpha$ ni topamiz — 120 gradus. Sektor yuzini esa burchakni bilmasdan ham topsa bo'ladi: $\frac{\ell R}{2} = 27\pi$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $R = 9$, $\ell = 6\pi$`, color: BLUE },
            { type: 'write', text: r`$\frac{\pi\cdot 9\cdot\alpha}{180} = 6\pi$` },
            { type: 'write', text: r`$\alpha = \frac{6\cdot 180}{9} = 120^\circ$` },
            {
              type: 'write',
              text: r`$S = \frac{\ell R}{2} = \frac{6\pi\cdot 9}{2} = 27\pi$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Oxirgi savol — markaziy simmetriya. $C(1;2)$ markaz, $A(4;-1)$ nuqta. $C$ — $A$ va uning tasviri $A'$ ning o'rtasi. Shuning uchun $A' = (2a - x;\ 2b - y)$. Hisoblab ko'ring.`,
          board: [
            {
              type: 'write',
              text: r`6) $C(1;2)$, $A(4;-1)$, $A' = (2a - x;\ 2b - y)$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`$A(4;-1)$ nuqtaga $C(1;2)$ markazga nisbatan simmetrik nuqta?`,
            choices: ['$(-2;5)$', '$(-4;1)$', '$(2;5)$', '$(5;1)$'],
            answerIndex: 0,
            explanation: r`$(2\cdot 1 - 4;\ 2\cdot 2 - (-1)) = (-2; 5)$. Tekshiruv: $A$ va $A'$ o'rtasi $(1;2)$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Diametrni radius o'rniga qo'yish: $d = 10$ bo'lsa, $S = \pi\cdot 10^2 = 100\pi$ \emph{noto'g'ri}. $R = 5$, $S = 25\pi$.
\end{remark}
\begin{remark}[2-xato]
Sektor yuzida $360$ o'rniga $180$ olish (yoki yoyda aksincha). Tekshiruv: $\alpha = 360^\circ$ da sektor butun doira bo'lishi kerak — $\frac{\pi R^2\cdot 360}{360} = \pi R^2$ ✓.
\end{remark}
\begin{remark}[3-xato]
$Ox$ va $Oy$ simmetriyalarini adashtirish. $Ox$ ga nisbatan simmetriyada nuqta $Ox$ o'qi ustidan "sakraydi", shuning uchun $y$ ning ishorasi almashadi: $(x; y) \to (x; -y)$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: diametrni radius o'rniga qo'yish. Diametr 10 bo'lsa, yuzani $100\pi$ deb yozishadi. Xato! Radius 5, yuza $25\pi$ — to'rt marta kam.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$d = 10$: $S = \pi\cdot 10^2 = 100\pi$ ✗`, color: RED },
            { type: 'write', text: r`$R = 5$: $S = 25\pi$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: sektorda 360 o'rniga 180 olish. Oddiy tekshiruv bor: 360 gradusli sektor butun doira bo'lishi kerak. Uchinchi xato: $Ox$ va $Oy$ simmetriyalarini adashtirish — $Ox$ ga nisbatan aks ettirsak, $y$ ning ishorasi almashadi.`,
          board: [
            { type: 'write', text: r`$\alpha = 360^\circ \Rightarrow S = \pi R^2$ — tekshiruv` },
            { type: 'write', text: r`$Ox$: $(x;y) \to (x;-y)$, $x$ saqlanadi`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Tekshiramiz: bu tuzoqlarga tushmasdan javob bering. Diametri 12 bo'lgan doiraning $60^\circ$ li sektori yuzi qancha?`,
          board: [{ type: 'write', text: r`$d = 12$, $\alpha = 60^\circ$`, color: BLUE }],
          check: {
            question: r`Diametri $12$ bo'lgan doiraning $60^\circ$ li sektori yuzi?`,
            choices: [r`$6\pi$`, r`$24\pi$`, r`$12\pi$`, r`$2\pi$`],
            answerIndex: 0,
            explanation: r`$R = 6$: $S = \frac{\pi\cdot 36\cdot 60}{360} = 6\pi$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $C = 2\pi R$, $S = \pi R^2$ — formulalarga radius qo'yiladi.
\item Yoy: $\ell = \frac{\pi R\alpha}{180}$; sektor: $S = \frac{\pi R^2\alpha}{360} = \frac{\ell R}{2}$; halqa: $S = \pi(R^2 - r^2)$.
\item Harakat masofani saqlaydi. $Ox$: $(x; -y)$; $Oy$: $(-x; y)$; $O$: $(-x; -y)$; $y = x$: $(y; x)$.
\item Burish $90^\circ$: $(x; y) \to (-y; x)$; parallel ko'chirish: $(x + m; y + n)$; $C(a;b)$ markazga nisbatan: $(2a - x; 2b - y)$.
\end{itemize}
\textbf{Keyingi mavzular:} o'xshashlik almashtirishlari (gomotetiya) va fazoviy jismlar — silindr, konus, sharning sirt va hajmlari, ularda ham $\pi$ asosiy rol o'ynaydi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Aylana uzunligi $2\pi R$, doira yuzi $\pi R^2$ — formulalarga doim radius qo'yamiz. Yoy va sektor esa butun aylana va doiraning $\frac{\alpha}{360}$ qismi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`C = 2\pi R, \quad S = \pi R^2` },
            {
              type: 'formula',
              latex: r`\ell = \frac{\pi R\alpha}{180}, \quad S_{\text{sektor}} = \frac{\ell R}{2}`,
            },
          ],
        },
        {
          say: r`Harakatlar masofani saqlaydi: simmetriya, burish va parallel ko'chirish shaklni o'ziga teng shaklga o'tkazadi. Koordinatalarda ularning har biri oddiy qoida bilan bajariladi. Endi mashqlarni bajaring — omad!`,
          board: [
            { type: 'write', text: r`$Ox$: $(x;-y)$ · $Oy$: $(-x;y)$ · $90^\circ$: $(-y;x)$` },
            { type: 'write', text: 'Keyin: gomotetiya, aylanish jismlari' },
          ],
        },
      ],
    },
  ],
};
