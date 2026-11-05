import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. Tushuncha darsi: arifmetik kvadrat ildiz, √(a²) = |a|, x² = a tenglama — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s1',
  conceptId: 'g8-square-roots',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Kvadrat ildiz',
    objectives: [
      "Arifmetik kvadrat ildiz ta'rifini biladi va ildizni hisoblaydi",
      'Ildizni ikki butun son orasida baholay oladi',
      '√(a²) = |a| tengligini asoslaydi va qo‘llaydi',
      'x² = a tenglamani yechadi va √2 irratsional ekanini tushuntiradi',
    ],
    prerequisites: ['Sonning kvadrati', 'Sonning moduli', 'Kasrlar ustida amallar'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: kvadratlar jadvali',
        goal: '1 dan 15 gacha sonlar kvadratlarini yangilash',
        keyPoints: ['11² = 121, 12² = 144, 13² = 169', '14² = 196, 15² = 225', '(−7)² = 49'],
        exampleIdeas: ['15² = 225'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kvadratning tomoni qancha?',
        goal: "Yuzi bo'yicha tomonni topish — kvadratga teskari amal zaruratini ko'rsatish",
        keyPoints: ['Yuzi 49 m² → tomoni 7 m', 'Yuzi 2 m² → tomoni ?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Kvadrati 2 ga teng son',
        goal: "Katakli qog'ozda yuzi 2 bo'lgan kvadrat yasash va uning tomonini baholash",
        keyPoints: [
          'Yuzi 2 bo‘lgan kvadrat — diagonallar bo‘yicha',
          '1,4² = 1,96, 1,5² = 2,25',
          '1,41² = 1,9881, 1,42² = 2,0164',
        ],
        exampleIdeas: ['√50 — 7 va 8 orasida'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif, grafik va √(a²) = |a|",
        goal: "Arifmetik ildiz ta'rifi, y = √x grafigi, √(a²) = |a| isboti, √2 irratsionalligi",
        keyPoints: ['√a = b ⇔ b ≥ 0, b² = a', '(√a)² = a', '√(a²) = |a|', '√2 — irratsional son'],
        exampleIdeas: ['√((−6)²) = 6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'x² = a tenglama va katta sonlardan ildiz',
        goal: "x² = a tenglamaning uch holi; tub ko'paytuvchilarga ajratib ildiz chiqarish",
        keyPoints: ['a > 0: x = ±√a', 'a = 0: x = 0', 'a < 0: ildiz yo‘q', '√784 = √(2⁴·7²) = 28'],
        exampleIdeas: ['x² = 81 → ±9'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Kasr va o‘nli kasrdan ildiz → aralash hisob → √((2 − √5)²) → tenglamalar → butun sonlarni sanash',
        keyPoints: [
          '√0,09, √(1 9/16)',
          '(√7)² − √169 + √0,36',
          '√((2 − √5)²)',
          'x² − 0,49 = 0, (x − 3)² = 16',
          '√40 va √90 orasidagi butun sonlar',
        ],
        exampleIdeas: ['0,3; 5/4', '−5,4', '√5 − 2', '±0,7; 7 va −1', '3 ta'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: '√(a²) = a deb yozish, ildizni yig‘indiga bo‘lish, √25 = ±5',
        keyPoints: ['√((−5)²) = 5, −5 emas', '√(9 + 16) ≠ 3 + 4', '√25 = 5; x² = 25 → x = ±5'],
        exampleIdeas: ['Qaysi tenglik to‘g‘ri?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Kvadrat ildizni jamlash',
        keyPoints: [
          '√a — kvadrati a ga teng manfiy bo‘lmagan son (a ≥ 0).',
          '√(a²) = |a|, (√a)² = a.',
          'x² = a (a > 0) tenglamaning ikki ildizi: ±√a.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Sonning kvadrati — uni o'ziga ko'paytirish: $a^2 = a \cdot a$. Natural sonlar kvadratlari jadvalini yoddan bilish foydali:
\begin{center}
\begin{tabular}{cccccccccc}
$n$ & $7$ & $8$ & $9$ & $10$ & $11$ & $12$ & $13$ & $14$ & $15$ \\
$n^2$ & $49$ & $64$ & $81$ & $100$ & $121$ & $144$ & $169$ & $196$ & $225$
\end{tabular}
\end{center}
Qarama-qarshi sonlarning kvadratlari teng: $(-7)^2 = 7^2 = 49$. Har qanday sonning kvadrati manfiy emas.`,
      steps: [
        {
          say: r`Salom! Bugun kvadrat ildiz bilan tanishamiz — kvadratga ko'tarishga teskari amal bilan. Avval kvadratlar jadvalini eslaylik. O'n bir kvadrat — bir yuz yigirma bir, o'n ikki kvadrat — bir yuz qirq to'rt, o'n uch kvadrat — bir yuz oltmish to'qqiz, o'n to'rt kvadrat — bir yuz to'qson olti.`,
          board: [
            { type: 'write', text: 'Kvadratlar jadvali', color: BLUE },
            { type: 'write', text: r`$7^2 = 49$, $\ 8^2 = 64$, $\ 9^2 = 81$, $\ 10^2 = 100$` },
            { type: 'write', text: r`$11^2 = 121$, $\ 12^2 = 144$, $\ 13^2 = 169$` },
            { type: 'write', text: r`$14^2 = 196$, $\ 15^2 = 225$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Yana bir muhim narsa: qarama-qarshi sonlarning kvadratlari teng. Yetti kvadrat ham, minus yetti kvadrat ham qirq to'qqiz. Va har qanday sonning kvadrati manfiy bo'lmaydi — bugun bu bizga juda kerak bo'ladi.`,
          board: [
            { type: 'write', text: r`$(-7)^2 = 7^2 = 49$`, color: GREEN },
            { type: 'write', text: r`$a^2 \ge 0$ — har doim`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. O'n besh kvadrat nechaga teng? Ko'rsatkichni asosga ko'paytirib yubormang!`,
          board: [{ type: 'write', text: r`$15^2 = \ ?$`, color: RED }],
          check: {
            question: r`$15^2$ nimaga teng?`,
            choices: ['$225$', '$30$', '$125$', '$215$'],
            answerIndex: 0,
            explanation: r`$15 \cdot 15 = 150 + 75 = 225$. $\ 30$ — bu $15 \cdot 2$, kvadrat emas.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Kvadrat shaklidagi xonaning yuzi $49$ m$^2$. Uning tomoni qancha? Yuzi $2$ m$^2$ bo'lgan kvadrat gilamning tomoni-chi?
\end{example}
Birinchi savolga javob oson: $7^2 = 49$, tomon $7$ m. Ikkinchi savolda shunday son kerakki, uning kvadrati $2$ ga teng bo'lsin. $1^2 = 1$, $2^2 = 4$ — bunday son $1$ va $2$ orasida, lekin u butun ham, oddiy kasr ham emas. Buning uchun yangi amal va yangi belgi kerak: kvadrat ildiz.`,
      steps: [
        {
          say: r`Endi hayotiy savol. Kvadrat xonaning yuzi qirq to'qqiz kvadrat metr. Tomoni qancha? Albatta yetti metr, chunki yetti kvadrat qirq to'qqiz. Endi qiyinroq: kvadrat gilamning yuzi ikki kvadrat metr. Uning tomoni qancha?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [-1, -2],
                [-1, 3],
                [-6, 3],
              ],
            },
            { type: 'point', at: [-3.5, 0.5], label: '49 m²' },
            {
              type: 'polygon',
              points: [
                [2, -2],
                [5, -2],
                [5, 1],
                [2, 1],
              ],
            },
            { type: 'point', at: [3.5, -0.5], label: '2 m²' },
            { type: 'write', text: r`$7^2 = 49$ → tomon $7$ m`, color: GREEN },
            { type: 'write', text: r`$x^2 = 2$ → tomon $x = \ ?$`, color: RED },
          ],
        },
        {
          say: r`Bir kvadrat — bir, ikki kvadrat — to'rt. Demak, tomon birdan katta, ikkidan kichik. Lekin bunday son na butun, na oddiy kasr bo'lib chiqadi. Uni yozish uchun yangi amal va yangi belgi kerak — kvadrat ildiz. Bugun shu bilan tanishamiz.`,
          board: [
            { type: 'write', text: r`$1^2 = 1 < 2 < 4 = 2^2$` },
            { type: 'write', text: r`$1 < x < 2$ — qanday son?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Katakli qog'ozda tomoni $2$ katak bo'lgan kvadrat chizamiz (yuzi $4$ katak). Uning tomonlari o'rtalarini tutashtirsak, ichki kvadrat hosil bo'ladi: u katta kvadratdan to'rtta burchak uchburchagini kesib tashlaydi, har biri yarim katak. Ichki kvadrat yuzi $4 - 4 \cdot \frac{1}{2} = 2$ katak. Demak, kvadrati $2$ ga teng son — bu ichki kvadratning tomoni, u haqiqatan mavjud.

Uni baholaymiz: $1{,}4^2 = 1{,}96 < 2 < 2{,}25 = 1{,}5^2$, $\ 1{,}41^2 = 1{,}9881 < 2 < 2{,}0164 = 1{,}42^2$. Bu son $1{,}414\ldots$ — cheksiz va davriy bo'lmagan o'nli kasr.`,
      steps: [
        {
          say: r`Keling, kvadrati ikkiga teng sonni ko'z bilan ko'ramiz. Tomoni ikki katak bo'lgan kvadrat chizaman — yuzi to'rt katak. Endi tomonlarning o'rtalarini tutashtiraman. Ichida qiya kvadrat hosil bo'ldi. U katta kvadratdan to'rtta burchakni kesib tashladi, har biri yarim katak. Ichki kvadrat yuzi to'rt ayiruv ikki — ikki katak!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [3, 3],
                [-3, 3],
              ],
            },
            { type: 'line', from: [0, -3], to: [0, 3] },
            { type: 'line', from: [-3, 0], to: [3, 0] },
            {
              type: 'polygon',
              points: [
                [0, -3],
                [3, 0],
                [0, 3],
                [-3, 0],
              ],
            },
            { type: 'line', from: [0, -3], to: [3, 0], color: RED },
            {
              type: 'write',
              text: r`Ichki kvadrat: $4 - 4 \cdot \frac{1}{2} = 2$ katak`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Demak, kvadrati ikkiga teng son bor — bu qizil kesma uzunligi. Uni baholaymiz. Bir butun o'ndan to'rt kvadrat — bir butun yuzdan to'qson olti, ikkidan kichik. Bir butun o'ndan besh kvadrat — ikki butun yuzdan yigirma besh, ikkidan katta. Yana aniqroq: bir butun yuzdan qirq bir va bir butun yuzdan qirq ikki orasida. Bu son bir butun mingdan to'rt yuz o'n to'rt va hokazo — cheksiz davom etadi.`,
          board: [
            { type: 'write', text: r`$1{,}4^2 = 1{,}96 < 2 < 2{,}25 = 1{,}5^2$` },
            { type: 'write', text: r`$1{,}41^2 = 1{,}9881 < 2 < 2{,}0164 = 1{,}42^2$` },
            { type: 'write', text: r`$x = 1{,}414\ldots$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz baholang. Kvadrati ellikka teng son qaysi ikki ketma-ket butun son orasida yotadi? Kvadratlar jadvalini eslang.`,
          board: [
            { type: 'write', text: r`$x^2 = 50$: $\ x$ qaysi butun sonlar orasida?`, color: RED },
          ],
          check: {
            question: r`$\sqrt{50}$ qaysi ikki butun son orasida?`,
            choices: [r`$6$ va $7$`, r`$7$ va $8$`, r`$24$ va $26$`, r`$49$ va $51$`],
            answerIndex: 1,
            explanation: r`$7^2 = 49 < 50 < 64 = 8^2$, shuning uchun $7 < \sqrt{50} < 8$. $\ 24$ va $26$ — $50$ ni ikkiga bo'lish xatosi.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Manfiy bo'lmagan $a$ sonning \textbf{arifmetik kvadrat ildizi} deb kvadrati $a$ ga teng bo'lgan manfiy bo'lmagan songa aytiladi va $\sqrt{a}$ bilan belgilanadi:
\[ \sqrt{a} = b \iff b \ge 0 \ \text{va} \ b^2 = a \qquad (a \ge 0). \]
\end{definition}
Ta'rifdan: $(\sqrt{a})^2 = a$ ($a \ge 0$); manfiy sondan kvadrat ildiz mavjud emas (hech bir sonning kvadrati manfiy emas). $y = \sqrt{x}$ funksiya grafigi $(0; 0)$, $(1; 1)$, $(4; 2)$, $(9; 3)$ nuqtalardan o'tadi.
\begin{theorem}
Istalgan $a$ son uchun $\sqrt{a^2} = |a|$.
\end{theorem}
\begin{proof}
$|a| \ge 0$ va $|a|^2 = a^2$. Demak, $|a|$ — kvadrati $a^2$ ga teng manfiy bo'lmagan son, ya'ni ta'rif bo'yicha $\sqrt{a^2} = |a|$.
\end{proof}
\begin{theorem}
$\sqrt{2}$ — ratsional son emas.
\end{theorem}
\begin{proof}
Faraz qilaylik, $\sqrt{2} = \frac{p}{q}$ — qisqarmas kasr. U holda $p^2 = 2q^2$, demak $p^2$ juft, shuning uchun $p$ juft: $p = 2k$. Unda $4k^2 = 2q^2$, $\ q^2 = 2k^2$ — $q$ ham juft. Kasr $2$ ga qisqaradi — qarama-qarshilik.
\end{proof}`,
      steps: [
        {
          say: r`Endi qat'iy ta'rif. Manfiy bo'lmagan a sonning arifmetik kvadrat ildizi — kvadrati a ga teng bo'lgan manfiy bo'lmagan son. Ikki shart bor: javob manfiy emas va uning kvadrati a ga teng. Masalan, qirq to'qqizning ildizi yetti, minus yetti emas — chunki ildiz manfiy bo'lmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ta'rif", color: BLUE },
            { type: 'formula', latex: r`\sqrt{a} = b \iff b \ge 0,\ \ b^2 = a \qquad (a \ge 0)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\sqrt{49} = 7$, $\ (\sqrt{a})^2 = a$` },
            { type: 'write', text: r`$\sqrt{-4}$ — mavjud emas`, color: RED },
          ],
        },
        {
          say: r`Igrek teng iks ildiz funksiyasining grafigini chizaylik. Nolda nol, birda bir, to'rtda ikki, olti butun yuzdan yigirma beshda ikki yarim. Grafik faqat o'ng tomonda — manfiy iks uchun ildiz yo'q. U yuqoriga ko'tariladi, lekin tobora sekinroq.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'sqrt(x)', color: BLUE },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [1, 1], label: '(1; 1)' },
            { type: 'point', at: [4, 2], label: '(4; 2)' },
            { type: 'write', text: r`$y = \sqrt{x}$, $\ x \ge 0$`, color: BLUE },
          ],
        },
        {
          say: r`Endi muhim teorema: a kvadratning ildizi a ning moduliga teng. Isboti: modul a manfiy emas va uning kvadrati a kvadrat. Ta'rifdagi ikkala shart bajarildi! Yana bir teorema: ikkining ildizi kasr bo'la olmaydi. Faraz qilaylik, u qisqarmas p bo'lingan q. Unda p kvadrat ikki q kvadratga teng — p juft. Keyin q ham juft chiqadi, kasr qisqarar ekan — qarama-qarshilik.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\sqrt{a^2} = |a|` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Isbot: $|a| \ge 0$ va $|a|^2 = a^2$` },
            {
              type: 'write',
              text: r`$\sqrt{2} = \frac{p}{q}$ → $p^2 = 2q^2$ → $p, q$ juft ✗`,
              color: BLUE,
            },
            { type: 'write', text: r`$\sqrt{2}$ — irratsional son`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz: minus olti kvadratning ildizini toping. Teoremani eslang — javob manfiy bo'lishi mumkinmi?`,
          board: [{ type: 'write', text: r`$\sqrt{(-6)^2} = \ ?$`, color: RED }],
          check: {
            question: r`$\sqrt{(-6)^2}$ nimaga teng?`,
            choices: ['$-6$', '$6$', '$36$', r`$\pm 6$`],
            answerIndex: 1,
            explanation: r`$\sqrt{(-6)^2} = |-6| = 6$. Yoki: $(-6)^2 = 36$, $\ \sqrt{36} = 6$. Arifmetik ildiz bitta va manfiy emas.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[$x^2 = a$ tenglama]
\begin{itemize}
\item $a > 0$ bo'lsa, ikki ildiz: $x = \sqrt{a}$ va $x = -\sqrt{a}$;
\item $a = 0$ bo'lsa, bitta ildiz: $x = 0$;
\item $a < 0$ bo'lsa, ildiz yo'q.
\end{itemize}
\end{rule}
Sababi: $x^2 = a \iff \sqrt{x^2} = \sqrt{a} \iff |x| = \sqrt{a}$.

\textbf{Katta sondan ildiz.} Sonni tub ko'paytuvchilarga ajratamiz va juft darajalarga guruhlaymiz: $784 = 2^4 \cdot 7^2 = (2^2 \cdot 7)^2 = 28^2$, demak $\sqrt{784} = 28$.`,
      steps: [
        {
          say: r`Endi usul. Iks kvadrat teng a tenglamani qanday yechamiz? Uch hol bor. a musbat bo'lsa — ikkita ildiz: plyus va minus a ning ildizi, chunki qarama-qarshi sonlarning kvadratlari teng. a nol bo'lsa — bitta ildiz, nol. a manfiy bo'lsa — ildiz yo'q, chunki kvadrat manfiy bo'lmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 = a$`, color: BLUE },
            { type: 'write', text: r`$a > 0$: $\ x = \pm\sqrt{a}$`, color: GREEN },
            { type: 'write', text: r`$a = 0$: $\ x = 0$` },
            { type: 'write', text: r`$a < 0$: ildiz yo'q`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Katta sonlardan ildiz chiqarishning sirli usuli — tub ko'paytuvchilarga ajratish. Yetti yuz sakson to'rt: ikkiga to'rt marta bo'linadi, qolgan qirq to'qqiz — yetti kvadrat. Demak, bu son ikki kvadrat karra yettining kvadrati, ya'ni yigirma sakkiz kvadrat. Ildiz — yigirma sakkiz.`,
          board: [
            { type: 'formula', latex: r`784 = 2^4 \cdot 7^2 = (2^2 \cdot 7)^2 = 28^2` },
            { type: 'write', text: r`$\sqrt{784} = 28$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: iks kvadrat teng sakson bir tenglamani yeching. Barcha ildizlarni yozing — birortasini yo'qotmang!`,
          board: [{ type: 'write', text: r`$x^2 = 81$`, color: RED }],
          check: {
            question: r`$x^2 = 81$ tenglamaning ildizlari:`,
            choices: ['$9$', r`$-9$ va $9$`, r`$81$ va $-81$`, "Ildiz yo'q"],
            answerIndex: 1,
            explanation: r`$81 > 0$: $\ x = \pm\sqrt{81} = \pm 9$. Tekshiruv: $9^2 = (-9)^2 = 81$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\sqrt{0{,}09}$ va $\sqrt{1\frac{9}{16}}$ ni hisoblang.
\end{example}
\begin{solution}
$0{,}3^2 = 0{,}09$, demak $\sqrt{0{,}09} = 0{,}3$. $\ 1\frac{9}{16} = \frac{25}{16}$, $\ \sqrt{\frac{25}{16}} = \frac{5}{4}$.
\end{solution}
\begin{example}
$(\sqrt{7})^2 - \sqrt{169} + \sqrt{0{,}36}$ ni hisoblang.
\end{example}
\begin{solution}
$7 - 13 + 0{,}6 = -5{,}4$.
\end{solution}
\begin{example}
$\sqrt{(2 - \sqrt{5})^2}$ ni soddalashtiring.
\end{example}
\begin{solution}
$\sqrt{(2 - \sqrt{5})^2} = |2 - \sqrt{5}|$. $\ \sqrt{5} > \sqrt{4} = 2$, demak $2 - \sqrt{5} < 0$ va $|2 - \sqrt{5}| = \sqrt{5} - 2$.
\end{solution}
\begin{example}
Tenglamalarni yeching: a) $x^2 - 0{,}49 = 0$; b) $(x - 3)^2 = 16$.
\end{example}
\begin{solution}
a) $x^2 = 0{,}49$, $\ x = \pm 0{,}7$. b) $x - 3 = 4$ yoki $x - 3 = -4$: $\ x = 7$ yoki $x = -1$.
\end{solution}
\begin{example}[imtihon darajasi]
$\sqrt{40}$ va $\sqrt{90}$ sonlari orasida nechta butun son bor?
\end{example}
\begin{solution}
$6^2 = 36 < 40 < 49 = 7^2$, demak $6 < \sqrt{40} < 7$. $\ 9^2 = 81 < 90 < 100 = 10^2$, demak $9 < \sqrt{90} < 10$. Orada $7$, $8$, $9$ — uchta butun son.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: nol butun yuzdan to'qqizning ildizi. Qaysi sonning kvadrati nol butun yuzdan to'qqiz? Nol butun o'ndan uch! Bir butun o'n oltidan to'qqizni noto'g'ri kasrga aylantiramiz — o'n oltidan yigirma besh. Ildizi to'rtdan besh.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\sqrt{0{,}09} = 0{,}3$, chunki $0{,}3^2 = 0{,}09$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\sqrt{1\tfrac{9}{16}} = \sqrt{\frac{25}{16}} = \frac{5}{4}`,
            },
            { type: 'write', text: r`2) $(\sqrt{7})^2 - \sqrt{169} + \sqrt{0{,}36}$`, color: BLUE },
            { type: 'write', text: r`$= 7 - 13 + 0{,}6 = -5{,}4$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisida ta'rifdan foydalandik: yettining ildizining kvadrati yetti. Uchinchisi — imtihonlarda sevimli savol: ikki ayiruv beshning ildizi, qavs kvadratining ildizi. Teoremani qo'llang: bu ichidagi sonning moduli. Endi asosiy savol — qavs ichidagi son musbatmi yoki manfiy?`,
          board: [
            {
              type: 'write',
              text: r`3) $\sqrt{(2 - \sqrt{5})^2} = |2 - \sqrt{5}| = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$\sqrt{(2 - \sqrt{5})^2}$ nimaga teng?`,
            choices: [r`$2 - \sqrt{5}$`, r`$\sqrt{5} - 2$`, r`$2 + \sqrt{5}$`, '$3$'],
            answerIndex: 1,
            explanation: r`$\sqrt{5} > 2$, shuning uchun $2 - \sqrt{5} < 0$ va $|2 - \sqrt{5}| = \sqrt{5} - 2$. $\ 2 - \sqrt{5}$ — manfiy son, ildiz esa manfiy bo'lmaydi.`,
          },
        },
        {
          say: r`To'rtinchisi — tenglamalar. Iks kvadrat ayiruv nol butun yuzdan qirq to'qqiz teng nol: iks kvadrat — nol butun yuzdan qirq to'qqiz, iks — plyus-minus nol butun o'ndan yetti. Iks ayiruv uchning kvadrati o'n olti: qavsning o'zi to'rt yoki minus to'rt. Shundan iks — yetti yoki minus bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4a) $x^2 = 0{,}49$ → $x = \pm 0{,}7$`, color: BLUE },
            { type: 'write', text: r`4b) $(x - 3)^2 = 16$ → $x - 3 = \pm 4$`, color: BLUE },
            { type: 'write', text: r`$x = 7$ yoki $x = -1$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi savol. Qirqning ildizi va to'qsonning ildizi orasida nechta butun son bor? Har birini ikki ketma-ket butun son orasida baholang, keyin oradagi butun sonlarni sanang.`,
          board: [
            { type: 'write', text: r`5) $\sqrt{40} < n < \sqrt{90}$`, color: BLUE },
            { type: 'write', text: r`$36 < 40 < 49$, $\ 81 < 90 < 100$` },
          ],
          check: {
            question: r`$\sqrt{40}$ va $\sqrt{90}$ orasida nechta butun son bor?`,
            choices: ['$3$', '$2$', '$50$', '$4$'],
            answerIndex: 0,
            explanation: r`$6 < \sqrt{40} < 7$ va $9 < \sqrt{90} < 10$. Orada $7$, $8$, $9$ — uchta son. Tekshiruv: $7^2 = 49$, $\ 9^2 = 81$ — ikkalasi $40$ va $90$ orasida.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
«$\sqrt{a^2} = a$» deb yozish. Bu faqat $a \ge 0$ da to'g'ri; umumiy holda $\sqrt{a^2} = |a|$: $\ \sqrt{(-5)^2} = 5$.
\end{remark}
\begin{remark}[2-xato]
Ildizni hadlab chiqarish: «$\sqrt{9 + 16} = 3 + 4 = 7$» \emph{noto'g'ri}. To'g'risi: $\sqrt{25} = 5$. Yig'indining ildizi ildizlar yig'indisiga teng emas.
\end{remark}
\begin{remark}[3-xato]
«$\sqrt{25} = \pm 5$» \emph{noto'g'ri}: arifmetik ildiz bitta, $\sqrt{25} = 5$. Ikkita javob \emph{tenglamada} bo'ladi: $x^2 = 25 \Rightarrow x = \pm 5$. Ikkinchi ildizni yo'qotish ham xato.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — a kvadratning ildizini doim a deb yozish. Minus besh kvadratning ildizi minus besh emas, besh! To'g'risi — a ning moduli. Ikkinchisi — ildizni yig'indining har bir hadidan alohida chiqarish. To'qqiz qo'shuv o'n oltining ildizi — yigirma beshning ildizi, besh. Yetti emas!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\sqrt{(-5)^2} = -5$ ✗ $\quad 5$ ✓`, color: RED },
            {
              type: 'write',
              text: r`$\sqrt{9 + 16} = 3 + 4$ ✗ $\quad \sqrt{25} = 5$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — ildiz va tenglamani adashtirish. Yigirma beshning ildizi — bitta son, besh. Plyus-minus besh — bu iks kvadrat teng yigirma besh tenglamaning ildizlari. Tenglamada esa aksincha, minus beshni yo'qotib qo'yish xato.`,
          board: [
            { type: 'write', text: r`$\sqrt{25} = 5$ — bitta son`, color: BLUE },
            { type: 'write', text: r`$x^2 = 25$ → $x = \pm 5$ — ikki ildiz`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. To'rtta tenglikdan faqat bittasi to'g'ri. Har birini ta'rif bilan tekshiring.`,
          board: [{ type: 'write', text: 'Qaysi tenglik to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi tenglik to‘g‘ri?',
            choices: [
              r`$\sqrt{25} = \pm 5$`,
              r`$\sqrt{16 + 9} = 7$`,
              r`$\sqrt{(-4)^2} = 4$`,
              r`$\sqrt{-9} = -3$`,
            ],
            answerIndex: 2,
            explanation: r`$\sqrt{(-4)^2} = |-4| = 4$ — to'g'ri. $\sqrt{25} = 5$ (bitta son); $\ \sqrt{16 + 9} = \sqrt{25} = 5 \ne 7$; $\ \sqrt{-9}$ mavjud emas.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\sqrt{a}$ ($a \ge 0$) — kvadrati $a$ ga teng manfiy bo'lmagan son; manfiy sondan ildiz yo'q.
\item $(\sqrt{a})^2 = a$, $\ \sqrt{a^2} = |a|$.
\item $x^2 = a$: $a > 0$ da $x = \pm\sqrt{a}$, $a = 0$ da $x = 0$, $a < 0$ da ildiz yo'q.
\item Ildizni baholash: $n^2 < a < (n+1)^2 \Rightarrow n < \sqrt{a} < n + 1$.
\item $\sqrt{2}$ — irratsional son; $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$.
\end{itemize}
\textbf{Keyingi mavzular:} kvadrat ildiz xossalari, irratsional ifodalar, kvadrat tenglamalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kvadrat ildiz — kvadrati berilgan songa teng bo'lgan manfiy bo'lmagan son. a kvadratning ildizi — a ning moduli. Iks kvadrat teng musbat son tenglamasining ikki ildizi bor: plyus va minus ildiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\sqrt{a} = b \iff b \ge 0,\ b^2 = a` },
            {
              type: 'formula',
              latex: r`\sqrt{a^2} = |a|, \qquad x^2 = a > 0 \Rightarrow x = \pm\sqrt{a}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Kvadrat ildiz geometriyada — Pifagor teoremasida, algebrada — kvadrat tenglamalarda doim uchraydi. Keyingi darsda ildizlarni ko'paytirish va bo'lish xossalarini o'rganamiz. Mashqlarda ikki savolni unutmang: ildiz ostidagi son manfiy emasmi va javob manfiy emasmi? Omad!`,
          board: [
            { type: 'write', text: 'Keyin: ildiz xossalari, kvadrat tenglamalar' },
            { type: 'write', text: 'Ildiz — doim manfiy emas!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
