import type { GoldenLesson } from '../index';
import type { BoardAction } from '../../features/stage';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Xaltadagi sharlar: har bir shar — doiracha va uning rangi harfi (Q — qizil, K — ko'k). */
function bag(red: number, blue: number): BoardAction[] {
  const out: BoardAction[] = [
    {
      type: 'polygon',
      points: [
        [-5, -4],
        [5, -4],
        [5, 1],
        [-5, 1],
      ],
    },
  ];
  for (let i = 0; i < red + blue; i++) {
    const x = -4 + (i % 5) * 2;
    const y = i < 5 ? -0.5 : -2.7;
    out.push({ type: 'circle', center: [x, y], r: 0.8 });
    out.push({ type: 'point', at: [x, y], label: i < red ? 'Q' : 'K' });
  }
  return out;
}

/** Ikki kubik: 6×6 jadval (ustun — 1-kubik, qator — 2-kubik), yig'indisi 7 bo'lgan kataklar belgilanadi. */
function diceGrid(): BoardAction[] {
  const out: BoardAction[] = [];
  for (let k = 0; k <= 6; k++) {
    out.push({ type: 'line', from: [-3 + k, -3.5], to: [-3 + k, 2.5] });
    out.push({ type: 'line', from: [-3, -3.5 + k], to: [3, -3.5 + k] });
  }
  for (let i = 1; i <= 6; i++) {
    out.push({ type: 'point', at: [-3.5 + i, 3], label: String(i) });
    out.push({ type: 'point', at: [-3.8, 3 - i], label: String(i) });
    out.push({ type: 'point', at: [-3.5 + i, 3 - (7 - i)], label: '7' });
  }
  return out;
}

/** 6-sinf. Tasodifiy hodisalar va ehtimollik (klassik ta'rif) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s6',
  locale: 'uz',
  grade: 6,
  plan: {
    title: 'Tasodifiy hodisalar va ehtimollik',
    objectives: [
      "Muqarrar, mumkin bo'lmagan va tasodifiy hodisalarni ajrata oladi",
      'Tajribaning barcha teng imkoniyatli natijalarini sanab chiqa oladi',
      'Hodisa ehtimolini P(A) = m/n formulasi bilan hisoblay oladi',
      "Ehtimollik 0 dan 1 gacha bo'lishini tushunadi va javobni tekshira oladi",
      'Ikki kubik, shar va kartochkalarga doir masalalarni yecha oladi',
    ],
    prerequisites: ['Oddiy kasrlar va ularni qisqartirish', 'Nisbat', "Bo'luvchi va karrali"],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: qism va butun',
        goal: 'Butunning qismini kasr bilan ifodalash va kasrni qisqartirishni yangilash',
        keyPoints: ['8 ta sharning 3 tasi — 3/8 qism', 'Kasrni qisqartirish: 3/6 = 1/2'],
        exampleIdeas: ['3/8', '6/20 = 3/10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak? Adolatli o‘yin',
        goal: "Tasodif bilan bog'liq savollar: kim boshlaydi, qaysi rang ko'proq chiqadi",
        keyPoints: [
          'Tanga tashlash — adolatli',
          'Xaltada 3 qizil, 5 ko‘k: qaysi biri ko‘proq chiqadi?',
        ],
        exampleIdeas: ['tanga: gerb yoki raqam', '3 qizil va 5 ko‘k shar'],
      },
      {
        id: 'events',
        kind: 'define',
        title: 'Tasodifiy, muqarrar va mumkin bo‘lmagan hodisalar',
        goal: 'Hodisa turlarini kubik misolida ajratish',
        keyPoints: [
          "Natijani oldindan aytib bo'lmasa — tasodifiy hodisa",
          'Doim ro‘y beradi — muqarrar hodisa',
          'Hech qachon ro‘y bermaydi — mumkin bo‘lmagan hodisa',
        ],
        exampleIdeas: ['5 tushdi — tasodifiy', '7 dan kichik — muqarrar', '7 tushdi — mumkin emas'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Teng imkoniyatli natijalar',
        goal: "Natijalarni sanash va ko'p tajribada chastota ulushga yaqinlashishini payqash",
        keyPoints: [
          'Tanga: 2 natija, kubik: 6 natija',
          '600 marta tashlansa, 6 taxminan 100 marta tushadi',
          'Imkoniyat = qulay natijalar ulushi',
        ],
        exampleIdeas: ['600 : 6 = 100', '3 ta juft son 6 tadan'],
      },
      {
        id: 'definition',
        kind: 'define',
        title: 'Ehtimollikning ta’rifi',
        goal: 'Klassik ta’rif P(A) = m/n va 0 ≤ P(A) ≤ 1',
        keyPoints: [
          'n — barcha teng imkoniyatli natijalar soni',
          'm — A ga qulay natijalar soni',
          'P(A) = m/n, 0 ≤ P(A) ≤ 1',
          'Muqarrar hodisa — 1, mumkin bo‘lmagan — 0',
        ],
        exampleIdeas: ['P(qizil) = 3/8', 'P(juft) = 3/6 = 1/2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan olimpiadagacha',
        goal: 'Zinapoya: sharlar → kartochkalar → ikki kubik → teskari masala',
        keyPoints: [
          'Uch rangli shar',
          '1 dan 20 gacha kartochkalar',
          "Ikki kubik, yig'indi 7",
          "Ehtimollik berilgan, sharlar soni noma'lum",
        ],
        exampleIdeas: [
          '5 qizil, 3 ko‘k, 2 yashil → 1/2',
          '3 ga karrali → 3/10',
          '6/36 = 1/6',
          '4/(4 + b) = 1/3 → b = 8',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "Qolgan natijalarga bo'lish (3/5 o'rniga 3/8)",
          "Ikki kubikda «yig'indi 7» ni bitta natija deb hisoblash",
          'Ehtimollik 1 dan katta chiqishi — xato belgisi',
        ],
        exampleIdeas: ['3/5 ✗ → 3/8 ✓', '1/11 ✗ → 1/6 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Natijasini oldindan aytib bo'lmaydigan hodisa tasodifiy; muqarrar hodisaning ehtimoli 1, mumkin bo'lmagan hodisaniki 0.",
          'Teng imkoniyatli natijalarda P(A) = m/n, bunda n — barcha natijalar soni, m — A ga qulay natijalar soni.',
          "Ehtimollik doim 0 va 1 orasida bo'ladi; qulay natijalar barcha natijalarga bo'linadi, ikki kubikda esa 36 ta natija sanaladi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Butunning qismini kasr bilan ifodalaymiz: maxraj — butun nechta teng qismdan iboratligi, surat — ulardan nechtasi olinganligi.
\begin{example}
Xaltada $8$ ta shar bor, ulardan $3$ tasi qizil. Qizil sharlar barcha sharlarning qanday qismini tashkil qiladi?
\end{example}
\begin{solution}
$\frac{3}{8}$ qismini.
\end{solution}
Kasrni surat va maxrajini bir xil songa bo'lib qisqartiramiz: $\frac{3}{6} = \frac{1}{2}$, $\ \frac{6}{20} = \frac{3}{10}$.`,
      steps: [
        {
          say: r`Salom! Bugun matematikaning juda qiziq bo'limini boshlaymiz — tasodif haqidagi fan. Avval kasrlarni eslaylik. Qarang, xaltada sakkizta shar bor: uchtasi qizil, beshtasi ko'k. Qizillar barcha sharlarning sakkizdan uch qismi.`,
          board: [
            { type: 'write', text: 'Qism va butun', color: BLUE },
            ...bag(3, 5),
            { type: 'write', text: r`Qizil: $\frac{3}{8}$ qism, ko'k: $\frac{5}{8}$ qism` },
          ],
        },
        {
          say: r`Kasrni qisqartirishni ham eslaymiz: surat va maxrajni bir xil songa bo'lamiz. Qani, yigirmadan oltini qisqartiring!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{3}{6} = \frac{1}{2}$`, color: GREEN },
            { type: 'write', text: r`$\frac{6}{20} = \ ?$`, color: RED },
          ],
          check: {
            question: r`$\frac{6}{20}$ kasrni qisqartiring.`,
            choices: [r`$\frac{3}{10}$`, r`$\frac{1}{3}$`, r`$\frac{3}{20}$`, r`$\frac{2}{5}$`],
            answerIndex: 0,
            explanation: r`Surat va maxrajni $2$ ga bo'lamiz: $\frac{6}{20} = \frac{3}{10}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Kundalik hayotda ko'p narsa tasodifga bog'liq: tanga qaysi tomoni bilan tushadi, ertaga yomg'ir yog'adimi, lotereyada yutuq chiqadimi. Natijani aniq aytib bo'lmaydi, lekin uning \emph{qanchalik imkoniyatli} ekanini son bilan o'lchash mumkin.
\begin{example}
Xaltada $3$ ta qizil va $5$ ta ko'k shar bor. Tavakkaliga bitta shar olinadi. Qaysi rangdagi shar chiqishi ko'proq imkoniyatli?
\end{example}
Ko'k sharlar ko'p, shuning uchun ko'k shar chiqishi imkoniyatliroq. Bugun bu imkoniyatni aniq son bilan ifodalashni o'rganamiz.`,
      steps: [
        {
          say: r`Futbol o'yini oldidan hakam tanga tashlaydi. Nega aynan tanga? Chunki gerb ham, raqam ham bir xil imkoniyat bilan tushadi — bu adolatli. Ammo tanga qaysi tomoni bilan tushishini hech kim oldindan aytib berolmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tanga: gerb yoki raqam?', color: BLUE },
            { type: 'circle', center: [-3, -1], r: 2 },
            { type: 'point', at: [-3, -1], label: 'gerb' },
            { type: 'circle', center: [3, -1], r: 2 },
            { type: 'point', at: [3, -1], label: 'raqam' },
          ],
        },
        {
          say: r`Endi xaltaga qaytamiz: uchta qizil, beshta ko'k shar. Ko'zni yumib bitta shar olsak, qaysi rang ko'proq chiqadi deb o'ylaysiz? Ko'k, albatta — ular ko'proq. Lekin "ko'proq" qanchaga? Buni son bilan o'lchash mumkinmi?`,
          board: [
            { type: 'newPage' },
            ...bag(3, 5),
            { type: 'write', text: "Qaysi rang ko'proq chiqadi?", color: RED },
          ],
        },
      ],
    },
    /* 3. events */
    {
      materialLatex: r`\begin{definition}
Tajriba natijasini oldindan aytib bo'lmasa, u ro'y berishi ham, ro'y bermasligi ham mumkin bo'lgan hodisa \textbf{tasodifiy hodisa} deyiladi. Tajribada doim ro'y beradigan hodisa \textbf{muqarrar}, hech qachon ro'y bermaydigan hodisa \textbf{mumkin bo'lmagan} hodisa deyiladi.
\end{definition}
\begin{example}
O'yin kubigi (yoqlarida $1$ dan $6$ gacha ochkolar) tashlanadi.
\begin{itemize}
\item «$5$ ochko tushdi» — tasodifiy hodisa;
\item «$7$ dan kichik ochko tushdi» — muqarrar hodisa;
\item «$7$ ochko tushdi» — mumkin bo'lmagan hodisa.
\end{itemize}
\end{example}`,
      steps: [
        {
          say: r`Avval hodisalarni ajratamiz. O'yin kubigini tashlaymiz: yoqlarida birdan oltigacha ochko bor. "Besh tushadi" — bo'lishi ham, bo'lmasligi ham mumkin. Bunday hodisa tasodifiy deyiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Kubik: $1, 2, 3, 4, 5, 6$', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-2, -4],
                [2, -4],
                [2, 0],
                [-2, 0],
              ],
            },
            { type: 'point', at: [-1, -1], label: '' },
            { type: 'point', at: [1, -1], label: '' },
            { type: 'point', at: [0, -2], label: '' },
            { type: 'point', at: [-1, -3], label: '' },
            { type: 'point', at: [1, -3], label: '' },
            { type: 'write', text: '«$5$ tushdi» — tasodifiy' },
          ],
        },
        {
          say: r`"Yettidan kichik son tushadi" — bu doim bo'ladi, chunki kubikda eng kattasi olti. Bu muqarrar hodisa. "Yetti tushadi" esa hech qachon bo'lmaydi — mumkin bo'lmagan hodisa.`,
          board: [
            { type: 'write', text: '«$7$ dan kichik» — muqarrar', color: GREEN },
            { type: 'write', text: '«$7$ tushdi» — mumkin emas', color: RED },
          ],
        },
        {
          say: r`Qani, o'zingiz ajrating. Hodisani o'qing va o'ylab ko'ring: u doim bo'ladimi, hech qachon bo'lmaydimi yoki goh bo'ladi, goh yo'q?`,
          board: [],
          check: {
            question: 'Kubik tashlandi. «Juft son tushdi» qanday hodisa?',
            choices: ['Tasodifiy', 'Muqarrar', "Mumkin bo'lmagan"],
            answerIndex: 0,
            explanation: r`Juft son ($2, 4, 6$) tushishi ham, tushmasligi ham mumkin — hodisa tasodifiy.`,
          },
        },
      ],
    },
    /* 4. discover */
    {
      materialLatex: r`Tajribaning natijalari \textbf{teng imkoniyatli} deyiladi, agar ulardan hech biri boshqalaridan ko'ra tez-tez ro'y berishga asos bo'lmasa. Tanga tashlashda $2$ ta, kubik tashlashda $6$ ta teng imkoniyatli natija bor.

Kubikni ko'p marta tashlaymiz. Masalan, $600$ marta tashlansa, har bir ochko taxminan $600 : 6 = 100$ marta tushadi; juft son esa taxminan $300$ marta, ya'ni tashlashlarning yarmida tushadi. Demak, «juft son» hodisasining imkoniyati $\frac{3}{6} = \frac{1}{2}$ ulush bilan o'lchanadi: $6$ ta natijadan $3$ tasi bu hodisaga «qulay».`,
      steps: [
        {
          say: r`Kubik tashlaganda oltita natija bo'lishi mumkin va ularning hech biri boshqasidan "ustun" emas — ular teng imkoniyatli. Agar kubikni olti yuz marta tashlasak, har bir son taxminan necha marta tushadi deb o'ylaysiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '6 ta teng imkoniyatli natija', color: BLUE },
            { type: 'write', text: '$600$ marta tashlaymiz' },
            { type: 'write', text: r`Har bir son $\approx 600 : 6 = 100$ marta` },
          ],
        },
        {
          say: r`Juft sonlar uchta: ikki, to'rt, olti. Demak juft son taxminan uch yuz marta tushadi — yarim hollarda. Oltita natijadan uchtasi bizga "qulay", ulushi oltidan uch, ya'ni yarim. Mana shu ulush imkoniyatning o'lchovi!`,
          board: [
            { type: 'write', text: r`Juft: $2, 4, 6$ — $3$ ta` },
            {
              type: 'write',
              text: r`$\approx 300$ marta, ulush $\frac{3}{6} = \frac{1}{2}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Kubik $600$ marta tashlansa, «$5$ dan katta son» taxminan necha marta tushadi?`,
            choices: [r`$100$`, r`$200$`, r`$300$`, r`$500$`],
            answerIndex: 0,
            explanation: r`$5$ dan katta faqat $6$ — bitta natija. $600 : 6 = 100$ marta.`,
          },
        },
      ],
    },
    /* 5. definition */
    {
      materialLatex: r`\begin{definition}[ehtimollik]
Tajribaning barcha natijalari teng imkoniyatli bo'lsin. $A$ hodisaning \textbf{ehtimoli} deb
\[ P(A) = \frac{m}{n} \]
songa aytiladi, bunda $n$ — barcha natijalar soni, $m$ — $A$ hodisaga qulay natijalar soni.
\end{definition}
Har doim $0 \le m \le n$, shuning uchun $0 \le P(A) \le 1$. Muqarrar hodisa uchun $m = n$, $P = 1$; mumkin bo'lmagan hodisa uchun $m = 0$, $P = 0$.
\begin{rule}
\begin{enumerate}
\item Barcha teng imkoniyatli natijalarni sanang: $n$.
\item Hodisaga qulay natijalarni sanang: $m$.
\item $P(A) = \frac{m}{n}$ ni yozing va kasrni qisqartiring.
\end{enumerate}
\end{rule}
\begin{example}
$3$ qizil va $5$ ko'k shardan biri olinadi: $n = 8$, $m = 3$, $P(\text{qizil}) = \frac{3}{8}$.
\end{example}`,
      steps: [
        {
          say: r`Endi ta'rif. Hodisaning ehtimoli — qulay natijalar sonining barcha natijalar soniga nisbati. Harflar bilan: $P(A) = \frac{m}{n}$. P — inglizcha "probability", ya'ni ehtimollik so'zidan olingan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ehtimollik', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$n$ — barcha natijalar, $m$ — qulay natijalar` },
          ],
        },
        {
          say: r`Qulay natijalar barcha natijalardan ko'p bo'lolmaydi, shuning uchun ehtimollik noldan birgacha. Muqarrar hodisada hamma natija qulay — ehtimol bir. Mumkin bo'lmagan hodisada qulay natija yo'q — ehtimol nol.`,
          board: [
            { type: 'formula', latex: r`0 \le P(A) \le 1` },
            { type: 'line', from: [-6, -4], to: [6, -4] },
            { type: 'point', at: [-6, -4], label: '0' },
            { type: 'point', at: [0, -4], label: '1/2' },
            { type: 'point', at: [6, -4], label: '1' },
          ],
        },
        {
          say: r`Xaltadagi sharlarga qaytamiz: jami sakkizta, qizili uchta. Qizil shar chiqish ehtimolini hisoblang. Ko'k shar uchun-chi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n = 8$, qizil: $m = 3$` },
            { type: 'write', text: r`$P(\text{qizil}) = \ ?$`, color: RED },
          ],
          check: {
            question: r`$3$ qizil va $5$ ko'k shardan biri olinadi. Ko'k shar chiqish ehtimoli?`,
            choices: [r`$\frac{5}{8}$`, r`$\frac{3}{8}$`, r`$\frac{5}{3}$`, r`$\frac{1}{5}$`],
            answerIndex: 0,
            explanation: r`Barcha natijalar $n = 8$, qulaylari (ko'k) $m = 5$: $P = \frac{5}{8}$. Qizil uchun esa $\frac{3}{8}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Qutida $5$ ta qizil, $3$ ta ko'k va $2$ ta yashil qalam bor. Tavakkaliga olingan qalam qizil bo'lish ehtimoli qanday?
\end{example}
\begin{solution}
$n = 5 + 3 + 2 = 10$, $m = 5$, $P = \frac{5}{10} = \frac{1}{2}$.
\end{solution}
\begin{example}
$1$ dan $20$ gacha raqamlangan $20$ ta kartochkadan biri olinadi. Uning raqami $3$ ga karrali bo'lish ehtimolini toping.
\end{example}
\begin{solution}
$3$ ga karralilar: $3, 6, 9, 12, 15, 18$ — $m = 6$. $P = \frac{6}{20} = \frac{3}{10}$.
\end{solution}
\begin{example}
Ikki kubik tashlanadi. Tushgan ochkolar yig'indisi $7$ bo'lish ehtimolini toping.
\end{example}
\begin{solution}
Birinchi kubikda $6$, ikkinchisida $6$ natija: jami $n = 6\cdot 6 = 36$ juftlik. Yig'indi $7$: $(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$ — $m = 6$. $P = \frac{6}{36} = \frac{1}{6}$.
\end{solution}
\begin{example}[olimpiada]
Xaltada $4$ ta qizil va bir nechta ko'k shar bor. Qizil shar chiqish ehtimoli $\frac{1}{3}$. Xaltada nechta ko'k shar bor?
\end{example}
\begin{solution}
Ko'k sharlar $b$ ta bo'lsin: $\frac{4}{4 + b} = \frac{1}{3}$, $4 + b = 12$, $b = 8$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: qutida beshta qizil, uchta ko'k, ikkita yashil qalam. Avval barcha natijalarni sanaymiz — o'nta qalam. Qizillar beshta. Ehtimol o'ndan besh, ya'ni yarim.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $5$ qizil, $3$ ko‘k, $2$ yashil', color: BLUE },
            { type: 'write', text: r`$n = 10$, $m = 5$` },
            { type: 'write', text: r`$P = \frac{5}{10} = \frac{1}{2}$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: birdan yigirmagacha raqamlangan kartochkalar. Uchga karralilarni sanaymiz: 3, 6, 9, 12, 15, 18 — oltita. Barcha natijalar yigirmata. Ehtimolni hisoblab, qisqartiring.`,
          board: [
            { type: 'write', text: '2) Kartochkalar $1$–$20$, $3$ ga karrali', color: BLUE },
            { type: 'write', text: r`$3, 6, 9, 12, 15, 18$: $m = 6$, $n = 20$` },
          ],
          check: {
            question: r`$1$ dan $20$ gacha kartochkadan olingan raqam $3$ ga karrali bo'lish ehtimoli?`,
            choices: [r`$\frac{3}{10}$`, r`$\frac{1}{3}$`, r`$\frac{6}{14}$`, r`$\frac{3}{20}$`],
            answerIndex: 0,
            explanation: r`$m = 6$, $n = 20$: $P = \frac{6}{20} = \frac{3}{10}$.`,
          },
        },
        {
          say: r`Uchinchisi qiyinroq: ikki kubik tashlanadi, yig'indi yetti bo'lish ehtimoli. Jadval chizamiz: ustunlar — birinchi kubik, qatorlar — ikkinchi kubik. Har bir katak — bitta natija, jami olti karra olti, o'ttiz oltita.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "3) Ikki kubik, yig'indi $7$", color: BLUE },
            ...diceGrid(),
          ],
        },
        {
          say: r`Yig'indisi yetti bo'lgan kataklarni belgiladim — ular diagonalda, oltita: bir va olti, ikki va besh, va hokazo. Demak ehtimol o'ttiz oltidan olti, ya'ni oltidan bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$` },
            { type: 'write', text: r`$n = 6\cdot 6 = 36$, $m = 6$` },
            { type: 'write', text: r`$P = \frac{6}{36} = \frac{1}{6}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va olimpiada savoli — teskari masala. Xaltada to'rtta qizil va bir nechta ko'k shar bor, qizil chiqish ehtimoli uchdan bir. Ko'k sharlarni b deymiz va tenglama tuzamiz: to'rt bo'lingan to'rt plyus b, uchdan birga teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $4$ qizil, $b$ ko'k, $P(\text{qizil})$`, color: BLUE },
            { type: 'formula', latex: r`\frac{4}{4 + b} = \frac{1}{3}` },
            { type: 'write', text: r`$4 + b = 12$` },
          ],
          check: {
            question: r`$\frac{4}{4 + b} = \frac{1}{3}$ bo'lsa, xaltada nechta ko'k shar bor?`,
            choices: [r`$8$`, r`$12$`, r`$9$`, r`$4$`],
            answerIndex: 0,
            explanation: r`Jami sharlar $3\cdot 4 = 12$ ta bo'lishi kerak, demak ko'k sharlar $12 - 4 = 8$ ta.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Qulay natijalarni \emph{qolgan} natijalarga bo'lish. $3$ qizil va $5$ ko'k sharda $P(\text{qizil}) = \frac{3}{5}$ \emph{noto'g'ri}: maxrajda \textbf{barcha} natijalar turadi, $P = \frac{3}{8}$.
\end{remark}
\begin{remark}[2-xato]
Ikki kubikda yig'indilarni natija deb sanash. Yig'indi $2$ dan $12$ gacha $11$ xil, lekin ular teng imkoniyatli emas: $2$ faqat $(1;1)$ da, $7$ esa $6$ xil usulda chiqadi. Shuning uchun $P = \frac{1}{11}$ \emph{noto'g'ri}, $P = \frac{6}{36} = \frac{1}{6}$.
\end{remark}
\begin{remark}[3-xato]
Ehtimollik $1$ dan katta yoki manfiy chiqdi — demak hisobda xato bor: $m$ va $n$ o'rni almashgan bo'lishi mumkin.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: qulay natijalarni qolganlariga bo'lish. Uchta qizil, beshta ko'k — qizil ehtimolini beshdan uch deb yozishadi. Yo'q! Maxrajda barcha sharlar turadi — sakkizta.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$P(\text{qizil}) = \frac{3}{5}$ ✗`, color: RED },
            { type: 'write', text: r`$P(\text{qizil}) = \frac{3}{8}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: ikki kubikda yig'indilarni sanash. Yig'indi ikkidan o'n ikkigacha — o'n bitta qiymat, shuning uchun o'n birdan bir deyishadi. Ammo ular teng imkoniyatli emas: ikki faqat bitta usulda chiqadi, yetti esa olti usulda!`,
          board: [
            { type: 'write', text: r`$P(\text{yig'indi } 7) = \frac{1}{11}$ ✗`, color: RED },
            { type: 'write', text: r`$P = \frac{6}{36} = \frac{1}{6}$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi belgi: agar javobingiz birdan katta chiqsa, demak surat va maxrajni almashtirib yuborgansiz. Qani, qaysi javob umuman ehtimollik bo'la olmasligini toping.`,
          board: [{ type: 'write', text: r`$0 \le P \le 1$ — tekshiring!`, color: RED }],
          check: {
            question: 'Qaysi son hech qanday hodisaning ehtimoli bo‘la olmaydi?',
            choices: [r`$\frac{7}{5}$`, r`$\frac{5}{7}$`, r`$0$`, r`$1$`],
            answerIndex: 0,
            explanation: r`Ehtimollik $0$ va $1$ orasida bo'ladi, $\frac{7}{5} > 1$. $0$ va $1$ — mumkin bo'lmagan va muqarrar hodisalar ehtimollari.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Hodisalar: tasodifiy, muqarrar ($P = 1$), mumkin bo'lmagan ($P = 0$).
\item Teng imkoniyatli natijalarda $P(A) = \frac{m}{n}$, $\ 0 \le P(A) \le 1$.
\item Maxrajda — \textbf{barcha} natijalar; ikki kubikda $n = 36$.
\end{itemize}
\textbf{Keyingi mavzular:} statistika va chastotalar, kombinatorika (natijalarni tez sanash usullari), yuqori sinflarda — ehtimollar nazariyasi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Natijasini oldindan aytib bo'lmaydigan hodisa — tasodifiy. Muqarrar hodisaning ehtimoli bir, mumkin bo'lmaganiniki nol. Qolgan hodisalar ehtimoli shu ikki son orasida.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}, \quad 0 \le P(A) \le 1` },
            { type: 'write', text: 'muqarrar: $1$ · mumkin emas: $0$' },
          ],
        },
        {
          say: r`Ehtimolni hisoblash uchun avval barcha teng imkoniyatli natijalarni, keyin qulaylarini sanaymiz va bo'lamiz. Ikki kubikda o'ttiz oltita natija borligini unutmang. Endi uy vazifasini bajaring — omad sizga yor bo'lsin!`,
          board: [
            { type: 'write', text: '$n$ — barchasi, $m$ — qulaylari', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
