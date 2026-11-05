import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Muntazam to'rtburchakli piramida (qiya proyeksiyada): asos ABCD, markaz O, uchi S. */
const pyramid = () => [
  {
    type: 'polygon' as const,
    points: [
      [-4, -3],
      [2, -3],
      [4, -1],
      [-2, -1],
    ] as P[],
    labels: ['A', 'B', 'C', 'D'],
  },
  { type: 'line' as const, from: [0, 3] as P, to: [-4, -3] as P },
  { type: 'line' as const, from: [0, 3] as P, to: [2, -3] as P },
  { type: 'line' as const, from: [0, 3] as P, to: [4, -1] as P },
  { type: 'line' as const, from: [0, 3] as P, to: [-2, -1] as P },
  { type: 'point' as const, at: [0, 3] as P, label: 'S' },
  { type: 'line' as const, from: [0, 3] as P, to: [0, -2] as P, color: RED },
  { type: 'point' as const, at: [0, -2] as P, label: 'O' },
];

/** 11-sinf. Tushuncha darsi: prizma, piramida, silindr va konus hajmlari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s3',
  conceptId: 'g11-volumes',
  locale: 'uz',
  grade: 11,
  plan: {
    title: 'Jismlar hajmi: prizma, piramida, silindr, konus',
    objectives: [
      'Prizma va silindr hajmi V = Sh ekanini Kavalyeri prinsipi orqali asoslay oladi',
      "Piramida va konus hajmidagi 1/3 ko'paytuvchining kelib chiqishini tushuntira oladi",
      'Balandlikni apofema yoki yasovchi orqali Pifagor teoremasi bilan topa oladi',
      'Silindr va konus sirtini, piramida yon sirtini hisoblay oladi',
      "Imtihon masalalarida asos yuzi va balandlikni to'g'ri aniqlay oladi",
    ],
    prerequisites: [
      "Ko'pburchaklar va doira yuzi",
      'Pifagor teoremasi',
      'Prizma, piramida, silindr, konus elementlari',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: yuzalar va to'g'ri burchakli parallelepiped",
        goal: 'Asosiy yuza formulalari va V = abc ni yangilash',
        keyPoints: ['S = πr², S = ½ah', 'V = abc = S_asos · h'],
        exampleIdeas: ['r = 4 → 16π'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Konus stakan va silindr stakan',
        goal: 'Asos va balandligi bir xil konus va silindr hajmlarini solishtirish savolini qo‘yish',
        keyPoints: ['Nechta konus stakan bitta silindrni to‘ldiradi?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Qog‘ozlar dastasi va kubni bo‘lish',
        goal: 'V = Sh ni qatlamlardan, 1/3 ni kubni uchta piramidaga bo‘lishdan ko‘rish',
        keyPoints: [
          'Dasta qiyshaysa ham hajm o‘zgarmaydi',
          'Kub = 3 ta teng piramida',
          'V_pir = ⅓ a² · a',
        ],
        exampleIdeas: ['Qirrasi 6 bo‘lgan kub'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Hajm va sirt formulalari',
        goal: 'Kavalyeri prinsipi; prizma, silindr, piramida, konus hajmlari; sirtlar',
        keyPoints: [
          'Kesimlar teng → hajmlar teng',
          'V = Sh, V = πr²h',
          'V = ⅓Sh, V = ⅓πr²h',
          'S_yon = 2πrh, S_yon = πrl',
        ],
        exampleIdeas: ['Konus r = 3, h = 4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Asos va balandlikni topish',
        goal: 'Hajm masalasini yechish algoritmi; balandlik ≠ yasovchi/apofema',
        keyPoints: [
          'Jism turini aniqlash',
          'Asos yuzi S',
          'Balandlik — asosga perpendikulyar, ko‘pincha Pifagor bilan',
        ],
        exampleIdeas: ['Konus l = 10, r = 6'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Prizma → silindr sirti → piramida hajmi va yon sirti → stakanlar → imtihon piramidasi',
        keyPoints: [
          'Prizma: katetlar 3, 4, balandlik 10',
          'Silindr r = 2, h = 5: V va to‘la sirt',
          'Piramida: asos tomoni 6, h = 4',
          'Silindr r = 3, h = 4 dagi suv konusga',
          'Asos tomoni 6√2, yon qirrasi 10',
        ],
        exampleIdeas: ['60', '20π, 28π', '48, 60', 'h = 12', '192'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: '⅓ ni unutish, yasovchini balandlik deb olish, diametr va radiusni adashtirish',
        keyPoints: ['V_pir = Sh deb yozish', 'h o‘rniga l yoki apofema', 'd ni r o‘rniga qo‘yish'],
        exampleIdeas: ['d = 6, h = 5 → 45π'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: [
          'Prizma, silindr: V = Sh; piramida, konus: V = ⅓Sh.',
          'Balandlik — asosga perpendikulyar.',
          'S_yon silindr = 2πrh, konus = πrl.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Asosiy yuzalar: uchburchak $S = \frac{1}{2}ah$, kvadrat $S = a^2$, doira $S = \pi r^2$, aylana uzunligi $C = 2\pi r$.

To'g'ri burchakli parallelepiped hajmi $V = abc$. Uni $V = (ab) \cdot c = S_{\text{asos}} \cdot h$ deb ham yozish mumkin: asosda $ab$ ta birlik kub bor, ular $c$ qavat bo'lib terilgan.
\begin{example}
$2 \times 3 \times 4$ parallelepiped: asos yuzi $6$, balandlik $4$, $V = 24$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun fazoviy jismlar hajmini topamiz: prizma, piramida, silindr va konus. Hammasi bitta oddiy g'oyaga tayanadi. Avval to'g'ri burchakli parallelepipedni eslaylik: uning hajmi uch o'lchami ko'paytmasi. Uni boshqacha o'qing: asos yuzi karra balandlik.`,
          board: [
            { type: 'write', text: 'Parallelepiped', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [1, -4],
                [1, 0],
                [-4, 0],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1, -4],
                [3, -2.5],
                [3, 1.5],
                [1, 0],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-4, 0],
                [1, 0],
                [3, 1.5],
                [-2, 1.5],
              ],
            },
            { type: 'formula', latex: r`V = abc = (ab) \cdot c = S_{\text{asos}} \cdot h` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikki, uch, to'rt o'lchamli quti: asosda oltita birlik kub, ular to'rt qavat — jami yigirma to'rt. Yuzalarni ham eslaylik: uchburchak — asos karra balandlikning yarmi, doira — pi er kvadrat. Bugun bu formulalar asos yuzi sifatida kerak bo'ladi.`,
          board: [
            { type: 'write', text: r`$2 \times 3 \times 4$: $\ S = 6$, $\ h = 4$, $\ V = 24$` },
            {
              type: 'write',
              text: r`$S_{\triangle} = \frac{1}{2}ah$, $\ S_{\circ} = \pi r^2$, $\ C = 2\pi r$`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Radiusi to'rt bo'lgan doiraning yuzi nechaga teng?`,
          board: [{ type: 'write', text: r`$r = 4$: $\ S = \ ?$`, color: RED }],
          check: {
            question: r`Radiusi $4$ bo'lgan doiraning yuzi:`,
            choices: [r`$8\pi$`, r`$16\pi$`, r`$4\pi$`, r`$64\pi$`],
            answerIndex: 1,
            explanation: r`$S = \pi r^2 = \pi \cdot 16 = 16\pi$ ($8\pi$ — aylana uzunligi).`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Kafeda ikki xil stakan bor: silindr shaklidagi va konus shaklidagi; ularning asos radiusi ham, balandligi ham bir xil. Konus stakan bilan silindr stakanni to'ldirish uchun necha marta quyish kerak? Ko'pchilik «ikki marta» deb javob beradi. Tajriba esa boshqa javob beradi — nega?`,
      steps: [
        {
          say: r`Endi qiziq savol. Kafeda ikki stakan bor: biri silindr, biri konus shaklida. Ularning asos radiusi ham, balandligi ham bir xil. Konus stakan bilan suv tashib, silindrni to'ldirmoqchimiz. Necha marta quyish kerak? Taxmin qiling.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-2, -3],
                [-2, 4],
                [-7, 4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1, -3],
                [6, -3],
                [3.5, 4],
              ],
            },
            { type: 'write', text: 'Radius va balandlik bir xil', color: BLUE },
          ],
        },
        {
          say: r`Ko'pchilik ikki marta deydi — chizmada konus silindrning yarmidek ko'rinadi. Lekin tajriba qilsangiz, roppa-rosa uch marta quyish kerak bo'ladi! Nega aynan uch? Bu uchdan bir piramida hajmi formulasida ham chiqadi. Keling, sababini topamiz.`,
          board: [
            { type: 'write', text: 'Taxmin: 2 marta? Tajriba: 3 marta!', color: RED },
            { type: 'write', text: r`Nega $\frac{1}{3}$?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{1-tajriba.} Bir xil varaqlardan iborat dastani qiyshaytirsak, uning shakli o'zgaradi, lekin hajmi o'zgarmaydi: varaqlar soni ham, har birining yuzi ham o'sha-o'sha. Demak, har bir balandlikdagi kesim yuzi $S$ bo'lgan jismning hajmi $S \cdot h$ — u tik yoki qiya bo'lishidan qat'i nazar.

\textbf{2-tajriba.} Qirrasi $a$ bo'lgan kubni bitta uchidan chiquvchi diagonallar bo'ylab uchta \emph{bir xil} piramidaga bo'lish mumkin. Har birining asosi kubning yog'i ($a^2$), balandligi $a$. Demak, $V_{\text{pir}} = \frac{1}{3}a^3 = \frac{1}{3} \cdot a^2 \cdot a = \frac{1}{3}Sh$.`,
      steps: [
        {
          say: r`Keling, ikki tajriba qilamiz. Birinchisi: stol ustida bir dasta qog'oz. Dastani qiyshaytirsak, u qiya prizmaga aylanadi. Hajm o'zgardimi? Yo'q — varaqlar soni ham, har birining yuzi ham o'sha-o'sha. Demak, hajm — asos yuzi karra balandlik, prizma tik yoki qiya bo'lishidan qat'i nazar.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-3, -3],
                [-3, 3],
                [-7, 3],
              ],
            },
            {
              type: 'polygon',
              points: [
                [0, -3],
                [4, -3],
                [7, 3],
                [3, 3],
              ],
            },
            { type: 'line', from: [-7, 0], to: [-3, 0] },
            { type: 'line', from: [1.5, 0], to: [5.5, 0] },
            { type: 'write', text: r`Kesimlar bir xil → $V = S \cdot h$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi tajriba — kubni bo'lish. Kubning bitta uchini olamiz va undan qolgan uchlarga diagonallar o'tkazamiz. Kub uchta bir xil piramidaga bo'linadi! Har birining asosi — kubning yog'i, balandligi — kub qirrasi. Uchta teng piramida bitta kubni tashkil qiladi, demak har biri kubning uchdan biri.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [1, -4],
                [1, 1],
                [-4, 1],
              ],
            },
            { type: 'line', from: [1, -4], to: [3, -2.5] },
            { type: 'line', from: [3, -2.5], to: [3, 2.5] },
            { type: 'line', from: [3, 2.5], to: [-2, 2.5] },
            { type: 'line', from: [-2, 2.5], to: [-4, 1] },
            { type: 'line', from: [1, 1], to: [3, 2.5] },
            { type: 'line', from: [-2, 2.5], to: [-4, -4], color: RED },
            { type: 'line', from: [-2, 2.5], to: [1, -4], color: RED },
            { type: 'line', from: [-2, 2.5], to: [1, 1], color: RED },
            { type: 'line', from: [-2, 2.5], to: [3, -2.5], color: RED },
            {
              type: 'formula',
              latex: r`V_{\text{pir}} = \frac{1}{3}a^3 = \frac{1}{3} \cdot a^2 \cdot a = \frac{1}{3}Sh`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: qirrasi olti bo'lgan kub shu tarzda uchta bir xil piramidaga bo'lindi. Har bir piramidaning hajmi nechaga teng?`,
          board: [
            { type: 'write', text: r`Kub $a = 6$ → $3$ ta piramida: $\ V = \ ?$`, color: RED },
          ],
          check: {
            question: r`Qirrasi $6$ bo'lgan kub bo'lingan uchta teng piramidadan birining hajmi:`,
            choices: ['$216$', '$72$', '$108$', '$36$'],
            answerIndex: 1,
            explanation: r`$V_{\text{kub}} = 6^3 = 216$, piramida — uchdan biri: $72 = \frac{1}{3} \cdot 36 \cdot 6$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[Kavalyeri prinsipi]
Agar ikki jismning asosga parallel har bir tekislik bilan kesimlari yuzlari teng bo'lsa, ularning hajmlari ham teng.
\end{theorem}
\begin{property}[prizma va silindr]
Kesim har bir balandlikda asosga teng, shuning uchun
\[ V_{\text{prizma}} = S \cdot h, \qquad V_{\text{silindr}} = \pi r^2 h. \]
\end{property}
\begin{property}[piramida va konus]
Asosi va balandligi bir xil bo'lgan piramidalarning kesimlari teng (kesim asosga o'xshash, $k = \frac{h - x}{h}$), demak hajmlari teng. Uchburchakli prizma uchta tengdosh piramidaga bo'linadi (ularning juft-jufti bilan asoslari va balandliklari teng), shuning uchun
\[ V_{\text{piramida}} = \frac{1}{3}Sh, \qquad V_{\text{konus}} = \frac{1}{3}\pi r^2 h. \]
\end{property}
\begin{property}[sirtlar]
Silindr: $S_{\text{yon}} = 2\pi rh$ (yoyilmasi — tomonlari $2\pi r$ va $h$ bo'lgan to'g'ri to'rtburchak), $S_{\text{to'la}} = 2\pi rh + 2\pi r^2$. Konus: $S_{\text{yon}} = \pi rl$ ($l$ — yasovchi), $S_{\text{to'la}} = \pi r(r + l)$. Muntazam piramida: $S_{\text{yon}} = \frac{1}{2}P_{\text{asos}} \cdot h_a$ ($h_a$ — apofema).
\end{property}`,
      steps: [
        {
          say: r`Qog'oz dastasi tajribasining ilmiy nomi — Kavalyeri prinsipi: ikki jismning har bir balandlikdagi kesimlari yuzlari teng bo'lsa, hajmlari ham teng. Prizma va silindrda har bir kesim asosga teng. Demak, ikkalasining hajmi ham asos yuzi karra balandlik. Silindrda asos doira — pi er kvadrat.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Kavalyeri: kesimlar teng → hajmlar teng', color: BLUE },
            {
              type: 'formula',
              latex: r`V_{\text{prizma}} = Sh,\qquad V_{\text{silindr}} = \pi r^2 h`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Piramida va konusda kesim yuqoriga qarab kichrayadi. Asos va balandligi bir xil piramidalarda kesimlar teng, demak hajmlar ham teng — shuning uchun kubdagi natija har qanday piramidaga to'g'ri. Uchdan bir, asos yuzi, balandlik. Konus — doira asosli piramida kabi: uchdan bir pi er kvadrat h. Stakanlar sirri shu!`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [0, 4],
              ],
            },
            { type: 'line', from: [0, 4], to: [0, -3], color: RED },
            { type: 'point', at: [0.2, 0.3], label: 'h' },
            { type: 'point', at: [1.4, -3.8], label: 'r' },
            {
              type: 'formula',
              latex: r`V_{\text{pir}} = \frac{1}{3}Sh,\qquad V_{\text{konus}} = \frac{1}{3}\pi r^2 h`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Sirtlar ham kerak bo'ladi. Silindr yon sirtini yoysak, to'g'ri to'rtburchak chiqadi: bir tomoni aylana uzunligi, ikkinchisi balandlik — ikki pi er h. Konus yon sirti — pi er l, bu yerda l — yasovchi. To'la sirt uchun asoslar yuzini qo'shamiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Silindr: $\ S_{\text{yon}} = 2\pi rh$, $\ S_{\text{to'la}} = 2\pi rh + 2\pi r^2$`,
            },
            {
              type: 'write',
              text: r`Konus: $\ S_{\text{yon}} = \pi rl$, $\ S_{\text{to'la}} = \pi r(r + l)$`,
            },
            {
              type: 'write',
              text: r`Piramida: $\ S_{\text{yon}} = \frac{1}{2}P \cdot h_a$ ($h_a$ — apofema)`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz. Konusning asos radiusi uch, balandligi to'rt. Uning hajmi nechaga teng?`,
          board: [{ type: 'write', text: r`Konus: $r = 3$, $\ h = 4$`, color: RED }],
          check: {
            question: r`$r = 3$, $h = 4$ bo'lgan konus hajmi:`,
            choices: [r`$36\pi$`, r`$12\pi$`, r`$4\pi$`, r`$15\pi$`],
            answerIndex: 1,
            explanation: r`$V = \frac{1}{3}\pi \cdot 9 \cdot 4 = 12\pi$ ($36\pi$ — xuddi shunday silindr hajmi).`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[hajm masalasini yechish]
\begin{enumerate}
\item Jism turini aniqlang: «$Sh$» (prizma, silindr) yoki «$\frac{1}{3}Sh$» (piramida, konus).
\item Asos yuzini toping (uchburchak, kvadrat, doira…).
\item Balandlikni toping: u asosga \emph{perpendikulyar}. Ko'pincha balandlik to'g'ri burchakli uchburchakdan Pifagor teoremasi bilan topiladi: konusda $h^2 + r^2 = l^2$; muntazam piramidada $h^2 + \left(\frac{a}{2}\right)^2 = h_a^2$ (apofema orqali) yoki $h^2 + R^2 = b^2$ (yon qirra orqali, $R$ — asosga tashqi chizilgan aylana radiusi).
\item Formulaga qo'ying.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Endi algoritm. Birinchi — jism turini aniqlang: prizma va silindrda S h, piramida va konusda uchdan bir S h. Ikkinchi — asos yuzi. Uchinchi va eng qiyini — balandlik. Balandlik asosga perpendikulyar; yasovchi, yon qirra yoki apofema balandlik emas!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $Sh$ yoki $\frac{1}{3}Sh$?`, color: BLUE },
            { type: 'write', text: r`2) Asos yuzi $S$`, color: BLUE },
            { type: 'write', text: r`3) Balandlik $h \perp$ asos`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Balandlikni ko'pincha to'g'ri burchakli uchburchakdan topamiz. Konusning o'q kesimiga qarang: balandlik, radius va yasovchi to'g'ri burchakli uchburchak hosil qiladi, yasovchi — gipotenuza. Piramidada esa balandlik, asos markazidan tomon o'rtasigacha masofa va apofema shunday uchburchak hosil qiladi.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [0, 1],
              ],
            },
            { type: 'line', from: [0, 1], to: [0, -3], color: RED },
            { type: 'angle', vertex: [0, -3], a: [3, -3], b: [0, 1] },
            { type: 'point', at: [1.8, -0.7], label: 'l' },
            { type: 'formula', latex: r`h^2 + r^2 = l^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz: konusning yasovchisi o'n, asos radiusi olti. Avval balandlikni toping, keyin hajmni.`,
          board: [
            { type: 'write', text: r`$l = 10$, $\ r = 6$: $\ h = \ ?$, $\ V = \ ?$`, color: RED },
          ],
          check: {
            question: r`$l = 10$, $r = 6$ bo'lgan konus hajmi:`,
            choices: [r`$120\pi$`, r`$96\pi$`, r`$288\pi$`, r`$360\pi$`],
            answerIndex: 1,
            explanation: r`$h = \sqrt{100 - 36} = 8$, $\ V = \frac{1}{3}\pi \cdot 36 \cdot 8 = 96\pi$. ($120\pi$ — $l$ ni balandlik deb olish xatosi.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
To'g'ri prizmaning asosi katetlari $3$ va $4$ bo'lgan to'g'ri burchakli uchburchak, balandligi $10$. Hajmni toping.
\end{example}
\begin{solution}
$S = \frac{1}{2} \cdot 3 \cdot 4 = 6$, $\ V = 6 \cdot 10 = 60$.
\end{solution}
\begin{example}
Silindr: $r = 2$, $h = 5$. Hajm va to'la sirtni toping.
\end{example}
\begin{solution}
$V = \pi \cdot 4 \cdot 5 = 20\pi$; $\ S = 2\pi \cdot 2 \cdot 5 + 2\pi \cdot 4 = 20\pi + 8\pi = 28\pi$.
\end{solution}
\begin{example}
Muntazam to'rtburchakli piramidaning asos tomoni $6$, balandligi $4$. Hajm va yon sirtni toping.
\end{example}
\begin{solution}
$V = \frac{1}{3} \cdot 36 \cdot 4 = 48$. Apofema: $h_a = \sqrt{4^2 + 3^2} = 5$, $\ S_{\text{yon}} = \frac{1}{2} \cdot 24 \cdot 5 = 60$.
\end{solution}
\begin{example}
Radiusi $3$, balandligi $4$ bo'lgan silindrdagi suv radiusi $3$ bo'lgan konus idishga to'liq quyildi va uni to'ldirdi. Konus balandligi qancha?
\end{example}
\begin{solution}
$\pi \cdot 9 \cdot 4 = \frac{1}{3}\pi \cdot 9 \cdot H$, $\ H = 12$ — uch marta baland.
\end{solution}
\begin{example}[imtihon darajasi]
Muntazam to'rtburchakli piramidaning asos tomoni $6\sqrt{2}$, yon qirrasi $10$. Hajmni toping.
\end{example}
\begin{solution}
Asos diagonali $6\sqrt{2} \cdot \sqrt{2} = 12$, uning yarmi $AO = 6$. $SO = \sqrt{10^2 - 6^2} = 8$. $\ S = (6\sqrt{2})^2 = 72$, $\ V = \frac{1}{3} \cdot 72 \cdot 8 = 192$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — prizma: asos katetlari uch va to'rt bo'lgan to'g'ri burchakli uchburchak, balandligi o'n. Asos yuzi — uch karra to'rtning yarmi, olti. Hajm — oltmish. Ikkinchisi — silindr, radius ikki, balandlik besh. Hajm — pi karra to'rt karra besh, yigirma pi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $S = \frac{1}{2} \cdot 3 \cdot 4 = 6$, $\ V = 6 \cdot 10 = 60$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`2) Silindr $r = 2$, $\ h = 5$: $\ V = \pi \cdot 4 \cdot 5 = 20\pi$`,
              color: BLUE,
            },
            { type: 'write', text: r`$S_{\text{to'la}} = 2\pi rh + 2\pi r^2 = \ ?$` },
          ],
          check: {
            question: r`Silindrning to'la sirti ($r = 2$, $h = 5$):`,
            choices: [r`$20\pi$`, r`$24\pi$`, r`$28\pi$`, r`$40\pi$`],
            answerIndex: 2,
            explanation: r`$2\pi \cdot 2 \cdot 5 + 2\pi \cdot 2^2 = 20\pi + 8\pi = 28\pi$.`,
          },
        },
        {
          say: r`Uchinchisi — muntazam to'rtburchakli piramida: asos tomoni olti, balandligi to'rt. Hajm: uchdan bir karra o'ttiz olti karra to'rt — qirq sakkiz. Yon sirt uchun apofema kerak — yon yoqning balandligi. U balandlik va asos tomonining yarmi bilan to'g'ri burchakli uchburchak hosil qiladi: to'rt va uch, demak apofema — besh. Yon sirt — perimetr karra apofemaning yarmi: oltmish.`,
          board: [
            ...pyramid(),
            { type: 'line', from: [0, 3], to: [-1, -3], color: GREEN },
            { type: 'point', at: [-1, -3], label: 'M' },
            {
              type: 'write',
              text: r`3) $a = 6$, $\ SO = 4$: $\ V = \frac{1}{3} \cdot 36 \cdot 4 = 48$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$SM = \sqrt{4^2 + 3^2} = 5$, $\ S_{\text{yon}} = \frac{1}{2} \cdot 24 \cdot 5 = 60$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`To'rtinchisi — stakanlar masalasiga qaytamiz. Radiusi uch, balandligi to'rt silindrdagi suv radiusi uch bo'lgan konusni to'ldirdi. Hajmlarni tenglaymiz: pi karra to'qqiz karra to'rt teng uchdan bir pi karra to'qqiz karra H. H — o'n ikki, ya'ni uch marta baland. Asos va balandlik bir xil bo'lsa, konus silindrning uchdan biri ekanining yana bir isboti.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $\pi \cdot 9 \cdot 4 = \frac{1}{3}\pi \cdot 9 \cdot H$`,
              color: BLUE,
            },
            { type: 'write', text: r`$H = 12$ — $3$ marta baland`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Muntazam to'rtburchakli piramida: asos tomoni olti ildiz ikki, yon qirrasi o'n. Balandlik berilmagan. Balandlik asos markaziga tushadi. Balandlik, yon qirra va diagonalning yarmi to'g'ri burchakli uchburchak hosil qiladi. Diagonal — tomon karra ildiz ikki, ya'ni o'n ikki, yarmi — olti. Endi balandlikni va hajmni toping.`,
          board: [
            ...pyramid(),
            { type: 'line', from: [-4, -3], to: [4, -1], color: BLUE },
            { type: 'write', text: r`5) $AB = 6\sqrt{2}$, $\ SA = 10$`, color: BLUE },
            { type: 'write', text: r`$AC = 6\sqrt{2} \cdot \sqrt{2} = 12$, $\ AO = 6$` },
            { type: 'write', text: r`$SO = \sqrt{10^2 - 6^2} = \ ?$` },
          ],
          check: {
            question: r`Piramida hajmi nechaga teng?`,
            choices: ['$576$', '$240$', '$192$', '$96$'],
            answerIndex: 2,
            explanation: r`$SO = 8$, $\ S_{\text{asos}} = (6\sqrt{2})^2 = 72$, $\ V = \frac{1}{3} \cdot 72 \cdot 8 = 192$ ($576 = 72 \cdot 8$ — $\frac{1}{3}$ unutilgan).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Piramida va konusda $\frac{1}{3}$ ni unutish: «$V = Sh$» — bu prizma (silindr) hajmi, piramidanikidan $3$ marta katta.
\end{remark}
\begin{remark}[2-xato]
Yasovchi, yon qirra yoki apofemani balandlik deb olish. Konusda $l = 10$, $r = 6$ bo'lsa, $h = 8$, $10$ emas. Balandlik — asosga perpendikulyar kesma.
\end{remark}
\begin{remark}[3-xato]
Diametrni radius o'rniga qo'yish: diametri $6$, balandligi $5$ bo'lgan silindrda «$V = \pi \cdot 36 \cdot 5 = 180\pi$» \emph{noto'g'ri}. $r = 3$: $V = \pi \cdot 9 \cdot 5 = 45\pi$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — piramida va konusda uchdan birni unutish. Shunda javob uch marta katta chiqadi, va u, odatda, javoblar ichida tuzoq sifatida turadi. Ikkinchisi — yasovchi yoki apofemani balandlik deb olish. Ular qiya, balandlik esa asosga tik tushadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$V_{\text{pir}} = Sh$ ✗ $\qquad \frac{1}{3}Sh$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$h = l$ ✗ $\qquad h = \sqrt{l^2 - r^2}$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — diametr va radiusni adashtirish. Masalada «diametri olti» deyilsa, radius — uch. Formulada radius kvadratga ko'tariladi, shuning uchun bu xato javobni to'rt marta kattalashtiradi! Masalani o'qiyotganda «diametr» so'zining tagiga chizib qo'ying.`,
          board: [
            { type: 'write', text: r`«Diametr $6$» → $r = 3$`, color: GREEN },
            { type: 'write', text: r`$r$ o'rniga $d$: javob $4$ marta katta!`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Silindrning asos diametri olti, balandligi besh. Hajmi nechaga teng?`,
          board: [{ type: 'write', text: r`Silindr: $d = 6$, $\ h = 5$`, color: RED }],
          check: {
            question: r`Diametri $6$, balandligi $5$ bo'lgan silindr hajmi:`,
            choices: [r`$180\pi$`, r`$45\pi$`, r`$30\pi$`, r`$15\pi$`],
            answerIndex: 1,
            explanation: r`$r = 3$: $V = \pi \cdot 9 \cdot 5 = 45\pi$ ($180\pi$ — diametr qo'yilgan, $15\pi$ — $\frac{1}{3}$ ortiqcha).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Prizma va silindr: $V = Sh$; silindrda $V = \pi r^2 h$.
\item Piramida va konus: $V = \frac{1}{3}Sh$; konusda $V = \frac{1}{3}\pi r^2 h$.
\item Kavalyeri prinsipi: kesimlari teng jismlar hajmlari teng.
\item Sirtlar: silindr $S_{\text{yon}} = 2\pi rh$, konus $S_{\text{yon}} = \pi rl$, muntazam piramida $S_{\text{yon}} = \frac{1}{2}P h_a$.
\item Balandlik — asosga perpendikulyar; ko'pincha Pifagor teoremasi bilan topiladi.
\end{itemize}
\textbf{Keyingi mavzular:} shar hajmi $V = \frac{4}{3}\pi R^3$ va sirti $S = 4\pi R^2$, kesik konus va kesik piramida, jismlar kombinatsiyasi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ikki oila jismlar bor: prizma va silindr — asos yuzi karra balandlik; piramida va konus — uning uchdan biri. Bu uchdan birni kubni uchta teng piramidaga bo'lib ko'rdik. Balandlik doim asosga perpendikulyar va ko'pincha Pifagor teoremasidan topiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`V_{\text{prizma}} = Sh,\qquad V_{\text{silindr}} = \pi r^2 h`,
            },
            {
              type: 'formula',
              latex: r`V_{\text{pir}} = \frac{1}{3}Sh,\qquad V_{\text{konus}} = \frac{1}{3}\pi r^2 h`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$h \perp$ asos; $\ h^2 + r^2 = l^2$` },
          ],
        },
        {
          say: r`Jismlar hajmi Milliy sertifikatning stereometriya qismida deyarli har doim bor. Keyingi darsda shar hajmi va sirtini o'rganamiz — u yerda ham Kavalyeri prinsipi ishlaydi. Mashqlarda avval chizma chizing va balandlikni topadigan to'g'ri burchakli uchburchakni ajrating. Omad!`,
          board: [
            { type: 'write', text: r`Keyin: shar $V = \frac{4}{3}\pi R^3$, $\ S = 4\pi R^2$` },
            { type: 'write', text: 'Balandlik uchun to‘g‘ri burchakli uchburchak!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
