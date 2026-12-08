/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 9 (401–450)
 * Trilingual (UZ / RU / EN) • Spoiler-Free Tasks & Explicit Sort Requirements
 */
(function (root) {
  const list = [
  {
    "id": 401,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "OVER Butun Jadval O'rtachasi",
    "story": "Mock Q9 asosi: `GROUP BY` qatorlarni siqib kamaytiradi, `OVER ()` esa har bir qatorni saqlab qolib yoniga agregatni chiqaradi!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, butun jadval bo'yicha o'rtacha qiymat (2 xonagacha yaxlitlab) (`avg_captain_sal`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, ROUND(AVG(salary) OVER (), 2) AS avg_captain_sal FROM employee WHERE job_title = 'CAPTAIN' ORDER BY salary DESC",
    "hint": "`ROUND(AVG(salary) OVER (), 2)` yozing.",
    "tags": [
      "WINDOW",
      "OVER",
      "MOCK_Q9"
    ],
    "solutions": [
      "SELECT last_name, salary, ROUND(AVG(salary) OVER (), 2) AS avg_captain_sal FROM employee WHERE job_title = 'CAPTAIN' ORDER BY salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, butun jadval bo'yicha o'rtacha qiymat (2 xonagacha yaxlitlab) (`avg_captain_sal`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ROUND(AVG(salary) OVER (), 2)` yozing.",
    "titleEn": "Window Function basics: OVER whole / entire table average",
    "titleRu": "Window Function основы: OVER целый / вся таблица среднее",
    "taskEn": "From `employee`, output: `last_name`, `salary`, average across all selected rows (rounded to 2 decimals) (`avg_captain_sal`). Filter conditions: `job_title` equals 'CAPTAIN'. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `salary`, среднее по всей выборке (округлено до 2 знака) (`avg_captain_sal`). Условия отбора: `job_title` равно 'CAPTAIN'. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ROUND(AVG(salary) OVER (), 2)` write.",
    "hintRu": "`ROUND(AVG(salary) OVER (), 2)` написать.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 402,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Guruh Ichidagi Soni va O'rtachasi",
    "story": "Endi `OVER (PARTITION BY job_title)` orqali har bir xodimning yonida o'z lavozimidagi jami xodimlar sonini ko'rsating.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, har bir `job_title` kesimida jami qatorlar soni (`role_count`), har bir `job_title` kesimida o'rtacha qiymat (2 xonagacha yaxlitlab) (`role_avg`). Shart(lar): `job_title` ('CAPTAIN', 'ENGINEER', 'ANALYST') lardan biri. Natijani `job_title` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COUNT(*) OVER (PARTITION BY job_title) AS role_count, ROUND(AVG(salary) OVER (PARTITION BY job_title), 2) AS role_avg FROM employee WHERE job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST') ORDER BY job_title, salary DESC",
    "hint": "`COUNT(*) OVER (PARTITION BY job_title)`.",
    "tags": [
      "PARTITION_BY",
      "WINDOW",
      "MOCK_Q9"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COUNT(*) OVER (PARTITION BY job_title) AS role_count, ROUND(AVG(salary) OVER (PARTITION BY job_title), 2) AS role_avg FROM employee WHERE job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST') ORDER BY job_title, salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, har bir `job_title` kesimida jami qatorlar soni (`role_count`), har bir `job_title` kesimida o'rtacha qiymat (2 xonagacha yaxlitlab) (`role_avg`). Shart(lar): `job_title` ('CAPTAIN', 'ENGINEER', 'ANALYST') lardan biri. Natijani `job_title` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`COUNT(*) OVER (PARTITION BY job_title)`.",
    "titleEn": "group inside count and average",
    "titleRu": "группа внутри количество и среднее",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, row count per `job_title` (`role_count`), average per `job_title` (rounded to 2 decimals) (`role_avg`). Filter conditions: `job_title` is one of ('CAPTAIN', 'ENGINEER', 'ANALYST'). Sort results by `job_title` (ascending), then `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, количество строк в группе `job_title` (`role_count`), среднее в группе `job_title` (округлено до 2 знака) (`role_avg`). Условия отбора: `job_title` входит в ('CAPTAIN', 'ENGINEER', 'ANALYST'). Отсортируйте результат по `job_title` (по возрастанию), затем по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`COUNT(*) OVER (PARTITION BY job_title)`.",
    "hintRu": "`COUNT(*) OVER (PARTITION BY job_title)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 403,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "RANK OVER: Bo'sh Joy Qoldiruvchi Reyting",
    "story": "Mock Q9 da `RANK()` teng qiymatlarga bir xil o'rin beradi va keyingisini sakrab o'tadi (masalan: 1, 2, 2, 4).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `base_airport`, `salary`, har bir `base_airport` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`sal_rank`). Shart(lar): `base_airport` ('LHR', 'TAS') lardan biri. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `sal_rank` bo'yicha o'sish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, base_airport, salary, RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC) AS sal_rank FROM employee WHERE base_airport IN ('LHR', 'TAS') ORDER BY base_airport, sal_rank, last_name",
    "hint": "`RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC)`.",
    "tags": [
      "RANK",
      "WINDOW",
      "MOCK_Q9"
    ],
    "solutions": [
      "SELECT last_name, base_airport, salary, RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC) AS sal_rank FROM employee WHERE base_airport IN ('LHR', 'TAS') ORDER BY base_airport, sal_rank, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `base_airport`, `salary`, har bir `base_airport` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`sal_rank`). Shart(lar): `base_airport` ('LHR', 'TAS') lardan biri. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `sal_rank` bo'yicha o'sish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC)`.",
    "titleEn": "RANK OVER: with gaps rank",
    "titleRu": "RANK OVER: с пропусками рейтинг",
    "taskEn": "From `employee`, output: `last_name`, `base_airport`, `salary`, ranking per `base_airport` (with gaps on ties) (`sal_rank`). Filter conditions: `base_airport` is one of ('LHR', 'TAS'). Sort results by `base_airport` (ascending), then `sal_rank` (ascending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `base_airport`, `salary`, рейтинг в группе `base_airport` (с пропусками при равенстве) (`sal_rank`). Условия отбора: `base_airport` входит в ('LHR', 'TAS'). Отсортируйте результат по `base_airport` (по возрастанию), затем по `sal_rank` (по возрастанию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC)`.",
    "hintRu": "`RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 404,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "DENSE_RANK vs RANK Farqi",
    "story": "`DENSE_RANK()` teng qiymatlardan keyin raqamni sakramaydi (1, 2, 2, 3).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, butun jadval bo'yicha reytingi (teng qiymatlarda bo'sh o'rin bilan) (`rnk`), butun jadval bo'yicha zich reytingi (bo'sh o'rinsiz) (`dense_rnk`), butun jadval bo'yicha tartib raqami (`row_num`). Shart(lar): `job_title` ('MANAGER', 'FIRST OFFICER') lardan biri. Natijani `row_num` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, RANK() OVER (ORDER BY salary DESC) AS rnk, DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rnk, ROW_NUMBER() OVER (ORDER BY salary DESC, emp_id) AS row_num FROM employee WHERE job_title IN ('MANAGER', 'FIRST OFFICER') ORDER BY row_num",
    "hint": "Uchala reyting funksiyasini (`RANK`, `DENSE_RANK`, `ROW_NUMBER`) yonma-yon qo'ying.",
    "tags": [
      "RANK",
      "DENSE_RANK",
      "ROW_NUMBER"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, RANK() OVER (ORDER BY salary DESC) AS rnk, DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rnk, ROW_NUMBER() OVER (ORDER BY salary DESC, emp_id) AS row_num FROM employee WHERE job_title IN ('MANAGER', 'FIRST OFFICER') ORDER BY row_num"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, butun jadval bo'yicha reytingi (teng qiymatlarda bo'sh o'rin bilan) (`rnk`), butun jadval bo'yicha zich reytingi (bo'sh o'rinsiz) (`dense_rnk`), butun jadval bo'yicha tartib raqami (`row_num`). Shart(lar): `job_title` ('MANAGER', 'FIRST OFFICER') lardan biri. Natijani `row_num` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Uchala reyting funksiyasini (`RANK`, `DENSE_RANK`, `ROW_NUMBER`) yonma-yon qo'ying.",
    "titleEn": "DENSE_RANK vs RANK difference",
    "titleRu": "DENSE_RANK vs RANK различие",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, ranking across all selected rows (with gaps on ties) (`rnk`), dense ranking across all selected rows (no gaps) (`dense_rnk`), sequential row number across all selected rows (`row_num`). Filter conditions: `job_title` is one of ('MANAGER', 'FIRST OFFICER'). Sort results by `row_num` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, рейтинг по всей выборке (с пропусками при равенстве) (`rnk`), плотный рейтинг по всей выборке (без пропусков) (`dense_rnk`), порядковый номер по всей выборке (`row_num`). Условия отбора: `job_title` входит в ('MANAGER', 'FIRST OFFICER'). Отсортируйте результат по `row_num` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "Uchala rank function (`RANK`, `DENSE_RANK`, `ROW_NUMBER`) yonma-yon place / put.",
    "hintRu": "Uchala рейтинг функция (`RANK`, `DENSE_RANK`, `ROW_NUMBER`) yonma-yon поставьте.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 405,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Running Total: SUM(...) OVER (ORDER BY ...) Asosi",
    "story": "Xodimlarning `hire_date` bo'yicha ortib boruvchi umumiy maosh yig'indisi (Running Total).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `hire_date`, `salary`, butun jadval bo'yicha ketma-ket satrma-satr yig'indi (`running_salary`). Shart(lar): `base_airport` qiymati 'TAS' ga teng. Natijani `hire_date` bo'yicha o'sish, teng bo'lsa `emp_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, hire_date, salary, SUM(salary) OVER (ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS running_salary FROM employee WHERE base_airport = 'TAS' ORDER BY hire_date, emp_id",
    "hint": "`ROWS UNBOUNDED PRECEDING` bittadan qo'shishni kafolatlaydi.",
    "tags": [
      "RUNNING_TOTAL",
      "ROWS_UNBOUNDED",
      "MOCK_Q9"
    ],
    "solutions": [
      "SELECT last_name, hire_date, salary, SUM(salary) OVER (ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS running_salary FROM employee WHERE base_airport = 'TAS' ORDER BY hire_date, emp_id"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `hire_date`, `salary`, butun jadval bo'yicha ketma-ket satrma-satr yig'indi (`running_salary`). Shart(lar): `base_airport` qiymati 'TAS' ga teng. Natijani `hire_date` bo'yicha o'sish, teng bo'lsa `emp_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ROWS UNBOUNDED PRECEDING` bittadan qo'shishni kafolatlaydi.",
    "titleEn": "Running Total: SUM(...) OVER (ORDER BY ...) basics",
    "titleRu": "Running Total: SUM(...) OVER (ORDER BY ...) основы",
    "taskEn": "From `employee`, output: `last_name`, `hire_date`, `salary`, row-by-row running total across all selected rows (`running_salary`). Filter conditions: `base_airport` equals 'TAS'. Sort results by `hire_date` (ascending), then `emp_id` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `hire_date`, `salary`, построчный накопительный итог по всей выборке (`running_salary`). Условия отбора: `base_airport` равно 'TAS'. Отсортируйте результат по `hire_date` (по возрастанию), затем по `emp_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ROWS UNBOUNDED PRECEDING` one qo'shishni kafolatlaydi.",
    "hintRu": "`ROWS UNBOUNDED PRECEDING` один qo'shishni kafolatlaydi.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 406,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Ichida Running Total",
    "story": "Har bir `base_airport` guruhining o'z ichida alohida noldan boshlanuvchi running total hisoblaymiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, `last_name`, `hire_date`, `salary`, har bir `base_airport` kesimida ketma-ket satrma-satr yig'indi (`dept_running_sal`). Shart(lar): `base_airport` ('MAN', 'TAS') lardan biri. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `hire_date` bo'yicha o'sish, teng bo'lsa `emp_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, last_name, hire_date, salary, SUM(salary) OVER (PARTITION BY base_airport ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS dept_running_sal FROM employee WHERE base_airport IN ('MAN', 'TAS') ORDER BY base_airport, hire_date, emp_id",
    "hint": "`PARTITION BY base_airport` + `ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING`.",
    "tags": [
      "RUNNING_TOTAL",
      "PARTITION_BY",
      "MOCK_Q9"
    ],
    "solutions": [
      "SELECT base_airport, last_name, hire_date, salary, SUM(salary) OVER (PARTITION BY base_airport ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS dept_running_sal FROM employee WHERE base_airport IN ('MAN', 'TAS') ORDER BY base_airport, hire_date, emp_id"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, `last_name`, `hire_date`, `salary`, har bir `base_airport` kesimida ketma-ket satrma-satr yig'indi (`dept_running_sal`). Shart(lar): `base_airport` ('MAN', 'TAS') lardan biri. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `hire_date` bo'yicha o'sish, teng bo'lsa `emp_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`PARTITION BY base_airport` + `ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING`.",
    "titleEn": "inside Running Total",
    "titleRu": "внутри Running Total",
    "taskEn": "From `employee`, output: `base_airport`, `last_name`, `hire_date`, `salary`, row-by-row running total per `base_airport` (`dept_running_sal`). Filter conditions: `base_airport` is one of ('MAN', 'TAS'). Sort results by `base_airport` (ascending), then `hire_date` (ascending), then `emp_id` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, `last_name`, `hire_date`, `salary`, построчный накопительный итог в группе `base_airport` (`dept_running_sal`). Условия отбора: `base_airport` входит в ('MAN', 'TAS'). Отсортируйте результат по `base_airport` (по возрастанию), затем по `hire_date` (по возрастанию), затем по `emp_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`PARTITION BY base_airport` + `ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING`.",
    "hintRu": "`PARTITION BY base_airport` + `ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 407,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "LEAD Funksiyasi: Keyingi Qator Qiymatini Olish",
    "story": "Mock Q9 dagi `LEAD(f.scheduled_departure)`: navbatdagi samolyot/xodim sanasini olish!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date`, butun jadval bo'yicha keyingi qatorning `hire_date` qiymati (`next_captain_hired`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `hire_date` bo'yicha o'sish, teng bo'lsa `emp_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, hire_date, LEAD(hire_date) OVER (ORDER BY hire_date, emp_id) AS next_captain_hired FROM employee WHERE job_title = 'CAPTAIN' ORDER BY hire_date, emp_id",
    "hint": "`LEAD(hire_date) OVER (ORDER BY hire_date, emp_id)`.",
    "tags": [
      "LEAD",
      "WINDOW",
      "MOCK_Q9"
    ],
    "solutions": [
      "SELECT first_name, last_name, hire_date, LEAD(hire_date) OVER (ORDER BY hire_date, emp_id) AS next_captain_hired FROM employee WHERE job_title = 'CAPTAIN' ORDER BY hire_date, emp_id"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date`, butun jadval bo'yicha keyingi qatorning `hire_date` qiymati (`next_captain_hired`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `hire_date` bo'yicha o'sish, teng bo'lsa `emp_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`LEAD(hire_date) OVER (ORDER BY hire_date, emp_id)`.",
    "titleEn": "LEAD function: next rows value retrieve",
    "titleRu": "LEAD функция: следующий строки значение получить",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `hire_date`, next row's `hire_date` across all selected rows (`next_captain_hired`). Filter conditions: `job_title` equals 'CAPTAIN'. Sort results by `hire_date` (ascending), then `emp_id` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `hire_date`, следующее значение (`hire_date`) по всей выборке (`next_captain_hired`). Условия отбора: `job_title` равно 'CAPTAIN'. Отсортируйте результат по `hire_date` (по возрастанию), затем по `emp_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`LEAD(hire_date) OVER (ORDER BY hire_date, emp_id)`.",
    "hintRu": "`LEAD(hire_date) OVER (ORDER BY hire_date, emp_id)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 408,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "LAG Funksiyasi: Oldingi Qator Bilan Farq",
    "story": "Har bir yangi samolyot va undan oldingi yetkazilgan samolyot o'rtasidagi kunlar farqi.",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date`, butun jadval bo'yicha oldingi qatorning `delivery_date` qiymati (`prev_del`), oldingi qatorga nisbatan `delivery_date` farqi (`days_since_prev`). Shart(lar): `type_code` ('A320', 'A321', 'A359') lardan biri. Natijani `delivery_date` bo'yicha o'sish, teng bo'lsa `aircraft_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, delivery_date, LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS prev_del, delivery_date - LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS days_since_prev FROM aircraft WHERE type_code IN ('A320', 'A321', 'A359') ORDER BY delivery_date, aircraft_id",
    "hint": "`LAG(delivery_date) OVER (...)` yozing.",
    "tags": [
      "LAG",
      "DATE_MATH",
      "WINDOW"
    ],
    "solutions": [
      "SELECT registration, delivery_date, LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS prev_del, delivery_date - LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS days_since_prev FROM aircraft WHERE type_code IN ('A320', 'A321', 'A359') ORDER BY delivery_date, aircraft_id"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date`, butun jadval bo'yicha oldingi qatorning `delivery_date` qiymati (`prev_del`), oldingi qatorga nisbatan `delivery_date` farqi (`days_since_prev`). Shart(lar): `type_code` ('A320', 'A321', 'A359') lardan biri. Natijani `delivery_date` bo'yicha o'sish, teng bo'lsa `aircraft_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`LAG(delivery_date) OVER (...)` yozing.",
    "titleEn": "LAG function: previous rows with difference",
    "titleRu": "LAG функция: предыдущий строки с различие",
    "taskEn": "From `aircraft`, output: `registration`, `delivery_date`, previous row's `delivery_date` across all selected rows (`prev_del`), difference in `delivery_date` since the previous row (`days_since_prev`). Filter conditions: `type_code` is one of ('A320', 'A321', 'A359'). Sort results by `delivery_date` (ascending), then `aircraft_id` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `delivery_date`, предыдущее значение (`delivery_date`) по всей выборке (`prev_del`), разница по `delivery_date` с предыдущей строкой (`days_since_prev`). Условия отбора: `type_code` входит в ('A320', 'A321', 'A359'). Отсортируйте результат по `delivery_date` (по возрастанию), затем по `aircraft_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`LAG(delivery_date) OVER (...)` write.",
    "hintRu": "`LAG(delivery_date) OVER (...)` написать.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 409,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Guruhning Umumiy Yig'indisidan Ulush (%)",
    "story": "`salary` ni `SUM(salary) OVER (PARTITION BY base_airport)` ga bo'lib har bir xodimning bazadagi maosh ulushini chiqaring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`share_pct`). Shart(lar): `base_airport` qiymati 'TAS' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport), 1) AS share_pct FROM employee WHERE base_airport = 'TAS' ORDER BY salary DESC",
    "hint": "`100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport)`.",
    "tags": [
      "WINDOW",
      "PERCENT"
    ],
    "solutions": [
      "SELECT last_name, salary, ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport), 1) AS share_pct FROM employee WHERE base_airport = 'TAS' ORDER BY salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`share_pct`). Shart(lar): `base_airport` qiymati 'TAS' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport)`.",
    "titleEn": "group overall sum Ulush (%)",
    "titleRu": "группа общий сумма Ulush (%)",
    "taskEn": "From `employee`, output: `last_name`, `salary`, percentage (rounded to 1 decimal) (`share_pct`). Filter conditions: `base_airport` equals 'TAS'. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `salary`, процент (округлено до 1 знака) (`share_pct`). Условия отбора: `base_airport` равно 'TAS'. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport)`.",
    "hintRu": "`100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 410,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "FIRST_VALUE Bilan Guruhdagi Eng Yuqori Maoshni Ko'rsatish",
    "story": "Har bir lavozimdagi eng yuqori maoshni `FIRST_VALUE(salary)` bilan har qator yoniga chiqaring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, har bir `job_title` kesimida eng birinchi (yetakchi) qiymat (`top_in_role`). Shart(lar): `job_title` ('ENGINEER', 'ANALYST') lardan biri. Natijani `job_title` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC) AS top_in_role FROM employee WHERE job_title IN ('ENGINEER', 'ANALYST') ORDER BY job_title, salary DESC",
    "hint": "`FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC)`.",
    "tags": [
      "FIRST_VALUE",
      "WINDOW"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC) AS top_in_role FROM employee WHERE job_title IN ('ENGINEER', 'ANALYST') ORDER BY job_title, salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, har bir `job_title` kesimida eng birinchi (yetakchi) qiymat (`top_in_role`). Shart(lar): `job_title` ('ENGINEER', 'ANALYST') lardan biri. Natijani `job_title` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC)`.",
    "titleEn": "FIRST_VALUE with group most higher / above salary show",
    "titleRu": "FIRST_VALUE с группа самый выше зарплата показать",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, top value per `job_title` (`top_in_role`). Filter conditions: `job_title` is one of ('ENGINEER', 'ANALYST'). Sort results by `job_title` (ascending), then `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, первое (наибольшее) значение в группе `job_title` (`top_in_role`). Условия отбора: `job_title` входит в ('ENGINEER', 'ANALYST'). Отсортируйте результат по `job_title` (по возрастанию), затем по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC)`.",
    "hintRu": "`FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 411,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Yo'nalishlar Ichida Masofa Bo'yicha Reyting (route)",
    "story": "Har bir hub (`origin_code`) bo'yicha yo'nalishlarni masofa kamayishi tartibida reytinglang (`RANK()`).",
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, `destination_code`, `distance_km`, har bir `origin_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`dist_rank`). Shart(lar): `origin_code` ('TAS', 'DXB') lardan biri. Natijani `origin_code` bo'yicha o'sish, teng bo'lsa `dist_rank` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT origin_code, destination_code, distance_km, RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC) AS dist_rank FROM route WHERE origin_code IN ('TAS', 'DXB') ORDER BY origin_code, dist_rank LIMIT 20",
    "hint": "`RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC)`.",
    "tags": [
      "RANK",
      "PARTITION_BY",
      "ROUTE"
    ],
    "solutions": [
      "SELECT origin_code, destination_code, distance_km, RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC) AS dist_rank FROM route WHERE origin_code IN ('TAS', 'DXB') ORDER BY origin_code, dist_rank LIMIT 20"
    ],
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, `destination_code`, `distance_km`, har bir `origin_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`dist_rank`). Shart(lar): `origin_code` ('TAS', 'DXB') lardan biri. Natijani `origin_code` bo'yicha o'sish, teng bo'lsa `dist_rank` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC)`.",
    "titleEn": "routes inside distance by rank (route)",
    "titleRu": "маршруты внутри дистанция по рейтинг (route)",
    "taskEn": "From `route`, output: `origin_code`, `destination_code`, `distance_km`, ranking per `origin_code` (with gaps on ties) (`dist_rank`). Filter conditions: `origin_code` is one of ('TAS', 'DXB'). Sort results by `origin_code` (ascending), then `dist_rank` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `origin_code`, `destination_code`, `distance_km`, рейтинг в группе `origin_code` (с пропусками при равенстве) (`dist_rank`). Условия отбора: `origin_code` входит в ('TAS', 'DXB'). Отсортируйте результат по `origin_code` (по возрастанию), затем по `dist_rank` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `route`",
    "hintEn": "`RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC)`.",
    "hintRu": "`RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 412,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Ta'mirlash Turi Ichida Narx Reytingi (DENSE_RANK)",
    "story": "Eng qimmat 3 ta ta'mirlash turini (`DENSE_RANK <= 3`) ajratish uchun derived table + window function ishlatamiz!",
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `cost`, har bir `event_type` kesimida zich reytingi (bo'sh o'rinsiz) (`drnk`). Shart(lar): `drnk` qiymati 2 dan kichik yoki teng. Natijani `event_type` bo'yicha o'sish, teng bo'lsa `drnk` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT x.event_id, x.event_type, x.cost, x.drnk FROM (SELECT event_id, event_type, cost, DENSE_RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS drnk FROM maintenance_event) x WHERE x.drnk <= 2 ORDER BY x.event_type, x.drnk",
    "hint": "Window funksiyani `WHERE` da bevosita ishlatib bo'lmaydi, `FROM (...) x` ichiga oling!",
    "tags": [
      "TOP_N_PER_GROUP",
      "DENSE_RANK"
    ],
    "solutions": [
      "SELECT x.event_id, x.event_type, x.cost, x.drnk FROM (SELECT event_id, event_type, cost, DENSE_RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS drnk FROM maintenance_event) x WHERE x.drnk <= 2 ORDER BY x.event_type, x.drnk"
    ],
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `cost`, har bir `event_type` kesimida zich reytingi (bo'sh o'rinsiz) (`drnk`). Shart(lar): `drnk` qiymati 2 dan kichik yoki teng. Natijani `event_type` bo'yicha o'sish, teng bo'lsa `drnk` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "Window funksiyani `WHERE` da bevosita ishlatib bo'lmaydi, `FROM (...) x` ichiga oling!",
    "titleEn": "maintenance type inside price rank (DENSE_RANK)",
    "titleRu": "техобслуживание тип внутри цена рейтинг (DENSE_RANK)",
    "taskEn": "From `maintenance_event`, output: `event_id`, `event_type`, `cost`, dense ranking per `event_type` (no gaps) (`drnk`). Filter conditions: `drnk` is less than or equal to 2. Sort results by `event_type` (ascending), then `drnk` (ascending).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `event_type`, `cost`, плотный рейтинг в группе `event_type` (без пропусков) (`drnk`). Условия отбора: `drnk` меньше или равно 2. Отсортируйте результат по `event_type` (по возрастанию), затем по `drnk` (по возрастанию).\n\n📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "Window function in `WHERE` bevosita use won't be, `FROM (...) x` into retrieve!",
    "hintRu": "Window функция в `WHERE` bevosita использовать не будет, `FROM (...) x` внутрь получить!",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 413,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Yanvar 2025 Parvozlarida Kechikish va Guruh Soni",
    "story": "Mock Q9 ga bevosita yaqinlashamiz: Yanvar 2025 parvozlarida manzildagi reyslar soni (`COUNT(*) OVER`).",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 20",
    "hint": "`COUNT(*) OVER (PARTITION BY r.destination_code)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "COUNT_OVER"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 20"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`COUNT(*) OVER (PARTITION BY r.destination_code)`.",
    "titleEn": "January 2025 flights delay and group count",
    "titleRu": "январь 2025 рейсы задержка и группа количество",
    "taskEn": "From `flight, route`, output: `flight_no`, `destination_code`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `destination_code`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`COUNT(*) OVER (PARTITION BY r.destination_code)`.",
    "hintRu": "`COUNT(*) OVER (PARTITION BY r.destination_code)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 414,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Yanvar 2025 Parvozlarida Kechikish Running Total",
    "story": "Mock Q9 dagi eng muhim noziklik: `ROWS UNBOUNDED PRECEDING` va `f.scheduled_departure, f.flight_id` tartibi.",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25",
    "hint": "`ROWS UNBOUNDED PRECEDING` teng qiymatlarni bittadan qo'shadi.",
    "tags": [
      "MOCK_Q9_DRILL",
      "RUNNING_TOTAL"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`ROWS UNBOUNDED PRECEDING` teng qiymatlarni bittadan qo'shadi.",
    "titleEn": "January 2025 flights delay Running Total",
    "titleRu": "январь 2025 рейсы задержка Running Total",
    "taskEn": "From `flight, route`, output: `flight_no`, `destination_code`, departure delay in whole minutes (`delay_minutes`), row-by-row running total per `destination_code` (`running_delay`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending). Return only the top 25 rows.\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `destination_code`, задержка вылета в целых минутах (`delay_minutes`), построчный накопительный итог в группе `destination_code` (`running_delay`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию). Выведите только первые 25 строк.\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`ROWS UNBOUNDED PRECEDING` equal value one add.",
    "hintRu": "`ROWS UNBOUNDED PRECEDING` равно значение один добавить.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 415,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Yanvar 2025 Parvozlarida Keyingi Parvoz (LEAD)",
    "story": "Xuddi shu manzilga (`r.destination_code`) navbatdagi reys qachon uchadi?",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, `scheduled_departure`, har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, f.scheduled_departure, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25",
    "hint": "`LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "LEAD"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, f.scheduled_departure, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, `scheduled_departure`, har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "titleEn": "January 2025 flights next flights (LEAD)",
    "titleRu": "январь 2025 рейсы следующий рейсы (LEAD)",
    "taskEn": "From `flight, route`, output: `flight_no`, `destination_code`, `scheduled_departure`, next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending). Return only the top 25 rows.\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `destination_code`, `scheduled_departure`, следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию). Выведите только первые 25 строк.\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "hintRu": "`LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 416,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Yanvar 2025 Kechikish Reytingi (RANK OVER PARTITION)",
    "story": "Har bir manzilda eng ko'p kechikkan reys `delay_rank = 1` bo'lishi kerak (`ORDER BY (actual_departure - scheduled_departure) DESC`).",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `delay_rank` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, delay_rank, f.flight_id LIMIT 25",
    "hint": "`RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "RANK"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, delay_rank, f.flight_id LIMIT 25"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `delay_rank` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC)`.",
    "titleEn": "January 2025 delay rank (RANK OVER PARTITION)",
    "titleRu": "январь 2025 задержка рейтинг (RANK OVER PARTITION)",
    "taskEn": "From `flight, route`, output: `flight_no`, `destination_code`, departure delay in whole minutes (`delay_minutes`), ranking per `destination_code` (with gaps on ties) (`delay_rank`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `delay_rank` (ascending), then `flight_id` (ascending). Return only the top 25 rows.\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `destination_code`, задержка вылета в целых минутах (`delay_minutes`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `delay_rank` (по возрастанию), затем по `flight_id` (по возрастанию). Выведите только первые 25 строк.\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC)`.",
    "hintRu": "`RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 417,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Aprel 2025 Parvozlarida 4 ta Window Funksiya (G-SKEB va Boshqalar)",
    "story": "Endi Yanvar o'rniga Aprel 1–10 (`2025-04-01`..`2025-04-11`) davri uchun Mock Q9 ning barcha 4 ta oyna funksiyasini sinab ko'ring!",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "Mock Q9 ni `2025-04-01`..`2025-04-11` oralig'i uchun yozing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "APRIL"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "Mock Q9 ni `2025-04-01`..`2025-04-11` oralig'i uchun yozing.",
    "titleEn": "April 2025 flights 4 ta Window function (G-SKEB and other)",
    "titleRu": "апрель 2025 рейсы 4 ta Window функция (G-SKEB и другой)",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "Mock Q9 ni `2025-04-01`..`2025-04-11` range for write.",
    "hintRu": "Mock Q9 ni `2025-04-01`..`2025-04-11` диапазон для написать.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 418,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "r.origin_code (Jo'nash Aeroporti Bo'yicha Oyna)",
    "story": "Manzil o'rniga jo'nash aeroporti (`r.origin_code`) bo'yicha `PARTITION BY` qilib Mock Q9 funksiyalarini bajaring.",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `origin_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `origin_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `origin_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `origin_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `origin_code` qiymati 'TAS' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.origin_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.origin_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'TAS' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id",
    "hint": "`PARTITION BY r.origin_code` ishlating.",
    "tags": [
      "MOCK_Q9_DRILL",
      "TAS"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.origin_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.origin_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'TAS' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `origin_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `origin_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `origin_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `origin_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `origin_code` qiymati 'TAS' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`PARTITION BY r.origin_code` ishlating.",
    "titleEn": "r.origin_code (Jo'nash airports by window)",
    "titleRu": "r.origin_code (Jo'nash аэропорты по окно)",
    "taskEn": "From `flight, route`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, departure delay in whole minutes (`delay_minutes`), row count per `origin_code` (`flights_in_group`), row-by-row running total per `origin_code` (`running_delay`), ranking per `origin_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `origin_code` (`next_departure`). Filter conditions: `origin_code` equals 'TAS'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `origin_code` (`flights_in_group`), построчный накопительный итог в группе `origin_code` (`running_delay`), рейтинг в группе `origin_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `origin_code` (`next_departure`). Условия отбора: `origin_code` равно 'TAS'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`PARTITION BY r.origin_code` use.",
    "hintRu": "`PARTITION BY r.origin_code` использовать.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 419,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "a.registration (Samolyot Kesimida Oyna Funksiyalari)",
    "story": "Har bir samolyotning yanvar 2025 parvozlaridagi ketma-ket kechikishlari va navbatdagi reysi.",
    "taskUz": "`flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `flight_no`, `scheduled_departure`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `registration` kesimida jami qatorlar soni (`plane_flights`), har bir `registration` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `registration` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_flight`). Shart(lar): `registration` ('G-SKAA', 'G-SKAB') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `registration` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "SELECT a.registration, f.flight_no, f.scheduled_departure, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY a.registration) AS plane_flights, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, LEAD(f.scheduled_departure) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id) AS next_flight FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration IN ('G-SKAA', 'G-SKAB') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY a.registration, f.scheduled_departure, f.flight_id",
    "hint": "`PARTITION BY a.registration` bilan guruhlang.",
    "tags": [
      "MOCK_Q9_DRILL",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT a.registration, f.flight_no, f.scheduled_departure, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY a.registration) AS plane_flights, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, LEAD(f.scheduled_departure) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id) AS next_flight FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration IN ('G-SKAA', 'G-SKAB') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY a.registration, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `flight_no`, `scheduled_departure`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `registration` kesimida jami qatorlar soni (`plane_flights`), har bir `registration` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `registration` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_flight`). Shart(lar): `registration` ('G-SKAA', 'G-SKAB') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `registration` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "explanation": "`PARTITION BY a.registration` bilan guruhlang.",
    "titleEn": "a.registration (aircraft breakdown window functions)",
    "titleRu": "a.registration (самолёты разрез оконные функции)",
    "taskEn": "From `flight, aircraft`, output: `registration`, `flight_no`, `scheduled_departure`, departure delay in whole minutes (`delay_minutes`), row count per `registration` (`plane_flights`), row-by-row running total per `registration` (`running_delay`), next row's `scheduled_departure` per `registration` (`next_flight`). Filter conditions: `registration` is one of ('G-SKAA', 'G-SKAB'); `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `registration` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "Из `flight, aircraft` выведите: `registration`, `flight_no`, `scheduled_departure`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `registration` (`plane_flights`), построчный накопительный итог в группе `registration` (`running_delay`), следующее значение (`scheduled_departure`) в группе `registration` (`next_flight`). Условия отбора: `registration` входит в ('G-SKAA', 'G-SKAB'); `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `registration` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, aircraft`",
    "hintEn": "`PARTITION BY a.registration` with guruhlang.",
    "hintRu": "`PARTITION BY a.registration` с guruhlang.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 420,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "O'rtacha Kechikish Bilan Solishtirish (AVG OVER PARTITION)",
    "story": "Har bir reys kechikishi o'z manzilidagi o'rtacha kechikishdan (`AVG(...) OVER (PARTITION BY r.destination_code)`) necha daqiqa farq qiladi?",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_min`), uchish kechikishi butun daqiqalarda (`dest_avg_delay`). Shart(lar): `destination_code` ('DXB', 'LHR') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min, ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS dest_avg_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('DXB', 'LHR') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure",
    "hint": "`ROUND(AVG(...) OVER (PARTITION BY r.destination_code), 1)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "AVG_OVER"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min, ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS dest_avg_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('DXB', 'LHR') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_min`), uchish kechikishi butun daqiqalarda (`dest_avg_delay`). Shart(lar): `destination_code` ('DXB', 'LHR') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`ROUND(AVG(...) OVER (PARTITION BY r.destination_code), 1)`.",
    "titleEn": "average delay with compare (AVG OVER PARTITION)",
    "titleRu": "среднее задержка с сравнить (AVG OVER PARTITION)",
    "taskEn": "From `flight, route`, output: `flight_no`, `destination_code`, departure delay in whole minutes (`delay_min`), departure delay in whole minutes (`dest_avg_delay`). Filter conditions: `destination_code` is one of ('DXB', 'LHR'); `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `destination_code`, задержка вылета в целых минутах (`delay_min`), задержка вылета в целых минутах (`dest_avg_delay`). Условия отбора: `destination_code` входит в ('DXB', 'LHR'); `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`ROUND(AVG(...) OVER (PARTITION BY r.destination_code), 1)`.",
    "hintRu": "`ROUND(AVG(...) OVER (PARTITION BY r.destination_code), 1)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 421,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Bronlar Bo'yicha Running Total (booking)",
    "story": "Tasdiqlangan `WEB` bronlarining `booked_at` tartibida ortib boruvchi tushumi.",
    "taskUz": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `booked_at`, `total_amount`, butun jadval bo'yicha jami qatorlar soni (`web_cnt`), butun jadval bo'yicha ketma-ket satrma-satr yig'indi (`running_revenue`), butun jadval bo'yicha keyingi qatorning `booked_at` qiymati (`next_booking`). Shart(lar): `channel` qiymati 'WEB' ga teng; `status` qiymati 'CONFIRMED' ga teng. Natijani `booked_at` bo'yicha o'sish, teng bo'lsa `booking_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT booking_ref, booked_at, total_amount, COUNT(*) OVER () AS web_cnt, SUM(total_amount) OVER (ORDER BY booked_at, booking_id ROWS UNBOUNDED PRECEDING) AS running_revenue, LEAD(booked_at) OVER (ORDER BY booked_at, booking_id) AS next_booking FROM booking WHERE channel = 'WEB' AND status = 'CONFIRMED' ORDER BY booked_at, booking_id LIMIT 20",
    "hint": "Mock Q9 dagi `SUM ROWS` va `LEAD` ni `booking` da qo'llang.",
    "tags": [
      "WINDOW",
      "BOOKING"
    ],
    "solutions": [
      "SELECT booking_ref, booked_at, total_amount, COUNT(*) OVER () AS web_cnt, SUM(total_amount) OVER (ORDER BY booked_at, booking_id ROWS UNBOUNDED PRECEDING) AS running_revenue, LEAD(booked_at) OVER (ORDER BY booked_at, booking_id) AS next_booking FROM booking WHERE channel = 'WEB' AND status = 'CONFIRMED' ORDER BY booked_at, booking_id LIMIT 20"
    ],
    "task": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `booked_at`, `total_amount`, butun jadval bo'yicha jami qatorlar soni (`web_cnt`), butun jadval bo'yicha ketma-ket satrma-satr yig'indi (`running_revenue`), butun jadval bo'yicha keyingi qatorning `booked_at` qiymati (`next_booking`). Shart(lar): `channel` qiymati 'WEB' ga teng; `status` qiymati 'CONFIRMED' ga teng. Natijani `booked_at` bo'yicha o'sish, teng bo'lsa `booking_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "Mock Q9 dagi `SUM ROWS` va `LEAD` ni `booking` da qo'llang.",
    "titleEn": "bookings by Running Total (booking)",
    "titleRu": "бронирования по Running Total (booking)",
    "taskEn": "From `booking`, output: `booking_ref`, `booked_at`, `total_amount`, row count across all selected rows (`web_cnt`), row-by-row running total across all selected rows (`running_revenue`), next row's `booked_at` across all selected rows (`next_booking`). Filter conditions: `channel` equals 'WEB'; `status` equals 'CONFIRMED'. Sort results by `booked_at` (ascending), then `booking_id` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Из `booking` выведите: `booking_ref`, `booked_at`, `total_amount`, количество строк по всей выборке (`web_cnt`), построчный накопительный итог по всей выборке (`running_revenue`), следующее значение (`booked_at`) по всей выборке (`next_booking`). Условия отбора: `channel` равно 'WEB'; `status` равно 'CONFIRMED'. Отсортируйте результат по `booked_at` (по возрастанию), затем по `booking_id` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `booking`",
    "hintEn": "Mock Q9 in `SUM ROWS` and `LEAD` in `booking` apply.",
    "hintRu": "Mock Q9 в `SUM ROWS` и `LEAD` в `booking` применить.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 422,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Ta'mirlash Xarajatlari Bo'yicha Oyna Tahlili (maintenance_event)",
    "story": "Har bir `event_type` bo'yicha o'suvchi xarajat yig'indisi, narx reytingi va keyingi hodisa sanasi.",
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `event_date`, `cost`, har bir `event_type` kesimida jami qatorlar soni (`type_cnt`), har bir `event_type` kesimida ketma-ket satrma-satr yig'indi (`running_cost`), har bir `event_type` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`cost_rank`), har bir `event_type` kesimida keyingi qatorning `event_date` qiymati (`next_event`). Shart(lar): `event_type` ('AOG', 'C-CHECK') lardan biri. Natijani `event_type` bo'yicha o'sish, teng bo'lsa `event_date` bo'yicha o'sish, teng bo'lsa `event_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, event_type, event_date, cost, COUNT(*) OVER (PARTITION BY event_type) AS type_cnt, SUM(cost) OVER (PARTITION BY event_type ORDER BY event_date, event_id ROWS UNBOUNDED PRECEDING) AS running_cost, RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS cost_rank, LEAD(event_date) OVER (PARTITION BY event_type ORDER BY event_date, event_id) AS next_event FROM maintenance_event WHERE event_type IN ('AOG', 'C-CHECK') ORDER BY event_type, event_date, event_id LIMIT 25",
    "hint": "`event_type` bo'yicha `PARTITION BY` qiling.",
    "tags": [
      "MOCK_Q9_DRILL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, event_type, event_date, cost, COUNT(*) OVER (PARTITION BY event_type) AS type_cnt, SUM(cost) OVER (PARTITION BY event_type ORDER BY event_date, event_id ROWS UNBOUNDED PRECEDING) AS running_cost, RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS cost_rank, LEAD(event_date) OVER (PARTITION BY event_type ORDER BY event_date, event_id) AS next_event FROM maintenance_event WHERE event_type IN ('AOG', 'C-CHECK') ORDER BY event_type, event_date, event_id LIMIT 25"
    ],
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `event_date`, `cost`, har bir `event_type` kesimida jami qatorlar soni (`type_cnt`), har bir `event_type` kesimida ketma-ket satrma-satr yig'indi (`running_cost`), har bir `event_type` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`cost_rank`), har bir `event_type` kesimida keyingi qatorning `event_date` qiymati (`next_event`). Shart(lar): `event_type` ('AOG', 'C-CHECK') lardan biri. Natijani `event_type` bo'yicha o'sish, teng bo'lsa `event_date` bo'yicha o'sish, teng bo'lsa `event_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`event_type` bo'yicha `PARTITION BY` qiling.",
    "titleEn": "maintenance cost by window analysis (maintenance_event)",
    "titleRu": "техобслуживание расходы по окно анализ (maintenance_event)",
    "taskEn": "From `maintenance_event`, output: `event_id`, `event_type`, `event_date`, `cost`, row count per `event_type` (`type_cnt`), row-by-row running total per `event_type` (`running_cost`), ranking per `event_type` (with gaps on ties) (`cost_rank`), next row's `event_date` per `event_type` (`next_event`). Filter conditions: `event_type` is one of ('AOG', 'C-CHECK'). Sort results by `event_type` (ascending), then `event_date` (ascending), then `event_id` (ascending). Return only the top 25 rows.\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `event_type`, `event_date`, `cost`, количество строк в группе `event_type` (`type_cnt`), построчный накопительный итог в группе `event_type` (`running_cost`), рейтинг в группе `event_type` (с пропусками при равенстве) (`cost_rank`), следующее значение (`event_date`) в группе `event_type` (`next_event`). Условия отбора: `event_type` входит в ('AOG', 'C-CHECK'). Отсортируйте результат по `event_type` (по возрастанию), затем по `event_date` (по возрастанию), затем по `event_id` (по возрастанию). Выведите только первые 25 строк.\n\n📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`event_type` by `PARTITION BY` do / make.",
    "hintRu": "`event_type` по `PARTITION BY` сделайте.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 423,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Yo'lovchi Chiptalari: Fare Class Ichida Narx Reytingi va Running Total",
    "story": "Har bir `fare_class` bo'yicha chiptalarning `ticket_id` tartibida yig'iluvchi summasi.",
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `fare_class`, `price`, har bir `fare_class` kesimida jami qatorlar soni (`class_cnt`), har bir `fare_class` kesimida ketma-ket satrma-satr yig'indi (`running_sales`), har bir `fare_class` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`price_rank`). Natijani `fare_class` bo'yicha o'sish, teng bo'lsa `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, fare_class, price, COUNT(*) OVER (PARTITION BY fare_class) AS class_cnt, SUM(price) OVER (PARTITION BY fare_class ORDER BY ticket_id ROWS UNBOUNDED PRECEDING) AS running_sales, RANK() OVER (PARTITION BY fare_class ORDER BY price DESC) AS price_rank FROM ticket ORDER BY fare_class, ticket_id LIMIT 25",
    "hint": "`PARTITION BY fare_class`.",
    "tags": [
      "WINDOW",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, fare_class, price, COUNT(*) OVER (PARTITION BY fare_class) AS class_cnt, SUM(price) OVER (PARTITION BY fare_class ORDER BY ticket_id ROWS UNBOUNDED PRECEDING) AS running_sales, RANK() OVER (PARTITION BY fare_class ORDER BY price DESC) AS price_rank FROM ticket ORDER BY fare_class, ticket_id LIMIT 25"
    ],
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `fare_class`, `price`, har bir `fare_class` kesimida jami qatorlar soni (`class_cnt`), har bir `fare_class` kesimida ketma-ket satrma-satr yig'indi (`running_sales`), har bir `fare_class` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`price_rank`). Natijani `fare_class` bo'yicha o'sish, teng bo'lsa `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`PARTITION BY fare_class`.",
    "titleEn": "passengers tickets: Fare Class inside price rank and Running Total",
    "titleRu": "пассажиры билеты: Fare Class внутри цена рейтинг и Running Total",
    "taskEn": "From `ticket`, output: `ticket_id`, `fare_class`, `price`, row count per `fare_class` (`class_cnt`), row-by-row running total per `fare_class` (`running_sales`), ranking per `fare_class` (with gaps on ties) (`price_rank`). Sort results by `fare_class` (ascending), then `ticket_id` (ascending). Return only the top 25 rows.\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `ticket_id`, `fare_class`, `price`, количество строк в группе `fare_class` (`class_cnt`), построчный накопительный итог в группе `fare_class` (`running_sales`), рейтинг в группе `fare_class` (с пропусками при равенстве) (`price_rank`). Отсортируйте результат по `fare_class` (по возрастанию), затем по `ticket_id` (по возрастанию). Выведите только первые 25 строк.\n\n📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`PARTITION BY fare_class`.",
    "hintRu": "`PARTITION BY fare_class`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 424,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "LEAD Bilan Ikkita Parvoz Orasidagi Interfal (Sooat/Daqiqa)",
    "story": "Keyingi reys vaqtini `LEAD` bilan olib, ikkita reys orasidagi kutish vaqtini daqiqada hisoblang!",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, butun jadval bo'yicha keyingi qatorning `scheduled_departure` qiymati (`next_dep`), davomiyligi butun daqiqalarda (`gap_minutes`). Shart(lar): `destination_code` qiymati 'LHR' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS next_dep, ROUND(EXTRACT(EPOCH FROM (LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) - f.scheduled_departure)) / 60) AS gap_minutes FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id",
    "hint": "`LEAD(...) - f.scheduled_departure` ni `EXTRACT(EPOCH FROM ...)` ga bering.",
    "tags": [
      "LEAD",
      "EPOCH",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS next_dep, ROUND(EXTRACT(EPOCH FROM (LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) - f.scheduled_departure)) / 60) AS gap_minutes FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, butun jadval bo'yicha keyingi qatorning `scheduled_departure` qiymati (`next_dep`), davomiyligi butun daqiqalarda (`gap_minutes`). Shart(lar): `destination_code` qiymati 'LHR' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`LEAD(...) - f.scheduled_departure` ni `EXTRACT(EPOCH FROM ...)` ga bering.",
    "titleEn": "LEAD with two flights Orasidagi Interfal (Sooat/Daqiqa)",
    "titleRu": "LEAD с два рейсы Orasidagi Interfal (Sooat/Daqiqa)",
    "taskEn": "From `flight, route`, output: `flight_no`, `scheduled_departure`, next row's `scheduled_departure` across all selected rows (`next_dep`), duration in whole minutes (`gap_minutes`). Filter conditions: `destination_code` equals 'LHR'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `scheduled_departure`, следующее значение (`scheduled_departure`) по всей выборке (`next_dep`), длительность в целых минутах (`gap_minutes`). Условия отбора: `destination_code` равно 'LHR'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`LEAD(...) - f.scheduled_departure` to `EXTRACT(EPOCH FROM ...)` give.",
    "hintRu": "`LEAD(...) - f.scheduled_departure` к `EXTRACT(EPOCH FROM ...)` дать.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 425,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "LAG Bilan Oldingi Parvoz Kechikishini Solishtirish",
    "story": "Oldingi reysning kechikishini (`LAG(actual_departure - scheduled_departure)`) chiqaramiz.",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, uchish kechikishi butun daqiqalarda (`delay_minutes`), butun jadval bo'yicha oldingi qatorning uchish kechikishi butun daqiqalarda qiymati (`prev_delay`). Shart(lar): `destination_code` qiymati 'TAS' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, LAG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS prev_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code = 'TAS' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id",
    "hint": "`LAG(...) OVER (ORDER BY f.scheduled_departure, f.flight_id)`.",
    "tags": [
      "LAG",
      "WINDOW",
      "TAS"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, LAG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS prev_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code = 'TAS' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, uchish kechikishi butun daqiqalarda (`delay_minutes`), butun jadval bo'yicha oldingi qatorning uchish kechikishi butun daqiqalarda qiymati (`prev_delay`). Shart(lar): `destination_code` qiymati 'TAS' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`LAG(...) OVER (ORDER BY f.scheduled_departure, f.flight_id)`.",
    "titleEn": "LAG with previous flights delay compare",
    "titleRu": "LAG с предыдущий рейсы задержка сравнить",
    "taskEn": "From `flight, route`, output: `flight_no`, `scheduled_departure`, departure delay in whole minutes (`delay_minutes`), previous row's departure delay in whole minutes across all selected rows (`prev_delay`). Filter conditions: `destination_code` equals 'TAS'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `scheduled_departure`, задержка вылета в целых минутах (`delay_minutes`), предыдущее значение (задержка вылета в целых минутах) по всей выборке (`prev_delay`). Условия отбора: `destination_code` равно 'TAS'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`LAG(...) OVER (ORDER BY f.scheduled_departure, f.flight_id)`.",
    "hintRu": "`LAG(...) OVER (ORDER BY f.scheduled_departure, f.flight_id)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 426,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "DENSE_RANK vs RANK Kechikishlarda (Yanvar 2025)",
    "story": "Bir xil kechikish daqiqasiga ega reyslarda `RANK()` va `DENSE_RANK()` natijalarini yonma-yon tekshiring.",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, uchish kechikishi butun daqiqalarda (`delay_min`), butun jadval bo'yicha reytingi (teng qiymatlarda bo'sh o'rin bilan) (`rnk`), butun jadval bo'yicha zich reytingi (bo'sh o'rinsiz) (`drnk`). Shart(lar): `destination_code` qiymati 'IST' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `rnk` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min, RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS rnk, DENSE_RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS drnk FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code = 'IST' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY rnk, f.flight_id",
    "hint": "`RANK()` va `DENSE_RANK()` ni bitta manzilda solishtiring.",
    "tags": [
      "RANK",
      "DENSE_RANK",
      "IST"
    ],
    "solutions": [
      "SELECT f.flight_no, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min, RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS rnk, DENSE_RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS drnk FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code = 'IST' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY rnk, f.flight_id"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, uchish kechikishi butun daqiqalarda (`delay_min`), butun jadval bo'yicha reytingi (teng qiymatlarda bo'sh o'rin bilan) (`rnk`), butun jadval bo'yicha zich reytingi (bo'sh o'rinsiz) (`drnk`). Shart(lar): `destination_code` qiymati 'IST' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `rnk` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`RANK()` va `DENSE_RANK()` ni bitta manzilda solishtiring.",
    "titleEn": "DENSE_RANK vs RANK delay (January 2025)",
    "titleRu": "DENSE_RANK vs RANK задержка (январь 2025)",
    "taskEn": "From `flight, route`, output: `flight_no`, departure delay in whole minutes (`delay_min`), ranking across all selected rows (with gaps on ties) (`rnk`), dense ranking across all selected rows (no gaps) (`drnk`). Filter conditions: `destination_code` equals 'IST'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `rnk` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, задержка вылета в целых минутах (`delay_min`), рейтинг по всей выборке (с пропусками при равенстве) (`rnk`), плотный рейтинг по всей выборке (без пропусков) (`drnk`). Условия отбора: `destination_code` равно 'IST'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `rnk` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`RANK()` and `DENSE_RANK()` one destination compare.",
    "hintRu": "`RANK()` и `DENSE_RANK()` один пункт назначения сравнить.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 427,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Faqat Kechikkan (delay > 0) Parvozlar Uchun Mock Q9",
    "story": "`f.actual_departure > f.scheduled_departure` shartini qo'shib, faqat kechikib uchgan Yanvar 2025 reyslarini tahlil qiling.",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `actual_departure` qiymati `scheduled_departure` dan katta; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.actual_departure > f.scheduled_departure AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25",
    "hint": "`AND f.actual_departure > f.scheduled_departure` qo'shing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "DELAY_ONLY"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.actual_departure > f.scheduled_departure AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `actual_departure` qiymati `scheduled_departure` dan katta; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "`AND f.actual_departure > f.scheduled_departure` qo'shing.",
    "titleEn": "only Kechikkan (delay > 0) flights for Mock Q9",
    "titleRu": "только Kechikkan (delay > 0) рейсы для Mock Q9",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `status` equals 'COMPLETED'; `actual_departure` is greater than `scheduled_departure`; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending). Return only the top 25 rows.\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `status` равно 'COMPLETED'; `actual_departure` больше `scheduled_departure`; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию). Выведите только первые 25 строк.\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "`AND f.actual_departure > f.scheduled_departure` add.",
    "hintRu": "`AND f.actual_departure > f.scheduled_departure` добавить.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 428,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Yanvar 2025 Boshidagi Eng Katta Kechikish (Top-2 Per Destination)",
    "story": "Mock Q9 natijasidan `delay_rank <= 2` bo'lgan reyslarni ajratib olish (`FROM (...) x`).",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik; `delay_rank` qiymati 2 dan kichik yoki teng. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `delay_rank` bo'yicha o'sish, teng bo'lsa `flight_no` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT x.flight_no, x.destination_code, x.registration, x.delay_minutes, x.delay_rank FROM (SELECT f.flight_no, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') x WHERE x.delay_rank <= 2 ORDER BY x.destination_code, x.delay_rank, x.flight_no",
    "hint": "Mock Q9 ni sub-so'rovga olib `WHERE x.delay_rank <= 2` bering.",
    "tags": [
      "MOCK_Q9_DRILL",
      "TOP_N_PER_GROUP"
    ],
    "solutions": [
      "SELECT x.flight_no, x.destination_code, x.registration, x.delay_minutes, x.delay_rank FROM (SELECT f.flight_no, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') x WHERE x.delay_rank <= 2 ORDER BY x.destination_code, x.delay_rank, x.flight_no"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik; `delay_rank` qiymati 2 dan kichik yoki teng. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `delay_rank` bo'yicha o'sish, teng bo'lsa `flight_no` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "Mock Q9 ni sub-so'rovga olib `WHERE x.delay_rank <= 2` bering.",
    "titleEn": "January 2025 Boshidagi most greater delay (Top-2 Per Destination)",
    "titleRu": "январь 2025 Boshidagi самый больше задержка (Top-2 Per Destination)",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), ranking per `destination_code` (with gaps on ties) (`delay_rank`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`; `delay_rank` is less than or equal to 2. Sort results by `destination_code` (ascending), then `delay_rank` (ascending), then `flight_no` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`; `delay_rank` меньше или равно 2. Отсортируйте результат по `destination_code` (по возрастанию), затем по `delay_rank` (по возрастанию), затем по `flight_no` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "Mock Q9 ni sub-so'rovga retrieve `WHERE x.delay_rank <= 2` give.",
    "hintRu": "Mock Q9 ni sub-so'rovga получить `WHERE x.delay_rank <= 2` дать.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 429,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Yevropa Manzillariga Uchuvchi Yanvar Parvozlari Uchun Mock Q9",
    "story": "`airport d` ni ham ulab, faqat `d.country_code IN ('GB', 'FR', 'DE')` manzillari uchun Mock Q9 hisoboti.",
    "taskUz": "`flight, route, airport, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `country_code` ('GB', 'FR', 'DE') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE d.country_code IN ('GB', 'FR', 'DE') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`JOIN airport d ON d.airport_code = r.destination_code` qo'shing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "EUROPE"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE d.country_code IN ('GB', 'FR', 'DE') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, airport, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `country_code` ('GB', 'FR', 'DE') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft`",
    "explanation": "`JOIN airport d ON d.airport_code = r.destination_code` qo'shing.",
    "titleEn": "Europe destination departed January flights for Mock Q9",
    "titleRu": "Европа пункт назначения вылетел январь рейсы для Mock Q9",
    "taskEn": "From `flight, route, airport, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `country_code` is one of ('GB', 'FR', 'DE'); `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft`",
    "taskRu": "Из `flight, route, airport, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `country_code` входит в ('GB', 'FR', 'DE'); `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft`",
    "hintEn": "`JOIN airport d ON d.airport_code = r.destination_code` add.",
    "hintRu": "`JOIN airport d ON d.airport_code = r.destination_code` добавить.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 430,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 + Kapitan Ismi Bilan (employee JOIN)",
    "story": "Mock Q9 hisobotiga kapitan (`c.first_name || ' ' || c.last_name AS captain`) ustunini ham qo'shing.",
    "taskUz": "`flight, route, aircraft, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, to'liq ism (`ism familiya`) (`captain`), uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `origin_code` qiymati 'LHR' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft, employee`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE r.origin_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`JOIN employee c ON c.emp_id = f.captain_id`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE r.origin_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, to'liq ism (`ism familiya`) (`captain`), uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `origin_code` qiymati 'LHR' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft, employee`",
    "explanation": "`JOIN employee c ON c.emp_id = f.captain_id`.",
    "titleEn": "Mock Q9 + captains first name with (employee JOIN)",
    "titleRu": "Mock Q9 + капитаны имя с (employee JOIN)",
    "taskEn": "From `flight, route, aircraft, employee`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, full name (`first_name last_name`) (`captain`), departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `origin_code` equals 'LHR'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft, employee`",
    "taskRu": "Из `flight, route, aircraft, employee` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, полное имя (`Имя Фамилия`) (`captain`), задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `origin_code` равно 'LHR'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft, employee`",
    "hintEn": "`JOIN employee c ON c.emp_id = f.captain_id`.",
    "hintRu": "`JOIN employee c ON c.emp_id = f.captain_id`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 431,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Samolyotlar Yetkazilish Running Count & Rank (aircraft)",
    "story": "Har bir bazadagi samolyotlarni yetkazilish sanasi bo'yicha raqamlab, jami ekonom o'rindiqlarining running totalini hisoblang.",
    "taskUz": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `home_base`, `registration`, `delivery_date`, `seats_economy`, har bir `home_base` kesimida tartib raqami (`seq`), har bir `home_base` kesimida ketma-ket satrma-satr yig'indi (`running_econ_seats`). Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Natijani `home_base` bo'yicha o'sish, teng bo'lsa `seq` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT a.home_base, a.registration, a.delivery_date, t.seats_economy, ROW_NUMBER() OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id) AS seq, SUM(t.seats_economy) OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id ROWS UNBOUNDED PRECEDING) AS running_econ_seats FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.home_base IS NOT NULL ORDER BY a.home_base, seq",
    "hint": "`PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id`.",
    "tags": [
      "WINDOW",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT a.home_base, a.registration, a.delivery_date, t.seats_economy, ROW_NUMBER() OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id) AS seq, SUM(t.seats_economy) OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id ROWS UNBOUNDED PRECEDING) AS running_econ_seats FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.home_base IS NOT NULL ORDER BY a.home_base, seq"
    ],
    "task": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `home_base`, `registration`, `delivery_date`, `seats_economy`, har bir `home_base` kesimida tartib raqami (`seq`), har bir `home_base` kesimida ketma-ket satrma-satr yig'indi (`running_econ_seats`). Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Natijani `home_base` bo'yicha o'sish, teng bo'lsa `seq` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id`.",
    "titleEn": "aircraft Yetkazilish Running Count & Rank (aircraft)",
    "titleRu": "самолёты Yetkazilish Running Count & Rank (aircraft)",
    "taskEn": "From `aircraft, aircraft_type`, output: `home_base`, `registration`, `delivery_date`, `seats_economy`, sequential row number per `home_base` (`seq`), row-by-row running total per `home_base` (`running_econ_seats`). Filter conditions: `home_base` is filled in (not empty). Sort results by `home_base` (ascending), then `seq` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "Из `aircraft, aircraft_type` выведите: `home_base`, `registration`, `delivery_date`, `seats_economy`, порядковый номер в группе `home_base` (`seq`), построчный накопительный итог в группе `home_base` (`running_econ_seats`). Условия отбора: `home_base` заполнено (не пустое). Отсортируйте результат по `home_base` (по возрастанию), затем по `seq` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id`.",
    "hintRu": "`PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 432,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Xodimlar Maoshining Bazadagi MAX dan Farqi (MAX OVER)",
    "story": "Har bir xodim o'z `base_airport` idagi eng katta maoshdan necha dollar kam oladi?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `base_airport`, `salary`, har bir `base_airport` kesimida eng katta qiymat (`hub_max`), guruhdagi eng katta `salary` dan farq (`gap_to_top`). Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `gap_to_top` bo'yicha o'sish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, base_airport, salary, MAX(salary) OVER (PARTITION BY base_airport) AS hub_max, MAX(salary) OVER (PARTITION BY base_airport) - salary AS gap_to_top FROM employee ORDER BY base_airport, gap_to_top ASC, last_name",
    "hint": "`MAX(salary) OVER (PARTITION BY base_airport) - salary`.",
    "tags": [
      "WINDOW",
      "MAX_OVER"
    ],
    "solutions": [
      "SELECT last_name, base_airport, salary, MAX(salary) OVER (PARTITION BY base_airport) AS hub_max, MAX(salary) OVER (PARTITION BY base_airport) - salary AS gap_to_top FROM employee ORDER BY base_airport, gap_to_top ASC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `base_airport`, `salary`, har bir `base_airport` kesimida eng katta qiymat (`hub_max`), guruhdagi eng katta `salary` dan farq (`gap_to_top`). Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `gap_to_top` bo'yicha o'sish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`MAX(salary) OVER (PARTITION BY base_airport) - salary`.",
    "titleEn": "employees salary base MAX from difference (MAX OVER)",
    "titleRu": "сотрудники зарплата база MAX из различие (MAX OVER)",
    "taskEn": "From `employee`, output: `last_name`, `base_airport`, `salary`, maximum per `base_airport` (`hub_max`), gap below group maximum `salary` (`gap_to_top`). Sort results by `base_airport` (ascending), then `gap_to_top` (ascending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `base_airport`, `salary`, максимум в группе `base_airport` (`hub_max`), отставание от максимума `salary` в группе (`gap_to_top`). Отсортируйте результат по `base_airport` (по возрастанию), затем по `gap_to_top` (по возрастанию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`MAX(salary) OVER (PARTITION BY base_airport) - salary`.",
    "hintRu": "`MAX(salary) OVER (PARTITION BY base_airport) - salary`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 433,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Yo'lovchilar Bronlari: LAG Bilan Avvalgi Bron Summasi",
    "story": "`WEB` va `MOBILE` bronlarida oldingi bron summasi bilan farqni `LAG` orqali ko'ramiz (`LIMIT 20`).",
    "taskUz": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `channel`, `booking_ref`, `booked_at`, `total_amount`, har bir `channel` kesimida oldingi qatorning `total_amount` qiymati (`prev_amount`). Shart(lar): `status` qiymati 'CONFIRMED' ga teng. Natijani `channel` bo'yicha o'sish, teng bo'lsa `booked_at` bo'yicha o'sish, teng bo'lsa `booking_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT channel, booking_ref, booked_at, total_amount, LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id) AS prev_amount FROM booking WHERE status = 'CONFIRMED' ORDER BY channel, booked_at, booking_id LIMIT 20",
    "hint": "`LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id)`.",
    "tags": [
      "LAG",
      "BOOKING"
    ],
    "solutions": [
      "SELECT channel, booking_ref, booked_at, total_amount, LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id) AS prev_amount FROM booking WHERE status = 'CONFIRMED' ORDER BY channel, booked_at, booking_id LIMIT 20"
    ],
    "task": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `channel`, `booking_ref`, `booked_at`, `total_amount`, har bir `channel` kesimida oldingi qatorning `total_amount` qiymati (`prev_amount`). Shart(lar): `status` qiymati 'CONFIRMED' ga teng. Natijani `channel` bo'yicha o'sish, teng bo'lsa `booked_at` bo'yicha o'sish, teng bo'lsa `booking_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "`LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id)`.",
    "titleEn": "passengers bookings: LAG with Avvalgi bookings Summasi",
    "titleRu": "пассажиры бронирования: LAG с Avvalgi бронирования Summasi",
    "taskEn": "From `booking`, output: `channel`, `booking_ref`, `booked_at`, `total_amount`, previous row's `total_amount` per `channel` (`prev_amount`). Filter conditions: `status` equals 'CONFIRMED'. Sort results by `channel` (ascending), then `booked_at` (ascending), then `booking_id` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Из `booking` выведите: `channel`, `booking_ref`, `booked_at`, `total_amount`, предыдущее значение (`total_amount`) в группе `channel` (`prev_amount`). Условия отбора: `status` равно 'CONFIRMED'. Отсортируйте результат по `channel` (по возрастанию), затем по `booked_at` (по возрастанию), затем по `booking_id` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `booking`",
    "hintEn": "`LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id)`.",
    "hintRu": "`LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 434,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Chipta Narxlari: Samolyot Bo'yicha O'rtacha va Jami Summa (OVER PARTITION)",
    "story": "Har bir chiptaning yonida o'sha parvozdagi chiptalar soni va o'rtacha narxi chiqsin (`LIMIT 20`).",
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `flight_id`, `fare_class`, `price`, har bir `flight_id` kesimida jami qatorlar soni (`tickets_on_flight`), har bir `flight_id` kesimida o'rtacha qiymat (2 xonagacha yaxlitlab) (`flight_avg_price`). Natijani `flight_id` bo'yicha o'sish, teng bo'lsa `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, flight_id, fare_class, price, COUNT(*) OVER (PARTITION BY flight_id) AS tickets_on_flight, ROUND(AVG(price) OVER (PARTITION BY flight_id), 2) AS flight_avg_price FROM ticket ORDER BY flight_id, ticket_id LIMIT 20",
    "hint": "`PARTITION BY flight_id`.",
    "tags": [
      "WINDOW",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, flight_id, fare_class, price, COUNT(*) OVER (PARTITION BY flight_id) AS tickets_on_flight, ROUND(AVG(price) OVER (PARTITION BY flight_id), 2) AS flight_avg_price FROM ticket ORDER BY flight_id, ticket_id LIMIT 20"
    ],
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `flight_id`, `fare_class`, `price`, har bir `flight_id` kesimida jami qatorlar soni (`tickets_on_flight`), har bir `flight_id` kesimida o'rtacha qiymat (2 xonagacha yaxlitlab) (`flight_avg_price`). Natijani `flight_id` bo'yicha o'sish, teng bo'lsa `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`PARTITION BY flight_id`.",
    "titleEn": "tickets price: aircraft by average and total Summa (OVER PARTITION)",
    "titleRu": "билеты цена: самолёты по среднее и итого Summa (OVER PARTITION)",
    "taskEn": "From `ticket`, output: `ticket_id`, `flight_id`, `fare_class`, `price`, row count per `flight_id` (`tickets_on_flight`), average per `flight_id` (rounded to 2 decimals) (`flight_avg_price`). Sort results by `flight_id` (ascending), then `ticket_id` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `ticket_id`, `flight_id`, `fare_class`, `price`, количество строк в группе `flight_id` (`tickets_on_flight`), среднее в группе `flight_id` (округлено до 2 знака) (`flight_avg_price`). Отсортируйте результат по `flight_id` (по возрастанию), затем по `ticket_id` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`PARTITION BY flight_id`.",
    "hintRu": "`PARTITION BY flight_id`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 435,
    "sector": 9,
    "difficulty": "Sektor 9 • O'rta",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Yo'nalishlar Narxi: International vs Domestic Ichida Reyting",
    "story": "`is_international` bo'yicha ajratib (`PARTITION BY is_international`), eng qimmat `base_fare` larni reytinglang (`LIMIT 20`).",
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, `destination_code`, `is_international`, `base_fare`, har bir `is_international` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`fare_rank`), har bir `is_international` kesimida keyingi qatorning `base_fare` qiymati (`next_lower_fare`). Natijani `is_international` bo'yicha o'sish, teng bo'lsa `fare_rank` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT origin_code, destination_code, is_international, base_fare, RANK() OVER (PARTITION BY is_international ORDER BY base_fare DESC) AS fare_rank, LEAD(base_fare) OVER (PARTITION BY is_international ORDER BY base_fare DESC, route_id) AS next_lower_fare FROM route ORDER BY is_international, fare_rank LIMIT 20",
    "hint": "`PARTITION BY is_international`.",
    "tags": [
      "RANK",
      "LEAD",
      "ROUTE"
    ],
    "solutions": [
      "SELECT origin_code, destination_code, is_international, base_fare, RANK() OVER (PARTITION BY is_international ORDER BY base_fare DESC) AS fare_rank, LEAD(base_fare) OVER (PARTITION BY is_international ORDER BY base_fare DESC, route_id) AS next_lower_fare FROM route ORDER BY is_international, fare_rank LIMIT 20"
    ],
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, `destination_code`, `is_international`, `base_fare`, har bir `is_international` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`fare_rank`), har bir `is_international` kesimida keyingi qatorning `base_fare` qiymati (`next_lower_fare`). Natijani `is_international` bo'yicha o'sish, teng bo'lsa `fare_rank` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`PARTITION BY is_international`.",
    "titleEn": "routes price: International vs Domestic inside rank",
    "titleRu": "маршруты цена: International vs Domestic внутри рейтинг",
    "taskEn": "From `route`, output: `origin_code`, `destination_code`, `is_international`, `base_fare`, ranking per `is_international` (with gaps on ties) (`fare_rank`), next row's `base_fare` per `is_international` (`next_lower_fare`). Sort results by `is_international` (ascending), then `fare_rank` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `origin_code`, `destination_code`, `is_international`, `base_fare`, рейтинг в группе `is_international` (с пропусками при равенстве) (`fare_rank`), следующее значение (`base_fare`) в группе `is_international` (`next_lower_fare`). Отсортируйте результат по `is_international` (по возрастанию), затем по `fare_rank` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `route`",
    "hintEn": "`PARTITION BY is_international`.",
    "hintRu": "`PARTITION BY is_international`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 436,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #1: Yanvar 1–10 Oralig'i Uchun To'liq Mock Q9",
    "story": "Kichikroq vaqt oynasi (`2025-01-01`..`2025-01-11`) uchun barcha 10 ustunni bekamu-ko'st chiqaring.",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-01-11'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-11' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`< DATE '2025-01-11'` bilan Mock Q9 ni yozing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "WINDOW"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-11' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-01-11'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "`< DATE '2025-01-11'` bilan Mock Q9 ni yozing.",
    "titleEn": "Mock Q9 Prep #1: January 1–10 range for full Mock Q9",
    "titleRu": "Mock Q9 Подготовка #1: январь 1–10 диапазон для полный Mock Q9",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-01-11'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-01-11'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "`< DATE '2025-01-11'` with Mock Q9 ni write.",
    "hintRu": "`< DATE '2025-01-11'` с Mock Q9 ni написать.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 437,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #2: Yanvar 15–31 Oralig'i Uchun Mock Q9",
    "story": "Oyning ikkinchi yarmi (`2025-01-15`..`2025-02-01`) uchun Mock Q9.",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-15'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-15' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`>= DATE '2025-01-15' AND < DATE '2025-02-01'`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "WINDOW"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-15' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-15'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "`>= DATE '2025-01-15' AND < DATE '2025-02-01'`.",
    "titleEn": "Mock Q9 Prep #2: January 15–31 range for Mock Q9",
    "titleRu": "Mock Q9 Подготовка #2: январь 15–31 диапазон для Mock Q9",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-15'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-15'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "`>= DATE '2025-01-15' AND < DATE '2025-02-01'`.",
    "hintRu": "`>= DATE '2025-01-15' AND < DATE '2025-02-01'`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 438,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #3: DENSE_RANK Bilan Reyting",
    "story": "Bo'shliqlarsiz (`DENSE_RANK`) kechikish reytingi bilan Mock Q9 varianti.",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida zich reytingi (bo'sh o'rinsiz) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `destination_code` ('TAS', 'DXB', 'LHR') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, DENSE_RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.destination_code IN ('TAS', 'DXB', 'LHR') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`DENSE_RANK() OVER (...)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "DENSE_RANK"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, DENSE_RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.destination_code IN ('TAS', 'DXB', 'LHR') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida zich reytingi (bo'sh o'rinsiz) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `destination_code` ('TAS', 'DXB', 'LHR') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "`DENSE_RANK() OVER (...)`.",
    "titleEn": "Mock Q9 Prep #3: DENSE_RANK with rank",
    "titleRu": "Mock Q9 Подготовка #3: DENSE_RANK с рейтинг",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), dense ranking per `destination_code` (no gaps) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `destination_code` is one of ('TAS', 'DXB', 'LHR'); `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), плотный рейтинг в группе `destination_code` (без пропусков) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `destination_code` входит в ('TAS', 'DXB', 'LHR'); `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "`DENSE_RANK() OVER (...)`.",
    "hintRu": "`DENSE_RANK() OVER (...)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 439,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #4: Parvoz Davomiyligi (Block Minutes) Running Total",
    "story": "Kechikish o'rniga rejadagi parvoz davomiyligini (`scheduled_arrival - scheduled_departure`) Mock Q9 oynalari bilan hisoblang.",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, davomiyligi butun daqiqalarda (`block_min`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_block`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`dur_rank`). Shart(lar): `origin_code` qiymati 'DXB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_min, SUM(ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_block, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.scheduled_arrival - f.scheduled_departure) DESC) AS dur_rank FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'DXB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`scheduled_arrival - scheduled_departure` ni barcha oyna funksiyalarida ishlating.",
    "tags": [
      "MOCK_Q9_DRILL",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_min, SUM(ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_block, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.scheduled_arrival - f.scheduled_departure) DESC) AS dur_rank FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'DXB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, davomiyligi butun daqiqalarda (`block_min`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_block`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`dur_rank`). Shart(lar): `origin_code` qiymati 'DXB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`scheduled_arrival - scheduled_departure` ni barcha oyna funksiyalarida ishlating.",
    "titleEn": "Mock Q9 Prep #4: flights duration (Block Minutes) Running Total",
    "titleRu": "Mock Q9 Подготовка #4: рейсы длительность (Block Minutes) Running Total",
    "taskEn": "From `flight, route`, output: `flight_no`, `destination_code`, duration in whole minutes (`block_min`), row-by-row running total per `destination_code` (`running_block`), ranking per `destination_code` (with gaps on ties) (`dur_rank`). Filter conditions: `origin_code` equals 'DXB'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `destination_code`, длительность в целых минутах (`block_min`), построчный накопительный итог в группе `destination_code` (`running_block`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`dur_rank`). Условия отбора: `origin_code` равно 'DXB'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`scheduled_arrival - scheduled_departure` all window functionsda use.",
    "hintRu": "`scheduled_arrival - scheduled_departure` все оконные функцииda использовать.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 440,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #5: LEAD Default Qiymati Bilan ('OXIRGI REYS')",
    "story": "`LEAD(TO_CHAR(f.scheduled_departure, 'YYYY-MM-DD HH24:MI'), 1, 'NONE')` yordamida oxirgi qatorlardagi `NULL` ni `'NONE'` bilan almashtiring!",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` `'DD/MM HH24:MI'` formatida qiymati (`next_dep`). Shart(lar): `destination_code` qiymati 'MAN' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, LEAD(TO_CHAR(f.scheduled_departure, 'DD/MM HH24:MI'), 1, 'NONE') OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_dep FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code = 'MAN' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id",
    "hint": "`LEAD(expr, 1, 'NONE')` 3-argument sifatida default qiymat oladi.",
    "tags": [
      "MOCK_Q9_DRILL",
      "LEAD_DEFAULT"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, LEAD(TO_CHAR(f.scheduled_departure, 'DD/MM HH24:MI'), 1, 'NONE') OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_dep FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code = 'MAN' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` `'DD/MM HH24:MI'` formatida qiymati (`next_dep`). Shart(lar): `destination_code` qiymati 'MAN' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`LEAD(expr, 1, 'NONE')` 3-argument sifatida default qiymat oladi.",
    "titleEn": "Mock Q9 Prep #5: LEAD Default value with ('last flights')",
    "titleRu": "Mock Q9 Подготовка #5: LEAD Default значение с ('последний рейсы')",
    "taskEn": "From `flight, route`, output: `flight_no`, `scheduled_departure`, next row's `scheduled_departure` formatted as `'DD/MM HH24:MI'` per `destination_code` (`next_dep`). Filter conditions: `destination_code` equals 'MAN'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `scheduled_departure`, следующее значение (`scheduled_departure` в формате `'DD/MM HH24:MI'`) в группе `destination_code` (`next_dep`). Условия отбора: `destination_code` равно 'MAN'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`LEAD(expr, 1, 'NONE')` 3-argument as default value retrieve.",
    "hintRu": "`LEAD(expr, 1, 'NONE')` 3-argument как default значение получить.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 441,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #6: AVG OVER ( destination_code) Qo'shilgan",
    "story": "Mock Q9 ga qo'shimcha ravishda manzildagi o'rtacha kechikishni ham chiqaring.",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), uchish kechikishi butun daqiqalarda (`avg_delay`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `destination_code` ('JFK', 'SIN', 'CDG') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS avg_delay, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.destination_code IN ('JFK', 'SIN', 'CDG') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "Mock Q9 ichiga `ROUND(AVG(...) OVER (...), 1)` qo'shing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "AVG_OVER"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS avg_delay, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.destination_code IN ('JFK', 'SIN', 'CDG') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), uchish kechikishi butun daqiqalarda (`avg_delay`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `destination_code` ('JFK', 'SIN', 'CDG') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "Mock Q9 ichiga `ROUND(AVG(...) OVER (...), 1)` qo'shing.",
    "titleEn": "Mock Q9 Prep #6: AVG OVER ( destination_code) add",
    "titleRu": "Mock Q9 Подготовка #6: AVG OVER ( destination_code) добавить",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), departure delay in whole minutes (`avg_delay`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `destination_code` is one of ('JFK', 'SIN', 'CDG'); `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), задержка вылета в целых минутах (`avg_delay`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `destination_code` входит в ('JFK', 'SIN', 'CDG'); `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "Mock Q9 into `ROUND(AVG(...) OVER (...), 1)` add.",
    "hintRu": "Mock Q9 внутрь `ROUND(AVG(...) OVER (...), 1)` добавить.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 442,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #7: ROW_NUMBER Bilan Xronologik Tartib Raqami",
    "story": "Har bir manzilga uchgan reyslarni jo'nash vaqti bo'yicha 1, 2, 3... tartiblang (`ROW_NUMBER()`).",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, `scheduled_departure`, har bir `destination_code` kesimida tartib raqami (`seq_no`), har bir `destination_code` kesimida jami qatorlar soni (`total_dest`). Shart(lar): `destination_code` ('ALA', 'BOM', 'FRA') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `seq_no` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, f.scheduled_departure, ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS seq_no, COUNT(*) OVER (PARTITION BY r.destination_code) AS total_dest FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('ALA', 'BOM', 'FRA') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, seq_no",
    "hint": "`ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "ROW_NUMBER"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, f.scheduled_departure, ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS seq_no, COUNT(*) OVER (PARTITION BY r.destination_code) AS total_dest FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('ALA', 'BOM', 'FRA') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, seq_no"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, `scheduled_departure`, har bir `destination_code` kesimida tartib raqami (`seq_no`), har bir `destination_code` kesimida jami qatorlar soni (`total_dest`). Shart(lar): `destination_code` ('ALA', 'BOM', 'FRA') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `seq_no` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "titleEn": "Mock Q9 Prep #7: ROW_NUMBER with Xronologik order Raqami",
    "titleRu": "Mock Q9 Подготовка #7: ROW_NUMBER с Xronologik порядок Raqami",
    "taskEn": "From `flight, route`, output: `flight_no`, `destination_code`, `scheduled_departure`, sequential row number per `destination_code` (`seq_no`), row count per `destination_code` (`total_dest`). Filter conditions: `destination_code` is one of ('ALA', 'BOM', 'FRA'); `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `seq_no` (ascending).\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `destination_code`, `scheduled_departure`, порядковый номер в группе `destination_code` (`seq_no`), количество строк в группе `destination_code` (`total_dest`). Условия отбора: `destination_code` входит в ('ALA', 'BOM', 'FRA'); `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `seq_no` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "hintRu": "`ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 443,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #8: Eng Katta va Eng Kichik Kechikish (MAX & MIN OVER)",
    "story": "Har bir manzilning yanvardagi maksimal va minimal kechikishini har qator yoniga chiqaring.",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_min`), har bir `destination_code` kesimida eng katta qiymat (`max_dest_delay`), har bir `destination_code` kesimida eng kichik qiymat (`min_dest_delay`). Shart(lar): `origin_code` qiymati 'MAN' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min, MAX(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS max_dest_delay, MIN(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS min_dest_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'MAN' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure",
    "hint": "`MAX(...) OVER` va `MIN(...) OVER`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "MIN_MAX_OVER"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min, MAX(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS max_dest_delay, MIN(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS min_dest_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'MAN' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_min`), har bir `destination_code` kesimida eng katta qiymat (`max_dest_delay`), har bir `destination_code` kesimida eng kichik qiymat (`min_dest_delay`). Shart(lar): `origin_code` qiymati 'MAN' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`MAX(...) OVER` va `MIN(...) OVER`.",
    "titleEn": "Mock Q9 Prep #8: most greater and most smaller delay (MAX & MIN OVER)",
    "titleRu": "Mock Q9 Подготовка #8: самый больше и самый меньше задержка (MAX & MIN OVER)",
    "taskEn": "From `flight, route`, output: `flight_no`, `destination_code`, departure delay in whole minutes (`delay_min`), maximum per `destination_code` (`max_dest_delay`), minimum per `destination_code` (`min_dest_delay`). Filter conditions: `origin_code` equals 'MAN'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `destination_code`, задержка вылета в целых минутах (`delay_min`), максимум в группе `destination_code` (`max_dest_delay`), минимум в группе `destination_code` (`min_dest_delay`). Условия отбора: `origin_code` равно 'MAN'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`MAX(...) OVER` and `MIN(...) OVER`.",
    "hintRu": "`MAX(...) OVER` и `MIN(...) OVER`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 444,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #9: CTE Bilan Kechikishni Bir Marta Hisoblash (Toza Kod)",
    "story": "`ROUND(EXTRACT(EPOCH FROM ...)/60)` ni 4 marta yozmaslik uchun `WITH base_flights AS (...)` CTE dan foydalanish juda professional usul!",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, `delay_minutes`, har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "WITH bf AS (SELECT f.flight_id, f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') SELECT bf.flight_no, bf.scheduled_departure, bf.origin_code, bf.destination_code, bf.registration, bf.delay_minutes, COUNT(*) OVER (PARTITION BY bf.destination_code) AS flights_in_group, SUM(bf.delay_minutes) OVER (PARTITION BY bf.destination_code ORDER BY bf.scheduled_departure, bf.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY bf.destination_code ORDER BY bf.delay_minutes DESC) AS delay_rank, LEAD(bf.scheduled_departure) OVER (PARTITION BY bf.destination_code ORDER BY bf.scheduled_departure, bf.flight_id) AS next_departure FROM bf ORDER BY bf.destination_code, bf.scheduled_departure, bf.flight_id",
    "hint": "CTE ichida `delay_minutes` hisoblab, tashqarida toza oyna funksiyalarini yozing!",
    "tags": [
      "MOCK_Q9_DRILL",
      "CTE",
      "CLEAN_SQL"
    ],
    "solutions": [
      "WITH bf AS (SELECT f.flight_id, f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') SELECT bf.flight_no, bf.scheduled_departure, bf.origin_code, bf.destination_code, bf.registration, bf.delay_minutes, COUNT(*) OVER (PARTITION BY bf.destination_code) AS flights_in_group, SUM(bf.delay_minutes) OVER (PARTITION BY bf.destination_code ORDER BY bf.scheduled_departure, bf.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY bf.destination_code ORDER BY bf.delay_minutes DESC) AS delay_rank, LEAD(bf.scheduled_departure) OVER (PARTITION BY bf.destination_code ORDER BY bf.scheduled_departure, bf.flight_id) AS next_departure FROM bf ORDER BY bf.destination_code, bf.scheduled_departure, bf.flight_id"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, `delay_minutes`, har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "CTE ichida `delay_minutes` hisoblab, tashqarida toza oyna funksiyalarini yozing!",
    "titleEn": "Mock Q9 Prep #9: CTE with delay a / one times calculate (clean code)",
    "titleRu": "Mock Q9 Подготовка #9: CTE с задержка один раз вычислить (чистый код)",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, `delay_minutes`, row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, `delay_minutes`, количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "CTE inside `delay_minutes` calculate, except clean window functionsni write!",
    "hintRu": "CTE внутри `delay_minutes` вычислить, кроме чистый оконные функцииni написать!",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 445,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #10: Xalqaro Reyslar (is_international = TRUE) Uchun Mock Q9",
    "story": "Faqat `r.is_international = TRUE` bo'lgan Yanvar 2025 parvozlariga Mock Q9 ni qo'llang.",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `is_international` qiymati TRUE ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`WHERE r.is_international = TRUE AND ...`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "INTL"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `is_international` qiymati TRUE ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "`WHERE r.is_international = TRUE AND ...`.",
    "titleEn": "Mock Q9 Prep #10: Xalqaro flights (is_international = TRUE) for Mock Q9",
    "titleRu": "Mock Q9 Подготовка #10: Xalqaro рейсы (is_international = TRUE) для Mock Q9",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `is_international` equals TRUE; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `is_international` равно TRUE; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "`WHERE r.is_international = TRUE AND ...`.",
    "hintRu": "`WHERE r.is_international = TRUE AND ...`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 446,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #11: Boeing Samolyotlari Uchun Mock Q9",
    "story": "`aircraft_type` ni ham qo'shib, faqat `t.manufacturer = 'Boeing'` parvozlarida Mock Q9 hisoboti.",
    "taskUz": "`flight, route, aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `manufacturer` qiymati 'Boeing' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE t.manufacturer = 'Boeing' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`JOIN aircraft_type t ... WHERE t.manufacturer = 'Boeing'`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "BOEING"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE t.manufacturer = 'Boeing' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `manufacturer` qiymati 'Boeing' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft, aircraft_type`",
    "explanation": "`JOIN aircraft_type t ... WHERE t.manufacturer = 'Boeing'`.",
    "titleEn": "Mock Q9 Prep #11: Boeing aircraft for Mock Q9",
    "titleRu": "Mock Q9 Подготовка #11: Boeing самолёты для Mock Q9",
    "taskEn": "From `flight, route, aircraft, aircraft_type`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `manufacturer` equals 'Boeing'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft, aircraft_type`",
    "taskRu": "Из `flight, route, aircraft, aircraft_type` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `manufacturer` равно 'Boeing'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft, aircraft_type`",
    "hintEn": "`JOIN aircraft_type t ... WHERE t.manufacturer = 'Boeing'`.",
    "hintRu": "`JOIN aircraft_type t ... WHERE t.manufacturer = 'Boeing'`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 447,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #12: Masofa > 4000 km Bo'lgan Uzoq Reyslar Uchun Mock Q9",
    "story": "`r.distance_km > 4000` shartini qo'shib uzoq parvozlar kechikishini o'rganing.",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `distance_km` qiymati 4000 dan katta; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.distance_km > 4000 AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`WHERE r.distance_km > 4000`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "DISTANCE"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.distance_km > 4000 AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `distance_km` qiymati 4000 dan katta; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "`WHERE r.distance_km > 4000`.",
    "titleEn": "Mock Q9 Prep #12: distance > 4000 km with / matching far / long flights for Mock Q9",
    "titleRu": "Mock Q9 Подготовка #12: дистанция > 4000 km с длинный рейсы для Mock Q9",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `distance_km` is greater than 4000; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `distance_km` больше 4000; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "`WHERE r.distance_km > 4000`.",
    "hintRu": "`WHERE r.distance_km > 4000`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 448,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #13: Bir Xil Manzilda Kamida 4 Ta Reys Bo'lganlar",
    "story": "Derived table yordamida Mock Q9 dan keyin faqat `x.flights_in_group >= 4` bo'lgan mashhur manzillarni qoldiring.",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik; `flights_in_group` qiymati 4 dan katta yoki teng. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT x.flight_no, x.scheduled_departure, x.origin_code, x.destination_code, x.registration, x.delay_minutes, x.flights_in_group, x.running_delay, x.delay_rank, x.next_departure FROM (SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') x WHERE x.flights_in_group >= 4 ORDER BY x.destination_code, x.scheduled_departure",
    "hint": "Window natijasini filtrlash uchun tashqi `WHERE x.flights_in_group >= 4` yozing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "FILTER_WINDOW"
    ],
    "solutions": [
      "SELECT x.flight_no, x.scheduled_departure, x.origin_code, x.destination_code, x.registration, x.delay_minutes, x.flights_in_group, x.running_delay, x.delay_rank, x.next_departure FROM (SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') x WHERE x.flights_in_group >= 4 ORDER BY x.destination_code, x.scheduled_departure"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik; `flights_in_group` qiymati 4 dan katta yoki teng. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "Window natijasini filtrlash uchun tashqi `WHERE x.flights_in_group >= 4` yozing.",
    "titleEn": "Mock Q9 Prep #13: a / one same destination at least 4 Ta flights with / matching",
    "titleRu": "Mock Q9 Подготовка #13: один одинаковый пункт назначения не менее 4 Ta рейсы с",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`; `flights_in_group` is greater than or equal to 4. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`; `flights_in_group` больше или равно 4. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "Window result filter for outer `WHERE x.flights_in_group >= 4` write.",
    "hintRu": "Window результат фильтр для внешний `WHERE x.flights_in_group >= 4` написать.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 449,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Tayyorgarlik #14: Formatlangan `scheduled_departure` va `next_departure`",
    "story": "`TO_CHAR(..., 'DD/MM/YYYY HH24:MI')` bilan Mock Q9 vaqtlarini chiroyli formatga keltiring.",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`dep_fmt`), `destination_code`, har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati `'DD/MM/YYYY HH24:MI'` formatida (`next_dep_fmt`). Shart(lar): `destination_code` ('LHR', 'DXB') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS dep_fmt, r.destination_code, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, TO_CHAR(LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id), 'DD/MM/YYYY HH24:MI') AS next_dep_fmt FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('LHR', 'DXB') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`TO_CHAR(LEAD(...) OVER (...), 'DD/MM/YYYY HH24:MI')`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS dep_fmt, r.destination_code, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, TO_CHAR(LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id), 'DD/MM/YYYY HH24:MI') AS next_dep_fmt FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('LHR', 'DXB') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`dep_fmt`), `destination_code`, har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati `'DD/MM/YYYY HH24:MI'` formatida (`next_dep_fmt`). Shart(lar): `destination_code` ('LHR', 'DXB') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`TO_CHAR(LEAD(...) OVER (...), 'DD/MM/YYYY HH24:MI')`.",
    "titleEn": "Mock Q9 Prep #14: Formatlangan `scheduled_departure` and `next_departure`",
    "titleRu": "Mock Q9 Подготовка #14: Formatlangan `scheduled_departure` и `next_departure`",
    "taskEn": "From `flight, route`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`dep_fmt`), `destination_code`, row count per `destination_code` (`flights_in_group`), next row's `scheduled_departure` per `destination_code` formatted as `'DD/MM/YYYY HH24:MI'` (`next_dep_fmt`). Filter conditions: `destination_code` is one of ('LHR', 'DXB'); `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`dep_fmt`), `destination_code`, количество строк в группе `destination_code` (`flights_in_group`), следующее значение (`scheduled_departure`) в группе `destination_code` в формате `'DD/MM/YYYY HH24:MI'` (`next_dep_fmt`). Условия отбора: `destination_code` входит в ('LHR', 'DXB'); `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`TO_CHAR(LEAD(...) OVER (...), 'DD/MM/YYYY HH24:MI')`.",
    "hintRu": "`TO_CHAR(LEAD(...) OVER (...), 'DD/MM/YYYY HH24:MI')`.",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  },
  {
    "id": 450,
    "sector": 9,
    "difficulty": "Sektor 9 • Mock Darajasi",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Mock Q9 Yakuniy Boss #15: Rasmiy Mock Q9 Rehearsal",
    "story": "Haqiqiy 12 ballik Mock Q9! Yanvar 2025 `COMPLETED` parvozlar uchun 4 ta oyna funksiyasi (`COUNT`, `SUM ... ROWS UNBOUNDED PRECEDING`, `RANK`, `LEAD`) va `f.flight_id` tie-breaker!",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING` ni unutmang!",
    "tags": [
      "MOCK_Q9_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "`ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING` ni unutmang!",
    "titleEn": "Mock Q9 final Boss #15: official Mock Q9 Rehearsal",
    "titleRu": "Mock Q9 итоговый Boss #15: официальный Mock Q9 Rehearsal",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "`ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING` unutmang!",
    "hintRu": "`ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING` unutmang!",
    "difficultyEn": "Sector 9 • Hard",
    "difficultyRu": "Сектор 9 • Сложный"
  }
];
  root.QUESTIONS_S9 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
