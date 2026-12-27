import type { Localized } from '../schema';
import { L } from '../gen/text';

/**
 * "Read the stem": an English question, and what it asks for (no solving). Options hold the right
 * reading first; the app shuffles them. Every wrong option is a real misreading.
 */
export interface StemReading {
  id: string;
  skillId: string;
  stem: string;
  options: [Localized, Localized, Localized, Localized];
  why: Localized;
}

type Pair = [string, string];
const item = (
  id: string,
  skillId: string,
  stem: string,
  options: [Pair, Pair, Pair, Pair],
  why: Pair,
  en: [string, string, string, string],
): StemReading => ({
  id: `read-${id}`,
  skillId,
  stem,
  options: options.map(([u, r], i) => L(u, r, en[i]!)) as StemReading['options'],
  why: L(why[0], why[1], en[0]),
});

export const STEM_READINGS: StemReading[] = [
  item(
    'value-of-expression',
    'sat-alg-linear-eq-1',
    'If $4x + 6 = 30$, what is the value of $2x + 3$?',
    [
      ['$2x + 3$ ifodaning qiymati', 'Значение выражения $2x + 3$'],
      ['$x$ ning qiymati', 'Значение $x$'],
      ['$4x + 6$ ning qiymati', 'Значение $4x + 6$'],
      ['$2x + 3 = 0$ tenglamaning yechimi', 'Решение уравнения $2x + 3 = 0$'],
    ],
    [
      "«the value of» dan keyin turgan narsa so'raladi. Bu yerda $x$ emas, $2x + 3$: tenglamani 2 ga bo'lish kifoya.",
      'Спрашивают то, что стоит после «the value of». Здесь не $x$, а $2x + 3$: достаточно разделить уравнение на 2.',
    ],
    [
      'The value of the expression $2x + 3$',
      'The value of $x$',
      'The value of $4x + 6$',
      'The solution to $2x + 3 = 0$',
    ],
  ),
  item(
    'in-terms-of',
    'sat-adv-nonlinear-eq',
    'The formula $V = \\frac{m}{d}$ gives the volume of an object. Which equation expresses $m$ in terms of $V$ and $d$?',
    [
      ['$m$ ni $V$ va $d$ orqali ifodalash', 'Выразить $m$ через $V$ и $d$'],
      ['$V$ ni $m$ va $d$ orqali ifodalash', 'Выразить $V$ через $m$ и $d$'],
      ['$m$ ning son qiymatini topish', 'Найти числовое значение $m$'],
      ['$m$, $V$ va $d$ ni taqqoslash', 'Сравнить $m$, $V$ и $d$'],
    ],
    [
      "«$m$ in terms of $V$ and $d$»: chapda yolg'iz $m$, o'ngda $V$ va $d$ qoladi.",
      '«$m$ in terms of $V$ and $d$»: слева только $m$, справа $V$ и $d$.',
    ],
    [
      'Write $m$ using $V$ and $d$',
      'Write $V$ using $m$ and $d$',
      'Find the numerical value of $m$',
      'Compare $m$, $V$ and $d$',
    ],
  ),
  item(
    'no-solution',
    'sat-alg-linear-eq-1',
    'In the equation $3(2x - 1) = kx + 5$, $k$ is a constant. For what value of $k$ does the equation have no solution?',
    [
      ["Tenglamaning yechimi bo'lmaydigan $k$", 'Такое $k$, при котором решений нет'],
      ['Tenglamaning yechimi $x$', 'Решение уравнения $x$'],
      ["Yechim cheksiz ko'p bo'ladigan $k$", 'Такое $k$, при котором решений бесконечно много'],
      ["$x = 0$ bo'ladigan $k$", 'Такое $k$, при котором $x = 0$'],
    ],
    [
      "«no solution» — yechim yo'q. $x$ oldidagi sonlar teng, ozod hadlar esa teng bo'lmasligi kerak.",
      '«no solution» — решений нет. Коэффициенты при $x$ равны, а свободные члены нет.',
    ],
    [
      'The $k$ that leaves no solution',
      'The solution $x$',
      'The $k$ that gives infinitely many solutions',
      'The $k$ that makes $x = 0$',
    ],
  ),
  item(
    'at-most',
    'sat-alg-inequalities',
    'A van can carry at most 900 kilograms. The driver has a mass of 80 kilograms, and each box has a mass of 25 kilograms. What is the maximum number of boxes the van can carry?',
    [
      [
        "Haydovchi bilan birga 900 kg dan oshmaydigan eng ko'p quti soni",
        'Наибольшее число коробок, чтобы вместе с водителем было не более 900 кг',
      ],
      ['Kamida 900 kg uchun kerak quti soni', 'Число коробок, чтобы набрать не менее 900 кг'],
      ['Qutilarning umumiy massasi', 'Общая масса коробок'],
      ['Bitta qutining massasi', 'Масса одной коробки'],
    ],
    [
      "«at most» — ko'pi bilan (≤), «maximum number» — eng ko'p son. Javob butun songa pastga yaxlitlanadi.",
      '«at most» — не более (≤), «maximum number» — наибольшее число. Ответ округляют вниз.',
    ],
    [
      'The largest number of boxes that keeps the load at or below 900 kg',
      'The number of boxes needed to reach at least 900 kg',
      'The total mass of the boxes',
      'The mass of one box',
    ],
  ),
  item(
    'interpret-slope',
    'sat-alg-linear-func',
    'The function $C(h) = 45h + 60$ gives the cost, in dollars, of a repair that takes $h$ hours. What is the best interpretation of $45$ in this context?',
    [
      ["Har bir qo'shimcha soat uchun to'lov", 'Плата за каждый дополнительный час'],
      ["Boshlang'ich to'lov", 'Начальная плата'],
      ["Ta'mirning umumiy narxi", 'Полная стоимость ремонта'],
      ['45 soatlik ish narxi', 'Стоимость 45 часов работы'],
    ],
    [
      "$h$ oldidagi son — har bir birlikka to'g'ri keladigan o'zgarish. Boshlang'ich to'lov esa 60.",
      'Число при $h$ — изменение на каждую единицу. Начальная плата — это 60.',
    ],
    [
      'The charge for each additional hour',
      'The initial charge',
      'The total cost of the repair',
      'The cost of 45 hours of work',
    ],
  ),
  item(
    'interpret-intercept',
    'sat-alg-linear-func',
    'The equation $y = 18 - 0.5x$ models the length $y$, in centimeters, of a candle after it has burned for $x$ minutes. What does $18$ represent?',
    [
      ['Yoqilishidan oldingi uzunlik', 'Длина свечи до зажигания'],
      ['Har daqiqada kamayadigan uzunlik', 'Насколько свеча уменьшается за минуту'],
      ['Sham yonib tugaydigan vaqt', 'Время, за которое свеча сгорит'],
      ['18 daqiqadan keyingi uzunlik', 'Длина через 18 минут'],
    ],
    [
      "$x = 0$ da $y = 18$, ya'ni boshlang'ich qiymat.",
      'При $x = 0$ получаем $y = 18$, то есть начальное значение.',
    ],
    [
      'The length before it was lit',
      'How much the candle shrinks per minute',
      'The time it takes to burn out',
      'The length after 18 minutes',
    ],
  ),
  item(
    'must-be-true',
    'sat-alg-inequalities',
    'If $a < b$ and $b < 0$, which of the following must be true?',
    [
      ["Har doim to'g'ri bo'ladigan tasdiq", 'Утверждение, которое верно всегда'],
      ["Ba'zan to'g'ri bo'ladigan tasdiq", 'Утверждение, которое верно иногда'],
      ["Hech qachon to'g'ri bo'lmaydigan tasdiq", 'Утверждение, которое никогда не верно'],
      ['$a$ va $b$ ning aniq qiymatlari', 'Точные значения $a$ и $b$'],
    ],
    [
      "«must be true» — istisnosiz to'g'ri. Bitta qarshi misol topilsa, variant tushib qoladi.",
      '«must be true» — верно без исключений. Один контрпример отбрасывает вариант.',
    ],
    [
      'A statement that is always true',
      'A statement that is sometimes true',
      'A statement that is never true',
      'The exact values of $a$ and $b$',
    ],
  ),
  item(
    'one-possible',
    'sat-adv-nonlinear-eq',
    'What is one possible solution to $|2x - 5| = 11$?',
    [
      ['Yechimlardan istalgan bittasi', 'Любое одно из решений'],
      ['Yechimlar soni', 'Количество решений'],
      ["Yechimlar yig'indisi", 'Сумма решений'],
      ['Faqat musbat yechim', 'Только положительное решение'],
    ],
    [
      "«one possible» — bir nechta to'g'ri javob bor, bittasini yozish yetarli.",
      '«one possible» — верных ответов несколько, хватит одного.',
    ],
    [
      'Any one of the solutions',
      'The number of solutions',
      'The sum of the solutions',
      'Only the positive solution',
    ],
  ),
  item(
    'sum-of-solutions',
    'sat-adv-nonlinear-eq',
    'What is the sum of the solutions to $2x^2 - 14x + 9 = 0$?',
    [
      ["Ikki ildizning yig'indisi", 'Сумма двух корней'],
      ["Ikki ildizning ko'paytmasi", 'Произведение двух корней'],
      ['Katta ildiz', 'Больший корень'],
      ["Koeffitsiyentlar yig'indisi", 'Сумма коэффициентов'],
    ],
    [
      "Ildizlarni topish shart emas: yig'indi $-\\frac{b}{a}$ ga teng.",
      'Корни искать не нужно: сумма равна $-\\frac{b}{a}$.',
    ],
    [
      'The two roots added together',
      'The two roots multiplied',
      'The larger root',
      'The sum of the coefficients',
    ],
  ),
  item(
    'how-many-solutions',
    'sat-adv-nonlinear-eq',
    'How many distinct real solutions does the equation $x^2 + 4x + 9 = 0$ have?',
    [
      ['Har xil haqiqiy yechimlar soni', 'Количество различных действительных решений'],
      ["Yechimlarning o'zi", 'Сами решения'],
      ['Eng katta yechim', 'Наибольшее решение'],
      ['Musbat yechimlar soni', 'Количество положительных решений'],
    ],
    [
      '«How many» — nechta. Diskriminant ishorasi yetarli.',
      '«How many» — сколько. Достаточно знака дискриминанта.',
    ],
    [
      'The number of different real solutions',
      'The solutions themselves',
      'The greatest solution',
      'The number of positive solutions',
    ],
  ),
  item(
    'exactly-one',
    'sat-adv-nonlinear-eq',
    'The equation $x^2 - 10x + c = 0$, where $c$ is a constant, has exactly one real solution. What is the value of $c$?',
    [
      ["Bitta haqiqiy yechim bo'ladigan $c$", 'Такое $c$, при котором решение ровно одно'],
      ['Yagona yechim $x$', 'Само единственное решение $x$'],
      ["Yechim bo'lmaydigan $c$", 'Такое $c$, при котором решений нет'],
      ["Ikki yechim bo'ladigan $c$", 'Такое $c$, при котором решений два'],
    ],
    [
      'Oxirgi gapga qarang: «What is the value of $c$?» $x = 5$ emas, $c = 25$ yoziladi.',
      'Смотрите на последнее предложение: «What is the value of $c$?» Писать надо $c = 25$, а не $x = 5$.',
    ],
    [
      'The $c$ that gives one real solution',
      'The single solution $x$',
      'The $c$ that gives no solution',
      'The $c$ that gives two solutions',
    ],
  ),
  item(
    'maximum-height-when',
    'sat-adv-nonlinear-func',
    'The function $h(t) = -5t^2 + 30t + 2$ gives the height, in meters, of a ball $t$ seconds after it is thrown. After how many seconds does the ball reach its maximum height?',
    [
      ['Eng baland nuqtaga yetish vaqti', 'Время достижения наибольшей высоты'],
      ['Eng katta balandlik', 'Наибольшая высота'],
      ['Yerga tushish vaqti', 'Время падения на землю'],
      ['Tashlangan balandlik', 'Высота, с которой бросили'],
    ],
    [
      "«After how many seconds» — vaqt so'ralyapti, ya'ni uchning $t$ koordinatasi.",
      '«After how many seconds» — спрашивают время, то есть координату $t$ вершины.',
    ],
    [
      'The time of the maximum height',
      'The maximum height',
      'The time it hits the ground',
      'The height it is thrown from',
    ],
  ),
  item(
    'maximum-height-what',
    'sat-adv-nonlinear-func',
    'The function $h(t) = -5t^2 + 20t + 1$ gives the height, in meters, of a ball $t$ seconds after it is thrown. What is the maximum height, in meters, of the ball?',
    [
      ['Eng katta balandlik (metr)', 'Наибольшая высота (в метрах)'],
      ['Eng katta balandlikka yetish vaqti', 'Время достижения наибольшей высоты'],
      ["Boshlang'ich balandlik", 'Начальная высота'],
      ['Uchish davomiyligi', 'Длительность полёта'],
    ],
    [
      "«What is the maximum height» — balandlik, ya'ni $h$ qiymati so'ralyapti, $t$ emas.",
      '«What is the maximum height» — нужна высота, то есть значение $h$, а не $t$.',
    ],
    [
      'The greatest height, in meters',
      'The time of the greatest height',
      'The initial height',
      'How long the flight lasts',
    ],
  ),
  item(
    'constant-displays',
    'sat-adv-nonlinear-func',
    'Which of the following equivalent forms of $f(x) = x^2 - 6x + 5$ displays the minimum value of $f$ as a constant?',
    [
      [
        "Eng kichik qiymat sonda ko'rinib turadigan yozuv",
        'Запись, в которой минимум виден как число',
      ],
      ["Ildizlar ko'rinib turadigan yozuv", 'Запись, в которой видны корни'],
      [
        "$y$ o'qi bilan kesishish ko'rinadigan yozuv",
        'Запись, в которой видно пересечение с осью $y$',
      ],
      ['$f$ ning eng kichik qiymatini hisoblash', 'Просто вычислить минимум $f$'],
    ],
    [
      "Hamma variant teng. $(x - 3)^2 - 4$ da eng kichik qiymat $-4$ bevosita ko'rinadi.",
      'Все варианты равны. В $(x - 3)^2 - 4$ минимум $-4$ виден сразу.',
    ],
    [
      'The form where the minimum can be read off',
      'The form where the roots can be read off',
      'The form where the $y$-intercept can be read off',
      'Just compute the minimum of $f$',
    ],
  ),
  item(
    'percent-less',
    'sat-psda-percent',
    'The number $a$ is 40% less than the number $b$. Which expression represents $a$ in terms of $b$?',
    [
      ['$a$ ni $b$ orqali yozish: $b$ dan 40 % kam', 'Записать $a$ через $b$: на 40 % меньше $b$'],
      ['$a$ — $b$ ning 40 % i', '$a$ составляет 40 % от $b$'],
      ['$b$ ni $a$ orqali yozish', 'Записать $b$ через $a$'],
      ["$a$ $b$ dan 40 % ko'p", '$a$ на 40 % больше $b$'],
    ],
    [
      "«40% less than» — $0.6b$, «40% of» esa $0.4b$. Shu ikki iborani ko'p adashtirishadi.",
      '«40% less than» — это $0.6b$, а «40% of» — $0.4b$. Эти обороты часто путают.',
    ],
    [
      'Write $a$ using $b$: 40% below $b$',
      '$a$ is 40% of $b$',
      'Write $b$ using $a$',
      '$a$ is 40% above $b$',
    ],
  ),
  item(
    'percent-increase',
    'sat-psda-percent',
    'The price of a ticket increased from 40 dollars to 50 dollars. By what percent did the price increase?',
    [
      ['Narx necha foizga oshgani', 'На сколько процентов выросла цена'],
      ['Narx necha dollarga oshgani', 'На сколько долларов выросла цена'],
      ['Yangi narx eskisining necha foizi', 'Сколько процентов новая цена от старой'],
      ['Eski narx yangisining necha foizi', 'Сколько процентов старая цена от новой'],
    ],
    [
      "O'zgarish eski narxga bo'linadi: $\\frac{10}{40}$, ya'ni 25 %.",
      'Изменение делят на старую цену: $\\frac{10}{40}$, то есть 25 %.',
    ],
    [
      'The percent by which the price rose',
      'The dollar amount it rose',
      'The new price as a percent of the old',
      'The old price as a percent of the new',
    ],
  ),
  item(
    'given-that',
    'sat-psda-probability',
    'Of the students in the table, one student who plays a sport is selected at random. What is the probability that this student is in grade 11?',
    [
      [
        "Sport bilan shug'ullanuvchilar ichida 11-sinf ulushi",
        'Доля 11 класса среди тех, кто занимается спортом',
      ],
      ["Hamma o'quvchilar ichida 11-sinf ulushi", 'Доля 11 класса среди всех'],
      ['11-sinf ichida sportchilar ulushi', 'Доля спортсменов в 11 классе'],
      [
        'Hamma ichida 11-sinf sportchilari ulushi',
        'Доля спортсменов-одиннадцатиклассников среди всех',
      ],
    ],
    [
      'Tanlash faqat sportchilar orasidan, demak maxraj — sportchilar soni.',
      'Выбирают только из спортсменов, значит, знаменатель — число спортсменов.',
    ],
    [
      'Grade 11 among students who play a sport',
      'Grade 11 among all students',
      'Athletes within grade 11',
      'Grade 11 athletes among all students',
    ],
  ),
  item(
    'margin',
    'sat-psda-inference',
    'An estimated 54% of voters support a proposal, with an associated margin of error of 4%. Which of the following is the most appropriate conclusion?',
    [
      [
        "Haqiqiy ulush 50 % va 58 % orasida bo'lishi ehtimoliy",
        'Истинная доля, вероятно, от 50 % до 58 %',
      ],
      ['Ovoz beruvchilarning aynan 54 % i rozi', 'Согласны ровно 54 % избирателей'],
      ["4 % kishi noto'g'ri javob bergan", '4 % людей ответили неверно'],
      ['Kamida 58 % kishi rozi', 'Согласны не менее 58 %'],
    ],
    [
      '«margin of error» — baho atrofidagi oraliq: $54 \\pm 4$.',
      '«margin of error» — интервал вокруг оценки: $54 \\pm 4$.',
    ],
    [
      'The true share is likely between 50% and 58%',
      'Exactly 54% of voters agree',
      '4% of people answered wrongly',
      'At least 58% agree',
    ],
  ),
  item(
    'generalize',
    'sat-psda-claims',
    'A random sample of 90 members of a sports club was surveyed. What is the largest population to which the results can be generalized?',
    [
      [
        "Natijani qo'llash mumkin bo'lgan eng katta guruh",
        'Самая большая группа, на которую можно перенести результат',
      ],
      ["Aholisi eng ko'p shahar", 'Город с наибольшим населением'],
      ["So'ralgan odamlar soni", 'Число опрошенных'],
      ["Klub a'zolarining eng ko'p soni", 'Наибольшее число членов клуба'],
    ],
    [
      "«population» bu yerda aholi emas, xulosa qilinadigan guruh. Tanlash klubdan, demak klub a'zolari.",
      '«population» здесь не население, а группа для вывода. Выбирали из клуба — значит, члены клуба.',
    ],
    [
      'The biggest group the result applies to',
      'The city with the most people',
      'The number of people surveyed',
      'The largest number of club members',
    ],
  ),
  item(
    'std-dev',
    'sat-psda-one-var',
    'Data set A: 10, 10, 11, 11. Data set B: 2, 8, 13, 19. Which statement best compares the standard deviations of the two data sets?',
    [
      ["Qaysi to'plam ko'proq tarqoq", 'Какой набор более разбросан'],
      ["Qaysi to'plamning o'rtachasi katta", 'У какого набора больше среднее'],
      ["Qaysi to'plamda sonlar ko'p", 'В каком наборе больше чисел'],
      ["Qaysi to'plamning medianasi katta", 'У какого набора больше медиана'],
    ],
    [
      "«standard deviation» — tarqoqlik o'lchovi. Hisoblash shart emas: B da sonlar o'rtachadan uzoqroq.",
      '«standard deviation» — мера разброса. Считать не нужно: в B числа дальше от среднего.',
    ],
    [
      'Which set is more spread out',
      'Which set has the greater mean',
      'Which set has more numbers',
      'Which set has the greater median',
    ],
  ),
  item(
    'predicted',
    'sat-psda-two-var',
    'The scatterplot shows the relationship between $x$ and $y$, and a line of best fit is also shown. For $x = 6$, what is the predicted value of $y$?',
    [
      ["$x = 6$ da to'g'ri chiziqdagi $y$", 'Значение $y$ на прямой при $x = 6$'],
      ['$x = 6$ dagi nuqtaning $y$ qiymati', 'Значение $y$ у точки с $x = 6$'],
      ['Chiziqning burchak koeffitsiyenti', 'Угловой коэффициент прямой'],
      ['$y = 6$ dagi $x$', 'Значение $x$ при $y = 6$'],
    ],
    [
      "«predicted» — model bashorati, chiziqdan o'qiladi. Nuqtaning o'zi «actual» bo'ladi.",
      '«predicted» — прогноз модели, его читают по прямой. Сама точка — «actual».',
    ],
    [
      'The $y$ on the line at $x = 6$',
      'The $y$ of the data point at $x = 6$',
      'The slope of the line',
      'The $x$ when $y = 6$',
    ],
  ),
  item(
    'for-every',
    'sat-psda-ratios',
    'A recipe uses 3 cups of flour for every 2 cups of milk. How many cups of milk are needed for 12 cups of flour?',
    [
      ['12 stakan unga kerak sut miqdori', 'Сколько молока нужно на 12 чашек муки'],
      ['12 stakan sutga kerak un miqdori', 'Сколько муки нужно на 12 чашек молока'],
      ['Un va sutning umumiy miqdori', 'Всего муки и молока'],
      ['Un va sut nisbati', 'Отношение муки к молоку'],
    ],
    [
      "«How many cups of milk» — sut so'ralyapti. Nisbat $\\frac{3}{2} = \\frac{12}{m}$.",
      '«How many cups of milk» — спрашивают молоко. Пропорция $\\frac{3}{2} = \\frac{12}{m}$.',
    ],
    [
      'Milk needed for 12 cups of flour',
      'Flour needed for 12 cups of milk',
      'Total flour and milk',
      'The ratio of flour to milk',
    ],
  ),
  item(
    'square-units',
    'sat-psda-ratios',
    'A garden has an area of 6 square yards. What is the area of the garden, in square feet? (1 yard = 3 feet)',
    [
      ['Yuzani kvadrat futda yozish', 'Записать площадь в квадратных футах'],
      ['Tomonini futda topish', 'Найти сторону в футах'],
      ['Perimetrni topish', 'Найти периметр'],
      ['Yuzani kvadrat yardda topish', 'Найти площадь в квадратных ярдах'],
    ],
    [
      '«in square feet» — javob birligi. Yuzada koeffitsiyent ikki marta: $6 \\cdot 9$.',
      '«in square feet» — единица ответа. Для площади коэффициент берут дважды: $6 \\cdot 9$.',
    ],
    [
      'Write the area in square feet',
      'Find the side in feet',
      'Find the perimeter',
      'Find the area in square yards',
    ],
  ),
  item(
    'remaining',
    'sat-alg-linear-eq-2',
    'A theater sold adult tickets for 15 dollars and child tickets for 9 dollars, for a total of 1,260 dollars. If 60 adult tickets were sold, how many child tickets were sold?',
    [
      ['Sotilgan bolalar chiptasi soni', 'Число проданных детских билетов'],
      ['Bolalar chiptasidan tushgan pul', 'Выручка от детских билетов'],
      ['Jami chiptalar soni', 'Общее число билетов'],
      ['Kattalar chiptasining narxi', 'Цена взрослого билета'],
    ],
    [
      "«how many child tickets» — dona soni so'ralyapti, pul emas.",
      '«how many child tickets» — спрашивают количество, а не деньги.',
    ],
    [
      'The number of child tickets sold',
      'The money from child tickets',
      'The total number of tickets',
      'The price of an adult ticket',
    ],
  ),
  item(
    'system-xy',
    'sat-alg-systems',
    'The solution to the given system of equations is $(x, y)$. What is the value of $3x - y$? $$5x + y = 21,\\quad 2x + 2y = 10$$',
    [
      ['$3x - y$ ifodaning qiymati', 'Значение выражения $3x - y$'],
      ['$(x; y)$ juftlik', 'Пара $(x; y)$'],
      ['Sistemaning yechimlari soni', 'Число решений системы'],
      ['$x$ ning qiymati', 'Значение $x$'],
    ],
    [
      "Sistemaning yechimi emas, ifoda so'raladi. Birinchi tenglamadan ikkinchisini ayirsangiz, $3x - y = 11$ darhol chiqadi.",
      'Спрашивают выражение, а не само решение. Вычтите второе уравнение из первого: сразу $3x - y = 11$.',
    ],
    ['The value of $3x - y$', 'The pair $(x, y)$', 'The number of solutions', 'The value of $x$'],
  ),
  item(
    'which-system',
    'sat-alg-systems',
    'A box contains 30 pens and pencils in total. Each pen costs 4 dollars and each pencil costs 1 dollar, and the total cost is 66 dollars. Which system of equations represents this situation?',
    [
      ['Masalaga mos sistemani tanlash', 'Выбрать систему, описывающую задачу'],
      ['Ruchkalar sonini topish', 'Найти число ручек'],
      ['Sistemani yechish', 'Решить систему'],
      ['Umumiy narxni topish', 'Найти общую стоимость'],
    ],
    [
      '«Which system represents» — faqat tuzish kerak: soni $x + y = 30$, narxi $4x + y = 66$.',
      '«Which system represents» — нужно только составить: количество $x + y = 30$, стоимость $4x + y = 66$.',
    ],
    [
      'Choose the system that matches the story',
      'Find the number of pens',
      'Solve the system',
      'Find the total cost',
    ],
  ),
  item(
    'perpendicular',
    'sat-alg-linear-eq-2',
    'Line $k$ is perpendicular to the line $y = 2x + 7$ and passes through the point $(4, 1)$. What is the $y$-intercept of line $k$?',
    [
      ["$k$ chiziq $y$ o'qini kesadigan nuqta", 'Точка, где прямая $k$ пересекает ось $y$'],
      ['$k$ chiziqning burchak koeffitsiyenti', 'Угловой коэффициент прямой $k$'],
      ["$k$ chiziq $x$ o'qini kesadigan nuqta", 'Точка, где прямая $k$ пересекает ось $x$'],
      ["$y = 2x + 7$ ning $y$ o'qi bilan kesishishi", 'Пересечение $y = 2x + 7$ с осью $y$'],
    ],
    [
      "Berilgan chiziq emas, $k$ haqida so'ralyapti. Qiyalik $-\\frac12$, keyin $x = 0$.",
      'Спрашивают про $k$, а не про данную прямую. Наклон $-\\frac12$, потом $x = 0$.',
    ],
    [
      'Where line $k$ meets the $y$-axis',
      'The slope of line $k$',
      'Where line $k$ meets the $x$-axis',
      'The $y$-intercept of $y = 2x + 7$',
    ],
  ),
  item(
    'arc',
    'sat-geo-circles',
    'Points $A$ and $B$ lie on a circle with center $O$ and radius 9. The measure of angle $AOB$ is $80^\\circ$. What is the length of minor arc $AB$?',
    [
      ['Kichik $AB$ yoyning uzunligi', 'Длина меньшей дуги $AB$'],
      ['$AB$ vatarning uzunligi', 'Длина хорды $AB$'],
      ['$AOB$ sektorning yuzi', 'Площадь сектора $AOB$'],
      ["Yoyning gradus o'lchovi", 'Градусная мера дуги'],
    ],
    [
      '«length of arc» — yoy uzunligi: $\\frac{80}{360} \\cdot 2\\pi r$. Vatar esa «chord».',
      '«length of arc» — длина дуги: $\\frac{80}{360} \\cdot 2\\pi r$. Хорда — это «chord».',
    ],
    [
      'The length of the shorter arc $AB$',
      'The length of chord $AB$',
      'The area of sector $AOB$',
      'The degree measure of the arc',
    ],
  ),
  item(
    'measure',
    'sat-geo-lines-angles',
    'In triangle $PQR$, the measure of angle $P$ is $48^\\circ$ and $PQ = PR$. What is the measure, in degrees, of angle $Q$?',
    [
      ['$Q$ burchak necha gradus', 'Сколько градусов в угле $Q$'],
      ['$PQ$ tomonning uzunligi', 'Длина стороны $PQ$'],
      ['$P$ burchak necha gradus', 'Сколько градусов в угле $P$'],
      ['Uchburchakning perimetri', 'Периметр треугольника'],
    ],
    [
      '«the measure of angle» — burchak kattaligi. $PQ = PR$, demak $Q$ va $R$ teng.',
      '«the measure of angle» — величина угла. $PQ = PR$, значит, углы $Q$ и $R$ равны.',
    ],
    [
      'How many degrees angle $Q$ has',
      'The length of side $PQ$',
      'How many degrees angle $P$ has',
      'The perimeter of the triangle',
    ],
  ),
  item(
    'sufficient',
    'sat-geo-lines-angles',
    'In triangles $ABC$ and $DEF$, angles $B$ and $E$ are congruent. Which additional piece of information is sufficient to prove that the triangles are similar?',
    [
      [
        "O'xshashlikni isbotlashga yetadigan qo'shimcha shart",
        'Дополнительное условие, которого хватит для подобия',
      ],
      ["O'xshash uchburchaklarning mos tomoni", 'Соответственная сторона подобных треугольников'],
      ['Uchburchaklar tengligining isboti', 'Доказательство равенства треугольников'],
      ['$B$ burchakning kattaligi', 'Величина угла $B$'],
    ],
    [
      "«sufficient» — yetarli. Yana bitta burchak teng bo'lsa, o'xshashlik isbotlanadi.",
      '«sufficient» — достаточно. Хватит ещё одной пары равных углов.',
    ],
    [
      'An extra fact that is enough to prove similarity',
      'A matching side of similar triangles',
      'A proof that the triangles are congruent',
      'The size of angle $B$',
    ],
  ),
  item(
    'scaled',
    'sat-geo-area-volume',
    'Each side length of square $X$ is 4 times the corresponding side length of square $Y$. The area of square $X$ is how many times the area of square $Y$?',
    [
      ['Yuzalar nisbati ($X$ ning yuzi / $Y$ ning yuzi)', 'Отношение площадей ($X$ к $Y$)'],
      ['Tomonlar nisbati', 'Отношение сторон'],
      ['$X$ kvadratning yuzi', 'Площадь квадрата $X$'],
      ['Perimetrlar nisbati', 'Отношение периметров'],
    ],
    [
      "«is how many times» — necha marta katta. Tomon 4 marta bo'lsa, yuza 16 marta.",
      '«is how many times» — во сколько раз. Сторона в 4 раза, значит, площадь в 16 раз.',
    ],
    [
      'The ratio of the areas ($X$ to $Y$)',
      'The ratio of the sides',
      'The area of square $X$',
      'The ratio of the perimeters',
    ],
  ),
  item(
    'trig-complement',
    'sat-geo-right-trig',
    'In right triangle $ABC$, angle $C$ is a right angle and $\\sin A = \\frac{5}{13}$. What is the value of $\\cos B$?',
    [
      ['$B$ burchakning kosinusi', 'Косинус угла $B$'],
      ['$A$ burchakning kosinusi', 'Косинус угла $A$'],
      ['$B$ burchak necha gradus', 'Сколько градусов в угле $B$'],
      ['$BC$ tomonning uzunligi', 'Длина стороны $BC$'],
    ],
    [
      "O'tkir burchaklar yig'indisi 90°, shuning uchun $\\cos B = \\sin A$. Hisoblash kerak emas.",
      'Острые углы в сумме дают 90°, поэтому $\\cos B = \\sin A$. Считать не нужно.',
    ],
    [
      'The cosine of angle $B$',
      'The cosine of angle $A$',
      'How many degrees angle $B$ has',
      'The length of side $BC$',
    ],
  ),
  item(
    'factor',
    'sat-adv-equivalent',
    'Which of the following is a factor of $x^2 - 3x - 28$?',
    [
      ["Ko'phadning ko'paytuvchisi", 'Множитель многочлена'],
      ["Ko'phadning ildizi", 'Корень многочлена'],
      ["Ko'phadning qiymati", 'Значение многочлена'],
      ["Eng katta umumiy bo'luvchi", 'Наибольший общий делитель'],
    ],
    [
      "«factor» — ko'paytuvchi, masalan $(x - 7)$. Ildiz esa $7$ («solution» yoki «zero»).",
      '«factor» — множитель, например $(x - 7)$. Корень — это $7$ («solution» или «zero»).',
    ],
    [
      'A factor of the polynomial',
      'A root of the polynomial',
      'A value of the polynomial',
      'The greatest common divisor',
    ],
  ),
  item(
    'identity',
    'sat-adv-equivalent',
    'The equation $(ax + 3)(5x - b) = 20x^2 + cx - 12$ is true for all values of $x$, where $a$, $b$, and $c$ are constants. What is the value of $a + b$?',
    [
      ["$a$ va $b$ yig'indisi", 'Сумма $a$ и $b$'],
      ['Tenglamaning yechimi $x$', 'Решение уравнения $x$'],
      ['$c$ ning qiymati', 'Значение $c$'],
      ['$x$ ning barcha qiymatlari', 'Все значения $x$'],
    ],
    [
      '«true for all values of $x$» — ayniyat: mos koeffitsiyentlar teng. $5a = 20$, $-3b = -12$.',
      '«true for all values of $x$» — тождество: коэффициенты равны. $5a = 20$, $-3b = -12$.',
    ],
    ['The sum of $a$ and $b$', 'The solution $x$', 'The value of $c$', 'All the values of $x$'],
  ),
  item(
    'shift',
    'sat-adv-nonlinear-func',
    'The graph of $y = g(x)$ is the result of shifting the graph of $y = f(x)$ up 3 units and left 2 units. Which equation defines $g$?',
    [
      ['Siljitilgan grafikning formulasi', 'Формула сдвинутого графика'],
      ["Boshlang'ich $f$ ning formulasi", 'Формула исходной $f$'],
      ['Grafiklar kesishish nuqtasi', 'Точка пересечения графиков'],
      ['$g(3)$ ning qiymati', 'Значение $g(3)$'],
    ],
    [
      'Yuqoriga 3 — $+3$, chapga 2 — $x + 2$: $g(x) = f(x + 2) + 3$.',
      'Вверх на 3 — $+3$, влево на 2 — $x + 2$: $g(x) = f(x + 2) + 3$.',
    ],
    [
      'The formula of the shifted graph',
      'The formula of the original $f$',
      'Where the graphs cross',
      'The value of $g(3)$',
    ],
  ),
  item(
    'doubles-every',
    'sat-adv-nonlinear-func',
    'A culture has 300 bacteria, and the number of bacteria doubles every 5 hours. Which function gives the number of bacteria after $t$ hours?',
    [
      ['$t$ soatdan keyingi sonni beradigan formula', 'Формула числа бактерий через $t$ часов'],
      ['5 soatdan keyingi son', 'Число бактерий через 5 часов'],
      ['Ikki baravar oshish uchun vaqt', 'Время удвоения'],
      ["Har soatda qo'shiladigan son", 'Сколько прибавляется за час'],
    ],
    [
      "«doubles every 5 hours»: ko'rsatkich $\\frac{t}{5}$, formula $300 \\cdot 2^{t/5}$.",
      '«doubles every 5 hours»: показатель $\\frac{t}{5}$, формула $300 \\cdot 2^{t/5}$.',
    ],
    [
      'A formula for the number after $t$ hours',
      'The number after 5 hours',
      'The doubling time',
      'How many are added each hour',
    ],
  ),
];
