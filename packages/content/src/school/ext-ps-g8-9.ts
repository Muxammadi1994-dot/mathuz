/**
 * Problem-solving methods strand, grades 8–9 (olympiad methods): the extremal principle and colouring
 * arguments (grade 8), "estimate plus example" for maxima / minima (grade 9). Every answer is a number
 * (a maximum, a minimum, "at least how many"); steps give both the bound and the example that attains it.
 */
import type { SkillDef } from '../gen/types';
import { num, T } from './kit';

const S = (s: string) => T(s, s, s);
const ruN = (n: number, f: readonly string[]) => {
  const m = Math.abs(n) % 100;
  const d = m % 10;
  return (m >= 11 && m <= 14 ? f[2] : d === 1 ? f[0] : d >= 2 && d <= 4 ? f[1] : f[2])!;
};
const list = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i).join(',');

/* =====================================================================
 * The extremal principle and colouring (grade 8)
 * ===================================================================== */
const extremalColoring: SkillDef = {
  id: 'g8-extremal-coloring',
  title: T(
    "Ekstremal prinsip va bo'yash usuli",
    'Принцип крайнего и метод раскраски',
    'The extremal principle and colouring arguments',
  ),
  theory: T(
    `Ekstremal prinsip: masalada «eng»ni — eng katta yoki eng kichik sonni, eng uzun tomonni, eng chetdagi nuqtani — ko'rib chiqish ko'pincha yechimning kalitidir. Masalan, $k$ ta turli natural sonning yig'indisi $S$ bo'lsa, eng kattasi qanchalik katta bo'lishi mumkin? Qolgan $k-1$ ta son kamida $1, 2, \\dots, k-1$, ularning yig'indisi kamida $\\frac{k(k-1)}{2}$, demak, eng kattasi ko'pi bilan $S-\\frac{k(k-1)}{2}$, va bu qiymatga $1, 2, \\dots, k-1$ sonlari bilan erishiladi. Aksincha, eng kattasi kamida qancha? Sonlarni $a_1<a_2<\\dots<a_k$ deb tartiblasak, $a_k\\ge a_i+(k-i)$, shuning uchun $S\\le k\\,a_k-\\frac{k(k-1)}{2}$, ya'ni $a_k\\ge\\frac{S}{k}+\\frac{k-1}{2}$. Bo'yash usuli: taxtani (shaxmat tartibida yoki boshqacha) bo'yab, har bir figura yoki har bir yurish rang bo'yicha qanday ta'sir qilishini sanaymiz. Namunaviy masala: $8\\times8$ taxtadan ikki qarama-qarshi burchak kataklari olib tashlandi. Unga eng ko'pi bilan nechta $1\\times2$ domino (kataklarni ustma-ust qoplamay) joylashtirish mumkin? Shaxmat bo'yog'ida qarama-qarshi burchaklar bir xil rangda (masalan, qora), shuning uchun $30$ ta qora va $32$ ta oq katak qoladi. Har bir domino bitta qora va bitta oq katakni yopadi, demak, dominolar $30$ tadan ko'p emas (baho); $30$ ta dominoni haqiqatan ham joylashtirish mumkin (misol). Javob: $30$ — butun taxtani qoplab bo'lmaydi. Xuddi shunday, $m\\times n$ taxtada umumiy tomoni bo'lmagan kataklar ko'pi bilan $\\lceil\\frac{mn}{2}\\rceil$ ta (taxtani $1\\times2$ bo'laklarga bo'lamiz, har biridan bittadan; misol — hamma qora kataklar), bir-birini urmaydigan shohlar ko'pi bilan $\\lceil\\frac m2\\rceil\\cdot\\lceil\\frac n2\\rceil$ ta ($2\\times2$ bo'laklar). Har bir javob ikki qismdan iborat: baho (bundan ko'p bo'lmaydi) va misol (shunchasi bor). Tipik xatolar: faqat misol keltirib, bahoni isbotlamaslik; ranglarni sanashda xato (qarama-qarshi burchaklar bir xil rangda); «eng katta» bilan «eng kichik»ni adashtirish.`,
    `Принцип крайнего: рассмотреть «самый» объект — наибольшее или наименьшее число, самую длинную сторону, крайнюю точку — часто ключ к решению. Например, $k$ различных натуральных чисел дают в сумме $S$. Каким может быть наибольшее из них? Остальные $k-1$ чисел не меньше $1, 2, \\dots, k-1$, их сумма не меньше $\\frac{k(k-1)}{2}$, значит, наибольшее не больше $S-\\frac{k(k-1)}{2}$, и это достигается при $1, 2, \\dots, k-1$. И наоборот, каким наименьшим может быть наибольшее? Упорядочим $a_1<a_2<\\dots<a_k$: тогда $a_k\\ge a_i+(k-i)$, поэтому $S\\le k\\,a_k-\\frac{k(k-1)}{2}$, т.е. $a_k\\ge\\frac{S}{k}+\\frac{k-1}{2}$. Метод раскраски: раскрашиваем доску (в шахматном порядке или иначе) и считаем, как каждая фигура или каждый ход действует на цвета. Образец: из доски $8\\times8$ вырезали две противоположные угловые клетки. Какое наибольшее число доминошек $1\\times2$ можно положить на неё без наложений? При шахматной раскраске противоположные углы одного цвета (скажем, чёрного), поэтому остаются $30$ чёрных и $32$ белых клетки. Каждая доминошка закрывает одну чёрную и одну белую клетку, значит, доминошек не больше $30$ (оценка); $30$ доминошек действительно можно положить (пример). Ответ: $30$ — всю доску покрыть нельзя. Аналогично на доске $m\\times n$ клеток без общей стороны не больше $\\lceil\\frac{mn}{2}\\rceil$ (разбиваем доску на куски $1\\times2$, из каждого не больше одной; пример — все чёрные клетки), а не бьющих друг друга королей не больше $\\lceil\\frac m2\\rceil\\cdot\\lceil\\frac n2\\rceil$ (квадраты $2\\times2$). Каждый ответ состоит из двух частей: оценка (больше нельзя) и пример (столько можно). Типичные ошибки: привести только пример, не доказав оценку; ошибиться в подсчёте цветов (противоположные углы одного цвета); перепутать «наибольшее» и «наименьшее».`,
    `The extremal principle: looking at the "most extreme" object — the largest or smallest number, the longest side, the outermost point — is often the key. For example, $k$ distinct natural numbers add up to $S$. How large can the largest be? The other $k-1$ numbers are at least $1, 2, \\dots, k-1$, so they add up to at least $\\frac{k(k-1)}{2}$, and the largest is at most $S-\\frac{k(k-1)}{2}$, reached with $1, 2, \\dots, k-1$. Conversely, how small can the largest be? Order them $a_1<a_2<\\dots<a_k$: then $a_k\\ge a_i+(k-i)$, so $S\\le k\\,a_k-\\frac{k(k-1)}{2}$, i.e. $a_k\\ge\\frac{S}{k}+\\frac{k-1}{2}$. Colouring: colour the board (like a chessboard or otherwise) and count how each piece or move affects the colours. Model problem: two opposite corner squares are cut from an $8\\times8$ board. What is the largest number of $1\\times2$ dominoes that can be placed on it without overlapping? In the chessboard colouring opposite corners have the same colour (say black), so $30$ black and $32$ white squares remain. Each domino covers one black and one white square, so there are at most $30$ dominoes (the bound); $30$ dominoes really fit (the example). Answer: $30$ — the board cannot be covered completely. Likewise, an $m\\times n$ board has at most $\\lceil\\frac{mn}{2}\\rceil$ squares with no common side (split it into $1\\times2$ pieces, at most one from each; example — all black squares), and at most $\\lceil\\frac m2\\rceil\\cdot\\lceil\\frac n2\\rceil$ kings that do not attack each other ($2\\times2$ blocks). Every answer has two parts: a bound (no more is possible) and an example (that many is possible). Typical mistakes: giving only an example without proving the bound; miscounting colours (opposite corners share a colour); mixing up "largest" and "smallest".`,
  ),
  templates: {
    easy: (r) => {
      const k = r.int(3, 8);
      const base = (k * (k - 1)) / 2;
      const Sm = r.int(base + k + 3, base + k + 80);
      if (r.int(0, 1) === 0) {
        const ans = Sm - base;
        return num(
          T(
            `${k} ta turli natural sonning yig'indisi ${Sm} ga teng. Ularning eng kattasi eng ko'pi bilan nechaga teng bo'lishi mumkin?`,
            `Сумма ${k} различных натуральных чисел равна ${Sm}. Каким наибольшим может быть самое большое из них?`,
            `${k} distinct natural numbers add up to ${Sm}. What is the largest possible value of the biggest one?`,
          ),
          ans,
          [
            T(
              `Baho: qolgan $${k - 1}$ ta son turli va natural, demak, ularning yig'indisi kamida $1 + 2 + \\dots + ${k - 1} = ${base}$.`,
              `Оценка: остальные $${k - 1}$ чисел различны и натуральны, значит, их сумма не меньше $1 + 2 + \\dots + ${k - 1} = ${base}$.`,
              `Bound: the other $${k - 1}$ numbers are distinct natural numbers, so they add up to at least $1 + 2 + \\dots + ${k - 1} = ${base}$.`,
            ),
            S(`$${Sm} - ${base} = ${ans}$`),
            T(
              `Misol: $${list(1, k - 1).replace(/,/g, ', ')}$ va $${ans}$ — yig'indisi $${Sm}$. Javob: $${ans}$.`,
              `Пример: $${list(1, k - 1).replace(/,/g, ', ')}$ и $${ans}$ — сумма $${Sm}$. Ответ: $${ans}$.`,
              `Example: $${list(1, k - 1).replace(/,/g, ', ')}$ and $${ans}$ — the sum is $${Sm}$. Answer: $${ans}$.`,
            ),
          ],
          [
            T(
              "Eng katta son katta bo'lishi uchun qolganlari qanday bo'lishi kerak?",
              'Какими должны быть остальные числа, чтобы наибольшее было как можно больше?',
              'What should the other numbers be for the biggest to be as large as possible?',
            ),
            T(
              `${k - 1} ta turli natural sonning eng kichik yig'indisi qancha?`,
              `Какова наименьшая сумма ${k - 1} различных натуральных чисел?`,
              `What is the smallest sum of ${k - 1} distinct natural numbers?`,
            ),
            S(`$${Sm} - (1 + 2 + \\dots + ${k - 1})$`),
          ],
          `${Sm} - Rational(${k}*${k - 1}, 2)`,
        );
      }
      const m = Math.floor((Sm - base) / k);
      const extra = Sm - (k * m + base);
      return num(
        T(
          `${k} ta turli natural sonning yig'indisi ${Sm} ga teng. Ularning eng kichigi eng ko'pi bilan nechaga teng bo'lishi mumkin?`,
          `Сумма ${k} различных натуральных чисел равна ${Sm}. Каким наибольшим может быть самое маленькое из них?`,
          `${k} distinct natural numbers add up to ${Sm}. What is the largest possible value of the smallest one?`,
        ),
        m,
        [
          T(
            `Baho: eng kichigi $a$ bo'lsa, qolganlari kamida $a + 1, \\dots, a + ${k - 1}$, demak $${k}a + ${base} \\le ${Sm}$, $a \\le ${m}${extra ? `\\frac{${extra}}{${k}}` : ''}$.`,
            `Оценка: если наименьшее $a$, остальные не меньше $a + 1, \\dots, a + ${k - 1}$, поэтому $${k}a + ${base} \\le ${Sm}$, $a \\le ${m}${extra ? `\\frac{${extra}}{${k}}` : ''}$.`,
            `Bound: if the smallest is $a$, the others are at least $a + 1, \\dots, a + ${k - 1}$, so $${k}a + ${base} \\le ${Sm}$, $a \\le ${m}${extra ? `\\frac{${extra}}{${k}}` : ''}$.`,
          ),
          T(
            `Misol: $${list(m, m + k - 2).replace(/,/g, ', ')}$ va $${m + k - 1 + extra}$ — yig'indisi $${Sm}$. Javob: $${m}$.`,
            `Пример: $${list(m, m + k - 2).replace(/,/g, ', ')}$ и $${m + k - 1 + extra}$ — сумма $${Sm}$. Ответ: $${m}$.`,
            `Example: $${list(m, m + k - 2).replace(/,/g, ', ')}$ and $${m + k - 1 + extra}$ — the sum is $${Sm}$. Answer: $${m}$.`,
          ),
        ],
        [
          T(
            'Eng kichik sonni $a$ deb oling. Qolganlari kamida nechaga teng?',
            'Обозначьте наименьшее число через $a$. Какими как минимум будут остальные?',
            'Call the smallest number $a$. How small can the others be?',
          ),
          T(
            "Yig'indi uchun tengsizlik tuzing va $a$ ni baholang.",
            'Составьте неравенство для суммы и оцените $a$.',
            'Write an inequality for the sum and bound $a$.',
          ),
          S(`$${k}a + ${base} \\le ${Sm}$`),
        ],
        `floor(Rational(${Sm} - ${base}, ${k}))`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const n = 2 * r.int(2, 5);
        const cells = n * n;
        const ans = cells / 2 - 2;
        return num(
          T(
            `$${n}\\times ${n}$ katakli taxtadan ikki qarama-qarshi burchak kataklari olib tashlandi. Qolgan qismga eng ko'pi bilan nechta $1\\times 2$ domino (kataklar bo'yicha, ustma-ust tushmasdan) joylashtirish mumkin?`,
            `Из доски $${n}\\times ${n}$ вырезали две противоположные угловые клетки. Какое наибольшее число доминошек $1\\times 2$ можно положить на оставшуюся часть (по клеткам, без наложений)?`,
            `Two opposite corner squares are cut out of an $${n}\\times ${n}$ board. What is the largest number of $1\\times 2$ dominoes that can be placed on the rest (along the squares, without overlapping)?`,
          ),
          ans,
          [
            T(
              `Shaxmat tartibida bo'yaymiz: ${cells} katakdan ${cells / 2} tasi qora, ${cells / 2} tasi oq. Qarama-qarshi burchaklar bir xil rangda (qora), demak $${cells / 2 - 2}$ qora va $${cells / 2}$ oq katak qoldi.`,
              `Раскрасим в шахматном порядке: из ${cells} клеток ${cells / 2} чёрных и ${cells / 2} белых. Противоположные углы одного цвета (чёрные), значит, остались $${cells / 2 - 2}$ чёрных и $${cells / 2}$ белых клеток.`,
              `Colour like a chessboard: of the ${cells} squares ${cells / 2} are black and ${cells / 2} white. Opposite corners share a colour (black), so $${cells / 2 - 2}$ black and $${cells / 2}$ white squares remain.`,
            ),
            T(
              `Baho: har bir domino bitta qora va bitta oq katakni yopadi — dominolar $${ans}$ tadan ko'p emas.`,
              `Оценка: каждая доминошка закрывает одну чёрную и одну белую клетку — доминошек не больше $${ans}$.`,
              `Bound: every domino covers one black and one white square — there are at most $${ans}$ dominoes.`,
            ),
            T(
              `Misol: $${ans}$ ta dominoni qatorlar bo'ylab joylashtirib, faqat ikki oq katakni bo'sh qoldirish mumkin. Javob: $${ans}$.`,
              `Пример: $${ans}$ доминошек можно уложить по рядам, оставив пустыми лишь две белые клетки. Ответ: $${ans}$.`,
              `Example: $${ans}$ dominoes can be laid along the rows, leaving only two white squares empty. Answer: $${ans}$.`,
            ),
          ],
          [
            T(
              "Taxtani shaxmat tartibida bo'yang. Olib tashlangan burchaklar qanday rangda?",
              'Раскрасьте доску в шахматном порядке. Какого цвета вырезанные углы?',
              'Colour the board like a chessboard. What colour are the removed corners?',
            ),
            T(
              'Bitta domino qanday rangli kataklarni yopadi?',
              'Клетки каких цветов закрывает одна доминошка?',
              'Which colours does one domino cover?',
            ),
            S(`$${cells} : 2 - 2$`),
          ],
          `Min([floor(Rational(i + j, 2))*2 == i + j for i in [${list(1, n)}] for j in [${list(1, n)}]].count(True) - 2, [floor(Rational(i + j, 2))*2 != i + j for i in [${list(1, n)}] for j in [${list(1, n)}]].count(True))`,
        );
      }
      const m = r.int(3, 11);
      const n = r.int(3, 11);
      const ans = Math.ceil((m * n) / 2);
      const odd = (m * n) % 2 === 1;
      return num(
        T(
          `$${m}\\times ${n}$ katakli taxtada bir nechta katak tanlash kerak, bunda hech qaysi ikki tanlangan katakning umumiy tomoni bo'lmasin. Eng ko'pi bilan nechta katak tanlash mumkin?`,
          `На доске $${m}\\times ${n}$ нужно выбрать несколько клеток так, чтобы никакие две выбранные клетки не имели общей стороны. Какое наибольшее число клеток можно выбрать?`,
          `Some squares of an $${m}\\times ${n}$ board are to be chosen so that no two chosen squares share a side. What is the largest number of squares that can be chosen?`,
        ),
        ans,
        [
          T(
            `Baho: taxtani $1\\times 2$ bo'laklarga bo'lamiz${odd ? ' (bitta katak ortib qoladi)' : ''} — $${Math.floor((m * n) / 2)}$ ta bo'lak${odd ? ' va 1 katak' : ''}; har bir bo'lakdan ko'pi bilan bitta katak tanlanadi, demak $\\le ${ans}$.`,
            `Оценка: разобьём доску на куски $1\\times 2$${odd ? ' (одна клетка останется)' : ''} — $${Math.floor((m * n) / 2)}$ кусков${odd ? ' и 1 клетка' : ''}; из каждого куска можно выбрать не больше одной клетки, значит, $\\le ${ans}$.`,
            `Bound: split the board into $1\\times 2$ pieces${odd ? ' (one square is left over)' : ''} — $${Math.floor((m * n) / 2)}$ pieces${odd ? ' and 1 square' : ''}; at most one square per piece, so $\\le ${ans}$.`,
          ),
          T(
            `Misol: shaxmat bo'yog'idagi ${odd ? 'burchak rangidagi ' : 'bir rangdagi '}hamma kataklar — ularning soni $${ans}$, va ular umumiy tomonga ega emas. Javob: $${ans}$.`,
            `Пример: все клетки ${odd ? 'цвета угловой клетки' : 'одного цвета'} в шахматной раскраске — их $${ans}$, и у них нет общих сторон. Ответ: $${ans}$.`,
            `Example: all squares of ${odd ? 'the corner colour' : 'one colour'} in the chessboard colouring — there are $${ans}$ and none share a side. Answer: $${ans}$.`,
          ),
        ],
        [
          T(
            "Qo'shni ikki katak bir vaqtda tanlana olmaydi. Taxtani juft-juft kataklarga bo'lib ko'ring.",
            'Две соседние клетки нельзя выбрать одновременно. Попробуйте разбить доску на пары клеток.',
            'Two neighbouring squares cannot both be chosen. Try splitting the board into pairs of squares.',
          ),
          T(
            "Misol uchun shaxmat bo'yog'iga qarang.",
            'Для примера посмотрите на шахматную раскраску.',
            'For the example, look at the chessboard colouring.',
          ),
          S(`$\\lceil ${m * n} : 2 \\rceil$`),
        ],
        `ceiling(Rational(${m}*${n}, 2))`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const m = r.int(3, 12);
        const n = r.int(3, 12);
        const a = Math.ceil(m / 2);
        const b = Math.ceil(n / 2);
        return num(
          T(
            `$${m}\\times ${n}$ katakli taxtaga bir-birini urmaydigan (ya'ni qo'shni kataklarda, shu jumladan diagonal bo'yicha qo'shni kataklarda turmaydigan) eng ko'pi bilan nechta shoh qo'yish mumkin?`,
            `Какое наибольшее число королей, не бьющих друг друга (т.е. не стоящих в соседних клетках, в том числе по диагонали), можно расставить на доске $${m}\\times ${n}$?`,
            `What is the largest number of kings that do not attack each other (i.e. are not on neighbouring squares, diagonals included) that can be placed on an $${m}\\times ${n}$ board?`,
          ),
          a * b,
          [
            T(
              `Baho: taxtani $2\\times 2$ kvadratlarga bo'lamiz (chetda kichikroq bo'laklar qoladi) — $${a}\\cdot ${b} = ${a * b}$ ta bo'lak. Bitta bo'lakdagi ikki shoh bir-birini uradi, demak shohlar $\\le ${a * b}$.`,
              `Оценка: разобьём доску на квадраты $2\\times 2$ (у края — куски поменьше) — $${a}\\cdot ${b} = ${a * b}$ кусков. Два короля в одном куске бьют друг друга, поэтому королей $\\le ${a * b}$.`,
              `Bound: split the board into $2\\times 2$ squares (smaller pieces at the edges) — $${a}\\cdot ${b} = ${a * b}$ pieces. Two kings in one piece attack each other, so there are $\\le ${a * b}$ kings.`,
            ),
            T(
              `Misol: shohlarni toq tartibli satr va toq tartibli ustunlar kesishmasiga qo'yamiz — $${a}\\cdot ${b} = ${a * b}$ ta, ular urishmaydi. Javob: $${a * b}$.`,
              `Пример: ставим королей на пересечения нечётных строк и нечётных столбцов — $${a}\\cdot ${b} = ${a * b}$, они не бьют друг друга. Ответ: $${a * b}$.`,
              `Example: put kings where odd-numbered rows meet odd-numbered columns — $${a}\\cdot ${b} = ${a * b}$ kings, none attacking. Answer: $${a * b}$.`,
            ),
          ],
          [
            T(
              "$2\\times 2$ kvadratda nechta urishmaydigan shoh bo'lishi mumkin?",
              'Сколько не бьющих друг друга королей может быть в квадрате $2\\times 2$?',
              'How many non-attacking kings fit in a $2\\times 2$ square?',
            ),
            T(
              "Taxtani shunday kvadratlarga bo'lib, ularni sanang; so'ng misol tuzing.",
              'Разбейте доску на такие квадраты, сосчитайте их и постройте пример.',
              'Split the board into such squares, count them and build an example.',
            ),
            S(`$\\lceil ${m} : 2 \\rceil\\cdot \\lceil ${n} : 2 \\rceil$`),
          ],
          `ceiling(Rational(${m}, 2))*ceiling(Rational(${n}, 2))`,
        );
      }
      const k = r.int(4, 9);
      const minS = (k * (k + 1)) / 2;
      const Sm = r.int(minS + 3, minS + 90);
      const base = (k * (k - 1)) / 2;
      const ans = Math.ceil((Sm + base) / k);
      // example: ans, ans-1, …, ans-k+1 reduced from the bottom until the sum is Sm
      const top = Array.from({ length: k }, (_, i) => ans - i);
      let over = top.reduce((s, v) => s + v, 0) - Sm;
      const ex = [...top];
      for (let i = k - 1; i >= 1 && over > 0; i--) {
        const floorV = i === k - 1 ? 1 : ex[i + 1]! + 1;
        const cut = Math.min(over, ex[i]! - floorV);
        ex[i] = ex[i]! - cut;
        over -= cut;
      }
      const exTxt = [...ex].reverse().join(', ');
      return num(
        T(
          `Olimpiadada ${k} nafar o'quvchi jami ${Sm} ta masala yechdi; har biri kamida bitta masala yechgan va hech qaysi ikkitasi bir xil sondagi masala yechmagan. Eng ko'p masala yechgan o'quvchi kamida nechta masala yechgan?`,
          `На олимпиаде ${k} школьников решили вместе ${Sm} задач; каждый решил хотя бы одну, и никакие двое не решили поровну. Какое наименьшее число задач мог решить победитель (тот, кто решил больше всех)?`,
          `At an olympiad ${k} pupils solved ${Sm} problems in total; each solved at least one and no two solved the same number. What is the smallest number of problems the top scorer could have solved?`,
        ),
        ans,
        [
          T(
            `Eng ko'p yechgan — $a$. Qolganlari turli va $a$ dan kichik, demak ko'pi bilan $a - 1, a - 2, \\dots, a - ${k - 1}$: $${Sm} \\le ${k}a - ${base}$.`,
            `Победитель решил $a$. Остальные различны и меньше $a$, значит, не больше $a - 1, a - 2, \\dots, a - ${k - 1}$: $${Sm} \\le ${k}a - ${base}$.`,
            `Let the top scorer solve $a$. The others are distinct and below $a$, so at most $a - 1, a - 2, \\dots, a - ${k - 1}$: $${Sm} \\le ${k}a - ${base}$.`,
          ),
          T(
            `Baho: $a \\ge \\frac{${Sm} + ${base}}{${k}} = \\frac{${Sm + base}}{${k}}$, $a$ butun, demak $a \\ge ${ans}$.`,
            `Оценка: $a \\ge \\frac{${Sm} + ${base}}{${k}} = \\frac{${Sm + base}}{${k}}$, $a$ целое, значит, $a \\ge ${ans}$.`,
            `Bound: $a \\ge \\frac{${Sm} + ${base}}{${k}} = \\frac{${Sm + base}}{${k}}$, and $a$ is whole, so $a \\ge ${ans}$.`,
          ),
          T(
            `Misol: $${exTxt}$ — turli, yig'indisi $${Sm}$. Javob: $${ans}$.`,
            `Пример: $${exTxt}$ — различны, сумма $${Sm}$. Ответ: $${ans}$.`,
            `Example: $${exTxt}$ — distinct, the sum is $${Sm}$. Answer: $${ans}$.`,
          ),
        ],
        [
          T(
            "G'olib yechgan masalalar sonini $a$ deb oling. Qolganlar ko'pi bilan nechtadan yechgan bo'lishi mumkin?",
            'Обозначьте результат победителя через $a$. Сколько самое большее могли решить остальные?',
            'Call the top score $a$. At most how many could the others have solved?',
          ),
          T(
            "Jami yig'indi uchun tengsizlik tuzing; so'ng tenglik bo'ladigan misolni toping.",
            'Составьте неравенство для общей суммы, затем найдите пример.',
            'Write an inequality for the total, then find an example.',
          ),
          S(`$${Sm} \\le ${k}a - ${base}$`),
        ],
        `ceiling(Rational(${Sm} + ${base}, ${k}))`,
      );
    },
  },
};

/* =====================================================================
 * Estimation and bounds: estimate plus example (grade 9)
 * ===================================================================== */
const estimation: SkillDef = {
  id: 'g9-estimation-bounds',
  title: T(
    'Baholash va misol: eng katta va eng kichik qiymatlar',
    'Оценка плюс пример: наибольшее и наименьшее',
    'Estimation and bounds: estimate plus example',
  ),
  theory: T(
    `«Eng ko'pi bilan nechta?», «eng kamida nechta?» degan savollarga to'liq javob ikki qismdan iborat: baho — bundan ko'p (kam) bo'lishi mumkin emasligining isboti, va misol — aynan shu qiymatga erishiladigan holat. Faqat misol yetarli emas (yaxshiroq misol bo'lishi mumkin), faqat baho ham yetarli emas (unga erishib bo'lmasligi mumkin). Namunaviy masala: yig'indisi $100$ bo'lgan turli natural sonlar eng ko'pi bilan nechta bo'lishi mumkin? Baho: $k$ ta turli natural sonning yig'indisi kamida $1+2+\\dots+k=\\frac{k(k+1)}{2}$; $k=14$ da bu $105>100$, demak $k\\le13$. Misol: $1, 2, \\dots, 12$ va $100-78=22$ — $13$ ta son. Javob: $13$. Taxminiy baholash ham shu g'oyaga tayanadi: $\\sqrt{N}$ ning butun qismi — $a^2\\le N<(a+1)^2$ bo'ladigan $a$ son; masalan, $28^2=784\\le 800<841=29^2$, demak $\\sqrt{800}\\approx28{,}3$. Tarozi masalasi: $1$ dan $N$ gacha har qanday butun massani tortish uchun (toshlar bitta pallaga qo'yiladi) eng kamida nechta tosh kerak? $k$ ta tosh bilan ko'pi bilan $2^k-1$ xil bo'sh bo'lmagan to'plam tuziladi, demak $2^k-1\\ge N$ (baho); $1, 2, 4, \\dots, 2^{k-1}$ toshlar hammasini tortadi (misol). Toshlar ikkala pallaga qo'yilsa, har bir tosh uch holatda bo'ladi va $\\frac{3^k-1}{2}\\ge N$, misol $1, 3, 9, \\dots$ Yig'indisi $S$ bo'lgan natural sonlarning eng katta ko'paytmasi: $5$ va undan katta qo'shiluvchini $2+(m-2)$ ga ajratish ko'paytmani oshiradi, $4=2+2$, $1$ foydasiz, uchta $2$ ni ikkita $3$ ga almashtirish yaxshiroq ($8<9$) — demak faqat $3$ lar va ko'pi bilan ikkita $2$. Imtihonda bu usul javobni tekshirish uchun ham foydali: javobni taxminan baholab, mos kelmaydigan variantlarni tashlab yuboring (vaqt strategiyasi — «Imtihon formati va strategiyalar» bo'limida). Tipik xatolar: bitta misol keltirib, «eng katta» deb e'lon qilish; bahoni isbotlab, misolni tekshirmaslik; chegaraviy holda $\\le$ va $<$ ni adashtirish.`,
    `Полный ответ на вопросы «какое наибольшее?», «какое наименьшее?» состоит из двух частей: оценка — доказательство, что больше (меньше) быть не может, и пример — ситуация, где это значение достигается. Одного примера мало (может найтись лучше), одной оценки тоже мало (её может быть невозможно достичь). Образец: какое наибольшее количество различных натуральных чисел может дать в сумме $100$? Оценка: сумма $k$ различных натуральных чисел не меньше $1+2+\\dots+k=\\frac{k(k+1)}{2}$; при $k=14$ это $105>100$, значит, $k\\le13$. Пример: $1, 2, \\dots, 12$ и $100-78=22$ — $13$ чисел. Ответ: $13$. На той же идее основана и прикидка: целая часть $\\sqrt{N}$ — это такое $a$, что $a^2\\le N<(a+1)^2$; например, $28^2=784\\le 800<841=29^2$, значит, $\\sqrt{800}\\approx28{,}3$. Задача о гирях: какое наименьшее число гирь нужно, чтобы взвесить любую целую массу от $1$ до $N$ (гири кладут на одну чашу)? Из $k$ гирь можно составить не больше $2^k-1$ непустых наборов, поэтому $2^k-1\\ge N$ (оценка); гири $1, 2, 4, \\dots, 2^{k-1}$ взвешивают всё (пример). Если гири можно класть на обе чаши, у каждой три положения и $\\frac{3^k-1}{2}\\ge N$, пример — $1, 3, 9, \\dots$ Наибольшее произведение натуральных чисел с суммой $S$: слагаемое $5$ и больше выгодно разбить на $2+(m-2)$, $4=2+2$, $1$ бесполезна, три двойки выгодно заменить двумя тройками ($8<9$) — значит, только тройки и не больше двух двоек. На экзамене этот приём помогает и проверять ответ: прикиньте его и отбросьте неподходящие варианты (стратегия времени — в разделе «Формат экзамена и стратегии»). Типичные ошибки: привести один пример и объявить его наибольшим; доказать оценку, но не проверить пример; путать $\\le$ и $<$ в граничном случае.`,
    `A full answer to "what is the largest…?" or "the smallest…?" has two parts: an estimate (bound) — a proof that more (fewer) is impossible, and an example — a case that reaches the value. An example alone is not enough (a better one may exist), and neither is a bound alone (it may be unreachable). Model problem: what is the largest number of distinct natural numbers that add up to $100$? Bound: $k$ distinct natural numbers add up to at least $1+2+\\dots+k=\\frac{k(k+1)}{2}$; for $k=14$ that is $105>100$, so $k\\le13$. Example: $1, 2, \\dots, 12$ and $100-78=22$ — $13$ numbers. Answer: $13$. Rough estimation uses the same idea: the integer part of $\\sqrt{N}$ is the $a$ with $a^2\\le N<(a+1)^2$; e.g. $28^2=784\\le 800<841=29^2$, so $\\sqrt{800}\\approx28.3$. A weights problem: what is the least number of weights needed to weigh every whole mass from $1$ to $N$ (weights on one pan)? $k$ weights form at most $2^k-1$ non-empty sets, so $2^k-1\\ge N$ (bound); the weights $1, 2, 4, \\dots, 2^{k-1}$ weigh everything (example). If weights may go on both pans, each has three positions and $\\frac{3^k-1}{2}\\ge N$, with example $1, 3, 9, \\dots$ The largest product of natural numbers with sum $S$: a part of $5$ or more is better split into $2+(m-2)$, $4=2+2$, a $1$ is useless, and three $2$s are better as two $3$s ($8<9$) — so only $3$s and at most two $2$s. In an exam this also helps to check an answer: estimate it and drop the options that do not fit (time strategy is in the "Exam format and strategies" section). Typical mistakes: giving one example and calling it the largest; proving the bound but not checking the example; mixing up $\\le$ and $<$ at the boundary.`,
  ),
  templates: {
    easy: (r) => {
      const Sm = r.int(20, 300);
      let k = 1;
      while (((k + 1) * (k + 2)) / 2 <= Sm) k++;
      const base = ((k - 1) * k) / 2;
      const last = Sm - base;
      return num(
        T(
          `Yig'indisi ${Sm} ga teng bo'lgan turli natural sonlar eng ko'pi bilan nechta bo'lishi mumkin?`,
          `Какое наибольшее количество различных натуральных чисел может дать в сумме ${Sm}?`,
          `What is the largest number of distinct natural numbers that can add up to ${Sm}?`,
        ),
        k,
        [
          T(
            `Baho: $m$ ta turli natural sonning yig'indisi kamida $\\frac{m(m + 1)}{2}$. $m = ${k + 1}$ da $\\frac{${k + 1}\\cdot ${k + 2}}{2} = ${((k + 1) * (k + 2)) / 2} > ${Sm}$, demak $m \\le ${k}$.`,
            `Оценка: сумма $m$ различных натуральных чисел не меньше $\\frac{m(m + 1)}{2}$. При $m = ${k + 1}$ это $\\frac{${k + 1}\\cdot ${k + 2}}{2} = ${((k + 1) * (k + 2)) / 2} > ${Sm}$, значит, $m \\le ${k}$.`,
            `Bound: $m$ distinct natural numbers add up to at least $\\frac{m(m + 1)}{2}$. For $m = ${k + 1}$ that is $\\frac{${k + 1}\\cdot ${k + 2}}{2} = ${((k + 1) * (k + 2)) / 2} > ${Sm}$, so $m \\le ${k}$.`,
          ),
          T(
            `Misol: $1, 2, \\dots, ${k - 1}$ va $${Sm} - ${base} = ${last}$ (u $${k - 1}$ dan katta) — $${k}$ ta turli son. Javob: $${k}$.`,
            `Пример: $1, 2, \\dots, ${k - 1}$ и $${Sm} - ${base} = ${last}$ (оно больше $${k - 1}$) — $${k}$ различных чисел. Ответ: $${k}$.`,
            `Example: $1, 2, \\dots, ${k - 1}$ and $${Sm} - ${base} = ${last}$ (greater than $${k - 1}$) — $${k}$ distinct numbers. Answer: $${k}$.`,
          ),
        ],
        [
          T(
            "Sonlar ko'p bo'lishi uchun ular iloji boricha kichik bo'lishi kerak. Eng kichik turli sonlar qaysilar?",
            'Чтобы чисел было много, они должны быть как можно меньше. Какие различные числа самые маленькие?',
            'To have many numbers they must be as small as possible. Which distinct numbers are smallest?',
          ),
          T(
            '$1 + 2 + \\dots + m$ qachon berilgan sondan oshib ketadi?',
            'Когда $1 + 2 + \\dots + m$ превысит данное число?',
            'When does $1 + 2 + \\dots + m$ exceed the given number?',
          ),
          S(`$\\frac{m(m + 1)}{2} \\le ${Sm}$`),
        ],
        `max([m for m in [${list(1, 25)}] if m*(m + 1) <= 2*${Sm}])`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        let N = r.int(50, 999);
        let a = Math.floor(Math.sqrt(N));
        if (a * a === N) N++;
        a = Math.floor(Math.sqrt(N));
        return num(
          T(
            `Kalkulyatorsiz baholang: $\\sqrt{${N}}$ qaysi ikki ketma-ket natural son orasida yotadi? Kichigini kiriting.`,
            `Оцените без калькулятора: между какими двумя последовательными натуральными числами лежит $\\sqrt{${N}}$? Введите меньшее.`,
            `Estimate without a calculator: between which two consecutive natural numbers does $\\sqrt{${N}}$ lie? Enter the smaller one.`,
          ),
          a,
          [
            T(
              `Kvadratlar bilan solishtiramiz: $${a}^2 = ${a * a}$, $${a + 1}^2 = ${(a + 1) * (a + 1)}$.`,
              `Сравниваем с квадратами: $${a}^2 = ${a * a}$, $${a + 1}^2 = ${(a + 1) * (a + 1)}$.`,
              `Compare with squares: $${a}^2 = ${a * a}$, $${a + 1}^2 = ${(a + 1) * (a + 1)}$.`,
            ),
            S(
              `$${a * a} < ${N} < ${(a + 1) * (a + 1)} \\Rightarrow ${a} < \\sqrt{${N}} < ${a + 1}$`,
            ),
          ],
          [
            T(
              "Qaysi to'liq kvadratlar berilgan songa eng yaqin?",
              'Какие полные квадраты ближе всего к данному числу?',
              'Which perfect squares are closest to the given number?',
            ),
            T(
              "O'nliklar bilan qo'pol baholang: $10^2 = 100$, $20^2 = 400$, $30^2 = 900$.",
              'Грубо оцените по десяткам: $10^2 = 100$, $20^2 = 400$, $30^2 = 900$.',
              'Estimate roughly by tens: $10^2 = 100$, $20^2 = 400$, $30^2 = 900$.',
            ),
            S(`$a^2 \\le ${N} < (a + 1)^2$`),
          ],
          `floor(sqrt(${N}))`,
        );
      }
      const A = r.int(10, 600);
      const B = A + r.int(100, 900);
      const lo = Math.ceil(Math.sqrt(A));
      const hi = Math.floor(Math.sqrt(B));
      return num(
        T(
          `${A} dan ${B} gacha (shu sonlar ham kiradi) nechta to'liq kvadrat bor?`,
          `Сколько полных квадратов натуральных чисел находится между ${A} и ${B} (включая эти числа)?`,
          `How many perfect squares lie between ${A} and ${B} (inclusive)?`,
        ),
        hi - lo + 1,
        [
          T(
            `Pastki chegara: $${lo - 1}^2 = ${(lo - 1) * (lo - 1)} < ${A} \\le ${lo * lo} = ${lo}^2$ — birinchi kvadrat $${lo}^2$.`,
            `Нижняя граница: $${lo - 1}^2 = ${(lo - 1) * (lo - 1)} < ${A} \\le ${lo * lo} = ${lo}^2$ — первый квадрат $${lo}^2$.`,
            `Lower bound: $${lo - 1}^2 = ${(lo - 1) * (lo - 1)} < ${A} \\le ${lo * lo} = ${lo}^2$ — the first square is $${lo}^2$.`,
          ),
          T(
            `Yuqori chegara: $${hi}^2 = ${hi * hi} \\le ${B} < ${(hi + 1) * (hi + 1)} = ${hi + 1}^2$ — oxirgisi $${hi}^2$.`,
            `Верхняя граница: $${hi}^2 = ${hi * hi} \\le ${B} < ${(hi + 1) * (hi + 1)} = ${hi + 1}^2$ — последний $${hi}^2$.`,
            `Upper bound: $${hi}^2 = ${hi * hi} \\le ${B} < ${(hi + 1) * (hi + 1)} = ${hi + 1}^2$ — the last is $${hi}^2$.`,
          ),
          S(`$${hi} - ${lo} + 1 = ${hi - lo + 1}$`),
        ],
        [
          T(
            'Birinchi va oxirgi kvadratni baholab toping.',
            'Найдите оценкой первый и последний квадраты.',
            'Find the first and the last square by estimation.',
          ),
          T(
            '$a$ dan $b$ gacha butun sonlar soni $b - a + 1$ ga teng.',
            'Целых чисел от $a$ до $b$ ровно $b - a + 1$.',
            'There are $b - a + 1$ whole numbers from $a$ to $b$.',
          ),
          S(`$\\lfloor\\sqrt{${B}}\\rfloor - \\lceil\\sqrt{${A}}\\rceil + 1$`),
        ],
        `[${A} <= m*m and m*m <= ${B} for m in [${list(1, 40)}]].count(True)`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const N = r.int(10, 1000);
        let k = 1;
        while (2 ** k - 1 < N) k++;
        return num(
          T(
            `Bir pallali tarozida $1$ dan ${N} grammgacha bo'lgan har qanday butun massali yukni tortish uchun eng kamida nechta tosh kerak? (Toshlar faqat bitta pallaga qo'yiladi, yuk — ikkinchisiga.)`,
            `Какое наименьшее число гирь нужно, чтобы на чашечных весах можно было взвесить любой груз целой массы от $1$ до ${N} г? (Гири кладут только на одну чашу, груз — на другую.)`,
            `What is the least number of weights needed to weigh any load of whole mass from $1$ to ${N} g on a balance? (Weights go on one pan only, the load on the other.)`,
          ),
          k,
          [
            T(
              `Baho: $m$ ta toshdan $2^m - 1$ ta bo'sh bo'lmagan to'plam tuziladi — ko'pi bilan shuncha turli massa. $2^${k - 1} - 1 = ${2 ** (k - 1) - 1} < ${N}$, demak $${k - 1}$ ta tosh yetmaydi.`,
              `Оценка: из $m$ гирь получается $2^m - 1$ непустых наборов — не больше стольких разных масс. $2^${k - 1} - 1 = ${2 ** (k - 1) - 1} < ${N}$, значит, $${k - 1}$ гирь мало.`,
              `Bound: $m$ weights form $2^m - 1$ non-empty sets — at most that many masses. $2^${k - 1} - 1 = ${2 ** (k - 1) - 1} < ${N}$, so $${k - 1}$ weights are not enough.`,
            ),
            T(
              `Misol: $1, 2, 4, \\dots, ${2 ** (k - 1)}$ — $${k}$ ta tosh; har bir son ikkilik yozuvga ega, ular $${2 ** k - 1} \\ge ${N}$ gacha hamma massalarni beradi. Javob: $${k}$.`,
              `Пример: $1, 2, 4, \\dots, ${2 ** (k - 1)}$ — $${k}$ гирь; у каждого числа есть двоичная запись, они дают все массы до $${2 ** k - 1} \\ge ${N}$. Ответ: $${k}$.`,
              `Example: $1, 2, 4, \\dots, ${2 ** (k - 1)}$ — $${k}$ weights; every number has a binary form, so they give all masses up to $${2 ** k - 1} \\ge ${N}$. Answer: $${k}$.`,
            ),
          ],
          [
            T(
              "$m$ ta tosh bilan nechta turli massa hosil qilish mumkin (eng ko'pi bilan)?",
              'Сколько различных масс (самое большее) можно составить из $m$ гирь?',
              'At most how many different masses can $m$ weights make?',
            ),
            T(
              "Ikkining darajalarini tosh sifatida sinab ko'ring.",
              'Попробуйте гири — степени двойки.',
              'Try weights that are powers of two.',
            ),
            S(`$2^m - 1 \\ge ${N}$`),
          ],
          `min([m for m in [${list(1, 12)}] if 2**m - 1 >= ${N}])`,
        );
      }
      if (kind === 1) {
        const N = r.int(10, 1000);
        let k = 1;
        while ((3 ** k - 1) / 2 < N) k++;
        return num(
          T(
            `Ikki pallali tarozida $1$ dan ${N} grammgacha bo'lgan har qanday butun massali yukni tortish uchun eng kamida nechta tosh kerak? (Toshlarni ikkala pallaga ham qo'yish mumkin.)`,
            `Какое наименьшее число гирь нужно, чтобы на чашечных весах можно было взвесить любой груз целой массы от $1$ до ${N} г, если гири можно класть на обе чаши?`,
            `What is the least number of weights needed to weigh any load of whole mass from $1$ to ${N} g on a balance if weights may go on both pans?`,
          ),
          k,
          [
            T(
              `Baho: har bir tosh uch holatda (yukli pallada, bo'sh pallada, tashqarida) — $3^m$ holat; ulardan biri nol, qolganlari $\\pm$ juft, demak ko'pi bilan $\\frac{3^m - 1}{2}$ ta musbat massa. $\\frac{3^${k - 1} - 1}{2} = ${(3 ** (k - 1) - 1) / 2} < ${N}$ — $${k - 1}$ ta tosh yetmaydi.`,
              `Оценка: у каждой гири три положения (на чаше с грузом, на другой чаше, не используется) — $3^m$ вариантов; один даёт ноль, остальные разбиваются на пары $\\pm$, значит, положительных масс не больше $\\frac{3^m - 1}{2}$. $\\frac{3^${k - 1} - 1}{2} = ${(3 ** (k - 1) - 1) / 2} < ${N}$ — $${k - 1}$ гирь мало.`,
              `Bound: each weight has three positions (with the load, on the other pan, unused) — $3^m$ options; one gives zero and the rest pair up as $\\pm$, so at most $\\frac{3^m - 1}{2}$ positive masses. $\\frac{3^${k - 1} - 1}{2} = ${(3 ** (k - 1) - 1) / 2} < ${N}$ — $${k - 1}$ weights are not enough.`,
            ),
            T(
              `Misol: $1, 3, 9, \\dots, ${3 ** (k - 1)}$ — $${k}$ ta tosh $${(3 ** k - 1) / 2} \\ge ${N}$ gacha hamma massalarni beradi. Javob: $${k}$.`,
              `Пример: $1, 3, 9, \\dots, ${3 ** (k - 1)}$ — $${k}$ гирь дают все массы до $${(3 ** k - 1) / 2} \\ge ${N}$. Ответ: $${k}$.`,
              `Example: $1, 3, 9, \\dots, ${3 ** (k - 1)}$ — $${k}$ weights give every mass up to $${(3 ** k - 1) / 2} \\ge ${N}$. Answer: $${k}$.`,
            ),
          ],
          [
            T(
              "Bitta tosh nechta holatda bo'lishi mumkin?",
              'В скольких положениях может быть одна гиря?',
              'How many positions can one weight be in?',
            ),
            T(
              "Uchning darajalarini tosh sifatida sinab ko'ring.",
              'Попробуйте гири — степени тройки.',
              'Try weights that are powers of three.',
            ),
            S(`$\\frac{3^m - 1}{2} \\ge ${N}$`),
          ],
          `min([m for m in [${list(1, 8)}] if 3**m - 1 >= 2*${N}])`,
        );
      }
      const Sm = r.int(8, 30);
      const q = Math.floor(Sm / 3);
      const rem = Sm % 3;
      const [threes, twos] = rem === 0 ? [q, 0] : rem === 1 ? [q - 1, 2] : [q, 1];
      const ans = 3 ** threes * 2 ** twos;
      const parts = `${threes ? `3^{${threes}}` : ''}${twos ? `${threes ? '\\cdot ' : ''}2${twos > 1 ? `^{${twos}}` : ''}` : ''}`;
      return num(
        T(
          `${Sm} sonini bir nechta natural son yig'indisi ko'rinishida yozing, shunda ularning ko'paytmasi eng katta bo'lsin. Shu eng katta ko'paytmani toping.`,
          `Представьте число ${Sm} в виде суммы нескольких натуральных чисел так, чтобы их произведение было наибольшим. Найдите это наибольшее произведение.`,
          `Write ${Sm} as a sum of natural numbers so that their product is as large as possible. Find that largest product.`,
        ),
        ans,
        [
          T(
            `Baho: $m \\ge 5$ qo'shiluvchini $2 + (m - 2)$ ga ajratsak, $2(m - 2) > m$ — ko'paytma oshadi; $4 = 2 + 2$; $1$ ko'paytmani oshirmaydi; $2 + 2 + 2$ ni $3 + 3$ ga almashtirish foydali ($8 < 9$). Demak, eng yaxshisi — faqat $3$ lar va ko'pi bilan ikkita $2$.`,
            `Оценка: слагаемое $m \\ge 5$ выгодно разбить на $2 + (m - 2)$, ведь $2(m - 2) > m$; $4 = 2 + 2$; единица произведение не увеличивает; $2 + 2 + 2$ выгодно заменить на $3 + 3$ ($8 < 9$). Значит, лучше всего — только тройки и не больше двух двоек.`,
            `Bound: a part $m \\ge 5$ is better split into $2 + (m - 2)$, since $2(m - 2) > m$; $4 = 2 + 2$; a $1$ never helps; $2 + 2 + 2$ is better as $3 + 3$ ($8 < 9$). So the best uses only $3$s and at most two $2$s.`,
          ),
          T(
            `$${Sm} = 3\\cdot ${q} + ${rem}$: ${rem === 0 ? 'faqat uchlar' : rem === 1 ? "bitta 3 va 1 o'rniga ikkita 2" : 'uchlar va bitta 2'} — $${threes}$ ta $3$ va $${twos}$ ta $2$.`,
            `$${Sm} = 3\\cdot ${q} + ${rem}$: ${rem === 0 ? 'одни тройки' : rem === 1 ? 'вместо одной тройки и единицы — две двойки' : 'тройки и одна двойка'} — $${threes}$ ${ruN(threes, ['тройка', 'тройки', 'троек'])} и $${twos}$ ${ruN(twos, ['двойка', 'двойки', 'двоек'])}.`,
            `$${Sm} = 3\\cdot ${q} + ${rem}$: ${rem === 0 ? 'only threes' : rem === 1 ? 'two 2s instead of one 3 and a 1' : 'threes and one 2'} — $${threes}$ threes and $${twos}$ twos.`,
          ),
          S(`$${parts} = ${ans}$`),
        ],
        [
          T(
            "Katta qo'shiluvchini ikkiga bo'lsak, ko'paytma oshadimi? $6$ va $3 + 3$ ni solishtiring.",
            'Увеличится ли произведение, если разбить большое слагаемое? Сравните $6$ и $3 + 3$.',
            'Does splitting a big part increase the product? Compare $6$ with $3 + 3$.',
          ),
          T(
            "Qaysi qo'shiluvchilar qolishi mumkin: $2$ mi, $3$ mi? Nechta $2$ foydali?",
            'Какие слагаемые могут остаться: $2$ или $3$? Сколько двоек выгодно?',
            'Which parts can remain: $2$s or $3$s? How many $2$s are worth keeping?',
          ),
          S(`$${Sm} = 3\\cdot ${q} + ${rem}$`),
        ],
        `max([2**a*3**b for a in [${list(0, 15)}] for b in [${list(0, 10)}] if 2*a + 3*b == ${Sm}])`,
      );
    },
  },
};

export const ps8_9Skills: SkillDef[] = [extremalColoring, estimation];
