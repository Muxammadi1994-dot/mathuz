import { DATA_EXTRA } from './bank-data';
import { withExtra } from './kit';
import { choice, m, numeric } from '../gen/helpers';
import { L, fmt, frac, fracPlain, steps, pN, cv } from '../gen/text';
import type { SkillDef } from '../gen/types';
import type { Localized } from '../schema';

export const ratios: SkillDef = {
  id: 'sat-psda-ratios',
  title: L(
    "Nisbat, tezlik va o'lchov birliklari",
    'Отношения, скорости и единицы измерения',
    'Ratios, rates, proportions and units',
  ),
  theory: L(
    'Proporsiya: $\\frac{a}{b}=\\frac{c}{d} \\Rightarrow ad=bc$. Tezlik = masofa / vaqt. Birliklarni o\'tkazishda kasr ko\'paytuvchilardan foydalaning: $1\\ \\text{m/s}=\\frac{3600}{1000}\\ \\text{km/soat}=3.6\\ \\text{km/soat}$. $a:b$ nisbatda jami $(a+b)$ ta "ulush" bor.',
    'Пропорция: $\\frac{a}{b}=\\frac{c}{d} \\Rightarrow ad=bc$. Скорость = расстояние / время. При переводе единиц используйте дроби-множители: $1\\ \\text{м/с}=3.6\\ \\text{км/ч}$. В отношении $a:b$ всего $(a+b)$ «частей».',
    'Proportion: $\\frac{a}{b}=\\frac{c}{d} \\Rightarrow ad=bc$. Rate = distance / time. Convert units with conversion factors: $1\\ \\text{m/s}=3.6\\ \\text{km/h}$. A ratio $a:b$ has $(a+b)$ equal "parts" in total.',
  ),
  templates: {
    easy: (r) => {
      const v = r.int(4, 18) * 5;
      const t1 = r.int(2, 5);
      let t2 = r.int(2, 9);
      if (t2 === t1) t2 += 1;
      return numeric(
        L(
          `Avtomobil ${t1} soatda ${v * t1} km yo'l bosdi. Shu tezlikda ${t2} soatda necha km yuradi?`,
          `Автомобиль проехал ${v * t1} км за ${t1} ч. Сколько км он проедет за ${t2} ч с той же скоростью?`,
          `A car travels ${v * t1} km in ${t1} hours. At the same rate, how many km will it travel in ${t2} hours?`,
        ),
        v * t2,
        steps(
          L(
            `Tezlik: ${m(`${v * t1} \\div ${t1} = ${v}`)} km/soat`,
            `Скорость: ${m(`${v * t1} \\div ${t1} = ${v}`)} км/ч`,
            `Rate: ${m(`${v * t1} \\div ${t1} = ${v}`)} km/h`,
          ),
          L(
            `${m(`${v}\\cdot ${t2} = ${v * t2}`)} km`,
            `${m(`${v}\\cdot ${t2} = ${v * t2}`)} км`,
            `${m(`${v}\\cdot ${t2} = ${v * t2}`)} km`,
          ),
        ),
        [
          L('1 soatda necha km yuradi?', 'Сколько км за 1 час?', 'How far does it go in 1 hour?'),
          L(
            `Tezlik = masofa ÷ vaqt = ${m(`${v * t1} \\div ${t1}`)}.`,
            `Скорость = расстояние ÷ время = ${m(`${v * t1} \\div ${t1}`)}.`,
            `Rate = distance ÷ time = ${m(`${v * t1} \\div ${t1}`)}.`,
          ),
          L(
            `Tezlikni ${m(t2)} ga ko'paytiring.`,
            `Умножьте скорость на ${m(t2)}.`,
            `Multiply the rate by ${m(t2)}.`,
          ),
        ],
        { verify: `Rational(${v * t1}, ${t1})*${t2}` },
      );
    },
    medium: (r) => {
      const v = r.int(2, 12) * 5;
      return numeric(
        L(
          `Poyezd ${v} m/s tezlikda harakatlanmoqda. Bu necha km/soat?`,
          `Поезд едет со скоростью ${v} м/с. Сколько это км/ч?`,
          `A train moves at ${v} meters per second. What is this speed in kilometers per hour?`,
        ),
        v * 3.6,
        steps(
          L(
            `1 soatda ${m(`${v}\\cdot 3600 = ${v * 3600}`)} m`,
            `За 1 час ${m(`${v}\\cdot 3600 = ${v * 3600}`)} м`,
            `In one hour: ${m(`${v}\\cdot 3600 = ${v * 3600}`)} m`,
          ),
          L(
            `${m(`${v * 3600} \\div 1000 = ${fmt(v * 3.6)}`)} km/soat`,
            `${m(`${v * 3600} \\div 1000 = ${fmt(v * 3.6)}`)} км/ч`,
            `${m(`${v * 3600} \\div 1000 = ${fmt(v * 3.6)}`)} km/h`,
          ),
        ),
        [
          L(
            `Poyezd har sekundda ${v} m yuradi; 1 soatda $3600$ sekund bor — avval 1 soatdagi masofani metrda toping.`,
            `Поезд проезжает ${v} м каждую секунду; в часе $3600$ секунд — сначала найдите путь за час в метрах.`,
            `The train covers ${v} m every second, and an hour has $3600$ seconds — first find the distance per hour in meters.`,
          ),
          L(
            `1 soatda: ${m(`${v}\\cdot 3600`)} m.`,
            `За 1 час: ${m(`${v}\\cdot 3600`)} м.`,
            `In one hour: ${m(`${v}\\cdot 3600`)} m.`,
          ),
          L(
            `${m(v * 3600)} m ni kilometrga o'tkazing: ${m(1000)} ga bo'ling.`,
            `Переведите ${m(v * 3600)} м в километры: разделите на ${m(1000)}.`,
            `Convert ${m(v * 3600)} m to kilometers: divide by ${m(1000)}.`,
          ),
        ],
        { verify: `${v}*3600/1000` },
      );
    },
    hard: (r) => {
      const a = r.int(2, 5);
      const b = a + r.int(1, 4);
      const u = r.int(3, 12);
      const diff = (b - a) * u;
      return numeric(
        L(
          `Sinfdagi o'g'il va qiz bolalar nisbati ${m(`${a}:${b}`)}. Qizlar o'g'il bolalardan ${diff} ta ko'p. Sinfda jami nechta o'quvchi bor?`,
          `Отношение мальчиков к девочкам в классе ${m(`${a}:${b}`)}. Девочек на ${diff} больше, чем мальчиков. Сколько всего учеников в классе?`,
          `The ratio of boys to girls in a class is ${m(`${a}:${b}`)}. There are ${diff} more girls than boys. How many students are in the class?`,
        ),
        (a + b) * u,
        steps(
          L(
            `Bir ulush: ${m(`${diff} \\div (${b} - ${a}) = ${u}`)}`,
            `Одна часть: ${m(`${diff} \\div (${b} - ${a}) = ${u}`)}`,
            `One part: ${m(`${diff} \\div (${b} - ${a}) = ${u}`)}`,
          ),
          L(
            `Jami: ${m(`(${a} + ${b})\\cdot ${u} = ${(a + b) * u}`)}`,
            `Всего: ${m(`(${a} + ${b})\\cdot ${u} = ${(a + b) * u}`)}`,
            `Total: ${m(`(${a} + ${b})\\cdot ${u} = ${(a + b) * u}`)}`,
          ),
        ),
        [
          L(
            `O'g'il bolalar ${m(`${cv(a, 'k')}`)}, qizlar ${m(`${cv(b, 'k')}`)} deb oling.`,
            `Пусть мальчиков ${m(`${cv(a, 'k')}`)}, девочек ${m(`${cv(b, 'k')}`)}.`,
            `Let the boys be ${m(`${cv(a, 'k')}`)} and the girls ${m(`${cv(b, 'k')}`)}.`,
          ),
          L(
            `Farq ${m(`${cv(b - a, 'k')} = ${diff}`)}.`,
            `Разность ${m(`${cv(b - a, 'k')} = ${diff}`)}.`,
            `The difference is ${m(`${cv(b - a, 'k')} = ${diff}`)}.`,
          ),
          L(
            `${m(`k = ${u}`)}; jami ${m(`${cv(a + b, 'k')}`)}.`,
            `${m(`k = ${u}`)}; всего ${m(`${cv(a + b, 'k')}`)}.`,
            `${m(`k = ${u}`)}; the total is ${m(`${cv(a + b, 'k')}`)}.`,
          ),
        ],
        { verify: `(${a}+${b})*${diff}/(${b}-${a})` },
      );
    },
  },
};

export const percentages: SkillDef = {
  id: 'sat-psda-percent',
  title: L('Foizlar', 'Проценты', 'Percentages'),
  theory: L(
    "$p\\%$ — bu $\\frac{p}{100}$. $N$ ning $p\\%$ i: $\\frac{p}{100}N$. $p\\%$ ga oshirish — $(1+\\frac{p}{100})$ ga, kamaytirish — $(1-\\frac{p}{100})$ ga ko'paytirish. Ketma-ket o'zgarishlar ko'paytiriladi, qo'shilmaydi.",
    '$p\\%$ — это $\\frac{p}{100}$. $p\\%$ от $N$: $\\frac{p}{100}N$. Увеличение на $p\\%$ — умножение на $(1+\\frac{p}{100})$, уменьшение — на $(1-\\frac{p}{100})$. Последовательные изменения перемножаются, а не складываются.',
    '$p\\%$ means $\\frac{p}{100}$. $p\\%$ of $N$ is $\\frac{p}{100}N$. Increasing by $p\\%$ multiplies by $(1+\\frac{p}{100})$; decreasing multiplies by $(1-\\frac{p}{100})$. Successive changes multiply — they do not add.',
  ),
  templates: {
    easy: (r) => {
      const p = r.int(1, 19) * 5;
      const n = r.int(2, 30) * 20;
      const v = (p * n) / 100;
      return numeric(
        L(
          `${m(n)} ning ${m(`${p}\\%`)} i nechaga teng?`,
          `Чему равны ${m(`${p}\\%`)} от ${m(n)}?`,
          `What is ${m(`${p}\\%`)} of ${m(n)}?`,
        ),
        v,
        steps(
          L(
            `${m(`\\frac{${p}}{100}\\cdot ${n} = ${fmt(v)}`)}`,
            `${m(`\\frac{${p}}{100}\\cdot ${n} = ${fmt(v)}`)}`,
            `${m(`\\frac{${p}}{100}\\cdot ${n} = ${fmt(v)}`)}`,
          ),
        ),
        [
          L(
            "Foizni kasr ko'rinishida yozing.",
            'Запишите процент дробью.',
            'Write the percent as a fraction.',
          ),
          L(
            `${m(`${p}\\% = \\frac{${p}}{100}`)}.`,
            `${m(`${p}\\% = \\frac{${p}}{100}`)}.`,
            `${m(`${p}\\% = \\frac{${p}}{100}`)}.`,
          ),
          L(
            `${m(`\\frac{${p}}{100}\\cdot ${n}`)} ni hisoblang.`,
            `Вычислите ${m(`\\frac{${p}}{100}\\cdot ${n}`)}.`,
            `Compute ${m(`\\frac{${p}}{100}\\cdot ${n}`)}.`,
          ),
        ],
        { verify: `Rational(${p}, 100)*${n}` },
      );
    },
    medium: (r) => {
      const price = r.int(2, 20) * 10000;
      const p = r.pick([10, 20, 25, 30, 40, 50]);
      let q = r.pick([10, 20, 25, 30, 40, 50]);
      if (q === p) q = q === 10 ? 20 : 10;
      const v = (price * (100 + p) * (100 - q)) / 10000;
      return numeric(
        L(
          `Mahsulot narxi ${price} so'm edi. Narx avval ${m(`${p}\\%`)} ga oshirildi, keyin yangi narx ${m(`${q}\\%`)} ga kamaytirildi. Yakuniy narx necha so'm?`,
          `Товар стоил ${price} сумов. Цену сначала повысили на ${m(`${p}\\%`)}, затем новую цену снизили на ${m(`${q}\\%`)}. Какова итоговая цена в сумах?`,
          `An item cost ${price} sum. The price was increased by ${m(`${p}\\%`)}, and then the new price was decreased by ${m(`${q}\\%`)}. What is the final price, in sum?`,
        ),
        v,
        steps(
          L(
            `${m(`${price}\\cdot ${fmt((100 + p) / 100)} = ${fmt((price * (100 + p)) / 100)}`)}`,
            `${m(`${price}\\cdot ${fmt((100 + p) / 100)} = ${fmt((price * (100 + p)) / 100)}`)}`,
            `${m(`${price}\\cdot ${fmt((100 + p) / 100)} = ${fmt((price * (100 + p)) / 100)}`)}`,
          ),
          L(
            `${m(`${fmt((price * (100 + p)) / 100)}\\cdot ${fmt((100 - q) / 100)} = ${fmt(v)}`)}`,
            `${m(`${fmt((price * (100 + p)) / 100)}\\cdot ${fmt((100 - q) / 100)} = ${fmt(v)}`)}`,
            `${m(`${fmt((price * (100 + p)) / 100)}\\cdot ${fmt((100 - q) / 100)} = ${fmt(v)}`)}`,
          ),
        ),
        [
          L(
            "Foizlarni shunchaki qo'shib-ayirish mumkinmi?",
            'Можно ли просто сложить и вычесть проценты?',
            'Can you simply add and subtract the percents?',
          ),
          L(
            `Oshirish: ${m(`\\times ${fmt((100 + p) / 100)}`)}; kamaytirish: ${m(`\\times ${fmt((100 - q) / 100)}`)}.`,
            `Повышение: ${m(`\\times ${fmt((100 + p) / 100)}`)}; снижение: ${m(`\\times ${fmt((100 - q) / 100)}`)}.`,
            `Increase: ${m(`\\times ${fmt((100 + p) / 100)}`)}; decrease: ${m(`\\times ${fmt((100 - q) / 100)}`)}.`,
          ),
          L(
            "Ikkala ko'paytuvchini ketma-ket qo'llang.",
            'Примените оба множителя по очереди.',
            'Apply both multipliers in turn.',
          ),
        ],
        { verify: `${price}*Rational(${100 + p},100)*Rational(${100 - q},100)` },
      );
    },
    hard: (r) => {
      const orig = r.int(3, 40) * 20000;
      const p = r.pick([10, 15, 20, 25, 30, 40]);
      const sale = (orig * (100 - p)) / 100;
      return numeric(
        L(
          `Chegirmada ${m(`${p}\\%`)} arzonlashtirilgan kurtka ${fmt(sale)} so'm turadi. Kurtkaning dastlabki narxi necha so'm edi?`,
          `Куртка со скидкой ${m(`${p}\\%`)} стоит ${fmt(sale)} сумов. Какова была первоначальная цена в сумах?`,
          `After a ${m(`${p}\\%`)} discount, a jacket costs ${fmt(sale)} sum. What was the original price, in sum?`,
        ),
        orig,
        steps(
          L(
            `${m(`${cv(fmt((100 - p) / 100), 'x')} = ${fmt(sale)}`)}`,
            `${m(`${cv(fmt((100 - p) / 100), 'x')} = ${fmt(sale)}`)}`,
            `${m(`${cv(fmt((100 - p) / 100), 'x')} = ${fmt(sale)}`)}`,
          ),
          L(
            `${m(`x = ${fmt(sale)} \\div ${fmt((100 - p) / 100)} = ${orig}`)}`,
            `${m(`x = ${fmt(sale)} \\div ${fmt((100 - p) / 100)} = ${orig}`)}`,
            `${m(`x = ${fmt(sale)} \\div ${fmt((100 - p) / 100)} = ${orig}`)}`,
          ),
        ),
        [
          L(
            `Chegirmadan keyingi narx dastlabki narxning necha foizi?`,
            `Сколько процентов от исходной цены составляет цена со скидкой?`,
            `The sale price is what percent of the original price?`,
          ),
          L(
            `${m(`${100 - p}\\%`)}. Tenglama tuzing: ${m(`${cv(fmt((100 - p) / 100), 'x')} = ${fmt(sale)}`)}.`,
            `${m(`${100 - p}\\%`)}. Составьте уравнение: ${m(`${cv(fmt((100 - p) / 100), 'x')} = ${fmt(sale)}`)}.`,
            `${m(`${100 - p}\\%`)}. Set up ${m(`${cv(fmt((100 - p) / 100), 'x')} = ${fmt(sale)}`)}.`,
          ),
          L(
            `${m(fmt((100 - p) / 100))} ga bo'ling — ${m(p)}% ni qo'shib qo'ymang!`,
            `Разделите на ${m(fmt((100 - p) / 100))} — не прибавляйте ${m(p)}%!`,
            `Divide by ${m(fmt((100 - p) / 100))} — don't just add ${m(p)}% back!`,
          ),
        ],
        { verify: `${sale}/Rational(${100 - p},100)` },
      );
    },
  },
};

export const oneVarData: SkillDef = {
  id: 'sat-psda-one-var',
  title: L(
    "Bir o'zgaruvchili ma'lumotlar: o'rta qiymat va tarqoqlik",
    'Одномерные данные: среднее и разброс',
    'One-variable data: center and spread',
  ),
  theory: L(
    "O'rta arifmetik = yig'indi / soni. Mediana — tartiblangan ro'yxatning o'rtadagi qiymati (juft sonda — ikki o'rtadagisining o'rtachasi). Yig'indi = o'rtacha × soni — bu yo'qolgan qiymatni topishda qulay. Ekstremal qiymat o'rta arifmetikka medianaga qaraganda kuchliroq ta'sir qiladi.",
    'Среднее = сумма / количество. Медиана — середина упорядоченного списка (при чётном числе — среднее двух центральных). Сумма = среднее × количество — удобно для поиска пропущенного значения. Выброс сильнее влияет на среднее, чем на медиану.',
    'Mean = sum / count. The median is the middle value of the sorted list (average of the two middle values for an even count). Sum = mean × count — handy for finding a missing value. Outliers affect the mean far more than the median.',
  ),
  templates: {
    easy: (r) => {
      const mean = r.int(10, 60);
      const vals = [r.int(-8, 8), r.int(-8, 8), r.int(-8, 8), r.int(-8, 8)];
      const last = -vals.reduce((a, b) => a + b, 0);
      const list = [...vals, last].map((d) => mean + d);
      const addList = list
        .map((v, i) => (i === 0 ? String(v) : v < 0 ? `- ${-v}` : `+ ${v}`))
        .join(' ');
      return numeric(
        L(
          `${m(list.join(',\\ '))} sonlarning o'rta arifmetigini toping.`,
          `Найдите среднее арифметическое чисел ${m(list.join(',\\ '))}.`,
          `What is the mean of the data set ${m(list.join(',\\ '))}?`,
        ),
        mean,
        steps(
          L(
            `Yig'indi: ${m(list.reduce((a, b) => a + b, 0))}`,
            `Сумма: ${m(list.reduce((a, b) => a + b, 0))}`,
            `Sum: ${m(list.reduce((a, b) => a + b, 0))}`,
          ),
          L(
            `${m(`${list.reduce((a, b) => a + b, 0)} \\div 5 = ${mean}`)}`,
            `${m(`${list.reduce((a, b) => a + b, 0)} \\div 5 = ${mean}`)}`,
            `${m(`${list.reduce((a, b) => a + b, 0)} \\div 5 = ${mean}`)}`,
          ),
        ),
        [
          L(
            `O'rta arifmetik = yig'indi ÷ sonlar soni; bu yerda ${m(5)} ta son.`,
            `Среднее = сумма ÷ количество; здесь ${m(5)} чисел.`,
            `Mean = sum ÷ count; here there are ${m(5)} values.`,
          ),
          L(`Qo'shing: ${m(addList)}.`, `Сложите: ${m(addList)}.`, `Add them: ${m(addList)}.`),
          L(
            `Yig'indi ${m(list.reduce((a, b) => a + b, 0))}; uni ${m(5)} ga bo'ling.`,
            `Сумма ${m(list.reduce((a, b) => a + b, 0))}; разделите её на ${m(5)}.`,
            `The sum is ${m(list.reduce((a, b) => a + b, 0))}; divide it by ${m(5)}.`,
          ),
        ],
        { verify: `Rational(${list.join('+')}, 5)` },
      );
    },
    medium: (r) => {
      const list = Array.from({ length: 7 }, () => r.int(1, 40));
      const sorted = [...list].sort((a, b) => a - b);
      const med = sorted[3]!;
      return numeric(
        L(
          `${m(list.join(',\\ '))} ma'lumotlar to'plamining medianasini toping.`,
          `Найдите медиану набора данных ${m(list.join(',\\ '))}.`,
          `What is the median of the data set ${m(list.join(',\\ '))}?`,
        ),
        med,
        steps(
          L(
            `Tartiblaymiz: ${m(sorted.join(',\\ '))}`,
            `Упорядочиваем: ${m(sorted.join(',\\ '))}`,
            `Sort: ${m(sorted.join(',\\ '))}`,
          ),
          L(
            `7 ta sonning o'rtasi — 4-son: ${m(med)}`,
            `Середина из 7 чисел — 4-е: ${m(med)}`,
            `The middle of 7 values is the 4th: ${m(med)}`,
          ),
        ),
        [
          L(
            `Mediana — tartiblangan ro'yxatning o'rtasi: ${m(7)} ta sonni o'sish tartibida yozing, 4-o'rindagisi kerak.`,
            `Медиана — середина упорядоченного списка: расположите ${m(7)} чисел по возрастанию, нужно 4-е.`,
            `The median is the middle of the sorted list: sort the ${m(7)} values and take the 4th.`,
          ),
          L(
            `Eng kichik uchtasi: ${m(sorted.slice(0, 3).join(',\\ '))}; eng katta uchtasi: ${m(sorted.slice(4).join(',\\ '))}.`,
            `Три наименьших: ${m(sorted.slice(0, 3).join(',\\ '))}; три наибольших: ${m(sorted.slice(4).join(',\\ '))}.`,
            `The three smallest are ${m(sorted.slice(0, 3).join(',\\ '))}; the three largest are ${m(sorted.slice(4).join(',\\ '))}.`,
          ),
          L(
            `Mediana — ${m(sorted[2]!)} va ${m(sorted[4]!)} orasida qolgan son.`,
            `Медиана — число, оставшееся между ${m(sorted[2]!)} и ${m(sorted[4]!)}.`,
            `The median is the value left between ${m(sorted[2]!)} and ${m(sorted[4]!)}.`,
          ),
        ],
        { verify: `median([${list.join(',')}])` },
      );
    },
    hard: (r) => {
      const m1 = r.int(12, 30);
      const total = 6 * m1;
      let m2 = 0;
      let removed = 0;
      do {
        m2 = r.int(m1 - 8, m1 + 3);
        removed = total - 5 * m2;
      } while (removed < 1 || removed > 80);
      const rest = 5 * m2;
      return numeric(
        L(
          `6 ta sonning o'rta arifmetigi ${m(m1)}. Ulardan bittasi olib tashlangach, qolgan 5 tasining o'rtachasi ${m(m2)} bo'ldi. Olib tashlangan son qaysi?`,
          `Среднее 6 чисел равно ${m(m1)}. После удаления одного числа среднее оставшихся 5 стало ${m(m2)}. Какое число удалили?`,
          `The mean of 6 numbers is ${m(m1)}. When one number is removed, the mean of the remaining 5 numbers is ${m(m2)}. What number was removed?`,
        ),
        removed,
        steps(
          L(
            `Dastlabki yig'indi: ${m(`6\\cdot ${m1} = ${total}`)}`,
            `Исходная сумма: ${m(`6\\cdot ${m1} = ${total}`)}`,
            `Original sum: ${m(`6\\cdot ${m1} = ${total}`)}`,
          ),
          L(
            `Qolgan yig'indi: ${m(`5\\cdot ${m2} = ${rest}`)}`,
            `Оставшаяся сумма: ${m(`5\\cdot ${m2} = ${rest}`)}`,
            `Remaining sum: ${m(`5\\cdot ${m2} = ${rest}`)}`,
          ),
          L(
            `${m(`${total} - ${rest} = ${removed}`)}`,
            `${m(`${total} - ${rest} = ${removed}`)}`,
            `${m(`${total} - ${rest} = ${removed}`)}`,
          ),
        ),
        [
          L(
            "O'rtacha va soni ma'lum bo'lsa, yig'indini qanday topasiz?",
            'Как найти сумму, зная среднее и количество?',
            'If you know the mean and the count, how do you get the sum?',
          ),
          L(
            `Yig'indi = o'rtacha × soni. Avval 6 ta sonning yig'indisi: ${m(total)}.`,
            `Сумма = среднее × количество. Сумма 6 чисел: ${m(total)}.`,
            `Sum = mean × count. The 6 numbers sum to ${m(total)}.`,
          ),
          L(
            `5 tasining yig'indisi ${m(rest)}. Farqini toping.`,
            `Сумма 5 чисел ${m(rest)}. Найдите разность.`,
            `The 5 numbers sum to ${m(rest)}. Find the difference.`,
          ),
        ],
        { verify: `6*${m1} - 5*${m2}` },
      );
    },
  },
};

const plantCtx = [
  {
    what: L("o'simlik balandligi (sm)", 'высота растения (см)', 'plant height (cm)'),
    x: L('hafta', 'недели', 'weeks'),
    unit: L('sm', 'см', 'cm'),
  },
  {
    what: L("jamg'arma (ming so'm)", 'накопления (тыс. сумов)', 'savings (thousand sum)'),
    x: L('oy', 'месяцы', 'months'),
    unit: L("ming so'm", 'тыс. сумов', 'thousand sum'),
  },
  {
    what: L('suv sathi (sm)', 'уровень воды (см)', 'water level (cm)'),
    x: L('soat', 'часы', 'hours'),
    unit: L('sm', 'см', 'cm'),
  },
];

export const twoVarData: SkillDef = {
  id: 'sat-psda-two-var',
  title: L(
    "Ikki o'zgaruvchili ma'lumotlar va modellar",
    'Двумерные данные и модели',
    'Two-variable data: models and scatterplots',
  ),
  theory: L(
    "Eng yaxshi moslik chizig'i $y=a+bx$: $b$ — $x$ bir birlikka oshganda $y$ ning taxminiy o'zgarishi, $a$ — $x=0$ dagi taxminiy qiymat. Ma'lumotlar teng oraliqda bir xil songa oshsa — chiziqli, bir xil songa ko'paysa — ko'rsatkichli model.",
    'Линия наилучшего соответствия $y=a+bx$: $b$ — примерное изменение $y$ при увеличении $x$ на 1, $a$ — примерное значение при $x=0$. Если данные за равные промежутки растут на одно и то же число — линейная модель, если умножаются на одно число — показательная.',
    'For a line of best fit $y=a+bx$, $b$ is the estimated change in $y$ per 1-unit increase in $x$ and $a$ is the estimated value at $x=0$. Equal differences over equal intervals mean a linear model; equal ratios mean an exponential model.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(5, 40);
      const b = r.int(11, 49) / 10;
      const k = r.int(2, 12);
      const v = a + b * k;
      return numeric(
        L(
          `Eng yaxshi moslik chizig'i ${m(`y = ${a} + ${cv(fmt(b), 'x')}`)}. ${m(`x = ${k}`)} da $y$ ning taxminiy qiymati qancha?`,
          `Линия наилучшего соответствия: ${m(`y = ${a} + ${cv(fmt(b), 'x')}`)}. Каково предсказанное значение $y$ при ${m(`x = ${k}`)}?`,
          `A line of best fit is ${m(`y = ${a} + ${cv(fmt(b), 'x')}`)}. What is the predicted value of $y$ when ${m(`x = ${k}`)}?`,
        ),
        v,
        steps(
          L(
            `${m(`${a} + ${fmt(b)}\\cdot ${k} = ${fmt(v)}`)}`,
            `${m(`${a} + ${fmt(b)}\\cdot ${k} = ${fmt(v)}`)}`,
            `${m(`${a} + ${fmt(b)}\\cdot ${k} = ${fmt(v)}`)}`,
          ),
        ),
        [
          L(
            "Taxmin qilish uchun $x$ ni modelga qo'ying.",
            'Подставьте $x$ в модель.',
            'Substitute $x$ into the model.',
          ),
          L(
            `${m(`${fmt(b)}\\cdot ${k} = ${fmt(b * k)}`)}.`,
            `${m(`${fmt(b)}\\cdot ${k} = ${fmt(b * k)}`)}.`,
            `${m(`${fmt(b)}\\cdot ${k} = ${fmt(b * k)}`)}.`,
          ),
          L(`${m(a)} ni qo'shing.`, `Прибавьте ${m(a)}.`, `Add ${m(a)}.`),
        ],
        { verify: `${a} + Rational(${Math.round(b * 10)}, 10)*${k}` },
      );
    },
    medium: (r) => {
      const c = r.pick(plantCtx);
      const a = r.int(5, 30);
      const b = r.int(11, 49) / 10;
      const L2 = (f: (l: 'uz' | 'ru' | 'en') => string): Localized => ({
        uz: f('uz'),
        ru: f('ru'),
        en: f('en'),
      });
      const correct = L2(
        (l) =>
          ({
            uz: `Har ${c.x.uz} sayin ${c.what.uz} taxminan ${fmt(b)} ${c.unit.uz} ga oshadi.`,
            ru: `За каждую единицу ${pN(c.x.ru)} ${c.what.ru} увеличивается примерно на ${fmt(b)} ${c.unit.ru}.`,
            en: `For each additional unit of ${c.x.en}, the ${c.what.en} increases by about ${fmt(b)} ${c.unit.en}.`,
          })[l],
      );
      const d1 = L2(
        (l) =>
          ({
            uz: `Boshlang'ich qiymat ${fmt(b)} ${c.unit.uz}.`,
            ru: `Начальное значение равно ${fmt(b)} ${c.unit.ru}.`,
            en: `The initial value is ${fmt(b)} ${c.unit.en}.`,
          })[l],
      );
      const d2 = L2(
        (l) =>
          ({
            uz: `Har ${c.x.uz} sayin ${c.what.uz} taxminan ${a} ${c.unit.uz} ga oshadi.`,
            ru: `За каждую единицу ${pN(c.x.ru)} ${c.what.ru} увеличивается примерно на ${a} ${c.unit.ru}.`,
            en: `For each additional unit of ${c.x.en}, the ${c.what.en} increases by about ${a} ${c.unit.en}.`,
          })[l],
      );
      const d3 = L2(
        (l) =>
          ({
            uz: `${c.what.uz} har ${c.x.uz} sayin ${fmt(b)} marta ortadi.`,
            ru: `${c.what.ru} каждый раз умножается на ${fmt(b)}.`,
            en: `The ${c.what.en} is multiplied by ${fmt(b)} for each unit of ${c.x.en}.`,
          })[l],
      );
      const q = choice(
        L(
          `${m(`y = ${a} + ${cv(fmt(b), 'x')}`)} modeli ${c.what.uz} ni $x$ ${pN(c.x.uz)} ga bog'laydi. ${m(fmt(b))} ning ma'nosi nima?`,
          `Модель ${m(`y = ${a} + ${cv(fmt(b), 'x')}`)} связывает ${c.what.ru} с $x$ ${pN(c.x.ru)}. Что означает число ${m(fmt(b))}?`,
          `The model ${m(`y = ${a} + ${cv(fmt(b), 'x')}`)} estimates the ${c.what.en} after $x$ ${c.x.en}. What is the best interpretation of ${m(fmt(b))}?`,
        ),
        'c',
        ['d1', 'd2', 'd3'],
        steps(
          L(
            `${m(fmt(b))} — $x$ oldidagi koeffitsiyent, ya'ni burchak koeffitsiyenti.`,
            `${m(fmt(b))} — коэффициент при $x$, то есть угловой коэффициент.`,
            `${m(fmt(b))} is the coefficient of $x$ — the slope.`,
          ),
          L(
            "Burchak koeffitsiyenti — $x$ 1 ga oshganda $y$ ning o'zgarishi.",
            'Угловой коэффициент — изменение $y$ при увеличении $x$ на 1.',
            'Slope = change in $y$ per 1-unit increase in $x$.',
          ),
        ),
        [
          L(
            `${m(fmt(b))} formulada qaysi o'rinda turibdi?`,
            `Где в формуле стоит ${m(fmt(b))}?`,
            `Where does ${m(fmt(b))} appear in the equation?`,
          ),
          L(
            '$x$ oldidagi son — burchak koeffitsiyenti.',
            'Число при $x$ — угловой коэффициент.',
            'The number multiplying $x$ is the slope.',
          ),
          L(
            "Burchak koeffitsiyenti qo'shiluvchi o'zgarishni bildiradi, ko'paytiruvchini emas.",
            'Угловой коэффициент — прибавка, а не множитель.',
            'Slope is an additive change, not a multiplier.',
          ),
        ],
      );
      // Map placeholder option keys to localized text: options are language-neutral ids rendered per locale.
      const map: Record<string, Localized> = { c: correct, d1, d2, d3 };
      return {
        ...q,
        options: q.options!.map((o) => JSON.stringify(map[o])),
        answer: JSON.stringify(correct),
      };
    },
    hard: (r) => {
      const kind = r.pick(['lin', 'exp'] as const);
      const start = r.int(2, 9) * (kind === 'exp' ? 10 : 5);
      const step = kind === 'exp' ? r.pick([2, 3]) : r.int(3, 15);
      const ys = [0, 1, 2, 3].map((i) => (kind === 'exp' ? start * step ** i : start + step * i));
      const table = `\\begin{array}{c|cccc} x & 0 & 1 & 2 & 3 \\\\ \\hline y & ${ys.join(' & ')} \\end{array}`;
      const linear = L("Chiziqli o'suvchi", 'Линейная, возрастающая', 'Increasing linear');
      const exp = L(
        "Ko'rsatkichli o'suvchi",
        'Показательная, возрастающая',
        'Increasing exponential',
      );
      const linDec = L('Chiziqli kamayuvchi', 'Линейная, убывающая', 'Decreasing linear');
      const expDec = L(
        "Ko'rsatkichli kamayuvchi",
        'Показательная, убывающая',
        'Decreasing exponential',
      );
      const correct = kind === 'exp' ? exp : linear;
      const others = [linear, exp, linDec, expDec].filter((o) => o !== correct);
      const q = choice(
        L(
          `Jadvaldagi ma'lumotlarga qaysi model eng mos? ${m(table)}`,
          `Какая модель лучше всего описывает данные таблицы? ${m(table)}`,
          `Which type of model best fits the data in the table? ${m(table)}`,
        ),
        JSON.stringify(correct),
        others.map((o) => JSON.stringify(o)),
        steps(
          kind === 'exp'
            ? L(
                `Har qadamda $y$ ${m(step)} marta ortadi — nisbat o'zgarmas.`,
                `На каждом шаге $y$ умножается на ${m(step)} — отношение постоянно.`,
                `Each step multiplies $y$ by ${m(step)} — a constant ratio.`,
              )
            : L(
                `Har qadamda $y$ ${m(step)} ga ortadi — farq o'zgarmas.`,
                `На каждом шаге $y$ растёт на ${m(step)} — разность постоянна.`,
                `Each step adds ${m(step)} to $y$ — a constant difference.`,
              ),
          kind === 'exp'
            ? L(
                "Demak model ko'rsatkichli o'suvchi.",
                'Значит, модель показательная, возрастающая.',
                'So the model is increasing exponential.',
              )
            : L(
                "Demak model chiziqli o'suvchi.",
                'Значит, модель линейная, возрастающая.',
                'So the model is increasing linear.',
              ),
        ),
        [
          L(
            `Qo'shni $y$ qiymatlarini solishtiring: ${m(ys.join(' \\to '))}. Farqlar o'zgarmasmi yoki nisbatlarmi?`,
            `Сравните соседние значения $y$: ${m(ys.join(' \\to '))}. Постоянны разности или отношения?`,
            `Compare consecutive $y$ values: ${m(ys.join(' \\to '))}. Are the differences constant, or the ratios?`,
          ),
          L(
            `Farqlar: ${m(`${ys[1]! - ys[0]!},\\ ${ys[2]! - ys[1]!},\\ ${ys[3]! - ys[2]!}`)}; nisbatlar: ${m(`\\frac{${ys[1]}}{${ys[0]}},\\ \\frac{${ys[2]}}{${ys[1]}},\\ \\frac{${ys[3]}}{${ys[2]}}`)}.`,
            `Разности: ${m(`${ys[1]! - ys[0]!},\\ ${ys[2]! - ys[1]!},\\ ${ys[3]! - ys[2]!}`)}; отношения: ${m(`\\frac{${ys[1]}}{${ys[0]}},\\ \\frac{${ys[2]}}{${ys[1]}},\\ \\frac{${ys[3]}}{${ys[2]}}`)}.`,
            `Differences: ${m(`${ys[1]! - ys[0]!},\\ ${ys[2]! - ys[1]!},\\ ${ys[3]! - ys[2]!}`)}; ratios: ${m(`\\frac{${ys[1]}}{${ys[0]}},\\ \\frac{${ys[2]}}{${ys[1]}},\\ \\frac{${ys[3]}}{${ys[2]}}`)}.`,
          ),
          L(
            `${kind === 'exp' ? `Nisbat har safar ${m(step)}` : `Farq har safar ${m(step)}`}. O'zgarmas farq — chiziqli, o'zgarmas nisbat — ko'rsatkichli model; $y$ o'sadimi?`,
            `${kind === 'exp' ? `Отношение каждый раз ${m(step)}` : `Разность каждый раз ${m(step)}`}. Постоянная разность — линейная, постоянное отношение — показательная модель; растёт ли $y$?`,
            `${kind === 'exp' ? `The ratio is ${m(step)} each time` : `The difference is ${m(step)} each time`}. A constant difference means linear, a constant ratio exponential; is $y$ growing?`,
          ),
        ],
      );
      return q;
    },
  },
};

export const probability: SkillDef = {
  id: 'sat-psda-probability',
  title: L(
    'Ehtimollik va shartli ehtimollik',
    'Вероятность и условная вероятность',
    'Probability and conditional probability',
  ),
  theory: L(
    'Ehtimollik = qulay natijalar / barcha natijalar. Shartli ehtimollik $P(A\\mid B)$ — faqat $B$ guruhi ichida $A$ ulushi: $\\frac{n(A\\cap B)}{n(B)}$. Qaytarmasdan ketma-ket tanlashda ikkinchi tanlovda umumiy son bittaga kamayadi.',
    'Вероятность = благоприятные исходы / все исходы. Условная вероятность $P(A\\mid B)$ — доля $A$ только внутри группы $B$: $\\frac{n(A\\cap B)}{n(B)}$. При выборе без возвращения общее число во втором выборе уменьшается на 1.',
    'Probability = favorable outcomes / total outcomes. Conditional probability $P(A\\mid B)$ is the share of $A$ within group $B$ only: $\\frac{n(A\\cap B)}{n(B)}$. When drawing without replacement, the total drops by one on the second draw.',
  ),
  templates: {
    easy: (r) => {
      const red = r.int(2, 9);
      const blue = r.int(2, 9);
      const green = r.int(1, 8);
      const n = red + blue + green;
      return numeric(
        L(
          `Xaltada ${red} ta qizil, ${blue} ta ko'k va ${green} ta yashil shar bor. Tasodifan olingan shar qizil bo'lish ehtimoli qancha?`,
          `В мешке ${red} красных, ${blue} синих и ${green} зелёных шаров. Какова вероятность, что случайно вынутый шар красный?`,
          `A bag contains ${red} red, ${blue} blue and ${green} green marbles. If one marble is chosen at random, what is the probability that it is red?`,
        ),
        red / n,
        steps(
          L(`Jami: ${m(n)} ta shar`, `Всего: ${m(n)} шаров`, `Total: ${m(n)} marbles`),
          L(
            `${m(`P = ${frac(red, n)}`)}`,
            `${m(`P = ${frac(red, n)}`)}`,
            `${m(`P = ${frac(red, n)}`)}`,
          ),
        ),
        [
          L(
            'Jami nechta shar bor?',
            'Сколько всего шаров?',
            'How many marbles are there in total?',
          ),
          L(
            `Jami ${m(n)} ta, qizillari ${m(red)} ta.`,
            `Всего ${m(n)}, красных ${m(red)}.`,
            `${m(n)} in total, ${m(red)} red.`,
          ),
          L(
            "Qulay natijalarni barcha natijalarga bo'ling.",
            'Разделите благоприятные на все исходы.',
            'Divide favorable by total.',
          ),
        ],
        { answer: fracPlain(red, n), verify: `Rational(${red}, ${n})` },
      );
    },
    medium: (r) => {
      const a = r.int(5, 30); // A & yes
      const b = r.int(5, 30); // A & no
      const c = r.int(5, 30); // B & yes
      const d = r.int(5, 30); // B & no
      const table = (yes: string, no: string, g: string) =>
        m(
          `\\begin{array}{l|cc} & \\text{${yes}} & \\text{${no}} \\\\ \\hline \\text{9-${g}} & ${a} & ${b} \\\\ \\text{10-${g}} & ${c} & ${d} \\end{array}`,
        );
      return numeric(
        L(
          `So'rovnomada 9- va 10-sinf o'quvchilaridan matematika to'garagiga qatnashishi so'raldi. ${table('Ha', "Yo'q", 'sinf')} Tasodifiy tanlangan 10-sinf o'quvchisi "Ha" deb javob bergan bo'lish ehtimoli qancha?`,
          `Ученикам 9 и 10 классов задали вопрос, посещают ли они математический кружок. ${table('Да', 'Нет', 'й кл.')} Какова вероятность, что случайно выбранный ученик 10 класса ответил «Да»?`,
          `Students in grades 9 and 10 were asked whether they attend a math club. ${table('Yes', 'No', 'grade')} If a grade 10 student is chosen at random, what is the probability that the student answered "Yes"?`,
        ),
        c / (c + d),
        steps(
          L(
            `10-sinf o'quvchilari: ${m(`${c} + ${d} = ${c + d}`)}`,
            `Учеников 10 класса: ${m(`${c} + ${d} = ${c + d}`)}`,
            `Grade 10 students: ${m(`${c} + ${d} = ${c + d}`)}`,
          ),
          L(
            `${m(`P = ${frac(c, c + d)}`)}`,
            `${m(`P = ${frac(c, c + d)}`)}`,
            `${m(`P = ${frac(c, c + d)}`)}`,
          ),
        ),
        [
          L(
            'Qaysi guruh ichida tanlanmoqda?',
            'Внутри какой группы выбираем?',
            'Within which group is the choice made?',
          ),
          L(
            'Faqat 10-sinf qatorini ishlating.',
            'Используйте только строку 10 класса.',
            'Use only the grade 10 row.',
          ),
          L(
            `${m(c)} ni 10-sinf jami soniga bo'ling.`,
            `Разделите ${m(c)} на общее число в 10 классе.`,
            `Divide ${m(c)} by the grade 10 total.`,
          ),
        ],
        { answer: fracPlain(c, c + d), verify: `Rational(${c}, ${c + d})` },
      );
    },
    hard: (r) => {
      const red = r.int(3, 8);
      const other = r.int(3, 9);
      const n = red + other;
      return numeric(
        L(
          `Qutida ${red} ta qizil va ${other} ta oq qalam bor. Qaytarmasdan ketma-ket 2 ta qalam olinadi. Ikkalasi ham qizil bo'lish ehtimoli qancha?`,
          `В коробке ${red} красных и ${other} белых карандашей. Без возвращения вынимают 2 карандаша. Какова вероятность, что оба красные?`,
          `A box has ${red} red and ${other} white pencils. Two pencils are drawn at random without replacement. What is the probability that both are red?`,
        ),
        (red * (red - 1)) / (n * (n - 1)),
        steps(
          L(
            `Birinchisi qizil: ${m(frac(red, n))}`,
            `Первый красный: ${m(frac(red, n))}`,
            `First red: ${m(frac(red, n))}`,
          ),
          L(
            `Ikkinchisi qizil: ${m(frac(red - 1, n - 1))}`,
            `Второй красный: ${m(frac(red - 1, n - 1))}`,
            `Second red: ${m(frac(red - 1, n - 1))}`,
          ),
          L(
            `${m(`${frac(red, n)}\\cdot ${frac(red - 1, n - 1)} = ${frac(red * (red - 1), n * (n - 1))}`)}`,
            `${m(`${frac(red, n)}\\cdot ${frac(red - 1, n - 1)} = ${frac(red * (red - 1), n * (n - 1))}`)}`,
            `${m(`${frac(red, n)}\\cdot ${frac(red - 1, n - 1)} = ${frac(red * (red - 1), n * (n - 1))}`)}`,
          ),
        ),
        [
          L(
            `"Ikkalasi qizil" = birinchisi qizil va ikkinchisi qizil; qaytarilmagani uchun ikkinchi olishda qutida ${n - 1} ta qalam qoladi.`,
            `«Оба красные» = первый красный и второй красный; без возвращения во второй раз в коробке ${n - 1} карандашей.`,
            `"Both red" = first red and then second red; without replacement only ${n - 1} pencils remain for the second draw.`,
          ),
          L(
            `Birinchisi qizil: ${m(`\\frac{${red}}{${n}}`)}; keyin ${red - 1} ta qizil va jami ${n - 1} ta qalam qoladi.`,
            `Первый красный: ${m(`\\frac{${red}}{${n}}`)}; затем остаётся ${red - 1} красных из ${n - 1}.`,
            `First red: ${m(`\\frac{${red}}{${n}}`)}; then ${red - 1} red of ${n - 1} pencils remain.`,
          ),
          L(
            `${m(`\\frac{${red}}{${n}}\\cdot\\frac{${red - 1}}{${n - 1}}`)} ni hisoblang va qisqartiring.`,
            `Вычислите ${m(`\\frac{${red}}{${n}}\\cdot\\frac{${red - 1}}{${n - 1}}`)} и сократите.`,
            `Compute ${m(`\\frac{${red}}{${n}}\\cdot\\frac{${red - 1}}{${n - 1}}`)} and simplify.`,
          ),
        ],
        {
          answer: fracPlain(red * (red - 1), n * (n - 1)),
          verify: `Rational(${red},${n})*Rational(${red - 1},${n - 1})`,
        },
      );
    },
  },
};

export const inference: SkillDef = {
  id: 'sat-psda-inference',
  title: L(
    "Tanlanma bo'yicha xulosa va xatolik chegarasi",
    'Выводы по выборке и предел погрешности',
    'Inference from samples and margin of error',
  ),
  theory: L(
    "Tasodifiy tanlanmadagi ulush butun to'plamga tatbiq qilinadi: taxmin = ulush × to'plam hajmi. Xatolik chegarasi $\\pm m$ bo'lsa, haqiqiy qiymat ehtimol $[\\hat p-m,\\ \\hat p+m]$ oralig'ida. Tanlanma kattalashgani sari xatolik chegarasi kichrayadi.",
    'Доля в случайной выборке переносится на всю совокупность: оценка = доля × объём. При пределе погрешности $\\pm m$ истинное значение вероятно лежит в $[\\hat p-m,\\ \\hat p+m]$. С ростом выборки предел погрешности уменьшается.',
    'A proportion from a random sample is applied to the whole population: estimate = proportion × population size. With margin of error $\\pm m$, the true value plausibly lies in $[\\hat p-m,\\ \\hat p+m]$. Larger samples give smaller margins of error.',
  ),
  templates: {
    easy: (r) => {
      const n = r.pick([50, 80, 100, 120, 200, 250]);
      const k = r.int(2, 9) * (n / 10);
      const N = r.int(3, 40) * 100;
      const v = (k / n) * N;
      return numeric(
        L(
          `Maktabning ${N} o'quvchisidan tasodifiy ${n} tasi so'raldi, ulardan ${k} tasi shaxmat o'ynashini aytdi. Maktabda taxminan nechta o'quvchi shaxmat o'ynaydi?`,
          `Из ${N} учеников школы случайно опросили ${n}, из них ${k} играют в шахматы. Сколько примерно учеников школы играют в шахматы?`,
          `A random sample of ${n} of the ${N} students at a school was surveyed, and ${k} said they play chess. Based on the sample, about how many students at the school play chess?`,
        ),
        v,
        steps(
          L(
            `Ulush: ${m(`${frac(k, n)}`)}`,
            `Доля: ${m(`${frac(k, n)}`)}`,
            `Proportion: ${m(`${frac(k, n)}`)}`,
          ),
          L(
            `${m(`${frac(k, n)}\\cdot ${N} = ${fmt(v)}`)}`,
            `${m(`${frac(k, n)}\\cdot ${N} = ${fmt(v)}`)}`,
            `${m(`${frac(k, n)}\\cdot ${N} = ${fmt(v)}`)}`,
          ),
        ),
        [
          L(
            'Tanlanmada shaxmatchilar ulushi qancha?',
            'Какова доля шахматистов в выборке?',
            'What fraction of the sample plays chess?',
          ),
          L(
            `Ulush ${m(frac(k, n))}.`,
            `Доля ${m(frac(k, n))}.`,
            `The fraction is ${m(frac(k, n))}.`,
          ),
          L(
            `Bu ulushni ${m(N)} ga ko'paytiring.`,
            `Умножьте долю на ${m(N)}.`,
            `Multiply that fraction by ${m(N)}.`,
          ),
        ],
        { verify: `Rational(${k}, ${n})*${N}` },
      );
    },
    medium: (r) => {
      const p = r.int(30, 70);
      const mo = r.int(2, 5);
      const inside = p + r.int(-mo + 1, mo - 1);
      return choice(
        L(
          `Tasodifiy tanlanma asosida aholining ${m(`${p}\\%`)} i yangi parkni qo'llab-quvvatlashi taxmin qilindi, xatolik chegarasi ${m(`${mo}\\%`)}. Quyidagilardan qaysi biri haqiqiy foiz uchun ehtimoliy qiymat?`,
          `По случайной выборке оценили, что ${m(`${p}\\%`)} жителей поддерживают новый парк, предел погрешности ${m(`${mo}\\%`)}. Какое из значений правдоподобно для истинного процента?`,
          `Based on a random sample, an estimated ${m(`${p}\\%`)} of residents support a new park, with a margin of error of ${m(`${mo}\\%`)}. Which of the following is a plausible value for the true percentage?`,
        ),
        m(`${inside}\\%`),
        [p - mo - 3, p + mo + 2, p + 2 * mo + 1, p - 2 * mo - 1].map((v) => m(`${v}\\%`)),
        steps(
          L(
            `Oraliq: ${m(`${p} - ${mo} = ${p - mo}`)} dan ${m(`${p} + ${mo} = ${p + mo}`)} gacha.`,
            `Интервал: от ${m(`${p - mo}`)} до ${m(`${p + mo}`)}.`,
            `Interval: ${m(`${p - mo}\\%`)} to ${m(`${p + mo}\\%`)}.`,
          ),
          L(
            `Faqat ${m(`${inside}\\%`)} shu oraliqda.`,
            `Только ${m(`${inside}\\%`)} в этом интервале.`,
            `Only ${m(`${inside}\\%`)} lies in that interval.`,
          ),
        ),
        [
          L(
            'Xatolik chegarasi qanday oraliq beradi?',
            'Какой интервал даёт предел погрешности?',
            'What interval does a margin of error give?',
          ),
          L(`${m(`${p} \\pm ${mo}`)}.`, `${m(`${p} \\pm ${mo}`)}.`, `${m(`${p} \\pm ${mo}`)}.`),
          L(
            'Qaysi javob shu oraliq ichida?',
            'Какой вариант внутри интервала?',
            'Which choice lies inside that interval?',
          ),
        ],
      );
    },
    hard: (r) => {
      const n1 = r.pick([200, 300, 400, 500]);
      const n2 = n1 * r.pick([2, 3, 4]);
      const right = L(
        "Xatolik chegarasi kichikroq bo'ladi.",
        'Предел погрешности будет меньше.',
        'The margin of error would be smaller.',
      );
      return choice(
        L(
          `Tadqiqotchi tasodifiy ${n1} kishilik tanlanma bilan so'rov o'tkazdi. Agar u xuddi shunday usulda ${n2} kishini so'raganida, xatolik chegarasi qanday o'zgarishi ehtimoli katta?`,
          `Исследователь провёл опрос на случайной выборке из ${n1} человек. Как, скорее всего, изменится предел погрешности, если тем же способом опросить ${n2} человек?`,
          `A researcher surveyed a random sample of ${n1} people. If the researcher had used the same method with a random sample of ${n2} people, how would the margin of error most likely change?`,
        ),
        JSON.stringify(right),
        [
          L(
            "Xatolik chegarasi kattaroq bo'ladi.",
            'Предел погрешности будет больше.',
            'The margin of error would be larger.',
          ),
          L("O'zgarmaydi.", 'Не изменится.', 'It would stay the same.'),
          L(
            `Aynan ${n2 / n1} marta kattalashadi.`,
            `Увеличится ровно в ${n2 / n1} раза.`,
            `It would be exactly ${n2 / n1} times as large.`,
          ),
        ].map((o) => JSON.stringify(o)),
        steps(
          L(
            "Katta tanlanma to'plamni aniqroq ifodalaydi.",
            'Большая выборка точнее отражает совокупность.',
            'A larger sample represents the population more precisely.',
          ),
          L(
            'Shuning uchun xatolik chegarasi kichrayadi.',
            'Поэтому предел погрешности уменьшается.',
            'So the margin of error decreases.',
          ),
        ),
        [
          L(
            `Tanlanma ${n1} kishidan ${n2} kishiga oshadi. Katta tasodifiy tanlanmada taxmin aniqroqmi yoki noaniqroqmi?`,
            `Выборка растёт с ${n1} до ${n2} человек. Точнее или грубее оценка по большей случайной выборке?`,
            `The sample grows from ${n1} to ${n2} people. Is an estimate from a bigger random sample more or less precise?`,
          ),
          L(
            `Aniqroq taxmin — torroq oraliq: ${n2} kishilik tanlanmada xatolik chegarasi ${n1} kishilikdagiga nisbatan qanday bo'ladi?`,
            `Точнее оценка — уже интервал: каким будет предел погрешности при ${n2} людях по сравнению с ${n1}?`,
            `A more precise estimate means a narrower interval: how does the margin of error for ${n2} people compare with ${n1}?`,
          ),
          L(
            `Xatolik chegarasi taxminan $\\frac{1}{\\sqrt{n}}$ kabi o'zgaradi — tanlanma ${n2 / n1} marta oshsa ham, chegara aynan ${n2 / n1} marta o'zgarmaydi.`,
            `Предел погрешности меняется примерно как $\\frac{1}{\\sqrt{n}}$ — при росте выборки в ${n2 / n1} раза он меняется не ровно в ${n2 / n1} раза.`,
            `The margin of error behaves roughly like $\\frac{1}{\\sqrt{n}}$ — a sample ${n2 / n1} times larger does not change it by exactly ${n2 / n1} times.`,
          ),
        ],
      );
    },
  },
};

const studyCtx = [
  {
    pop: L(
      "Toshkentdagi bitta maktab o'quvchilari",
      'ученики одной школы Ташкента',
      'students at one school in Tashkent',
    ),
    act: L(
      "kuniga 30 daqiqa kitob o'qish",
      'чтение книг 30 минут в день',
      'reading 30 minutes a day',
    ),
    out: L('test natijalari', 'результаты тестов', 'test scores'),
  },
  {
    pop: L(
      "bir shahar kutubxonasi a'zolari",
      'члены одной городской библиотеки',
      'members of one city library',
    ),
    act: L("ertalab sport bilan shug'ullanish", 'утренняя зарядка', 'morning exercise'),
    out: L('uyqu sifati', 'качество сна', 'sleep quality'),
  },
  {
    pop: L(
      'bir universitet talabalari',
      'студенты одного университета',
      'students at one university',
    ),
    act: L(
      "mobil ilova orqali so'z yodlash",
      'изучение слов через мобильное приложение',
      'learning vocabulary with a mobile app',
    ),
    out: L("lug'at testi natijasi", 'результат словарного теста', 'vocabulary test score'),
  },
  {
    pop: L('bir tumandagi fermerlar', 'фермеры одного района', 'farmers in one district'),
    act: L("tomchilatib sug'orish", 'капельное орошение', 'drip irrigation'),
    out: L('hosildorlik', 'урожайность', 'crop yield'),
  },
  {
    pop: L('bir kompaniya xodimlari', 'сотрудники одной компании', 'employees of one company'),
    act: L('masofaviy ishlash', 'удалённая работа', 'working remotely'),
    out: L('ish unumdorligi', 'производительность', 'productivity'),
  },
  {
    pop: L(
      "bir viloyatdagi maktab o'qituvchilari",
      'учителя школ одной области',
      'school teachers in one region',
    ),
    act: L(
      'interaktiv doskadan foydalanish',
      'использование интерактивной доски',
      'using interactive whiteboards',
    ),
    out: L("o'quvchilar faolligi", 'активность учеников', 'student engagement'),
  },
];

const J = (l: Localized) => JSON.stringify(l);

export const evaluatingClaims: SkillDef = {
  id: 'sat-psda-claims',
  title: L(
    "Statistik da'volarni baholash",
    'Оценка статистических утверждений',
    'Evaluating statistical claims',
  ),
  theory: L(
    "Xulosani faqat tanlanma olingan to'plamga umumlashtirish mumkin (tasodifiy tanlash). Sabab-oqibat haqida xulosa faqat ishtirokchilar tasodifiy ravishda guruhlarga taqsimlangan tajribadan chiqariladi. Kuzatuv tadqiqoti faqat bog'liqlikni ko'rsatadi.",
    'Вывод можно обобщать только на ту совокупность, из которой сделана случайная выборка. Причинно-следственный вывод возможен только в эксперименте со случайным распределением участников по группам. Наблюдательное исследование показывает лишь связь.',
    'Results generalize only to the population that was randomly sampled. Cause-and-effect conclusions require an experiment with random assignment to groups. An observational study shows only an association.',
  ),
  templates: {
    easy: (r) => {
      const c = r.pick(studyCtx);
      const n = r.int(5, 40) * 10;
      return choice(
        L(
          `Tadqiqot ${c.pop.uz} orasidan ${n} kishilik tasodifiy tanlanma bilan o'tkazildi va ${c.act.uz} hamda ${c.out.uz} o'rtasida bog'liqlik topildi. Natijalarni qaysi guruhga umumlashtirish mumkin?`,
          `Исследование провели на случайной выборке из ${n} человек ${pN(c.pop.ru)} и нашли связь между: ${c.act.ru} и ${c.out.ru}. На какую группу можно обобщить результаты?`,
          `A study used a random sample of ${n} ${c.pop.en} and found an association between ${c.act.en} and ${c.out.en}. To which group can the results be generalized?`,
        ),
        J(L(`Faqat ${c.pop.uz}`, `Только: ${c.pop.ru}`, `Only ${c.pop.en}`)),
        [
          J(
            L(
              "O'zbekistondagi barcha odamlar",
              'Все люди в Узбекистане',
              'All people in Uzbekistan',
            ),
          ),
          J(L("Dunyodagi barcha o'quvchilar", 'Все ученики мира', 'All students in the world')),
          J(L('Hech qaysi guruhga', 'Ни на какую группу', 'No group at all')),
        ],
        steps(
          L(
            "Tanlanma qaysi to'plamdan tasodifiy olingan bo'lsa, xulosa o'sha to'plamga tegishli.",
            'Вывод относится к той совокупности, из которой случайно взята выборка.',
            'Conclusions apply to the population that was randomly sampled.',
          ),
        ),
        [
          L(
            `${n} kishi qaysi to'plamdan tasodifiy tanlangan? Xulosani faqat shu to'plamga umumlashtirish mumkin.`,
            `Из какой совокупности случайно выбраны ${n} человек? Обобщать можно только на неё.`,
            `From which population were the ${n} people randomly drawn? Results generalize only to it.`,
          ),
          L(
            `Tanlanma ${c.pop.uz} orasidan olingan — bu to'plamdan tashqaridagi odamlar tanlanmaga tusha olmagan.`,
            `Выборка взята из совокупности «${c.pop.ru}» — люди вне её попасть в выборку не могли.`,
            `The sample came from ${c.pop.en} — nobody outside that group could be selected.`,
          ),
          L(
            `Butun mamlakat yoki dunyo kabi kengroq guruhlar tanlanmada ifodalanmagan; ${c.act.uz} va ${c.out.uz} haqidagi xulosa qayerga tegishli?`,
            `Более широкие группы (страна, мир) в выборке не представлены; на кого распространяется вывод о связи «${c.act.ru}» и «${c.out.ru}»?`,
            `Broader groups such as the whole country or the world were never sampled; whom does the finding about ${c.act.en} and ${c.out.en} cover?`,
          ),
        ],
      );
    },
    medium: (r) => {
      const c = r.pick(studyCtx);
      const n = r.int(5, 40) * 10;
      return choice(
        L(
          `${n} kishi ishtirok etgan kuzatuv tadqiqotida ${c.act.uz} bilan shug'ullanganlarning ${c.out.uz} yuqoriroq ekani aniqlandi (ishtirokchilar o'zlari tanlagan). Qaysi xulosa to'g'ri?`,
          `Наблюдательное исследование с ${n} участниками показало, что у тех, кто выбирал «${c.act.ru}», ${c.out.ru} выше (участники выбирали сами). Какой вывод верен?`,
          `In an observational study of ${n} people, those who chose ${c.act.en} had higher ${c.out.en} (participants chose for themselves). Which conclusion is appropriate?`,
        ),
        J(
          L(
            "Bog'liqlik bor, lekin sabab-oqibat haqida xulosa chiqarib bo'lmaydi.",
            'Есть связь, но вывод о причинности сделать нельзя.',
            'There is an association, but no cause-and-effect conclusion can be drawn.',
          ),
        ),
        [
          J(
            L(
              `${c.act.uz} ${c.out.uz} ni oshiradi.`,
              `«${c.act.ru}» повышает ${c.out.ru}.`,
              `${c.act.en} causes higher ${c.out.en}.`,
            ),
          ),
          J(L("Hech qanday bog'liqlik yo'q.", 'Никакой связи нет.', 'There is no association.')),
          J(
            L(
              `${c.out.uz} ${c.act.uz} ga sabab bo'ladi.`,
              `${c.out.ru} вызывает «${c.act.ru}».`,
              `Higher ${c.out.en} causes ${c.act.en}.`,
            ),
          ),
        ],
        steps(
          L(
            'Ishtirokchilar tasodifiy taqsimlanmagan — bu tajriba emas.',
            'Участники не распределялись случайно — это не эксперимент.',
            'Participants were not randomly assigned — it is not an experiment.',
          ),
          L(
            "Faqat bog'liqlik haqida gapirish mumkin.",
            'Можно говорить только о связи.',
            'Only an association can be claimed.',
          ),
        ),
        [
          L(
            `${n} ishtirokchi ${c.act.uz} bilan shug'ullanish yoki shug'ullanmaslikni o'zi tanlagan. Bu tajribami yoki kuzatuvmi?`,
            `${n} участников сами решали, заниматься ли («${c.act.ru}»). Это эксперимент или наблюдение?`,
            `The ${n} participants chose for themselves whether to do ${c.act.en}. Is this an experiment or an observational study?`,
          ),
          L(
            `Sabab haqida xulosa uchun guruhlarga tasodifiy taqsimlash kerak. Bu yerda ${c.act.uz} ni tanlaganlar ${c.out.uz} ga ta'sir qiluvchi boshqa jihatlari bilan ham farq qilishi mumkin.`,
            `Для вывода о причине нужно случайное распределение по группам. Здесь выбравшие «${c.act.ru}» могут отличаться и другим, что влияет на ${c.out.ru}.`,
            `A causal claim needs random assignment. Here people who chose ${c.act.en} may differ in other ways that affect ${c.out.en}.`,
          ),
          L(
            `Demak ${c.act.uz} va ${c.out.uz} haqida faqat bog'liqlikni aytish mumkin — sabab yo'nalishi ham noma'lum.`,
            `Значит, про «${c.act.ru}» и ${c.out.ru} можно говорить только о связи — направление причины неизвестно.`,
            `So for ${c.act.en} and ${c.out.en} only an association can be claimed — even the direction of cause is unknown.`,
          ),
        ],
      );
    },
    hard: (r) => {
      const c = r.pick(studyCtx);
      const n = r.int(4, 12) * 10;
      return choice(
        L(
          `${n} ko'ngilli tasodifiy ravishda ikki guruhga bo'lindi: biri ${c.act.uz} bilan shug'ullandi, ikkinchisi yo'q. Birinchi guruhda ${c.out.uz} sezilarli yuqori bo'ldi. Ko'ngillilar tasodifiy tanlanmagan. Qaysi xulosa eng to'g'ri?`,
          `${n} добровольцев случайно разделили на две группы: одна занималась («${c.act.ru}»), другая — нет. В первой группе ${c.out.ru} значительно выше. Добровольцы не были выбраны случайно. Какой вывод наиболее обоснован?`,
          `${n} volunteers were randomly assigned to two groups: one did ${c.act.en}, the other did not. The first group had significantly higher ${c.out.en}. The volunteers were not randomly selected. Which conclusion is best supported?`,
        ),
        J(
          L(
            `${c.act.uz} shu ko'ngillilarda ${c.out.uz} ni oshirgan, lekin natijani keng aholiga umumlashtirib bo'lmaydi.`,
            `«${c.act.ru}» повысило ${c.out.ru} у этих добровольцев, но обобщать на всё население нельзя.`,
            `${c.act.en} caused higher ${c.out.en} for these volunteers, but the result cannot be generalized to a larger population.`,
          ),
        ),
        [
          J(
            L(
              `${c.act.uz} barcha odamlarda ${c.out.uz} ni oshiradi.`,
              `«${c.act.ru}» повышает ${c.out.ru} у всех людей.`,
              `${c.act.en} causes higher ${c.out.en} for all people.`,
            ),
          ),
          J(
            L(
              "Faqat bog'liqlik bor, sabab haqida gapirib bo'lmaydi.",
              'Есть только связь, о причине говорить нельзя.',
              'There is only an association; no causal claim is possible.',
            ),
          ),
          J(
            L(
              "Hech qanday xulosa chiqarib bo'lmaydi.",
              'Никаких выводов сделать нельзя.',
              'No conclusion of any kind can be drawn.',
            ),
          ),
        ],
        steps(
          L(
            'Tasodifiy taqsimlash bor — ishtirokchilar uchun sabab-oqibat xulosasi mumkin.',
            'Есть случайное распределение — вывод о причинности для участников возможен.',
            'Random assignment allows a causal conclusion for the participants.',
          ),
          L(
            "Tasodifiy tanlash yo'q — kengroq aholiga umumlashtirib bo'lmaydi.",
            'Нет случайного отбора — обобщать на население нельзя.',
            'No random selection, so no generalization to a population.',
          ),
        ),
        [
          L(
            `${n} ko'ngilli guruhlarga tasodifiy bo'lingan, lekin o'zlari tasodifiy tanlanmagan: bu ikki xil "tasodifiylik"ni ajrating.`,
            `${n} добровольцев распределили по группам случайно, но сами они выбраны не случайно: различайте эти два вида «случайности».`,
            `The ${n} volunteers were randomly assigned to groups but not randomly selected: separate these two kinds of randomness.`,
          ),
          L(
            `Tasodifiy taqsimlash (${c.act.uz} bor/yo'q guruhlar) — ${c.out.uz} ga ta'sir haqida, tasodifiy tanlash — umumlashtirish haqida xulosa beradi.`,
            `Случайное распределение (группы с «${c.act.ru}» и без) даёт вывод о влиянии на ${c.out.ru}, случайный отбор — об обобщении.`,
            `Random assignment (groups with and without ${c.act.en}) supports a claim about the effect on ${c.out.en}; random selection supports generalization.`,
          ),
          L(
            `Bu tadqiqotda taqsimlash tasodifiy, tanlash esa yo'q — natija qaysi odamlarga tegishli?`,
            `В этом исследовании распределение случайное, а отбора нет — к кому относится результат?`,
            `This study has random assignment but no random selection — whom does the result apply to?`,
          ),
        ],
      );
    },
  },
};

export const dataSkills = withExtra(
  [ratios, percentages, oneVarData, twoVarData, probability, inference, evaluatingClaims],
  DATA_EXTRA,
);
