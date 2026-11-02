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
/** Asos aylanasi: old yarmi ko'rinadi (diametr bilan yopiladi), orqa yarmi — kulrang (ko'rinmas). */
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

/** 11-sinf. Jismlar: ko'pyoqlar, aylanma jismlar, hajm va sirt yuzi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s3',
  locale: 'uz',
  grade: 11,
  plan: {
    title: 'Jismlar: prizma, piramida, silindr, konus, shar',
    objectives: [
      "Prizma, piramida, silindr, konus va sharning elementlarini (balandlik, apofema, yasovchi, o'q kesimi) ko'rsata oladi",
      "Jism ichidagi to'g'ri burchakli uchburchakni topib, kerakli elementni Pifagor teoremasi bilan hisoblay oladi",
      "Yon sirt va to'la sirt formulalarini qo'llay oladi",
      'Prizma, silindr, piramida, konus va shar hajmini hisoblay oladi',
      'Milliy sertifikat darajasidagi stereometrik masalalarni yecha oladi',
    ],
    prerequisites: [
      'Pifagor teoremasi',
      "Ko'pburchaklar yuzi, doira yuzi va aylana uzunligi",
      "Fazoda to'g'ri chiziq va tekislikning perpendikulyarligi",
    ],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: planimetriya formulalari',
        goal: 'Stereometriyada kerak bo‘ladigan yuz va uzunlik formulalarini yangilash',
        keyPoints: [
          'Kvadrat a^2, to‘g‘ri to‘rtburchak ab, uchburchak (1/2)ah',
          'Doira yuzi πr^2, aylana uzunligi 2πr',
          'Pifagor teoremasi c^2 = a^2 + b^2',
        ],
        exampleIdeas: ['r = 3: S = 9π, C = 6π'],
      },
      {
        id: 'prism',
        kind: 'define',
        title: 'Prizma va parallelepiped',
        goal: "Prizma ta'rifi, to'g'ri prizmaning yon sirti, parallelepiped diagonali",
        keyPoints: [
          "Prizma: ikki asosi teng va parallel ko'pburchaklar, yon yoqlari parallelogrammlar",
          "To'g'ri prizma: S_yon = P_asos · h",
          'd^2 = a^2 + b^2 + c^2, kub diagonali a√3',
        ],
        exampleIdeas: ['2, 3, 6 → d = 7'],
      },
      {
        id: 'pyramid',
        kind: 'define',
        title: 'Muntazam piramida',
        goal: 'Piramida elementlari va asosiy to‘g‘ri burchakli uchburchaklar',
        keyPoints: [
          'Muntazam piramida: asosi muntazam, uchi asos markaziga proyeksiyalanadi',
          'Apofema m: m^2 = h^2 + (a/2)^2',
          'S_yon = (1/2) P_asos · m, S = S_yon + S_asos',
        ],
        exampleIdeas: ['a = 6, h = 4: m = 5, S_yon = 60, S = 96', 'a = 8, h = 3: m = 5'],
      },
      {
        id: 'revolution',
        kind: 'define',
        title: 'Aylanma jismlar: silindr, konus, shar',
        goal: 'Aylanma jismlarning hosil bo‘lishi, elementlari va sirt formulalari',
        keyPoints: [
          "Silindr: to'g'ri to'rtburchak aylanishi, S_yon = 2πrh, S = 2πr(r + h)",
          "Konus: to'g'ri burchakli uchburchak aylanishi, l^2 = r^2 + h^2, S_yon = πrl",
          'Sfera: S = 4πR^2; kesim radiusi ρ = √(R^2 − d^2)',
        ],
        exampleIdeas: ['r = 3, h = 4: l = 5, S = 24π', 'kesim 9π, d = 4: R = 5, S = 100π'],
      },
      {
        id: 'volumes',
        kind: 'theorem',
        title: 'Hajm formulalari',
        goal: 'Prizma va silindr, piramida va konus, shar hajmlari; 1/3 ko‘paytuvchining ma’nosi',
        keyPoints: [
          'V = S_asos · h (prizma, silindr)',
          'V = (1/3) S_asos · h (piramida, konus)',
          'V = (4/3)πR^3 (shar)',
        ],
        exampleIdeas: ['konus r = 3, h = 4: V = 12π', 'kub uchta teng piramidaga bo‘linadi'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Masala yechish usuli',
        goal: "Kerakli elementni jism ichidagi to'g'ri burchakli uchburchakdan topish",
        keyPoints: [
          'Formulada qaysi element yetishmasligini aniqlash',
          "Shu elementni o'z ichiga olgan to'g'ri burchakli uchburchakni topish",
          'Pifagor teoremasi, so‘ng formula',
        ],
        exampleIdeas: ['a = 4, l = 6: h^2 = l^2 − a^2/2 = 28, V = 32√7/3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: kub → silindr o‘q kesimi → shar kesimi → suv ko‘tarilishi',
        keyPoints: [
          'Kub diagonali bo‘yicha hajm va sirt',
          "O'q kesimi kvadrat bo'lgan silindr",
          'Shar kesimi bo‘yicha sirt va hajm',
          'Botirilgan jism hajmi = ko‘tarilgan suv hajmi',
        ],
        exampleIdeas: [
          'kub d = 6√3: a = 6, V = 216, S = 216',
          'silindr, o‘q kesimi 6 × 6: V = 54π, S = 54π',
          'R = 5: S = 100π, V = 500π/3',
          'idish R = 6, shar r = 3: Δh = 1',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Imtihonda ko'p uchraydigan xatolarni ko'rish",
        keyPoints: [
          'Konus yon sirtida yasovchi o‘rniga balandlik olish: πrh',
          'Piramida va konus hajmida 1/3 ni unutish',
          'Apofema o‘rniga piramida balandligini olish',
          'Sfera yuzini πR^2 deb olish',
        ],
        exampleIdeas: [
          'r = 3, h = 4: πrh = 12π ✗, πrl = 15π ✓',
          'a = 6, h = 4: S_yon = 60, 48 emas',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalar tizimini jamlash',
        keyPoints: [
          "Stereometrik masalada avval jism ichidagi to'g'ri burchakli uchburchakni topamiz: balandlik, apofema, yasovchi, radius va qirralar Pifagor teoremasi bilan bog'langan.",
          'Prizma va silindr hajmi V = S_asos · h, piramida va konus hajmi esa uch marta kichik: V = (1/3) S_asos · h, shar hajmi V = (4/3)πR^3.',
          "Yon sirt: to'g'ri prizmada P·h, muntazam piramidada (1/2)P·m, silindrda 2πrh, konusda πrl, sfera yuzi esa 4πR^2.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Stereometriyada jismning sirti tekis figuralardan iborat, shuning uchun planimetriya formulalari kerak bo'ladi:
\begin{itemize}
\item kvadrat: $S = a^2$; to'g'ri to'rtburchak: $S = ab$; uchburchak: $S = \frac{1}{2} a h_a$;
\item muntazam uchburchak: $S = \frac{a^2\sqrt{3}}{4}$; kvadrat diagonali: $a\sqrt{2}$;
\item doira: $S = \pi r^2$; aylana uzunligi: $C = 2\pi r$;
\item Pifagor teoremasi: $c^2 = a^2 + b^2$.
\end{itemize}`,
      steps: [
        {
          say: r`Salom! Bugun fazoviy jismlar — prizma, piramida, silindr, konus va shar bilan ishlaymiz. Har bir jismning sirti tekis figuralardan tuzilgan, shuning uchun avval planimetriya formulalarini eslaymiz. Ayniqsa Pifagor teoremasi bugun eng ko'p ishlatiladi.`,
          board: [
            { type: 'write', text: 'Planimetriya', color: BLUE },
            {
              type: 'write',
              text: r`$S_{kv} = a^2$, $\ S_{\triangle} = \frac{1}{2}ah$, $\ d_{kv} = a\sqrt{2}$`,
            },
            { type: 'write', text: r`$S_{doira} = \pi r^2$, $\ C = 2\pi r$` },
            { type: 'formula', latex: r`c^2 = a^2 + b^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Kichik mashq. Radiusi uch bo'lgan doiraning yuzi qancha? Radiusni kvadratga ko'tarib, pi ga ko'paytiramiz. Aylana uzunligi bilan adashtirmang: u ikki pi er, ya'ni olti pi.`,
          board: [{ type: 'write', text: r`$r = 3$: $\ S = \ ?$, $\ C = \ ?$`, color: RED }],
          check: {
            question: r`Radiusi $3$ bo'lgan doiraning yuzi qancha?`,
            choices: [r`$9\pi$`, r`$6\pi$`, r`$3\pi$`, r`$18\pi$`],
            answerIndex: 0,
            explanation: r`$S = \pi r^2 = 9\pi$; $6\pi$ — bu aylana uzunligi $2\pi r$.`,
          },
        },
      ],
    },
    /* 2. prism */
    {
      materialLatex: r`\begin{definition}
Ikki yog'i (asoslari) parallel tekisliklarda yotgan teng ko'pburchaklar, qolgan yoqlari (yon yoqlari) esa parallelogrammlar bo'lgan ko'pyoq \textbf{prizma} deyiladi. Yon qirralari asosga perpendikulyar bo'lsa, prizma \textbf{to'g'ri} deyiladi; asosi muntazam ko'pburchak bo'lgan to'g'ri prizma — \textbf{muntazam} prizma.
\end{definition}
To'g'ri prizmaning yon yoqlari — balandligi $h$ bo'lgan to'g'ri to'rtburchaklar, shuning uchun
\[ S_{yon} = P_{asos} \cdot h, \qquad S_{\text{to'la}} = S_{yon} + 2S_{asos}. \]
\begin{theorem}
O'lchamlari $a$, $b$, $c$ bo'lgan to'g'ri burchakli parallelepiped diagonali $d^2 = a^2 + b^2 + c^2$. Kub uchun $d = a\sqrt{3}$.
\end{theorem}
\begin{proof}
$ABCDA_1B_1C_1D_1$ da asos diagonali $AC^2 = a^2 + b^2$. $CC_1 \perp (ABC)$, demak $\triangle ACC_1$ — to'g'ri burchakli: $AC_1^2 = AC^2 + CC_1^2 = a^2 + b^2 + c^2$.
\end{proof}`,
      steps: [
        {
          say: r`Prizmadan boshlaymiz. Prizmaning ikki asosi — parallel tekisliklarda yotgan teng ko'pburchaklar, yon yoqlari esa parallelogrammlar. Rasmda to'g'ri burchakli parallelepiped: qarang, ko'rinmaydigan qirralarni kulrang chizdik — stereometriyada shtrix chiziq o'rniga shunday qilamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$ABCDA_1B_1C_1D_1$ — parallelepiped`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [1, -5],
                [1, 1],
                [-5, 1],
              ],
              labels: ['A', 'B', 'B₁', 'A₁'],
            },
            {
              type: 'polygon',
              points: [
                [-5, 1],
                [1, 1],
                [4, 3.5],
                [-2, 3.5],
              ],
              labels: ['', '', 'C₁', 'D₁'],
            },
            {
              type: 'polygon',
              points: [
                [1, -5],
                [4, -2.5],
                [4, 3.5],
                [1, 1],
              ],
              labels: ['', 'C', '', ''],
            },
            { type: 'line', from: [-5, -5], to: [-2, -2.5], color: GRAY },
            { type: 'line', from: [-2, -2.5], to: [4, -2.5], color: GRAY },
            { type: 'line', from: [-2, -2.5], to: [-2, 3.5], color: GRAY },
            { type: 'point', at: [-2, -2.5], label: 'D' },
          ],
        },
        {
          say: r`To'g'ri prizmada yon yoqlar to'g'ri to'rtburchaklar, ularning balandligi prizma balandligiga teng. Hammasini yonma-yon qo'ysak, bitta katta to'g'ri to'rtburchak hosil bo'ladi: uzunligi asos perimetri, eni $h$. Demak yon sirt perimetrning balandlikka ko'paytmasi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`S_{yon} = P_{asos} \cdot h` },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`S_{\text{to'la}} = S_{yon} + 2S_{asos}` },
          ],
        },
        {
          say: r`Endi diagonal. Avval asos diagonali $AC$: Pifagor bo'yicha $a^2 + b^2$. $CC_1$ qirra asosga perpendikulyar, shuning uchun $ACC_1$ uchburchak to'g'ri burchakli. Yana Pifagor: $AC_1^2 = a^2 + b^2 + c^2$. Kubda bu $a\sqrt{3}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$AC^2 = a^2 + b^2$, $\ CC_1 \perp (ABC)$` },
            { type: 'formula', latex: r`d^2 = a^2 + b^2 + c^2` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Kub: $d = a\sqrt{3}$`, color: GREEN },
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [1, -5],
                [1, 1],
                [-5, 1],
              ],
              labels: ['A', 'B', '', ''],
            },
            {
              type: 'polygon',
              points: [
                [-5, 1],
                [1, 1],
                [4, 3.5],
                [-2, 3.5],
              ],
              labels: ['', '', 'C₁', ''],
            },
            {
              type: 'polygon',
              points: [
                [1, -5],
                [4, -2.5],
                [4, 3.5],
                [1, 1],
              ],
              labels: ['', 'C', '', ''],
            },
            { type: 'line', from: [-5, -5], to: [-2, -2.5], color: GRAY },
            { type: 'line', from: [-2, -2.5], to: [4, -2.5], color: GRAY },
            { type: 'line', from: [-2, -2.5], to: [-2, 3.5], color: GRAY },
            { type: 'line', from: [-5, -5], to: [4, -2.5], color: BLUE },
            { type: 'line', from: [-5, -5], to: [4, 3.5], color: RED },
          ],
          check: {
            question: r`O'lchamlari $2$, $3$ va $6$ bo'lgan to'g'ri burchakli parallelepiped diagonalini toping.`,
            choices: ['$7$', '$11$', r`$\sqrt{13}$`, '$6$'],
            answerIndex: 0,
            explanation: r`$d^2 = 4 + 9 + 36 = 49$, $d = 7$.`,
          },
        },
      ],
    },
    /* 3. pyramid */
    {
      materialLatex: r`\begin{definition}
Asosi muntazam ko'pburchak bo'lib, uchi asos markaziga proyeksiyalanadigan piramida \textbf{muntazam piramida} deyiladi. Yon yoqning uchidan tushirilgan balandligi \textbf{apofema} ($m$) deyiladi.
\end{definition}
Muntazam to'rtburchakli piramida $SABCD$ da ($O$ — asos markazi, $M$ — $AB$ ning o'rtasi, $SO = h$, $SA = l$) uchta to'g'ri burchakli uchburchak bor:
\[ \triangle SOM:\ m^2 = h^2 + \left(\frac{a}{2}\right)^2, \qquad \triangle SMA:\ l^2 = m^2 + \left(\frac{a}{2}\right)^2, \qquad \triangle SOA:\ l^2 = h^2 + \frac{a^2}{2}. \]
\begin{rule}
\[ S_{yon} = \frac{1}{2} P_{asos} \cdot m, \qquad S_{\text{to'la}} = S_{yon} + S_{asos}. \]
\end{rule}
\begin{example}
$a = 6$, $h = 4$: $m = \sqrt{16 + 9} = 5$, $S_{yon} = \frac{1}{2} \cdot 24 \cdot 5 = 60$, $S = 60 + 36 = 96$.
\end{example}`,
      steps: [
        {
          say: r`Endi muntazam piramida. Asosi — kvadrat, uchi $S$ asos markazi $O$ ga proyeksiyalanadi, $SO$ — balandlik. Yon yoqning balandligi $SM$ esa apofema deyiladi. Qizil — balandlik, yashil — apofema. Ularni hech qachon adashtirmang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$SO = h$ — balandlik`, color: RED },
            { type: 'write', text: r`$SM = m$ — apofema`, color: GREEN },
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
          say: r`Piramidaning ichida uchta to'g'ri burchakli uchburchak yashiringan. $SOM$ dan apofema: balandlik kvadrati qo'shuv yarim tomon kvadrati. $SMA$ dan yon qirra. $SOA$ dan ham yon qirra, faqat bu yerda $OA$ — diagonalning yarmi, $OA^2 = \frac{a^2}{2}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\triangle SOM$: $\ m^2 = h^2 + \left(\frac{a}{2}\right)^2$` },
            { type: 'write', text: r`$\triangle SMA$: $\ l^2 = m^2 + \left(\frac{a}{2}\right)^2$` },
            { type: 'write', text: r`$\triangle SOA$: $\ l^2 = h^2 + \frac{a^2}{2}$` },
            { type: 'formula', latex: r`S_{yon} = \frac{1}{2} P_{asos} \cdot m` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Muntazam to'rtburchakli piramidaning asos tomoni $8$, balandligi $3$. Apofemani toping.`,
            choices: ['$5$', r`$\sqrt{73}$`, '$4$', '$7$'],
            answerIndex: 0,
            explanation: r`$m^2 = h^2 + \left(\frac{a}{2}\right)^2 = 9 + 16 = 25$, $m = 5$.`,
          },
        },
        {
          say: r`Misol: asos tomoni olti, balandligi to'rt. Apofema: to'qqiz qo'shuv o'n olti — yigirma besh, demak besh. Yon sirt — yarim perimetr apofemaga: o'n ikki karra besh, oltmish. To'la sirtga asos yuzi o'ttiz oltini qo'shamiz: to'qson olti.`,
          board: [
            { type: 'write', text: r`$a = 6$, $h = 4$: $\ m = \sqrt{16 + 9} = 5$`, color: BLUE },
            { type: 'write', text: r`$S_{yon} = \frac{1}{2} \cdot 24 \cdot 5 = 60$` },
            { type: 'write', text: r`$S = 60 + 36 = 96$`, color: GREEN },
          ],
        },
      ],
    },
    /* 4. revolution */
    {
      materialLatex: r`\begin{definition}
To'g'ri to'rtburchakni tomoni atrofida aylantirishdan \textbf{silindr}, to'g'ri burchakli uchburchakni kateti atrofida aylantirishdan \textbf{konus}, yarim doirani diametri atrofida aylantirishdan \textbf{shar} hosil bo'ladi.
\end{definition}
\begin{property}
\begin{itemize}
\item Silindr ($r$, $h$): o'q kesimi — $2r \times h$ to'g'ri to'rtburchak; $S_{yon} = 2\pi r h$, $S = 2\pi r(r + h)$.
\item Konus ($r$, $h$, yasovchi $l$): $l^2 = r^2 + h^2$; $S_{yon} = \pi r l$, $S = \pi r(r + l)$.
\item Sfera ($R$): $S = 4\pi R^2$. Markazdan $d$ masofadagi tekislik bilan kesim — radiusi $\rho = \sqrt{R^2 - d^2}$ bo'lgan doira.
\end{itemize}
\end{property}
\begin{remark}
Silindr yon sirti yoyilsa, tomonlari $2\pi r$ va $h$ bo'lgan to'g'ri to'rtburchak, konusniki — radiusi $l$ bo'lgan doiraviy sektor hosil bo'ladi.
\end{remark}
\begin{example}
Katetlari $3$ va $4$ bo'lgan uchburchak $4$ ga teng katet atrofida aylantirilsa: $r = 3$, $h = 4$, $l = 5$, $S = \pi \cdot 3(3 + 5) = 24\pi$.
\end{example}`,
      steps: [
        {
          say: r`Endi aylanma jismlar. To'g'ri to'rtburchakni tomoni atrofida aylantirsak, silindr hosil bo'ladi. Uning yon sirtini yoyib yuborsak, to'g'ri to'rtburchak chiqadi: bir tomoni aylana uzunligi $2\pi r$, ikkinchisi balandlik. Demak yon sirt $2\pi r h$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Silindr', color: BLUE },
            { type: 'formula', latex: r`S_{yon} = 2\pi r h, \quad S = 2\pi r(r + h)` },
            { type: 'box', color: RED },
            oval(0, 4, 4, 1.2),
            ...base(0, -5, 4, 1.2),
            { type: 'line', from: [-4, -5], to: [-4, 4] },
            { type: 'line', from: [4, -5], to: [4, 4] },
            { type: 'line', from: [0, -5], to: [4, -5], color: RED },
            { type: 'line', from: [0, -5], to: [0, 4], color: BLUE },
            { type: 'point', at: [2, -4.6], label: 'r' },
            { type: 'point', at: [0, -0.5], label: 'h' },
          ],
          check: {
            question: r`Radiusi $2$, balandligi $5$ bo'lgan silindrning to'la sirti qancha?`,
            choices: [r`$28\pi$`, r`$20\pi$`, r`$24\pi$`, r`$14\pi$`],
            answerIndex: 0,
            explanation: r`$S = 2\pi r(r + h) = 2\pi \cdot 2 \cdot 7 = 28\pi$.`,
          },
        },
        {
          say: r`To'g'ri burchakli uchburchakni kateti atrofida aylantirsak, konus hosil bo'ladi. Balandlik, radius va yasovchi to'g'ri burchakli uchburchak tashkil qiladi: $l^2 = r^2 + h^2$. Yon sirt formulasida esa balandlik emas, yasovchi turadi: $\pi r l$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Konus', color: BLUE },
            { type: 'write', text: r`$l^2 = r^2 + h^2$` },
            { type: 'formula', latex: r`S_{yon} = \pi r l, \quad S = \pi r(r + l)` },
            { type: 'box', color: RED },
            ...base(0, -5, 4, 1.2),
            { type: 'line', from: [-4, -5], to: [0, 4] },
            { type: 'line', from: [4, -5], to: [0, 4], color: GREEN },
            { type: 'line', from: [0, -5], to: [4, -5], color: RED },
            { type: 'line', from: [0, -5], to: [0, 4], color: BLUE },
            { type: 'point', at: [0, 4], label: 'S' },
            { type: 'point', at: [0, -5], label: 'O' },
            { type: 'point', at: [4, -5], label: 'A' },
          ],
        },
        {
          say: r`Misol: katetlari uch va to'rt bo'lgan uchburchakni to'rtga teng katet atrofida aylantiramiz. Radius uch, balandlik to'rt, yasovchi besh. To'la sirt $\pi \cdot 3 \cdot 8 = 24\pi$. Shar sirti esa $4\pi R^2$; shar kesimi doim doira, uning radiusi ham Pifagor bilan topiladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$r = 3$, $h = 4$, $l = 5$: $\ S = \pi \cdot 3 \cdot (3 + 5) = 24\pi$`,
              color: GREEN,
            },
            { type: 'formula', latex: r`S_{sfera} = 4\pi R^2, \quad \rho = \sqrt{R^2 - d^2}` },
            { type: 'box', color: RED },
            { type: 'circle', center: [0, -1], r: 5 },
            ...base(0, -1, 5, 1.5),
            oval(0, 3, 3, 0.8),
            { type: 'line', from: [0, -1], to: [0, 3], color: BLUE },
            { type: 'line', from: [0, 3], to: [3, 3], color: RED },
            { type: 'line', from: [0, -1], to: [3, 3], color: GREEN },
            { type: 'point', at: [0, -1], label: 'O' },
          ],
          check: {
            question: r`Shar markazidan $4$ masofadagi kesim yuzi $9\pi$. Sfera yuzini toping.`,
            choices: [r`$100\pi$`, r`$25\pi$`, r`$64\pi$`, r`$36\pi$`],
            answerIndex: 0,
            explanation: r`$\rho^2 = 9$, $R^2 = \rho^2 + d^2 = 9 + 16 = 25$, $S = 4\pi R^2 = 100\pi$.`,
          },
        },
      ],
    },
    /* 5. volumes (theorem) */
    {
      materialLatex: r`\begin{theorem}[hajm formulalari]
\begin{itemize}
\item Prizma va silindr: $V = S_{asos} \cdot h$; silindr: $V = \pi r^2 h$; to'g'ri burchakli parallelepiped: $V = abc$.
\item Piramida va konus: $V = \frac{1}{3} S_{asos} \cdot h$; konus: $V = \frac{1}{3}\pi r^2 h$.
\item Shar: $V = \frac{4}{3}\pi R^3$.
\end{itemize}
\end{theorem}
\begin{remark}
$\frac{1}{3}$ ko'paytuvchining ma'nosi: kubni markazidan uchlariga o'tkazilgan kesmalar bilan oltita teng piramidaga yoki bir uchidan chiqqan uchta teng piramidaga bo'lish mumkin. Asosi va balandligi bir xil bo'lgan piramida prizmadan, konus esa silindrdan roppa-rosa uch marta kichik.
\end{remark}
\begin{remark}
O'xshash jismlarda chiziqli o'lchamlar $k$ marta ortsa, sirt $k^2$, hajm $k^3$ marta ortadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi hajmlar. Prizma va silindr — "to'g'ri" jismlar: hajm asos yuzi karra balandlik. Silindr uchun asos — doira, demak $\pi r^2 h$. To'g'ri burchakli parallelepipedda esa uchta o'lchamning ko'paytmasi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`V_{prizma} = S_{asos} \cdot h, \quad V_{silindr} = \pi r^2 h`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`Parallelepiped: $V = abc$` },
          ],
        },
        {
          say: r`Uchli jismlar — piramida va konus — xuddi shunday asos va balandlikdagi prizma yoki silindrdan uch marta kichik. Rasmda silindr ichiga konus chizilgan: konusni suvga to'ldirib uch marta quysak, silindr to'ladi. Shar hajmi esa $\frac{4}{3}\pi R^3$.`,
          board: [
            {
              type: 'formula',
              latex: r`V_{piramida} = \frac{1}{3} S_{asos} h, \quad V_{konus} = \frac{1}{3}\pi r^2 h`,
            },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`V_{shar} = \frac{4}{3}\pi R^3` },
            oval(0, 4, 4, 1.2),
            ...base(0, -5, 4, 1.2),
            { type: 'line', from: [-4, -5], to: [-4, 4] },
            { type: 'line', from: [4, -5], to: [4, 4] },
            { type: 'line', from: [-4, -5], to: [0, 4], color: BLUE },
            { type: 'line', from: [4, -5], to: [0, 4], color: BLUE },
          ],
          check: {
            question: r`Radiusi $3$, balandligi $4$ bo'lgan konusning hajmi qancha?`,
            choices: [r`$12\pi$`, r`$36\pi$`, r`$15\pi$`, r`$48\pi$`],
            answerIndex: 0,
            explanation: r`$V = \frac{1}{3}\pi r^2 h = \frac{1}{3} \cdot 9\pi \cdot 4 = 12\pi$.`,
          },
        },
        {
          say: r`Yana bir foydali fakt — o'xshash jismlar. Barcha o'lchamlar $k$ marta ortsa, yuzlar $k^2$ marta, hajm esa $k^3$ marta ortadi. Masalan, kub qirrasi ikki marta ortsa, hajmi sakkiz marta ortadi. Shar radiusi ikki marta ortsa-chi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`O'lchamlar $\times k$:`, color: BLUE },
            { type: 'write', text: r`sirt $\times k^2$, hajm $\times k^3$`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`Kub: $a \to 2a$, $\ V \to 8V$` },
          ],
          check: {
            question: r`Shar radiusi $2$ marta oshirilsa, uning hajmi necha marta ortadi?`,
            choices: ['$8$', '$4$', '$2$', '$6$'],
            answerIndex: 0,
            explanation: r`$V = \frac{4}{3}\pi R^3$, $R \to 2R$ da $V$ $2^3 = 8$ marta ortadi.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item Kerakli formulani yozamiz va unda qaysi element noma'lumligini aniqlaymiz (ko'pincha $h$, $m$ yoki $l$).
\item Shu elementni va ma'lum elementlarni o'z ichiga olgan to'g'ri burchakli uchburchakni topamiz.
\item Pifagor teoremasidan noma'lumni topib, formulaga qo'yamiz.
\end{enumerate}
\end{rule}
\begin{example}
Muntazam to'rtburchakli piramidaning asos tomoni $4$, yon qirrasi $6$. Hajmini toping.
\end{example}
\begin{solution}
$V = \frac{1}{3} a^2 h$, noma'lum — $h$. $\triangle SOA$ da $OA = \frac{a\sqrt{2}}{2} = 2\sqrt{2}$, $h^2 = l^2 - OA^2 = 36 - 8 = 28$, $h = 2\sqrt{7}$.
\[ V = \frac{1}{3} \cdot 16 \cdot 2\sqrt{7} = \frac{32\sqrt{7}}{3}. \]
\end{solution}`,
      steps: [
        {
          say: r`Stereometrik masalalarning deyarli hammasi bitta usul bilan yechiladi. Avval formulani yozamiz va qaysi element yetishmasligini ko'ramiz. Keyin shu elementni o'z ichiga olgan to'g'ri burchakli uchburchakni izlaymiz. Pifagor — va formula tayyor.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) formula: nima yetishmaydi?', color: BLUE },
            { type: 'write', text: "2) to'g'ri burchakli uchburchakni topish", color: BLUE },
            { type: 'write', text: '3) Pifagor → formulaga qo‘yish', color: BLUE },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Misol: asos tomoni to'rt, yon qirrasi olti. Hajm uchun balandlik kerak. $SOA$ uchburchakda $OA$ — diagonalning yarmi, $2\sqrt{2}$. Balandlik kvadrati: o'ttiz olti minus sakkiz, yigirma sakkiz. Hajm: uchdan bir karra o'n olti karra $2\sqrt{7}$.`,
          board: [
            { type: 'write', text: r`$a = 4$, $l = 6$, $\ V = \frac{1}{3}a^2 h$, $\ h = \ ?$` },
            { type: 'write', text: r`$OA = \frac{a\sqrt{2}}{2} = 2\sqrt{2}$` },
            { type: 'write', text: r`$h^2 = 36 - 8 = 28$, $\ h = 2\sqrt{7}$` },
            {
              type: 'write',
              text: r`$V = \frac{1}{3} \cdot 16 \cdot 2\sqrt{7} = \frac{32\sqrt{7}}{3}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Konusning yasovchisi $13$, radiusi $5$. Uning hajmi qancha?`,
            choices: [r`$100\pi$`, r`$300\pi$`, r`$325\pi$`, r`$65\pi$`],
            answerIndex: 0,
            explanation: r`$h = \sqrt{169 - 25} = 12$, $V = \frac{1}{3}\pi \cdot 25 \cdot 12 = 100\pi$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Kubning diagonali $6\sqrt{3}$. Kubning hajmi va to'la sirtini toping.
\end{example}
\begin{solution}
$a\sqrt{3} = 6\sqrt{3}$, $a = 6$. $V = 6^3 = 216$, $S = 6a^2 = 216$.
\end{solution}
\begin{example}
Silindrning o'q kesimi tomoni $6$ bo'lgan kvadrat. Silindr hajmi va to'la sirtini toping.
\end{example}
\begin{solution}
$2r = 6$, $h = 6$, demak $r = 3$. $V = \pi \cdot 9 \cdot 6 = 54\pi$, $S = 2\pi \cdot 3 \cdot (3 + 6) = 54\pi$.
\end{solution}
\begin{example}
Shar markazidan $4$ masofada o'tkazilgan kesim yuzi $9\pi$. Shar hajmini toping.
\end{example}
\begin{solution}
$\rho = 3$, $R = \sqrt{9 + 16} = 5$, $V = \frac{4}{3}\pi \cdot 125 = \frac{500\pi}{3}$.
\end{solution}
\begin{example}[imtihon darajasi]
Radiusi $6$ sm bo'lgan silindrik idishdagi suvga radiusi $3$ sm bo'lgan shar to'liq botirildi. Suv sathi necha santimetrga ko'tariladi?
\end{example}
\begin{solution}
Ko'tarilgan suv hajmi shar hajmiga teng: $\pi R^2 \Delta h = \frac{4}{3}\pi r^3$, $36\pi\,\Delta h = 36\pi$, $\Delta h = 1$ sm.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: kub diagonali $6\sqrt{3}$. Kub diagonali $a\sqrt{3}$ ekanini bilamiz, demak qirra olti. Hajm — oltining kubi, 216. To'la sirt — oltita kvadrat, $6 \cdot 36 = 216$. Qiziq, son bir xil chiqdi!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $d = 6\sqrt{3}$: $\ a\sqrt{3} = 6\sqrt{3}$, $\ a = 6$`,
              color: BLUE,
            },
            { type: 'write', text: r`$V = 6^3 = 216$, $\quad S = 6 \cdot 36 = 216$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: silindrning o'q kesimi — tomoni olti bo'lgan kvadrat. O'q kesimining eni diametrga, bo'yi balandlikka teng. Demak radius uch, balandlik olti. Hajm $54\pi$, to'la sirt ham $54\pi$.`,
          board: [
            {
              type: 'write',
              text: r`2) O'q kesimi $6 \times 6$: $\ 2r = 6$, $h = 6$`,
              color: BLUE,
            },
            { type: 'write', text: r`$V = \pi \cdot 3^2 \cdot 6 = 54\pi$` },
            { type: 'write', text: r`$S = 2\pi \cdot 3 \cdot (3 + 6) = 54\pi$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: kesim yuzi $9\pi$, demak kesim radiusi uch. Markaz, kesim markazi va kesim aylanasidagi nuqta to'g'ri burchakli uchburchak hosil qiladi: R kvadrat to'qqiz qo'shuv o'n olti, ya'ni R besh. Hajm $\frac{500\pi}{3}$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\pi\rho^2 = 9\pi \Rightarrow \rho = 3$, $\ d = 4$`,
              color: BLUE,
            },
            { type: 'write', text: r`$R = \sqrt{9 + 16} = 5$` },
            {
              type: 'write',
              text: r`$V = \frac{4}{3}\pi \cdot 125 = \frac{500\pi}{3}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Asosi va balandligi bir xil bo'lgan silindrning hajmi $54\pi$. Konusning hajmi qancha?`,
            choices: [r`$18\pi$`, r`$27\pi$`, r`$54\pi$`, r`$162\pi$`],
            answerIndex: 0,
            explanation: r`Konus hajmi xuddi shunday silindrnikidan $3$ marta kichik: $54\pi : 3 = 18\pi$.`,
          },
        },
        {
          say: r`Endi imtihon darajasidagi amaliy masala. Radiusi olti santimetrli silindrik idishga radiusi uch santimetrli shar to'liq botirildi. Suv qancha ko'tariladi? Asosiy g'oya: shar siqib chiqargan suv hajmi shar hajmiga teng.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) Idish $R = 6$, shar $r = 3$, $\ \Delta h = \ ?$`,
              color: BLUE,
            },
            oval(0, 5, 5, 1.2),
            ...base(0, -6, 5, 1.2),
            { type: 'line', from: [-5, -6], to: [-5, 5] },
            { type: 'line', from: [5, -6], to: [5, 5] },
            { type: 'circle', center: [0, -3.5], r: 2.5 },
            { type: 'line', from: [-5, 0], to: [5, 0], color: GRAY },
            { type: 'line', from: [-5, 1.5], to: [5, 1.5], color: BLUE },
            { type: 'point', at: [5.5, 0.8], label: 'Δh' },
          ],
        },
        {
          say: r`Ko'tarilgan suv — radiusi olti, balandligi $\Delta h$ bo'lgan silindr, hajmi $36\pi\,\Delta h$. Shar hajmi: $\frac{4}{3}\pi \cdot 27 = 36\pi$. Tenglaymiz: $36\pi\,\Delta h = 36\pi$, demak suv bir santimetrga ko'tariladi.`,
          board: [
            { type: 'write', text: r`$\pi R^2 \Delta h = \frac{4}{3}\pi r^3$` },
            { type: 'write', text: r`$36\pi\,\Delta h = \frac{4}{3}\pi \cdot 27 = 36\pi$` },
            { type: 'write', text: r`$\Delta h = 1$ sm`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Xuddi shu idishga ($R = 6$) radiusi $3$ bo'lgan $2$ ta shar botirilsa, suv necha santimetrga ko'tariladi?`,
            choices: ['$2$', '$1$', '$4$', '$8$'],
            answerIndex: 0,
            explanation: r`$36\pi\,\Delta h = 2 \cdot 36\pi$, $\Delta h = 2$ sm.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Konus yon sirtini $\pi r h$ deb hisoblash. Formulada \emph{yasovchi} turadi: $S_{yon} = \pi r l$. Masalan, $r = 3$, $h = 4$ da $l = 5$, $S_{yon} = 15\pi$ ($12\pi$ emas).
\end{remark}
\begin{remark}[2-xato]
Piramida va konus hajmida $\frac{1}{3}$ ni unutish: $r = 3$, $h = 4$ konusda $V = 12\pi$, $36\pi$ — bu silindr hajmi.
\end{remark}
\begin{remark}[3-xato]
Piramida yon sirtida apofema o'rniga balandlik yoki yon qirrani olish. $a = 6$, $h = 4$ da $S_{yon} = \frac{1}{2} \cdot 24 \cdot 5 = 60$ ($\frac{1}{2} \cdot 24 \cdot 4 = 48$ emas).
\end{remark}
\begin{remark}[4-xato]
Sfera yuzini doira yuzi kabi $\pi R^2$ deb olish. To'g'risi: $S = 4\pi R^2$ — katta doira yuzidan to'rt marta katta.
\end{remark}`,
      steps: [
        {
          say: r`Tipik xatolar. Birinchisi — konus yon sirtida balandlikni olish. Radiusi uch, balandligi to'rt bo'lgan konus uchun $\pi r h = 12\pi$ deb yozishadi. Lekin formulada yasovchi turadi, u beshga teng: to'g'ri javob $15\pi$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S_{yon} = \pi r h = 12\pi$ ✗`, color: RED },
            { type: 'write', text: r`$l = 5$: $\ S_{yon} = \pi r l = 15\pi$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — uchli jismlarda uchdan birni unutish: konus hajmi $36\pi$ emas, $12\pi$. To'rtinchi xato ham shunga o'xshash: sfera yuzini $\pi R^2$ deb olish. Sfera yuzi katta doira yuzidan to'rt marta katta.`,
          board: [
            { type: 'write', text: r`$V_{konus} = \pi r^2 h = 36\pi$ ✗`, color: RED },
            { type: 'write', text: r`$V_{konus} = \frac{1}{3}\pi r^2 h = 12\pi$ ✓`, color: GREEN },
            { type: 'write', text: r`$S_{sfera} = 4\pi R^2$, $\ \pi R^2$ emas`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — piramidada apofema o'rniga balandlikni olish. Yon yoq uchburchagining balandligi — apofema, u piramida balandligidan doim katta. Sinab ko'ring: asos tomoni olti, balandligi to'rt bo'lgan piramidaning yon sirti qancha?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S_{yon} = \frac{1}{2} P \cdot h$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$S_{yon} = \frac{1}{2} P \cdot m$, $\ m > h$ ✓`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Muntazam to'rtburchakli piramidada $a = 6$, $h = 4$. Yon sirtini toping.`,
            choices: ['$60$', '$48$', '$96$', '$30$'],
            answerIndex: 0,
            explanation: r`$m = \sqrt{16 + 9} = 5$, $S_{yon} = \frac{1}{2} \cdot 24 \cdot 5 = 60$. $48$ — balandlik olingan xato javob.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Parallelepiped: $d^2 = a^2 + b^2 + c^2$; muntazam piramida: $m^2 = h^2 + \left(\frac{a}{2}\right)^2$; konus: $l^2 = r^2 + h^2$; shar kesimi: $\rho^2 = R^2 - d^2$.
\item Yon sirt: to'g'ri prizma $P h$, muntazam piramida $\frac{1}{2} P m$, silindr $2\pi r h$, konus $\pi r l$; sfera $4\pi R^2$.
\item Hajm: prizma, silindr $S h$; piramida, konus $\frac{1}{3} S h$; shar $\frac{4}{3}\pi R^3$.
\item O'xshashlik koeffitsiyenti $k$: sirt $k^2$, hajm $k^3$ marta o'zgaradi.
\end{itemize}`,
      steps: [
        {
          say: r`Xulosa qilamiz. Har bir jism ichida to'g'ri burchakli uchburchak bor: parallelepipedda diagonal, piramidada balandlik va apofema, konusda yasovchi, sharda kesim radiusi. Pifagor teoremasi — stereometriyaning asosiy asbobi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`V = S_{asos} h, \quad V = \frac{1}{3} S_{asos} h, \quad V = \frac{4}{3}\pi R^3`,
            },
            {
              type: 'write',
              text: r`$S_{yon}$: $Ph$, $\ \frac{1}{2}Pm$, $\ 2\pi r h$, $\ \pi r l$; $\ 4\pi R^2$`,
            },
          ],
        },
        {
          say: r`Hajm formulalarini juft-juft eslab qoling: prizma va silindr bir xil, piramida va konus ulardan uch marta kichik. Yon sirtda esa apofema va yasovchini unutmang. Keyingi darsda ehtimollar nazariyasiga o'tamiz. Omad!`,
          board: [
            { type: 'write', text: "To'g'ri burchakli uchburchak → Pifagor → formula", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
  ],
};
