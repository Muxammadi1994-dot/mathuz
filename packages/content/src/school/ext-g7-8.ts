import type { Localized } from '../schema';
import type { SkillDef } from '../gen/types';
import { fmt, poly, pN, sN, cv } from '../gen/text';
import { mc, num, opt, T } from './kit';

/** Same text in all three languages (pure formulas). */
const S = (s: string) => T(s, s, s);
const par = (n: number) => (n < 0 ? `${pN(n)}` : String(n));
const sumOf = (a: number[]) => a.reduce((s, v) => s + v, 0);

/** A two-row frequency table rendered with KaTeX `array`, headers localized. */
function table(vals: number[], freqs: number[], hx: Localized, hf: Localized): Localized {
  const mk = (a: string, b: string) =>
    `$\\begin{array}{c|${'c'.repeat(vals.length)}} \\text{${a}} & ${vals.join(' & ')} \\\\ \\hline \\text{${b}} & ${freqs.join(' & ')} \\end{array}$`;
  return T(mk(hx.uz, hf.uz), mk(hx.ru, hf.ru), mk(hx.en, hf.en));
}
const GRADE_H = T('Baho', 'Оценка', 'Grade');
const FREQ_H = T('Chastota', 'Частота', 'Frequency');

// ───────────────────────────── Frequency tables ─────────────────────────────
const frequency: SkillDef = {
  id: 'g7-frequency',
  title: T(
    'Chastotalar jadvali va diagrammalar',
    'Таблицы частот и диаграммы',
    'Frequency tables and charts',
  ),
  theory: T(
    "Qiymatning chastotasi $f$ — u ma'lumotlar qatorida necha marta uchrashi. Chastotalar jadvalida har bir qiymat $x$ ostiga uning chastotasi yoziladi; barcha chastotalar yig'indisi ma'lumotlar soniga teng: $f_1+f_2+\\dots+f_k=n$. Nisbiy chastota $\\frac{f}{n}$ (ko'pincha foizda: $\\frac{f}{n}\\cdot100\\%$). O'rta arifmetik: $\\bar x=\\frac{x_1f_1+x_2f_2+\\dots+x_kf_k}{n}$. Moda — chastotasi eng katta qiymat; mediana — tartiblangan qatorning o'rtasidagi qiymat. Ustunli diagrammada ustun balandligi chastotaga teng; doiraviy diagrammada sektor burchagi $\\frac{f}{n}\\cdot360^\\circ$. Misol: baholar $3,4,5$ chastotalari $2,5,3$ bo'lsa, $n=10$, $\\bar x=\\frac{6+20+15}{10}=4{,}1$, beshlar ulushi $30\\%$, sektor burchagi $108^\\circ$. Tipik xato: yig'indini $n$ ga emas, turli qiymatlar soniga ($3$ ga) bo'lish yoki chastotani qiymat bilan adashtirish.",
    'Частота $f$ значения — сколько раз оно встречается в ряду данных. В таблице частот под каждым значением $x$ пишут его частоту; сумма всех частот равна объёму ряда: $f_1+f_2+\\dots+f_k=n$. Относительная частота $\\frac{f}{n}$ (часто в процентах: $\\frac{f}{n}\\cdot100\\%$). Среднее арифметическое: $\\bar x=\\frac{x_1f_1+x_2f_2+\\dots+x_kf_k}{n}$. Мода — значение с наибольшей частотой; медиана — середина упорядоченного ряда. На столбчатой диаграмме высота столбца равна частоте; на круговой угол сектора равен $\\frac{f}{n}\\cdot360^\\circ$. Пример: оценки $3,4,5$ с частотами $2,5,3$: $n=10$, $\\bar x=\\frac{6+20+15}{10}=4{,}1$, доля пятёрок $30\\%$, угол сектора $108^\\circ$. Типичная ошибка: делить сумму не на $n$, а на число различных значений (на $3$), или путать частоту со значением.',
    'The frequency $f$ of a value is how many times it occurs in a data set. A frequency table lists each value $x$ with its frequency; all frequencies add up to the size of the data set: $f_1+f_2+\\dots+f_k=n$. Relative frequency is $\\frac{f}{n}$ (often as a percentage, $\\frac{f}{n}\\cdot100\\%$). Mean: $\\bar x=\\frac{x_1f_1+x_2f_2+\\dots+x_kf_k}{n}$. The mode is the value with the greatest frequency; the median is the middle of the ordered data. In a bar chart the bar height is the frequency; in a pie chart the sector angle is $\\frac{f}{n}\\cdot360^\\circ$. Example: grades $3,4,5$ with frequencies $2,5,3$ give $n=10$, $\\bar x=\\frac{6+20+15}{10}=4.1$, a $30\\%$ share of fives and a $108^\\circ$ sector. Typical mistake: dividing by the number of different values ($3$) instead of $n$, or confusing a frequency with a value.',
  ),
  templates: {
    easy: (r) => {
      const f = [r.int(1, 5), r.int(3, 9), r.int(4, 12), r.int(2, 9)];
      const ask = r.int(0, 2);
      const parts = ask === 0 ? f : ask === 1 ? [f[2]!, f[3]!] : [f[0]!, f[1]!];
      const v = sumOf(parts);
      const tb = table([2, 3, 4, 5], f, GRADE_H, FREQ_H);
      const q = [
        T(
          "Sinfda nechta o'quvchi bor?",
          'Сколько учеников в классе?',
          'How many students are in the class?',
        ),
        T(
          "Nechta o'quvchi $4$ yoki $5$ baho olgan?",
          'Сколько учеников получили $4$ или $5$?',
          'How many students got a $4$ or a $5$?',
        ),
        T(
          "Nechta o'quvchi $3$ yoki undan past baho olgan?",
          'Сколько учеников получили $3$ или ниже?',
          'How many students got a $3$ or lower?',
        ),
      ][ask]!;
      return num(
        T(
          `Nazorat ishi natijalari chastotalar jadvalida berilgan: ${tb.uz}. ${q.uz}`,
          `Результаты контрольной работы даны в таблице частот: ${tb.ru}. ${q.ru}`,
          `The results of a test are shown in a frequency table: ${tb.en}. ${q.en}`,
        ),
        v,
        [
          T(
            "Chastota — shu bahoni olgan o'quvchilar soni; kerakli chastotalarni qo'shamiz.",
            'Частота — число учеников с этой оценкой; складываем нужные частоты.',
            'A frequency is the number of students with that grade; add the needed frequencies.',
          ),
          S(`$${parts.join(' + ')} = ${v}$`),
        ],
        [
          T(
            'Jadvalning pastki qatori nimani bildiradi?',
            'Что означает нижняя строка таблицы?',
            'What does the bottom row of the table mean?',
          ),
          ask === 0
            ? T(
                "Barcha chastotalar yig'indisi o'quvchilar soniga teng.",
                'Сумма всех частот равна числу учеников.',
                'The sum of all frequencies is the number of students.',
              )
            : T(
                'Faqat kerakli baholar ustunlarini oling.',
                'Возьмите только столбцы нужных оценок.',
                'Take only the columns of the required grades.',
              ),
          S(`$${parts.join(' + ')}$`),
        ],
        parts.join(' + '),
      );
    },
    medium: (r) => {
      const f0 = r.int(1, 5);
      const f1 = r.int(2, 7);
      const f2 = r.int(3, Math.min(9, 19 - f0 - f1));
      const f3 = 20 - f0 - f1 - f2;
      const f = [f0, f1, f2, f3];
      const tb = table([2, 3, 4, 5], f, GRADE_H, FREQ_H);
      if (r.int(0, 1) === 0) {
        const s = 2 * f0 + 3 * f1 + 4 * f2 + 5 * f3;
        const v = s / 20;
        return num(
          T(
            `$20$ o'quvchining baholari: ${tb.uz}. O'rtacha bahoni toping.`,
            `Оценки $20$ учеников: ${tb.ru}. Найдите средний балл.`,
            `The grades of $20$ students: ${tb.en}. Find the mean grade.`,
          ),
          v,
          [
            S(`$\\sum xf = 2\\cdot ${f0} + 3\\cdot ${f1} + 4\\cdot ${f2} + 5\\cdot ${f3} = ${s}$`),
            S(`$\\bar x = \\frac{${s}}{20} = ${fmt(v)}$`),
          ],
          [
            T(
              `Har bir bahoni uning chastotasiga ko'paytiring: $2\\cdot ${f0}$, $3\\cdot ${f1}$, $4\\cdot ${f2}$, $5\\cdot ${f3}$.`,
              `Умножьте каждую оценку на её частоту: $2\\cdot ${f0}$, $3\\cdot ${f1}$, $4\\cdot ${f2}$, $5\\cdot ${f3}$.`,
              `Multiply each grade by its frequency: $2\\cdot ${f0}$, $3\\cdot ${f1}$, $4\\cdot ${f2}$, $5\\cdot ${f3}$.`,
            ),
            T(
              `Ko'paytmalarni qo'shing: $${2 * f0} + ${3 * f1} + ${4 * f2} + ${5 * f3}$.`,
              `Сложите произведения: $${2 * f0} + ${3 * f1} + ${4 * f2} + ${5 * f3}$.`,
              `Add up the products: $${2 * f0} + ${3 * f1} + ${4 * f2} + ${5 * f3}$.`,
            ),
            T(
              "Yig'indini o'quvchilar soni $20$ ga bo'ling (4 ga emas!).",
              'Разделите сумму на число учеников $20$ (не на 4!).',
              'Divide by the number of students, $20$ (not by 4!).',
            ),
          ],
          `(2*${f0} + 3*${f1} + 4*${f2} + 5*${f3})/(${f0} + ${f1} + ${f2} + ${f3})`,
        );
      }
      const i = r.int(0, 3);
      const g = i + 2;
      const v = f[i]! * 5;
      return num(
        T(
          `$20$ o'quvchining baholari: ${tb.uz}. O'quvchilarning necha foizi $${g}$ baho olgan?`,
          `Оценки $20$ учеников: ${tb.ru}. Какой процент учеников получил $${g}$?`,
          `The grades of $20$ students: ${tb.en}. What percentage of the students got a $${g}$?`,
        ),
        v,
        [
          T(
            `$${g}$ bahoning nisbiy chastotasi: $\\frac{${f[i]}}{20}$.`,
            `Относительная частота оценки $${g}$: $\\frac{${f[i]}}{20}$.`,
            `The relative frequency of grade $${g}$ is $\\frac{${f[i]}}{20}$.`,
          ),
          S(`$\\frac{${f[i]}}{20}\\cdot 100\\% = ${v}\\%$`),
        ],
        [
          T(
            'Nisbiy chastota $\\frac{f}{n}$ ga teng.',
            'Относительная частота равна $\\frac{f}{n}$.',
            'Relative frequency equals $\\frac{f}{n}$.',
          ),
          T(`$f = ${f[i]}$, $n = 20$.`, `$f = ${f[i]}$, $n = 20$.`, `$f = ${f[i]}$, $n = 20$.`),
          T(
            "Foizga o'tish uchun $100$ ga ko'paytiring.",
            'Для процентов умножьте на $100$.',
            'Multiply by $100$ to get a percentage.',
          ),
        ],
        `100*${f[i]}/20`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const N = r.pick([24, 30, 36, 40, 45, 60, 72, 90, 120]);
        const k1 = r.int(1, Math.floor(N / 3));
        const k2 = r.int(1, Math.floor(N / 3));
        const k3 = N - k1 - k2;
        const v = (360 * k3) / N;
        return num(
          T(
            `$${N}$ ta o'quvchidan sevimli fani so'raldi: matematika — $${k1}$ ta, fizika — $${k2}$ ta, qolganlari — informatika. Doiraviy diagrammada informatikaga mos sektor burchagi necha gradus?`,
            `$${N}$ учеников спросили о любимом предмете: математика — $${k1}$, физика — $${k2}$, остальные — информатика. Каков угол сектора информатики на круговой диаграмме (в градусах)?`,
            `$${N}$ students named their favourite subject: maths — $${k1}$, physics — $${k2}$, the rest — computer science. What is the angle (in degrees) of the computer science sector in a pie chart?`,
          ),
          v,
          [
            T(
              `Informatika: $${N} - ${k1} - ${k2} = ${k3}$ ta o'quvchi.`,
              `Информатика: $${N} - ${k1} - ${k2} = ${k3}$ учеников.`,
              `Computer science: $${N} - ${k1} - ${k2} = ${k3}$ students.`,
            ),
            S(`$\\frac{${k3}}{${N}}\\cdot 360^\\circ = ${fmt(v)}^\\circ$`),
          ],
          [
            T(
              `Avval informatikani tanlaganlar sonini toping: $${N} - ${k1} - ${k2}$.`,
              `Сначала найдите, сколько выбрали информатику: $${N} - ${k1} - ${k2}$.`,
              `First find how many chose computer science: $${N} - ${k1} - ${k2}$.`,
            ),
            T(
              `Butun doira $360^\\circ$ — bu barcha $${N}$ ta o'quvchi.`,
              `Весь круг $360^\\circ$ — это все $${N}$ учеников.`,
              `The whole circle, $360^\\circ$, stands for all $${N}$ students.`,
            ),
            S(`$\\frac{${k3}}{${N}}\\cdot 360^\\circ$`),
          ],
          `360*(${N} - ${k1} - ${k2})/${N}`,
        );
      }
      const f = [r.int(1, 6), r.int(1, 7), r.int(1, 7), r.int(1, 6), r.int(1, 5)];
      const arr: number[] = [];
      f.forEach((c, x) => {
        for (let j = 0; j < c; j++) arr.push(x);
      });
      const n = arr.length;
      const odd = n % 2 === 1;
      const v = odd ? arr[(n - 1) / 2]! : (arr[n / 2 - 1]! + arr[n / 2]!) / 2;
      const tb = table([0, 1, 2, 3, 4], f, T('Kitoblar', 'Книги', 'Books'), FREQ_H);
      return num(
        T(
          `O'quvchilar yozda o'qigan kitoblar soni jadvali: ${tb.uz}. Ma'lumotlar medianasini toping.`,
          `Таблица числа книг, прочитанных учениками за лето: ${tb.ru}. Найдите медиану ряда.`,
          `Number of books students read over the summer: ${tb.en}. Find the median of the data.`,
        ),
        v,
        [
          T(
            `Jami $n = ${f.join(' + ')} = ${n}$ ta qiymat; jadval qiymatlari allaqachon o'sish tartibida.`,
            `Всего $n = ${f.join(' + ')} = ${n}$ значений; значения в таблице уже упорядочены.`,
            `There are $n = ${f.join(' + ')} = ${n}$ values, already in increasing order.`,
          ),
          odd
            ? T(
                `$n$ toq, mediana $${(n + 1) / 2}$-o'rindagi qiymat: $${fmt(v)}$.`,
                `$n$ нечётно, медиана — значение на $${(n + 1) / 2}$-м месте: $${fmt(v)}$.`,
                `$n$ is odd, so the median is value number $${(n + 1) / 2}$: $${fmt(v)}$.`,
              )
            : T(
                `$n$ juft, mediana $${n / 2}$- va $${n / 2 + 1}$-o'rindagi qiymatlarning o'rtachasi: $\\frac{${arr[n / 2 - 1]} + ${arr[n / 2]}}{2} = ${fmt(v)}$.`,
                `$n$ чётно, медиана — среднее значений на $${n / 2}$-м и $${n / 2 + 1}$-м местах: $\\frac{${arr[n / 2 - 1]} + ${arr[n / 2]}}{2} = ${fmt(v)}$.`,
                `$n$ is even, so the median is the mean of values $${n / 2}$ and $${n / 2 + 1}$: $\\frac{${arr[n / 2 - 1]} + ${arr[n / 2]}}{2} = ${fmt(v)}$.`,
              ),
        ],
        [
          T(
            "Mediana — tartiblangan qatorning o'rtasi, chastota emas.",
            'Медиана — середина упорядоченного ряда, а не частота.',
            'The median is the middle of the ordered data, not a frequency.',
          ),
          T(
            `Jami qiymatlar soni $n = ${n}$.`,
            `Всего значений $n = ${n}$.`,
            `The total number of values is $n = ${n}$.`,
          ),
          T(
            "Chastotalarni ketma-ket qo'shib, o'rtadagi o'rin qaysi ustunga tushishini toping.",
            'Складывая частоты по порядку, найдите, в какой столбец попадает середина.',
            'Add frequencies cumulatively to see which column contains the middle position.',
          ),
        ],
        `median([${arr.join(', ')}])`,
      );
    },
  },
};

// ───────────────────────────── Isosceles triangles ─────────────────────────────
const isosceles: SkillDef = {
  id: 'g7-isosceles',
  title: T(
    'Teng yonli uchburchak xossalari',
    'Свойства равнобедренного треугольника',
    'Properties of isosceles triangles',
  ),
  theory: T(
    "Ikki tomoni teng uchburchak teng yonli deyiladi: $AB=BC$ — yon tomonlar, $AC$ — asos, $B$ — uchi. Xossalar: 1) asosdagi burchaklar teng: $\\angle A=\\angle C$; 2) uchidan asosga tushirilgan mediana ham bissektrisa, ham balandlik bo'ladi. Alomat: agar uchburchakning ikki burchagi teng bo'lsa, u teng yonli. Burchaklar: uchidagi burchak $\\beta$ bo'lsa, asosdagi burchak $\\frac{180^\\circ-\\beta}{2}$. Perimetr: $P=2a+b$ ($a$ — yon tomon, $b$ — asos). Misol: uchidagi burchak $40^\\circ$ bo'lsa, asosdagi burchaklar $\\frac{180^\\circ-40^\\circ}{2}=70^\\circ$. Ikki tomoni $4$ va $9$ bo'lsa, yon tomon $4$ bo'la olmaydi ($4+4<9$), shuning uchun tomonlar $9,9,4$ va $P=22$. Tipik xatolar: uchidagi va asosdagi burchakni adashtirish; uchburchak tengsizligini ($a+b>c$) tekshirmaslik.",
    'Треугольник с двумя равными сторонами называется равнобедренным: $AB=BC$ — боковые стороны, $AC$ — основание, $B$ — вершина. Свойства: 1) углы при основании равны: $\\angle A=\\angle C$; 2) медиана, проведённая к основанию, является и биссектрисой, и высотой. Признак: если два угла треугольника равны, он равнобедренный. Углы: если угол при вершине $\\beta$, угол при основании равен $\\frac{180^\\circ-\\beta}{2}$. Периметр: $P=2a+b$ ($a$ — боковая сторона, $b$ — основание). Пример: угол при вершине $40^\\circ$, тогда углы при основании $\\frac{180^\\circ-40^\\circ}{2}=70^\\circ$. Если две стороны равны $4$ и $9$, боковая сторона не может быть $4$ ($4+4<9$), поэтому стороны $9,9,4$ и $P=22$. Типичные ошибки: путать угол при вершине с углом при основании; не проверять неравенство треугольника ($a+b>c$).',
    'A triangle with two equal sides is isosceles: $AB=BC$ are the legs, $AC$ is the base and $B$ is the apex. Properties: 1) the base angles are equal, $\\angle A=\\angle C$; 2) the median to the base is also the angle bisector and the altitude. Test: if two angles of a triangle are equal, it is isosceles. Angles: if the apex angle is $\\beta$, each base angle is $\\frac{180^\\circ-\\beta}{2}$. Perimeter: $P=2a+b$ ($a$ — leg, $b$ — base). Example: an apex angle of $40^\\circ$ gives base angles of $\\frac{180^\\circ-40^\\circ}{2}=70^\\circ$. If two sides are $4$ and $9$, the leg cannot be $4$ ($4+4<9$), so the sides are $9,9,4$ and $P=22$. Typical mistakes: mixing up the apex angle and a base angle, and forgetting to check the triangle inequality ($a+b>c$).',
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const a = 2 * r.int(10, 80);
        const v = (180 - a) / 2;
        return num(
          T(
            `Teng yonli uchburchakning uchidagi burchagi $${a}^\\circ$. Asosidagi burchakni toping.`,
            `Угол при вершине равнобедренного треугольника равен $${a}^\\circ$. Найдите угол при основании.`,
            `The apex angle of an isosceles triangle is $${a}^\\circ$. Find a base angle.`,
          ),
          v,
          [
            T(
              "Asosdagi ikki burchak teng, burchaklar yig'indisi $180^\\circ$.",
              'Углы при основании равны, сумма углов $180^\\circ$.',
              'The two base angles are equal and all angles add up to $180^\\circ$.',
            ),
            S(`$\\frac{180^\\circ - ${a}^\\circ}{2} = ${v}^\\circ$`),
          ],
          [
            T(
              'Teng yonli uchburchakda qaysi burchaklar teng?',
              'Какие углы равны в равнобедренном треугольнике?',
              'Which angles are equal in an isosceles triangle?',
            ),
            T(
              `Asosdagi burchaklar yig'indisi $180^\\circ - ${a}^\\circ$.`,
              `Сумма углов при основании $180^\\circ - ${a}^\\circ$.`,
              `The base angles add up to $180^\\circ - ${a}^\\circ$.`,
            ),
            T("Uni $2$ ga bo'ling.", 'Разделите на $2$.', 'Divide by $2$.'),
          ],
          `(180 - ${a})/2`,
        );
      }
      const b = r.int(20, 85);
      const v = 180 - 2 * b;
      return num(
        T(
          `Teng yonli uchburchakning asosidagi burchagi $${b}^\\circ$. Uchidagi burchakni toping.`,
          `Угол при основании равнобедренного треугольника равен $${b}^\\circ$. Найдите угол при вершине.`,
          `A base angle of an isosceles triangle is $${b}^\\circ$. Find the apex angle.`,
        ),
        v,
        [
          T(
            `Asosdagi ikkala burchak $${b}^\\circ$ dan.`,
            `Оба угла при основании по $${b}^\\circ$.`,
            `Both base angles are $${b}^\\circ$.`,
          ),
          S(`$180^\\circ - 2\\cdot ${b}^\\circ = ${v}^\\circ$`),
        ],
        [
          T('Asosdagi burchaklar teng.', 'Углы при основании равны.', 'The base angles are equal.'),
          T(
            "Burchaklar yig'indisi $180^\\circ$.",
            'Сумма углов $180^\\circ$.',
            'The angles add up to $180^\\circ$.',
          ),
          S(`$180 - 2\\cdot ${b}$`),
        ],
        `180 - 2*${b}`,
      );
    },
    medium: (r) => {
      const l = r.int(5, 30);
      if (r.int(0, 1) === 0) {
        const b = r.int(2, 2 * l - 1);
        const P = 2 * l + b;
        return num(
          T(
            `Teng yonli uchburchakning perimetri $${P}$ sm, asosi $${b}$ sm. Yon tomonini toping.`,
            `Периметр равнобедренного треугольника $${P}$ см, основание $${b}$ см. Найдите боковую сторону.`,
            `An isosceles triangle has perimeter $${P}$ cm and base $${b}$ cm. Find a leg.`,
          ),
          l,
          [
            S(`$P = 2a + b \\Rightarrow 2a = ${P} - ${b} = ${P - b}$`),
            S(`$a = ${P - b} : 2 = ${l}$`),
          ],
          [
            T(
              'Perimetr = ikki yon tomon + asos.',
              'Периметр = две боковые стороны + основание.',
              'Perimeter = two legs + base.',
            ),
            T(
              `Perimetrdan asosni ayiring: $${P} - ${b}$ — bu ikki yon tomon.`,
              `Вычтите основание из периметра: $${P} - ${b}$ — это две боковые стороны.`,
              `Subtract the base from the perimeter: $${P} - ${b}$ is the two legs together.`,
            ),
            T(
              `$${P - b}$ ni $2$ ga bo'ling.`,
              `Разделите $${P - b}$ на $2$.`,
              `Divide $${P - b}$ by $2$.`,
            ),
          ],
          `(${P} - ${b})/2`,
        );
      }
      const d = r.int(1, l - 1);
      const P = 3 * l - d;
      return num(
        T(
          `Teng yonli uchburchakning asosi yon tomonidan $${d}$ sm qisqa, perimetri $${P}$ sm. Yon tomonini toping.`,
          `Основание равнобедренного треугольника на $${d}$ см короче боковой стороны, периметр $${P}$ см. Найдите боковую сторону.`,
          `The base of an isosceles triangle is $${d}$ cm shorter than a leg, and the perimeter is $${P}$ cm. Find a leg.`,
        ),
        l,
        [
          T(
            `Yon tomon $a$, asos $a - ${d}$: $a + a + (a - ${d}) = ${P}$.`,
            `Боковая сторона $a$, основание $a - ${d}$: $a + a + (a - ${d}) = ${P}$.`,
            `Leg $a$, base $a - ${d}$: $a + a + (a - ${d}) = ${P}$.`,
          ),
          S(`$3a = ${P + d} \\Rightarrow a = ${l}$`),
        ],
        [
          T(
            'Yon tomonni $a$ deb belgilang.',
            'Обозначьте боковую сторону через $a$.',
            'Call the leg $a$.',
          ),
          T(`Asos $a - ${d}$ ga teng.`, `Основание равно $a - ${d}$.`, `The base is $a - ${d}$.`),
          T(
            'Perimetr uchun tenglama tuzing.',
            'Составьте уравнение для периметра.',
            'Write an equation for the perimeter.',
          ),
        ],
        `solve(3*x - ${d} - ${P}, x)[0]`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(2, 12);
        const b = r.int(2 * a, 2 * a + 15);
        const v = 2 * b + a;
        return num(
          T(
            `Teng yonli uchburchakning ikki tomoni $${a}$ sm va $${b}$ sm. Uning perimetrini toping.`,
            `Две стороны равнобедренного треугольника равны $${a}$ см и $${b}$ см. Найдите его периметр.`,
            `Two sides of an isosceles triangle are $${a}$ cm and $${b}$ cm. Find its perimeter.`,
          ),
          v,
          [
            T(
              `Agar yon tomon $${a}$ bo'lsa: $${a} + ${a} = ${2 * a} \\le ${b}$ — uchburchak tengsizligi buziladi.`,
              `Если боковая сторона $${a}$: $${a} + ${a} = ${2 * a} \\le ${b}$ — неравенство треугольника нарушено.`,
              `If the leg were $${a}$: $${a} + ${a} = ${2 * a} \\le ${b}$, violating the triangle inequality.`,
            ),
            T(
              `Demak tomonlar $${b}, ${b}, ${a}$ va $P = ${2 * b} + ${a} = ${v}$ sm.`,
              `Значит, стороны $${b}, ${b}, ${a}$ и $P = ${2 * b} + ${a} = ${v}$ см.`,
              `So the sides are $${b}, ${b}, ${a}$ and $P = ${2 * b} + ${a} = ${v}$ cm.`,
            ),
          ],
          [
            T(
              'Ikki holat bor: yon tomon $' + a + '$ yoki $' + b + '$.',
              'Два случая: боковая сторона $' + a + '$ или $' + b + '$.',
              'Two cases: the leg is $' + a + '$ or $' + b + '$.',
            ),
            T(
              'Har bir holatda uchburchak tengsizligini tekshiring.',
              'В каждом случае проверьте неравенство треугольника.',
              'Check the triangle inequality in each case.',
            ),
            T(
              "Ikki kichik tomon yig'indisi kattasidan katta bo'lishi kerak.",
              'Сумма двух меньших сторон должна быть больше третьей.',
              'The two shorter sides must add up to more than the longest.',
            ),
          ],
          `2*Max(${a}, ${b}) + Min(${a}, ${b})`,
        );
      }
      const beta = 4 * r.int(5, 35);
      const al = (180 - beta) / 2;
      const v = 180 - al - al / 2;
      return num(
        T(
          `$ABC$ uchburchakda $AB = BC$, $\\angle B = ${beta}^\\circ$. $AD$ — $A$ burchak bissektrisasi ($D \\in BC$). $\\angle ADC$ ni toping.`,
          `В треугольнике $ABC$ $AB = BC$, $\\angle B = ${beta}^\\circ$. $AD$ — биссектриса угла $A$ ($D \\in BC$). Найдите $\\angle ADC$.`,
          `In triangle $ABC$, $AB = BC$ and $\\angle B = ${beta}^\\circ$. $AD$ bisects angle $A$ ($D$ on $BC$). Find $\\angle ADC$.`,
        ),
        v,
        [
          S(`$\\angle A = \\angle C = \\frac{180^\\circ - ${beta}^\\circ}{2} = ${al}^\\circ$`),
          S(`$\\angle DAC = \\frac{${al}^\\circ}{2} = ${al / 2}^\\circ$`),
          T(
            `$ADC$ uchburchakda: $\\angle ADC = 180^\\circ - ${al}^\\circ - ${al / 2}^\\circ = ${v}^\\circ$.`,
            `В треугольнике $ADC$: $\\angle ADC = 180^\\circ - ${al}^\\circ - ${al / 2}^\\circ = ${v}^\\circ$.`,
            `In triangle $ADC$: $\\angle ADC = 180^\\circ - ${al}^\\circ - ${al / 2}^\\circ = ${v}^\\circ$.`,
          ),
        ],
        [
          T(
            'Avval asosdagi burchaklarni toping.',
            'Сначала найдите углы при основании.',
            'First find the base angles.',
          ),
          T(
            "Bissektrisa $A$ burchakni teng ikkiga bo'ladi.",
            'Биссектриса делит угол $A$ пополам.',
            'The bisector halves angle $A$.',
          ),
          T(
            "$ADC$ uchburchak burchaklari yig'indisidan foydalaning.",
            'Используйте сумму углов треугольника $ADC$.',
            'Use the angle sum of triangle $ADC$.',
          ),
        ],
        `180 - (180 - ${beta})/2 - (180 - ${beta})/4`,
      );
    },
  },
};

// ───────────────────────────── Circles and constructions ─────────────────────────────
const constructions: SkillDef = {
  id: 'g7-constructions',
  title: T(
    'Aylana. Yasashga doir masalalar',
    'Окружность. Задачи на построение',
    'Circles and constructions',
  ),
  theory: T(
    "Aylana — markaz $O$ dan bir xil $r$ masofada yotgan nuqtalar to'plami. Vatar — aylananing ikki nuqtasini tutashtiruvchi kesma; markazdan o'tgan vatar diametr, $d=2r$, u eng uzun vatar. $OA=OB=r$ bo'lgani uchun $AOB$ uchburchak teng yonli. Urinma aylana bilan bitta umumiy nuqtaga ega va urinish nuqtasiga o'tkazilgan radiusga perpendikulyar: $OA\\perp a$. Bir nuqtadan o'tkazilgan ikki urinma kesmasi teng: $PA=PB$. Ikki aylana tashqi urinsa, markazlar orasidagi masofa $r_1+r_2$, ichki urinsa $|r_1-r_2|$. Sirkul va chizg'ich bilan asosiy yasashlar: kesmaning o'rta perpendikulyari (uning har bir nuqtasi kesma uchlaridan teng uzoqlikda), burchak bissektrisasi, berilgan burchakka teng burchak. Misol: $\\angle AOB=100^\\circ$ bo'lsa, $\\angle OAB=\\frac{180^\\circ-100^\\circ}{2}=40^\\circ$. Tipik xato: radius va diametrni adashtirish yoki urinma radiusga perpendikulyar ekanini unutish.",
    'Окружность — множество точек, находящихся на одном расстоянии $r$ от центра $O$. Хорда — отрезок, соединяющий две точки окружности; хорда через центр — диаметр, $d=2r$, это самая длинная хорда. Так как $OA=OB=r$, треугольник $AOB$ равнобедренный. Касательная имеет с окружностью одну общую точку и перпендикулярна радиусу, проведённому в точку касания: $OA\\perp a$. Отрезки касательных из одной точки равны: $PA=PB$. При внешнем касании двух окружностей расстояние между центрами $r_1+r_2$, при внутреннем $|r_1-r_2|$. Основные построения циркулем и линейкой: серединный перпендикуляр к отрезку (каждая его точка равноудалена от концов), биссектриса угла, угол, равный данному. Пример: если $\\angle AOB=100^\\circ$, то $\\angle OAB=\\frac{180^\\circ-100^\\circ}{2}=40^\\circ$. Типичная ошибка: путать радиус и диаметр или забывать, что касательная перпендикулярна радиусу.',
    'A circle is the set of points at the same distance $r$ from the centre $O$. A chord joins two points of the circle; a chord through the centre is a diameter, $d=2r$, the longest chord. Since $OA=OB=r$, triangle $AOB$ is isosceles. A tangent meets the circle at exactly one point and is perpendicular to the radius drawn to that point: $OA\\perp a$. The two tangent segments from one point are equal: $PA=PB$. Two circles touching externally have centres $r_1+r_2$ apart; touching internally, $|r_1-r_2|$ apart. Basic ruler-and-compass constructions: the perpendicular bisector of a segment (each of its points is equidistant from the ends), the angle bisector, and copying an angle. Example: if $\\angle AOB=100^\\circ$, then $\\angle OAB=\\frac{180^\\circ-100^\\circ}{2}=40^\\circ$. Typical mistakes: confusing radius and diameter, or forgetting that a tangent is perpendicular to the radius.',
  ),
  templates: {
    easy: (r) => {
      const ask = r.int(0, 2);
      const r1 = r.int(2, 15);
      let r2 = r.int(1, 15);
      while (r2 === r1) r2 = r.int(1, 15);
      if (ask === 2) {
        return num(
          T(
            `Aylana radiusi $${r1}$ sm. Uning eng uzun vatari uzunligini toping.`,
            `Радиус окружности $${r1}$ см. Найдите длину её самой длинной хорды.`,
            `A circle has radius $${r1}$ cm. Find the length of its longest chord.`,
          ),
          2 * r1,
          [
            T(
              'Eng uzun vatar — diametr.',
              'Самая длинная хорда — диаметр.',
              'The longest chord is a diameter.',
            ),
            S(`$d = 2r = 2\\cdot ${r1} = ${2 * r1}$`),
          ],
          [
            T(
              "Qaysi vatar markazdan o'tadi?",
              'Какая хорда проходит через центр?',
              'Which chord passes through the centre?',
            ),
            T(
              `Diametr $${r1}$ sm li radiusdan necha marta uzun?`,
              `Во сколько раз диаметр длиннее радиуса $${r1}$ см?`,
              `How many times longer than the radius $${r1}$ cm is the diameter?`,
            ),
            S(`$d = 2r = 2\\cdot ${r1}$`),
          ],
          `2*${r1}`,
        );
      }
      const ext = ask === 0;
      const v = ext ? r1 + r2 : Math.abs(r1 - r2);
      return num(
        T(
          `Radiuslari $${r1}$ sm va $${r2}$ sm bo'lgan ikki aylana ${ext ? 'tashqi' : 'ichki'} urinadi. Markazlar orasidagi masofani toping.`,
          `Две окружности радиусов $${r1}$ см и $${r2}$ см касаются ${ext ? 'внешним' : 'внутренним'} образом. Найдите расстояние между центрами.`,
          `Two circles with radii $${r1}$ cm and $${r2}$ cm touch ${ext ? 'externally' : 'internally'}. Find the distance between their centres.`,
        ),
        v,
        [
          T(
            "Urinish nuqtasi markazlarni tutashtiruvchi to'g'ri chiziqda yotadi.",
            'Точка касания лежит на линии центров.',
            'The point of tangency lies on the line through the centres.',
          ),
          S(ext ? `$O_1O_2 = ${r1} + ${r2} = ${v}$` : `$O_1O_2 = |${r1} - ${r2}| = ${v}$`),
        ],
        [
          T(
            `Radiuslari $${r1}$ va $${r2}$ bo'lgan aylanalarni chizing: urinish nuqtasi qayerda?`,
            `Нарисуйте окружности радиусов $${r1}$ и $${r2}$: где точка касания?`,
            `Draw the circles of radii $${r1}$ and $${r2}$: where is the point of tangency?`,
          ),
          ext
            ? T(
                'Aylanalar bir-birining tashqarisida.',
                'Окружности лежат одна вне другой.',
                'The circles lie outside each other.',
              )
            : T(
                'Kichik aylana kattasining ichida.',
                'Меньшая окружность внутри большей.',
                'The smaller circle is inside the larger one.',
              ),
          S(ext ? `$r_1 + r_2 = ${r1} + ${r2}$` : `$|r_1 - r_2| = |${r1} - ${r2}|$`),
        ],
        ext ? `${r1} + ${r2}` : `Abs(${r1} - ${r2})`,
      );
    },
    medium: (r) => {
      const ask = r.int(0, 2);
      if (ask === 0) {
        const a = 2 * r.int(10, 80);
        const v = (180 - a) / 2;
        return num(
          T(
            `$O$ markazli aylanada $AB$ vatar, $\\angle AOB = ${a}^\\circ$. $\\angle OAB$ ni toping.`,
            `В окружности с центром $O$ проведена хорда $AB$, $\\angle AOB = ${a}^\\circ$. Найдите $\\angle OAB$.`,
            `In a circle with centre $O$, chord $AB$ has $\\angle AOB = ${a}^\\circ$. Find $\\angle OAB$.`,
          ),
          v,
          [
            T(
              '$OA = OB$ (radiuslar), demak $AOB$ teng yonli.',
              '$OA = OB$ (радиусы), значит, $AOB$ равнобедренный.',
              '$OA = OB$ (radii), so $AOB$ is isosceles.',
            ),
            S(`$\\angle OAB = \\frac{180^\\circ - ${a}^\\circ}{2} = ${v}^\\circ$`),
          ],
          [
            T(
              '$OA$ va $OB$ qanday kesmalar?',
              'Чем являются отрезки $OA$ и $OB$?',
              'What are the segments $OA$ and $OB$?',
            ),
            T(
              'Teng yonli uchburchakda asosdagi burchaklar teng.',
              'В равнобедренном треугольнике углы при основании равны.',
              'Base angles of an isosceles triangle are equal.',
            ),
            S(`$(180 - ${a}) : 2$`),
          ],
          `(180 - ${a})/2`,
        );
      }
      const b = r.int(10, 80);
      const v = 90 - b;
      if (ask === 1)
        return num(
          T(
            `$O$ markazli aylanaga $A$ nuqtada urinma o'tkazilgan, $AB$ — vatar, $\\angle OAB = ${b}^\\circ$. Urinma va $AB$ vatar orasidagi burchakni toping.`,
            `К окружности с центром $O$ в точке $A$ проведена касательная, $AB$ — хорда, $\\angle OAB = ${b}^\\circ$. Найдите угол между касательной и хордой $AB$.`,
            `A tangent touches a circle with centre $O$ at $A$; $AB$ is a chord with $\\angle OAB = ${b}^\\circ$. Find the angle between the tangent and chord $AB$.`,
          ),
          v,
          [
            T(
              'Urinma $OA$ radiusga perpendikulyar: ular orasidagi burchak $90^\\circ$.',
              'Касательная перпендикулярна радиусу $OA$: угол между ними $90^\\circ$.',
              'The tangent is perpendicular to radius $OA$: the angle is $90^\\circ$.',
            ),
            S(`$90^\\circ - ${b}^\\circ = ${v}^\\circ$`),
          ],
          [
            T(
              'Urinma va radius orasidagi burchak nechaga teng?',
              'Чему равен угол между касательной и радиусом?',
              'What is the angle between a tangent and the radius?',
            ),
            T(
              "$AB$ vatar shu to'g'ri burchak ichida yotadi.",
              'Хорда $AB$ лежит внутри этого прямого угла.',
              'Chord $AB$ lies inside that right angle.',
            ),
            S(`$90 - ${b}$`),
          ],
          `90 - ${b}`,
        );
      return num(
        T(
          `$P$ nuqtadan $O$ markazli aylanaga $PA$ urinma o'tkazilgan ($A$ — urinish nuqtasi), $\\angle APO = ${b}^\\circ$. $\\angle AOP$ ni toping.`,
          `Из точки $P$ к окружности с центром $O$ проведена касательная $PA$ ($A$ — точка касания), $\\angle APO = ${b}^\\circ$. Найдите $\\angle AOP$.`,
          `From $P$ a tangent $PA$ is drawn to a circle with centre $O$ ($A$ is the point of tangency), $\\angle APO = ${b}^\\circ$. Find $\\angle AOP$.`,
        ),
        v,
        [
          T(
            '$OA \\perp PA$, demak $\\angle OAP = 90^\\circ$.',
            '$OA \\perp PA$, значит, $\\angle OAP = 90^\\circ$.',
            '$OA \\perp PA$, so $\\angle OAP = 90^\\circ$.',
          ),
          S(`$\\angle AOP = 180^\\circ - 90^\\circ - ${b}^\\circ = ${v}^\\circ$`),
        ],
        [
          T(
            "Urinish nuqtasiga radius o'tkazing.",
            'Проведите радиус в точку касания.',
            'Draw the radius to the point of tangency.',
          ),
          T(
            "$OAP$ uchburchak to'g'ri burchakli.",
            'Треугольник $OAP$ прямоугольный.',
            'Triangle $OAP$ is right-angled.',
          ),
          T(
            "O'tkir burchaklar yig'indisi $90^\\circ$.",
            'Сумма острых углов $90^\\circ$.',
            'The acute angles add up to $90^\\circ$.',
          ),
        ],
        `180 - 90 - ${b}`,
      );
    },
    hard: (r) => {
      const ask = r.int(0, 2);
      if (ask === 0) {
        const phi = r.int(20, 160);
        const v = 180 - phi;
        return num(
          T(
            `$P$ nuqtadan $O$ markazli aylanaga $PA$ va $PB$ urinmalar o'tkazilgan, $\\angle APB = ${phi}^\\circ$. $\\angle AOB$ ni toping.`,
            `Из точки $P$ к окружности с центром $O$ проведены касательные $PA$ и $PB$, $\\angle APB = ${phi}^\\circ$. Найдите $\\angle AOB$.`,
            `Tangents $PA$ and $PB$ are drawn from $P$ to a circle with centre $O$, and $\\angle APB = ${phi}^\\circ$. Find $\\angle AOB$.`,
          ),
          v,
          [
            T(
              "$PAOB$ to'rtburchakda $\\angle A = \\angle B = 90^\\circ$ (urinma radiusga perpendikulyar).",
              'В четырёхугольнике $PAOB$ $\\angle A = \\angle B = 90^\\circ$ (касательная перпендикулярна радиусу).',
              'In quadrilateral $PAOB$, $\\angle A = \\angle B = 90^\\circ$ (tangent ⟂ radius).',
            ),
            S(`$\\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - ${phi}^\\circ = ${v}^\\circ$`),
          ],
          [
            T(
              "Urinish nuqtalariga radiuslar o'tkazing.",
              'Проведите радиусы в точки касания.',
              'Draw radii to the points of tangency.',
            ),
            T(
              "To'rtburchak burchaklari yig'indisi $360^\\circ$.",
              'Сумма углов четырёхугольника $360^\\circ$.',
              'The angles of a quadrilateral add up to $360^\\circ$.',
            ),
            S(`$360 - 180 - ${phi}$`),
          ],
          `360 - 90 - 90 - ${phi}`,
        );
      }
      if (ask === 1) {
        const t = r.int(4, 30);
        return num(
          T(
            `$P$ nuqtadan aylanaga $PA$ va $PB$ urinmalar o'tkazilgan, $PA = ${t}$ sm. Kichik $AB$ yoyidagi nuqtada o'tkazilgan urinma $PA$ ni $M$ da, $PB$ ni $N$ da kesadi. $PMN$ uchburchak perimetrini toping.`,
            `Из точки $P$ к окружности проведены касательные $PA$ и $PB$, $PA = ${t}$ см. Касательная в точке меньшей дуги $AB$ пересекает $PA$ в точке $M$, а $PB$ — в точке $N$. Найдите периметр треугольника $PMN$.`,
            `Tangents $PA$ and $PB$ are drawn from $P$ to a circle, $PA = ${t}$ cm. The tangent at a point $K$ of the minor arc $AB$ meets $PA$ at $M$ and $PB$ at $N$. Find the perimeter of triangle $PMN$.`,
          ),
          2 * t,
          [
            T(
              "Uchinchi urinma aylanaga $K$ da tegsin. Bir nuqtadan o'tkazilgan urinma kesmalari teng: $MK = MA$, $NK = NB$.",
              'Пусть третья касательная касается окружности в $K$. Отрезки касательных из одной точки равны: $MK = MA$, $NK = NB$.',
              'Let the third tangent touch at $K$. Tangent segments from one point are equal: $MK = MA$, $NK = NB$.',
            ),
            S(`$P_{PMN} = PM + MK + KN + NP = PM + MA + BN + NP = PA + PB = ${2 * t}$`),
          ],
          [
            T(
              "Bir nuqtadan aylanaga o'tkazilgan urinma kesmalari haqida nima bilasiz?",
              'Что вы знаете об отрезках касательных из одной точки?',
              'What do you know about tangent segments from one point?',
            ),
            T(
              '$MN$ ni $MK + KN$ ga ajrating.',
              'Разбейте $MN$ на $MK + KN$.',
              'Split $MN$ into $MK + KN$.',
            ),
            S('$PA = PB$'),
          ],
          `2*${t}`,
        );
      }
      const a = r.int(4, 20);
      const b = r.int(a + 1, a + 20);
      return num(
        T(
          `$ABC$ uchburchakda $AB$ tomonning o'rta perpendikulyari $BC$ tomonni $D$ nuqtada kesadi. $AC = ${a}$ sm, $BC = ${b}$ sm. $ACD$ uchburchak perimetrini toping.`,
          `В треугольнике $ABC$ серединный перпендикуляр к стороне $AB$ пересекает сторону $BC$ в точке $D$. $AC = ${a}$ см, $BC = ${b}$ см. Найдите периметр треугольника $ACD$.`,
          `In triangle $ABC$ the perpendicular bisector of $AB$ meets side $BC$ at $D$. $AC = ${a}$ cm and $BC = ${b}$ cm. Find the perimeter of triangle $ACD$.`,
        ),
        a + b,
        [
          T(
            "$D$ o'rta perpendikulyarda yotadi, demak $DA = DB$.",
            '$D$ лежит на серединном перпендикуляре, поэтому $DA = DB$.',
            '$D$ lies on the perpendicular bisector, so $DA = DB$.',
          ),
          S(`$P_{ACD} = AC + CD + DA = AC + CD + DB = AC + BC = ${a} + ${b} = ${a + b}$`),
        ],
        [
          T(
            "O'rta perpendikulyar nuqtalarining xossasini eslang: $D$ nuqta $A$ va $B$ dan teng uzoqlikda.",
            'Вспомните свойство точек серединного перпендикуляра: $D$ равноудалена от $A$ и $B$.',
            'Recall the property of points on a perpendicular bisector: $D$ is equally far from $A$ and $B$.',
          ),
          T(
            `$DA = DB$, demak $P_{ACD} = ${a} + CD + DB$.`,
            `$DA = DB$, поэтому $P_{ACD} = ${a} + CD + DB$.`,
            `$DA = DB$, so $P_{ACD} = ${a} + CD + DB$.`,
          ),
          T(`$CD + DB = BC = ${b}$.`, `$CD + DB = BC = ${b}$.`, `$CD + DB = BC = ${b}$.`),
        ],
        `${a} + ${b}`,
      );
    },
  },
};

// ───────────────────────────── Functions ─────────────────────────────
const functionConcept: SkillDef = {
  id: 'g7-function-concept',
  title: T(
    'Funksiya tushunchasi va grafigi',
    'Понятие функции и её график',
    'The idea of a function and its graph',
  ),
  theory: T(
    "Funksiya — har bir $x$ qiymatiga (argumentga) yagona $y$ qiymatini mos qo'yuvchi qoida: $y=f(x)$. $x$ qabul qila oladigan qiymatlar aniqlanish sohasi, $y$ qabul qiladigan qiymatlar qiymatlar sohasi deyiladi. Funksiya formula, jadval yoki grafik bilan beriladi. Grafik — koordinata tekisligidagi barcha $(x; f(x))$ nuqtalar to'plami. $(a; b)$ nuqta grafikda yotadi $\\iff f(a)=b$. Misol: $f(x)=3x-4$ uchun $f(2)=3\\cdot2-4=2$; $f(x)=11$ bo'lsa, $3x-4=11$, $x=5$. $(-1; m)$ nuqta grafikda yotsa, $m=f(-1)=-7$. Agar $f$ chiziqli, $f(1)=2$, $f(3)=8$ bo'lsa, $k=\\frac{8-2}{3-1}=3$, $f(x)=3x-1$. Tipik xatolar: $f(-2)$ ni hisoblashda manfiy sonni qavssiz qo'yish ($-2^2$ o'rniga $(-2)^2$); $f(a)$ va $f(x)=a$ ni adashtirish — birinchisida $x$ berilgan, ikkinchisida izlanadi.",
    'Функция — правило, сопоставляющее каждому значению $x$ (аргументу) единственное значение $y$: $y=f(x)$. Значения, которые принимает $x$, образуют область определения, значения $y$ — область значений. Функцию задают формулой, таблицей или графиком. График — множество всех точек $(x; f(x))$ координатной плоскости. Точка $(a; b)$ лежит на графике $\\iff f(a)=b$. Пример: для $f(x)=3x-4$ имеем $f(2)=3\\cdot2-4=2$; если $f(x)=11$, то $3x-4=11$, $x=5$. Если точка $(-1; m)$ на графике, то $m=f(-1)=-7$. Если $f$ линейна, $f(1)=2$, $f(3)=8$, то $k=\\frac{8-2}{3-1}=3$, $f(x)=3x-1$. Типичные ошибки: подставлять отрицательное число без скобок ($-2^2$ вместо $(-2)^2$); путать $f(a)$ и $f(x)=a$ — в первом $x$ дан, во втором его ищут.',
    'A function is a rule assigning to each value $x$ (the argument) exactly one value $y$: $y=f(x)$. The allowed values of $x$ form the domain, and the values of $y$ form the range. A function can be given by a formula, a table or a graph. The graph is the set of all points $(x, f(x))$ in the coordinate plane. A point $(a, b)$ lies on the graph $\\iff f(a)=b$. Example: for $f(x)=3x-4$, $f(2)=3\\cdot2-4=2$; if $f(x)=11$ then $3x-4=11$ and $x=5$. If $(-1, m)$ is on the graph, $m=f(-1)=-7$. If $f$ is linear with $f(1)=2$ and $f(3)=8$, then $k=\\frac{8-2}{3-1}=3$ and $f(x)=3x-1$. Typical mistakes: substituting a negative number without brackets ($-2^2$ instead of $(-2)^2$), and confusing $f(a)$ with $f(x)=a$ — in the first $x$ is given, in the second it is unknown.',
  ),
  templates: {
    easy: (r) => {
      const x0 = r.nz(-6, 6);
      if (r.int(0, 1) === 0) {
        const a = r.nz(-7, 9);
        const b = r.int(-12, 12);
        const v = a * x0 + b;
        const e = poly([a, 'x'], [b, '']);
        return num(
          T(
            `$f(x) = ${e}$. $f(${x0})$ ni toping.`,
            `$f(x) = ${e}$. Найдите $f(${x0})$.`,
            `$f(x) = ${e}$. Find $f(${x0})$.`,
          ),
          v,
          [
            T(
              `$x$ o'rniga $${x0}$ ni qo'yamiz.`,
              `Подставляем $${x0}$ вместо $x$.`,
              `Substitute $${x0}$ for $x$.`,
            ),
            S(`$f(${x0}) = ${a}\\cdot ${par(x0)} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${v}$`),
          ],
          [
            T(
              "$f(a)$ — $x = a$ bo'lgandagi funksiya qiymati.",
              '$f(a)$ — значение функции при $x = a$.',
              '$f(a)$ is the value of the function at $x = a$.',
            ),
            T(
              "Manfiy sonni qavs ichida qo'ying.",
              'Подставляйте отрицательное число в скобках.',
              'Put a negative number in brackets.',
            ),
            S(`$${a}\\cdot ${par(x0)}$`),
          ],
          `${a}*${pN(x0)} ${sN(b)}`,
        );
      }
      const a = r.nz(-3, 3);
      const c = r.int(-10, 10);
      const v = a * x0 * x0 + c;
      const e = poly([a, 'x^2'], [c, '']);
      return num(
        T(
          `$f(x) = ${e}$. $f(${x0})$ ni toping.`,
          `$f(x) = ${e}$. Найдите $f(${x0})$.`,
          `$f(x) = ${e}$. Find $f(${x0})$.`,
        ),
        v,
        [
          S(`$${par(x0)}^2 = ${x0 * x0}$`),
          S(`$f(${x0}) = ${a}\\cdot ${x0 * x0} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${v}$`),
        ],
        [
          T(
            `$x$ o'rniga $${x0}$ ni qo'ying.`,
            `Подставьте $${x0}$ вместо $x$.`,
            `Substitute $${x0}$ for $x$.`,
          ),
          T(
            "Avval kvadratga ko'taring: manfiy sonning kvadrati musbat.",
            'Сначала возведите в квадрат: квадрат отрицательного числа положителен.',
            'Square first: the square of a negative number is positive.',
          ),
          S(`$${par(x0)}^2 = ${x0 * x0}$`),
        ],
        `${a}*${pN(x0)}**2 ${sN(c)}`,
      );
    },
    medium: (r) => {
      const k = r.nz(-6, 7);
      const b = r.int(-12, 12);
      const x0 = r.int(-9, 9);
      if (r.int(0, 1) === 0) {
        const v = k * x0 + b;
        const e = poly([k, 'x'], [b, '']);
        return num(
          T(
            `$f(x) = ${e}$ funksiya $x$ ning qaysi qiymatida $${v}$ ga teng?`,
            `При каком значении $x$ функция $f(x) = ${e}$ равна $${v}$?`,
            `For which $x$ does $f(x) = ${e}$ equal $${v}$?`,
          ),
          x0,
          [S(`$${e} = ${v}$`), S(`$${poly([k, 'x'])} = ${v - b} \\Rightarrow x = ${x0}$`)],
          [
            T(
              "Bu yerda $x$ izlanadi, $f(x)$ ma'lum.",
              'Здесь ищется $x$, а значение $f(x)$ известно.',
              'Here $x$ is unknown and $f(x)$ is given.',
            ),
            T('Tenglama tuzing.', 'Составьте уравнение.', 'Set up an equation.'),
            T(
              `Ozod hadni o'ngga o'tkazib, $${k}$ ga bo'ling.`,
              `Перенесите свободный член вправо и разделите на $${k}$.`,
              `Move the constant to the right and divide by $${k}$.`,
            ),
          ],
          `solve(${k}*x ${sN(b)} -${pN(v)}, x)[0]`,
        );
      }
      const p = r.nz(-6, 6);
      const q = k * p + b;
      return num(
        T(
          `$y = ax ${b < 0 ? '-' : '+'} ${Math.abs(b)}$ funksiya grafigi $(${p}; ${q})$ nuqtadan o'tadi. $a$ ni toping.`,
          `График функции $y = ax ${b < 0 ? '-' : '+'} ${Math.abs(b)}$ проходит через точку $(${p}; ${q})$. Найдите $a$.`,
          `The graph of $y = ax ${b < 0 ? '-' : '+'} ${Math.abs(b)}$ passes through $(${p}, ${q})$. Find $a$.`,
        ),
        k,
        [
          T(
            `Nuqta koordinatalarini qo'yamiz: $${q} = a\\cdot ${par(p)} ${b < 0 ? '-' : '+'} ${Math.abs(b)}$.`,
            `Подставляем координаты точки: $${q} = a\\cdot ${par(p)} ${b < 0 ? '-' : '+'} ${Math.abs(b)}$.`,
            `Substitute the point: $${q} = a\\cdot ${par(p)} ${b < 0 ? '-' : '+'} ${Math.abs(b)}$.`,
          ),
          S(`$${cv(p, 'a')} = ${q - b} \\Rightarrow a = ${k}$`),
        ],
        [
          T(
            'Nuqta grafikda yotsa, uning koordinatalari formulani qanoatlantiradi.',
            'Если точка на графике, её координаты удовлетворяют формуле.',
            'If a point is on the graph, its coordinates satisfy the formula.',
          ),
          T(
            `$(${p}; ${q})$ nuqtaning koordinatalarini $y = ax ${b < 0 ? '-' : '+'} ${Math.abs(b)}$ ga qo'ying.`,
            `Подставьте координаты точки $(${p}; ${q})$ в $y = ax ${b < 0 ? '-' : '+'} ${Math.abs(b)}$.`,
            `Put the coordinates of $(${p}, ${q})$ into $y = ax ${b < 0 ? '-' : '+'} ${Math.abs(b)}$.`,
          ),
          T(
            '$a$ ga nisbatan tenglamani yeching.',
            'Решите уравнение относительно $a$.',
            'Solve the equation for $a$.',
          ),
        ],
        `solve(a*${pN(p)} ${sN(b)} -${pN(q)}, a)[0]`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.nz(-5, 6);
        const b = r.int(-10, 10);
        const m = r.int(-4, 3);
        const n = m + r.int(1, 5);
        const t = r.pick([-8, -6, 7, 9, 10, 12, 15, 20]);
        const fm = k * m + b;
        const fn = k * n + b;
        const v = k * t + b;
        return num(
          T(
            `$f$ — chiziqli funksiya, $f(${m}) = ${fm}$, $f(${n}) = ${fn}$. $f(${t})$ ni toping.`,
            `$f$ — линейная функция, $f(${m}) = ${fm}$, $f(${n}) = ${fn}$. Найдите $f(${t})$.`,
            `$f$ is a linear function with $f(${m}) = ${fm}$ and $f(${n}) = ${fn}$. Find $f(${t})$.`,
          ),
          v,
          [
            S(`$f(x) = kx + b$, $k = \\frac{${fn} - ${par(fm)}}{${n} - ${par(m)}} = ${k}$`),
            S(`$b = ${fm} ${k < 0 ? '+' : '-'} ${Math.abs(k)}\\cdot ${par(m)} = ${b}$`),
            S(`$f(${t}) = ${k}\\cdot ${par(t)} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${v}$`),
          ],
          [
            T(
              'Chiziqli funksiya: $f(x) = kx + b$.',
              'Линейная функция: $f(x) = kx + b$.',
              'A linear function is $f(x) = kx + b$.',
            ),
            T(
              'Ikki shartdan $k$ va $b$ uchun sistema tuzing.',
              'Из двух условий составьте систему для $k$ и $b$.',
              'Use the two conditions to set up a system for $k$ and $b$.',
            ),
            S(`$k = \\frac{f(${n}) - f(${m})}{${n} - ${par(m)}}$`),
          ],
          `(lambda s: s[x]*${pN(t)} + s[y])(solve([x*${pN(m)} + y -${pN(fm)}, x*${pN(n)} + y -${pN(fn)}], [x, y]))`,
        );
      }
      const a = r.int(-6, 6);
      const b = r.int(1, 9);
      const c = r.int(-4, 5);
      const f = (t: number) => (t < 1 ? 2 * t + a : t * t - b);
      const u = f(c);
      const v = f(u);
      const lo = `2x ${a < 0 ? '-' : '+'} ${Math.abs(a)}`;
      const hi = `x^2 - ${b}`;
      const fx = `f(x) = \\begin{cases} ${lo}, & x < 1 \\\\ ${hi}, & x \\ge 1 \\end{cases}`;
      const calc = (t: number) =>
        t < 1
          ? `2\\cdot ${par(t)} ${a < 0 ? '-' : '+'} ${Math.abs(a)} = ${f(t)}`
          : `${par(t)}^2 - ${b} = ${f(t)}`;
      return num(
        T(
          `$${fx}$ bo'lsa, $f(f(${c}))$ ni toping.`,
          `Дано $${fx}$. Найдите $f(f(${c}))$.`,
          `Given $${fx}$, find $f(f(${c}))$.`,
        ),
        v,
        [
          T(
            `$${c} ${c < 1 ? '<' : '\\ge'} 1$, shuning uchun $f(${c}) = ${calc(c)}$.`,
            `$${c} ${c < 1 ? '<' : '\\ge'} 1$, поэтому $f(${c}) = ${calc(c)}$.`,
            `$${c} ${c < 1 ? '<' : '\\ge'} 1$, so $f(${c}) = ${calc(c)}$.`,
          ),
          T(
            `$${u} ${u < 1 ? '<' : '\\ge'} 1$, shuning uchun $f(${u}) = ${calc(u)}$.`,
            `$${u} ${u < 1 ? '<' : '\\ge'} 1$, поэтому $f(${u}) = ${calc(u)}$.`,
            `$${u} ${u < 1 ? '<' : '\\ge'} 1$, so $f(${u}) = ${calc(u)}$.`,
          ),
        ],
        [
          T(
            'Ichki funksiyadan boshlang: avval $f(' + c + ')$.',
            'Начните с внутренней функции: сначала $f(' + c + ')$.',
            'Start from the inside: first $f(' + c + ')$.',
          ),
          T(
            "Har safar argument $1$ dan kichik yoki yo'qligini tekshirib, kerakli formulani tanlang.",
            'Каждый раз проверяйте, меньше ли аргумент $1$, и выбирайте нужную формулу.',
            'Each time check whether the argument is less than $1$ and pick the right formula.',
          ),
          T(
            `$f(${c}) = ${u}$; endi $f(${u})$ ni toping.`,
            `$f(${c}) = ${u}$; теперь найдите $f(${u})$.`,
            `$f(${c}) = ${u}$; now find $f(${u})$.`,
          ),
        ],
        `(lambda f: f(f(${c})))(lambda t: (2*t ${sN(a)}) if t < 1 else (t**2 - ${b}))`,
      );
    },
  },
};

// ───────────────────────────── y = kx ─────────────────────────────
const directVariation: SkillDef = {
  id: 'g7-direct-variation',
  title: T(
    'y = kx funksiya va uning grafigi',
    'Функция y = kx и её график',
    'The function y = kx and its graph',
  ),
  theory: T(
    "$y=kx$ ($k\\ne0$) funksiya to'g'ri proporsionallik deyiladi, $k$ — proporsionallik koeffitsiyenti. Uning grafigi koordinatalar boshidan o'tuvchi to'g'ri chiziq. $k>0$ da grafik I va III choraklarda, funksiya o'suvchi; $k<0$ da II va IV choraklarda, funksiya kamayuvchi. $|k|$ qancha katta bo'lsa, to'g'ri chiziq shuncha tik. Grafik $(a; b)$ nuqtadan o'tsa, $k=\\frac{b}{a}$. To'g'ri proporsionallikda $\\frac{y_1}{x_1}=\\frac{y_2}{x_2}=k$: $x$ necha marta oshsa, $y$ ham shuncha marta oshadi. Misol: grafik $(4; -10)$ dan o'tsa, $k=-\\frac{10}{4}=-2{,}5$ va $x=6$ da $y=-15$. $y=2x$, $x$ o'qi va $x=3$ to'g'ri chizig'i bilan chegaralangan uchburchak yuzi $\\frac{3\\cdot6}{2}=9$. Tipik xatolar: $k$ ni $\\frac{x}{y}$ deb hisoblash; $y=kx+b$ ($b\\ne0$) ni ham to'g'ri proporsionallik deb o'ylash — uning grafigi koordinatalar boshidan o'tmaydi.",
    'Функция $y=kx$ ($k\\ne0$) называется прямой пропорциональностью, $k$ — коэффициент пропорциональности. Её график — прямая, проходящая через начало координат. При $k>0$ график в I и III четвертях, функция возрастает; при $k<0$ — во II и IV, функция убывает. Чем больше $|k|$, тем круче прямая. Если график проходит через $(a; b)$, то $k=\\frac{b}{a}$. При прямой пропорциональности $\\frac{y_1}{x_1}=\\frac{y_2}{x_2}=k$: во сколько раз увеличивается $x$, во столько же раз увеличивается $y$. Пример: график проходит через $(4; -10)$, тогда $k=-\\frac{10}{4}=-2{,}5$ и при $x=6$ $y=-15$. Площадь треугольника, ограниченного прямой $y=2x$, осью $x$ и прямой $x=3$, равна $\\frac{3\\cdot6}{2}=9$. Типичные ошибки: считать $k=\\frac{x}{y}$; считать прямой пропорциональностью $y=kx+b$ при $b\\ne0$ — её график не проходит через начало координат.',
    'The function $y=kx$ ($k\\ne0$) is called direct variation (direct proportionality), and $k$ is the constant of proportionality. Its graph is a straight line through the origin. For $k>0$ the graph lies in quadrants I and III and the function increases; for $k<0$ it lies in quadrants II and IV and decreases. The larger $|k|$, the steeper the line. If the graph passes through $(a, b)$, then $k=\\frac{b}{a}$. In direct variation $\\frac{y_1}{x_1}=\\frac{y_2}{x_2}=k$: when $x$ is multiplied by some factor, so is $y$. Example: through $(4, -10)$ we get $k=-\\frac{10}{4}=-2.5$, and at $x=6$, $y=-15$. The triangle bounded by $y=2x$, the $x$-axis and the line $x=3$ has area $\\frac{3\\cdot6}{2}=9$. Typical mistakes: computing $k$ as $\\frac{x}{y}$, and thinking $y=kx+b$ with $b\\ne0$ is direct variation — its graph misses the origin.',
  ),
  templates: {
    easy: (r) => {
      const k = r.nz(-7, 7);
      const a = r.nz(-9, 9);
      const b = k * a;
      return num(
        T(
          `$y = kx$ funksiya grafigi $(${a}; ${b})$ nuqtadan o'tadi. $k$ ni toping.`,
          `График функции $y = kx$ проходит через точку $(${a}; ${b})$. Найдите $k$.`,
          `The graph of $y = kx$ passes through $(${a}, ${b})$. Find $k$.`,
        ),
        k,
        [S(`$${b} = k\\cdot ${par(a)}$`), S(`$k = \\frac{${b}}{${a}} = ${k}$`)],
        [
          T(
            `Nuqta koordinatalarini formulaga qo'ying: $x = ${a}$, $y = ${b}$.`,
            `Подставьте координаты точки в формулу: $x = ${a}$, $y = ${b}$.`,
            `Substitute the coordinates into the formula: $x = ${a}$, $y = ${b}$.`,
          ),
          S(`$k = \\frac{y}{x} = \\frac{${b}}{${a}}$`),
          T(
            `Ishoraga e'tibor bering: $${b}$ va $${a}$ ${a * b > 0 ? 'bir xil' : 'har xil'} ishorali, demak $k${k > 0 ? '>' : '<'}0$.`,
            `Следите за знаком: у $${b}$ и $${a}$ ${a * b > 0 ? 'одинаковые' : 'разные'} знаки, поэтому $k${k > 0 ? '>' : '<'}0$.`,
            `Watch the sign: $${b}$ and $${a}$ have ${a * b > 0 ? 'the same sign' : 'opposite signs'}, so $k${k > 0 ? '>' : '<'}0$.`,
          ),
        ],
        `solve(k*${pN(a)} -${pN(b)}, k)[0]`,
      );
    },
    medium: (r) => {
      const [p, q] = r.pick([
        [1, 2],
        [3, 2],
        [2, 3],
        [-1, 2],
        [-3, 4],
        [5, 2],
        [-2, 3],
        [3, 4],
        [-5, 3],
      ] as const);
      const a = q * r.nz(-5, 5);
      let c = q * r.nz(-6, 6);
      while (c === a) c = q * r.nz(-6, 6);
      const b = (p * a) / q;
      const v = (p * c) / q;
      return num(
        T(
          `$y$ miqdor $x$ ga to'g'ri proporsional: $x = ${a}$ da $y = ${b}$. $x = ${c}$ da $y$ ni toping.`,
          `Величина $y$ прямо пропорциональна $x$: при $x = ${a}$ $y = ${b}$. Найдите $y$ при $x = ${c}$.`,
          `$y$ varies directly with $x$: when $x = ${a}$, $y = ${b}$. Find $y$ when $x = ${c}$.`,
        ),
        v,
        [
          S(`$k = \\frac{${b}}{${a}} = ${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}$`),
          S(`$y = ${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}\\cdot ${par(c)} = ${v}$`),
        ],
        [
          S(`$y = kx$: $${b} = k\\cdot ${par(a)}$`),
          T(
            `Birinchi juftlikdan $k = \\frac{${b}}{${a}}$ (kasr bo'lishi mumkin — qisqartiring).`,
            `Из первой пары $k = \\frac{${b}}{${a}}$ (может быть дробью — сократите).`,
            `From the first pair $k = \\frac{${b}}{${a}}$ (it may be a fraction — reduce it).`,
          ),
          S(`$y = k\\cdot ${par(c)}$`),
        ],
        `Rational(${b}, ${a})*${pN(c)}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.nz(-4, 5);
        const c = r.int(2, 9);
        const v = (Math.abs(k) * c * c) / 2;
        return num(
          T(
            `$y = ${cv(k === 1 ? '' : k === -1 ? '-' : k, 'x')}$ to'g'ri chiziq, $x$ o'qi va $x = ${c}$ to'g'ri chiziq bilan chegaralangan uchburchak yuzini toping.`,
            `Найдите площадь треугольника, ограниченного прямой $y = ${cv(k === 1 ? '' : k === -1 ? '-' : k, 'x')}$, осью $x$ и прямой $x = ${c}$.`,
            `Find the area of the triangle bounded by the line $y = ${cv(k === 1 ? '' : k === -1 ? '-' : k, 'x')}$, the $x$-axis and the line $x = ${c}$.`,
          ),
          v,
          [
            T(
              `Uchlari: $(0; 0)$, $(${c}; 0)$, $(${c}; ${k * c})$ — to'g'ri burchakli uchburchak.`,
              `Вершины: $(0; 0)$, $(${c}; 0)$, $(${c}; ${k * c})$ — прямоугольный треугольник.`,
              `Vertices: $(0, 0)$, $(${c}, 0)$, $(${c}, ${k * c})$ — a right triangle.`,
            ),
            T(
              `Katetlar $${c}$ va $${Math.abs(k * c)}$: $S = \\frac{${c}\\cdot ${Math.abs(k * c)}}{2} = ${fmt(v)}$.`,
              `Катеты $${c}$ и $${Math.abs(k * c)}$: $S = \\frac{${c}\\cdot ${Math.abs(k * c)}}{2} = ${fmt(v)}$.`,
              `Legs $${c}$ and $${Math.abs(k * c)}$: $S = \\frac{${c}\\cdot ${Math.abs(k * c)}}{2} = ${fmt(v)}$.`,
            ),
          ],
          [
            T(
              `Grafikni chizing: u koordinatalar boshidan o'tadi; uchburchak uchlari $(0; 0)$ va $(${c}; 0)$.`,
              `Нарисуйте график: он проходит через начало координат; вершины треугольника $(0; 0)$ и $(${c}; 0)$.`,
              `Sketch the graph: it passes through the origin; two vertices are $(0, 0)$ and $(${c}, 0)$.`,
            ),
            T(
              `Uchinchi uch $x = ${c}$ to'g'ri chiziqda: katet uzunligi $|y(${c})| = |${cv(k === 1 ? '' : k === -1 ? '-' : k, '')}${k === 1 || k === -1 ? '' : '\\cdot '}${c}|$.`,
              `Третья вершина на прямой $x = ${c}$: длина катета $|y(${c})| = |${cv(k === 1 ? '' : k === -1 ? '-' : k, '')}${k === 1 || k === -1 ? '' : '\\cdot '}${c}|$.`,
              `The third vertex is on $x = ${c}$: the leg length is $|y(${c})| = |${cv(k === 1 ? '' : k === -1 ? '-' : k, '')}${k === 1 || k === -1 ? '' : '\\cdot '}${c}|$.`,
            ),
            T(
              `Uzunlik manfiy bo'lmaydi: katetlar $${c}$ va $${Math.abs(k * c)}$.`,
              `Длина не бывает отрицательной: катеты $${c}$ и $${Math.abs(k * c)}$.`,
              `A length is never negative: the legs are $${c}$ and $${Math.abs(k * c)}$.`,
            ),
          ],
          `Abs(${k})*${c}**2/2`,
        );
      }
      const k = r.nz(-5, 5);
      const x0 = r.nz(-4, 4);
      const a = r.nz(-4, 4);
      let c = r.nz(-4, 4);
      while (c === a) c = r.nz(-4, 4);
      const y0 = k * x0;
      const b = y0 - a * x0;
      const d = y0 - c * x0;
      const l1 = poly([a, 'x'], [b, '']);
      const l2 = poly([c, 'x'], [d, '']);
      return num(
        T(
          `$y = kx$ to'g'ri chiziq $y = ${l1}$ va $y = ${l2}$ to'g'ri chiziqlarning kesishish nuqtasidan o'tadi. $k$ ni toping.`,
          `Прямая $y = kx$ проходит через точку пересечения прямых $y = ${l1}$ и $y = ${l2}$. Найдите $k$.`,
          `The line $y = kx$ passes through the intersection point of $y = ${l1}$ and $y = ${l2}$. Find $k$.`,
        ),
        k,
        [
          S(`$${l1} = ${l2} \\Rightarrow x = ${x0}$`),
          S(`$y = ${y0}$, $k = \\frac{${y0}}{${x0}} = ${k}$`),
        ],
        [
          T(
            `Avval $y = ${l1}$ va $y = ${l2}$ ning kesishish nuqtasi $(x_0; y_0)$ ni toping.`,
            `Сначала найдите точку пересечения $(x_0; y_0)$ прямых $y = ${l1}$ и $y = ${l2}$.`,
            `First find the intersection point $(x_0, y_0)$ of $y = ${l1}$ and $y = ${l2}$.`,
          ),
          T(
            `O'ng tomonlarni tenglashtiring: $${l1} = ${l2}$.`,
            `Приравняйте правые части: $${l1} = ${l2}$.`,
            `Set the right-hand sides equal: $${l1} = ${l2}$.`,
          ),
          S(`$x_0 = ${x0}$, $y_0 = ${y0}$, $k = \\frac{y_0}{x_0}$`),
        ],
        `(lambda s: s[y]/s[x])(solve([y -${pN(a)}*x -${pN(b)}, y -${pN(c)}*x -${pN(d)}], [x, y]))`,
      );
    },
  },
};

// ───────────────────────────── Laws of exponents ─────────────────────────────
const powerProps: SkillDef = {
  id: 'g7-power-props',
  title: T(
    "Natural ko'rsatkichli daraja xossalari",
    'Свойства степени с натуральным показателем',
    'Laws of exponents',
  ),
  theory: T(
    "$a^n=\\underbrace{a\\cdot a\\cdots a}_{n}$ — $a$ asos, $n$ ko'rsatkich. Asosiy xossalar: $a^m\\cdot a^n=a^{m+n}$; $a^m:a^n=a^{m-n}$ ($a\\ne0$, $m>n$); $(a^m)^n=a^{mn}$; $(ab)^n=a^nb^n$; $\\left(\\frac{a}{b}\\right)^n=\\frac{a^n}{b^n}$; $a^1=a$, $a^0=1$. Manfiy asos: juft daraja musbat, toq daraja manfiy: $(-2)^4=16$, $(-2)^3=-8$. Turli asoslarni bir asosga keltirish: $4=2^2$, $8=2^3$, $9=3^2$, $27=3^3$. Misol: $\\frac{4^3\\cdot 8^2}{2^9}=\\frac{2^6\\cdot2^6}{2^9}=2^3=8$. Umumiy ko'paytuvchini chiqarish: $3^{n+2}-3^n=3^n(9-1)=8\\cdot3^n$. Oxirgi raqam davriy takrorlanadi: $7^1,7^2,7^3,7^4$ oxirgi raqamlari $7,9,3,1$, shuning uchun $7^{50}$ ning oxirgi raqami $9$. Tipik xatolar: $a^m\\cdot a^n=a^{mn}$ deb yozish; $2^3\\cdot3^2=6^5$ deb turli asoslarni qo'shish; $-2^4$ va $(-2)^4$ ni adashtirish.",
    '$a^n=\\underbrace{a\\cdot a\\cdots a}_{n}$ — $a$ основание, $n$ показатель. Основные свойства: $a^m\\cdot a^n=a^{m+n}$; $a^m:a^n=a^{m-n}$ ($a\\ne0$, $m>n$); $(a^m)^n=a^{mn}$; $(ab)^n=a^nb^n$; $\\left(\\frac{a}{b}\\right)^n=\\frac{a^n}{b^n}$; $a^1=a$, $a^0=1$. Отрицательное основание: чётная степень положительна, нечётная отрицательна: $(-2)^4=16$, $(-2)^3=-8$. Приведение к одному основанию: $4=2^2$, $8=2^3$, $9=3^2$, $27=3^3$. Пример: $\\frac{4^3\\cdot 8^2}{2^9}=\\frac{2^6\\cdot2^6}{2^9}=2^3=8$. Вынесение общего множителя: $3^{n+2}-3^n=3^n(9-1)=8\\cdot3^n$. Последняя цифра степени повторяется периодически: у $7^1,7^2,7^3,7^4$ последние цифры $7,9,3,1$, поэтому $7^{50}$ оканчивается на $9$. Типичные ошибки: писать $a^m\\cdot a^n=a^{mn}$; «складывать» разные основания: $2^3\\cdot3^2=6^5$; путать $-2^4$ и $(-2)^4$.',
    '$a^n=\\underbrace{a\\cdot a\\cdots a}_{n}$, where $a$ is the base and $n$ the exponent. Main laws: $a^m\\cdot a^n=a^{m+n}$; $a^m:a^n=a^{m-n}$ ($a\\ne0$, $m>n$); $(a^m)^n=a^{mn}$; $(ab)^n=a^nb^n$; $\\left(\\frac{a}{b}\\right)^n=\\frac{a^n}{b^n}$; $a^1=a$, $a^0=1$. Negative base: an even power is positive, an odd power negative: $(-2)^4=16$, $(-2)^3=-8$. Rewrite with a common base: $4=2^2$, $8=2^3$, $9=3^2$, $27=3^3$. Example: $\\frac{4^3\\cdot 8^2}{2^9}=\\frac{2^6\\cdot2^6}{2^9}=2^3=8$. Factoring out a common power: $3^{n+2}-3^n=3^n(9-1)=8\\cdot3^n$. Last digits of powers repeat in cycles: $7^1,7^2,7^3,7^4$ end in $7,9,3,1$, so $7^{50}$ ends in $9$. Typical mistakes: writing $a^m\\cdot a^n=a^{mn}$; merging different bases, as in $2^3\\cdot3^2=6^5$; and confusing $-2^4$ with $(-2)^4$.',
  ),
  templates: {
    easy: (r) => {
      const [b, maxE] = r.pick([
        [2, 10],
        [3, 5],
        [5, 4],
        [10, 5],
      ] as const);
      const e = r.int(1, maxE);
      if (r.int(0, 1) === 0) {
        const m = r.int(3, 12);
        const n = r.int(2, 9);
        const p = m + n - e;
        const v = b ** e;
        return num(
          T(
            `Hisoblang: $${b}^{${m}}\\cdot ${b}^{${n}} : ${b}^{${p}}$`,
            `Вычислите: $${b}^{${m}}\\cdot ${b}^{${n}} : ${b}^{${p}}$`,
            `Compute $${b}^{${m}}\\cdot ${b}^{${n}} : ${b}^{${p}}$.`,
          ),
          v,
          [
            S(`$${b}^{${m}}\\cdot ${b}^{${n}} = ${b}^{${m + n}}$`),
            S(`$${b}^{${m + n}} : ${b}^{${p}} = ${b}^{${e}} = ${v}$`),
          ],
          [
            T(
              "Asoslar bir xil — ko'rsatkichlar bilan ishlang.",
              'Основания одинаковые — работайте с показателями.',
              'The bases match — work with the exponents.',
            ),
            T(
              "Ko'paytirishda ko'rsatkichlar qo'shiladi, bo'lishda ayiriladi.",
              'При умножении показатели складываются, при делении вычитаются.',
              'Multiplying adds exponents; dividing subtracts them.',
            ),
            S(`$${m} + ${n} ${p < 0 ? '+' : '-'} ${Math.abs(p)} = ${e}$`),
          ],
          `${b}**${m}*${b}**${n}/${b}**${p}`,
        );
      }
      const [m, n] = r.pick([
        [2, 3],
        [3, 2],
        [2, 4],
        [4, 2],
        [3, 3],
        [2, 5],
        [5, 2],
        [3, 4],
      ] as const);
      const p = m * n - e;
      const v = b ** e;
      return num(
        T(
          `Hisoblang: $(${b}^{${m}})^{${n}} : ${b}^{${p}}$`,
          `Вычислите: $(${b}^{${m}})^{${n}} : ${b}^{${p}}$`,
          `Compute $(${b}^{${m}})^{${n}} : ${b}^{${p}}$.`,
        ),
        v,
        [
          S(`$(${b}^{${m}})^{${n}} = ${b}^{${m * n}}$`),
          S(`$${b}^{${m * n}} : ${b}^{${p}} = ${b}^{${e}} = ${v}$`),
        ],
        [
          T(
            `$(${b}^{${m}})^{${n}}$: darajani darajaga ko'tarishda ko'rsatkichlar ko'paytiriladi.`,
            `$(${b}^{${m}})^{${n}}$: при возведении степени в степень показатели перемножаются.`,
            `$(${b}^{${m}})^{${n}}$: a power of a power multiplies the exponents.`,
          ),
          S(`$${m}\\cdot ${n} = ${m * n}$`),
          T(
            `$${b}^{${p}}$ ga bo'lishda ko'rsatkichlarni ayiring: $${m * n} - ${p}$.`,
            `При делении на $${b}^{${p}}$ вычтите показатели: $${m * n} - ${p}$.`,
            `When dividing by $${b}^{${p}}$, subtract the exponents: $${m * n} - ${p}$.`,
          ),
        ],
        `(${b}**${m})**${n}/${b}**${p}`,
      );
    },
    medium: (r) => {
      const two = r.int(0, 1) === 0;
      const base = two ? 2 : 3;
      const [sq, cu] = two ? [4, 8] : [9, 27];
      const e = r.int(1, two ? 9 : 5);
      const m = r.int(2, 7);
      const n = r.int(2, 6);
      const k = 2 * m + 3 * n - e;
      const v = base ** e;
      return num(
        T(
          `Hisoblang: $\\frac{${sq}^{${m}}\\cdot ${cu}^{${n}}}{${base}^{${k}}}$`,
          `Вычислите: $\\frac{${sq}^{${m}}\\cdot ${cu}^{${n}}}{${base}^{${k}}}$`,
          `Compute $\\frac{${sq}^{${m}}\\cdot ${cu}^{${n}}}{${base}^{${k}}}$.`,
        ),
        v,
        [
          S(`$${sq}^{${m}} = ${base}^{${2 * m}}$, $${cu}^{${n}} = ${base}^{${3 * n}}$`),
          S(
            `$\\frac{${base}^{${2 * m}}\\cdot ${base}^{${3 * n}}}{${base}^{${k}}} = ${base}^{${2 * m + 3 * n} - ${k}} = ${base}^{${e}} = ${v}$`,
          ),
        ],
        [
          T(
            `Barcha sonlarni $${base}$ asosli darajaga keltiring.`,
            `Приведите все числа к степеням $${base}$.`,
            `Write every number as a power of $${base}$.`,
          ),
          S(
            `$${sq} = ${base}^2$, $${cu} = ${base}^3$: $${sq}^{${m}} = ${base}^{2\\cdot ${m}}$, $${cu}^{${n}} = ${base}^{3\\cdot ${n}}$`,
          ),
          S(
            `$a^m\\cdot a^n = a^{m+n}$, $a^m : a^n = a^{m-n}$: $${base}^{${2 * m} + ${3 * n} - ${k}}$`,
          ),
        ],
        `${sq}**${m}*${cu}**${n}/${base}**${k}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const b = r.pick([2, 3, 5, 7]);
        const c = r.int(1, 3);
        const n = r.int(3, 30);
        const v = b * (b * b - c);
        const cs = c === 1 ? '' : `${c}\\cdot `;
        return num(
          T(
            `Hisoblang: $\\frac{${b}^{${n + 2}} - ${cs}${b}^{${n}}}{${b}^{${n - 1}}}$`,
            `Вычислите: $\\frac{${b}^{${n + 2}} - ${cs}${b}^{${n}}}{${b}^{${n - 1}}}$`,
            `Compute $\\frac{${b}^{${n + 2}} - ${cs}${b}^{${n}}}{${b}^{${n - 1}}}$.`,
          ),
          v,
          [
            S(
              `$${b}^{${n + 2}} - ${cs}${b}^{${n}} = ${b}^{${n}}(${b}^2 - ${c}) = ${b}^{${n}}\\cdot ${b * b - c}$`,
            ),
            S(
              `$\\frac{${b}^{${n}}\\cdot ${b * b - c}}{${b}^{${n - 1}}} = ${b}\\cdot ${b * b - c} = ${v}$`,
            ),
          ],
          [
            T(
              "Darajalarni to'g'ridan-to'g'ri hisoblamang — ular juda katta.",
              'Не вычисляйте степени напрямую — они огромные.',
              "Don't evaluate the powers directly — they are huge.",
            ),
            T(
              `Suratda $${b}^{${n}}$ ni qavsdan tashqariga chiqaring.`,
              `Вынесите $${b}^{${n}}$ за скобки в числителе.`,
              `Factor $${b}^{${n}}$ out of the numerator.`,
            ),
            S(`$\\frac{${b}^{${n}}}{${b}^{${n - 1}}} = ${b}$`),
          ],
          `(${b}**${n + 2} - ${c}*${b}**${n})/${b}**${n - 1}`,
        );
      }
      const b = r.pick([2, 3, 7, 8, 9, 13, 17, 12, 4, 18]);
      const n = r.int(21, 99);
      const ld = b % 10;
      const cyc: number[] = [];
      let d = ld;
      do {
        cyc.push(d);
        d = (d * ld) % 10;
      } while (d !== ld);
      const L = cyc.length;
      const pos = ((n - 1) % L) + 1;
      const v = cyc[pos - 1]!;
      return num(
        T(
          `$${b}^{${n}}$ sonining oxirgi raqamini toping.`,
          `Найдите последнюю цифру числа $${b}^{${n}}$.`,
          `Find the last digit of $${b}^{${n}}$.`,
        ),
        v,
        [
          T(
            `Oxirgi raqamlar faqat $${ld}$ ning darajalariga bog'liq: $${cyc.join(', ')}$ — davr uzunligi $${L}$.`,
            `Последние цифры зависят только от степеней $${ld}$: $${cyc.join(', ')}$ — длина периода $${L}$.`,
            `Last digits depend only on powers of $${ld}$: $${cyc.join(', ')}$ — a cycle of length $${L}$.`,
          ),
          T(
            `$${n}$ ni $${L}$ ga bo'lganda qoldiq ${pos === L ? '$0$' : `$${pos}$`}, demak oxirgi raqam davrning $${pos}$-hadi: $${v}$.`,
            `Остаток от деления $${n}$ на $${L}$ равен ${pos === L ? '$0$' : `$${pos}$`}, значит, последняя цифра — $${pos}$-й член периода: $${v}$.`,
            `$${n}$ leaves remainder ${pos === L ? '$0$' : `$${pos}$`} when divided by $${L}$, so the last digit is term $${pos}$ of the cycle: $${v}$.`,
          ),
        ],
        [
          T(
            'Faqat oxirgi raqamlarni kuzating.',
            'Следите только за последними цифрами.',
            'Track only the last digits.',
          ),
          T(
            `$${ld}^1, ${ld}^2, ${ld}^3, \\dots$ oxirgi raqamlarini yozing.`,
            `Выпишите последние цифры $${ld}^1, ${ld}^2, ${ld}^3, \\dots$`,
            `List the last digits of $${ld}^1, ${ld}^2, ${ld}^3, \\dots$`,
          ),
          T(
            `Ko'rsatkichni davr uzunligiga bo'lib, qoldiqni toping.`,
            'Разделите показатель на длину периода и найдите остаток.',
            'Divide the exponent by the cycle length and find the remainder.',
          ),
        ],
        `${b}**${n} - 10*floor(Rational(${b}**${n}, 10))`,
      );
    },
  },
};

// ───────────────────────────── Square roots ─────────────────────────────
const rootProps: SkillDef = {
  id: 'g8-root-props',
  title: T(
    'Kvadrat ildiz xossalari, irratsional ifodalar',
    'Свойства квадратного корня, иррациональные выражения',
    'Properties of square roots',
  ),
  theory: T(
    "Arifmetik kvadrat ildiz xossalari ($a\\ge0$, $b\\ge0$): $\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$; $\\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}$ ($b>0$); $(\\sqrt a)^2=a$; $\\sqrt{a^2}=|a|$ — har qanday $a$ uchun. Ko'paytuvchini ildiz ostidan chiqarish: $\\sqrt{50}=\\sqrt{25\\cdot2}=5\\sqrt2$; o'xshash ildizlarni qo'shish: $\\sqrt{50}+\\sqrt{18}-\\sqrt8=5\\sqrt2+3\\sqrt2-2\\sqrt2=6\\sqrt2$. Qisqa ko'paytirish: $(\\sqrt a-\\sqrt b)(\\sqrt a+\\sqrt b)=a-b$ — maxrajni irratsionallikdan qutqarishda ishlatiladi: $\\frac{1}{\\sqrt{k+1}+\\sqrt k}=\\sqrt{k+1}-\\sqrt k$. Misol: $\\sqrt{(3-\\sqrt{10})^2}=|3-\\sqrt{10}|=\\sqrt{10}-3$, chunki $3<\\sqrt{10}$. Tipik xatolar: $\\sqrt{a+b}=\\sqrt a+\\sqrt b$ deb yozish (masalan, $\\sqrt{9+16}=5\\ne7$); $\\sqrt{a^2}=a$ deb modulni unutish; $\\sqrt{2}\\cdot\\sqrt{8}$ ni $\\sqrt{10}$ deb hisoblash.",
    'Свойства арифметического квадратного корня ($a\\ge0$, $b\\ge0$): $\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$; $\\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}$ ($b>0$); $(\\sqrt a)^2=a$; $\\sqrt{a^2}=|a|$ — при любом $a$. Вынесение множителя из-под корня: $\\sqrt{50}=\\sqrt{25\\cdot2}=5\\sqrt2$; приведение подобных: $\\sqrt{50}+\\sqrt{18}-\\sqrt8=5\\sqrt2+3\\sqrt2-2\\sqrt2=6\\sqrt2$. Формула $(\\sqrt a-\\sqrt b)(\\sqrt a+\\sqrt b)=a-b$ помогает избавиться от иррациональности в знаменателе: $\\frac{1}{\\sqrt{k+1}+\\sqrt k}=\\sqrt{k+1}-\\sqrt k$. Пример: $\\sqrt{(3-\\sqrt{10})^2}=|3-\\sqrt{10}|=\\sqrt{10}-3$, так как $3<\\sqrt{10}$. Типичные ошибки: писать $\\sqrt{a+b}=\\sqrt a+\\sqrt b$ (например, $\\sqrt{9+16}=5\\ne7$); забывать модуль в $\\sqrt{a^2}=|a|$; считать $\\sqrt{2}\\cdot\\sqrt{8}=\\sqrt{10}$.',
    'Properties of the arithmetic square root ($a\\ge0$, $b\\ge0$): $\\sqrt{ab}=\\sqrt a\\cdot\\sqrt b$; $\\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}$ ($b>0$); $(\\sqrt a)^2=a$; and $\\sqrt{a^2}=|a|$ for every $a$. Taking a factor out: $\\sqrt{50}=\\sqrt{25\\cdot2}=5\\sqrt2$; combining like roots: $\\sqrt{50}+\\sqrt{18}-\\sqrt8=5\\sqrt2+3\\sqrt2-2\\sqrt2=6\\sqrt2$. The identity $(\\sqrt a-\\sqrt b)(\\sqrt a+\\sqrt b)=a-b$ rationalises denominators: $\\frac{1}{\\sqrt{k+1}+\\sqrt k}=\\sqrt{k+1}-\\sqrt k$. Example: $\\sqrt{(3-\\sqrt{10})^2}=|3-\\sqrt{10}|=\\sqrt{10}-3$, because $3<\\sqrt{10}$. Typical mistakes: writing $\\sqrt{a+b}=\\sqrt a+\\sqrt b$ (e.g. $\\sqrt{9+16}=5\\ne7$); dropping the absolute value in $\\sqrt{a^2}=|a|$; and computing $\\sqrt{2}\\cdot\\sqrt{8}$ as $\\sqrt{10}$.',
  ),
  templates: {
    easy: (r) => {
      const q = r.pick([2, 3, 5, 6, 7]);
      const m = r.int(1, 5);
      const n = r.int(2, 6);
      if (r.int(0, 1) === 0) {
        const A = q * m * m;
        const B = q * n * n;
        const v = q * m * n;
        return num(
          T(
            `Hisoblang: $\\sqrt{${A}}\\cdot\\sqrt{${B}}$`,
            `Вычислите: $\\sqrt{${A}}\\cdot\\sqrt{${B}}$`,
            `Compute $\\sqrt{${A}}\\cdot\\sqrt{${B}}$.`,
          ),
          v,
          [
            S(`$\\sqrt{${A}}\\cdot\\sqrt{${B}} = \\sqrt{${A}\\cdot ${B}} = \\sqrt{${A * B}}$`),
            S(`$\\sqrt{${A * B}} = ${v}$`),
          ],
          [
            T(
              "Ildizlar ko'paytmasi — ko'paytmaning ildizi.",
              'Произведение корней — корень из произведения.',
              'A product of roots is the root of the product.',
            ),
            S('$\\sqrt a\\cdot\\sqrt b = \\sqrt{ab}$'),
            S(`$${A}\\cdot ${B} = ${A * B} = ${v}^2$`),
          ],
          `sqrt(${A})*sqrt(${B})`,
        );
      }
      const A = q * n * n;
      return num(
        T(
          `Hisoblang: $\\frac{\\sqrt{${A}}}{\\sqrt{${q}}}$`,
          `Вычислите: $\\frac{\\sqrt{${A}}}{\\sqrt{${q}}}$`,
          `Compute $\\frac{\\sqrt{${A}}}{\\sqrt{${q}}}$.`,
        ),
        n,
        [
          S(`$\\frac{\\sqrt{${A}}}{\\sqrt{${q}}} = \\sqrt{\\frac{${A}}{${q}}} = \\sqrt{${n * n}}$`),
          S(`$\\sqrt{${n * n}} = ${n}$`),
        ],
        [
          T(
            "Ildizlar bo'linmasi — bo'linmaning ildizi.",
            'Частное корней — корень из частного.',
            'A quotient of roots is the root of the quotient.',
          ),
          S('$\\frac{\\sqrt a}{\\sqrt b} = \\sqrt{\\frac ab}$'),
          S(`$${A} : ${q} = ${n * n}$`),
        ],
        `sqrt(${A})/sqrt(${q})`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const q = r.pick([2, 3, 5, 6, 7]);
        const a = r.int(2, 6);
        const b = r.int(2, 6);
        let c = r.int(1, 5);
        while (c === a || c === b) c = r.int(1, 5);
        const v = a + b - c;
        return num(
          T(
            `$\\sqrt{${a * a * q}} + \\sqrt{${b * b * q}} - \\sqrt{${c * c * q}} = m\\sqrt{${q}}$. $m$ ni toping.`,
            `$\\sqrt{${a * a * q}} + \\sqrt{${b * b * q}} - \\sqrt{${c * c * q}} = m\\sqrt{${q}}$. Найдите $m$.`,
            `$\\sqrt{${a * a * q}} + \\sqrt{${b * b * q}} - \\sqrt{${c * c * q}} = m\\sqrt{${q}}$. Find $m$.`,
          ),
          v,
          [
            S(
              `$\\sqrt{${a * a * q}} = ${cv(a, '\\sqrt')}{${q}}$, $\\sqrt{${b * b * q}} = ${cv(b, '\\sqrt')}{${q}}$, $\\sqrt{${c * c * q}} = ${cv(c === 1 ? '' : c, '\\sqrt')}{${q}}$`,
            ),
            S(`$(${a} + ${b} - ${c})\\sqrt{${q}} = ${cv(v, '\\sqrt')}{${q}}$`),
          ],
          [
            T(
              "Har bir ildizdan to'liq kvadrat ko'paytuvchini chiqaring.",
              'Вынесите из каждого корня множитель — полный квадрат.',
              'Take a perfect-square factor out of each root.',
            ),
            S(
              `$${a * a * q} = ${a * a}\\cdot ${q}$, $${b * b * q} = ${b * b}\\cdot ${q}$, $${c * c * q} = ${c * c}\\cdot ${q}$`,
            ),
            T(
              `O'xshash ildizlarni qo'shing: hammasi $\\sqrt{${q}}$ ga karrali.`,
              `Приведите подобные корни: все они кратны $\\sqrt{${q}}$.`,
              `Combine like roots: all are multiples of $\\sqrt{${q}}$.`,
            ),
          ],
          `(sqrt(${a * a * q}) + sqrt(${b * b * q}) - sqrt(${c * c * q}))/sqrt(${q})`,
        );
      }
      const a = r.int(5, 40);
      let b = r.int(2, 30);
      while (b === a || Number.isInteger(Math.sqrt(b))) b = r.int(2, 30);
      const v = a - b;
      return num(
        T(
          `Hisoblang: $(\\sqrt{${a}} + \\sqrt{${b}})(\\sqrt{${a}} - \\sqrt{${b}})$`,
          `Вычислите: $(\\sqrt{${a}} + \\sqrt{${b}})(\\sqrt{${a}} - \\sqrt{${b}})$`,
          `Compute $(\\sqrt{${a}} + \\sqrt{${b}})(\\sqrt{${a}} - \\sqrt{${b}})$.`,
        ),
        v,
        [
          S('$(x + y)(x - y) = x^2 - y^2$'),
          S(`$(\\sqrt{${a}})^2 - (\\sqrt{${b}})^2 = ${a} - ${b} = ${v}$`),
        ],
        [
          T(
            `$(\\sqrt{${a}} + \\sqrt{${b}})(\\sqrt{${a}} - \\sqrt{${b}})$ da qisqa ko'paytirish formulasini taniyapsizmi?`,
            `Узнаёте в $(\\sqrt{${a}} + \\sqrt{${b}})(\\sqrt{${a}} - \\sqrt{${b}})$ формулу сокращённого умножения?`,
            `Do you recognise a special product in $(\\sqrt{${a}} + \\sqrt{${b}})(\\sqrt{${a}} - \\sqrt{${b}})$?`,
          ),
          S(`$(x + y)(x - y) = x^2 - y^2$: $(\\sqrt{${a}})^2 - (\\sqrt{${b}})^2$`),
          S(`$(\\sqrt{${a}})^2 = ${a}$, $(\\sqrt{${b}})^2 = ${b}$`),
        ],
        `expand((sqrt(${a}) + sqrt(${b}))*(sqrt(${a}) - sqrt(${b})))`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        let b = r.int(5, 99);
        while (Number.isInteger(Math.sqrt(b))) b = r.int(5, 99);
        const f = Math.floor(Math.sqrt(b));
        const a = f - Math.min(r.int(0, 2), f - 1);
        const c = f + 1 + r.int(0, 2);
        const v = c - a;
        return num(
          T(
            `Soddalashtiring: $\\sqrt{(${a} - \\sqrt{${b}})^2} + \\sqrt{(${c} - \\sqrt{${b}})^2}$`,
            `Упростите: $\\sqrt{(${a} - \\sqrt{${b}})^2} + \\sqrt{(${c} - \\sqrt{${b}})^2}$`,
            `Simplify $\\sqrt{(${a} - \\sqrt{${b}})^2} + \\sqrt{(${c} - \\sqrt{${b}})^2}$.`,
          ),
          v,
          [
            T(
              `$\\sqrt{x^2} = |x|$. $${f}^2 = ${f * f} < ${b} < ${(f + 1) ** 2} = ${f + 1}^2$, ya'ni $${a} < \\sqrt{${b}} < ${c}$.`,
              `$\\sqrt{x^2} = |x|$. $${f}^2 = ${f * f} < ${b} < ${(f + 1) ** 2} = ${f + 1}^2$, т.е. $${a} < \\sqrt{${b}} < ${c}$.`,
              `$\\sqrt{x^2} = |x|$. $${f}^2 = ${f * f} < ${b} < ${(f + 1) ** 2} = ${f + 1}^2$, so $${a} < \\sqrt{${b}} < ${c}$.`,
            ),
            S(
              `$|${a} - \\sqrt{${b}}| + |${c} - \\sqrt{${b}}| = \\sqrt{${b}} - ${a} + ${c} - \\sqrt{${b}} = ${v}$`,
            ),
          ],
          [
            T(
              '$\\sqrt{x^2}$ har doim $x$ ga teng emas.',
              '$\\sqrt{x^2}$ не всегда равно $x$.',
              '$\\sqrt{x^2}$ is not always $x$.',
            ),
            T(
              `$\\sqrt{${b}}$ qaysi ikki butun son orasida?`,
              `Между какими целыми числами лежит $\\sqrt{${b}}$?`,
              `Between which integers does $\\sqrt{${b}}$ lie?`,
            ),
            T(
              'Har bir modulning ishorasini aniqlab oching.',
              'Определите знак каждого модуля и раскройте его.',
              'Determine the sign inside each absolute value and open it.',
            ),
          ],
          `sqrt((${a} - sqrt(${b}))**2) + sqrt((${c} - sqrt(${b}))**2)`,
        );
      }
      const N = r.int(3, 15);
      const M = N * N;
      return num(
        T(
          `Hisoblang: $\\frac{1}{\\sqrt{1} + \\sqrt{2}} + \\frac{1}{\\sqrt{2} + \\sqrt{3}} + \\dots + \\frac{1}{\\sqrt{${M - 1}} + \\sqrt{${M}}}$`,
          `Вычислите: $\\frac{1}{\\sqrt{1} + \\sqrt{2}} + \\frac{1}{\\sqrt{2} + \\sqrt{3}} + \\dots + \\frac{1}{\\sqrt{${M - 1}} + \\sqrt{${M}}}$`,
          `Compute $\\frac{1}{\\sqrt{1} + \\sqrt{2}} + \\frac{1}{\\sqrt{2} + \\sqrt{3}} + \\dots + \\frac{1}{\\sqrt{${M - 1}} + \\sqrt{${M}}}$.`,
        ),
        N - 1,
        [
          T(
            "Har bir qo'shiluvchining maxrajini irratsionallikdan qutqaramiz: $\\frac{1}{\\sqrt{k} + \\sqrt{k+1}} = \\frac{\\sqrt{k+1} - \\sqrt{k}}{(k+1) - k} = \\sqrt{k+1} - \\sqrt{k}$.",
            'Избавляемся от иррациональности в каждом знаменателе: $\\frac{1}{\\sqrt{k} + \\sqrt{k+1}} = \\frac{\\sqrt{k+1} - \\sqrt{k}}{(k+1) - k} = \\sqrt{k+1} - \\sqrt{k}$.',
            'Rationalise each denominator: $\\frac{1}{\\sqrt{k} + \\sqrt{k+1}} = \\frac{\\sqrt{k+1} - \\sqrt{k}}{(k+1) - k} = \\sqrt{k+1} - \\sqrt{k}$.',
          ),
          T(
            `Yig'indi qisqaradi: $(\\sqrt2 - \\sqrt1) + (\\sqrt3 - \\sqrt2) + \\dots + (\\sqrt{${M}} - \\sqrt{${M - 1}}) = \\sqrt{${M}} - 1 = ${N - 1}$.`,
            `Сумма телескопируется: $(\\sqrt2 - \\sqrt1) + (\\sqrt3 - \\sqrt2) + \\dots + (\\sqrt{${M}} - \\sqrt{${M - 1}}) = \\sqrt{${M}} - 1 = ${N - 1}$.`,
            `The sum telescopes: $(\\sqrt2 - \\sqrt1) + (\\sqrt3 - \\sqrt2) + \\dots + (\\sqrt{${M}} - \\sqrt{${M - 1}}) = \\sqrt{${M}} - 1 = ${N - 1}$.`,
          ),
        ],
        [
          T(
            `Har bir kasrni qo'shma ifodaga ko'paytiring, masalan oxirgisi: $\\frac{1}{\\sqrt{${M - 1}} + \\sqrt{${M}}}$ ni $\\sqrt{${M}} - \\sqrt{${M - 1}}$ ga.`,
            `Умножьте каждую дробь на сопряжённое, например последнюю: $\\frac{1}{\\sqrt{${M - 1}} + \\sqrt{${M}}}$ на $\\sqrt{${M}} - \\sqrt{${M - 1}}$.`,
            `Multiply each fraction by its conjugate, e.g. the last one: $\\frac{1}{\\sqrt{${M - 1}} + \\sqrt{${M}}}$ by $\\sqrt{${M}} - \\sqrt{${M - 1}}$.`,
          ),
          S('$(\\sqrt{k+1} + \\sqrt{k})(\\sqrt{k+1} - \\sqrt{k}) = 1$'),
          T(
            `Qo'shni hadlar bir-birini yo'qotadi — faqat $\\sqrt{${M}}$ va $-\\sqrt{1}$ qoladi.`,
            `Соседние слагаемые взаимно уничтожаются — остаются $\\sqrt{${M}}$ и $-\\sqrt{1}$.`,
            `Neighbouring terms cancel — only $\\sqrt{${M}}$ and $-\\sqrt{1}$ remain.`,
          ),
        ],
        `sqrt(${M}) - sqrt(1)`,
      );
    },
  },
};

// ───────────────────────────── Reducible equations ─────────────────────────────
const reducibleEq: SkillDef = {
  id: 'g8-reducible-eq',
  title: T(
    'Kasr-ratsional va bikvadrat tenglamalar',
    'Дробно-рациональные и биквадратные уравнения',
    'Rational and biquadratic equations',
  ),
  theory: T(
    "Bikvadrat tenglama: $ax^4+bx^2+c=0$. $t=x^2\\ge0$ almashtirish uni $at^2+bt+c=0$ kvadrat tenglamaga keltiradi; har bir musbat $t$ ikki ildiz $x=\\pm\\sqrt t$, $t=0$ bitta ildiz beradi, manfiy $t$ ildiz bermaydi. Misol: $x^4-13x^2+36=0$, $t^2-13t+36=0$, $t=4$ yoki $t=9$, $x=\\pm2,\\pm3$. Kasr-ratsional tenglama $\\frac{P(x)}{Q(x)}=0$ $\\iff P(x)=0$ va $Q(x)\\ne0$. Masalan, $\\frac{x^2-5x+6}{x-2}=0$: suratning ildizlari $2$ va $3$, lekin $x=2$ da maxraj nol, javob faqat $x=3$. Murakkabroq tenglamalarda takrorlanuvchi ifoda yangi o'zgaruvchi bilan almashtiriladi: $(x^2+x)^2-8(x^2+x)+12=0$ da $t=x^2+x$. Tipik xatolar: kasr-ratsional tenglamada maxrajni nolga aylantiradigan «ildiz»ni tashlab ketmaslik; bikvadrat tenglamada manfiy $t$ dan ildiz chiqarishga urinish yoki $x=\\pm\\sqrt t$ dagi manfiy ildizni unutish.",
    'Биквадратное уравнение: $ax^4+bx^2+c=0$. Замена $t=x^2\\ge0$ сводит его к квадратному $at^2+bt+c=0$; каждое положительное $t$ даёт два корня $x=\\pm\\sqrt t$, $t=0$ — один корень, отрицательное $t$ корней не даёт. Пример: $x^4-13x^2+36=0$, $t^2-13t+36=0$, $t=4$ или $t=9$, $x=\\pm2,\\pm3$. Дробно-рациональное уравнение $\\frac{P(x)}{Q(x)}=0$ $\\iff P(x)=0$ и $Q(x)\\ne0$. Например, $\\frac{x^2-5x+6}{x-2}=0$: корни числителя $2$ и $3$, но при $x=2$ знаменатель равен нулю, ответ только $x=3$. В более сложных уравнениях повторяющееся выражение заменяют новой переменной: в $(x^2+x)^2-8(x^2+x)+12=0$ полагают $t=x^2+x$. Типичные ошибки: не исключить «корень», обращающий знаменатель в нуль; пытаться извлечь корень из отрицательного $t$ или забыть отрицательный корень в $x=\\pm\\sqrt t$.',
    'A biquadratic equation has the form $ax^4+bx^2+c=0$. The substitution $t=x^2\\ge0$ turns it into the quadratic $at^2+bt+c=0$; each positive $t$ gives two roots $x=\\pm\\sqrt t$, $t=0$ gives one root, and a negative $t$ gives none. Example: $x^4-13x^2+36=0$ becomes $t^2-13t+36=0$, so $t=4$ or $t=9$ and $x=\\pm2,\\pm3$. A rational equation $\\frac{P(x)}{Q(x)}=0$ holds $\\iff P(x)=0$ and $Q(x)\\ne0$. For instance, in $\\frac{x^2-5x+6}{x-2}=0$ the numerator has roots $2$ and $3$, but $x=2$ makes the denominator zero, so the only answer is $x=3$. In harder equations a repeated expression is replaced by a new variable: in $(x^2+x)^2-8(x^2+x)+12=0$ put $t=x^2+x$. Typical mistakes: keeping a "root" that makes the denominator zero; trying to take the root of a negative $t$, or forgetting the negative root in $x=\\pm\\sqrt t$.',
  ),
  templates: {
    easy: (r) => {
      const p = r.int(1, 6);
      const q = r.int(p + 1, 9);
      const B = p * p + q * q;
      const C = p * p * q * q;
      const eq = `x^4 - ${cv(B, 'x')}^2 + ${C} = 0`;
      const largest = r.int(0, 1) === 0;
      const v = largest ? q : p * q;
      return num(
        T(
          `$${eq}$ tenglamaning ${largest ? 'eng katta ildizini' : "musbat ildizlari ko'paytmasini"} toping.`,
          `Найдите ${largest ? 'наибольший корень' : 'произведение положительных корней'} уравнения $${eq}$.`,
          `Find the ${largest ? 'largest root' : 'product of the positive roots'} of $${eq}$.`,
        ),
        v,
        [
          T(
            `$t = x^2$: $t^2 - ${cv(B, 't')} + ${C} = 0$, $t_1 = ${p * p}$, $t_2 = ${q * q}$.`,
            `$t = x^2$: $t^2 - ${cv(B, 't')} + ${C} = 0$, $t_1 = ${p * p}$, $t_2 = ${q * q}$.`,
            `Let $t = x^2$: $t^2 - ${cv(B, 't')} + ${C} = 0$, $t_1 = ${p * p}$, $t_2 = ${q * q}$.`,
          ),
          T(
            `$x = \\pm ${p}$, $x = \\pm ${q}$. ${largest ? `Eng kattasi $${q}$.` : `$${p}\\cdot ${q} = ${p * q}$.`}`,
            `$x = \\pm ${p}$, $x = \\pm ${q}$. ${largest ? `Наибольший $${q}$.` : `$${p}\\cdot ${q} = ${p * q}$.`}`,
            `$x = \\pm ${p}$, $x = \\pm ${q}$. ${largest ? `The largest is $${q}$.` : `$${p}\\cdot ${q} = ${p * q}$.`}`,
          ),
        ],
        [
          T(
            `$x^2$ ni yangi o'zgaruvchi $t$ bilan almashtiring: $t^2 - ${cv(B, 't')} + ${C} = 0$.`,
            `Замените $x^2$ новой переменной $t$: $t^2 - ${cv(B, 't')} + ${C} = 0$.`,
            `Replace $x^2$ with a new variable $t$: $t^2 - ${cv(B, 't')} + ${C} = 0$.`,
          ),
          T(
            `Viet: $t_1 + t_2 = ${B}$, $t_1 t_2 = ${C}$.`,
            `Виет: $t_1 + t_2 = ${B}$, $t_1 t_2 = ${C}$.`,
            `Vieta: $t_1 + t_2 = ${B}$, $t_1 t_2 = ${C}$.`,
          ),
          T(
            `$t_1 = ${p * p}$, $t_2 = ${q * q}$; $x = \\pm\\sqrt t$ — ${largest ? 'eng kattasini tanlang' : "musbatlarini ko'paytiring"}.`,
            `$t_1 = ${p * p}$, $t_2 = ${q * q}$; $x = \\pm\\sqrt t$ — ${largest ? 'выберите наибольший' : 'перемножьте положительные'}.`,
            `$t_1 = ${p * p}$, $t_2 = ${q * q}$; $x = \\pm\\sqrt t$ — ${largest ? 'pick the largest' : 'multiply the positive ones'}.`,
          ),
        ],
        largest
          ? `Max(*solve(x**4 - ${B}*x**2 + ${C}, x))`
          : `(lambda t: Max(*t)*Min(*[s for s in t if s > 0]))(solve(x**4 - ${B}*x**2 + ${C}, x))`,
      );
    },
    medium: (r) => {
      const a = r.nz(-7, 7);
      let b = r.nz(-7, 7);
      while (b === a) b = r.nz(-7, 7);
      const bad = r.int(0, 1) === 0;
      let c = bad ? a : r.int(-8, 8);
      while (!bad && (c === a || c === b)) c = r.int(-8, 8);
      const v = bad ? b : a + b;
      const top = poly([1, 'x^2'], [-(a + b), 'x'], [a * b, '']);
      const den = poly([1, 'x'], [-c, '']);
      return num(
        T(
          `$\\frac{${top}}{${den}} = 0$ tenglama ildizlarining yig'indisini toping (ildiz bitta bo'lsa, o'zini yozing).`,
          `Найдите сумму корней уравнения $\\frac{${top}}{${den}} = 0$ (если корень один, укажите его).`,
          `Find the sum of the roots of $\\frac{${top}}{${den}} = 0$ (if there is only one root, give it).`,
        ),
        v,
        [
          T(
            `Kasr nolga teng $\\iff$ surat nol va maxraj noldan farqli. Surat: $${top} = 0$, $x_1 = ${a}$, $x_2 = ${b}$.`,
            `Дробь равна нулю $\\iff$ числитель равен нулю, а знаменатель нет. Числитель: $${top} = 0$, $x_1 = ${a}$, $x_2 = ${b}$.`,
            `A fraction is zero $\\iff$ the numerator is zero and the denominator is not. Numerator: $${top} = 0$, $x_1 = ${a}$, $x_2 = ${b}$.`,
          ),
          bad
            ? T(
                `$x = ${a}$ da maxraj $0$ — bu ildiz emas. Javob: $${b}$.`,
                `При $x = ${a}$ знаменатель равен $0$ — это не корень. Ответ: $${b}$.`,
                `At $x = ${a}$ the denominator is $0$, so it is not a root. Answer: $${b}$.`,
              )
            : T(
                `Maxraj faqat $x = ${c}$ da nol, ikkala ildiz ham yaroqli: $${a} + ${par(b)} = ${v}$.`,
                `Знаменатель равен нулю только при $x = ${c}$, оба корня подходят: $${a} + ${par(b)} = ${v}$.`,
                `The denominator vanishes only at $x = ${c}$, so both roots are valid: $${a} + ${par(b)} = ${v}$.`,
              ),
        ],
        [
          T(
            `Kasr nolga teng $\\iff$ surat $${top}$ nol, maxraj $${den}$ esa noldan farqli.`,
            `Дробь равна нулю $\\iff$ числитель $${top}$ равен нулю, а знаменатель $${den}$ — нет.`,
            `A fraction is zero $\\iff$ the numerator $${top}$ is zero and the denominator $${den}$ is not.`,
          ),
          T(
            `Suratning ildizlarini toping: $${top} = 0$ (ko'paytuvchilarga ajrating yoki Viyet).`,
            `Найдите корни числителя: $${top} = 0$ (разложите на множители или по Виету).`,
            `Find the roots of the numerator: $${top} = 0$ (factor it or use Vieta).`,
          ),
          T(
            `Ildizlar $${a}$ va $${b}$; maxraj $x = ${c}$ da nolga aylanadi — har bir ildizni tekshiring.`,
            `Корни $${a}$ и $${b}$; знаменатель обращается в нуль при $x = ${c}$ — проверьте каждый корень.`,
            `The roots are $${a}$ and $${b}$; the denominator vanishes at $x = ${c}$ — check each root.`,
          ),
        ],
        `(lambda t: (t + [0])[0] + (t + [0, 0])[1])(solve(${pN(top.replace(/\^/g, '**').replace(/(\d)x/g, '$1*x'))}/${pN(den)}, x))`,
      );
    },
    hard: (r) => {
      const b = r.nz(-5, 5);
      let t1 = r.int(-8, 12);
      let t2 = r.int(-8, 12);
      while (t1 === 0 || b * b + 4 * t1 <= 0) t1 = r.int(-8, 12);
      while (t2 === 0 || t2 === t1 || t2 === -t1 || b * b + 4 * t2 === 0) t2 = r.int(-8, 12);
      const ok = [t1, t2].filter((t) => b * b + 4 * t > 0);
      const v = -b * ok.length;
      const u = `x^2 ${b < 0 ? '-' : '+'} ${cv(Math.abs(b) === 1 ? '' : Math.abs(b), 'x')}`;
      const s = t1 + t2;
      const p = t1 * t2;
      const eq = `${pN(u)}^2 ${s < 0 ? '+' : '-'} ${Math.abs(s) === 1 ? '' : Math.abs(s)}(${u}) ${p < 0 ? '-' : '+'} ${Math.abs(p)} = 0`;
      const eqS = eq;
      const tq = poly([1, 't^2'], [-s, 't'], [p, '']);
      const U = `(x**2 ${sN(b)}*x)`;
      return num(
        T(
          `$${eqS}$ tenglamaning barcha haqiqiy ildizlari yig'indisini toping.`,
          `Найдите сумму всех действительных корней уравнения $${eqS}$.`,
          `Find the sum of all real roots of $${eqS}$.`,
        ),
        v,
        [
          T(
            `$t = ${u}$: $${tq} = 0$, $t_1 = ${t1}$, $t_2 = ${t2}$.`,
            `$t = ${u}$: $${tq} = 0$, $t_1 = ${t1}$, $t_2 = ${t2}$.`,
            `Let $t = ${u}$: $${tq} = 0$, $t_1 = ${t1}$, $t_2 = ${t2}$.`,
          ),
          T(
            `$${u} = t$ ning diskriminanti $D = ${b * b} + 4t$: $t = ${t1}$ da $D = ${b * b + 4 * t1}$, $t = ${t2}$ da $D = ${b * b + 4 * t2}$.`,
            `Дискриминант уравнения $${u} = t$: $D = ${b * b} + 4t$; при $t = ${t1}$ $D = ${b * b + 4 * t1}$, при $t = ${t2}$ $D = ${b * b + 4 * t2}$.`,
            `For $${u} = t$ the discriminant is $D = ${b * b} + 4t$: $t = ${t1}$ gives $D = ${b * b + 4 * t1}$, $t = ${t2}$ gives $D = ${b * b + 4 * t2}$.`,
          ),
          T(
            `Haqiqiy ildizli tenglamalar soni $${ok.length}$, har birida ildizlar yig'indisi $${-b}$ (Viet). Jami: $${v}$.`,
            `Уравнений с действительными корнями: $${ok.length}$, в каждом сумма корней $${-b}$ (Виет). Итого: $${v}$.`,
            `There ${ok.length === 1 ? 'is $1$ equation' : `are $${ok.length}$ equations`} with real roots, each with root sum $${-b}$ (Vieta). Total: $${v}$.`,
          ),
        ],
        [
          T(
            `Takrorlanuvchi ifoda $${u}$ ni yangi o'zgaruvchi $t$ bilan almashtiring.`,
            `Замените повторяющееся выражение $${u}$ новой переменной $t$.`,
            `Replace the repeated expression $${u}$ with a new variable $t$.`,
          ),
          T(
            `Kvadrat tenglamani yeching: $${tq} = 0$.`,
            `Решите квадратное уравнение $${tq} = 0$.`,
            `Solve the quadratic $${tq} = 0$.`,
          ),
          T(
            `$t_1 = ${t1}$, $t_2 = ${t2}$; har biri uchun $${u} = t$ ning diskriminanti $D = ${b * b} + 4t \\ge 0$ ekanini tekshiring.`,
            `$t_1 = ${t1}$, $t_2 = ${t2}$; для каждого проверьте дискриминант уравнения $${u} = t$: $D = ${b * b} + 4t \\ge 0$.`,
            `$t_1 = ${t1}$, $t_2 = ${t2}$; for each check the discriminant of $${u} = t$: $D = ${b * b} + 4t \\ge 0$.`,
          ),
        ],
        `(x + y).func(*[q for q in solve(${U}**2 -${pN(s)}*${U} ${sN(p)}, x) if q.is_real])`,
      );
    },
  },
};

// ───────────────────────────── Thales and midlines ─────────────────────────────
const thales: SkillDef = {
  id: 'g8-thales',
  title: T(
    "Fales teoremasi va uchburchakning o'rta chizig'i",
    'Теорема Фалеса и средняя линия треугольника',
    "Thales' theorem and the midline",
  ),
  theory: T(
    "Fales teoremasi: burchakning bir tomonida ketma-ket teng kesmalar ajratilib, ularning uchlaridan parallel to'g'ri chiziqlar o'tkazilsa, ular ikkinchi tomonda ham teng kesmalar ajratadi. Umumlashgan holi (proporsional kesmalar): $\\frac{OA}{AB}=\\frac{OA_1}{A_1B_1}$. Uchburchakning o'rta chizig'i — ikki tomon o'rtalarini tutashtiruvchi kesma; u uchinchi tomonga parallel va uning yarmiga teng: $MN\\parallel AC$, $MN=\\frac{AC}{2}$. Uchta o'rta chiziq hosil qilgan uchburchak perimetri berilgan uchburchak perimetrining yarmiga teng. Trapetsiyaning o'rta chizig'i asoslarga parallel va $m=\\frac{a+b}{2}$; uning diagonallar orasidagi bo'lagi $\\frac{a-b}{2}$. Ixtiyoriy to'rtburchak tomonlari o'rtalari parallelogramm (Varinyon) hosil qiladi, uning perimetri diagonallar yig'indisiga teng. Misol: asoslari $14$ va $6$ bo'lgan trapetsiyada $m=10$. Tipik xatolar: o'rta chiziqni parallel bo'lmagan tomonga nisbatan olish; trapetsiyada $\\frac{a+b}{2}$ o'rniga $a+b$ yozish.",
    'Теорема Фалеса: если на одной стороне угла отложить равные отрезки и через их концы провести параллельные прямые, то они отсекут равные отрезки и на другой стороне. Обобщение (теорема о пропорциональных отрезках): $\\frac{OA}{AB}=\\frac{OA_1}{A_1B_1}$. Средняя линия треугольника — отрезок, соединяющий середины двух сторон; она параллельна третьей стороне и равна её половине: $MN\\parallel AC$, $MN=\\frac{AC}{2}$. Треугольник из трёх средних линий имеет периметр, равный половине периметра исходного. Средняя линия трапеции параллельна основаниям и $m=\\frac{a+b}{2}$; её часть между диагоналями равна $\\frac{a-b}{2}$. Середины сторон любого четырёхугольника образуют параллелограмм (Вариньона) с периметром, равным сумме диагоналей. Пример: в трапеции с основаниями $14$ и $6$ $m=10$. Типичные ошибки: брать среднюю линию к непараллельной стороне; писать для трапеции $a+b$ вместо $\\frac{a+b}{2}$.',
    "Thales' theorem: if equal segments are marked off one after another on one side of an angle and parallel lines are drawn through their ends, they cut off equal segments on the other side too. Generalisation (proportional segments): $\\frac{OA}{AB}=\\frac{OA_1}{A_1B_1}$. A midline of a triangle joins the midpoints of two sides; it is parallel to the third side and half as long: $MN\\parallel AC$, $MN=\\frac{AC}{2}$. The triangle formed by the three midlines has half the perimeter of the original. The midline of a trapezoid is parallel to the bases with $m=\\frac{a+b}{2}$; its part between the diagonals is $\\frac{a-b}{2}$. The midpoints of the sides of any quadrilateral form a parallelogram (Varignon's) whose perimeter equals the sum of the diagonals. Example: a trapezoid with bases $14$ and $6$ has $m=10$. Typical mistakes: taking the midline against a non-parallel side, and writing $a+b$ instead of $\\frac{a+b}{2}$ for a trapezoid.",
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const ac = 2 * r.int(3, 30);
        const fwd = r.int(0, 1) === 0;
        const v = fwd ? ac / 2 : ac;
        return num(
          fwd
            ? T(
                `$ABC$ uchburchakda $M$ va $N$ — $AB$ va $BC$ tomonlar o'rtalari, $AC = ${ac}$ sm. $MN$ ni toping.`,
                `В треугольнике $ABC$ $M$ и $N$ — середины сторон $AB$ и $BC$, $AC = ${ac}$ см. Найдите $MN$.`,
                `In triangle $ABC$, $M$ and $N$ are the midpoints of $AB$ and $BC$, and $AC = ${ac}$ cm. Find $MN$.`,
              )
            : T(
                `$ABC$ uchburchakda $M$ va $N$ — $AB$ va $BC$ tomonlar o'rtalari, $MN = ${ac / 2}$ sm. $AC$ ni toping.`,
                `В треугольнике $ABC$ $M$ и $N$ — середины сторон $AB$ и $BC$, $MN = ${ac / 2}$ см. Найдите $AC$.`,
                `In triangle $ABC$, $M$ and $N$ are the midpoints of $AB$ and $BC$, and $MN = ${ac / 2}$ cm. Find $AC$.`,
              ),
          v,
          [
            T(
              "$MN$ — o'rta chiziq, $MN \\parallel AC$ va $MN = \\frac{AC}{2}$.",
              '$MN$ — средняя линия, $MN \\parallel AC$ и $MN = \\frac{AC}{2}$.',
              '$MN$ is a midline: $MN \\parallel AC$ and $MN = \\frac{AC}{2}$.',
            ),
            S(fwd ? `$MN = \\frac{${ac}}{2} = ${v}$` : `$AC = 2\\cdot ${ac / 2} = ${v}$`),
          ],
          [
            T(
              `$AB$ va $BC$ o'rtalarini tutashtiruvchi $MN$ kesma qanday ataladi va u $AC$ ga nisbatan qanday joylashgan?`,
              `Как называется отрезок $MN$, соединяющий середины $AB$ и $BC$, и как он расположен относительно $AC$?`,
              `What is the segment $MN$ joining the midpoints of $AB$ and $BC$ called, and how does it sit relative to $AC$?`,
            ),
            T(
              `O'rta chiziq uchinchi tomonning yarmiga teng; bu yerda ${fwd ? `$AC = ${ac}$` : `$MN = ${ac / 2}$`}.`,
              `Средняя линия равна половине третьей стороны; здесь ${fwd ? `$AC = ${ac}$` : `$MN = ${ac / 2}$`}.`,
              `A midline is half of the third side; here ${fwd ? `$AC = ${ac}$` : `$MN = ${ac / 2}$`}.`,
            ),
            S(
              fwd
                ? `$MN = \\frac{AC}{2} = \\frac{${ac}}{2}$`
                : `$AC = 2\\cdot MN = 2\\cdot ${ac / 2}$`,
            ),
          ],
          fwd ? `${ac}/2` : `2*${ac / 2}`,
        );
      }
      const a = r.int(4, 20);
      const b = r.int(4, 20);
      const c = r.int(Math.abs(a - b) + 1, a + b - 1);
      const P = a + b + c;
      return num(
        T(
          `Uchburchak tomonlari $${a}$, $${b}$ va $${c}$ sm. Uchlari shu uchburchak tomonlarining o'rtalarida bo'lgan uchburchak perimetrini toping.`,
          `Стороны треугольника равны $${a}$, $${b}$ и $${c}$ см. Найдите периметр треугольника с вершинами в серединах его сторон.`,
          `A triangle has sides $${a}$, $${b}$ and $${c}$ cm. Find the perimeter of the triangle whose vertices are the midpoints of its sides.`,
        ),
        P / 2,
        [
          T(
            "Yangi uchburchak tomonlari — o'rta chiziqlar: $\\frac{" +
              a +
              '}{2}$, $\\frac{' +
              b +
              '}{2}$, $\\frac{' +
              c +
              '}{2}$.',
            'Стороны нового треугольника — средние линии: $\\frac{' +
              a +
              '}{2}$, $\\frac{' +
              b +
              '}{2}$, $\\frac{' +
              c +
              '}{2}$.',
            'The new sides are midlines: $\\frac{' +
              a +
              '}{2}$, $\\frac{' +
              b +
              '}{2}$, $\\frac{' +
              c +
              '}{2}$.',
          ),
          S(`$P = \\frac{${a} + ${b} + ${c}}{2} = \\frac{${P}}{2} = ${fmt(P / 2)}$`),
        ],
        [
          T(
            `Tomonlari $${a}$, $${b}$, $${c}$ bo'lgan uchburchakda o'rtalarni tutashtiruvchi kesmalar — o'rta chiziqlar.`,
            `В треугольнике со сторонами $${a}$, $${b}$, $${c}$ отрезки, соединяющие середины сторон, — средние линии.`,
            `In the triangle with sides $${a}$, $${b}$, $${c}$ the segments joining the midpoints are midlines.`,
          ),
          T(
            `Har bir o'rta chiziq bir tomonning yarmi: $\\frac{${a}}{2}$, $\\frac{${b}}{2}$, $\\frac{${c}}{2}$.`,
            `Каждая средняя линия — половина стороны: $\\frac{${a}}{2}$, $\\frac{${b}}{2}$, $\\frac{${c}}{2}$.`,
            `Each midline is half a side: $\\frac{${a}}{2}$, $\\frac{${b}}{2}$, $\\frac{${c}}{2}$.`,
          ),
          T(
            `Demak perimetr ham yarmiga teng: $\\frac{${a} + ${b} + ${c}}{2}$.`,
            `Значит, и периметр вдвое меньше: $\\frac{${a} + ${b} + ${c}}{2}$.`,
            `So the perimeter is halved too: $\\frac{${a} + ${b} + ${c}}{2}$.`,
          ),
        ],
        `(${a} + ${b} + ${c})/2`,
      );
    },
    medium: (r) => {
      const ask = r.int(0, 2);
      if (ask < 2) {
        const a = r.int(6, 30);
        const b = r.int(2, a - 2);
        const bb = (a + b) % 2 === 0 ? b : b + 1;
        const m = (a + bb) / 2;
        if (ask === 0)
          return num(
            T(
              `Trapetsiya asoslari $${a}$ sm va $${bb}$ sm. Uning o'rta chizig'ini toping.`,
              `Основания трапеции $${a}$ см и $${bb}$ см. Найдите её среднюю линию.`,
              `A trapezoid has bases $${a}$ cm and $${bb}$ cm. Find its midline.`,
            ),
            m,
            [S('$m = \\frac{a + b}{2}$'), S(`$m = \\frac{${a} + ${bb}}{2} = ${m}$`)],
            [
              T(
                "Trapetsiyaning o'rta chizig'i asoslarga parallel.",
                'Средняя линия трапеции параллельна основаниям.',
                'The midline of a trapezoid is parallel to the bases.',
              ),
              T(
                "U asoslarning o'rta arifmetigiga teng.",
                'Она равна среднему арифметическому оснований.',
                'It equals the mean of the bases.',
              ),
              S(`$(${a} + ${bb}) : 2$`),
            ],
            `(${a} + ${bb})/2`,
          );
        return num(
          T(
            `Trapetsiyaning o'rta chizig'i $${m}$ sm, katta asosi $${a}$ sm. Kichik asosini toping.`,
            `Средняя линия трапеции $${m}$ см, большее основание $${a}$ см. Найдите меньшее основание.`,
            `A trapezoid has midline $${m}$ cm and longer base $${a}$ cm. Find the shorter base.`,
          ),
          bb,
          [
            S(`$\\frac{${a} + b}{2} = ${m} \\Rightarrow ${a} + b = ${2 * m}$`),
            S(`$b = ${2 * m} - ${a} = ${bb}$`),
          ],
          [
            S('$m = \\frac{a + b}{2}$'),
            T(
              "Asoslar yig'indisi $2m$ ga teng.",
              'Сумма оснований равна $2m$.',
              'The bases add up to $2m$.',
            ),
            S(`$2\\cdot ${m} - ${a}$`),
          ],
          `solve((${a} + x)/2 - ${m}, x)[0]`,
        );
      }
      const [p, q] = r.pick([
        [2, 3],
        [3, 2],
        [3, 4],
        [4, 3],
        [2, 5],
        [5, 2],
        [3, 5],
        [4, 5],
        [5, 3],
      ] as const);
      const s = r.int(1, 4);
      const t = r.int(1, 5);
      const OA = q * s;
      const AB = q * t;
      const OA1 = p * s;
      const v = p * t;
      return num(
        T(
          `$O$ burchakning bir tomonida $A$ va $B$, ikkinchisida $A_1$ va $B_1$ nuqtalar olingan, $AA_1 \\parallel BB_1$ ($A$ nuqta $O$ va $B$ orasida). $OA = ${OA}$, $AB = ${AB}$, $OA_1 = ${OA1}$. $A_1B_1$ ni toping.`,
          `На одной стороне угла $O$ взяты точки $A$ и $B$, на другой — $A_1$ и $B_1$, $AA_1 \\parallel BB_1$ ($A$ между $O$ и $B$). $OA = ${OA}$, $AB = ${AB}$, $OA_1 = ${OA1}$. Найдите $A_1B_1$.`,
          `Points $A$ and $B$ lie on one side of angle $O$, and $A_1$, $B_1$ on the other, with $AA_1 \\parallel BB_1$ ($A$ between $O$ and $B$). $OA = ${OA}$, $AB = ${AB}$, $OA_1 = ${OA1}$. Find $A_1B_1$.`,
        ),
        v,
        [
          T(
            "Parallel to'g'ri chiziqlar burchak tomonlarida proporsional kesmalar ajratadi:",
            'Параллельные прямые отсекают на сторонах угла пропорциональные отрезки:',
            'Parallel lines cut proportional segments on the sides of an angle:',
          ),
          S(
            `$\\frac{OA}{AB} = \\frac{OA_1}{A_1B_1} \\Rightarrow A_1B_1 = \\frac{${OA1}\\cdot ${AB}}{${OA}} = ${v}$`,
          ),
        ],
        [
          T(
            `Fales teoremasining umumlashgan holi: $AA_1 \\parallel BB_1$ bo'lgani uchun $OA$, $AB$ va $OA_1$, $A_1B_1$ proporsional.`,
            `Обобщённая теорема Фалеса: так как $AA_1 \\parallel BB_1$, отрезки $OA$, $AB$ и $OA_1$, $A_1B_1$ пропорциональны.`,
            `Generalised Thales: since $AA_1 \\parallel BB_1$, the segments $OA$, $AB$ and $OA_1$, $A_1B_1$ are proportional.`,
          ),
          S(
            `$\\frac{OA}{AB} = \\frac{OA_1}{A_1B_1}$: $\\frac{${OA}}{${AB}} = \\frac{${OA1}}{A_1B_1}$`,
          ),
          S(`$A_1B_1 = \\frac{${OA1}\\cdot ${AB}}{${OA}}$`),
        ],
        `Rational(${OA1}*${AB}, ${OA})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const d1 = r.int(5, 30);
        const d2 = r.int(5, 30);
        const v = d1 + d2;
        return num(
          T(
            `Qavariq to'rtburchakning diagonallari $${d1}$ sm va $${d2}$ sm. Uchlari to'rtburchak tomonlarining o'rtalarida bo'lgan to'rtburchak perimetrini toping.`,
            `Диагонали выпуклого четырёхугольника равны $${d1}$ см и $${d2}$ см. Найдите периметр четырёхугольника с вершинами в серединах его сторон.`,
            `The diagonals of a convex quadrilateral are $${d1}$ cm and $${d2}$ cm. Find the perimeter of the quadrilateral whose vertices are the midpoints of its sides.`,
          ),
          v,
          [
            T(
              `$ABD$ va $CBD$ uchburchaklarda o'rta chiziqlar $BD$ ga parallel va $\\frac{BD}{2}$ ga teng; xuddi shunday ikkitasi $\\frac{AC}{2}$ ga teng.`,
              `В треугольниках $ABD$ и $CBD$ средние линии параллельны $BD$ и равны $\\frac{BD}{2}$; аналогично две другие равны $\\frac{AC}{2}$.`,
              `In triangles $ABD$ and $CBD$ the midlines are parallel to $BD$ and equal $\\frac{BD}{2}$; likewise the other two equal $\\frac{AC}{2}$.`,
            ),
            S(`$P = 2\\cdot\\frac{${d1}}{2} + 2\\cdot\\frac{${d2}}{2} = ${d1} + ${d2} = ${v}$`),
          ],
          [
            T(
              `To'rtburchakni $${d1}$ sm li diagonal bilan ikki uchburchakka ajrating.`,
              `Разбейте четырёхугольник диагональю длины $${d1}$ см на два треугольника.`,
              `Split the quadrilateral into two triangles by the diagonal of length $${d1}$ cm.`,
            ),
            T(
              `Yangi to'rtburchak tomonlari — o'rta chiziqlar: $\\frac{${d1}}{2}$ yoki $\\frac{${d2}}{2}$.`,
              `Стороны нового четырёхугольника — средние линии: $\\frac{${d1}}{2}$ или $\\frac{${d2}}{2}$.`,
              `The sides of the new quadrilateral are midlines: $\\frac{${d1}}{2}$ or $\\frac{${d2}}{2}$.`,
            ),
            S(`$P = 2\\cdot\\frac{${d1}}{2} + 2\\cdot\\frac{${d2}}{2}$`),
          ],
          `2*${d1}/2 + 2*${d2}/2`,
        );
      }
      const b = r.int(3, 20);
      const a = b + 2 * r.int(1, 10);
      const v = (a - b) / 2;
      return num(
        T(
          `Trapetsiya asoslari $${a}$ sm va $${b}$ sm. O'rta chiziq diagonallarni $P$ va $Q$ nuqtalarda kesadi. $PQ$ ni toping.`,
          `Основания трапеции $${a}$ см и $${b}$ см. Средняя линия пересекает диагонали в точках $P$ и $Q$. Найдите $PQ$.`,
          `A trapezoid has bases $${a}$ cm and $${b}$ cm. The midline meets the diagonals at $P$ and $Q$. Find $PQ$.`,
        ),
        v,
        [
          T(
            `O'rta chiziqning diagonal bilan ajralgan bo'laklari uchburchaklarning o'rta chiziqlari: $\\frac{${a}}{2} = ${a / 2}$ va $\\frac{${b}}{2} = ${b / 2}$.`,
            `Части средней линии, отсекаемые диагональю, — средние линии треугольников: $\\frac{${a}}{2} = ${a / 2}$ и $\\frac{${b}}{2} = ${b / 2}$.`,
            `The pieces of the midline cut by a diagonal are triangle midlines: $\\frac{${a}}{2} = ${a / 2}$ and $\\frac{${b}}{2} = ${b / 2}$.`,
          ),
          S(`$PQ = \\frac{${a}}{2} - \\frac{${b}}{2} = \\frac{${a} - ${b}}{2} = ${fmt(v)}$`),
        ],
        [
          T(
            `Har bir diagonal asoslari $${a}$ va $${b}$ bo'lgan trapetsiyani ikki uchburchakka ajratadi.`,
            `Каждая диагональ делит трапецию с основаниями $${a}$ и $${b}$ на два треугольника.`,
            `Each diagonal splits the trapezoid with bases $${a}$ and $${b}$ into two triangles.`,
          ),
          T(
            `O'rta chiziqning bo'laklari — shu uchburchaklarning o'rta chiziqlari: $\\frac{${a}}{2}$ va $\\frac{${b}}{2}$.`,
            `Части средней линии — средние линии этих треугольников: $\\frac{${a}}{2}$ и $\\frac{${b}}{2}$.`,
            `The pieces of the midline are midlines of those triangles: $\\frac{${a}}{2}$ and $\\frac{${b}}{2}$.`,
          ),
          S(`$PQ = \\frac{${a}}{2} - \\frac{${b}}{2}$`),
        ],
        `(${a} - ${b})/2`,
      );
    },
  },
};

// ───────────────────────────── Numerical inequalities ─────────────────────────────
const numericIneq: SkillDef = {
  id: 'g8-numeric-ineq',
  title: T(
    'Sonli tengsizliklar va ularning xossalari',
    'Числовые неравенства и их свойства',
    'Numerical inequalities and their properties',
  ),
  theory: T(
    "$a>b \\iff a-b>0$ — ikki sonni taqqoslashning asosiy usuli. Xossalar: $a>b$ va $b>c$ bo'lsa $a>c$; ikkala tomonga bir xil son qo'shish belgini saqlaydi; musbat songa ko'paytirish belgini saqlaydi, manfiy songa ko'paytirish belgini teskarisiga o'zgartiradi: $a>b \\Rightarrow -2a<-2b$. Bir xil yo'nalishdagi tengsizliklarni qo'shish mumkin: $a>b$, $c>d \\Rightarrow a+c>b+d$; musbat sonlar uchun ko'paytirish ham mumkin. Ayirmani baholash: $2\\le x\\le5$, $1\\le y\\le3$ bo'lsa, $-3\\le -y\\le -1$ va $-1\\le x-y\\le4$. Muhim tengsizlik: $(a-b)^2\\ge0 \\Rightarrow a^2+b^2\\ge 2ab$, musbat sonlar uchun $\\frac{a+b}{2}\\ge\\sqrt{ab}$; yig'indi o'zgarmas bo'lsa, ko'paytma sonlar teng bo'lganda eng katta. Misol: $x+y=10$ bo'lsa, $xy\\le25$. Tipik xatolar: manfiy songa ko'paytirganda belgini o'zgartirmaslik; tengsizliklarni ayirish ($a>b$, $c>d$ dan $a-c>b-d$ kelib chiqmaydi).",
    '$a>b \\iff a-b>0$ — основной способ сравнения чисел. Свойства: если $a>b$ и $b>c$, то $a>c$; прибавление одного и того же числа сохраняет знак; умножение на положительное число сохраняет знак, на отрицательное — меняет его на противоположный: $a>b \\Rightarrow -2a<-2b$. Неравенства одного знака можно складывать: $a>b$, $c>d \\Rightarrow a+c>b+d$; для положительных чисел — и перемножать. Оценка разности: если $2\\le x\\le5$, $1\\le y\\le3$, то $-3\\le -y\\le -1$ и $-1\\le x-y\\le4$. Важное неравенство: $(a-b)^2\\ge0 \\Rightarrow a^2+b^2\\ge 2ab$, для положительных $\\frac{a+b}{2}\\ge\\sqrt{ab}$; при постоянной сумме произведение наибольшее, когда числа равны. Пример: если $x+y=10$, то $xy\\le25$. Типичные ошибки: не менять знак при умножении на отрицательное число; вычитать неравенства (из $a>b$, $c>d$ не следует $a-c>b-d$).',
    '$a>b \\iff a-b>0$ is the basic way to compare numbers. Properties: if $a>b$ and $b>c$ then $a>c$; adding the same number keeps the sign; multiplying by a positive number keeps it, while multiplying by a negative number reverses it: $a>b \\Rightarrow -2a<-2b$. Inequalities of the same direction may be added: $a>b$, $c>d \\Rightarrow a+c>b+d$; for positive numbers they may also be multiplied. Estimating a difference: if $2\\le x\\le5$ and $1\\le y\\le3$, then $-3\\le -y\\le -1$ and $-1\\le x-y\\le4$. A key inequality: $(a-b)^2\\ge0 \\Rightarrow a^2+b^2\\ge 2ab$, and for positive numbers $\\frac{a+b}{2}\\ge\\sqrt{ab}$; with a fixed sum the product is largest when the numbers are equal. Example: if $x+y=10$, then $xy\\le25$. Typical mistakes: not reversing the sign when multiplying by a negative number, and subtracting inequalities ($a>b$, $c>d$ do not imply $a-c>b-d$).',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(-6, 4);
      const b = a + r.int(2, 8);
      const k = r.nz(-5, 5);
      const m = r.int(-9, 9);
      const max = r.int(0, 1) === 0;
      const lo = Math.min(k * a + m, k * b + m);
      const hi = Math.max(k * a + m, k * b + m);
      const v = max ? hi : lo;
      const e = poly([k, 'x'], [m, '']);
      return num(
        T(
          `$${a} \\le x \\le ${b}$. $${e}$ ifodaning eng ${max ? 'katta' : 'kichik'} qiymatini toping.`,
          `$${a} \\le x \\le ${b}$. Найдите наи${max ? 'больш' : 'меньш'}ее значение выражения $${e}$.`,
          `$${a} \\le x \\le ${b}$. Find the ${max ? 'greatest' : 'least'} value of $${e}$.`,
        ),
        v,
        [
          k > 0
            ? T(
                `$${k} > 0$ ga ko'paytiramiz, belgi saqlanadi: $${k * a} \\le ${cv(k, 'x')} \\le ${k * b}$.`,
                `Умножаем на $${k} > 0$, знак сохраняется: $${k * a} \\le ${cv(k, 'x')} \\le ${k * b}$.`,
                `Multiply by $${k} > 0$, the signs stay: $${k * a} \\le ${cv(k, 'x')} \\le ${k * b}$.`,
              )
            : T(
                `$${k} < 0$ ga ko'paytiramiz, belgilar almashadi: $${k * b} \\le ${cv(k, 'x')} \\le ${k * a}$.`,
                `Умножаем на $${k} < 0$, знаки меняются: $${k * b} \\le ${cv(k, 'x')} \\le ${k * a}$.`,
                `Multiply by $${k} < 0$, the signs flip: $${k * b} \\le ${cv(k, 'x')} \\le ${k * a}$.`,
              ),
          S(`$${lo} \\le ${e} \\le ${hi}$`),
        ],
        [
          T(
            `Tengsizlikni $${k}$ ga ko'paytiring.`,
            `Умножьте неравенство на $${k}$.`,
            `Multiply the inequality by $${k}$.`,
          ),
          k < 0
            ? T(
                "Manfiy songa ko'paytirsangiz, belgilar teskarisiga o'zgaradi.",
                'При умножении на отрицательное число знаки меняются.',
                'Multiplying by a negative number reverses the signs.',
              )
            : T(
                "Musbat songa ko'paytirishda belgilar saqlanadi.",
                'При умножении на положительное число знаки сохраняются.',
                'Multiplying by a positive number keeps the signs.',
              ),
          T(`So'ng $${m}$ ni qo'shing.`, `Затем прибавьте $${m}$.`, `Then add $${m}$.`),
        ],
        `${max ? 'Max' : 'Min'}(${k}*${pN(a)} ${sN(m)}, ${k}*${pN(b)} ${sN(m)})`,
      );
    },
    medium: (r) => {
      const a = r.int(1, 8);
      const b = a + r.int(1, 6);
      const c = r.int(1, 7);
      const d = c + r.int(1, 6);
      const ask = r.int(0, 2);
      const v = ask === 0 ? b - c : ask === 1 ? a - d : b * d;
      const what = [
        T(
          '$x - y$ ning eng katta qiymatini',
          'наибольшее значение $x - y$',
          'the greatest value of $x - y$',
        ),
        T(
          '$x - y$ ning eng kichik qiymatini',
          'наименьшее значение $x - y$',
          'the least value of $x - y$',
        ),
        T(
          '$xy$ ning eng katta qiymatini',
          'наибольшее значение $xy$',
          'the greatest value of $xy$',
        ),
      ][ask]!;
      return num(
        T(
          `$${a} \\le x \\le ${b}$, $${c} \\le y \\le ${d}$. ${what.uz} toping.`,
          `$${a} \\le x \\le ${b}$, $${c} \\le y \\le ${d}$. Найдите ${what.ru}.`,
          `$${a} \\le x \\le ${b}$ and $${c} \\le y \\le ${d}$. Find ${what.en}.`,
        ),
        v,
        ask === 2
          ? [
              T(
                "Barcha qismlar musbat, shuning uchun tengsizliklarni ko'paytirish mumkin.",
                'Все части положительны, поэтому неравенства можно перемножить.',
                'All parts are positive, so the inequalities may be multiplied.',
              ),
              S(`$${a * c} \\le xy \\le ${b}\\cdot ${d} = ${v}$`),
            ]
          : [
              S(`$-${d} \\le -y \\le -${c}$`),
              S(`$${a} - ${d} \\le x - y \\le ${b} - ${c}$, $${a - d} \\le x - y \\le ${b - c}$`),
            ],
        [
          ask === 2
            ? T(
                "Musbat sonlar uchun bir xil yo'nalishdagi tengsizliklarni ko'paytirish mumkin.",
                'Для положительных чисел неравенства одного знака можно перемножать.',
                'For positive numbers, same-direction inequalities can be multiplied.',
              )
            : T(
                "Tengsizliklarni ayirib bo'lmaydi — $-y$ ni baholang.",
                'Неравенства нельзя вычитать — оцените $-y$.',
                "You can't subtract inequalities — estimate $-y$ first.",
              ),
          ask === 2
            ? T(
                "Eng katta $x$ ni eng katta $y$ ga ko'paytiring.",
                'Умножьте наибольшее $x$ на наибольшее $y$.',
                'Multiply the largest $x$ by the largest $y$.',
              )
            : T(
                "$-1$ ga ko'paytirsangiz, belgilar almashadi.",
                'При умножении на $-1$ знаки меняются.',
                'Multiplying by $-1$ flips the signs.',
              ),
          ask === 2
            ? S(`$${b}\\cdot ${d}$`)
            : T(
                "So'ng $x$ uchun tengsizlik bilan qo'shing.",
                'Затем сложите с неравенством для $x$.',
                'Then add it to the inequality for $x$.',
              ),
        ],
        ask === 0 ? `${b} - ${c}` : ask === 1 ? `${a} - ${d}` : `${b}*${d}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const s = r.int(10, 40);
        let a = r.int(1, s - 1);
        let b = r.int(1, s - 1);
        while (b === a || b === s - a) b = r.int(1, s - 1);
        a = Math.min(a, s - a);
        b = Math.min(b, s - b);
        const leftBig = a > b;
        const L = `\\sqrt{${a}} + \\sqrt{${s - a}}`;
        const R = `\\sqrt{${b}} + \\sqrt{${s - b}}`;
        const o1 = opt(`$${L}$ katta`, `больше $${L}$`, `$${L}$ is greater`);
        const o2 = opt(`$${R}$ katta`, `больше $${R}$`, `$${R}$ is greater`);
        const o3 = opt('Ular teng', 'Они равны', 'They are equal');
        const o4 = opt("Taqqoslab bo'lmaydi", 'Сравнить нельзя', 'They cannot be compared');
        return mc(
          T(
            `Sonlarni taqqoslang: $${L}$ va $${R}$.`,
            `Сравните числа $${L}$ и $${R}$.`,
            `Compare the numbers $${L}$ and $${R}$.`,
          ),
          leftBig ? o1 : o2,
          [leftBig ? o2 : o1, o3, o4],
          [
            T(
              `Ikkala son musbat, kvadratlarini taqqoslaymiz: $(${L})^2 = ${s} + 2\\sqrt{${a * (s - a)}}$, $(${R})^2 = ${s} + 2\\sqrt{${b * (s - b)}}$.`,
              `Оба числа положительны, сравним их квадраты: $(${L})^2 = ${s} + 2\\sqrt{${a * (s - a)}}$, $(${R})^2 = ${s} + 2\\sqrt{${b * (s - b)}}$.`,
              `Both numbers are positive, so compare their squares: $(${L})^2 = ${s} + 2\\sqrt{${a * (s - a)}}$, $(${R})^2 = ${s} + 2\\sqrt{${b * (s - b)}}$.`,
            ),
            T(
              `$${Math.max(a * (s - a), b * (s - b))} > ${Math.min(a * (s - a), b * (s - b))}$, demak $${leftBig ? L : R}$ katta.`,
              `$${Math.max(a * (s - a), b * (s - b))} > ${Math.min(a * (s - a), b * (s - b))}$, значит, больше $${leftBig ? L : R}$.`,
              `$${Math.max(a * (s - a), b * (s - b))} > ${Math.min(a * (s - a), b * (s - b))}$, so $${leftBig ? L : R}$ is greater.`,
            ),
          ],
          [
            T(
              'Musbat sonlarni ularning kvadratlari orqali taqqoslash mumkin.',
              'Положительные числа можно сравнивать по их квадратам.',
              'Positive numbers can be compared through their squares.',
            ),
            T(
              `Ildiz ostidagi sonlar yig'indisi ikkala holda $${s}$.`,
              `Сумма подкоренных чисел в обоих случаях $${s}$.`,
              `The numbers under the roots add up to $${s}$ in both cases.`,
            ),
            S('$(\\sqrt p + \\sqrt q)^2 = p + q + 2\\sqrt{pq}$'),
          ],
          `1 if sqrt(${a}) + sqrt(${s - a}) > sqrt(${b}) + sqrt(${s - b}) else 2`,
          leftBig ? '1' : '2',
        );
      }
      const h = r.int(3, 25);
      const s = 2 * h;
      return num(
        T(
          `$x$ va $y$ — musbat sonlar, $x + y = ${s}$. $xy$ ning eng katta qiymatini toping.`,
          `$x$ и $y$ — положительные числа, $x + y = ${s}$. Найдите наибольшее значение $xy$.`,
          `$x$ and $y$ are positive numbers with $x + y = ${s}$. Find the greatest value of $xy$.`,
        ),
        h * h,
        [
          S(
            `$(x - y)^2 \\ge 0 \\Rightarrow (x + y)^2 \\ge 4xy \\Rightarrow xy \\le \\frac{${s}^2}{4} = ${h * h}$`,
          ),
          T(
            `Tenglik $x = y = ${h}$ da bajariladi, demak eng katta qiymat $${h * h}$.`,
            `Равенство достигается при $x = y = ${h}$, значит, наибольшее значение $${h * h}$.`,
            `Equality holds at $x = y = ${h}$, so the greatest value is $${h * h}$.`,
          ),
        ],
        [
          S('$(x - y)^2 \\ge 0$'),
          S('$(x + y)^2 - 4xy = (x - y)^2$'),
          T(
            "Yig'indi o'zgarmas bo'lsa, ko'paytma sonlar teng bo'lganda eng katta.",
            'При постоянной сумме произведение наибольшее, когда числа равны.',
            'With a fixed sum, the product is largest when the numbers are equal.',
          ),
        ],
        `Rational(${s}**2, 4)`,
      );
    },
  },
};

// ───────────────────────────── Systems of linear inequalities ─────────────────────────────
const ineqSystems: SkillDef = {
  id: 'g8-ineq-systems',
  title: T(
    'Chiziqli tengsizliklar sistemasi',
    'Системы линейных неравенств',
    'Systems of linear inequalities',
  ),
  theory: T(
    "Tengsizliklar sistemasining yechimi — sistemadagi har bir tengsizlikni qanoatlantiruvchi $x$ lar, ya'ni yechimlar to'plamlarining kesishmasi. Algoritm: har bir tengsizlikni alohida yeching, yechimlarni bitta son o'qida belgilang va umumiy qismini oling. Masalan, $\\begin{cases} 2x-3>1 \\\\ x+4\\le 9\\end{cases} \\Rightarrow \\begin{cases} x>2 \\\\ x\\le5\\end{cases}$, javob $(2;5]$, butun yechimlar $3,4,5$ — uch ta. Qo'sh tengsizlik $a<kx+b\\le c$ ham sistema: barcha qismlardan $b$ ni ayirib, $k$ ga bo'linadi. $(L; U]$ oraliqdagi butun sonlar soni $\\lfloor U\\rfloor-\\lfloor L\\rfloor$. Agar kesishma bo'sh bo'lsa (masalan, $x>5$ va $x<2$), sistema yechimga ega emas. Tipik xatolar: manfiy koeffitsiyentga bo'lganda belgini almashtirmaslik; kesishma o'rniga birlashmani olish; qat'iy va noqat'iy tengsizlikda chegaraviy sonni noto'g'ri hisoblash.",
    'Решение системы неравенств — значения $x$, удовлетворяющие каждому неравенству системы, т.е. пересечение множеств решений. Алгоритм: решите каждое неравенство отдельно, отметьте решения на одной числовой прямой и возьмите общую часть. Например, $\\begin{cases} 2x-3>1 \\\\ x+4\\le 9\\end{cases} \\Rightarrow \\begin{cases} x>2 \\\\ x\\le5\\end{cases}$, ответ $(2;5]$, целые решения $3,4,5$ — три. Двойное неравенство $a<kx+b\\le c$ — тоже система: из всех частей вычитают $b$ и делят на $k$. Число целых чисел в промежутке $(L; U]$ равно $\\lfloor U\\rfloor-\\lfloor L\\rfloor$. Если пересечение пусто (например, $x>5$ и $x<2$), система решений не имеет. Типичные ошибки: не менять знак при делении на отрицательный коэффициент; брать объединение вместо пересечения; неверно учитывать концы при строгом и нестрогом неравенстве.',
    'The solution of a system of inequalities is the set of $x$ satisfying every inequality, i.e. the intersection of their solution sets. Method: solve each inequality separately, mark the solutions on one number line and take the common part. For example, $\\begin{cases} 2x-3>1 \\\\ x+4\\le 9\\end{cases} \\Rightarrow \\begin{cases} x>2 \\\\ x\\le5\\end{cases}$, so the answer is $(2,5]$ with integer solutions $3,4,5$ — three of them. A double inequality $a<kx+b\\le c$ is also a system: subtract $b$ from every part and divide by $k$. The number of integers in $(L, U]$ is $\\lfloor U\\rfloor-\\lfloor L\\rfloor$. If the intersection is empty (e.g. $x>5$ and $x<2$), the system has no solutions. Typical mistakes: not flipping the sign when dividing by a negative coefficient, taking the union instead of the intersection, and mishandling the endpoints of strict vs non-strict inequalities.',
  ),
  templates: {
    easy: (r) => {
      const p = r.int(1, 9);
      const lo = r.int(-8, 5);
      const q = lo + p;
      const hi = lo + r.int(1, 10);
      const rr = r.int(1, 9);
      const s = hi - rr;
      const ask = r.int(0, 2);
      const v = ask === 0 ? hi - lo : ask === 1 ? lo + 1 : hi;
      const sys = `\\begin{cases} x + ${p} > ${q} \\\\ x - ${rr} \\le ${s} \\end{cases}`;
      const what = [
        T('butun yechimlari sonini', 'количество целых решений', 'the number of integer solutions'),
        T('eng kichik butun yechimini', 'наименьшее целое решение', 'the least integer solution'),
        T('eng katta butun yechimini', 'наибольшее целое решение', 'the greatest integer solution'),
      ][ask]!;
      return num(
        T(
          `$${sys}$ sistemaning ${what.uz} toping.`,
          `Найдите ${what.ru} системы $${sys}$.`,
          `Find ${what.en} of the system $${sys}$.`,
        ),
        v,
        [
          S(`$x > ${q} - ${p} = ${lo}$, $x \\le ${s} + ${rr} = ${hi}$`),
          T(
            `Yechim: $(${lo}; ${hi}]$, butun yechimlar $${lo + 1}, \\dots, ${hi}$ — jami $${hi - lo}$ ta.`,
            `Решение: $(${lo}; ${hi}]$, целые решения $${lo + 1}, \\dots, ${hi}$ — всего $${hi - lo}$.`,
            `Solution: $(${lo}, ${hi}]$; integer solutions $${lo + 1}, \\dots, ${hi}$ — $${hi - lo}$ in all.`,
          ),
        ],
        [
          T(
            'Har bir tengsizlikni alohida yeching.',
            'Решите каждое неравенство отдельно.',
            'Solve each inequality separately.',
          ),
          T(
            'Yechimlarning umumiy qismini oling.',
            'Возьмите общую часть решений.',
            'Take the common part of the solutions.',
          ),
          T(
            `$${lo}$ kirmaydi (qat'iy), $${hi}$ kiradi (noqat'iy).`,
            `$${lo}$ не входит (строгое), $${hi}$ входит (нестрогое).`,
            `$${lo}$ is excluded (strict) and $${hi}$ is included (non-strict).`,
          ),
        ],
        ask === 0
          ? `floor(${s} + ${rr}) - floor(${q} - ${p})`
          : ask === 1
            ? `floor(${q} - ${p}) + 1`
            : `floor(${s} + ${rr})`,
      );
    },
    medium: (r) => {
      const a = r.int(2, 5);
      const d = r.int(2, 5);
      const N1 = r.int(-20, 15);
      const L = N1 / a;
      const N2 = Math.ceil((L + 1) * d) + r.int(0, 12);
      const b = r.int(-9, 9);
      const c = b - N1;
      const e = r.int(1, 9);
      const f = N2 - e;
      const v = Math.floor(N2 / d) - Math.floor(L);
      const e1 = `${poly([-a, 'x'], [b, ''])} < ${c}`;
      const e2 = `${poly([d, 'x'], [-e, ''])} \\le ${f}`;
      const fr = (n: number, k: number) => {
        const g = (x: number, y: number): number => (y ? g(y, x % y) : Math.abs(x));
        const gg = g(n, k);
        const nn = n / gg;
        const kk = k / gg;
        return kk === 1 ? String(nn) : `${nn < 0 ? '-' : ''}\\frac{${Math.abs(nn)}}{${kk}}`;
      };
      return num(
        T(
          `$\\begin{cases} ${e1} \\\\ ${e2} \\end{cases}$ sistemaning butun yechimlari sonini toping.`,
          `Найдите количество целых решений системы $\\begin{cases} ${e1} \\\\ ${e2} \\end{cases}$.`,
          `Find the number of integer solutions of $\\begin{cases} ${e1} \\\\ ${e2} \\end{cases}$.`,
        ),
        v,
        [
          T(
            `Birinchisi: $-${cv(a, 'x')} < ${c - b}$, $-${a}$ ga bo'lib belgini almashtiramiz: $x > ${fr(N1, a)}$.`,
            `Первое: $-${cv(a, 'x')} < ${c - b}$, делим на $-${a}$ и меняем знак: $x > ${fr(N1, a)}$.`,
            `First: $-${cv(a, 'x')} < ${c - b}$; dividing by $-${a}$ flips the sign: $x > ${fr(N1, a)}$.`,
          ),
          T(
            `Ikkinchisi: $${cv(d, 'x')} \\le ${N2}$, $x \\le ${fr(N2, d)}$.`,
            `Второе: $${cv(d, 'x')} \\le ${N2}$, $x \\le ${fr(N2, d)}$.`,
            `Second: $${cv(d, 'x')} \\le ${N2}$, so $x \\le ${fr(N2, d)}$.`,
          ),
          T(
            `Butun yechimlar: $${Math.floor(L) + 1}$ dan $${Math.floor(N2 / d)}$ gacha — $${v}$ ta.`,
            `Целые решения: от $${Math.floor(L) + 1}$ до $${Math.floor(N2 / d)}$ — всего $${v}$.`,
            `Integer solutions run from $${Math.floor(L) + 1}$ to $${Math.floor(N2 / d)}$: $${v}$ in all.`,
          ),
        ],
        [
          T(
            `$${e1}$ va $${e2}$ ni $x$ ga nisbatan alohida yeching.`,
            `Решите $${e1}$ и $${e2}$ относительно $x$ по отдельности.`,
            `Solve $${e1}$ and $${e2}$ for $x$ separately.`,
          ),
          T(
            `Birinchisida $-${a}$ ga bo'lasiz — manfiy songa bo'lganda belgi o'zgaradi!`,
            `В первом вы делите на $-${a}$ — при делении на отрицательное число знак меняется!`,
            `In the first you divide by $-${a}$ — dividing by a negative number flips the sign!`,
          ),
          T(
            `$x > ${fr(N1, a)}$ va $x \\le ${fr(N2, d)}$ — ular orasidagi butun sonlarni sanang.`,
            `$x > ${fr(N1, a)}$ и $x \\le ${fr(N2, d)}$ — посчитайте целые числа между ними.`,
            `$x > ${fr(N1, a)}$ and $x \\le ${fr(N2, d)}$ — count the integers between them.`,
          ),
        ],
        `floor(Rational(${f} + ${e}, ${d})) - floor(Rational(${b} -${pN(c)}, ${a}))`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.int(2, 5);
        const q = r.int(-9, 9);
        const rr = r.int(2, 4);
        const p = r.int(1, 4);
        const s = r.int(1, 5);
        const Ln = q - p * rr;
        const Un = q + s * rr;
        const v = Math.floor(Un / k) - Math.floor(Ln / k);
        const frac = `\\frac{${poly([k, 'x'], [-q, ''])}}{${rr}}`;
        return num(
          T(
            `$-${p} < ${frac} \\le ${s}$ qo'sh tengsizlikning butun yechimlari sonini toping.`,
            `Найдите количество целых решений двойного неравенства $-${p} < ${frac} \\le ${s}$.`,
            `Find the number of integer solutions of $-${p} < ${frac} \\le ${s}$.`,
          ),
          v,
          [
            S(`$-${p * rr} < ${poly([k, 'x'], [-q, ''])} \\le ${s * rr}$`),
            S(
              `$${Ln} < ${cv(k, 'x')} \\le ${Un} \\Rightarrow \\frac{${Ln}}{${k}} < x \\le \\frac{${Un}}{${k}}$`,
            ),
            T(
              `Butun yechimlar: $${Math.floor(Ln / k) + 1}$ dan $${Math.floor(Un / k)}$ gacha — $${v}$ ta.`,
              `Целые решения: от $${Math.floor(Ln / k) + 1}$ до $${Math.floor(Un / k)}$ — всего $${v}$.`,
              `Integer solutions: from $${Math.floor(Ln / k) + 1}$ to $${Math.floor(Un / k)}$ — $${v}$ in all.`,
            ),
          ],
          [
            T(
              `Barcha qismlarni $${rr}$ ga ko'paytiring.`,
              `Умножьте все части на $${rr}$.`,
              `Multiply every part by $${rr}$.`,
            ),
            T(
              `So'ng $${-q}$ ni qo'shing va $${k}$ ga bo'ling.`,
              `Затем прибавьте $${-q}$ и разделите на $${k}$.`,
              `Then add $${-q}$ and divide by $${k}$.`,
            ),
            T(
              "Chap chegara kirmaydi, o'ng chegara kiradi.",
              'Левая граница не входит, правая входит.',
              'The left end is excluded, the right end included.',
            ),
          ],
          `floor(Rational(${q} + ${s}*${rr}, ${k})) - floor(Rational(${q} - ${p}*${rr}, ${k}))`,
        );
      }
      const c = r.int(-9, 9);
      const m = r.int(-9, 9);
      const k = r.int(2, 6);
      const N = m + c;
      const L = Math.floor(N / 2);
      const v = L + k;
      const e1 = `2x ${c < 0 ? '+' : '-'} ${Math.abs(c)} > ${m}`;
      return num(
        T(
          `$\\begin{cases} ${e1} \\\\ x \\le a \\end{cases}$ sistema aynan $${k}$ ta butun yechimga ega bo'ladigan $a$ ning eng kichik qiymatini toping.`,
          `Найдите наименьшее значение $a$, при котором система $\\begin{cases} ${e1} \\\\ x \\le a \\end{cases}$ имеет ровно $${k}$ целых решений.`,
          `Find the least value of $a$ for which the system $\\begin{cases} ${e1} \\\\ x \\le a \\end{cases}$ has exactly $${k}$ integer solutions.`,
        ),
        v,
        [
          T(
            `$2x > ${N}$, $x > ${N % 2 === 0 ? N / 2 : `\\frac{${N}}{2}`}$, eng kichik butun yechim $${L + 1}$.`,
            `$2x > ${N}$, $x > ${N % 2 === 0 ? N / 2 : `\\frac{${N}}{2}`}$, наименьшее целое решение $${L + 1}$.`,
            `$2x > ${N}$, so $x > ${N % 2 === 0 ? N / 2 : `\\frac{${N}}{2}`}$; the least integer solution is $${L + 1}$.`,
          ),
          T(
            `$${k}$ ta butun yechim: $${L + 1}, \\dots, ${L + k}$. Buning uchun $${L + k} \\le a < ${L + k + 1}$, demak eng kichik $a = ${v}$.`,
            `$${k}$ целых решений: $${L + 1}, \\dots, ${L + k}$. Для этого $${L + k} \\le a < ${L + k + 1}$, значит, наименьшее $a = ${v}$.`,
            `$${k}$ integer solutions: $${L + 1}, \\dots, ${L + k}$. This needs $${L + k} \\le a < ${L + k + 1}$, so the least $a$ is $${v}$.`,
          ),
        ],
        [
          T(
            `Birinchi tengsizlikni yeching: $${e1}$ dan $2x > ${N}$.`,
            `Решите первое неравенство: из $${e1}$ получаем $2x > ${N}$.`,
            `Solve the first inequality: $${e1}$ gives $2x > ${N}$.`,
          ),
          T(
            `$x > ${N % 2 === 0 ? N / 2 : `\\frac{${N}}{2}`}$: eng kichik butun yechimni toping va $${k}$ tasini ketma-ket sanang.`,
            `$x > ${N % 2 === 0 ? N / 2 : `\\frac{${N}}{2}`}$: найдите наименьшее целое решение и отсчитайте подряд $${k}$ чисел.`,
            `$x > ${N % 2 === 0 ? N / 2 : `\\frac{${N}}{2}`}$: find the least integer solution and count $${k}$ upward.`,
          ),
          T(
            `$${k}$-butun yechim $a$ dan katta bo'lmasligi kerak.`,
            `$${k}$-е целое решение не должно превышать $a$.`,
            `The $${k}$-th integer solution must not exceed $a$.`,
          ),
        ],
        `floor(Rational(${m} ${sN(c)}, 2)) + ${k}`,
      );
    },
  },
};

// ───────────────────────────── Central and inscribed angles ─────────────────────────────
const circleAngles: SkillDef = {
  id: 'g8-circle-angles',
  title: T(
    'Markaziy va ichki chizilgan burchaklar',
    'Центральные и вписанные углы',
    'Central and inscribed angles',
  ),
  theory: T(
    "Markaziy burchak — uchi aylana markazida bo'lgan burchak; u o'zi tiralgan yoyning gradus o'lchoviga teng. Ichki chizilgan burchak — uchi aylanada yotgan, tomonlari vatarlar bo'lgan burchak; u o'zi tiralgan yoyning yarmiga teng: $\\angle ACB=\\frac12\\smile AB=\\frac12\\angle AOB$. Natijalar: bir yoyga tiralgan ichki chizilgan burchaklar teng; diametrga tiralgan ichki chizilgan burchak $90^\\circ$; aylanaga ichki chizilgan to'rtburchakning qarama-qarshi burchaklari yig'indisi $180^\\circ$. Urinma va vatar orasidagi burchak ular orasidagi yoyning yarmiga teng. Aylana ichida kesishgan vatarlar orasidagi burchak $\\frac{\\smile_1+\\smile_2}{2}$, tashqi nuqtadan o'tkazilgan kesuvchilar orasidagi burchak $\\frac{\\smile_1-\\smile_2}{2}$. Misol: $\\angle AOB=110^\\circ$ bo'lsa, $\\angle ACB=55^\\circ$. Tipik xatolar: ichki chizilgan burchakni markaziy burchakka teng deb olish; yoylar yig'indisi $360^\\circ$ ekanini unutish.",
    'Центральный угол — угол с вершиной в центре окружности; он равен градусной мере дуги, на которую опирается. Вписанный угол — угол с вершиной на окружности, стороны которого — хорды; он равен половине дуги, на которую опирается: $\\angle ACB=\\frac12\\smile AB=\\frac12\\angle AOB$. Следствия: вписанные углы, опирающиеся на одну дугу, равны; вписанный угол, опирающийся на диаметр, равен $90^\\circ$; у вписанного четырёхугольника сумма противоположных углов $180^\\circ$. Угол между касательной и хордой равен половине дуги между ними. Угол между хордами, пересекающимися внутри круга, равен $\\frac{\\smile_1+\\smile_2}{2}$, угол между секущими из внешней точки — $\\frac{\\smile_1-\\smile_2}{2}$. Пример: если $\\angle AOB=110^\\circ$, то $\\angle ACB=55^\\circ$. Типичные ошибки: приравнивать вписанный угол центральному; забывать, что дуги окружности в сумме дают $360^\\circ$.',
    'A central angle has its vertex at the centre of the circle and equals the degree measure of its arc. An inscribed angle has its vertex on the circle and chords as sides; it equals half of its arc: $\\angle ACB=\\frac12\\smile AB=\\frac12\\angle AOB$. Consequences: inscribed angles on the same arc are equal; an inscribed angle on a diameter is $90^\\circ$; opposite angles of a cyclic quadrilateral add up to $180^\\circ$. The angle between a tangent and a chord is half the arc between them. The angle between two chords crossing inside the circle is $\\frac{\\smile_1+\\smile_2}{2}$; the angle between two secants from an outside point is $\\frac{\\smile_1-\\smile_2}{2}$. Example: if $\\angle AOB=110^\\circ$, then $\\angle ACB=55^\\circ$. Typical mistakes: setting an inscribed angle equal to the central angle, and forgetting that the arcs of a circle add up to $360^\\circ$.',
  ),
  templates: {
    easy: (r) => {
      if (r.int(0, 1) === 0) {
        const a = 2 * r.int(10, 89);
        return num(
          T(
            `$O$ markazli aylanada $\\angle AOB = ${a}^\\circ$. $C$ nuqta $AB$ yoyni o'z ichiga olmagan yoyda yotadi. $\\angle ACB$ ni toping.`,
            `В окружности с центром $O$ $\\angle AOB = ${a}^\\circ$. Точка $C$ лежит на дуге, не содержащей дугу $AB$. Найдите $\\angle ACB$.`,
            `In a circle with centre $O$, $\\angle AOB = ${a}^\\circ$. Point $C$ lies on the other arc (not on arc $AB$). Find $\\angle ACB$.`,
          ),
          a / 2,
          [
            T(
              '$\\angle ACB$ — ichki chizilgan burchak, u $\\angle AOB$ markaziy burchak bilan bir yoyga tiralgan.',
              '$\\angle ACB$ — вписанный угол, опирающийся на ту же дугу, что и центральный $\\angle AOB$.',
              '$\\angle ACB$ is an inscribed angle on the same arc as the central angle $\\angle AOB$.',
            ),
            S(`$\\angle ACB = \\frac{${a}^\\circ}{2} = ${a / 2}^\\circ$`),
          ],
          [
            T(
              'Burchak turlarini aniqlang: qaysi biri markaziy, qaysi biri ichki chizilgan?',
              'Определите виды углов: какой центральный, какой вписанный?',
              'Which angle is central and which is inscribed?',
            ),
            T(
              'Ichki chizilgan burchak yoyning yarmiga teng.',
              'Вписанный угол равен половине дуги.',
              'An inscribed angle is half its arc.',
            ),
            S(`$${a} : 2$`),
          ],
          `${a}/2`,
        );
      }
      const b = r.int(10, 89);
      return num(
        T(
          `Ichki chizilgan $\\angle ACB = ${b}^\\circ$. Shu yoyga tiralgan $\\angle AOB$ markaziy burchakni toping.`,
          `Вписанный угол $\\angle ACB = ${b}^\\circ$. Найдите центральный угол $\\angle AOB$, опирающийся на ту же дугу.`,
          `The inscribed angle $\\angle ACB = ${b}^\\circ$. Find the central angle $\\angle AOB$ on the same arc.`,
        ),
        2 * b,
        [
          T(
            'Markaziy burchak bir yoyga tiralgan ichki chizilgan burchakdan ikki marta katta.',
            'Центральный угол вдвое больше вписанного, опирающегося на ту же дугу.',
            'A central angle is twice the inscribed angle on the same arc.',
          ),
          S(`$\\angle AOB = 2\\cdot ${b}^\\circ = ${2 * b}^\\circ$`),
        ],
        [
          T(
            'Ichki chizilgan burchak yoyning nechadan bir qismi?',
            'Какую часть дуги составляет вписанный угол?',
            'What fraction of the arc is the inscribed angle?',
          ),
          T(
            "Markaziy burchak yoyning o'ziga teng.",
            'Центральный угол равен самой дуге.',
            'A central angle equals its arc.',
          ),
          S(`$2\\cdot ${b}$`),
        ],
        `2*${b}`,
      );
    },
    medium: (r) => {
      const ask = r.int(0, 2);
      if (ask === 0) {
        const a = r.int(10, 80);
        return num(
          T(
            `$AB$ — aylana diametri, $C$ — aylanadagi nuqta, $\\angle CAB = ${a}^\\circ$. $\\angle CBA$ ni toping.`,
            `$AB$ — диаметр окружности, $C$ — точка окружности, $\\angle CAB = ${a}^\\circ$. Найдите $\\angle CBA$.`,
            `$AB$ is a diameter and $C$ is a point on the circle with $\\angle CAB = ${a}^\\circ$. Find $\\angle CBA$.`,
          ),
          90 - a,
          [
            T(
              "Diametrga tiralgan ichki chizilgan burchak to'g'ri: $\\angle ACB = 90^\\circ$.",
              'Вписанный угол, опирающийся на диаметр, прямой: $\\angle ACB = 90^\\circ$.',
              'An inscribed angle on a diameter is right: $\\angle ACB = 90^\\circ$.',
            ),
            S(`$\\angle CBA = 90^\\circ - ${a}^\\circ = ${90 - a}^\\circ$`),
          ],
          [
            T(
              '$\\angle ACB$ qaysi yoyga tiralgan?',
              'На какую дугу опирается $\\angle ACB$?',
              'Which arc does $\\angle ACB$ stand on?',
            ),
            T(
              'Yarim aylana $180^\\circ$, uning yarmi $90^\\circ$.',
              'Полуокружность $180^\\circ$, её половина $90^\\circ$.',
              'A semicircle is $180^\\circ$; half of it is $90^\\circ$.',
            ),
            T(
              `To'g'ri burchakli uchburchakda o'tkir burchaklar yig'indisi $90^\\circ$: $\\angle CBA = 90^\\circ - ${a}^\\circ$.`,
              `В прямоугольном треугольнике сумма острых углов $90^\\circ$: $\\angle CBA = 90^\\circ - ${a}^\\circ$.`,
              `In a right triangle the acute angles add up to $90^\\circ$: $\\angle CBA = 90^\\circ - ${a}^\\circ$.`,
            ),
          ],
          `90 - ${a}`,
        );
      }
      if (ask === 1) {
        const t = r.pick([
          [1, 2, 3],
          [1, 3, 5],
          [2, 3, 4],
          [1, 1, 2],
          [2, 3, 5],
          [1, 4, 5],
          [3, 4, 5],
          [2, 5, 8],
          [1, 2, 7],
          [3, 5, 7],
          [4, 5, 6],
          [2, 7, 9],
        ] as const);
        const s = t[0] + t[1] + t[2];
        const v = (180 * t[2]) / s;
        return num(
          T(
            `$A$, $B$, $C$ nuqtalar aylanani $${t[0]}:${t[1]}:${t[2]}$ nisbatdagi yoylarga ajratadi. $ABC$ uchburchakning eng katta burchagini toping.`,
            `Точки $A$, $B$, $C$ делят окружность на дуги в отношении $${t[0]}:${t[1]}:${t[2]}$. Найдите наибольший угол треугольника $ABC$.`,
            `Points $A$, $B$, $C$ divide a circle into arcs in the ratio $${t[0]}:${t[1]}:${t[2]}$. Find the largest angle of triangle $ABC$.`,
          ),
          v,
          [
            T(
              `$${cv(s, 'k')} = 360^\\circ \\Rightarrow k = ${fmt(360 / s)}^\\circ$, eng katta yoy $${cv(t[2], 'k')} = ${fmt(2 * v)}^\\circ$.`,
              `$${cv(s, 'k')} = 360^\\circ \\Rightarrow k = ${fmt(360 / s)}^\\circ$, наибольшая дуга $${cv(t[2], 'k')} = ${fmt(2 * v)}^\\circ$.`,
              `$${cv(s, 'k')} = 360^\\circ \\Rightarrow k = ${fmt(360 / s)}^\\circ$; the largest arc is $${cv(t[2], 'k')} = ${fmt(2 * v)}^\\circ$.`,
            ),
            T(
              `Unga tiralgan ichki chizilgan burchak: $\\frac{${fmt(2 * v)}^\\circ}{2} = ${fmt(v)}^\\circ$.`,
              `Вписанный угол, опирающийся на неё: $\\frac{${fmt(2 * v)}^\\circ}{2} = ${fmt(v)}^\\circ$.`,
              `The inscribed angle on it: $\\frac{${fmt(2 * v)}^\\circ}{2} = ${fmt(v)}^\\circ$.`,
            ),
          ],
          [
            T(
              `Yoylar yig'indisi $360^\\circ$: $${cv(t[0], 'k')} + ${cv(t[1], 'k')} + ${cv(t[2], 'k')} = 360^\\circ$.`,
              `Сумма дуг $360^\\circ$: $${cv(t[0], 'k')} + ${cv(t[1], 'k')} + ${cv(t[2], 'k')} = 360^\\circ$.`,
              `The arcs add up to $360^\\circ$: $${cv(t[0], 'k')} + ${cv(t[1], 'k')} + ${cv(t[2], 'k')} = 360^\\circ$.`,
            ),
            T(
              `Uchburchak burchaklari — ichki chizilgan burchaklar, har biri o'z yoyining yarmi; $k = \\frac{360^\\circ}{${s}}$.`,
              `Углы треугольника — вписанные углы, каждый равен половине своей дуги; $k = \\frac{360^\\circ}{${s}}$.`,
              `The angles of the triangle are inscribed angles, each half of its arc; $k = \\frac{360^\\circ}{${s}}$.`,
            ),
            T(
              `Eng katta burchak eng katta yoy $${cv(t[2], 'k')}$ ga tiraladi.`,
              `Наибольший угол опирается на наибольшую дугу $${cv(t[2], 'k')}$.`,
              `The largest angle stands on the largest arc $${cv(t[2], 'k')}$.`,
            ),
          ],
          `360*${t[2]}/${s}/2`,
        );
      }
      const a = r.int(40, 140);
      return num(
        T(
          `$ABCD$ to'rtburchak aylanaga ichki chizilgan, $\\angle A = ${a}^\\circ$. $\\angle C$ ni toping.`,
          `Четырёхугольник $ABCD$ вписан в окружность, $\\angle A = ${a}^\\circ$. Найдите $\\angle C$.`,
          `Quadrilateral $ABCD$ is inscribed in a circle and $\\angle A = ${a}^\\circ$. Find $\\angle C$.`,
        ),
        180 - a,
        [
          T(
            '$\\angle A$ va $\\angle C$ birgalikda butun aylanaga tiraladi: $\\frac{360^\\circ}{2} = 180^\\circ$.',
            '$\\angle A$ и $\\angle C$ вместе опираются на всю окружность: $\\frac{360^\\circ}{2} = 180^\\circ$.',
            '$\\angle A$ and $\\angle C$ together stand on the whole circle: $\\frac{360^\\circ}{2} = 180^\\circ$.',
          ),
          S(`$\\angle C = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$`),
        ],
        [
          T(
            "Ichki chizilgan to'rtburchakning qarama-qarshi burchaklari haqida nima bilasiz?",
            'Что известно о противоположных углах вписанного четырёхугольника?',
            'What do you know about opposite angles of a cyclic quadrilateral?',
          ),
          T(
            "Ularning yig'indisi $180^\\circ$.",
            'Их сумма $180^\\circ$.',
            'They add up to $180^\\circ$.',
          ),
          S(`$180 - ${a}$`),
        ],
        `180 - ${a}`,
      );
    },
    hard: (r) => {
      const ask = r.int(0, 2);
      if (ask === 0) {
        const u = r.int(20, 160);
        let w = r.int(20, 160);
        if ((u + w) % 2) w += 1;
        const v = (u + w) / 2;
        return num(
          T(
            `$AB$ va $CD$ vatarlar aylana ichida $E$ nuqtada kesishadi. $\\smile AC = ${u}^\\circ$, $\\smile BD = ${w}^\\circ$ ($AED$ burchak ichida yotmaydigan yoylar). $\\angle AEC$ ni toping.`,
            `Хорды $AB$ и $CD$ пересекаются внутри окружности в точке $E$. $\\smile AC = ${u}^\\circ$, $\\smile BD = ${w}^\\circ$. Найдите $\\angle AEC$.`,
            `Chords $AB$ and $CD$ meet inside a circle at $E$. Arc $AC = ${u}^\\circ$ and arc $BD = ${w}^\\circ$. Find $\\angle AEC$.`,
          ),
          v,
          [
            T(
              `$\\angle AEC$ — $BEC$ uchburchakning tashqi burchagi: $\\angle AEC = \\angle ABC + \\angle BCD = \\frac{${u}^\\circ}{2} + \\frac{${w}^\\circ}{2}$.`,
              `$\\angle AEC$ — внешний угол треугольника $BEC$: $\\angle AEC = \\angle ABC + \\angle BCD = \\frac{${u}^\\circ}{2} + \\frac{${w}^\\circ}{2}$.`,
              `$\\angle AEC$ is an exterior angle of triangle $BEC$: $\\angle AEC = \\angle ABC + \\angle BCD = \\frac{${u}^\\circ}{2} + \\frac{${w}^\\circ}{2}$.`,
            ),
            S(`$\\angle AEC = \\frac{${u}^\\circ + ${w}^\\circ}{2} = ${v}^\\circ$`),
          ],
          [
            T("$BC$ vatarni o'tkazing.", 'Проведите хорду $BC$.', 'Draw chord $BC$.'),
            T(
              "Uchburchakning tashqi burchagi unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng.",
              'Внешний угол треугольника равен сумме двух внутренних, не смежных с ним.',
              'An exterior angle equals the sum of the two remote interior angles.',
            ),
            S('$\\frac{\\smile_1 + \\smile_2}{2}$'),
          ],
          `(${u} + ${w})/2`,
        );
      }
      if (ask === 1) {
        const w = r.int(10, 90);
        let u = w + r.int(20, 150);
        if ((u - w) % 2) u += 1;
        const v = (u - w) / 2;
        return num(
          T(
            `Aylanadan tashqaridagi $P$ nuqtadan ikki kesuvchi o'tkazilgan; ular orasidagi yoylar $${u}^\\circ$ (uzoq) va $${w}^\\circ$ (yaqin). Kesuvchilar orasidagi burchakni toping.`,
            `Из точки $P$ вне окружности проведены две секущие; дуги между ними равны $${u}^\\circ$ (дальняя) и $${w}^\\circ$ (ближняя). Найдите угол между секущими.`,
            `Two secants are drawn from a point $P$ outside a circle; the arcs between them are $${u}^\\circ$ (far) and $${w}^\\circ$ (near). Find the angle between the secants.`,
          ),
          v,
          [
            T(
              `Uzoq yoyga tiralgan ichki chizilgan burchak $\\frac{${u}^\\circ}{2}$ — $P$ uchli uchburchakning tashqi burchagi; yaqin yoyga tiralgani $\\frac{${w}^\\circ}{2}$.`,
              `Вписанный угол на дальнюю дугу $\\frac{${u}^\\circ}{2}$ — внешний угол треугольника с вершиной $P$; вписанный угол на ближнюю дугу $\\frac{${w}^\\circ}{2}$.`,
              `The inscribed angle on the far arc, $\\frac{${u}^\\circ}{2}$, is an exterior angle of a triangle with vertex $P$; the one on the near arc is $\\frac{${w}^\\circ}{2}$.`,
            ),
            S(`$\\angle P = \\frac{${u}^\\circ - ${w}^\\circ}{2} = ${v}^\\circ$`),
          ],
          [
            T(
              'Kesuvchilarning aylana bilan kesishish nuqtalarini tutashtiring.',
              'Соедините точки пересечения секущих с окружностью.',
              'Join the points where the secants cut the circle.',
            ),
            T(
              `Tashqi burchak xossasi: uzoq yoyga tiralgan burchak $\\frac{${u}^\\circ}{2}$ — $\\angle P$ va $\\frac{${w}^\\circ}{2}$ ning yig'indisi.`,
              `Свойство внешнего угла: угол на дальнюю дугу $\\frac{${u}^\\circ}{2}$ равен сумме $\\angle P$ и $\\frac{${w}^\\circ}{2}$.`,
              `Exterior angle property: the angle on the far arc, $\\frac{${u}^\\circ}{2}$, is $\\angle P$ plus $\\frac{${w}^\\circ}{2}$.`,
            ),
            S(`$\\angle P = \\frac{${u}^\\circ - ${w}^\\circ}{2}$`),
          ],
          `(${u} - ${w})/2`,
        );
      }
      const u = 2 * r.int(15, 170);
      return num(
        T(
          `$A$ nuqtada aylanaga urinma o'tkazilgan, $AB$ — vatar. Urinma va vatar orasidagi yoy $${u}^\\circ$. Urinma va $AB$ vatar orasidagi burchakni toping.`,
          `В точке $A$ к окружности проведена касательная, $AB$ — хорда. Дуга между касательной и хордой равна $${u}^\\circ$. Найдите угол между касательной и хордой $AB$.`,
          `A tangent touches a circle at $A$, and $AB$ is a chord. The arc between the tangent and the chord is $${u}^\\circ$. Find the angle between the tangent and chord $AB$.`,
        ),
        u / 2,
        [
          T(
            'Urinma va vatar orasidagi burchak ular orasidagi yoyning yarmiga teng (ichki chizilgan burchakning chegaraviy holi).',
            'Угол между касательной и хордой равен половине дуги между ними (предельный случай вписанного угла).',
            'The tangent–chord angle equals half the arc between them (a limiting case of an inscribed angle).',
          ),
          S(`$\\frac{${u}^\\circ}{2} = ${u / 2}^\\circ$`),
        ],
        [
          T(
            "Radius $OA$ ni o'tkazing: u urinmaga perpendikulyar.",
            'Проведите радиус $OA$: он перпендикулярен касательной.',
            'Draw radius $OA$: it is perpendicular to the tangent.',
          ),
          T(
            '$OAB$ teng yonli, $\\angle AOB$ — markaziy burchak.',
            '$OAB$ равнобедренный, $\\angle AOB$ — центральный угол.',
            '$OAB$ is isosceles and $\\angle AOB$ is a central angle.',
          ),
          S(`$${u} : 2$`),
        ],
        `${u}/2`,
      );
    },
  },
};

// ───────────────────────────── Inscribed and circumscribed circles ─────────────────────────────
const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [9, 40, 41],
  [6, 8, 10],
] as const;

const inscribedCircles: SkillDef = {
  id: 'g8-inscribed-circles',
  title: T(
    'Ichki va tashqi chizilgan aylanalar',
    'Вписанные и описанные окружности',
    'Inscribed and circumscribed circles',
  ),
  theory: T(
    "Uchburchakka ichki chizilgan aylana markazi — bissektrisalar kesishgan nuqta, tashqi chizilgan aylana markazi — tomonlar o'rta perpendikulyarlari kesishgan nuqta. To'g'ri burchakli uchburchakda tashqi aylana markazi gipotenuza o'rtasida: $R=\\frac c2$, ichki aylana radiusi $r=\\frac{a+b-c}{2}$. Har qanday uchburchak uchun $S=pr$, bunda $p$ — yarim perimetr. Uchdan urinish nuqtasigacha bo'lgan kesmalar: $AK=\\frac{AB+AC-BC}{2}$. To'rtburchakka aylana ichki chizish mumkin $\\iff$ qarama-qarshi tomonlar yig'indilari teng: $AB+CD=BC+AD$; tashqi chizish mumkin $\\iff$ qarama-qarshi burchaklar yig'indisi $180^\\circ$. Teng tomonli uchburchakda $R=2r$. Misol: katetlari $6$ va $8$ bo'lgan uchburchakda $c=10$, $R=5$, $r=\\frac{6+8-10}{2}=2$. Aylanaga tashqi chizilgan teng yonli trapetsiyada yon tomon $\\frac{a+b}{2}$, balandlik $\\sqrt{ab}$. Tipik xatolar: $R$ va $r$ ni adashtirish; $S=pr$ da $p$ o'rniga to'liq perimetrni olish.",
    'Центр вписанной в треугольник окружности — точка пересечения биссектрис, центр описанной — точка пересечения серединных перпендикуляров к сторонам. В прямоугольном треугольнике центр описанной окружности — середина гипотенузы: $R=\\frac c2$, радиус вписанной $r=\\frac{a+b-c}{2}$. Для любого треугольника $S=pr$, где $p$ — полупериметр. Отрезки от вершины до точек касания: $AK=\\frac{AB+AC-BC}{2}$. В четырёхугольник можно вписать окружность $\\iff$ суммы противоположных сторон равны: $AB+CD=BC+AD$; около него можно описать окружность $\\iff$ сумма противоположных углов $180^\\circ$. В равностороннем треугольнике $R=2r$. Пример: при катетах $6$ и $8$ $c=10$, $R=5$, $r=\\frac{6+8-10}{2}=2$. В равнобедренной трапеции, описанной около окружности, боковая сторона $\\frac{a+b}{2}$, высота $\\sqrt{ab}$. Типичные ошибки: путать $R$ и $r$; подставлять в $S=pr$ полный периметр вместо полупериметра.',
    'The centre of the circle inscribed in a triangle is where the angle bisectors meet; the centre of the circumscribed circle is where the perpendicular bisectors of the sides meet. In a right triangle the circumcentre is the midpoint of the hypotenuse: $R=\\frac c2$, and the inradius is $r=\\frac{a+b-c}{2}$. For any triangle $S=pr$, where $p$ is the semiperimeter. Tangent lengths from a vertex: $AK=\\frac{AB+AC-BC}{2}$. A quadrilateral has an inscribed circle $\\iff$ the sums of opposite sides are equal, $AB+CD=BC+AD$; it has a circumscribed circle $\\iff$ opposite angles add up to $180^\\circ$. In an equilateral triangle $R=2r$. Example: legs $6$ and $8$ give $c=10$, $R=5$, $r=\\frac{6+8-10}{2}=2$. In an isosceles trapezoid circumscribed about a circle, the leg is $\\frac{a+b}{2}$ and the height is $\\sqrt{ab}$. Typical mistakes: mixing up $R$ and $r$, and using the full perimeter instead of the semiperimeter in $S=pr$.',
  ),
  templates: {
    easy: (r) => {
      const t = r.pick(TRIPLES);
      const k = r.int(1, 3);
      const [a, b, c] = [t[0] * k, t[1] * k, t[2] * k];
      if (r.int(0, 1) === 0) {
        const v = c / 2;
        return num(
          T(
            `To'g'ri burchakli uchburchakning katetlari $${a}$ va $${b}$. Tashqi chizilgan aylana radiusini toping.`,
            `Катеты прямоугольного треугольника равны $${a}$ и $${b}$. Найдите радиус описанной окружности.`,
            `A right triangle has legs $${a}$ and $${b}$. Find the radius of its circumscribed circle.`,
          ),
          v,
          [
            S(`$c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}} = ${c}$`),
            T(
              `Markaz gipotenuza o'rtasida: $R = \\frac{c}{2} = ${fmt(v)}$.`,
              `Центр — середина гипотенузы: $R = \\frac{c}{2} = ${fmt(v)}$.`,
              `The centre is the midpoint of the hypotenuse: $R = \\frac{c}{2} = ${fmt(v)}$.`,
            ),
          ],
          [
            T(
              `To'g'ri burchak diametrga tiraladi, ya'ni gipotenuza — diametr; uni katetlar $${a}$ va $${b}$ dan toping.`,
              `Прямой угол опирается на диаметр, т. е. гипотенуза — диаметр; найдите её по катетам $${a}$ и $${b}$.`,
              `The right angle stands on a diameter, so the hypotenuse is a diameter; find it from the legs $${a}$ and $${b}$.`,
            ),
            S(`$c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}}$`),
            S(`$c = ${c}$, $R = \\frac{c}{2} = \\frac{${c}}{2}$`),
          ],
          `sqrt(${a}**2 + ${b}**2)/2`,
        );
      }
      const v = (a + b - c) / 2;
      return num(
        T(
          `To'g'ri burchakli uchburchakning katetlari $${a}$ va $${b}$. Ichki chizilgan aylana radiusini toping.`,
          `Катеты прямоугольного треугольника равны $${a}$ и $${b}$. Найдите радиус вписанной окружности.`,
          `A right triangle has legs $${a}$ and $${b}$. Find the radius of its inscribed circle.`,
        ),
        v,
        [
          S(`$c = \\sqrt{${a}^2 + ${b}^2} = ${c}$`),
          S(`$r = \\frac{a + b - c}{2} = \\frac{${a} + ${b} - ${c}}{2} = ${fmt(v)}$`),
        ],
        [
          T(
            `To'g'ri burchakli uchburchakda $r = \\frac{a + b - c}{2}$; katetlar $${a}$, $${b}$ — avval gipotenuzani toping.`,
            `В прямоугольном треугольнике $r = \\frac{a + b - c}{2}$; катеты $${a}$, $${b}$ — сначала найдите гипотенузу.`,
            `In a right triangle $r = \\frac{a + b - c}{2}$; the legs are $${a}$, $${b}$ — find the hypotenuse first.`,
          ),
          S(`$c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}}$`),
          S(`$c = ${c}$, $r = \\frac{${a} + ${b} - ${c}}{2}$`),
        ],
        `(${a} + ${b} - sqrt(${a}**2 + ${b}**2))/2`,
      );
    },
    medium: (r) => {
      const ask = r.int(0, 2);
      if (ask === 0) {
        const a = r.int(4, 20);
        const b = r.int(4, 20);
        const c = r.int(Math.max(4, b - a + 2), 22);
        const v = a + c - b;
        return num(
          T(
            `$ABCD$ to'rtburchakka aylana ichki chizilgan. $AB = ${a}$, $BC = ${b}$, $CD = ${c}$. $AD$ ni toping.`,
            `В четырёхугольник $ABCD$ вписана окружность. $AB = ${a}$, $BC = ${b}$, $CD = ${c}$. Найдите $AD$.`,
            `A circle is inscribed in quadrilateral $ABCD$ with $AB = ${a}$, $BC = ${b}$, $CD = ${c}$. Find $AD$.`,
          ),
          v,
          [S('$AB + CD = BC + AD$'), S(`$AD = ${a} + ${c} - ${b} = ${v}$`)],
          [
            T(
              "Aylana ichki chizilgan to'rtburchakda qarama-qarshi tomonlar yig'indilari teng (har bir uchdan ikki urinma kesmasi teng).",
              'В описанном четырёхугольнике суммы противоположных сторон равны (из каждой вершины два отрезка касательных равны).',
              'In a quadrilateral with an inscribed circle the sums of opposite sides are equal (the two tangent segments from each vertex are equal).',
            ),
            T(
              `$AB + CD = BC + AD$: $${a} + ${c} = ${b} + AD$.`,
              `$AB + CD = BC + AD$: $${a} + ${c} = ${b} + AD$.`,
              `$AB + CD = BC + AD$: $${a} + ${c} = ${b} + AD$.`,
            ),
            S(`$AD = ${a + c} - ${b}$`),
          ],
          `${a} + ${c} - ${b}`,
        );
      }
      if (ask === 1) {
        const P = 2 * r.int(11, 40);
        // r ≤ P/(6√3) for any triangle (equality for equilateral)
        const rr = r.int(1, Math.floor(P / 10.4));
        const v = (P / 2) * rr;
        return num(
          T(
            `Uchburchak perimetri $${P}$ sm, ichki chizilgan aylana radiusi $${rr}$ sm. Uchburchak yuzini toping.`,
            `Периметр треугольника $${P}$ см, радиус вписанной окружности $${rr}$ см. Найдите площадь треугольника.`,
            `A triangle has perimeter $${P}$ cm and inradius $${rr}$ cm. Find its area.`,
          ),
          v,
          [S(`$p = \\frac{${P}}{2} = ${P / 2}$`), S(`$S = pr = ${P / 2}\\cdot ${rr} = ${v}$`)],
          [
            T(
              `Markazni uchlarga tutashtiring: uchta uchburchakning har birining balandligi $r = ${rr}$, asoslari yig'indisi — perimetr $${P}$.`,
              `Соедините центр с вершинами: у трёх треугольников высота $r = ${rr}$, а сумма оснований — периметр $${P}$.`,
              `Join the centre to the vertices: the three triangles all have height $r = ${rr}$ and their bases add up to the perimeter $${P}$.`,
            ),
            T(
              `Shuning uchun $S = pr$, bunda $p$ — yarim perimetr: $p = \\frac{${P}}{2}$.`,
              `Поэтому $S = pr$, где $p$ — полупериметр: $p = \\frac{${P}}{2}$.`,
              `So $S = pr$ with the semiperimeter $p = \\frac{${P}}{2}$.`,
            ),
            S(`$S = ${P / 2}\\cdot ${rr}$`),
          ],
          `${P}/2*${rr}`,
        );
      }
      const R = r.int(2, 30);
      return num(
        T(
          `Teng tomonli uchburchakka tashqi chizilgan aylana radiusi $${R}$. Ichki chizilgan aylana radiusini toping.`,
          `Радиус окружности, описанной около равностороннего треугольника, равен $${R}$. Найдите радиус вписанной окружности.`,
          `The circumradius of an equilateral triangle is $${R}$. Find its inradius.`,
        ),
        R / 2,
        [
          T(
            'Teng tomonli uchburchakda ikkala markaz ustma-ust tushadi va medianalar kesishish nuqtasida yotadi.',
            'В равностороннем треугольнике оба центра совпадают с точкой пересечения медиан.',
            'In an equilateral triangle both centres coincide with the centroid.',
          ),
          T(
            `Medianalar $2:1$ nisbatda bo'linadi: $R = 2r$, $r = \\frac{${R}}{2} = ${fmt(R / 2)}$.`,
            `Медианы делятся в отношении $2:1$: $R = 2r$, $r = \\frac{${R}}{2} = ${fmt(R / 2)}$.`,
            `Medians are divided $2:1$: $R = 2r$, so $r = \\frac{${R}}{2} = ${fmt(R / 2)}$.`,
          ),
        ],
        [
          T(
            `Teng tomonli uchburchakda ikkala aylana markazi medianalar kesishgan nuqtada; $R = ${R}$ — markazdan uchgacha masofa.`,
            `В равностороннем треугольнике оба центра — точка пересечения медиан; $R = ${R}$ — расстояние от центра до вершины.`,
            `In an equilateral triangle both centres are at the centroid; $R = ${R}$ is the distance from it to a vertex.`,
          ),
          T(
            "Medianalar $2:1$ nisbatda bo'linadi: $r$ — markazdan tomongacha, ya'ni medianing kichik qismi.",
            'Медианы делятся в отношении $2:1$: $r$ — расстояние от центра до стороны, меньшая часть медианы.',
            'The centroid splits each median $2:1$: $r$ is the distance to a side, the shorter part of the median.',
          ),
          S(`$R = 2r$, $${R} = 2r$`),
        ],
        `${R}/2`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const k = r.int(1, 4);
        const m = r.int(1, 3);
        const n = r.int(m + 1, 5);
        const a = k * n * n;
        const b = k * m * m;
        const h = k * m * n;
        const area = r.int(0, 1) === 0;
        const v = area ? ((a + b) / 2) * h : h / 2;
        return num(
          T(
            `Teng yonli trapetsiya aylanaga tashqi chizilgan, asoslari $${a}$ va $${b}$. ${area ? 'Trapetsiya yuzini' : 'Aylana radiusini'} toping.`,
            `Равнобедренная трапеция описана около окружности, её основания $${a}$ и $${b}$. Найдите ${area ? 'площадь трапеции' : 'радиус окружности'}.`,
            `An isosceles trapezoid is circumscribed about a circle; its bases are $${a}$ and $${b}$. Find ${area ? 'the area of the trapezoid' : 'the radius of the circle'}.`,
          ),
          v,
          [
            T(
              `Yon tomon: $2c = ${a} + ${b} \\Rightarrow c = ${fmt((a + b) / 2)}$.`,
              `Боковая сторона: $2c = ${a} + ${b} \\Rightarrow c = ${fmt((a + b) / 2)}$.`,
              `Leg: $2c = ${a} + ${b} \\Rightarrow c = ${fmt((a + b) / 2)}$.`,
            ),
            S(
              `$h = \\sqrt{c^2 - \\left(\\frac{${a} - ${b}}{2}\\right)^2} = \\sqrt{${fmt(((a + b) / 2) ** 2)} - ${fmt(((a - b) / 2) ** 2)}} = ${h}$`,
            ),
            area
              ? S(`$S = \\frac{${a} + ${b}}{2}\\cdot ${h} = ${fmt(v)}$`)
              : S(`$r = \\frac{h}{2} = ${fmt(v)}$`),
          ],
          [
            T(
              `Aylanaga tashqi chizilgan to'rtburchakda qarama-qarshi tomonlar yig'indilari teng: $2c = ${a} + ${b}$ ($c$ — yon tomon).`,
              `В описанном четырёхугольнике суммы противоположных сторон равны: $2c = ${a} + ${b}$ ($c$ — боковая сторона).`,
              `In a quadrilateral circumscribed about a circle opposite sides have equal sums: $2c = ${a} + ${b}$ ($c$ is the leg).`,
            ),
            S(
              `$c = ${fmt((a + b) / 2)}$, $h = \\sqrt{c^2 - \\left(\\frac{${a} - ${b}}{2}\\right)^2}$`,
            ),
            area
              ? S('$S = \\frac{a + b}{2}\\cdot h$')
              : T(
                  'Aylana diametri trapetsiya balandligiga teng.',
                  'Диаметр окружности равен высоте трапеции.',
                  'The diameter equals the height of the trapezoid.',
                ),
          ],
          area
            ? `(${a} + ${b})/2*sqrt(((${a} + ${b})/2)**2 - ((${a} - ${b})/2)**2)`
            : `sqrt(((${a} + ${b})/2)**2 - ((${a} - ${b})/2)**2)/2`,
        );
      }
      const AB = r.int(5, 20);
      const AC = r.int(5, 20);
      const BC = r.int(Math.abs(AB - AC) + 1, AB + AC - 1);
      const v = (AB + AC - BC) / 2;
      return num(
        T(
          `$ABC$ uchburchakda $AB = ${AB}$, $AC = ${AC}$, $BC = ${BC}$. Ichki chizilgan aylana $AB$ tomonga $K$ nuqtada urinadi. $AK$ ni toping.`,
          `В треугольнике $ABC$ $AB = ${AB}$, $AC = ${AC}$, $BC = ${BC}$. Вписанная окружность касается стороны $AB$ в точке $K$. Найдите $AK$.`,
          `In triangle $ABC$, $AB = ${AB}$, $AC = ${AC}$, $BC = ${BC}$. The incircle touches $AB$ at $K$. Find $AK$.`,
        ),
        v,
        [
          T(
            'Urinma kesmalarni $AK = x$, $BK = y$, $CM = z$ deb belgilaymiz: $x + y = AB$, $x + z = AC$, $y + z = BC$.',
            'Обозначим отрезки касательных $AK = x$, $BK = y$, $CM = z$: $x + y = AB$, $x + z = AC$, $y + z = BC$.',
            'Let the tangent lengths be $AK = x$, $BK = y$, $CM = z$: $x + y = AB$, $x + z = AC$, $y + z = BC$.',
          ),
          S(`$x = \\frac{AB + AC - BC}{2} = \\frac{${AB} + ${AC} - ${BC}}{2} = ${fmt(v)}$`),
        ],
        [
          T(
            "Bir uchdan o'tkazilgan ikki urinma kesmasi teng: $AK = x$, $BK = y$, uchinchi uchdan $z$ deb belgilang.",
            'Два отрезка касательных из одной вершины равны: обозначьте $AK = x$, $BK = y$, от третьей вершины — $z$.',
            'The two tangent segments from one vertex are equal: call them $AK = x$, $BK = y$ and $z$ from the third vertex.',
          ),
          S(`$x + y = ${AB}$, $x + z = ${AC}$, $y + z = ${BC}$`),
          T(
            `Birinchi ikkitasini qo'shib, uchinchisini ayiring: $2x = ${AB} + ${AC} - ${BC}$.`,
            `Сложите первые два и вычтите третье: $2x = ${AB} + ${AC} - ${BC}$.`,
            `Add the first two and subtract the third: $2x = ${AB} + ${AC} - ${BC}$.`,
          ),
        ],
        `(${AB} + ${AC} - ${BC})/2`,
      );
    },
  },
};

export const ext7_8Skills: SkillDef[] = [
  frequency,
  isosceles,
  constructions,
  functionConcept,
  directVariation,
  powerProps,
  rootProps,
  reducibleEq,
  thales,
  numericIneq,
  ineqSystems,
  circleAngles,
  inscribedCircles,
];
