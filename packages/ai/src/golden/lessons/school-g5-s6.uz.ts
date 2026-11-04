import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Tarozi: tayanch, shayin va ikki palla; chap va o'ng pallada yozuvlar. */
const scales = (left: string, right: string) => [
  {
    type: 'polygon' as const,
    points: [
      [-1, -5],
      [1, -5],
      [0, -2],
    ] as P[],
  },
  { type: 'line' as const, from: [-6, -2] as P, to: [6, -2] as P },
  {
    type: 'polygon' as const,
    points: [
      [-7, -1],
      [-3, -1],
      [-4, -2],
      [-6, -2],
    ] as P[],
  },
  {
    type: 'polygon' as const,
    points: [
      [3, -1],
      [7, -1],
      [6, -2],
      [4, -2],
    ] as P[],
  },
  { type: 'point' as const, at: [-5, 0] as P, label: left },
  { type: 'point' as const, at: [5, 0] as P, label: right },
];
/** Yo'l: A va B nuqtalar orasidagi kesma (y balandlikda). */
const road = (y: number, a = 'A', b = 'B') => [
  { type: 'line' as const, from: [-7, y] as P, to: [7, y] as P },
  { type: 'point' as const, at: [-7, y] as P, label: a },
  { type: 'point' as const, at: [7, y] as P, label: b },
];

/** 5-sinf. Tenglamalar va harakatga doir masalalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s6',
  locale: 'uz',
  grade: 5,
  plan: {
    title: 'Tenglamalar va harakatga doir masalalar',
    objectives: [
      'Tenglama, uning ildizi va tenglamani yechish nima ekanini tushuntira oladi',
      "Noma'lum komponentni amallar orasidagi bog'lanish orqali topa oladi va javobni tekshira oladi",
      "Murakkab tenglamalarni «tashqi» amaldan boshlab yecha oladi, o'xshash hadlarni birlashtira oladi",
      "Qarama-qarshi yo'nalishda, bir-biridan uzoqlashib, quvib yetish va daryoda harakat masalalarini yecha oladi",
      'Masala shartidan tenglama tuza oladi',
    ],
    prerequisites: [
      "Amallar komponentlari: qo'shiluvchi, kamayuvchi, ko'paytuvchi, bo'linuvchi",
      'Amallar tartibi',
      'Masofa, tezlik va vaqt: s = v·t',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: komponentlar va harakat formulasi',
        goal: "Amallar komponentlari va s = v·t bog'lanishini yangilash",
        keyPoints: [
          "Noma'lum qo'shiluvchi = yig'indi − ma'lum qo'shiluvchi",
          's = v·t, v = s : t, t = s : v',
        ],
        exampleIdeas: ['x + 17 = 45'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "O'ylangan son va uchrashuv haqidagi savollar",
        keyPoints: [
          "Sonni 3 ga ko'paytirib, 14 qo'shsam 50 chiqdi — qaysi son?",
          'Shaharlar orasi 360 km, mashinalar 70 va 50 km/soat — qachon uchrashadi?',
        ],
        exampleIdeas: ['3x + 14 = 50', '360 : (70 + 50)'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Tenglama va uning ildizi',
        goal: "Tenglama ta'rifi, tarozi obrazi va noma'lum komponentni topish qoidalari",
        keyPoints: [
          "Tenglama — harfli tenglik, ildiz — uni to'g'ri qiladigan son",
          'Tarozi muvozanatda: x + 17 = 45',
          "Beshta qoida: qo'shiluvchi, kamayuvchi, ayriluvchi, ko'paytuvchi, bo'linuvchi",
        ],
        exampleIdeas: ['x + 17 = 45 → 28', 'x − 8 = 20 → 28'],
      },
      {
        id: 'complex',
        kind: 'method',
        title: 'Murakkab tenglamalar',
        goal: "«Tashqi» amaldan boshlab bosqichma-bosqich yechish, o'xshash hadlar",
        keyPoints: [
          '3x + 14 = 50: avval 3x, keyin x',
          '(x − 5)·4 = 48: avval qavs',
          '5x + 3x = 8x',
          'Doim tekshiramiz',
        ],
        exampleIdeas: [
          '3x + 14 = 50 → 12',
          '(x − 5)·4 = 48 → 17',
          '5x + 3x = 72 → 9',
          '4x − 7 = 33',
        ],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Uchrashuvni kuzatamiz',
        goal: 'Bir-biriga qarab harakatda masofa har soatda v₁ + v₂ ga kamayishini payqash',
        keyPoints: [
          'Har soatda 70 + 50 = 120 km ga yaqinlashadi',
          'Jadval: 360, 240, 120, 0',
          't = s : (v₁ + v₂)',
        ],
        exampleIdeas: ['360 : 120 = 3 soat'],
      },
      {
        id: 'motion',
        kind: 'method',
        title: "Harakatning to'rt turi",
        goal: "Yaqinlashish va uzoqlashish tezligini to'g'ri tanlash",
        keyPoints: [
          "Qarama-qarshi yo'nalishda: v₁ + v₂",
          'Bir-biridan uzoqlashish: v₁ + v₂',
          'Quvib yetish: v₂ − v₁',
          'Daryo: v + u va v − u',
        ],
        exampleIdeas: ['60 va 40 km/soat, 2 soat → 200 km', '40 km, 80 va 60 → 2 soat'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: tenglama → masaladan tenglama → uchrashuv → quvish → daryo → tenglama bilan harakat',
        keyPoints: [
          '156 − x = 89',
          "Sonni 4 ga ko'paytirib 15 ayirdik, 45 chiqdi",
          '54 km, 10 va 8 km/soat',
          'Piyoda va velosipedchi: 2 soat farq',
          'Qayiq: 15 km/soat, oqim 3 km/soat',
          '420 km, biri 10 km/soat tez, 3 soatda uchrashdi',
        ],
        exampleIdeas: ['67', '15', '3 soat', '1 soat', '36 km, 3 soat', '65 va 75 km/soat'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, tuzatish",
        keyPoints: [
          'x − 8 = 20 da x = 20 − 8 deb yozish',
          "Quvib yetishda tezliklarni qo'shish",
          'Birliklarni aralashtirish: km/soat va minut',
        ],
        exampleIdeas: ['x = 12 (xato) → 28', '30 min = 1/2 soat'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy qoidalarni jamlash',
        keyPoints: [
          "Tenglamada noma'lum komponentni amallar orasidagi bog'lanish orqali topamiz, murakkab tenglamani esa tashqi amaldan boshlab yechamiz va javobni doim tekshiramiz.",
          "Bir-biriga qarab yoki bir-biridan uzoqlashib harakatlanganda tezliklar qo'shiladi, quvib yetishda esa ayiriladi; daryoda oqim bo'yicha v + u, oqimga qarshi v − u.",
          "Harakat masalalarini yechishda birliklarni bir xil qilamiz va kerak bo'lsa masala shartidan tenglama tuzamiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Amallar komponentlari orasidagi bog'lanishni eslaymiz: $28 + 17 = 45$ bo'lsa, $45 - 17 = 28$ va $45 - 28 = 17$. Demak, \textbf{noma'lum qo'shiluvchi} yig'indidan ma'lum qo'shiluvchini ayirish bilan topiladi.

Harakat masalalarida masofa $s$, tezlik $v$ va vaqt $t$ bog'langan:
\[ s = v\cdot t, \qquad v = s : t, \qquad t = s : v. \]`,
      steps: [
        {
          say: r`Salom! Bugun ikki kuchli vosita bilan tanishamiz: tenglamalar va harakat masalalari. Avval eslaylik: yigirma sakkiz qo'shuv o'n yetti — qirq besh. Bundan qirq beshdan o'n yettini ayirsak, yigirma sakkiz qaytadi. Harakatda esa masofa teng tezlik karra vaqt.`,
          board: [
            { type: 'write', text: 'Eslaymiz', color: BLUE },
            { type: 'write', text: r`$28 + 17 = 45 \Rightarrow 45 - 17 = 28$` },
            { type: 'formula', latex: r`s = v\cdot t,\quad v = s : t,\quad t = s : v` },
          ],
        },
        {
          say: r`Endi bir tez savol. Qaysi son bilan o'n yettini qo'shsak, qirq besh chiqadi? Noma'lum qo'shiluvchini qanday topishni eslang.`,
          board: [{ type: 'write', text: r`$x + 17 = 45$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$x + 17 = 45$ bo'lsa, $x$ nechaga teng?`,
            choices: ['$28$', '$62$', '$38$', '$27$'],
            answerIndex: 0,
            explanation: r`Noma'lum qo'shiluvchi $=$ yig'indi $-$ ma'lum qo'shiluvchi: $45 - 17 = 28$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[o'ylangan son]
Men bir son o'yladim, uni $3$ ga ko'paytirib, $14$ ni qo'shdim va $50$ hosil bo'ldi. Qaysi sonni o'yladim?
\end{example}
\begin{example}[uchrashuv]
Ikki shahar orasidagi masofa $360$ km. Ulardan bir vaqtda bir-biriga qarab ikki mashina yo'lga chiqdi: biri $70$ km/soat, ikkinchisi $50$ km/soat tezlik bilan. Ular necha soatdan keyin uchrashadi?
\end{example}`,
      steps: [
        {
          say: r`Sizga topishmoq. Men bir son o'yladim, uni uchga ko'paytirdim va o'n to'rtni qo'shdim — ellik chiqdi. Qaysi sonni o'yladim? Taxmin bilan topish qiyin, lekin tenglama buni bir zumda hal qiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "1) O'ylangan son · 3 + 14 = 50", color: BLUE },
          ],
        },
        {
          say: r`Ikkinchi savol. Ikki shahar orasi uch yuz oltmish kilometr. Ikki mashina bir vaqtda bir-biriga qarab yo'lga chiqdi: biri soatiga yetmish, ikkinchisi ellik kilometr yuradi. Ular necha soatdan keyin uchrashadi? Ikkala savolga bugun javob topamiz.`,
          board: [
            { type: 'write', text: '2) 360 km, 70 va 50 km/soat. Qachon?', color: BLUE },
            { type: 'write', text: 'Tenglama va harakat', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
Harf bilan belgilangan noma'lum son qatnashgan tenglik \textbf{tenglama} deyiladi. Tenglikni to'g'ri qiladigan son tenglamaning \textbf{ildizi} deyiladi. Tenglamani yechish — uning ildizini topish.
\end{definition}
Tenglamani muvozanatdagi tarozi deb tasavvur qilish mumkin: $x + 17 = 45$ da chap pallada $x$ va $17$, o'ng pallada $45$.
\begin{rule}[noma'lum komponentni topish]
\begin{itemize}
\item noma'lum qo'shiluvchi $=$ yig'indi $-$ ma'lum qo'shiluvchi;
\item noma'lum kamayuvchi $=$ ayirma $+$ ayriluvchi: $x - 8 = 20$, $x = 28$;
\item noma'lum ayriluvchi $=$ kamayuvchi $-$ ayirma: $50 - x = 32$, $x = 18$;
\item noma'lum ko'paytuvchi $=$ ko'paytma $:$ ma'lum ko'paytuvchi;
\item noma'lum bo'linuvchi $=$ bo'linma $\cdot$ bo'luvchi.
\end{itemize}
\end{rule}
Javobni doim \textbf{tekshiramiz}: topilgan sonni tenglamaga qo'yamiz.`,
      steps: [
        {
          say: r`Tenglama — noma'lum son harf bilan belgilangan tenglik. Uni tarozi deb tasavvur qiling: chap pallada x va o'n yetti, o'ng pallada qirq besh, tarozi muvozanatda. Ikkala palladan o'n yettini olib tashlasak, muvozanat buzilmaydi: x qirq beshdan o'n yetti kam, ya'ni yigirma sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x + 17 = 45$`, color: BLUE },
            ...scales('x + 17', '45'),
            { type: 'write', text: r`$x = 45 - 17 = 28$ — ildiz`, color: GREEN },
          ],
        },
        {
          say: r`Har bir komponent uchun qoida bor. Kamayuvchi noma'lum bo'lsa — ayirmaga ayriluvchini qo'shamiz. Ayriluvchi noma'lum bo'lsa — kamayuvchidan ayirmani ayiramiz. Ko'paytuvchini bo'lib, bo'linuvchini ko'paytirib topamiz. Javobni esa doim tekshiramiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x - 8 = 20$: $\ x = 20 + 8 = 28$` },
            { type: 'write', text: r`$50 - x = 32$: $\ x = 50 - 32 = 18$` },
            { type: 'write', text: r`$7x = 63$: $\ x = 63 : 7 = 9$` },
            { type: 'write', text: r`$x : 6 = 12$: $\ x = 12\cdot 6 = 72$` },
            { type: 'write', text: "Tekshirish: ildizni tenglamaga qo'yamiz", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz yeching: x ayiruv sakkiz teng yigirma. x kamayuvchimi yoki ayriluvchimi? Qoidani tanlab, javobni toping.`,
          board: [{ type: 'write', text: r`$x - 8 = 20$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$x - 8 = 20$ tenglamaning ildizi qaysi?`,
            choices: ['$28$', '$12$', '$160$', '$20$'],
            answerIndex: 0,
            explanation: r`$x$ — kamayuvchi: $x = 20 + 8 = 28$. Tekshirish: $28 - 8 = 20$ ✓.`,
          },
        },
      ],
    },
    /* 4. complex (method) */
    {
      materialLatex: r`\begin{rule}
Murakkab tenglamani \textbf{oxirgi bajariladigan} («tashqi») amaldan boshlab yechamiz: har safar bitta komponentni topamiz.
\end{rule}
\begin{example}
$3x + 14 = 50$. Bu yerda $3x$ — noma'lum qo'shiluvchi:
\[ 3x = 50 - 14 = 36, \qquad x = 36 : 3 = 12. \]
Tekshirish: $3\cdot 12 + 14 = 36 + 14 = 50$ ✓.
\end{example}
\begin{example}
$(x - 5)\cdot 4 = 48$: $\ x - 5 = 48 : 4 = 12$, $\ x = 12 + 5 = 17$.
\end{example}
\begin{example}[o'xshash hadlar]
$5x + 3x = 72$: $\ 5x + 3x = 8x$ (beshta $x$ va uchta $x$ — sakkizta $x$), $\ 8x = 72$, $\ x = 9$.
\end{example}`,
      steps: [
        {
          say: r`Endi o'ylangan son masalasi. Sonni x deymiz: uch x qo'shuv o'n to'rt teng ellik. Qaysi amal oxirida bajariladi? Qo'shish! Demak uch x — noma'lum qo'shiluvchi: ellikdan o'n to'rtni ayiramiz, o'ttiz olti. Keyin x — noma'lum ko'paytuvchi: o'ttiz olti bo'lingan uch, o'n ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x + 14 = 50$`, color: BLUE },
            { type: 'write', text: r`$3x = 50 - 14$` },
            { type: 'write', text: r`$3x = 36$` },
            { type: 'write', text: r`$x = 36 : 3 = 12$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $3\cdot 12 + 14 = 50$ ✓` },
          ],
        },
        {
          say: r`Qavsli tenglama: qavs ichidagi ifoda karra to'rt teng qirq sakkiz. Qavsni bitta noma'lum ko'paytuvchi deb qaraymiz: qirq sakkiz bo'lingan to'rt — o'n ikki. Keyin x ayiruv besh teng o'n ikki, x o'n yetti. O'xshash hadlar ham oson: besh x qo'shuv uch x — sakkiz x.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x - 5)\cdot 4 = 48$`, color: BLUE },
            { type: 'write', text: r`$x - 5 = 48 : 4 = 12$` },
            { type: 'write', text: r`$x = 12 + 5 = 17$`, color: GREEN },
            {
              type: 'write',
              text: r`$5x + 3x = 72 \Rightarrow 8x = 72 \Rightarrow x = 9$`,
              color: GREEN,
            },
            { type: 'write', text: 'Tashqi amaldan boshlaymiz!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Navbat sizga. To'rt x ayiruv yetti teng o'ttiz uch. Avval qaysi amal tashqarida ekanini aniqlang, keyin bosqichma-bosqich yeching.`,
          board: [{ type: 'write', text: r`$4x - 7 = 33$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$4x - 7 = 33$ tenglamani yeching.`,
            choices: ['$10$', '$6{,}5$', '$160$', '$26$'],
            answerIndex: 0,
            explanation: r`$4x$ — kamayuvchi: $4x = 33 + 7 = 40$, $\ x = 40 : 4 = 10$. Tekshirish: $40 - 7 = 33$ ✓.`,
          },
        },
      ],
    },
    /* 5. discover */
    {
      materialLatex: r`Ikki mashina $360$ km masofadan bir-biriga qarab yo'lga chiqdi ($70$ va $50$ km/soat). Har soatda birinchisi $70$ km, ikkinchisi $50$ km yuradi, shuning uchun ular orasidagi masofa har soatda $70 + 50 = 120$ km ga kamayadi:
\begin{center}
\begin{tabular}{cc}
vaqt & oradagi masofa \\
$0$ soat & $360$ km \\
$1$ soat & $240$ km \\
$2$ soat & $120$ km \\
$3$ soat & $0$ km
\end{tabular}
\end{center}
$v_1 + v_2$ — \textbf{yaqinlashish tezligi}. Uchrashish vaqti: $t = s : (v_1 + v_2) = 360 : 120 = 3$ soat.`,
      steps: [
        {
          say: r`Endi mashinalarni kuzatamiz. Biri A shahardan, ikkinchisi B shahardan bir-biriga qarab yo'lga chiqdi. Bir soatda birinchisi yetmish, ikkinchisi ellik kilometr yuradi. Qarang: ular orasidagi masofa bir soatda qanchaga kamaydi?`,
          board: [
            { type: 'newPage' },
            ...road(0),
            { type: 'line', from: [-7, -1], to: [-4.67, -1], color: BLUE },
            { type: 'line', from: [5.33, -1], to: [7, -1], color: RED },
            { type: 'point', at: [-5.8, -1.8], label: '70' },
            { type: 'point', at: [6.2, -1.8], label: '50' },
            { type: 'write', text: '360 km, 1 soatdan keyin?' },
          ],
        },
        {
          say: r`Yetmish qo'shuv ellik — bir yuz yigirma kilometrga! Har soatda shuncha yaqinlashadi: uch yuz oltmish, keyin ikki yuz qirq, bir yuz yigirma va nol. Uch soatda uchrashdi. Demak masofani tezliklar yig'indisiga bo'lamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Har soatda: $70 + 50 = 120$ km`, color: BLUE },
            { type: 'write', text: '360 → 240 → 120 → 0' },
            { type: 'formula', latex: r`t = s : (v_1 + v_2) = 360 : 120 = 3` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Bu tezliklar yig'indisi yaqinlashish tezligi deyiladi. Agar mashinalar bir-biridan uzoqlashsa-chi? Unda masofa har soatda xuddi shuncha — tezliklar yig'indisiga ortadi. Buni keyingi qismda yozib olamiz.`,
          board: [
            { type: 'write', text: r`$v_1 + v_2$ — yaqinlashish tezligi`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 6. motion (method) */
    {
      materialLatex: r`\begin{rule}[harakat turlari]
\begin{enumerate}
\item \textbf{Bir-biriga qarab:} masofa har soatda $v_1 + v_2$ ga kamayadi, $t = s : (v_1 + v_2)$.
\item \textbf{Qarama-qarshi tomonga (uzoqlashish):} masofa har soatda $v_1 + v_2$ ga ortadi.
\item \textbf{Bir yo'nalishda, quvib yetish:} orqadagi tezroq bo'lsa, masofa har soatda $v_2 - v_1$ ga kamayadi.
\item \textbf{Daryoda:} oqim bo'yicha $v + u$, oqimga qarshi $v - u$ ($u$ — oqim tezligi).
\end{enumerate}
\end{rule}
\begin{example}
Bir joydan qarama-qarshi tomonlarga $60$ va $40$ km/soat tezlik bilan ikki mashina chiqdi. $2$ soatdan keyin ular orasidagi masofa $(60 + 40)\cdot 2 = 200$ km.
\end{example}`,
      steps: [
        {
          say: r`Harakatning to'rt turini yozib olamiz. Bir-biriga qarab yoki bir-biridan uzoqlashib harakatlansa — tezliklar qo'shiladi. Masalan, bir joydan qarama-qarshi tomonga oltmish va qirq tezlikda ketgan mashinalar ikki soatdan keyin ikki yuz kilometr uzoqlashadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Qarab yoki uzoqlashib: $v_1 + v_2$`, color: BLUE },
            { type: 'write', text: r`$(60 + 40)\cdot 2 = 200$ km` },
          ],
        },
        {
          say: r`Quvib yetishda esa boshqacha: ikkalasi bir tomonga ketyapti, orqadagisi tezroq. Har soatda u faqat tezliklar farqicha yaqinlashadi. Daryoda oqim bo'yicha suzganda oqim yordam beradi — qo'shamiz, oqimga qarshi xalaqit beradi — ayiramiz.`,
          board: [
            { type: 'write', text: r`Quvib yetish: $v_2 - v_1$`, color: BLUE },
            { type: 'write', text: r`Daryo: oqim bo'yicha $v + u$, qarshi $v - u$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Sinab ko'raylik. Yuk mashinasi yengil mashinadan qirq kilometr oldinda, ikkalasi bir tomonga ketyapti. Yuk mashinasi oltmish, yengil mashina sakson tezlikda. Yengil mashina uni necha soatda quvib yetadi?`,
          board: [{ type: 'write', text: '40 km oldinda: 60 va 80 km/soat', color: RED }],
          check: {
            question:
              'Yuk mashinasi ($60$ km/soat) yengil mashinadan ($80$ km/soat) $40$ km oldinda, ular bir tomonga ketyapti. Necha soatda quvib yetadi?',
            choices: ['$2$ soat', r`$\frac{2}{7}$ soat`, '$40$ soat', '$1$ soat'],
            answerIndex: 0,
            explanation: r`Yaqinlashish tezligi $80 - 60 = 20$ km/soat: $t = 40 : 20 = 2$ soat.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$156 - x = 89$ tenglamani yeching.
\end{example}
\begin{solution}
$x$ — ayriluvchi: $x = 156 - 89 = 67$. Tekshirish: $156 - 67 = 89$ ✓.
\end{solution}
\begin{example}
O'ylangan sonni $4$ ga ko'paytirib, $15$ ni ayirishdi va $45$ hosil bo'ldi. Qaysi son o'ylangan?
\end{example}
\begin{solution}
$4x - 15 = 45$, $\ 4x = 60$, $\ x = 15$.
\end{solution}
\begin{example}
Ikki qishloq orasi $54$ km. Ulardan bir-biriga qarab $10$ va $8$ km/soat tezlik bilan ikki velosipedchi chiqdi. Ular qachon uchrashadi?
\end{example}
\begin{solution}
$t = 54 : (10 + 8) = 54 : 18 = 3$ soat.
\end{solution}
\begin{example}[quvib yetish]
Piyoda $5$ km/soat tezlik bilan yo'lga chiqdi. $2$ soatdan keyin uning ortidan velosipedchi $15$ km/soat tezlik bilan chiqdi. Velosipedchi piyodani qancha vaqtda quvib yetadi?
\end{example}
\begin{solution}
$2$ soatda piyoda $5\cdot 2 = 10$ km uzoqlashgan. Yaqinlashish tezligi $15 - 5 = 10$ km/soat. $t = 10 : 10 = 1$ soat.
\end{solution}
\begin{example}[daryo]
Qayiqning turg'un suvdagi tezligi $15$ km/soat, daryo oqimining tezligi $3$ km/soat. Qayiq oqim bo'yicha $2$ soat suzdi. U qancha masofa bosdi va orqaga qaytishga qancha vaqt ketadi?
\end{example}
\begin{solution}
Oqim bo'yicha: $(15 + 3)\cdot 2 = 36$ km. Qaytishda (oqimga qarshi): $36 : (15 - 3) = 36 : 12 = 3$ soat.
\end{solution}
\begin{example}[imtihon darajasi]
Oralig'i $420$ km bo'lgan shaharlardan bir-biriga qarab ikki mashina chiqdi va $3$ soatdan keyin uchrashdi. Biri ikkinchisidan $10$ km/soat tezroq. Mashinalarning tezliklarini toping.
\end{example}
\begin{solution}
Yaqinlashish tezligi: $420 : 3 = 140$ km/soat. Sekinrog'ining tezligi $x$ bo'lsin: $x + (x + 10) = 140$, $\ 2x = 130$, $\ x = 65$. Tezliklar $65$ va $75$ km/soat. Tekshirish: $3\cdot 65 + 3\cdot 75 = 195 + 225 = 420$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: bir yuz ellik oltidan x ni ayirsak, sakson to'qqiz qoladi. x — ayriluvchi, uni topish uchun kamayuvchidan ayirmani ayiramiz: oltmish yetti. Ikkinchisi: sonni to'rtga ko'paytirib o'n beshni ayirsak, qirq besh — tenglama tuzamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $156 - x = 89$`, color: BLUE },
            { type: 'write', text: r`$x = 156 - 89 = 67$`, color: GREEN },
            { type: 'write', text: r`2) $4x - 15 = 45$`, color: BLUE },
            { type: 'write', text: r`$4x = 60$, $\ x = 15$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: qishloqlar orasi ellik to'rt kilometr, velosipedchilar bir-biriga qarab o'n va sakkiz tezlikda yurmoqda. Har soatda o'n sakkiz kilometrga yaqinlashadi. Ellik to'rt bo'lingan o'n sakkiz — uch soat.`,
          board: [
            { type: 'write', text: r`3) $t = 54 : (10 + 8) = 54 : 18 = 3$ soat`, color: GREEN },
          ],
          check: {
            question:
              "Oralig'i $20$ km bo'lgan ikki piyoda bir-biriga qarab $4$ va $6$ km/soat tezlik bilan yo'lga chiqdi. Necha soatda uchrashadi?",
            choices: ['$2$ soat', '$10$ soat', '$5$ soat', '$200$ soat'],
            answerIndex: 0,
            explanation: r`$t = 20 : (4 + 6) = 20 : 10 = 2$ soat.`,
          },
        },
        {
          say: r`To'rtinchisi — quvib yetish. Piyoda ikki soat oldin chiqdi, soatiga besh kilometr yuradi — demak velosipedchi chiqqanda u o'n kilometr oldinda. Velosipedchi har soatda o'n besh minus besh — o'n kilometrga yaqinlashadi. Bir soatda quvib yetadi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Oldinda: $5\cdot 2 = 10$ km`, color: BLUE },
            { type: 'write', text: r`$v_2 - v_1 = 15 - 5 = 10$ km/soat` },
            { type: 'write', text: r`$t = 10 : 10 = 1$ soat`, color: GREEN },
          ],
        },
        {
          say: r`Beshinchisi — daryo. Qayiq tezligi o'n besh, oqim uch. Oqim bo'yicha o'n sakkiz tezlikda ikki soat — o'ttiz olti kilometr. Qaytishda oqimga qarshi: o'n besh minus uch, o'n ikki. O'ttiz olti bo'lingan o'n ikki — uch soat. Qarang, qaytish uzoqroq!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $v = 15$, $u = 3$ km/soat`, color: BLUE },
            { type: 'write', text: r`Oqim bo'yicha: $(15 + 3)\cdot 2 = 36$ km` },
            { type: 'write', text: r`Qaytish: $36 : (15 - 3) = 3$ soat`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasi. Masofa to'rt yuz yigirma, uch soatda uchrashdi — demak yaqinlashish tezligi bir yuz qirq. Sekinrog'ini x desak, tezrog'i x qo'shuv o'n. Tenglama: x qo'shuv x qo'shuv o'n teng bir yuz qirq.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '6) 420 km, 3 soat, biri 10 km/soat tez', color: BLUE },
            { type: 'write', text: r`$v_1 + v_2 = 420 : 3 = 140$` },
            { type: 'write', text: r`$x + (x + 10) = 140$` },
          ],
        },
        {
          say: r`Yechamiz: ikki x qo'shuv o'n teng bir yuz qirq, ikki x — bir yuz o'ttiz, x — oltmish besh. Tezliklar oltmish besh va yetmish besh. Tekshiramiz: bir yuz to'qson besh qo'shuv ikki yuz yigirma besh — to'rt yuz yigirma. To'g'ri!`,
          board: [
            { type: 'write', text: r`$2x + 10 = 140$` },
            { type: 'write', text: r`$2x = 130$, $\ x = 65$` },
            { type: 'write', text: '65 va 75 km/soat', color: GREEN },
            { type: 'write', text: r`$3\cdot 65 + 3\cdot 75 = 195 + 225 = 420$ ✓` },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Ikki son yig'indisi $50$, biri ikkinchisidan $8$ ta katta. Kichik son nechaga teng?`,
            choices: ['$21$', '$25$', '$29$', '$42$'],
            answerIndex: 0,
            explanation: r`$x + (x + 8) = 50$, $\ 2x = 42$, $\ x = 21$; katta son $29$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$x - 8 = 20$ da $x = 20 - 8 = 12$ deb yozish — \emph{noto'g'ri}. $x$ — kamayuvchi, u ayirmaga ayriluvchini qo'shib topiladi: $x = 28$. Tekshirish xatoni darhol ko'rsatadi: $12 - 8 = 4 \ne 20$.
\end{remark}
\begin{remark}[2-xato]
Quvib yetishda tezliklarni qo'shish. Ikkalasi bir tomonga ketsa, yaqinlashish tezligi $v_2 - v_1$.
\end{remark}
\begin{remark}[3-xato]
Birliklarni aralashtirish: $60$ km/soat tezlik bilan $30$ min yurilsa, $60\cdot 30 = 1800$ km \emph{emas}. $30$ min $= \frac{1}{2}$ soat, $s = 60 : 2 = 30$ km.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: x ayiruv sakkiz teng yigirma bo'lsa, x ni yigirma ayiruv sakkiz deb topish. Tekshirib ko'ramiz: o'n ikki ayiruv sakkiz — to'rt, yigirma emas! x — kamayuvchi, unga qo'shamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x - 8 = 20$, $\ x = 12$ ✗`, color: RED },
            { type: 'write', text: r`$x = 20 + 8 = 28$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: quvib yetishda tezliklarni qo'shib yuborish — bir tomonga ketganda ayiramiz. Uchinchisi: birliklarni aralashtirish. Tezlik soatda, vaqt minutda berilsa, avval vaqtni soatga o'tkazamiz.`,
          board: [
            { type: 'write', text: r`Quvib yetish: $v_1 + v_2$ ✗ $\ v_2 - v_1$ ✓`, color: RED },
            { type: 'write', text: r`$60$ km/soat, $30$ min: $60\cdot 30$ ✗`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Tekshiramiz. Avtobus oltmish kilometr soat tezlik bilan o'ttiz minut yurdi. U qancha yo'l bosdi? Birliklarga e'tibor bering.`,
          board: [],
          check: {
            question: r`Avtobus $60$ km/soat tezlik bilan $30$ minut yurdi. U qancha yo'l bosdi?`,
            choices: ['$30$ km', '$1800$ km', '$90$ km', '$2$ km'],
            answerIndex: 0,
            explanation: r`$30$ min $= \frac{1}{2}$ soat, $s = 60\cdot \frac{1}{2} = 30$ km.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Tenglama — harfli tenglik; ildiz — uni to'g'ri qiladigan son. Noma'lum komponent amallar orasidagi bog'lanishdan topiladi.
\item Murakkab tenglamani tashqi amaldan boshlab yechamiz; $5x + 3x = 8x$; javobni doim tekshiramiz.
\item Bir-biriga qarab: $t = s : (v_1 + v_2)$; uzoqlashish: masofa $v_1 + v_2$ ga ortadi; quvib yetish: $v_2 - v_1$.
\item Daryo: oqim bo'yicha $v + u$, oqimga qarshi $v - u$.
\end{itemize}
\textbf{Keyingi mavzular:} kasrli tenglamalar, tenglamalar yordamida masalalar yechish (6-sinf).`,
      steps: [
        {
          say: r`Xulosa qilamiz. Tenglamani yechish — ildizni topish. Noma'lum komponentni amallar bog'lanishi orqali topamiz, murakkab tenglamani tashqi amaldan boshlaymiz va doim tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$3x + 14 = 50 \Rightarrow 3x = 36 \Rightarrow x = 12$` },
            { type: 'write', text: 'Tashqi amaldan boshlaymiz, tekshiramiz' },
          ],
        },
        {
          say: r`Harakatda: bir-biriga qarab yoki uzoqlashganda tezliklar qo'shiladi, quvib yetishda ayiriladi, daryoda oqim qo'shiladi yoki ayiriladi. Endi uy vazifasini bajaring — omad!`,
          board: [
            { type: 'formula', latex: r`t = s : (v_1 + v_2) \qquad t = s : (v_2 - v_1)` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
