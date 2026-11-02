import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** Ellips nuqtalari (perspektivadagi aylana): markaz (cx; cy), yarim o'qlar rx, ry, burchaklar a0 → a1 gradusda. */
const ell = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number) =>
  Array.from({ length: n + 1 }, (_, i): P => {
    const t = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [round(cx + rx * Math.cos(t)), round(cy + ry * Math.sin(t))];
  });
/** To'liq ellips (ko'rinadigan aylana). */
const oval = (cx: number, cy: number, rx: number, ry: number) => ({
  type: 'polygon' as const,
  points: ell(cx, cy, rx, ry, 0, 360, 24).slice(0, 24),
});
/** Asos aylanasi: old yarmi ko'rinadi, orqa yarmi — kulrang (ko'rinmas). */
const base = (cx: number, cy: number, rx: number, ry: number) => {
  const back = ell(cx, cy, rx, ry, 0, 180, 8);
  return [
    { type: 'polygon' as const, points: ell(cx, cy, rx, ry, 180, 360, 12) },
    ...back.slice(1).map((p, i) => ({
      type: 'line' as const,
      from: back[i]!,
      to: p,
      color: GRAY,
    })),
  ];
};
/** Parallelepiped (kub) perspektivada: ABCD — pastki asos, A₁B₁C₁D₁ — ustki asos; D — ko'rinmas uch. */
const box = (top: [string, string, string, string]) => [
  {
    type: 'polygon' as const,
    points: [
      [-5, -5],
      [1, -5],
      [1, 1],
      [-5, 1],
    ] as P[],
    labels: ['A', 'B', top[1], top[0]],
  },
  {
    type: 'polygon' as const,
    points: [
      [-5, 1],
      [1, 1],
      [4, 3.5],
      [-2, 3.5],
    ] as P[],
    labels: ['', '', top[2], top[3]],
  },
  {
    type: 'polygon' as const,
    points: [
      [1, -5],
      [4, -2.5],
      [4, 3.5],
      [1, 1],
    ] as P[],
    labels: ['', 'C', '', ''],
  },
  { type: 'line' as const, from: [-5, -5] as P, to: [-2, -2.5] as P, color: GRAY },
  { type: 'line' as const, from: [-2, -2.5] as P, to: [4, -2.5] as P, color: GRAY },
  { type: 'line' as const, from: [-2, -2.5] as P, to: [-2, 3.5] as P, color: GRAY },
  { type: 'point' as const, at: [-2, -2.5] as P, label: 'D' },
];

/** Milliy sertifikat. Stereometriya bloki — imtihonga tayyorlov oltin darsi. */
export const lesson: GoldenLesson = {
  topicId: 'ms-s3-solid',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Stereometriya: imtihon topshiriqlari',
    objectives: [
      "Jism ichidagi to'g'ri burchakli uchburchakni topib, noma'lum elementni Pifagor teoremasi bilan hisoblay oladi",
      'Parallelepiped diagonali, piramida apofemasi, konus yasovchisini topa oladi',
      'Prizma, piramida, silindr, konus va shar hajmi va sirtini hisoblay oladi',
      "To'g'ri chiziq va tekislik orasidagi burchakni proyeksiya orqali topa oladi",
      "O'xshash jismlarda yuza $k^2$, hajm $k^3$ marta o'zgarishini imtihon masalalarida qo'llay oladi",
    ],
    prerequisites: [
      'Pifagor teoremasi va trigonometrik nisbatlar',
      "Ko'pburchaklar va doira yuzi",
      "Fazoda to'g'ri chiziq va tekislikning perpendikulyarligi",
      'Prizma, piramida va aylanma jismlar elementlari',
    ],
    durationMin: 45,
    segments: [
      {
        id: 'exam',
        kind: 'connect',
        title: 'Bu blok imtihonda',
        goal: "Stereometriya topshiriqlarining imtihondagi o'rni va asosiy formulalar varag'ini tiklash",
        keyPoints: [
          '10–11-sinf qismi: yopiq ≈ 27–35, ochiq ≈ 41–45',
          r`Hajm: prizma va silindr $V = S h$, piramida va konus $V = \frac{1}{3} S h$, shar $V = \frac{4}{3}\pi R^3$`,
          "Asosiy g'oya: jism ichidagi to'g'ri burchakli uchburchak",
        ],
        exampleIdeas: ["Asos yuzi 6, balandlik 5 bo'lgan piramida: V = 10"],
      },
      {
        id: 'box',
        kind: 'method',
        title: "1-tur: to'g'ri burchakli parallelepiped",
        goal: 'Diagonal formulasini ikki marta Pifagor teoremasi sifatida tushunish',
        keyPoints: [
          '$d^2 = a^2 + b^2 + c^2$: avval asos diagonali, keyin fazoviy diagonal',
          r`Kub: $d = a\sqrt{3}$`,
        ],
        exampleIdeas: ['3, 4, 12 → d = 13', '2, 3, 6 → d = 7'],
      },
      {
        id: 'pyramid',
        kind: 'method',
        title: '2-tur: muntazam piramida',
        goal: "Balandlik, apofema va asos elementlari orasidagi to'g'ri burchakli uchburchakdan foydalanish",
        keyPoints: [
          r`To'rtburchakli piramida: $m^2 = h^2 + \left(\frac{a}{2}\right)^2$`,
          r`$S_{yon} = \frac{1}{2} P m$, $V = \frac{1}{3} S_{asos} h$`,
          'Hajmda balandlik $h$, yon sirtda apofema $m$',
        ],
        exampleIdeas: [
          'a = 8, h = 3: m = 5, S_yon = 80, S = 144, V = 64',
          'a = 10, h = 12: S_yon = 260',
        ],
      },
      {
        id: 'revolution',
        kind: 'method',
        title: '3-tur: silindr, konus, shar',
        goal: "O'q kesimi orqali aylanma jism elementlarini topish va hajmini hisoblash",
        keyPoints: [
          r`Konus: $l^2 = r^2 + h^2$, $V = \frac{1}{3}\pi r^2 h$, $S_{yon} = \pi r l$`,
          r`Silindr o'q kesimi — $2r \times h$ to'g'ri to'rtburchak`,
          r`Shar: $V = \frac{4}{3}\pi R^3$, $S = 4\pi R^2$`,
        ],
        exampleIdeas: [
          'l = 13, r = 5 → h = 12, V = 100π, S_yon = 65π',
          "O'q kesimi yuzi 64 bo'lgan kvadrat → V = 128π",
          'V = 288π → R = 6, S = 144π',
        ],
      },
      {
        id: 'angles',
        kind: 'method',
        title: "4-tur: to'g'ri chiziq va tekislik orasidagi burchak",
        goal: "Og'ma, perpendikulyar va proyeksiyadan iborat uchburchakni ko'rish",
        keyPoints: [
          "Og'ma va tekislik orasidagi burchak — og'ma va uning proyeksiyasi orasidagi burchak",
          "Perpendikulyar, og'ma va proyeksiya to'g'ri burchakli uchburchak hosil qiladi",
          r`Kub diagonali va asos: $\operatorname{tg}\varphi = \frac{1}{\sqrt{2}}$`,
        ],
        exampleIdeas: ["Og'ma 10, proyeksiya 8 → masofa 6", "Og'ma 10, burchak 30° → masofa 5"],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Imtihon darajasidagi masalalar',
        goal: "Ochiq topshiriq va o'xshashlik g'oyasiga asoslangan masalalarni yechish",
        keyPoints: [
          "To'g'ri prizma: asos — to'g'ri burchakli uchburchak",
          r`Konus yarim balandlikkacha to'ldirilgan: $k^3 = \frac{1}{8}$`,
          r`Kubga ichki chizilgan shar: $R = \frac{a}{2}$`,
        ],
        exampleIdeas: [
          'Katetlar 6, 8, balandlik 10: V = 240, S = 288',
          'Voronka yarim balandlikkacha: hajmning 1/8 qismi',
          'Qirrasi 6 kubdagi shar: V = 36π, nisbat π/6',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Imtihondagi tipik tuzoqlar',
        goal: "Chalg'ituvchi variantlar qaysi xatolarga mos kelishini ko'rish",
        keyPoints: [
          r`$\frac{1}{3}$ ni unutish (piramida, konus)`,
          "Hajmda balandlik o'rniga apofemani olish",
          "Diametrni radius deb olish; yuzani $k$, hajmni $k^2$ marta deb o'ylash",
        ],
        exampleIdeas: ['a = 8, apofema 5 bilan V = 320/3 — xato', 'Radius 2 marta → hajm 8 marta'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va keyingi mashqlar',
        goal: "Asosiy formulalar va yechish g'oyasini jamlash",
        keyPoints: [
          "Har bir stereometrik masalada jism ichidagi to'g'ri burchakli uchburchakni topamiz va noma'lum elementni Pifagor teoremasi yoki trigonometriya bilan hisoblaymiz.",
          r`Prizma va silindr hajmi $V = S h$, piramida va konusniki $V = \frac{1}{3} S h$, shar hajmi esa $\frac{4}{3}\pi R^3$; hajmda doim balandlik qatnashadi, apofema yoki yasovchi emas.`,
          "O'xshash jismlarda chiziqli o'lchamlar $k$ marta o'zgarsa, sirt yuzi $k^2$ marta, hajm esa $k^3$ marta o'zgaradi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect — bu blok imtihonda */
    {
      materialLatex: r`Stereometriya masalalari testning 10--11-sinf qismida keladi: taxminan yopiq $27$--$35$ va ochiq $41$--$45$ topshiriqlar orasida. Ularning deyarli hammasi bitta g'oyaga tayanadi: \textbf{jism ichidan to'g'ri burchakli uchburchak topish}.
\begin{property}[formulalar varag'i]
\begin{itemize}
\item Prizma, silindr: $V = S_{asos} \cdot h$; silindr $V = \pi r^2 h$, $S_{yon} = 2\pi r h$.
\item Piramida, konus: $V = \frac{1}{3} S_{asos} \cdot h$; konus $V = \frac{1}{3}\pi r^2 h$, $S_{yon} = \pi r l$.
\item Shar: $V = \frac{4}{3}\pi R^3$, sfera yuzi $S = 4\pi R^2$.
\end{itemize}
\end{property}
\begin{remark}
Format rasmiy spetsifikatsiyaga yaqinlashtirilgan. Eng ko'p uchraydigan turlar: parallelepiped diagonali, muntazam piramida, aylanma jismlar, to'g'ri chiziq va tekislik orasidagi burchak, o'xshash jismlar hajmi.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun stereometriya — imtihonning eng "ko'rinadigan" bo'limi. Bu masalalar testning oxirgi qismida keladi va ko'pchilik ulardan qo'rqadi. Lekin sir oddiy: deyarli har bir masalada jism ichida to'g'ri burchakli uchburchak yashiringan.`,
          board: [
            { type: 'write', text: '10–11-sinf: yopiq ≈ 27–35, ochiq ≈ 41–45', color: BLUE },
            { type: 'write', text: "Kalit: ichidagi to'g'ri burchakli uchburchak", color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Formulalar varag'ini tiklaymiz. Prizma va silindr — asos yuzi marta balandlik. Piramida va konus — xuddi shu, lekin uchdan biri. Shar hajmi — to'rtdan uch pi er kub. Bu oltita formulani uyqudan uyg'otib so'rasalar ham aytishingiz kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Prizma, silindr: $V = S h$`, color: BLUE },
            { type: 'write', text: r`Piramida, konus: $V = \frac{1}{3} S h$`, color: BLUE },
            {
              type: 'write',
              text: r`Shar: $V = \frac{4}{3}\pi R^3$, $\ S = 4\pi R^2$`,
              color: BLUE,
            },
            { type: 'write', text: r`Silindr: $S_{yon} = 2\pi r h$; konus: $S_{yon} = \pi r l$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qizdirib olamiz. Asos yuzi olti, balandligi besh bo'lgan piramida hajmi qancha? Tez javob bering — bu imtihonda o'n soniyalik topshiriq. Va eng ko'p uchraydigan xato ham shu yerda.`,
          board: [{ type: 'write', text: r`$S = 6$, $h = 5$: $\ V_{pir} = \ ?$`, color: RED }],
          check: {
            question: r`Asos yuzi $6$, balandligi $5$ bo'lgan piramidaning hajmi nechaga teng?`,
            choices: ['$10$', '$30$', '$15$', '$90$'],
            answerIndex: 0,
            explanation: r`$V = \frac{1}{3} \cdot 6 \cdot 5 = 10$. $30$ — $\frac{1}{3}$ unutilgan (bu prizma hajmi).`,
          },
        },
      ],
    },
    /* 2. box — parallelepiped */
    {
      materialLatex: r`\begin{theorem}
To'g'ri burchakli parallelepiped o'lchamlari $a$, $b$, $c$ bo'lsa, uning diagonali
\[ d^2 = a^2 + b^2 + c^2. \]
\end{theorem}
\begin{proof}
Asos diagonali: $AC^2 = a^2 + b^2$. $CC_1 \perp (ABC)$, shuning uchun $ACC_1$ uchburchak to'g'ri burchakli: $AC_1^2 = AC^2 + CC_1^2 = a^2 + b^2 + c^2$.
\end{proof}
Kub uchun $d = a\sqrt{3}$.
\begin{example}
O'lchamlari $3$, $4$, $12$ bo'lgan parallelepiped diagonali: $\sqrt{9 + 16 + 144} = \sqrt{169} = 13$.
\end{example}`,
      steps: [
        {
          say: r`Birinchi tur — parallelepiped diagonali. Rasmga qarang: avval asosda $AC$ diagonal — bu Pifagor. Keyin $AC$, qirra $CC_1$ va diagonal $AC_1$ yana to'g'ri burchakli uchburchak hosil qiladi. Ikki marta Pifagor — va formula tayyor.`,
          board: [
            { type: 'newPage' },
            ...box(['A₁', 'B₁', 'C₁', 'D₁']),
            { type: 'line', from: [-5, -5], to: [4, -2.5], color: BLUE },
            { type: 'line', from: [-5, -5], to: [4, 3.5], color: RED },
            { type: 'formula', latex: r`d^2 = a^2 + b^2 + c^2` },
          ],
        },
        {
          say: r`Misol: o'lchamlar uch, to'rt va o'n ikki. Kvadratlar yig'indisi: to'qqiz, o'n olti va bir yuz qirq to'rt — jami bir yuz oltmish to'qqiz. Ildizi o'n uch. Endi o'zingiz: o'lchamlari ikki, uch va olti bo'lgan parallelepiped.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a = 3$, $b = 4$, $c = 12$`, color: BLUE },
            { type: 'write', text: r`$d^2 = 9 + 16 + 144 = 169$` },
            { type: 'write', text: r`$d = 13$`, color: GREEN },
            { type: 'write', text: r`Kub: $d = a\sqrt{3}$`, color: RED },
          ],
          check: {
            question: r`O'lchamlari $2$, $3$ va $6$ bo'lgan to'g'ri burchakli parallelepiped diagonali nechaga teng?`,
            choices: ['$7$', '$11$', r`$\sqrt{13}$`, '$49$'],
            answerIndex: 0,
            explanation: r`$d = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$. $11$ — o'lchamlar yig'indisi, $49$ — ildiz olinmagan.`,
          },
        },
      ],
    },
    /* 3. pyramid */
    {
      materialLatex: r`Muntazam to'rtburchakli piramidada $SO$ — balandlik ($O$ — asos markazi), $SM$ — apofema (yon yoq balandligi, $M$ — asos tomoni o'rtasi). $SOM$ uchburchak to'g'ri burchakli, $OM = \frac{a}{2}$:
\[ m^2 = h^2 + \left(\frac{a}{2}\right)^2. \]
\begin{property}
$S_{yon} = \frac{1}{2} P_{asos} \cdot m$, $\quad S_{to'la} = S_{yon} + S_{asos}$, $\quad V = \frac{1}{3} S_{asos} \cdot h$.
\end{property}
\begin{example}
Muntazam to'rtburchakli piramida asosining tomoni $8$, balandligi $3$. Yon sirti, to'la sirti va hajmini toping.
\end{example}
\begin{solution}
$m = \sqrt{3^2 + 4^2} = 5$. $S_{yon} = \frac{1}{2} \cdot 32 \cdot 5 = 80$, $S_{to'la} = 80 + 64 = 144$, $V = \frac{1}{3} \cdot 64 \cdot 3 = 64$.
\end{solution}`,
      steps: [
        {
          say: r`Ikkinchi tur — muntazam piramida. Rasmda uchta muhim kesma: $SO$ — balandlik, u asos markaziga tushadi; $SM$ — apofema, yon yoqning balandligi; $OM$ — asos tomonining yarmi. Qarang, $SOM$ — to'g'ri burchakli uchburchak!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [0, 5],
                [-5, -5],
                [2, -5],
              ],
              labels: ['S', 'A', 'B'],
            },
            {
              type: 'polygon',
              points: [
                [0, 5],
                [2, -5],
                [5, -2],
              ],
              labels: ['', '', 'C'],
            },
            { type: 'line', from: [-5, -5], to: [-2, -2], color: GRAY },
            { type: 'line', from: [-2, -2], to: [5, -2], color: GRAY },
            { type: 'line', from: [0, 5], to: [-2, -2], color: GRAY },
            { type: 'point', at: [-2, -2], label: 'D' },
            { type: 'line', from: [0, 5], to: [0, -3.5], color: RED },
            { type: 'line', from: [0, -3.5], to: [-1.5, -5], color: GRAY },
            { type: 'line', from: [0, 5], to: [-1.5, -5], color: GREEN },
            { type: 'point', at: [0, -3.5], label: 'O' },
            { type: 'point', at: [-1.5, -5], label: 'M' },
          ],
        },
        {
          say: r`Formulalar: apofema kvadrati balandlik kvadrati qo'shuv yarim tomon kvadrati. Yon sirt — yarim perimetr marta apofema. Hajm esa — asos yuzining uchdan biri marta balandlik. E'tibor bering: hajmda balandlik, yon sirtda — apofema!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`m^2 = h^2 + \left(\frac{a}{2}\right)^2` },
            { type: 'write', text: r`$S_{yon} = \frac{1}{2} P \cdot m$`, color: GREEN },
            { type: 'write', text: r`$V = \frac{1}{3} S_{asos} \cdot h$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: tomon sakkiz, balandlik uch. Yarim tomon to'rt, demak apofema uch-to'rt-besh uchburchagidan besh. Yon sirt: perimetr o'ttiz ikki, yarmi o'n olti, besh marta — sakson. To'la sirt bir yuz qirq to'rt, hajm oltmish to'rt.`,
          board: [
            { type: 'write', text: r`$a = 8$, $h = 3$: $\ m = \sqrt{9 + 16} = 5$`, color: BLUE },
            { type: 'write', text: r`$S_{yon} = \frac{1}{2} \cdot 32 \cdot 5 = 80$` },
            { type: 'write', text: r`$S_{to'la} = 80 + 64 = 144$` },
            { type: 'write', text: r`$V = \frac{1}{3} \cdot 64 \cdot 3 = 64$`, color: GREEN },
          ],
          check: {
            question: r`Muntazam to'rtburchakli piramida asosining tomoni $10$, balandligi $12$. Yon sirti nechaga teng?`,
            choices: ['$260$', '$240$', '$400$', '$130$'],
            answerIndex: 0,
            explanation: r`$m = \sqrt{144 + 25} = 13$, $S_{yon} = \frac{1}{2} \cdot 40 \cdot 13 = 260$. $240$ — apofema o'rniga balandlik olingan.`,
          },
        },
      ],
    },
    /* 4. revolution — silindr, konus, shar */
    {
      materialLatex: r`\begin{property}
\begin{itemize}
\item Konus ($r$, $h$, yasovchi $l$): o'q kesimi — teng yonli uchburchak, $l^2 = r^2 + h^2$; $V = \frac{1}{3}\pi r^2 h$, $S_{yon} = \pi r l$.
\item Silindr: o'q kesimi — tomonlari $2r$ va $h$ bo'lgan to'g'ri to'rtburchak; $V = \pi r^2 h$.
\item Shar: $V = \frac{4}{3}\pi R^3$, $S = 4\pi R^2$.
\end{itemize}
\end{property}
\begin{example}
Konus yasovchisi $13$, asos radiusi $5$. Hajmi va yon sirtini toping.
\end{example}
\begin{solution}
$h = \sqrt{169 - 25} = 12$. $V = \frac{1}{3}\pi \cdot 25 \cdot 12 = 100\pi$, $S_{yon} = \pi \cdot 5 \cdot 13 = 65\pi$.
\end{solution}
\begin{example}
Silindrning o'q kesimi yuzi $64$ ga teng kvadrat. Silindr hajmini toping.
\end{example}
\begin{solution}
Kvadrat tomoni $8$: $2r = 8$, $h = 8$, $r = 4$. $V = \pi \cdot 16 \cdot 8 = 128\pi$.
\end{solution}`,
      steps: [
        {
          say: r`Uchinchi tur — aylanma jismlar. Konusda balandlik, radius va yasovchi to'g'ri burchakli uchburchak hosil qiladi. Yasovchi o'n uch, radius besh — balandlik o'n ikki. Hajm — uchdan bir pi er kvadrat he: yuz pi. Yon sirt — pi er el: oltmish besh pi.`,
          board: [
            { type: 'newPage' },
            ...base(0, -5, 4, 1.2),
            { type: 'line', from: [0, 5], to: [-4, -5] },
            { type: 'line', from: [0, 5], to: [4, -5], color: GREEN },
            { type: 'line', from: [0, 5], to: [0, -5], color: RED },
            { type: 'line', from: [0, -5], to: [4, -5], color: BLUE },
            { type: 'point', at: [2.4, 0.5], label: 'l = 13' },
            { type: 'point', at: [2, -5.6], label: 'r = 5' },
            { type: 'point', at: [0, 0], label: 'h' },
          ],
        },
        {
          say: r`Hisobni yozamiz. Balandlik: yuz oltmish to'qqizdan yigirma beshni ayiramiz — yuz qirq to'rt, ildizi o'n ikki. Silindrda esa o'q kesimi to'g'ri to'rtburchak: tomonlari diametr va balandlik. Kvadrat bo'lsa, diametr balandlikka teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Konus: $h = \sqrt{169 - 25} = 12$`, color: BLUE },
            {
              type: 'write',
              text: r`$V = \frac{1}{3}\pi \cdot 25 \cdot 12 = 100\pi$`,
              color: GREEN,
            },
            { type: 'write', text: r`$S_{yon} = \pi \cdot 5 \cdot 13 = 65\pi$`, color: GREEN },
            { type: 'write', text: r`Silindr: kesim $8 \times 8$ $\Rightarrow r = 4$, $h = 8$` },
            { type: 'write', text: r`$V = \pi \cdot 16 \cdot 8 = 128\pi$`, color: GREEN },
          ],
        },
        {
          say: r`Shar: hajm to'rtdan uch pi er kub, sirt to'rt pi er kvadrat. Imtihonda ko'pincha hajmdan radiusni topib, sirtni so'rashadi. Masalan, hajm o'ttiz olti pi bo'lsa, er kub yigirma yetti, er uch. Qani, keyingisini o'zingiz yeching.`,
          board: [
            { type: 'formula', latex: r`V = \frac{4}{3}\pi R^3, \qquad S = 4\pi R^2` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$V = 36\pi \Rightarrow R^3 = 27 \Rightarrow R = 3$` },
          ],
          check: {
            question: r`Shar hajmi $288\pi$ ga teng. Uning sirti yuzini toping.`,
            choices: [r`$144\pi$`, r`$36\pi$`, r`$72\pi$`, r`$216\pi$`],
            answerIndex: 0,
            explanation: r`$\frac{4}{3}\pi R^3 = 288\pi \Rightarrow R^3 = 216$, $R = 6$. $S = 4\pi \cdot 36 = 144\pi$.`,
          },
        },
      ],
    },
    /* 5. angles — to'g'ri chiziq va tekislik */
    {
      materialLatex: r`\begin{definition}
Tekislikka og'ma bo'lgan to'g'ri chiziq va tekislik orasidagi burchak — og'ma va uning shu tekislikdagi \textbf{proyeksiyasi} orasidagi burchak.
\end{definition}
\begin{rule}
Tekislikdan tashqaridagi $M$ nuqtadan $MH$ perpendikulyar va $MA$ og'ma o'tkazilsa, $HA$ — proyeksiya, $MHA$ uchburchakda $\angle H = 90^\circ$:
\[ MA^2 = MH^2 + HA^2, \qquad \sin\varphi = \frac{MH}{MA}. \]
\end{rule}
\begin{example}
Kubning $B_1D$ diagonali va asos tekisligi orasidagi burchakni toping.
\end{example}
\begin{solution}
$B_1B \perp (ABC)$, shuning uchun $BD$ — $B_1D$ ning proyeksiyasi. $B_1B = a$, $BD = a\sqrt{2}$: $\operatorname{tg}\varphi = \frac{a}{a\sqrt{2}} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}$.
\end{solution}`,
      steps: [
        {
          say: r`To'rtinchi tur — to'g'ri chiziq va tekislik orasidagi burchak. Nuqtadan tekislikka perpendikulyar va og'ma tushiramiz. Ularning asoslarini tutashtiruvchi kesma — proyeksiya. Burchak aynan og'ma va proyeksiya orasida. Masalan, og'ma o'n, proyeksiya sakkiz bo'lsa, masofa olti.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -5],
                [4, -5],
                [7, -1],
                [-3, -1],
              ],
            },
            { type: 'line', from: [-1, 5], to: [-1, -3], color: RED },
            { type: 'line', from: [-1, 5], to: [4, -3], color: BLUE },
            { type: 'line', from: [-1, -3], to: [4, -3], color: GREEN },
            { type: 'point', at: [-1, 5], label: 'M' },
            { type: 'point', at: [-1, -3], label: 'H' },
            { type: 'point', at: [4, -3], label: 'A' },
            { type: 'angle', vertex: [4, -3], a: [-1, -3], b: [-1, 5] },
            { type: 'write', text: r`$MA = 10$, $HA = 8 \Rightarrow MH = 6$`, color: BLUE },
          ],
        },
        {
          say: r`Endi kub. $B_1D$ diagonal va asos orasidagi burchak qancha? $B_1B$ qirra asosga perpendikulyar, demak $BD$ — proyeksiya. Uchburchakda bir katet qirra $a$, ikkinchisi asos diagonali $a\sqrt{2}$. Tangens — birni ildiz ikkiga bo'lish.`,
          board: [
            { type: 'newPage' },
            ...box(['A₁', 'B₁', 'C₁', 'D₁']),
            { type: 'line', from: [1, 1], to: [-2, -2.5], color: RED },
            { type: 'line', from: [1, -5], to: [-2, -2.5], color: BLUE },
            { type: 'line', from: [1, -5], to: [1, 1], color: GREEN },
            { type: 'angle', vertex: [-2, -2.5], a: [1, -5], b: [1, 1] },
          ],
        },
        {
          say: r`Natijani yozamiz: $\operatorname{tg}\varphi = \frac{a}{a\sqrt{2}} = \frac{\sqrt{2}}{2}$. Imtihonda javob ko'pincha shu ko'rinishda yoki $\operatorname{arctg}$ orqali beriladi. Endi tez savol: og'ma o'n, tekislik bilan o'ttiz gradusli burchak hosil qiladi. Nuqtadan tekislikkacha masofa qancha?`,
          board: [
            { type: 'write', text: r`$B_1B = a$, $\ BD = a\sqrt{2}$`, color: BLUE },
            {
              type: 'write',
              text: r`$\operatorname{tg}\varphi = \frac{a}{a\sqrt{2}} = \frac{\sqrt{2}}{2}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Uzunligi $10$ bo'lgan og'ma tekislik bilan $30^\circ$ li burchak hosil qiladi. Og'ma uchidan tekislikkacha masofa nechaga teng?`,
            choices: ['$5$', r`$5\sqrt{3}$`, '$10$', r`$10\sqrt{3}$`],
            answerIndex: 0,
            explanation: r`Masofa — perpendikulyar, $30^\circ$ ga qarshi yotgan katet: $10 \cdot \sin 30^\circ = 5$. $5\sqrt{3}$ — bu proyeksiya.`,
          },
        },
      ],
    },
    /* 6. examples — imtihon darajasi */
    {
      materialLatex: r`\begin{example}[ochiq topshiriq]
To'g'ri prizmaning asosi katetlari $6$ va $8$ bo'lgan to'g'ri burchakli uchburchak, balandligi $10$. Prizmaning hajmi va to'la sirtini toping.
\end{example}
\begin{solution}
Gipotenuza $\sqrt{36 + 64} = 10$. $S_{asos} = \frac{1}{2} \cdot 6 \cdot 8 = 24$, $V = 24 \cdot 10 = 240$. $S_{yon} = P \cdot h = (6 + 8 + 10) \cdot 10 = 240$, $S_{to'la} = 240 + 2 \cdot 24 = 288$.
\end{solution}
\begin{example}
Konus shaklidagi voronka (uchi pastda) balandligining yarmigacha suv bilan to'ldirilgan. Suv voronka hajmining qancha qismini egallaydi?
\end{example}
\begin{solution}
Suv ham konus, u voronkaga o'xshash, o'xshashlik koeffitsiyenti $k = \frac{1}{2}$. Hajmlar nisbati $k^3 = \frac{1}{8}$.
\end{solution}
\begin{example}
Qirrasi $6$ bo'lgan kubga shar ichki chizilgan. Shar hajmini va uning kub hajmiga nisbatini toping.
\end{example}
\begin{solution}
$R = \frac{a}{2} = 3$, $V_{shar} = \frac{4}{3}\pi \cdot 27 = 36\pi$, $V_{kub} = 216$, nisbat $\frac{36\pi}{216} = \frac{\pi}{6} \approx 0{,}52$.
\end{solution}`,
      steps: [
        {
          say: r`Endi imtihon darajasi. Ochiq topshiriq: to'g'ri prizma, asosi katetlari olti va sakkiz bo'lgan uchburchak, balandligi o'n. Avval asosni to'liq tiklaymiz: gipotenuza o'n, yuzi yigirma to'rt. Hajm — yuz marta balandlik: ikki yuz qirq.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [1, -5],
                [-5, -1],
              ],
              labels: ['C', 'B', 'A'],
            },
            {
              type: 'polygon',
              points: [
                [-5, 1],
                [1, 1],
                [-5, 5],
              ],
              labels: ['C₁', 'B₁', 'A₁'],
            },
            { type: 'line', from: [-5, -5], to: [-5, 1] },
            { type: 'line', from: [1, -5], to: [1, 1] },
            { type: 'line', from: [-5, -1], to: [-5, 5] },
            { type: 'write', text: r`Katetlar $6$, $8$; $h = 10$`, color: BLUE },
            { type: 'write', text: r`$c = \sqrt{36 + 64} = 10$, $\ S_{asos} = 24$` },
            { type: 'write', text: r`$V = 24 \cdot 10 = 240$`, color: GREEN },
          ],
        },
        {
          say: r`To'la sirt: yon sirt — perimetr marta balandlik, ya'ni yigirma to'rt marta o'n. Unga ikkita asosni qo'shamiz — ikkita, bitta emas! Jami ikki yuz sakson sakkiz. Ochiq topshiriqda shu qadamni yozib qo'yish xatodan saqlaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S_{yon} = (6 + 8 + 10) \cdot 10 = 240$` },
            { type: 'write', text: r`$S_{to'la} = 240 + 2 \cdot 24 = 288$`, color: GREEN },
            { type: 'write', text: 'Ikkita asos!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi chiroyli tuzoq. Voronka balandligining yarmigacha suv quyildi. Ko'pchilik «yarmi» deb javob beradi. Lekin suv ham konus — u voronkaga o'xshash, o'lchamlari ikki marta kichik. Hajm esa o'lcham kubiga proporsional!`,
          board: [
            { type: 'newPage' },
            oval(0, 5, 4, 1.2),
            { type: 'line', from: [0, -5], to: [-4, 5] },
            { type: 'line', from: [0, -5], to: [4, 5] },
            oval(0, 0, 2, 0.6),
            {
              type: 'write',
              text: r`$k = \frac{1}{2} \Rightarrow \frac{V_{suv}}{V} = k^3 = \frac{1}{8}$`,
              color: GREEN,
            },
          ],
          check: {
            question:
              "Konus shaklidagi voronka (uchi pastda) balandligining yarmigacha suv bilan to'ldirilgan. Suv voronka hajmining qancha qismini egallaydi?",
            choices: [r`$\frac{1}{8}$`, r`$\frac{1}{2}$`, r`$\frac{1}{4}$`, r`$\frac{7}{8}$`],
            answerIndex: 0,
            explanation: r`Suv konusi voronkaga o'xshash, $k = \frac{1}{2}$, hajmlar nisbati $k^3 = \frac{1}{8}$. $\frac{1}{4} = k^2$ — yuzalar nisbati.`,
          },
        },
        {
          say: r`Oxirgisi: qirrasi olti bo'lgan kubga ichki chizilgan shar. Shar kubning har bir yog'iga tegadi, shuning uchun diametri qirraga teng, radius uch. Hajmi o'ttiz olti pi, kub hajmi ikki yuz o'n olti. Nisbat pi oltidan bir — taxminan yarmi, bu mantiqan to'g'ri.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2R = a = 6 \Rightarrow R = 3$`, color: BLUE },
            { type: 'write', text: r`$V_{shar} = \frac{4}{3}\pi \cdot 27 = 36\pi$` },
            {
              type: 'write',
              text: r`$\frac{V_{shar}}{V_{kub}} = \frac{36\pi}{216} = \frac{\pi}{6} \approx 0{,}52$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-tuzoq]
Piramida yoki konus hajmida $\frac{1}{3}$ ni unutish. Variantlar orasida odatda $3$ marta katta javob ham bo'ladi: bu prizma (silindr) hajmi.
\end{remark}
\begin{remark}[2-tuzoq]
Hajmda balandlik o'rniga apofema yoki yasovchini olish. Tomoni $8$, balandligi $3$ bo'lgan piramidada $\frac{1}{3} \cdot 64 \cdot 5 = \frac{320}{3}$ — xato; to'g'risi $\frac{1}{3} \cdot 64 \cdot 3 = 64$.
\end{remark}
\begin{remark}[3-tuzoq]
Diametr berilganda uni radius deb olish; o'xshash jismlarda sirtni $k$ marta yoki hajmni $k^2$ marta deb hisoblash. To'g'ri: chiziqli o'lchamlar $k$ marta o'zgarsa, sirt $k^2$, hajm $k^3$ marta o'zgaradi.
\end{remark}`,
      steps: [
        {
          say: r`Endi tuzoqlar. Birinchisi — uchdan birni unutish. Imtihonda variantlar orasida deyarli doim uch marta katta javob turadi — bu aynan prizma yoki silindr hajmi. Piramida yoki konusni ko'rsangiz, birinchi navbatda uchdan birni yozing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Konus: $V = \pi r^2 h$ — xato!`, color: RED },
            { type: 'write', text: r`$V = \frac{1}{3}\pi r^2 h$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi tuzoq — hajmga apofemani qo'yish. Tomoni sakkiz, balandligi uch bo'lgan piramidada apofema besh. Agar beshni qo'ysak, uch yuz yigirmadan uch chiqadi — bu xato. Hajmda faqat asosga perpendikulyar balandlik qatnashadi.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{3} \cdot 64 \cdot 5 = \frac{320}{3}$ — apofema, xato`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{1}{3} \cdot 64 \cdot 3 = 64$ — balandlik ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Uchinchi tuzoq — o'xshashlik. Radius ikki marta oshsa, sirt to'rt marta, hajm sakkiz marta oshadi. Shuningdek, masalada «diametri o'n» deyilsa, radius besh — buni sharti ostiga yozib qo'ying. Xo'sh, radius uch marta oshsa, hajm-chi?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`O'lcham $\times k$: sirt $\times k^2$, hajm $\times k^3$`,
              color: RED,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$d = 10 \Rightarrow r = 5$ (radius emas!)` },
          ],
          check: {
            question: 'Shar radiusi $3$ marta oshirildi. Uning hajmi necha marta ortadi?',
            choices: ['$27$', '$9$', '$3$', '$6$'],
            answerIndex: 0,
            explanation: r`$V = \frac{4}{3}\pi R^3$: $R \to 3R$ da $V \to 3^3 V = 27V$. $9$ — sirt necha marta ortishi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Har bir masalada jism ichidagi to'g'ri burchakli uchburchakni toping: $d^2 = a^2 + b^2 + c^2$, $m^2 = h^2 + \left(\frac{a}{2}\right)^2$, $l^2 = r^2 + h^2$.
\item $V = S h$ (prizma, silindr), $V = \frac{1}{3} S h$ (piramida, konus), $V = \frac{4}{3}\pi R^3$ (shar).
\item O'xshash jismlar: sirt $k^2$, hajm $k^3$ marta.
\item Burchak — og'ma va uning proyeksiyasi orasida.
\end{itemize}
\textbf{Keyingi mashqlar:} kubdagi burchaklar va masofalar, kesik konus va kesik piramida, kombinatsiyalar (sharga ichki chizilgan kub, konusga ichki chizilgan shar).`,
      steps: [
        {
          say: r`Xulosa qilamiz. Stereometriyaning sirri — jism ichidagi to'g'ri burchakli uchburchak. Hajmlarda prizma va silindr — asos marta balandlik, piramida va konus — uning uchdan biri. O'xshash jismlarda sirt kvadrat, hajm kub bilan o'zgaradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: "1) Ichidagi to'g'ri burchakli uchburchak" },
            {
              type: 'write',
              text: r`2) $V = S h$; $\ V = \frac{1}{3} S h$; $\ V = \frac{4}{3}\pi R^3$`,
            },
            { type: 'write', text: r`3) Sirt $\times k^2$, hajm $\times k^3$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keyingi mashqlar: kubdagi burchak va masofalar, kesik konus va kesik piramida, jismlar kombinatsiyasi — masalan, sharga ichki chizilgan kub. Har bir masalada avval chizma chizing va to'g'ri burchakli uchburchakni bo'yab qo'ying. Omad!`,
          board: [
            { type: 'write', text: 'Mashq qiling:', color: GREEN },
            { type: 'write', text: '1) Kubdagi burchak va masofalar' },
            { type: 'write', text: '2) Kesik konus, kesik piramida' },
            { type: 'write', text: '3) Ichki va tashqi chizilgan jismlar' },
          ],
        },
      ],
    },
  ],
};
