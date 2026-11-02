import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** Kub (yoki parallelepiped) perspektivada: pastki asos ABCD, ustki asos A₁B₁C₁D₁. */
const V: Record<string, P> = {
  A: [-4, -4],
  B: [2, -4],
  C: [4, -2],
  D: [-2, -2],
  A1: [-4, 2],
  B1: [2, 2],
  C1: [4, 4],
  D1: [-2, 4],
};
const seg = (a: string, b: string, color?: string) => ({
  type: 'line' as const,
  from: V[a]!,
  to: V[b]!,
  color,
});
const NAMES: Record<string, string> = {
  A: 'A',
  B: 'B',
  C: 'C',
  D: 'D',
  A1: 'A₁',
  B1: 'B₁',
  C1: 'C₁',
  D1: 'D₁',
};
/** Ko'rinadigan qirralar qora, ko'rinmaydiganlari (D uchidagi) kulrang. */
const cube = () => [
  ...[
    ['A', 'B'],
    ['B', 'C'],
    ['A', 'A1'],
    ['B', 'B1'],
    ['C', 'C1'],
    ['A1', 'B1'],
    ['B1', 'C1'],
    ['C1', 'D1'],
    ['D1', 'A1'],
  ].map(([a, b]) => seg(a!, b!)),
  ...[
    ['A', 'D'],
    ['D', 'C'],
    ['D', 'D1'],
  ].map(([a, b]) => seg(a!, b!, GRAY)),
  ...Object.keys(V).map((k) => ({ type: 'point' as const, at: V[k]!, label: NAMES[k]! })),
];

/** 10-sinf. Fazoda parallellik va perpendikulyarlik, uch perpendikulyar haqidagi teorema — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s3',
  locale: 'uz',
  grade: 10,
  plan: {
    title: 'Stereometriya: fazoda parallellik va perpendikulyarlik',
    objectives: [
      "Fazoda ikki to'g'ri chiziqning o'zaro joylashuvini (kesishuvchi, parallel, ayqash) aniqlay oladi",
      "To'g'ri chiziq va tekislik, ikki tekislik parallelligi alomatlarini qo'llay oladi",
      "To'g'ri chiziq va tekislik perpendikulyarligi alomatini, perpendikulyar, og'ma va proyeksiya tushunchalarini biladi",
      'Uch perpendikulyar haqidagi teoremani isbotlay oladi va masofalarni topishda qo‘llay oladi',
      'Kub va piramidada masofa va kesim yuzini hisoblay oladi',
    ],
    prerequisites: [
      "Tekislikda parallel to'g'ri chiziqlar",
      'Pifagor teoremasi',
      "Uchburchakning o'rta chizig'i",
      "O'xshash figuralar yuzlari nisbati",
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Planimetriyadan stereometriyaga',
        goal: 'Tekislikdagi tushunchalarni eslab, fazo aksiomalarini kiritish',
        keyPoints: [
          "Tekislikda ikki to'g'ri chiziq yo kesishadi, yo parallel",
          "Bir to'g'ri chiziqda yotmagan uch nuqta orqali yagona tekislik o'tadi",
          "Ikki nuqtasi tekislikda yotgan to'g'ri chiziq butunlay shu tekislikda yotadi",
        ],
        exampleIdeas: ['Uch oyoqli stul nega chayqalmaydi'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kesishmaydi, lekin parallel ham emas',
        goal: "Fazoda yangi holat — ayqash to'g'ri chiziqlar borligini ko'rsatish",
        keyPoints: [
          'Xonada pol qirrasi va shiftning boshqa yo‘nalishdagi qirrasi',
          'Kubda AB va CC₁',
          'Tekislikdagi «kesishmasa — parallel» qoidasi fazoda ishlamaydi',
        ],
        exampleIdeas: ['AB va CC₁ kesishmaydi, lekin parallel emas'],
      },
      {
        id: 'parallel',
        kind: 'define',
        title: 'Fazoda parallellik',
        goal: "To'g'ri chiziqlar, to'g'ri chiziq va tekislik, tekisliklar parallelligi va alomatlari",
        keyPoints: [
          'Parallel: bir tekislikda yotadi va kesishmaydi; ayqash: bir tekislikda yotmaydi',
          'a ∥ b, b ⊂ α, a ⊄ α ⇒ a ∥ α',
          'Bir tekislikdagi ikki kesishuvchi to‘g‘ri chiziq ikkinchi tekislikka parallel ⇒ tekisliklar parallel',
          'Ikki parallel tekislikni uchinchisi parallel chiziqlar bo‘yicha kesadi',
        ],
        exampleIdeas: ['A₁B₁ ∥ (ABC)', '(ABC) ∥ (A₁B₁C₁)'],
      },
      {
        id: 'perpendicular',
        kind: 'theorem',
        title: "To'g'ri chiziq va tekislik perpendikulyarligi",
        goal: "Perpendikulyarlik alomati, perpendikulyar, og'ma va proyeksiya",
        keyPoints: [
          "Tekislikdagi ikki kesishuvchi to'g'ri chiziqqa perpendikulyar ⇒ tekislikka perpendikulyar",
          'AH — perpendikulyar, AB — og‘ma, HB — proyeksiya',
          'AB² = AH² + HB², perpendikulyar — eng qisqa masofa',
        ],
        exampleIdeas: ['AA₁ ⊥ (ABC), chunki AA₁ ⊥ AB va AA₁ ⊥ AD'],
      },
      {
        id: 'three-perp',
        kind: 'theorem',
        title: 'Uch perpendikulyar haqidagi teorema',
        goal: "Teoremani isbotlash va nuqtadan to'g'ri chiziqqacha masofani topishda qo'llash",
        keyPoints: [
          "Tekislikdagi a to'g'ri chiziq og'ma proyeksiyasiga perpendikulyar bo'lsa, og'maning o'ziga ham perpendikulyar",
          'Isbot: a ⊥ HB va a ⊥ SH ⇒ a ⊥ (SHB) ⇒ a ⊥ SB',
          'Teskari teorema ham o‘rinli',
        ],
        exampleIdeas: ['SA ⊥ (ABCD), ABCD — kvadrat ⇒ SB ⊥ BC'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Masofalarni topish algoritmi',
        goal: 'Nuqtadan tekislikkacha va nuqtadan to‘g‘ri chiziqqacha masofani topish rejasi',
        keyPoints: [
          'Nuqtadan tekislikkacha — perpendikulyar uzunligi',
          'Nuqtadan chiziqqacha: asosni tekislikda chiziqqa perpendikulyar tushirish, keyin uch perpendikulyar',
          'Kubda yoq diagonali a√2, kub diagonali a√3',
        ],
        exampleIdeas: ['a = 4: AC = 4√2, AC₁ = 4√3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: o‘rta chiziq → kesim yuzi → piramidada masofa → kubda nuqtadan chiziqqacha masofa',
        keyPoints: [
          'Tetraedrda o‘rta chiziq tekislikka parallel',
          'Parallel kesim yuzi k² marta',
          'Uch perpendikulyar bilan masofa',
          'Kubda A₁ dan BD gacha masofa',
        ],
        exampleIdeas: [
          'DABC, AB = 10 → MN = 5, MN ∥ (ABC)',
          'Asos yuzi 36, kesim o‘rtadan → 9',
          'SA = 4, a = 3 → SC = √34, d(S; BC) = 5',
          'Kub, a = 2: d(A₁; BD) = √6',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan mantiqiy va hisoblash xatolarini ko'rib chiqish",
        keyPoints: [
          '«Kesishmasa — parallel» deb o‘ylash',
          'Bitta chiziqqa perpendikulyar ⇒ tekislikka perpendikulyar deb o‘ylash',
          'Kesim yuzini k ga ko‘paytirish (k² emas)',
          'Masofa sifatida perpendikulyar bo‘lmagan kesmani olish',
        ],
        exampleIdeas: ['Kubda SC ni S dan BC gacha masofa deb olish'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy alomatlar va teoremalarni jamlash',
        keyPoints: [
          "Fazoda ikki to'g'ri chiziq kesishuvchi, parallel yoki ayqash bo'ladi, parallellik alomatlari esa fazodagi masalani bitta tekislikdagi parallellikka keltiradi.",
          "To'g'ri chiziq tekislikka perpendikulyar bo'lishi uchun u tekislikdagi ikkita kesishuvchi to'g'ri chiziqqa perpendikulyar bo'lishi yetarli, perpendikulyar esa nuqtadan tekislikkacha eng qisqa masofa.",
          "Uch perpendikulyar haqidagi teorema: tekislikdagi to'g'ri chiziq og'ma proyeksiyasiga perpendikulyar bo'lsa, og'maning o'ziga ham perpendikulyar — bu nuqtadan to'g'ri chiziqqacha masofani topishning asosiy vositasi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Stereometriya} — fazodagi figuralarni o'rganadigan geometriya bo'limi. Asosiy figuralar: nuqta, to'g'ri chiziq va \textbf{tekislik} (tekisliklar $\alpha$, $\beta$ yoki uchta nuqtasi bilan, masalan $(ABC)$, belgilanadi).
\begin{property}[stereometriya aksiomalari]
\begin{enumerate}
\item Bir to'g'ri chiziqda yotmagan uch nuqta orqali bitta va faqat bitta tekislik o'tadi.
\item To'g'ri chiziqning ikki nuqtasi tekislikda yotsa, uning barcha nuqtalari shu tekislikda yotadi.
\item Ikki tekislik umumiy nuqtaga ega bo'lsa, ular shu nuqta orqali o'tuvchi to'g'ri chiziq bo'yicha kesishadi.
\end{enumerate}
\end{property}
\begin{remark}
Tekislikda ikki to'g'ri chiziq yoki kesishadi, yoki parallel bo'ladi. Fazoda esa uchinchi imkoniyat paydo bo'ladi.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun geometriyani tekislikdan fazoga olib chiqamiz — bu stereometriya. Avval asosni eslaymiz: bir to'g'ri chiziqda yotmagan uch nuqta orqali yagona tekislik o'tadi. Shuning uchun uch oyoqli stul hech qachon chayqalmaydi, to'rt oyoqlisi esa chayqalishi mumkin.`,
          board: [
            { type: 'write', text: 'Stereometriya aksiomalari', color: BLUE },
            { type: 'write', text: '1) 3 nuqta (bir chiziqda emas) → 1 tekislik' },
            { type: 'write', text: '2) 2 nuqtasi tekislikda → chiziq tekislikda' },
            { type: 'write', text: '3) 2 tekislik kesishsa → to‘g‘ri chiziq bo‘yicha' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tekislikda ikki to'g'ri chiziq faqat ikki xil joylashadi: yo kesishadi, yo parallel. Siz qanday o'ylaysiz, fazoda ham shundaymi? Keyingi qadamda xonamizdan misol olamiz.`,
          board: [
            { type: 'write', text: 'Tekislikda: kesishadi yoki parallel', color: GREEN },
            { type: 'write', text: 'Fazoda: ... ?', color: RED },
          ],
          check: {
            question:
              "Bir to'g'ri chiziqda yotmagan to'rtta nuqta orqali har doim tekislik o'tkazish mumkinmi?",
            choices: ["Yo'q, har doim emas", 'Ha, har doim', 'Faqat bitta tekislik'],
            answerIndex: 0,
            explanation:
              "Uch nuqta tekislikni aniqlaydi, to'rtinchisi unda yotmasligi mumkin (masalan, tetraedr uchlari).",
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`$ABCDA_1B_1C_1D_1$ kubni (yoki xonani) qaraylik. $AB$ — polning qirrasi, $CC_1$ — devorlar burchagidagi vertikal qirra. Ular kesishmaydi. Lekin ular parallel ham emas: ikkalasidan o'tuvchi tekislik yo'q.
\begin{definition}
Bir tekislikda yotmaydigan ikki to'g'ri chiziq \textbf{ayqash} to'g'ri chiziqlar deyiladi.
\end{definition}`,
      steps: [
        {
          say: r`Qarang, doskada kub — xuddi sinf xonamiz kabi. Pastki asos $ABCD$ — pol, ustki $A_1B_1C_1D_1$ — shift. Kulrang chiziqlar — bizdan yashiringan, orqadagi qirralar. Endi $AB$ qirrani va $CC_1$ qirrani ko'ring.`,
          board: [{ type: 'newPage' }, ...cube(), seg('A', 'B', RED), seg('C', 'C1', RED)],
        },
        {
          say: r`$AB$ — pol bo'ylab chiziq, $CC_1$ — burchakdagi vertikal chiziq. Ular kesishmaydi, qancha davom ettirmang. Lekin parallel ham emas — yo'nalishlari har xil. Tekislikda bunday bo'lmaydi! Bunday chiziqlar ayqash deyiladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$AB \cap CC_1 = \varnothing$, lekin $AB \not\parallel CC_1$`,
              color: RED,
            },
            { type: 'write', text: 'Bir tekislikda yotmaydi → ayqash', color: BLUE },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. parallel (define) */
    {
      materialLatex: r`\begin{definition}
Fazoda ikki to'g'ri chiziq:
\begin{itemize}
\item \textbf{kesishuvchi} — bitta umumiy nuqtaga ega;
\item \textbf{parallel} — bir tekislikda yotadi va kesishmaydi;
\item \textbf{ayqash} — bir tekislikda yotmaydi.
\end{itemize}
To'g'ri chiziq va tekislik umumiy nuqtaga ega bo'lmasa, ular \textbf{parallel}; ikki tekislik umumiy nuqtaga ega bo'lmasa, ular \textbf{parallel}.
\end{definition}
\begin{theorem}[to'g'ri chiziq va tekislik parallelligi alomati]
Agar $\alpha$ tekislikda yotmagan $a$ to'g'ri chiziq shu tekislikdagi biror $b$ to'g'ri chiziqqa parallel bo'lsa, $a \parallel \alpha$.
\end{theorem}
\begin{theorem}[tekisliklar parallelligi alomati]
Agar bir tekislikdagi ikki kesishuvchi to'g'ri chiziq mos ravishda ikkinchi tekislikka parallel bo'lsa, tekisliklar parallel.
\end{theorem}
\begin{property}
Ikki parallel tekislikni uchinchi tekislik parallel to'g'ri chiziqlar bo'yicha kesadi. Parallel tekisliklar orasidagi parallel kesmalar teng. Piramidaning asosga parallel kesimi asosga o'xshash, o'xshashlik koeffitsiyenti $k = \frac{SA_1}{SA}$, yuzlar nisbati $k^2$.
\end{property}
\begin{example}
Kubda $A_1B_1 \parallel AB$, $AB \subset (ABC)$, demak $A_1B_1 \parallel (ABC)$. $(A_1B_1C_1)$ tekislikdagi kesishuvchi $A_1B_1$ va $B_1C_1$ to'g'ri chiziqlar $(ABC)$ ga parallel, demak $(A_1B_1C_1) \parallel (ABC)$.
\end{example}`,
      steps: [
        {
          say: r`Demak fazoda ikki to'g'ri chiziq uch xil joylashadi: kesishuvchi, parallel yoki ayqash. E'tibor bering: parallel bo'lish uchun «kesishmaydi» yetarli emas — ular bir tekislikda ham yotishi shart. Kubda $AB$ ga ayqash qirralarni toping.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Fazoda 2 to'g'ri chiziq:", color: BLUE },
            { type: 'write', text: '1) kesishuvchi — 1 umumiy nuqta' },
            { type: 'write', text: '2) parallel — 1 tekislikda, kesishmaydi' },
            { type: 'write', text: '3) ayqash — 1 tekislikda yotmaydi' },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Kubda $AB$ qirraga nechta qirra ayqash?`,
            choices: ['$4$', '$3$', '$2$', '$6$'],
            answerIndex: 0,
            explanation: r`$AB$ ga parallel: $DC$, $A_1B_1$, $D_1C_1$; kesishuvchi: $AD$, $AA_1$, $BC$, $BB_1$. Qolgan $4$ tasi ayqash: $CC_1$, $DD_1$, $A_1D_1$, $B_1C_1$.`,
          },
        },
        {
          say: r`Endi to'g'ri chiziq va tekislik. Alomat: chiziq tekislikdagi biror chiziqqa parallel bo'lsa, tekislikning o'ziga ham parallel. Masalan, $A_1B_1$ qirra $AB$ ga parallel, $AB$ esa pol tekisligida — demak $A_1B_1$ polga parallel.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('A1', 'B1', RED),
            seg('A', 'B', BLUE),
            {
              type: 'write',
              text: r`$A_1B_1 \parallel AB \subset (ABC) \Rightarrow A_1B_1 \parallel (ABC)$`,
            },
          ],
        },
        {
          say: r`Tekisliklar uchun alomat kuchliroq talab qiladi: bir tekislikdagi ikki kesishuvchi chiziq ikkinchi tekislikka parallel bo'lishi kerak. Shift tekisligida $A_1B_1$ va $B_1C_1$ kesishadi va ikkalasi polga parallel — demak shift va pol parallel tekisliklar.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('A1', 'B1', RED),
            seg('B1', 'C1', RED),
            {
              type: 'write',
              text: r`$A_1B_1, B_1C_1 \parallel (ABC) \Rightarrow (A_1B_1C_1) \parallel (ABC)$`,
            },
          ],
        },
        {
          say: r`Bitta muhim xossa: ikki parallel tekislikni uchinchi tekislik parallel chiziqlar bo'yicha kesadi. Shundan piramidaning asosga parallel kesimi asosga o'xshash ekani kelib chiqadi. Chiziqli o'lchamlar $k$ marta kichraysa, yuza $k^2$ marta kichrayadi.`,
          board: [
            {
              type: 'write',
              text: r`$\alpha \parallel \beta$, $\gamma$ kesadi $\Rightarrow a \parallel b$`,
            },
            { type: 'write', text: r`Parallel kesim: $k = \frac{SA_1}{SA}$`, color: BLUE },
            { type: 'formula', latex: r`\frac{S_{\text{kesim}}}{S_{\text{asos}}} = k^2` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 4. perpendicular (theorem) */
    {
      materialLatex: r`\begin{definition}
To'g'ri chiziq tekislikdagi istalgan to'g'ri chiziqqa perpendikulyar bo'lsa, u \textbf{tekislikka perpendikulyar} deyiladi.
\end{definition}
\begin{theorem}[perpendikulyarlik alomati]
Agar to'g'ri chiziq tekislikdagi ikkita \emph{kesishuvchi} to'g'ri chiziqqa perpendikulyar bo'lsa, u shu tekislikka perpendikulyar.
\end{theorem}
\begin{definition}
$A$ nuqtadan $\alpha$ tekislikka tushirilgan perpendikulyar $AH$ ($H$ — perpendikulyar asosi). $B \in \alpha$, $B \ne H$ bo'lsa, $AB$ — \textbf{og'ma}, $HB$ — og'maning \textbf{proyeksiyasi}.
\end{definition}
\begin{property}
$\triangle AHB$ to'g'ri burchakli, shuning uchun $AB^2 = AH^2 + HB^2$ va $AH < AB$: perpendikulyar — nuqtadan tekislikkacha eng qisqa masofa.
\end{property}
\begin{example}
Kubda $AA_1 \perp AB$ va $AA_1 \perp AD$; $AB$ va $AD$ kesishadi, demak $AA_1 \perp (ABC)$.
\end{example}`,
      steps: [
        {
          say: r`Endi perpendikulyarlik. Ta'rif bo'yicha chiziq tekislikka perpendikulyar, agar u tekislikdagi hamma chiziqlarga perpendikulyar bo'lsa. Hammasini tekshirib bo'lmaydi, shuning uchun alomat: ikkita kesishuvchi chiziqqa perpendikulyar bo'lsa yetarli. Kubda $AA_1$ qirra $AB$ ga ham, $AD$ ga ham perpendikulyar.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('A', 'A1', RED),
            seg('A', 'B', BLUE),
            seg('A', 'D', BLUE),
            { type: 'angle', vertex: V.A!, a: V.B!, b: V.A1! },
            {
              type: 'write',
              text: r`$AA_1 \perp AB$, $AA_1 \perp AD \Rightarrow AA_1 \perp (ABC)$`,
            },
          ],
        },
        {
          say: r`Endi uchta muhim nom. Tekislik ustidagi $A$ nuqtadan tushirilgan $AH$ — perpendikulyar. Tekislikdagi boshqa $B$ nuqta bilan tutashtirsak, $AB$ — og'ma, $HB$ esa uning proyeksiyasi. Ular to'g'ri burchakli uchburchak hosil qiladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -5],
                [3, -5],
                [7, 0],
                [-3, 0],
              ],
            },
            { type: 'point', at: [-6, -4.3], label: 'α' },
            { type: 'line', from: [-1, 5], to: [-1, -2.5], color: RED },
            { type: 'line', from: [-1, 5], to: [3, -2.5], color: BLUE },
            { type: 'line', from: [-1, -2.5], to: [3, -2.5], color: GREEN },
            { type: 'point', at: [-1, 5], label: 'A' },
            { type: 'point', at: [-1, -2.5], label: 'H' },
            { type: 'point', at: [3, -2.5], label: 'B' },
          ],
        },
        {
          say: r`Pifagor bo'yicha og'ma kvadrati perpendikulyar va proyeksiya kvadratlari yig'indisiga teng. Demak og'ma doim perpendikulyardan uzun: perpendikulyar — nuqtadan tekislikkacha eng qisqa masofa. Tekshiring: perpendikulyar 4, proyeksiya 3 bo'lsa, og'ma qancha?`,
          board: [
            { type: 'write', text: r`$AH$ — perpendikulyar, $AB$ — og'ma`, color: RED },
            { type: 'write', text: r`$HB$ — og'maning proyeksiyasi`, color: GREEN },
            { type: 'formula', latex: r`AB^2 = AH^2 + HB^2` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$AH = 4$, $HB = 3$ bo'lsa, og'ma $AB$ nechaga teng?`,
            choices: ['$5$', '$7$', r`$\sqrt{7}$`, '$1$'],
            answerIndex: 0,
            explanation: r`$AB = \sqrt{4^2 + 3^2} = \sqrt{25} = 5$.`,
          },
        },
      ],
    },
    /* 5. three perpendiculars (theorem) */
    {
      materialLatex: r`\begin{theorem}[uch perpendikulyar haqida]
$SH \perp \alpha$, $SB$ — og'ma, $HB$ — uning proyeksiyasi, $a \subset \alpha$ to'g'ri chiziq $B$ orqali o'tadi. Agar $a \perp HB$ bo'lsa, $a \perp SB$. Aksincha, $a \perp SB$ bo'lsa, $a \perp HB$.
\end{theorem}
\begin{proof}
$SH \perp \alpha$, demak $SH \perp a$. Shartga ko'ra $a \perp HB$. $SH$ va $HB$ — $(SHB)$ tekislikdagi kesishuvchi to'g'ri chiziqlar, shuning uchun alomatga ko'ra $a \perp (SHB)$. $SB$ shu tekislikda yotadi, demak $a \perp SB$. Teskari tasdiq ham xuddi shunday isbotlanadi: $a \perp SB$ va $a \perp SH$ dan $a \perp (SHB)$, demak $a \perp HB$.
\end{proof}
\begin{remark}
Nomi uchta perpendikulyardan: $SH \perp \alpha$, $HB \perp a$, $SB \perp a$. Teorema nuqtadan tekislikdagi to'g'ri chiziqqacha masofani topishga imkon beradi: $S$ dan $a$ gacha masofa $SB$ ga teng.
\end{remark}`,
      steps: [
        {
          say: r`Endi bugungi darsning asosiy teoremasi. Tekislik ustida $S$ nuqta, $SH$ — perpendikulyar, $SB$ — og'ma, $HB$ — proyeksiya. Tekislikda $B$ orqali $a$ to'g'ri chiziq o'tkazamiz. Teorema: agar $a$ proyeksiyaga perpendikulyar bo'lsa, og'maning o'ziga ham perpendikulyar!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -5],
                [3, -5],
                [7, 0],
                [-3, 0],
              ],
            },
            { type: 'line', from: [-1, 5], to: [-1, -2.5], color: RED },
            { type: 'line', from: [-1, 5], to: [3, -2.5], color: BLUE },
            { type: 'line', from: [-1, -2.5], to: [3, -2.5], color: GREEN },
            { type: 'line', from: [1.4, -4.5], to: [4.6, -0.5] },
            { type: 'point', at: [-1, 5], label: 'S' },
            { type: 'point', at: [-1, -2.5], label: 'H' },
            { type: 'point', at: [3, -2.5], label: 'B' },
            { type: 'point', at: [4.6, -0.5], label: 'a' },
          ],
        },
        {
          say: r`Isbot qisqa va chiroyli. $SH$ tekislikka perpendikulyar, demak tekislikdagi $a$ ga ham perpendikulyar. Shartga ko'ra $a \perp HB$. Demak $a$ ikkita kesishuvchi chiziqqa — $SH$ va $HB$ ga perpendikulyar, ya'ni $(SHB)$ tekislikka perpendikulyar. $SB$ shu tekislikda yotadi — tamom.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Isbot', color: BLUE },
            { type: 'write', text: r`$SH \perp \alpha \Rightarrow SH \perp a$` },
            { type: 'write', text: r`$a \perp HB$ (shart)` },
            { type: 'write', text: r`$\Rightarrow a \perp (SHB)$ (alomat)` },
            { type: 'write', text: r`$SB \subset (SHB) \Rightarrow a \perp SB$`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Teskari teorema ham to'g'ri: $a$ og'maga perpendikulyar bo'lsa, proyeksiyaga ham perpendikulyar. Nomi esa uchta perpendikulyardan: $SH$ tekislikka, $HB$ va $SB$ esa $a$ ga. Qani, tekshiring: qaysi shart yetishmasa teoremani qo'llab bo'lmaydi?`,
          board: [
            {
              type: 'write',
              text: r`$SH \perp \alpha$, $\ HB \perp a \iff SB \perp a$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'Uch perpendikulyar haqidagi teoremada qaysi shart muhim?',
            choices: [
              "a to'g'ri chiziq α tekislikda yotishi kerak",
              "a to'g'ri chiziq SH ga parallel bo'lishi kerak",
              'SB og‘ma SH dan qisqa bo‘lishi kerak',
            ],
            answerIndex: 0,
            explanation:
              "Isbotda SH ⊥ a ni olish uchun a tekislikda yotishi kerak. Og'ma doim perpendikulyardan uzun.",
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[masofalarni topish]
\begin{enumerate}
\item Nuqtadan tekislikkacha masofa — tekislikka tushirilgan perpendikulyar uzunligi.
\item $S$ nuqtadan tekislikdagi $a$ to'g'ri chiziqqacha masofa: $S$ ning proyeksiyasi $H$ ni topamiz, tekislikda $H$ dan $a$ ga $HB \perp a$ tushiramiz; uch perpendikulyar teoremasiga ko'ra $SB \perp a$, masofa $SB = \sqrt{SH^2 + HB^2}$.
\end{enumerate}
\end{rule}
\begin{property}
Qirrasi $a$ bo'lgan kubda yoq diagonali $a\sqrt{2}$, kub diagonali $a\sqrt{3}$: $AC_1^2 = AC^2 + CC_1^2 = 2a^2 + a^2 = 3a^2$ ($CC_1 \perp (ABC)$, demak $CC_1 \perp AC$).
\end{property}`,
      steps: [
        {
          say: r`Endi algoritm. Nuqtadan tekislikkacha masofa — perpendikulyar. Nuqtadan chiziqqacha esa: avval nuqtani tekislikka proyeksiyalaymiz, tekislikda proyeksiyadan chiziqqa perpendikulyar tushiramiz, keyin uch perpendikulyar teoremasi qolganini qiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Masofa: nuqtadan chiziqqacha', color: BLUE },
            { type: 'write', text: r`1) $SH \perp \alpha$ — proyeksiya $H$` },
            { type: 'write', text: r`2) tekislikda $HB \perp a$` },
            { type: 'write', text: r`3) uch perpendikulyar: $SB \perp a$` },
            { type: 'formula', latex: r`d(S; a) = SB = \sqrt{SH^2 + HB^2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Kubda eng ko'p kerak bo'ladigan ikki formula. Yoq diagonali — kvadrat diagonali, $a\sqrt{2}$. Kub diagonali $AC_1$: $CC_1$ asosga perpendikulyar, demak $AC$ ga ham — va Pifagor bo'yicha $a\sqrt{3}$ chiqadi.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('A', 'C', BLUE),
            seg('A', 'C1', RED),
            { type: 'write', text: r`$AC = a\sqrt{2}$, $\ AC_1^2 = 2a^2 + a^2$` },
            { type: 'write', text: r`$AC_1 = a\sqrt{3}$`, color: GREEN },
          ],
          check: {
            question: r`Kub qirrasi $4$ ga teng. Kub diagonali nechaga teng?`,
            choices: [r`$4\sqrt{3}$`, r`$4\sqrt{2}$`, '$12$', '$8$'],
            answerIndex: 0,
            explanation: r`$d = a\sqrt{3} = 4\sqrt{3}$, chunki $d^2 = 16 + 16 + 16 = 48$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$DABC$ tetraedrda $M$ va $N$ — $DA$ va $DB$ qirralar o'rtalari, $AB = 10$. $MN$ ni toping va $MN \parallel (ABC)$ ekanini isbotlang.
\end{example}
\begin{solution}
$MN$ — $\triangle DAB$ ning o'rta chizig'i: $MN = \frac{1}{2}AB = 5$ va $MN \parallel AB$. $AB \subset (ABC)$, $MN \not\subset (ABC)$, alomatga ko'ra $MN \parallel (ABC)$.
\end{solution}
\begin{example}
Piramida asosining yuzi $36$. Balandlik o'rtasidan asosga parallel kesim o'tkazildi. Kesim yuzini toping.
\end{example}
\begin{solution}
$k = \frac{1}{2}$, yuzlar nisbati $k^2 = \frac{1}{4}$: $S = 36 \cdot \frac{1}{4} = 9$.
\end{solution}
\begin{example}
$SA \perp (ABCD)$, $ABCD$ — tomoni $3$ bo'lgan kvadrat, $SA = 4$. $SC$ ni va $S$ dan $BC$ gacha masofani toping.
\end{example}
\begin{solution}
$AC = 3\sqrt{2}$, $SC = \sqrt{16 + 18} = \sqrt{34}$. $AB \perp BC$, $AB$ — og'ma $SB$ ning proyeksiyasi, uch perpendikulyar teoremasiga ko'ra $SB \perp BC$. Masofa $SB = \sqrt{16 + 9} = 5$.
\end{solution}
\begin{example}[imtihon darajasi]
Qirrasi $2$ bo'lgan $ABCDA_1B_1C_1D_1$ kubda $A_1$ nuqtadan $BD$ to'g'ri chiziqqacha masofani toping.
\end{example}
\begin{solution}
$O$ — $ABCD$ kvadrat markazi. Kvadrat diagonallari perpendikulyar: $AO \perp BD$. $AA_1 \perp (ABC)$, $AO$ — og'ma $A_1O$ ning proyeksiyasi, shuning uchun $A_1O \perp BD$. $AO = \frac{2\sqrt{2}}{2} = \sqrt{2}$, $A_1O = \sqrt{AA_1^2 + AO^2} = \sqrt{4 + 2} = \sqrt{6}$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi — tetraedr $DABC$, $M$ va $N$ — $DA$ va $DB$ ning o'rtalari. $MN$ — $DAB$ uchburchakning o'rta chizig'i: u $AB$ ning yarmiga teng va unga parallel. $AB$ esa asos tekisligida, demak $MN$ asos tekisligiga parallel.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-5, -4], to: [4, -4] },
            { type: 'line', from: [4, -4], to: [1, -1] },
            { type: 'line', from: [-5, -4], to: [1, -1], color: GRAY },
            { type: 'line', from: [-1, 5], to: [-5, -4] },
            { type: 'line', from: [-1, 5], to: [4, -4] },
            { type: 'line', from: [-1, 5], to: [1, -1] },
            { type: 'line', from: [-3, 0.5], to: [1.5, 0.5], color: RED },
            { type: 'point', at: [-5, -4], label: 'A' },
            { type: 'point', at: [4, -4], label: 'B' },
            { type: 'point', at: [1, -1], label: 'C' },
            { type: 'point', at: [-1, 5], label: 'D' },
            { type: 'point', at: [-3, 0.5], label: 'M' },
            { type: 'point', at: [1.5, 0.5], label: 'N' },
            {
              type: 'write',
              text: r`$MN = \frac{1}{2}AB = 5$, $\ MN \parallel AB \Rightarrow MN \parallel (ABC)$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchisi: asos yuzi 36, kesim balandlik o'rtasidan, asosga parallel. Chiziqli o'lchamlar ikki marta kichrayadi, demak yuza to'rt marta kichrayadi: to'qqiz. O'n sakkiz emas — bu tipik tuzoq!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $S_{\text{asos}} = 36$, $\ k = \frac{1}{2}$`, color: BLUE },
            {
              type: 'write',
              text: r`$S_{\text{kesim}} = 36 \cdot \left(\frac{1}{2}\right)^2 = 9$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Piramida uchidan balandlikning $\frac{1}{3}$ qismida asosga parallel kesim o'tkazildi. Asos yuzi $45$. Kesim yuzi nechaga teng?`,
            choices: ['$5$', '$15$', '$9$', '$20$'],
            answerIndex: 0,
            explanation: r`$k = \frac{1}{3}$, $k^2 = \frac{1}{9}$: $45 \cdot \frac{1}{9} = 5$.`,
          },
        },
        {
          say: r`Uchinchisi: $SA$ kvadrat tekisligiga perpendikulyar, $SA = 4$, kvadrat tomoni 3. $SC$ ni topish oson: $AC = 3\sqrt{2}$ va Pifagor. Endi $S$ dan $BC$ gacha masofa. $AB$ — og'ma $SB$ ning proyeksiyasi va $AB \perp BC$. Uch perpendikulyar bo'yicha $SB \perp BC$!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-4, -4], to: [2, -4] },
            { type: 'line', from: [2, -4], to: [4, -1] },
            { type: 'line', from: [4, -1], to: [-2, -1], color: GRAY },
            { type: 'line', from: [-2, -1], to: [-4, -4], color: GRAY },
            { type: 'line', from: [-4, 4], to: [-4, -4], color: RED },
            { type: 'line', from: [-4, 4], to: [2, -4], color: GREEN },
            { type: 'line', from: [-4, 4], to: [4, -1] },
            { type: 'line', from: [-4, 4], to: [-2, -1], color: GRAY },
            { type: 'point', at: [-4, -4], label: 'A' },
            { type: 'point', at: [2, -4], label: 'B' },
            { type: 'point', at: [4, -1], label: 'C' },
            { type: 'point', at: [-2, -1], label: 'D' },
            { type: 'point', at: [-4, 4], label: 'S' },
          ],
        },
        {
          say: r`Hisoblaymiz. $SC$ ildiz o'ttiz to'rt. Masofa esa $SB$: $16 + 9 = 25$, ya'ni besh. Diqqat: $SC$ ham $BC$ ga tegadi, lekin u $BC$ ga perpendikulyar emas — masofa emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $SA = 4$, $AB = 3$`, color: BLUE },
            { type: 'write', text: r`$SC = \sqrt{SA^2 + AC^2} = \sqrt{16 + 18} = \sqrt{34}$` },
            { type: 'write', text: r`$AB \perp BC \Rightarrow SB \perp BC$ (3 perp.)` },
            { type: 'write', text: r`$d(S; BC) = SB = \sqrt{16 + 9} = 5$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Imtihon darajasi: qirrasi 2 bo'lgan kubda $A_1$ dan $BD$ diagonalgacha masofa. $O$ — asos markazi. Kvadrat diagonallari perpendikulyar: $AO \perp BD$. $AO$ — og'ma $A_1O$ ning proyeksiyasi, demak uch perpendikulyar bo'yicha $A_1O \perp BD$.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('B', 'D', RED),
            { type: 'line', from: V.A!, to: [0, -3], color: BLUE },
            { type: 'line', from: V.A1!, to: [0, -3], color: GREEN },
            { type: 'point', at: [0, -3], label: 'O' },
          ],
        },
        {
          say: r`Hisoblaymiz: $AO$ — diagonalning yarmi, $\frac{2\sqrt{2}}{2} = \sqrt{2}$. To'g'ri burchakli $AA_1O$ uchburchakdan $A_1O = \sqrt{4 + 2} = \sqrt{6}$. Qarang, butun murakkab fazoviy masala bitta teorema va bitta Pifagor bilan yechildi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $AO \perp BD \Rightarrow A_1O \perp BD$`, color: BLUE },
            { type: 'write', text: r`$AO = \frac{AC}{2} = \frac{2\sqrt{2}}{2} = \sqrt{2}$` },
            { type: 'write', text: r`$A_1O = \sqrt{AA_1^2 + AO^2} = \sqrt{4 + 2}$` },
            { type: 'write', text: r`$d(A_1; BD) = \sqrt{6}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Qirrasi $a$ bo'lgan kubda $A_1$ dan $BD$ gacha masofa qanday ifodalanadi?`,
            choices: [
              r`$\frac{a\sqrt{6}}{2}$`,
              r`$a\sqrt{2}$`,
              r`$a\sqrt{3}$`,
              r`$\frac{a\sqrt{3}}{2}$`,
            ],
            answerIndex: 0,
            explanation: r`$A_1O^2 = a^2 + \frac{a^2}{2} = \frac{3a^2}{2}$, $A_1O = a\sqrt{\frac{3}{2}} = \frac{a\sqrt{6}}{2}$. $a = 2$ da $\sqrt{6}$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
«Kesishmaydigan to'g'ri chiziqlar parallel» deb hisoblash. Fazoda ular ayqash bo'lishi mumkin (kubda $AB$ va $CC_1$).
\end{remark}
\begin{remark}[2-xato]
To'g'ri chiziq tekislikdagi \emph{bitta} chiziqqa perpendikulyar bo'lsa, tekislikka perpendikulyar deb hisoblash. Masalan, kubda $A_1B \perp BC$, lekin $A_1B$ asos tekisligiga perpendikulyar emas. Alomatda ikkita \emph{kesishuvchi} chiziq kerak.
\end{remark}
\begin{remark}[3-xato]
Parallel kesim yuzini $k$ ga ko'paytirish: yuz $k^2$ marta o'zgaradi.
\end{remark}
\begin{remark}[4-xato]
Nuqtadan to'g'ri chiziqqacha masofa sifatida perpendikulyar bo'lmagan kesmani olish: yuqoridagi misolda $SC = \sqrt{34}$ — $S$ dan $BC$ gacha masofa emas, masofa $SB = 5$.
\end{remark}`,
      steps: [
        {
          say: r`Tipik xatolar. Birinchisi — tekislikdagi odat: «kesishmasa — parallel». Fazoda uchinchi imkoniyat bor — ayqash. Ikkinchisi: bitta chiziqqa perpendikulyarlik yetarli emas. Kubda $A_1B$ diagonal $BC$ ga perpendikulyar, lekin asos tekisligiga qiya turibdi.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('A1', 'B', RED),
            seg('B', 'C', BLUE),
            { type: 'write', text: r`$A_1B \perp BC$, lekin $A_1B \not\perp (ABC)$`, color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — yuzalarda: o'lcham ikki marta kichraysa, yuza to'rt marta kichrayadi, ikki marta emas. To'rtinchisi — masofa: $S$ dan $BC$ gacha masofa sifatida $SC$ ni olish. Masofa doim perpendikulyar bo'yicha o'lchanadi!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$S_{\text{kesim}} = k \cdot S$ ✗ $\quad k^2 \cdot S$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$d(S; BC) = SC = \sqrt{34}$ ✗`, color: RED },
            { type: 'write', text: r`$d(S; BC) = SB = 5$ ✓ (chunki $SB \perp BC$)`, color: GREEN },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`$SA \perp (ABC)$, $\angle ACB = 90^\circ$. $S$ dan $BC$ gacha masofa qaysi kesma?`,
            choices: ['$SC$', '$SB$', '$SA$', '$AB$'],
            answerIndex: 0,
            explanation: r`$AC \perp BC$, $AC$ — og'ma $SC$ ning proyeksiyasi, uch perpendikulyar teoremasiga ko'ra $SC \perp BC$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Fazoda ikki to'g'ri chiziq: kesishuvchi, parallel yoki ayqash.
\item $a \parallel b \subset \alpha$, $a \not\subset \alpha \Rightarrow a \parallel \alpha$; bir tekislikdagi ikki kesishuvchi chiziq ikkinchisiga parallel $\Rightarrow$ tekisliklar parallel; parallel kesim yuzi $k^2$ marta.
\item Ikki kesishuvchi chiziqqa perpendikulyar $\Rightarrow$ tekislikka perpendikulyar; $AB^2 = AH^2 + HB^2$.
\item Uch perpendikulyar teoremasi: $a \perp HB \iff a \perp SB$.
\end{itemize}
\textbf{Keyingi mavzular:} ikki yoqli burchak, to'g'ri chiziq va tekislik orasidagi burchak, ko'pyoqlar.`,
      steps: [
        {
          say: r`Xulosa. Fazoda to'g'ri chiziqlar uch xil joylashadi, ayqash chiziqlar — yangilik. Parallellik va perpendikulyarlik alomatlari fazoviy masalani tekislikdagi chiziqlarga keltiradi. Va asosiy vosita — uch perpendikulyar haqidagi teorema.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'kesishuvchi / parallel / ayqash' },
            { type: 'write', text: r`$a \perp b, c$ (kesishuvchi) $\Rightarrow a \perp \alpha$` },
            { type: 'write', text: r`$AB^2 = AH^2 + HB^2$` },
            { type: 'write', text: r`$a \perp HB \iff a \perp SB$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Masofa masalalarida reja oddiy: proyeksiya, tekislikda perpendikulyar, uch perpendikulyar, Pifagor. Keyingi darsda to'g'ri chiziq va tekislik orasidagi burchakni o'rganamiz — u ham aynan proyeksiya orqali ta'riflanadi. Omad!`,
          board: [
            { type: 'write', text: 'proyeksiya → perpendikulyar → Pifagor', color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: "Keyin: to'g'ri chiziq va tekislik orasidagi burchak" },
          ],
        },
      ],
    },
  ],
};
