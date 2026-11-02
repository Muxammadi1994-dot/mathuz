import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** Soat siferblati: markazi (0; −2), radiusi 5. Burchak 12 dan soat mili yo'nalishida, gradusda. */
const at = (deg: number, len: number): P => [
  round(len * Math.sin((deg * Math.PI) / 180)),
  round(-2 + len * Math.cos((deg * Math.PI) / 180)),
];
/** Siferblat (12 ta chiziqcha, 12, 3, 6, 9 raqamlari) va h:m vaqtini ko'rsatuvchi millar. */
const clock = (h: number, m: number) => [
  { type: 'circle' as const, center: [0, -2] as P, r: 5 },
  ...Array.from({ length: 12 }, (_, i) => ({
    type: 'line' as const,
    from: at(i * 30, 4.4),
    to: at(i * 30, 5),
  })),
  { type: 'point' as const, at: at(0, 5), label: '12' },
  { type: 'point' as const, at: at(90, 5), label: '3' },
  { type: 'point' as const, at: at(180, 5), label: '6' },
  { type: 'point' as const, at: at(270, 5), label: '9' },
  { type: 'line' as const, from: [0, -2] as P, to: at((h % 12) * 30 + m / 2, 2.6), color: BLUE },
  { type: 'line' as const, from: [0, -2] as P, to: at(m * 6, 4), color: RED },
];

/** 2-sinf. Kattaliklar: vaqt va perimetr — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s3',
  locale: 'uz',
  grade: 2,
  plan: {
    title: 'Kattaliklar: vaqt va perimetr',
    objectives: [
      "Soat millari bo'yicha vaqtni aniqlay oladi: 8:15, 9:30",
      'Vaqt birliklarini biladi: 1 soat = 60 minut, 1 sutka = 24 soat, 1 hafta = 7 kun',
      'Ish qancha davom etganini topa oladi: tugash vaqti − boshlanish vaqti',
      "Ko'pburchakning perimetrini tomonlarini qo'shib topa oladi",
      "To'g'ri to'rtburchak va kvadrat perimetrini qisqa yo'l bilan hisoblay oladi",
    ],
    prerequisites: [
      "100 ichida qo'shish va ayirish",
      "5 ga ko'paytirish va beshtalab sanash",
      'Uzunlik birliklari: sm, dm, m',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: o'lchash va birliklar",
        goal: 'Uzunlik birliklarini va beshtalab sanashni eslash',
        keyPoints: [
          "Uzunlikni sm, dm, m bilan o'lchaymiz: 1 dm = 10 sm",
          '5, 10, 15, ..., 60 — beshtalab sanash',
        ],
        exampleIdeas: ['1 dm = 10 sm', '1 m = 10 dm'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Ikki savol',
        goal: "Vaqt va perimetrga oid ikki hayotiy savol qo'yish",
        keyPoints: [
          'Multfilm 9:00 da boshlanib, 9:45 da tugadi. Necha minut davom etdi?',
          "Bog'cha 7 m va 3 m. Atrofini o'rashga necha metr sim kerak?",
        ],
        exampleIdeas: ['9:00 → 9:45', "Bog'cha 7 m × 3 m"],
      },
      {
        id: 'clock',
        kind: 'discover',
        title: "Soat millarini o'qiymiz",
        goal: "Siferblat bo'yicha vaqtni o'qishni o'quvchi o'zi kashf qilishi",
        keyPoints: [
          "Qisqa mil — soatni, uzun mil — minutni ko'rsatadi",
          "Uzun mil bitta raqamdan keyingisiga o'tsa — 5 minut",
          "Uzun mil to'liq aylansa — 60 minut, ya'ni 1 soat",
        ],
        exampleIdeas: ['9:00', '9:30', '8:15'],
      },
      {
        id: 'time-units',
        kind: 'define',
        title: 'Vaqt birliklari va davomiylik',
        goal: 'Vaqt birliklarini aniq aytish va davomiylikni topish qoidasi',
        keyPoints: [
          '1 soat = 60 minut, 1 sutka = 24 soat, 1 hafta = 7 kun',
          'Yarim soat = 30 minut, chorak soat = 15 minut',
          'Davomiylik = tugash vaqti − boshlanish vaqti',
        ],
        exampleIdeas: ['9:00 dan 9:45 gacha — 45 minut', '2 soat = 120 minut'],
      },
      {
        id: 'perimeter',
        kind: 'define',
        title: 'Perimetr',
        goal: "Perimetrni «shakl atrofidagi yo'l» sifatida tushunish va formulalarini topish",
        keyPoints: [
          "Perimetr — barcha tomonlar uzunliklarining yig'indisi",
          'Uchburchak: 3 + 4 + 5 = 12 sm',
          "To'g'ri to'rtburchak: P = (a + b) · 2",
          'Kvadrat: P = a · 4',
        ],
        exampleIdeas: ['3 + 4 + 5 = 12', '(6 + 2) · 2 = 16', '4 · 4 = 16'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: davomiylik → soatdan o'tuvchi davomiylik → to'g'ri to'rtburchak → kvadrat → teskari masala",
        keyPoints: [
          'Multfilm qancha davom etdi',
          'Velosiped sayri: soat almashadi',
          "Bog'cha atrofidagi sim",
          'Kvadrat perimetri',
          "Perimetr bo'yicha kvadrat tomonini topish",
        ],
        exampleIdeas: [
          '9:00 → 9:45 = 45 min',
          '10:40 → 11:20 = 40 min',
          '(7 + 3) · 2 = 20 m',
          '5 · 4 = 20 sm',
          'P = 12 sm → a = 12 : 4 = 3 sm',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Vaqt va perimetrdagi ko'p uchraydigan xatolarni tuzatish",
        keyPoints: [
          '1 soatni 100 minut deb hisoblash',
          "To'g'ri to'rtburchakning faqat ikki tomonini qo'shish",
          "Uzun mil 4 da — «4 minut» deb o'qish",
        ],
        exampleIdeas: ['2 soat = 120 minut', '(6 + 2) · 2 = 16 sm', 'uzun mil 4 da — 20 minut'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy g'oyalarni jamlash",
        keyPoints: [
          "Soatda qisqa mil soatni, uzun mil minutni ko'rsatadi, va 1 soat 60 minutga teng.",
          'Ish qancha davom etganini topish uchun tugash vaqtidan boshlanish vaqtini ayiramiz.',
          "Perimetr — shaklning barcha tomonlari yig'indisi: to'g'ri to'rtburchakda P = (a + b) · 2, kvadratda P = a · 4.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Kattalik} — o'lchash mumkin bo'lgan narsa: uzunlik, vaqt, massa. Har bir kattalik o'z \textbf{birliklarida} o'lchanadi.

Uzunlik birliklari: santimetr (sm), detsimetr (dm), metr (m):
\[ 1 \text{ dm} = 10 \text{ sm}, \qquad 1 \text{ m} = 10 \text{ dm}. \]
Beshtalab sanash: $5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35,\ 40,\ 45,\ 50,\ 55,\ 60$ — bugun u soatni o'qishda yordam beradi.`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun ikkita kattalikni o'rganamiz: vaqt va shakl atrofining uzunligi. Avval eslaylik: uzunlikni santimetr, detsimetr va metr bilan o'lchaymiz. Chizg'ichga qarang — o'nta santimetr bitta detsimetrni tashkil qiladi.`,
          board: [
            { type: 'write', text: 'Uzunlik: sm, dm, m', color: BLUE },
            { type: 'line', from: [-5, -2], to: [5, -2] },
            ...Array.from({ length: 11 }, (_, i) => ({
              type: 'line' as const,
              from: [-5 + i, -2] as P,
              to: [-5 + i, i % 5 === 0 ? -1 : -1.5] as P,
            })),
            { type: 'line', from: [-5, -3], to: [5, -3], color: RED },
            { type: 'write', text: r`$10$ sm $= 1$ dm`, color: RED },
          ],
        },
        {
          say: r`Yana beshtalab sanashni eslaymiz: besh, o'n, o'n besh... oltmishgacha. Bugun bu bizga soatni o'qishda juda asqotadi. Endi savol: bir detsimetrda necha santimetr bor?`,
          board: [
            { type: 'write', text: r`$5,\ 10,\ 15,\ 20,\ \dots,\ 55,\ 60$` },
            { type: 'write', text: r`$1$ dm $= \ ?$ sm`, color: RED },
          ],
          check: {
            question: r`$1$ dm necha santimetr?`,
            choices: [r`$10$ sm`, r`$100$ sm`, r`$1$ sm`, r`$5$ sm`],
            answerIndex: 0,
            explanation: r`Chizg'ichdagi $10$ ta santimetr bitta detsimetrni tashkil qiladi: $1$ dm $= 10$ sm.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[multfilm]
Multfilm soat $9{:}00$ da boshlanib, $9{:}45$ da tugadi. U necha minut davom etdi?
\end{example}
\begin{example}[bog'cha]
Bog'chaning bo'yi $7$ m, eni $3$ m. Uning atrofini o'rash uchun necha metr sim kerak?
\end{example}
Birinchi savolga javob berish uchun soat va minutni bilish kerak, ikkinchisiga — \textbf{perimetrni}. Bugun ikkalasini ham o'rganamiz.`,
      steps: [
        {
          say: r`Ikkita savoldan boshlaymiz. Birinchisi: multfilm soat to'qqizda boshlanib, to'qqizdan qirq besh minut o'tganda tugadi. U qancha davom etdi? Qarang, soat to'qqizni ko'rsatyapti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Multfilm: $9{:}00$ dan $9{:}45$ gacha`, color: BLUE },
            { type: 'write', text: 'Necha minut davom etdi?' },
            ...clock(9, 0),
          ],
        },
        {
          say: r`Ikkinchi savol: bog'chaning bo'yi yetti metr, eni uch metr. Atrofini sim bilan o'rash kerak. Necha metr sim olamiz? Ikkala savolga dars oxirida albatta javob beramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Bog'cha: bo'yi $7$ m, eni $3$ m", color: BLUE },
            { type: 'write', text: 'Atrofiga necha metr sim kerak?' },
            {
              type: 'polygon',
              points: [
                [-7, -6],
                [7, -6],
                [7, 0],
                [-7, 0],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
          ],
        },
      ],
    },
    /* 3. clock (discover) */
    {
      materialLatex: r`Soat siferblatida $12$ ta raqam va ikkita mil bor.
\begin{itemize}
\item \textbf{Qisqa mil} soatni ko'rsatadi.
\item \textbf{Uzun mil} minutni ko'rsatadi. U bitta raqamdan keyingisiga o'tsa, $5$ minut o'tadi.
\end{itemize}
Uzun mil $1$ da — $5$ minut, $2$ da — $10$ minut, $3$ da — $15$ minut, $6$ da — $30$ minut. Uzun mil to'liq bir aylansa, $60$ minut o'tadi — bu $1$ soat.
\begin{example}
Qisqa mil $9$ va $10$ orasida, uzun mil $6$ da: soat $9{:}30$ — «to'qqizdan o'ttiz minut o'tdi», ya'ni to'qqiz yarim.
\end{example}`,
      steps: [
        {
          say: r`Soatga diqqat bilan qarang. Ikkita mil bor: ko'k qisqa mil soatni ko'rsatadi, qizil uzun mil — minutni. Hozir qisqa mil to'qqizda, uzun mil o'n ikkida. Demak soat roppa-rosa to'qqiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qisqa mil — soat', color: BLUE },
            { type: 'write', text: 'Uzun mil — minut', color: RED },
            { type: 'write', text: r`Soat $9{:}00$` },
            ...clock(9, 0),
          ],
        },
        {
          say: r`Endi uzun milni yuritamiz. U bitta raqamdan keyingisiga o'tsa — besh minut. Beshtalab sanaymiz: besh, o'n, o'n besh, yigirma, yigirma besh, o'ttiz! Uzun mil oltida — o'ttiz minut. Soat to'qqiz yarim.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Bitta raqam $= 5$ minut`, color: RED },
            { type: 'write', text: r`$5,\ 10,\ 15,\ 20,\ 25,\ 30$` },
            { type: 'write', text: r`Soat $9{:}30$ — to'qqiz yarim`, color: GREEN },
            { type: 'write', text: r`To'liq aylana: $60$ minut $= 1$ soat` },
            { type: 'underline', color: RED },
            ...clock(9, 30),
          ],
        },
        {
          say: r`Endi o'zingiz o'qing. Qisqa mil sakkizdan sal o'tgan, uzun mil esa uchda turibdi. Uzun mil uchda — necha minut? Beshtalab uch marta sanang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Soat nechani ko'rsatyapti?", color: RED },
            ...clock(8, 15),
          ],
          check: {
            question: "Soat nechani ko'rsatyapti?",
            choices: [r`$8{:}15$`, r`$3{:}40$`, r`$8{:}03$`, r`$3{:}08$`],
            answerIndex: 0,
            explanation: r`Qisqa mil $8$ dan o'tgan — soat $8$. Uzun mil $3$ da: $5,\ 10,\ 15$ — $15$ minut. Soat $8{:}15$.`,
          },
        },
      ],
    },
    /* 4. time units (define) */
    {
      materialLatex: r`\begin{definition}[vaqt birliklari]
\[ 1 \text{ soat} = 60 \text{ minut}, \qquad 1 \text{ sutka} = 24 \text{ soat}, \qquad 1 \text{ hafta} = 7 \text{ kun}. \]
Yarim soat — $30$ minut, chorak soat — $15$ minut.
\end{definition}
\begin{rule}[davomiylik]
Ish qancha davom etganini topish uchun \textbf{tugash vaqtidan boshlanish vaqtini ayiramiz}.
\end{rule}
\begin{example}
Dars $9{:}00$ da boshlanib, $9{:}45$ da tugadi. U $45 - 0 = 45$ minut davom etgan.
\end{example}
\begin{example}
$2$ soat $= 60 + 60 = 120$ minut.
\end{example}`,
      steps: [
        {
          say: r`Endi vaqt birliklarini yozib qo'yamiz. Bir soatda oltmish minut bor — uzun mil to'liq bir aylanadi. Bir sutkada yigirma to'rt soat, bir haftada yetti kun. Bularni yod oling!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Vaqt birliklari', color: BLUE },
            { type: 'formula', latex: r`1 \text{ soat} = 60 \text{ minut}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$1$ sutka $= 24$ soat` },
            { type: 'write', text: r`$1$ hafta $= 7$ kun` },
          ],
        },
        {
          say: r`Biror ish qancha davom etganini qanday topamiz? Tugash vaqtidan boshlanish vaqtini ayiramiz. Multfilm to'qqizda boshlanib, to'qqizdan qirq beshda tugadi — demak qirq besh minut davom etdi. Birinchi savolga javob topildi!`,
          board: [
            { type: 'write', text: 'Davomiylik = tugash − boshlanish', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$9{:}00 \to 9{:}45$: $45$ minut`, color: GREEN },
          ],
        },
        {
          say: r`Esingizda bo'lsin: uzun mil oltida bo'lsa — yarim soat, uchda bo'lsa — chorak soat. Qani, ayting-chi: yarim soat necha minut? Siferblatni ko'z oldingizga keltiring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Chorak soat $= 15$ minut` },
            { type: 'write', text: r`Yarim soat $= \ ?$ minut`, color: RED },
            ...clock(12, 30),
          ],
          check: {
            question: 'Yarim soat necha minut?',
            choices: [r`$30$ minut`, r`$50$ minut`, r`$60$ minut`, r`$12$ minut`],
            answerIndex: 0,
            explanation: r`Bir soat $60$ minut, uning yarmi — $30$ minut: uzun mil $12$ dan $6$ gacha yuradi.`,
          },
        },
      ],
    },
    /* 5. perimeter (define) */
    {
      materialLatex: r`\begin{definition}
Ko'pburchakning \textbf{perimetri} — uning barcha tomonlari uzunliklarining yig'indisi. Perimetr $P$ harfi bilan belgilanadi va uzunlik birliklarida (sm, dm, m) o'lchanadi.
\end{definition}
\begin{example}[uchburchak]
Uchburchakning tomonlari $3$ sm, $4$ sm va $5$ sm. Chumoli uning atrofini bir marta aylanib chiqsa, $P = 3 + 4 + 5 = 12$ sm yo'l bosadi.
\end{example}
\begin{rule}[to'g'ri to'rtburchak va kvadrat]
To'g'ri to'rtburchakda qarama-qarshi tomonlar teng, shuning uchun
\[ P = a + b + a + b = (a + b) \cdot 2. \]
Masalan, tomonlari $6$ sm va $2$ sm bo'lsa, $P = (6 + 2) \cdot 2 = 16$ sm. Kvadratning hamma tomonlari teng: $P = a \cdot 4$.
\end{rule}`,
      steps: [
        {
          say: r`Endi ikkinchi kattalik. Kichkina chumoli uchburchak atrofini aylanib chiqdi: avval uch santimetr, keyin to'rt, keyin besh. U qancha yo'l bosdi? Uch qo'shuv to'rt qo'shuv besh — o'n ikki santimetr. Shu yo'l perimetr deyiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Perimetr — atrofidagi yo'l", color: BLUE },
            { type: 'write', text: r`$AC = 3$ sm, $AB = 4$ sm, $BC = 5$ sm` },
            {
              type: 'polygon',
              points: [
                [-4, -6],
                [2, -6],
                [-4, -1.5],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'write', text: r`$P = 3 + 4 + 5 = 12$ sm`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`To'g'ri to'rtburchakni olaylik: bo'yi olti, eni ikki santimetr. Qarang, qarama-qarshi tomonlar teng — ikkita olti va ikkita ikki. Shuning uchun olti qo'shuv ikkini olib, ikkiga ko'paytiramiz: o'n olti santimetr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$AB = CD = 6$ sm, $BC = DA = 2$ sm`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [6, -6],
                [6, -2],
                [-6, -2],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: r`$P = 6 + 2 + 6 + 2 = 16$ sm` },
            { type: 'formula', latex: r`P = (a + b) \cdot 2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Kvadratda esa to'rttala tomon teng. Shuning uchun tomonini to'rtga ko'paytirish kifoya. Qani, sinab ko'ring: kvadratning tomoni to'rt santimetr. Uning perimetri qancha?`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P_{\text{kvadrat}} = a \cdot 4` },
            { type: 'box', color: RED },
            {
              type: 'polygon',
              points: [
                [-3, -7],
                [3, -7],
                [3, -1],
                [-3, -1],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: r`$a = 4$ sm, $\ P = \ ?$`, color: RED },
          ],
          check: {
            question: r`Kvadratning tomoni $4$ sm. Uning perimetri qancha?`,
            choices: [r`$16$ sm`, r`$8$ sm`, r`$4$ sm`, r`$12$ sm`],
            answerIndex: 0,
            explanation: r`Kvadratning $4$ ta tomoni teng: $P = 4 \cdot 4 = 16$ sm.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[multfilm]
Multfilm $9{:}00$ dan $9{:}45$ gacha davom etdi. Necha minut?
\end{example}
\begin{solution}
Soat o'zgarmadi, minutlar: $45 - 0 = 45$ minut.
\end{solution}
\begin{example}[velosiped]
Sardor $10{:}40$ da velosipedda sayrga chiqib, $11{:}20$ da qaytdi. Sayr necha minut davom etdi?
\end{example}
\begin{solution}
$10{:}40$ dan $11{:}00$ gacha — $20$ minut, $11{:}00$ dan $11{:}20$ gacha — yana $20$ minut. Jami $20 + 20 = 40$ minut.
\end{solution}
\begin{example}[bog'cha]
Bog'chaning bo'yi $7$ m, eni $3$ m. Atrofiga necha metr sim kerak?
\end{example}
\begin{solution}
$P = (7 + 3) \cdot 2 = 10 \cdot 2 = 20$ m.
\end{solution}
\begin{example}
Kvadratning tomoni $5$ sm. Perimetrini toping.
\end{example}
\begin{solution}
$P = 5 \cdot 4 = 20$ sm. Qiziq: bu kvadratning perimetri $7$ va $3$ tomonli to'g'ri to'rtburchakniki bilan bir xil son!
\end{solution}
\begin{example}[topishmoq]
Kvadratning perimetri $12$ sm. Uning tomoni necha santimetr?
\end{example}
\begin{solution}
To'rtta teng tomon birgalikda $12$ sm: $12 : 4 = 3$ sm. Tekshirish: $3 \cdot 4 = 12$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi — multfilm masalasi. Soat to'qqizligicha qoldi, faqat minutlar o'zgardi: noldan qirq beshgacha. Qirq besh minus nol — qirq besh minut.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $9{:}00 \to 9{:}45$`, color: BLUE },
            { type: 'write', text: r`$45 - 0 = 45$ minut`, color: GREEN },
            ...clock(9, 45),
          ],
        },
        {
          say: r`Ikkinchisi qiyinroq. Sardor o'ndan qirq minut o'tganda chiqib, o'n birdan yigirma minut o'tganda qaytdi. Soat almashdi! Ikki bo'lakka bo'lamiz: o'n birgacha yigirma minut, keyin yana yigirma minut. Jami qirq minut.`,
          board: [
            { type: 'write', text: r`2) $10{:}40 \to 11{:}20$`, color: BLUE },
            { type: 'write', text: r`$10{:}40 \to 11{:}00$: $20$ minut` },
            { type: 'write', text: r`$11{:}00 \to 11{:}20$: $20$ minut` },
            { type: 'write', text: r`$20 + 20 = 40$ minut`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Futbol mashg'uloti $4{:}10$ da boshlanib, $4{:}40$ da tugadi. U necha minut davom etdi?`,
            choices: [r`$30$ minut`, r`$40$ minut`, r`$50$ minut`, r`$10$ minut`],
            answerIndex: 0,
            explanation: r`Soat o'zgarmadi: $40 - 10 = 30$ minut.`,
          },
        },
        {
          say: r`Uchinchisi — dars boshidagi bog'cha. Bo'yi yetti, eni uch metr. Yetti qo'shuv uch — o'n, o'nni ikkiga ko'paytiramiz — yigirma metr sim kerak. Ikkinchi savolga ham javob topdik!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) Bog'cha: $a = 7$ m, $b = 3$ m`, color: BLUE },
            { type: 'write', text: r`$P = (7 + 3) \cdot 2$` },
            { type: 'write', text: r`$P = 10 \cdot 2 = 20$ m`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`To'g'ri to'rtburchakning tomonlari $5$ sm va $3$ sm. Perimetri qancha?`,
            choices: [r`$16$ sm`, r`$8$ sm`, r`$15$ sm`, r`$11$ sm`],
            answerIndex: 0,
            explanation: r`$P = (5 + 3) \cdot 2 = 8 \cdot 2 = 16$ sm. $8$ — faqat ikki tomonni qo'shish xatosi.`,
          },
        },
        {
          say: r`To'rtinchisi: kvadratning tomoni besh santimetr. Besh karra to'rt — yigirma santimetr. Qarang, qiziq: shakllar har xil, lekin perimetri bog'chaniki bilan bir xil son — yigirma!`,
          board: [
            { type: 'write', text: r`4) Kvadrat: $a = 5$ sm`, color: BLUE },
            { type: 'write', text: r`$P = 5 \cdot 4 = 20$ sm`, color: GREEN },
            {
              type: 'polygon',
              points: [
                [-3, -7],
                [3, -7],
                [3, -1],
                [-3, -1],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
          ],
        },
        {
          say: r`Va topishmoq: kvadratning perimetri o'n ikki santimetr. Tomoni qancha? To'rtta teng tomon birga o'n ikki bo'ladi, demak o'n ikkini to'rtga bo'lamiz — uch santimetr. Tekshiramiz: uch karra to'rt — o'n ikki!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) Kvadrat: $P = 12$ sm, $a = \ ?$`, color: BLUE },
            { type: 'write', text: r`$a = 12 : 4 = 3$ sm`, color: GREEN },
            { type: 'write', text: r`Tekshiramiz: $3 \cdot 4 = 12$ ✓` },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Soatda $100$ minut bor deb hisoblash \emph{noto'g'ri}. $1$ soat $= 60$ minut, shuning uchun $2$ soat $= 60 + 60 = 120$ minut.
\end{remark}
\begin{remark}[2-xato]
To'g'ri to'rtburchakning faqat ikki tomonini qo'shish: tomonlari $6$ sm va $2$ sm bo'lsa, $P = 6 + 2 = 8$ sm \emph{noto'g'ri}. To'rttala tomonni hisobga olamiz: $P = (6 + 2) \cdot 2 = 16$ sm.
\end{remark}
\begin{remark}[3-xato]
Uzun mil $4$ da turganda «$4$ minut» deb o'qish \emph{noto'g'ri}. Har bir raqam — $5$ minut: $5 \cdot 4 = 20$ minut.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Ba'zilar soatda yuz minut bor deb o'ylashadi va ikki soatni ikki yuz minut deb yozishadi. Bu xato! Bir soat — oltmish minut, ikki soat — bir yuz yigirma minut.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2$ soat $= 200$ minut ✗`, color: RED },
            { type: 'write', text: r`$2$ soat $= 60 + 60 = 120$ minut ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: to'g'ri to'rtburchakning faqat ikki tomonini qo'shish — olti qo'shuv ikki, sakkiz. Lekin chumoli to'rtta tomonni aylanib chiqadi-ku! To'g'risi — o'n olti santimetr.`,
          board: [
            { type: 'write', text: r`$P = 6 + 2 = 8$ sm ✗`, color: RED },
            { type: 'write', text: r`$P = (6 + 2) \cdot 2 = 16$ sm ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: uzun mil to'rtda turibdi va bola "to'rt minut" deydi. Yo'q! Har bir raqam — besh minut, demak besh karra to'rt — yigirma minut. Endi siz ayting: uzun mil oltida bo'lsa-chi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Uzun mil $4$ da: $4$ minut ✗`, color: RED },
            { type: 'write', text: r`Uzun mil $4$ da: $5 \cdot 4 = 20$ minut ✓`, color: GREEN },
            ...clock(7, 20),
          ],
          check: {
            question: r`Uzun mil $6$ da turibdi. Soat boshidan necha minut o'tdi?`,
            choices: [r`$30$ minut`, r`$6$ minut`, r`$60$ minut`, r`$12$ minut`],
            answerIndex: 0,
            explanation: r`Har bir raqam — $5$ minut: $5 \cdot 6 = 30$ minut, ya'ni yarim soat.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Qisqa mil — soat, uzun mil — minut; bitta raqam $= 5$ minut.
\item $1$ soat $= 60$ minut, $1$ sutka $= 24$ soat, $1$ hafta $= 7$ kun.
\item Davomiylik $=$ tugash vaqti $-$ boshlanish vaqti.
\item Perimetr — barcha tomonlar yig'indisi: to'g'ri to'rtburchakda $P = (a + b) \cdot 2$, kvadratda $P = a \cdot 4$.
\end{itemize}
\textbf{Keyingi mavzu:} $1000$ gacha sonlar — katta sonlar bilan katta uzunliklar va vaqtlarni ham hisoblaymiz.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Soatda qisqa mil soatni, uzun mil minutni ko'rsatadi, bir soat — oltmish minut. Davomiylikni topish uchun tugash vaqtidan boshlanish vaqtini ayiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$1$ soat $= 60$ minut; bitta raqam $= 5$ minut` },
            { type: 'write', text: 'Davomiylik = tugash − boshlanish', color: RED },
          ],
        },
        {
          say: r`Perimetr esa shaklning barcha tomonlari yig'indisi. To'g'ri to'rtburchakda ikki qo'shni tomonni qo'shib, ikkiga ko'paytiramiz, kvadratda tomonni to'rtga. Uyda xonangiz soatiga qarab vaqtni o'qib ko'ring. Barakalla!`,
          board: [
            { type: 'formula', latex: r`P = (a + b) \cdot 2` },
            { type: 'formula', latex: r`P_{\text{kvadrat}} = a \cdot 4` },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
