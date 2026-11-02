import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 6-sinf. Koordinata tekisligi, aylana va doira — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s4',
  locale: 'uz',
  grade: 6,
  plan: {
    title: 'Koordinata tekisligi, aylana va doira',
    objectives: [
      "Koordinata tekisligida nuqtani koordinatalari bo'yicha belgilay oladi va nuqtaning koordinatalarini o'qiy oladi",
      "Nuqta qaysi chorakda yoki qaysi o'qda yotishini aniqlay oladi",
      'Aylana va doirani, radius va diametrni ajrata oladi, $d = 2r$ ekanini biladi',
      'Aylana uzunligini ($C = 2\\pi r$) va doira yuzini ($S = \\pi r^2$) hisoblay oladi',
      "G'ildirak, stadion, koordinata tekisligidagi aylana kabi masalalarni yecha oladi",
    ],
    prerequisites: ["Son o'qi", 'Manfiy sonlar', "O'nli kasrlar ustida amallar", 'Kvadrat yuzasi'],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: son o'qi",
        goal: "Son o'qi, manfiy sonlar va ikki nuqta orasidagi masofani yangilash",
        keyPoints: [
          "Musbat sonlar 0 dan o'ngda, manfiylar chapda",
          'Ikki son orasidagi masofa — ular orasidagi birliklar soni',
        ],
        exampleIdeas: ['−3 va 2 orasida 5 birlik', '−4 va 3 orasida 7 birlik'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Tekislikdagi joyni ikki son bilan aytish va g'ildirak yo'lini topish savollari",
        keyPoints: [
          "Kinoteatrdagi o'rin ikki son bilan beriladi: qator va o'rin",
          "G'ildirak bir marta aylanganda qancha yo'l bosadi?",
        ],
        exampleIdeas: ["6-qator, 9-o'rin", "diametri 60 sm g'ildirak"],
      },
      {
        id: 'coord-plane',
        kind: 'define',
        title: 'Koordinata tekisligi',
        goal: "O'qlar, koordinata boshi, nuqta koordinatalari va choraklarni kiritish",
        keyPoints: [
          "Ox — abssissalar o'qi, Oy — ordinatalar o'qi, O(0;0) — koordinata boshi",
          'A(x;y): avval x, keyin y',
          "To'rt chorak: I (+;+), II (−;+), III (−;−), IV (+;−)",
          "Ox o'qida y = 0, Oy o'qida x = 0",
        ],
        exampleIdeas: ['A(−3;2)', 'B(2;−3)', 'C(−5;−1) — III chorak'],
      },
      {
        id: 'discover-circle',
        kind: 'discover',
        title: 'Aylanani chizamiz va π sonini topamiz',
        goal: 'Aylana nuqtalari markazdan bir xil uzoqlikda ekanini va C : d nisbati doim bir xil ekanini payqash',
        keyPoints: [
          'Markazdan 5 birlik uzoqlikdagi nuqtalar aylana hosil qiladi',
          'Radius r, diametr d = 2r',
          "Stakan, tarelka, g'ildirak: C : d ≈ 3,14",
        ],
        exampleIdeas: ['d = 7, C ≈ 22', 'd = 20, C ≈ 62,8', 'd = 60, C ≈ 188,4'],
      },
      {
        id: 'formulas',
        kind: 'define',
        title: 'Aylana uzunligi va doira yuzi',
        goal: "Aylana va doira ta'riflari, C = 2πr = πd va S = πr² formulalari",
        keyPoints: [
          'Aylana — chiziq, doira — aylana va uning ichki qismi',
          'C = 2πr = πd',
          'S = πr²',
        ],
        exampleIdeas: ["d = 60 sm g'ildirak: C = 188,4 sm", 'r = 10: C = 62,8'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Zinapoya: koordinatalar orqali masofa → formula → hayotiy → koordinatalardagi aylana → teskari masala',
        keyPoints: [
          'A(−3;2), B(5;2) orasidagi masofa',
          'r = 5 sm: C va S',
          "G'ildirak 100 marta aylanadi",
          'Markazi M(1;1), A(4;1) dan o‘tuvchi aylana',
          'C = 25,12 bo‘yicha doira yuzi',
        ],
        exampleIdeas: [
          'AB = 8',
          'C = 31,4; S = 78,5',
          '188,4 m',
          'r = 3, S = 28,26',
          'r = 4, S = 50,24',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, to'g'risini tushunish",
        keyPoints: [
          "Koordinatalar o'rnini almashtirish",
          'Diametrni radius o‘rniga qo‘yish',
          'Uzunlik va yuza birliklarini adashtirish',
        ],
        exampleIdeas: ['(2;−3) ≠ (−3;2)', 'd = 10: S ≠ 314', 'sm va sm²'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          'Koordinata tekisligida har bir nuqta ikki son bilan beriladi: A(x;y), avval abssissa x, keyin ordinata y.',
          'Aylana — markazdan bir xil masofada yotgan nuqtalar, uning radiusi r, diametri d = 2r, uzunligi C = 2πr = πd.',
          "Doira yuzi S = πr² kvadrat birliklarda o'lchanadi; bu bilimlar grafiklar, funksiyalar va silindr hajmi mavzularida kerak bo'ladi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Son o'qi — yo'nalishi, boshlang'ich nuqtasi $0$ va birlik kesmasi tanlangan to'g'ri chiziq. Musbat sonlar $0$ dan o'ngda, manfiy sonlar esa chapda joylashadi.
\begin{remark}
Son o'qidagi ikki nuqta orasidagi masofa — ular orasidagi birlik kesmalar soni. Masalan, $-3$ va $2$ orasidagi masofa $2 - (-3) = 5$ ga teng.
\end{remark}
Son o'qida har bir nuqtaning o'rnini \emph{bitta} son aniqlaydi. Bugun tekislikdagi nuqtalar bilan ishlaymiz — ular uchun ikkita son kerak bo'ladi.`,
      steps: [
        {
          say: r`Salom! Bugun ikki qiziq narsani o'rganamiz: tekislikda nuqtaning "manzili"ni va aylanani. Avval tanish narsani eslaylik — son o'qini chizaman. Qarang, nol o'rtada, musbat sonlar o'ngda, manfiylar chapda.`,
          board: [
            { type: 'write', text: "Son o'qi", color: BLUE },
            { type: 'line', from: [-7, 0], to: [7, 0] },
            { type: 'point', at: [-3, 0], label: '-3' },
            { type: 'point', at: [0, 0], label: '0' },
            { type: 'point', at: [2, 0], label: '2' },
          ],
        },
        {
          say: r`Minus uch bilan ikki orasida necha birlik bor? Barmoq bilan sanab chiqing: minus uchdan nolgacha uch qadam, noldan ikkigacha yana ikki qadam. Jami besh birlik.`,
          board: [
            { type: 'write', text: '$-3$ dan $2$ gacha: $3 + 2 = 5$ birlik' },
            { type: 'write', text: '$2 - (-3) = 5$', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz sinab ko'ring. Son o'qida minus to'rt va uch orasidagi masofa qancha? Nolgacha va noldan keyingi qadamlarni qo'shishni unutmang.`,
          board: [],
          check: {
            question: r`Son o'qida $-4$ va $3$ orasidagi masofa nechaga teng?`,
            choices: ['$7$', '$1$', '$-7$'],
            answerIndex: 0,
            explanation: r`$-4$ dan $0$ gacha $4$ birlik, $0$ dan $3$ gacha $3$ birlik: $4 + 3 = 7$. Masofa manfiy bo'lmaydi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Kinoteatr chiptasida "6-qator, 9-o'rin" deb yoziladi. Zaldagi joyni topish uchun \textbf{ikkita} son kerak: qator raqami va o'rin raqami. Xuddi shunday, tekislikdagi nuqtaning o'rnini ham ikki son bilan aytish mumkin.
\begin{example}
Velosiped g'ildiragining diametri $60$ sm. G'ildirak bir marta to'liq aylanganda velosiped qancha masofani bosib o'tadi?
\end{example}
G'ildirak chetini lenta bilan o'lchash noqulay. Bugun bunday masalalarni bitta formula bilan yechishni o'rganamiz.`,
      steps: [
        {
          say: r`Kinoga borganmisiz? Chiptada "6-qator, 9-o'rin" deb yozilgan bo'ladi. Qarang, joyni topish uchun bitta son yetmaydi — ikkita son kerak. Tekislikdagi nuqta ham xuddi shunday: unga ikki sondan iborat manzil beramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Kino chiptasi: 6-qator, 9-o'rin", color: BLUE },
            { type: 'write', text: 'Joy = ikkita son!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ikkinchi savol. Velosiped g'ildiragining diametri 60 santimetr. G'ildirak bir marta aylansa, velosiped qancha yo'l bosadi? Siz qanday o'ylaysiz, 60 santimetrmi yoki ko'proqmi? Dars oxirida aniq javob beramiz.`,
          board: [
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'line', from: [-4, 0], to: [4, 0], color: RED },
            { type: 'write', text: "G'ildirak: $d = 60$ sm" },
            { type: 'write', text: '1 marta aylanganda yo‘l $= ?$', color: RED },
          ],
        },
      ],
    },
    /* 3. coordinate plane */
    {
      materialLatex: r`\begin{definition}
Koordinata boshi $O$ nuqtada kesishuvchi ikkita o'zaro perpendikulyar son o'qi \textbf{koordinata tekisligi}ni hosil qiladi. Gorizontal o'q $Ox$ — \textbf{abssissalar o'qi}, vertikal o'q $Oy$ — \textbf{ordinatalar o'qi}.
\end{definition}
Har bir nuqtaga ikki son mos keladi: $A(x;y)$. Birinchi son $x$ — \emph{abssissa}, ikkinchi son $y$ — \emph{ordinata}. Koordinata boshi $O(0;0)$.
\begin{rule}
$A(-3;2)$ nuqtani belgilash uchun:
\begin{enumerate}
\item $O$ dan $Ox$ bo'ylab $3$ birlik chapga boramiz ($x = -3$);
\item so'ng $2$ birlik yuqoriga ko'tarilamiz ($y = 2$).
\end{enumerate}
\end{rule}
O'qlar tekislikni to'rt chorakka ajratadi: I chorak $(+;+)$, II chorak $(-;+)$, III chorak $(-;-)$, IV chorak $(+;-)$.
\begin{remark}
$Ox$ o'qidagi nuqtalarda $y = 0$, $Oy$ o'qidagi nuqtalarda $x = 0$. Bunday nuqtalar hech qaysi chorakka tegishli emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi ikkita son o'qini olib, ularni nol nuqtasida tik qilib kesishtiraman. Gorizontal o'q — $Ox$, abssissalar o'qi. Vertikal o'q — $Oy$, ordinatalar o'qi. Kesishish nuqtasi $O$ — koordinata boshi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Koordinata tekisligi', color: BLUE },
            { type: 'axes' },
            { type: 'write', text: "$Ox$ — abssissalar o'qi" },
            { type: 'write', text: "$Oy$ — ordinatalar o'qi" },
            { type: 'write', text: '$O(0;0)$ — koordinata boshi' },
          ],
        },
        {
          say: r`Nuqtaning manzili ikki son: avval $x$, keyin $y$. $A(-3;2)$ ni qo'yamiz: boshidan 3 birlik chapga, keyin 2 birlik yuqoriga. $B(2;-3)$ uchun esa 2 birlik o'ngga va 3 birlik pastga. Qarang, tartib juda muhim!`,
          board: [
            { type: 'point', at: [-3, 2], label: 'A(-3;2)' },
            { type: 'point', at: [2, -3], label: 'B(2;-3)' },
            { type: 'write', text: 'Avval $x$, keyin $y$: $A(x;y)$', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`O'qlar tekislikni to'rt bo'lakka — choraklarga bo'ladi. Birinchi chorakda ikkala son musbat, ikkinchida $x$ manfiy, uchinchida ikkalasi manfiy, to'rtinchida $y$ manfiy. O'qning ustidagi nuqtalar esa hech qaysi chorakka kirmaydi.`,
          board: [
            { type: 'write', text: 'I $(+;+)$ · II $(-;+)$' },
            { type: 'write', text: 'III $(-;-)$ · IV $(+;-)$' },
            { type: 'write', text: '$Ox$ da $y = 0$, $Oy$ da $x = 0$', color: BLUE },
          ],
        },
        {
          say: r`Tekshirib ko'ramiz. $C(-5;-1)$ nuqta qaysi chorakda yotadi? Ishoralarga qarang: $x$ ham, $y$ ham manfiy.`,
          board: [{ type: 'point', at: [-5, -1], label: 'C(-5;-1)' }],
          check: {
            question: r`$C(-5;-1)$ nuqta qaysi chorakda yotadi?`,
            choices: ['I', 'II', 'III', 'IV'],
            answerIndex: 2,
            explanation: r`Ishoralar $(-;-)$ — bu III chorak: nuqta koordinata boshidan chapda va pastda.`,
          },
        },
      ],
    },
    /* 4. discover circle */
    {
      materialLatex: r`Koordinata boshidan $5$ birlik uzoqlikdagi nuqtalarni belgilaymiz: $A(5;0)$, $B(0;5)$, $C(-5;0)$, $D(0;-5)$ va boshqalar. Bunday nuqtalar ko'p bo'lsa, ular yopiq egri chiziq — \textbf{aylana}ni hosil qiladi.

Markazni aylananing nuqtasi bilan tutashtiruvchi kesma — \textbf{radius} ($r$). Markazdan o'tib, aylananing ikki nuqtasini tutashtiruvchi kesma — \textbf{diametr} ($d$):
\[ d = 2r. \]
Turli dumaloq buyumlarning aylana uzunligi $C$ va diametri $d$ ni o'lchaymiz:
\begin{itemize}
\item stakan: $d = 7$ sm, $C \approx 22$ sm, $C : d \approx 3{,}14$;
\item tarelka: $d = 20$ sm, $C \approx 62{,}8$ sm, $C : d \approx 3{,}14$;
\item g'ildirak: $d = 60$ sm, $C \approx 188{,}4$ sm, $C : d \approx 3{,}14$.
\end{itemize}
Nisbat har doim bir xil! Bu son $\pi$ (\emph{pi}) harfi bilan belgilanadi: $\pi \approx 3{,}14$.`,
      steps: [
        {
          say: r`Endi koordinata tekisligida aylana chizamiz. Markazni $O$ nuqtaga qo'yaman va undan 5 birlik uzoqlikdagi nuqtalarni belgilayman: o'ngda, tepada, chapda, pastda. Shunday nuqtalar juda ko'p bo'lsa, qarang — aylana hosil bo'ladi!`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [5, 0], label: 'A' },
            { type: 'point', at: [0, 5], label: 'B' },
            { type: 'point', at: [-5, 0], label: 'C' },
            { type: 'point', at: [0, -5], label: 'D' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'write', text: 'Aylana: markazdan bir xil uzoqlik', color: BLUE },
          ],
        },
        {
          say: r`Markazdan aylanagacha bo'lgan kesma — radius, uni $r$ bilan belgilaymiz. Markazdan o'tib, aylananing ikki nuqtasini tutashtiruvchi kesma — diametr. Diametr ikkita radiusdan iborat, ya'ni $d = 2r$.`,
          board: [
            { type: 'line', from: [0, 0], to: [4, -3], color: RED },
            { type: 'line', from: [-3, -4], to: [3, 4], color: BLUE },
            { type: 'write', text: 'Radius $r = 5$ (qizil)', color: RED },
            { type: 'write', text: 'Diametr $d = 2r = 10$ (ko‘k)', color: BLUE },
          ],
        },
        {
          say: r`Endi tajriba. Stakan, tarelka va g'ildirakni ip bilan o'lchaymiz: diametri 7 bo'lsa aylana uzunligi taxminan 22, diametri 20 bo'lsa — 62,8, diametri 60 bo'lsa — 188,4. Har birida uzunlikni diametrga bo'ling. Nima sezdingiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Stakan: $22 : 7 \\approx 3{,}14$' },
            { type: 'write', text: 'Tarelka: $62{,}8 : 20 = 3{,}14$' },
            { type: 'write', text: "G'ildirak: $188{,}4 : 60 = 3{,}14$" },
          ],
          check: {
            question: r`Har qanday aylanada uzunlikning diametrga nisbati $C : d$ taxminan nechaga teng?`,
            choices: ['$3{,}14$', '$2$', '$6{,}28$'],
            answerIndex: 0,
            explanation: r`Barcha o'lchashlarda $C : d \approx 3{,}14$ chiqdi. Bu son $\pi$ deb ataladi.`,
          },
        },
      ],
    },
    /* 5. formulas */
    {
      materialLatex: r`\begin{definition}
\textbf{Aylana} — tekislikdagi berilgan $O$ nuqtadan (markazdan) bir xil masofada yotgan barcha nuqtalardan iborat chiziq. \textbf{Doira} — aylana va uning ichidagi tekislik qismi.
\end{definition}
\begin{rule}
Aylana uzunligi:
\[ C = 2\pi r = \pi d, \qquad \pi \approx 3{,}14. \]
Doira yuzi:
\[ S = \pi r^2. \]
\end{rule}
\begin{example}
Velosiped g'ildiragining diametri $60$ sm. Bir aylanishda u qancha yo'l bosadi?
\end{example}
\begin{solution}
G'ildirak bir aylanishda o'z aylanasi uzunligicha yo'l bosadi: $C = \pi d = 3{,}14 \cdot 60 = 188{,}4$ sm.
\end{solution}
\begin{remark}
Aylana uzunligi chiziq uzunligi (sm, m), doira yuzi esa kvadrat birliklarda (sm$^2$, m$^2$) o'lchanadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi aniq ta'riflaymiz. Aylana — bu chiziq, xuddi uzuk kabi. Doira esa aylana va uning ichidagi hamma qism, xuddi tanga kabi. Aylananing uzunligi bor, doiraning esa yuzi bor.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Aylana — chiziq (uzuk)', color: BLUE },
            { type: 'write', text: 'Doira — aylana va uning ichi (tanga)', color: BLUE },
            { type: 'circle', center: [0, 0], r: 3 },
            { type: 'point', at: [0, 0], label: 'O' },
          ],
        },
        {
          say: r`Tajribadan chiqqan xulosa: aylana uzunligi diametrdan $\pi$ marta katta, ya'ni $C = \pi d$. Diametr ikki radius bo'lgani uchun $C = 2\pi r$. Doira yuzi esa radius kvadratini $\pi$ ga ko'paytirib topiladi: $S = \pi r^2$. Bu ikki formulani ramkaga olamiz.`,
          board: [
            { type: 'formula', latex: 'C = 2\\pi r = \\pi d' },
            { type: 'box', color: RED },
            { type: 'formula', latex: 'S = \\pi r^2' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Darsning boshidagi g'ildirakka qaytamiz. Diametri 60 santimetr, demak bir aylanishda $3{,}14 \cdot 60 = 188{,}4$ santimetr yo'l bosadi. Bu diametrdan uch martadan ham ko'proq! Endi siz hisoblang.`,
          board: [
            { type: 'write', text: "G'ildirak: $C = 3{,}14 \\cdot 60 = 188{,}4$ sm", color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Radiusi $10$ sm bo'lgan aylananing uzunligini toping ($\pi \approx 3{,}14$).`,
            choices: ['$62{,}8$ sm', '$31{,}4$ sm', '$314$ sm'],
            answerIndex: 0,
            explanation: r`$C = 2\pi r = 2 \cdot 3{,}14 \cdot 10 = 62{,}8$ sm. $31{,}4$ — bu $\pi \cdot 10$, ya'ni radiusni diametr deb olish xatosi.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$A(-3;2)$ va $B(5;2)$ nuqtalar orasidagi masofani toping.
\end{example}
\begin{solution}
Ordinatalar teng, demak $AB$ kesma $Ox$ ga parallel. $AB = 5 - (-3) = 8$.
\end{solution}
\begin{example}
Radiusi $5$ sm bo'lgan aylana uzunligini va doira yuzini toping.
\end{example}
\begin{solution}
$C = 2 \cdot 3{,}14 \cdot 5 = 31{,}4$ sm, \quad $S = 3{,}14 \cdot 5^2 = 3{,}14 \cdot 25 = 78{,}5$ sm$^2$.
\end{solution}
\begin{example}
Diametri $60$ sm bo'lgan g'ildirak $100$ marta aylandi. Velosiped necha metr yo'l bosdi?
\end{example}
\begin{solution}
Bir aylanishda $188{,}4$ sm, $100$ aylanishda $188{,}4 \cdot 100 = 18\,840$ sm $= 188{,}4$ m.
\end{solution}
\begin{example}
Markazi $M(1;1)$ bo'lgan aylana $A(4;1)$ nuqtadan o'tadi. Uning radiusi, eng yuqori va eng chap nuqtalari, uzunligi va yuzini toping.
\end{example}
\begin{solution}
$M$ va $A$ ning ordinatalari teng: $r = MA = 4 - 1 = 3$. Eng yuqori nuqta $(1;4)$, eng chap nuqta $(-2;1)$. $C = 2 \cdot 3{,}14 \cdot 3 = 18{,}84$, $S = 3{,}14 \cdot 9 = 28{,}26$.
\end{solution}
\begin{example}[qiyinroq]
Aylana uzunligi $25{,}12$ sm. Shu aylana bilan chegaralangan doira yuzini toping.
\end{example}
\begin{solution}
$r = C : (2\pi) = 25{,}12 : 6{,}28 = 4$ sm. $S = 3{,}14 \cdot 16 = 50{,}24$ sm$^2$.
\end{solution}`,
      steps: [
        {
          say: r`Misollarni osonidan boshlaymiz. $A(-3;2)$ va $B(5;2)$ nuqtalarni qo'yamiz. Qarang, ikkalasi bir balandlikda — ordinatalari teng. Demak masofani son o'qidagidek sanaymiz: minus uchdan beshgacha sakkiz birlik.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [-3, 2], label: 'A' },
            { type: 'point', at: [5, 2], label: 'B' },
            { type: 'line', from: [-3, 2], to: [5, 2], color: RED },
            { type: 'write', text: '1) $A(-3;2)$, $B(5;2)$', color: BLUE },
            { type: 'write', text: '$AB = 5 - (-3) = 8$', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi misol: radius 5 santimetr. Uzunlik: ikki ko'paytirish 3,14 ko'paytirish 5 — 31,4 santimetr. Yuza: 3,14 ko'paytirish 5 ning kvadrati, ya'ni 25 — 78,5 kvadrat santimetr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2) $r = 5$ sm', color: BLUE },
            { type: 'write', text: '$C = 2 \\cdot 3{,}14 \\cdot 5 = 31{,}4$ sm' },
            { type: 'write', text: '$S = 3{,}14 \\cdot 25 = 78{,}5$ sm$^2$', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi hayotiy: g'ildirak 100 marta aylandi. Bir aylanishda 188,4 santimetr, 100 marta — 18 840 santimetr. Santimetrni metrga o'tkazish uchun 100 ga bo'lamiz: 188,4 metr.`,
          board: [
            { type: 'write', text: '3) $d = 60$ sm, 100 marta aylandi', color: BLUE },
            { type: 'write', text: '$188{,}4 \\cdot 100 = 18\\,840$ sm' },
            { type: 'write', text: '$= 188{,}4$ m', color: GREEN },
          ],
          check: {
            question: r`Diametri $50$ sm bo'lgan g'ildirak $10$ marta aylandi. U qancha yo'l bosdi?`,
            choices: ['$15{,}7$ m', '$157$ m', '$1{,}57$ m', '$31{,}4$ m'],
            answerIndex: 0,
            explanation: r`Bir aylanishda $3{,}14 \cdot 50 = 157$ sm, $10$ marta — $1570$ sm $= 15{,}7$ m.`,
          },
        },
        {
          say: r`To'rtinchi misol ikki mavzuni birlashtiradi. Markazi $M(1;1)$ bo'lgan aylana $A(4;1)$ nuqtadan o'tadi. $M$ va $A$ bir balandlikda, shuning uchun radius $4 - 1 = 3$. Endi aylanani chizaman: markazdan har tomonga 3 birlik.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [1, 1], label: 'M' },
            { type: 'point', at: [4, 1], label: 'A' },
            { type: 'line', from: [1, 1], to: [4, 1], color: RED },
            { type: 'circle', center: [1, 1], r: 3 },
            { type: 'write', text: '4) $M(1;1)$, $A(4;1)$', color: BLUE },
            { type: 'write', text: '$r = MA = 4 - 1 = 3$' },
          ],
        },
        {
          say: r`Eng yuqori nuqta markazdan 3 birlik tepada: $(1;4)$. Uzunlik $2 \cdot 3{,}14 \cdot 3 = 18{,}84$, yuza $3{,}14 \cdot 9 = 28{,}26$. Endi siz ayting: aylananing eng chap nuqtasi qayerda?`,
          board: [
            { type: 'point', at: [1, 4], label: '(1;4)' },
            { type: 'write', text: '$C = 2 \\cdot 3{,}14 \\cdot 3 = 18{,}84$' },
            { type: 'write', text: '$S = 3{,}14 \\cdot 9 = 28{,}26$', color: GREEN },
          ],
          check: {
            question: r`Markazi $M(1;1)$, radiusi $3$ bo'lgan aylananing eng chap nuqtasi qaysi?`,
            choices: ['$(-2;1)$', '$(1;-2)$', '$(-3;1)$'],
            answerIndex: 0,
            explanation: r`Markazdan $3$ birlik chapga: abssissa $1 - 3 = -2$, ordinata o'zgarmaydi — $(-2;1)$. $(1;-2)$ esa eng pastki nuqta.`,
          },
        },
        {
          say: r`Oxirgisi teskari masala: aylana uzunligi 25,12 santimetr, doira yuzini topish kerak. Avval radiusni topamiz: uzunlikni $2\pi$, ya'ni 6,28 ga bo'lamiz — 4 chiqadi. Keyin yuza: 3,14 ko'paytirish 16 — 50,24 kvadrat santimetr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) $C = 25{,}12$ sm, $S = ?$', color: BLUE },
            { type: 'write', text: '$r = 25{,}12 : 6{,}28 = 4$ sm' },
            { type: 'write', text: '$S = 3{,}14 \\cdot 16 = 50{,}24$ sm$^2$', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Koordinatalar o'rnini almashtirish. $(2;-3)$ va $(-3;2)$ — turli nuqtalar: birinchisi IV chorakda, ikkinchisi II chorakda. Har doim avval $x$, keyin $y$.
\end{remark}
\begin{remark}[2-xato]
Diametrni radius o'rniga qo'yish. $d = 10$ bo'lsa, $S = 3{,}14 \cdot 10^2 = 314$ — \emph{noto'g'ri}. Avval $r = d : 2 = 5$, so'ng $S = 3{,}14 \cdot 25 = 78{,}5$.
\end{remark}
\begin{remark}[3-xato]
Formulalar va birliklarni adashtirish: yuza uchun $2\pi r$ ishlatish yoki yuzani sm da yozish. Uzunlik — sm, yuza — sm$^2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: koordinatalar o'rnini almashtirish. $(2;-3)$ va $(-3;2)$ ni chizaman — qarang, ular butunlay boshqa joyda, hatto boshqa choraklarda! Har doim avval $x$, keyin $y$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [2, -3], label: '(2;-3)' },
            { type: 'point', at: [-3, 2], label: '(-3;2)' },
            { type: 'write', text: '$(2;-3) \\ne (-3;2)$', color: RED },
          ],
        },
        {
          say: r`Ikkinchi xato: diametr berilganda uni to'g'ridan-to'g'ri formulaga qo'yish. Diametr 10 bo'lsa, yuzani 314 deb yozishadi — bu xato! Avval diametrni ikkiga bo'lib, radiusni topamiz: 5. Keyin $3{,}14 \cdot 25 = 78{,}5$.`,
          board: [
            { type: 'write', text: '$d = 10$: $S = 3{,}14 \\cdot 100 = 314$ ✗', color: RED },
            { type: 'write', text: '$r = 5$: $S = 3{,}14 \\cdot 25 = 78{,}5$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: formulalarni va birliklarni aralashtirish. Uzunlik santimetrda, yuza esa kvadrat santimetrda o'lchanadi. Tekshiramiz: diametri 8 bo'lgan doira yuzi qancha?`,
          board: [
            { type: 'write', text: 'Uzunlik: sm · Yuza: sm$^2$', color: BLUE },
            { type: 'underline', color: BLUE },
          ],
          check: {
            question: r`Diametri $8$ sm bo'lgan doiraning yuzini toping ($\pi \approx 3{,}14$).`,
            choices: ['$50{,}24$ sm$^2$', '$200{,}96$ sm$^2$', '$25{,}12$ sm'],
            answerIndex: 0,
            explanation: r`$r = 8 : 2 = 4$, $S = 3{,}14 \cdot 16 = 50{,}24$ sm$^2$. $200{,}96$ — diametrni kvadratga ko'tarish xatosi, $25{,}12$ — bu aylana uzunligi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Koordinata tekisligida nuqta ikki son bilan beriladi: $A(x;y)$ — avval abssissa, keyin ordinata.
\item To'rt chorak: I $(+;+)$, II $(-;+)$, III $(-;-)$, IV $(+;-)$; o'qlarda $x = 0$ yoki $y = 0$.
\item Aylana — markazdan bir xil masofadagi nuqtalar; $d = 2r$.
\item $C = 2\pi r = \pi d$, \quad $S = \pi r^2$, \quad $\pi \approx 3{,}14$.
\end{itemize}
\textbf{Keyingi mavzular:} funksiyalar grafiklari koordinata tekisligida chiziladi, aylana va doira esa silindr, konus va shar mavzularida yana uchraydi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Tekislikdagi har bir nuqtaning manzili ikki son: avval $x$, keyin $y$. Aylana — markazdan bir xil uzoqlikdagi nuqtalar, diametr ikki radiusga teng. Uzunlik $2\pi r$, yuza $\pi r^2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: '$A(x;y)$: avval $x$, keyin $y$' },
            { type: 'write', text: '$d = 2r$, $\\pi \\approx 3{,}14$' },
            { type: 'formula', latex: 'C = 2\\pi r, \\qquad S = \\pi r^2' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Koordinata tekisligi kelgusida eng ko'p ishlatadigan "xaritamiz" bo'ladi — unda funksiyalar grafiklarini chizamiz. Aylana va doira esa silindr va shar mavzularida yana kerak bo'ladi. Endi mashqlarni bajaring, siz albatta uddalaysiz!`,
          board: [{ type: 'write', text: 'Keyin: grafiklar, silindr, shar', color: GREEN }],
        },
      ],
    },
  ],
};
