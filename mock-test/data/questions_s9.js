/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 9 (401–450)
 * Trilingual (UZ / RU / EN)
 */
(function (root) {
  const list = [
  {
    "id": 401,
    "sector": 9,
    "difficulty": "Sektor 9 • Oson",
    "source": "Mock Q9 Prep • W7 Window Functions",
    "title": "Window Function Asosi: OVER () Butun Jadval O'rtachasi",
    "story": "Mock Q9 asosi: `GROUP BY` qatorlarni siqib kamaytiradi, `OVER ()` esa har bir qatorni saqlab qolib yoniga agregatni chiqaradi!",
    "taskUz": "`job_title = 'CAPTAIN'` xodimlari uchun `last_name`, `salary`, `ROUND(AVG(salary) OVER (), 2) AS avg_captain_sal` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`job_title = 'CAPTAIN'` xodimlari uchun `last_name`, `salary`, `ROUND(AVG(salary) OVER (), 2) AS avg_captain_sal` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`ROUND(AVG(salary) OVER (), 2)` yozing.",
    "titleEn": "Window Function basics: OVER () whole / entire table average",
    "titleRu": "Window Function основы: OVER () целый / вся таблица среднее",
    "taskEn": "`job_title = 'CAPTAIN'` employees for `last_name`, `salary`, `ROUND(AVG(salary) OVER (), 2) AS avg_captain_sal` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'CAPTAIN'` сотрудники для `last_name`, `salary`, `ROUND(AVG(salary) OVER (), 2) AS avg_captain_sal` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "title": "PARTITION BY: Guruh Ichidagi Soni va O'rtachasi",
    "story": "Endi `OVER (PARTITION BY job_title)` orqali har bir xodimning yonida o'z lavozimidagi jami xodimlar sonini ko'rsating.",
    "taskUz": "`job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST')` uchun `last_name`, `job_title`, `salary`, `COUNT(*) OVER (PARTITION BY job_title) AS role_count`, `ROUND(AVG(salary) OVER (PARTITION BY job_title), 2) AS role_avg` ustunlarini `job_title, salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST')` uchun `last_name`, `job_title`, `salary`, `COUNT(*) OVER (PARTITION BY job_title) AS role_count`, `ROUND(AVG(salary) OVER (PARTITION BY job_title), 2) AS role_avg` ustunlarini `job_title, salary DESC` chiqaring.",
    "explanation": "`COUNT(*) OVER (PARTITION BY job_title)`.",
    "titleEn": "PARTITION BY: group inside count and average",
    "titleRu": "PARTITION BY: группа внутри количество и среднее",
    "taskEn": "`job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST')` for `last_name`, `job_title`, `salary`, `COUNT(*) OVER (PARTITION BY job_title) AS role_count`, `ROUND(AVG(salary) OVER (PARTITION BY job_title), 2) AS role_avg` columns `job_title, salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST')` для `last_name`, `job_title`, `salary`, `COUNT(*) OVER (PARTITION BY job_title) AS role_count`, `ROUND(AVG(salary) OVER (PARTITION BY job_title), 2) AS role_avg` столбцы `job_title, salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "title": "RANK() OVER: Bo'sh Joy Qoldiruvchi Reyting",
    "story": "Mock Q9 da `RANK()` teng qiymatlarga bir xil o'rin beradi va keyingisini sakrab o'tadi (masalan: 1, 2, 2, 4).",
    "taskUz": "`base_airport IN ('LHR', 'TAS')` xodimlari uchun `last_name`, `base_airport`, `salary`, `RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC) AS sal_rank` ustunlarini `base_airport, sal_rank, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`base_airport IN ('LHR', 'TAS')` xodimlari uchun `last_name`, `base_airport`, `salary`, `RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC) AS sal_rank` ustunlarini `base_airport, sal_rank, last_name` chiqaring.",
    "explanation": "`RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC)`.",
    "titleEn": "RANK() OVER: with gaps rank",
    "titleRu": "RANK() OVER: с пропусками рейтинг",
    "taskEn": "`base_airport IN ('LHR', 'TAS')` employees for `last_name`, `base_airport`, `salary`, `RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC) AS sal_rank` columns `base_airport, sal_rank, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport IN ('LHR', 'TAS')` сотрудники для `last_name`, `base_airport`, `salary`, `RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC) AS sal_rank` столбцы `base_airport, sal_rank, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "title": "DENSE_RANK() vs RANK() Farqi",
    "story": "`DENSE_RANK()` teng qiymatlardan keyin raqamni sakramaydi (1, 2, 2, 3).",
    "taskUz": "`job_title IN ('MANAGER', 'FIRST OFFICER')` uchun `last_name`, `job_title`, `salary`, `RANK() OVER (ORDER BY salary DESC) AS rnk`, `DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rnk`, `ROW_NUMBER() OVER (ORDER BY salary DESC, emp_id) AS row_num` ustunlarini `row_num` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`job_title IN ('MANAGER', 'FIRST OFFICER')` uchun `last_name`, `job_title`, `salary`, `RANK() OVER (ORDER BY salary DESC) AS rnk`, `DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rnk`, `ROW_NUMBER() OVER (ORDER BY salary DESC, emp_id) AS row_num` ustunlarini `row_num` bo'yicha chiqaring.",
    "explanation": "Uchala reyting funksiyasini (`RANK`, `DENSE_RANK`, `ROW_NUMBER`) yonma-yon qo'ying.",
    "titleEn": "DENSE_RANK() vs RANK() difference",
    "titleRu": "DENSE_RANK() vs RANK() различие",
    "taskEn": "`job_title IN ('MANAGER', 'FIRST OFFICER')` for `last_name`, `job_title`, `salary`, `RANK() OVER (ORDER BY salary DESC) AS rnk`, `DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rnk`, `ROW_NUMBER() OVER (ORDER BY salary DESC, emp_id) AS row_num` columns `row_num` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('MANAGER', 'FIRST OFFICER')` для `last_name`, `job_title`, `salary`, `RANK() OVER (ORDER BY salary DESC) AS rnk`, `DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rnk`, `ROW_NUMBER() OVER (ORDER BY salary DESC, emp_id) AS row_num` столбцы `row_num` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`base_airport = 'TAS'` xodimlari uchun `last_name`, `hire_date`, `salary`, `SUM(salary) OVER (ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS running_salary` ustunlarini `hire_date, emp_id` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`base_airport = 'TAS'` xodimlari uchun `last_name`, `hire_date`, `salary`, `SUM(salary) OVER (ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS running_salary` ustunlarini `hire_date, emp_id` bo'yicha chiqaring.",
    "explanation": "`ROWS UNBOUNDED PRECEDING` bittadan qo'shishni kafolatlaydi.",
    "titleEn": "Running Total: SUM(...) OVER (ORDER BY ...) basics",
    "titleRu": "Running Total: SUM(...) OVER (ORDER BY ...) основы",
    "taskEn": "`base_airport = 'TAS'` employees for `last_name`, `hire_date`, `salary`, `SUM(salary) OVER (ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS running_salary` columns `hire_date, emp_id` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport = 'TAS'` сотрудники для `last_name`, `hire_date`, `salary`, `SUM(salary) OVER (ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS running_salary` столбцы `hire_date, emp_id` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "title": "PARTITION BY Ichida Running Total",
    "story": "Har bir `base_airport` guruhining o'z ichida alohida noldan boshlanuvchi running total hisoblaymiz.",
    "taskUz": "`base_airport IN ('MAN', 'TAS')` xodimlari uchun `base_airport`, `last_name`, `hire_date`, `salary`, `SUM(salary) OVER (PARTITION BY base_airport ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS dept_running_sal` ustunlarini `base_airport, hire_date, emp_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`base_airport IN ('MAN', 'TAS')` xodimlari uchun `base_airport`, `last_name`, `hire_date`, `salary`, `SUM(salary) OVER (PARTITION BY base_airport ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS dept_running_sal` ustunlarini `base_airport, hire_date, emp_id` chiqaring.",
    "explanation": "`PARTITION BY base_airport` + `ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING`.",
    "titleEn": "PARTITION BY inside Running Total",
    "titleRu": "PARTITION BY внутри Running Total",
    "taskEn": "`base_airport IN ('MAN', 'TAS')` employees for `base_airport`, `last_name`, `hire_date`, `salary`, `SUM(salary) OVER (PARTITION BY base_airport ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS dept_running_sal` columns `base_airport, hire_date, emp_id` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport IN ('MAN', 'TAS')` сотрудники для `base_airport`, `last_name`, `hire_date`, `salary`, `SUM(salary) OVER (PARTITION BY base_airport ORDER BY hire_date, emp_id ROWS UNBOUNDED PRECEDING) AS dept_running_sal` столбцы `base_airport, hire_date, emp_id` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "title": "LEAD() Funksiyasi: Keyingi Qator Qiymatini Olish",
    "story": "Mock Q9 dagi `LEAD(f.scheduled_departure)`: navbatdagi samolyot/xodim sanasini olish!",
    "taskUz": "`job_title = 'CAPTAIN'` larning `first_name`, `last_name`, `hire_date`, `LEAD(hire_date) OVER (ORDER BY hire_date, emp_id) AS next_captain_hired` ustunlarini `hire_date, emp_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`job_title = 'CAPTAIN'` larning `first_name`, `last_name`, `hire_date`, `LEAD(hire_date) OVER (ORDER BY hire_date, emp_id) AS next_captain_hired` ustunlarini `hire_date, emp_id` chiqaring.",
    "explanation": "`LEAD(hire_date) OVER (ORDER BY hire_date, emp_id)`.",
    "titleEn": "LEAD() function: next rows value retrieve",
    "titleRu": "LEAD() функция: следующий строки значение получить",
    "taskEn": "`job_title = 'CAPTAIN'` `first_name`, `last_name`, `hire_date`, `LEAD(hire_date) OVER (ORDER BY hire_date, emp_id) AS next_captain_hired` columns `hire_date, emp_id` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'CAPTAIN'` `first_name`, `last_name`, `hire_date`, `LEAD(hire_date) OVER (ORDER BY hire_date, emp_id) AS next_captain_hired` столбцы `hire_date, emp_id` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "title": "LAG() Funksiyasi: Oldingi Qator Bilan Farq",
    "story": "Har bir yangi samolyot va undan oldingi yetkazilgan samolyot o'rtasidagi kunlar farqi.",
    "taskUz": "`type_code IN ('A320', 'A321', 'A359')` samolyotlari uchun `registration`, `delivery_date`, `LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS prev_del`, `delivery_date - LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS days_since_prev` ustunlarini `delivery_date, aircraft_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`type_code IN ('A320', 'A321', 'A359')` samolyotlari uchun `registration`, `delivery_date`, `LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS prev_del`, `delivery_date - LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS days_since_prev` ustunlarini `delivery_date, aircraft_id` chiqaring.",
    "explanation": "`LAG(delivery_date) OVER (...)` yozing.",
    "titleEn": "LAG() function: previous rows with difference",
    "titleRu": "LAG() функция: предыдущий строки с различие",
    "taskEn": "`type_code IN ('A320', 'A321', 'A359')` aircraft for `registration`, `delivery_date`, `LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS prev_del`, `delivery_date - LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS days_since_prev` columns `delivery_date, aircraft_id` display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`type_code IN ('A320', 'A321', 'A359')` самолёты для `registration`, `delivery_date`, `LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS prev_del`, `delivery_date - LAG(delivery_date) OVER (ORDER BY delivery_date, aircraft_id) AS days_since_prev` столбцы `delivery_date, aircraft_id` вывести. 📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`base_airport = 'TAS'` xodimlari uchun `last_name`, `salary`, `ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport), 1) AS share_pct` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport), 1) AS share_pct FROM employee WHERE base_airport = 'TAS' ORDER BY salary DESC",
    "hint": "`100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport)`.",
    "tags": [
      "WINDOW",
      "PERCENT"
    ],
    "solutions": [
      "SELECT last_name, salary, ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport), 1) AS share_pct FROM employee WHERE base_airport = 'TAS' ORDER BY salary DESC"
    ],
    "task": "`base_airport = 'TAS'` xodimlari uchun `last_name`, `salary`, `ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport), 1) AS share_pct` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport)`.",
    "titleEn": "group overall sum Ulush (%)",
    "titleRu": "группа общий сумма Ulush (%)",
    "taskEn": "`base_airport = 'TAS'` employees for `last_name`, `salary`, `ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport), 1) AS share_pct` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport = 'TAS'` сотрудники для `last_name`, `salary`, `ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport), 1) AS share_pct` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "title": "FIRST_VALUE() Bilan Guruhdagi Eng Yuqori Maoshni Ko'rsatish",
    "story": "Har bir lavozimdagi eng yuqori maoshni `FIRST_VALUE(salary)` bilan har qator yoniga chiqaring.",
    "taskUz": "`job_title IN ('ENGINEER', 'ANALYST')` uchun `last_name`, `job_title`, `salary`, `FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC) AS top_in_role` ustunlarini `job_title, salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC) AS top_in_role FROM employee WHERE job_title IN ('ENGINEER', 'ANALYST') ORDER BY job_title, salary DESC",
    "hint": "`FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC)`.",
    "tags": [
      "FIRST_VALUE",
      "WINDOW"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC) AS top_in_role FROM employee WHERE job_title IN ('ENGINEER', 'ANALYST') ORDER BY job_title, salary DESC"
    ],
    "task": "`job_title IN ('ENGINEER', 'ANALYST')` uchun `last_name`, `job_title`, `salary`, `FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC) AS top_in_role` ustunlarini `job_title, salary DESC` chiqaring.",
    "explanation": "`FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC)`.",
    "titleEn": "FIRST_VALUE() with group most higher / above salary show",
    "titleRu": "FIRST_VALUE() с группа самый выше зарплата показать",
    "taskEn": "`job_title IN ('ENGINEER', 'ANALYST')` for `last_name`, `job_title`, `salary`, `FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC) AS top_in_role` columns `job_title, salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('ENGINEER', 'ANALYST')` для `last_name`, `job_title`, `salary`, `FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY salary DESC) AS top_in_role` столбцы `job_title, salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`origin_code IN ('TAS', 'DXB')` yo'nalishlari uchun `origin_code`, `destination_code`, `distance_km`, `RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC) AS dist_rank` ustunlarini `origin_code, dist_rank LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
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
    "task": "`origin_code IN ('TAS', 'DXB')` yo'nalishlari uchun `origin_code`, `destination_code`, `distance_km`, `RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC) AS dist_rank` ustunlarini `origin_code, dist_rank LIMIT 20` chiqaring.",
    "explanation": "`RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC)`.",
    "titleEn": "routes inside distance by rank (route)",
    "titleRu": "маршруты внутри дистанция по рейтинг (route)",
    "taskEn": "`origin_code IN ('TAS', 'DXB')` routes for `origin_code`, `destination_code`, `distance_km`, `RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC) AS dist_rank` columns `origin_code, dist_rank LIMIT 20` display. 📋 **Source Table(s):** `route`",
    "taskRu": "`origin_code IN ('TAS', 'DXB')` маршруты для `origin_code`, `destination_code`, `distance_km`, `RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC) AS dist_rank` столбцы `origin_code, dist_rank LIMIT 20` вывести. 📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`x.event_id`, `x.event_type`, `x.cost`, `x.drnk` ustunlarini `FROM (SELECT event_id, event_type, cost, DENSE_RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS drnk FROM maintenance_event) x WHERE x.drnk <= 2 ORDER BY x.event_type, x.drnk` shaklida chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT x.event_id, x.event_type, x.cost, x.drnk FROM (SELECT event_id, event_type, cost, DENSE_RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS drnk FROM maintenance_event) x WHERE x.drnk <= 2 ORDER BY x.event_type, x.drnk",
    "hint": "Window funksiyani `WHERE` da bevosita ishlatib bo'lmaydi, `FROM (...) x` ichiga oling!",
    "tags": [
      "TOP_N_PER_GROUP",
      "DENSE_RANK"
    ],
    "solutions": [
      "SELECT x.event_id, x.event_type, x.cost, x.drnk FROM (SELECT event_id, event_type, cost, DENSE_RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS drnk FROM maintenance_event) x WHERE x.drnk <= 2 ORDER BY x.event_type, x.drnk"
    ],
    "task": "`x.event_id`, `x.event_type`, `x.cost`, `x.drnk` ustunlarini `FROM (SELECT event_id, event_type, cost, DENSE_RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS drnk FROM maintenance_event) x WHERE x.drnk <= 2 ORDER BY x.event_type, x.drnk` shaklida chiqaring.",
    "explanation": "Window funksiyani `WHERE` da bevosita ishlatib bo'lmaydi, `FROM (...) x` ichiga oling!",
    "titleEn": "maintenance type inside price rank (DENSE_RANK)",
    "titleRu": "техобслуживание тип внутри цена рейтинг (DENSE_RANK)",
    "taskEn": "`x.event_id`, `x.event_type`, `x.cost`, `x.drnk` columns `FROM (SELECT event_id, event_type, cost, DENSE_RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS drnk FROM maintenance_event) x WHERE x.drnk <= 2 ORDER BY x.event_type, x.drnk` shaklida display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`x.event_id`, `x.event_type`, `x.cost`, `x.drnk` столбцы `FROM (SELECT event_id, event_type, cost, DENSE_RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS drnk FROM maintenance_event) x WHERE x.drnk <= 2 ORDER BY x.event_type, x.drnk` shaklida вывести. 📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01'` uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 20",
    "hint": "`COUNT(*) OVER (PARTITION BY r.destination_code)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "COUNT_OVER"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 20"
    ],
    "task": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01'` uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 20` chiqaring.",
    "explanation": "`COUNT(*) OVER (PARTITION BY r.destination_code)`.",
    "titleEn": "January 2025 flights delay and group count",
    "titleRu": "январь 2025 рейсы задержка и группа количество",
    "taskEn": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01'` for `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group` columns `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 20` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01'` для `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group` столбцы `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 20` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "title": "Yanvar 2025 Parvozlarida Kechikish Running Total (ROWS UNBOUNDED PRECEDING)",
    "story": "Mock Q9 dagi eng muhim noziklik: `ROWS UNBOUNDED PRECEDING` va `f.scheduled_departure, f.flight_id` tartibi.",
    "taskUz": "Yanvar 2025 `COMPLETED` reyslar uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25",
    "hint": "`ROWS UNBOUNDED PRECEDING` teng qiymatlarni bittadan qo'shadi.",
    "tags": [
      "MOCK_Q9_DRILL",
      "RUNNING_TOTAL"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslar uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` chiqaring.",
    "explanation": "`ROWS UNBOUNDED PRECEDING` teng qiymatlarni bittadan qo'shadi.",
    "titleEn": "January 2025 flights delay Running Total (ROWS UNBOUNDED PRECEDING)",
    "titleRu": "январь 2025 рейсы задержка Running Total (ROWS UNBOUNDED PRECEDING)",
    "taskEn": "January 2025 `COMPLETED` flights for `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay` columns `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы для `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay` столбцы `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslari uchun `f.flight_no`, `r.destination_code`, `f.scheduled_departure`, `LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, f.scheduled_departure, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25",
    "hint": "`LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "LEAD"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, f.scheduled_departure, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslari uchun `f.flight_no`, `r.destination_code`, `f.scheduled_departure`, `LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` chiqaring.",
    "explanation": "`LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "titleEn": "January 2025 flights next flights (LEAD)",
    "titleRu": "январь 2025 рейсы следующий рейсы (LEAD)",
    "taskEn": "January 2025 `COMPLETED` flights for `f.flight_no`, `r.destination_code`, `f.scheduled_departure`, `LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure` columns `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы для `f.flight_no`, `r.destination_code`, `f.scheduled_departure`, `LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure` столбцы `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslari uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank` ustunlarini `r.destination_code, delay_rank, f.flight_id LIMIT 25` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, delay_rank, f.flight_id LIMIT 25",
    "hint": "`RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "RANK"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, delay_rank, f.flight_id LIMIT 25"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslari uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank` ustunlarini `r.destination_code, delay_rank, f.flight_id LIMIT 25` chiqaring.",
    "explanation": "`RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC)`.",
    "titleEn": "January 2025 delay rank (RANK OVER PARTITION)",
    "titleRu": "январь 2025 задержка рейтинг (RANK OVER PARTITION)",
    "taskEn": "January 2025 `COMPLETED` flights for `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank` columns `r.destination_code, delay_rank, f.flight_id LIMIT 25` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы для `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank` столбцы `r.destination_code, delay_rank, f.flight_id LIMIT 25` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "Aprel 1–10 `COMPLETED` reyslar uchun `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `a.registration`, `delay_minutes`, `flights_in_group`, `running_delay`, `delay_rank`, `next_departure` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "Mock Q9 ni `2025-04-01`..`2025-04-11` oralig'i uchun yozing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "APRIL"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "Aprel 1–10 `COMPLETED` reyslar uchun `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `a.registration`, `delay_minutes`, `flights_in_group`, `running_delay`, `delay_rank`, `next_departure` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "Mock Q9 ni `2025-04-01`..`2025-04-11` oralig'i uchun yozing.",
    "titleEn": "April 2025 flights 4 ta Window function (G-SKEB and other)",
    "titleRu": "апрель 2025 рейсы 4 ta Window функция (G-SKEB и другой)",
    "taskEn": "April 1–10 `COMPLETED` flights for `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `a.registration`, `delay_minutes`, `flights_in_group`, `running_delay`, `delay_rank`, `next_departure` columns `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "апрель 1–10 `COMPLETED` рейсы для `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `a.registration`, `delay_minutes`, `flights_in_group`, `running_delay`, `delay_rank`, `next_departure` столбцы `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "title": "PARTITION BY r.origin_code (Jo'nash Aeroporti Bo'yicha Oyna)",
    "story": "Manzil o'rniga jo'nash aeroporti (`r.origin_code`) bo'yicha `PARTITION BY` qilib Mock Q9 funksiyalarini bajaring.",
    "taskUz": "Yanvar 2025 `COMPLETED` reyslari (`r.origin_code = 'TAS'`) uchun `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY r.origin_code) AS flights_in_group`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay`, `RANK() OVER (PARTITION BY r.origin_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank`, `LEAD(f.scheduled_departure) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure` ustunlarini `f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.origin_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.origin_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'TAS' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id",
    "hint": "`PARTITION BY r.origin_code` ishlating.",
    "tags": [
      "MOCK_Q9_DRILL",
      "TAS"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.origin_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.origin_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'TAS' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslari (`r.origin_code = 'TAS'`) uchun `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY r.origin_code) AS flights_in_group`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay`, `RANK() OVER (PARTITION BY r.origin_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank`, `LEAD(f.scheduled_departure) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure` ustunlarini `f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`PARTITION BY r.origin_code` ishlating.",
    "titleEn": "PARTITION BY r.origin_code (Jo'nash airports by window)",
    "titleRu": "PARTITION BY r.origin_code (Jo'nash аэропорты по окно)",
    "taskEn": "January 2025 `COMPLETED` flights (`r.origin_code = 'TAS'`) for `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY r.origin_code) AS flights_in_group`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay`, `RANK() OVER (PARTITION BY r.origin_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank`, `LEAD(f.scheduled_departure) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure` columns `f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы (`r.origin_code = 'TAS'`) для `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY r.origin_code) AS flights_in_group`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay`, `RANK() OVER (PARTITION BY r.origin_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank`, `LEAD(f.scheduled_departure) OVER (PARTITION BY r.origin_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure` столбцы `f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "title": "PARTITION BY a.registration (Samolyot Kesimida Oyna Funksiyalari)",
    "story": "Har bir samolyotning yanvar 2025 parvozlaridagi ketma-ket kechikishlari va navbatdagi reysi.",
    "taskUz": "Yanvar 2025 `COMPLETED` reyslaridan `a.registration = 'G-SKAA'` yoki `'G-SKAB'` uchun `a.registration`, `f.flight_no`, `f.scheduled_departure`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY a.registration) AS plane_flights`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay`, `LEAD(f.scheduled_departure) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id) AS next_flight` ustunlarini `a.registration, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "SELECT a.registration, f.flight_no, f.scheduled_departure, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY a.registration) AS plane_flights, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, LEAD(f.scheduled_departure) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id) AS next_flight FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration IN ('G-SKAA', 'G-SKAB') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY a.registration, f.scheduled_departure, f.flight_id",
    "hint": "`PARTITION BY a.registration` bilan guruhlang.",
    "tags": [
      "MOCK_Q9_DRILL",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT a.registration, f.flight_no, f.scheduled_departure, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY a.registration) AS plane_flights, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, LEAD(f.scheduled_departure) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id) AS next_flight FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration IN ('G-SKAA', 'G-SKAB') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY a.registration, f.scheduled_departure, f.flight_id"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslaridan `a.registration = 'G-SKAA'` yoki `'G-SKAB'` uchun `a.registration`, `f.flight_no`, `f.scheduled_departure`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY a.registration) AS plane_flights`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay`, `LEAD(f.scheduled_departure) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id) AS next_flight` ustunlarini `a.registration, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`PARTITION BY a.registration` bilan guruhlang.",
    "titleEn": "PARTITION BY a.registration (aircraft breakdown window functions)",
    "titleRu": "PARTITION BY a.registration (самолёты разрез оконные функции)",
    "taskEn": "January 2025 `COMPLETED` flights `a.registration = 'G-SKAA'` or `'G-SKAB'` for `a.registration`, `f.flight_no`, `f.scheduled_departure`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY a.registration) AS plane_flights`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay`, `LEAD(f.scheduled_departure) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id) AS next_flight` columns `a.registration, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "январь 2025 `COMPLETED` рейсы `a.registration = 'G-SKAA'` или `'G-SKAB'` для `a.registration`, `f.flight_no`, `f.scheduled_departure`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `COUNT(*) OVER (PARTITION BY a.registration) AS plane_flights`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay`, `LEAD(f.scheduled_departure) OVER (PARTITION BY a.registration ORDER BY f.scheduled_departure, f.flight_id) AS next_flight` столбцы `a.registration, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, aircraft`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslarida `r.destination_code IN ('DXB', 'LHR')` uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS dest_avg_delay` ustunlarini `r.destination_code, f.scheduled_departure` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min, ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS dest_avg_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('DXB', 'LHR') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure",
    "hint": "`ROUND(AVG(...) OVER (PARTITION BY r.destination_code), 1)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "AVG_OVER"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min, ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS dest_avg_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('DXB', 'LHR') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslarida `r.destination_code IN ('DXB', 'LHR')` uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS dest_avg_delay` ustunlarini `r.destination_code, f.scheduled_departure` chiqaring.",
    "explanation": "`ROUND(AVG(...) OVER (PARTITION BY r.destination_code), 1)`.",
    "titleEn": "average delay with compare (AVG OVER PARTITION)",
    "titleRu": "среднее задержка с сравнить (AVG OVER PARTITION)",
    "taskEn": "January 2025 `COMPLETED` flights `r.destination_code IN ('DXB', 'LHR')` for `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS dest_avg_delay` columns `r.destination_code, f.scheduled_departure` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы `r.destination_code IN ('DXB', 'LHR')` для `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS dest_avg_delay` столбцы `r.destination_code, f.scheduled_departure` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "`channel = 'WEB' AND status = 'CONFIRMED'` bronlari uchun `booking_ref`, `booked_at`, `total_amount`, `COUNT(*) OVER () AS web_cnt`, `SUM(total_amount) OVER (ORDER BY booked_at, booking_id ROWS UNBOUNDED PRECEDING) AS running_revenue`, `LEAD(booked_at) OVER (ORDER BY booked_at, booking_id) AS next_booking` ustunlarini `booked_at, booking_id LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT booking_ref, booked_at, total_amount, COUNT(*) OVER () AS web_cnt, SUM(total_amount) OVER (ORDER BY booked_at, booking_id ROWS UNBOUNDED PRECEDING) AS running_revenue, LEAD(booked_at) OVER (ORDER BY booked_at, booking_id) AS next_booking FROM booking WHERE channel = 'WEB' AND status = 'CONFIRMED' ORDER BY booked_at, booking_id LIMIT 20",
    "hint": "Mock Q9 dagi `SUM ROWS` va `LEAD` ni `booking` da qo'llang.",
    "tags": [
      "WINDOW",
      "BOOKING"
    ],
    "solutions": [
      "SELECT booking_ref, booked_at, total_amount, COUNT(*) OVER () AS web_cnt, SUM(total_amount) OVER (ORDER BY booked_at, booking_id ROWS UNBOUNDED PRECEDING) AS running_revenue, LEAD(booked_at) OVER (ORDER BY booked_at, booking_id) AS next_booking FROM booking WHERE channel = 'WEB' AND status = 'CONFIRMED' ORDER BY booked_at, booking_id LIMIT 20"
    ],
    "task": "`channel = 'WEB' AND status = 'CONFIRMED'` bronlari uchun `booking_ref`, `booked_at`, `total_amount`, `COUNT(*) OVER () AS web_cnt`, `SUM(total_amount) OVER (ORDER BY booked_at, booking_id ROWS UNBOUNDED PRECEDING) AS running_revenue`, `LEAD(booked_at) OVER (ORDER BY booked_at, booking_id) AS next_booking` ustunlarini `booked_at, booking_id LIMIT 20` chiqaring.",
    "explanation": "Mock Q9 dagi `SUM ROWS` va `LEAD` ni `booking` da qo'llang.",
    "titleEn": "bookings by Running Total (booking)",
    "titleRu": "бронирования по Running Total (booking)",
    "taskEn": "`channel = 'WEB' AND status = 'CONFIRMED'` bookings for `booking_ref`, `booked_at`, `total_amount`, `COUNT(*) OVER () AS web_cnt`, `SUM(total_amount) OVER (ORDER BY booked_at, booking_id ROWS UNBOUNDED PRECEDING) AS running_revenue`, `LEAD(booked_at) OVER (ORDER BY booked_at, booking_id) AS next_booking` columns `booked_at, booking_id LIMIT 20` display. 📋 **Source Table(s):** `booking`",
    "taskRu": "`channel = 'WEB' AND status = 'CONFIRMED'` бронирования для `booking_ref`, `booked_at`, `total_amount`, `COUNT(*) OVER () AS web_cnt`, `SUM(total_amount) OVER (ORDER BY booked_at, booking_id ROWS UNBOUNDED PRECEDING) AS running_revenue`, `LEAD(booked_at) OVER (ORDER BY booked_at, booking_id) AS next_booking` столбцы `booked_at, booking_id LIMIT 20` вывести. 📋 **Исходные таблицы:** `booking`",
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
    "taskUz": "`event_type IN ('AOG', 'C-CHECK')` hodisalari uchun `event_id`, `event_type`, `event_date`, `cost`, `COUNT(*) OVER (PARTITION BY event_type) AS type_cnt`, `SUM(cost) OVER (PARTITION BY event_type ORDER BY event_date, event_id ROWS UNBOUNDED PRECEDING) AS running_cost`, `RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS cost_rank`, `LEAD(event_date) OVER (PARTITION BY event_type ORDER BY event_date, event_id) AS next_event` ustunlarini `event_type, event_date, event_id LIMIT 25` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, event_type, event_date, cost, COUNT(*) OVER (PARTITION BY event_type) AS type_cnt, SUM(cost) OVER (PARTITION BY event_type ORDER BY event_date, event_id ROWS UNBOUNDED PRECEDING) AS running_cost, RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS cost_rank, LEAD(event_date) OVER (PARTITION BY event_type ORDER BY event_date, event_id) AS next_event FROM maintenance_event WHERE event_type IN ('AOG', 'C-CHECK') ORDER BY event_type, event_date, event_id LIMIT 25",
    "hint": "`event_type` bo'yicha `PARTITION BY` qiling.",
    "tags": [
      "MOCK_Q9_DRILL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, event_type, event_date, cost, COUNT(*) OVER (PARTITION BY event_type) AS type_cnt, SUM(cost) OVER (PARTITION BY event_type ORDER BY event_date, event_id ROWS UNBOUNDED PRECEDING) AS running_cost, RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS cost_rank, LEAD(event_date) OVER (PARTITION BY event_type ORDER BY event_date, event_id) AS next_event FROM maintenance_event WHERE event_type IN ('AOG', 'C-CHECK') ORDER BY event_type, event_date, event_id LIMIT 25"
    ],
    "task": "`event_type IN ('AOG', 'C-CHECK')` hodisalari uchun `event_id`, `event_type`, `event_date`, `cost`, `COUNT(*) OVER (PARTITION BY event_type) AS type_cnt`, `SUM(cost) OVER (PARTITION BY event_type ORDER BY event_date, event_id ROWS UNBOUNDED PRECEDING) AS running_cost`, `RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS cost_rank`, `LEAD(event_date) OVER (PARTITION BY event_type ORDER BY event_date, event_id) AS next_event` ustunlarini `event_type, event_date, event_id LIMIT 25` chiqaring.",
    "explanation": "`event_type` bo'yicha `PARTITION BY` qiling.",
    "titleEn": "maintenance cost by window analysis (maintenance_event)",
    "titleRu": "техобслуживание расходы по окно анализ (maintenance_event)",
    "taskEn": "`event_type IN ('AOG', 'C-CHECK')` events for `event_id`, `event_type`, `event_date`, `cost`, `COUNT(*) OVER (PARTITION BY event_type) AS type_cnt`, `SUM(cost) OVER (PARTITION BY event_type ORDER BY event_date, event_id ROWS UNBOUNDED PRECEDING) AS running_cost`, `RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS cost_rank`, `LEAD(event_date) OVER (PARTITION BY event_type ORDER BY event_date, event_id) AS next_event` columns `event_type, event_date, event_id LIMIT 25` display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`event_type IN ('AOG', 'C-CHECK')` события для `event_id`, `event_type`, `event_date`, `cost`, `COUNT(*) OVER (PARTITION BY event_type) AS type_cnt`, `SUM(cost) OVER (PARTITION BY event_type ORDER BY event_date, event_id ROWS UNBOUNDED PRECEDING) AS running_cost`, `RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS cost_rank`, `LEAD(event_date) OVER (PARTITION BY event_type ORDER BY event_date, event_id) AS next_event` столбцы `event_type, event_date, event_id LIMIT 25` вывести. 📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`ticket` dan `ticket_id`, `fare_class`, `price`, `COUNT(*) OVER (PARTITION BY fare_class) AS class_cnt`, `SUM(price) OVER (PARTITION BY fare_class ORDER BY ticket_id ROWS UNBOUNDED PRECEDING) AS running_sales`, `RANK() OVER (PARTITION BY fare_class ORDER BY price DESC) AS price_rank` ustunlarini `fare_class, ticket_id LIMIT 25` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, fare_class, price, COUNT(*) OVER (PARTITION BY fare_class) AS class_cnt, SUM(price) OVER (PARTITION BY fare_class ORDER BY ticket_id ROWS UNBOUNDED PRECEDING) AS running_sales, RANK() OVER (PARTITION BY fare_class ORDER BY price DESC) AS price_rank FROM ticket ORDER BY fare_class, ticket_id LIMIT 25",
    "hint": "`PARTITION BY fare_class`.",
    "tags": [
      "WINDOW",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, fare_class, price, COUNT(*) OVER (PARTITION BY fare_class) AS class_cnt, SUM(price) OVER (PARTITION BY fare_class ORDER BY ticket_id ROWS UNBOUNDED PRECEDING) AS running_sales, RANK() OVER (PARTITION BY fare_class ORDER BY price DESC) AS price_rank FROM ticket ORDER BY fare_class, ticket_id LIMIT 25"
    ],
    "task": "`ticket` dan `ticket_id`, `fare_class`, `price`, `COUNT(*) OVER (PARTITION BY fare_class) AS class_cnt`, `SUM(price) OVER (PARTITION BY fare_class ORDER BY ticket_id ROWS UNBOUNDED PRECEDING) AS running_sales`, `RANK() OVER (PARTITION BY fare_class ORDER BY price DESC) AS price_rank` ustunlarini `fare_class, ticket_id LIMIT 25` chiqaring.",
    "explanation": "`PARTITION BY fare_class`.",
    "titleEn": "passengers tickets: Fare Class inside price rank and Running Total",
    "titleRu": "пассажиры билеты: Fare Class внутри цена рейтинг и Running Total",
    "taskEn": "from `ticket` `ticket_id`, `fare_class`, `price`, `COUNT(*) OVER (PARTITION BY fare_class) AS class_cnt`, `SUM(price) OVER (PARTITION BY fare_class ORDER BY ticket_id ROWS UNBOUNDED PRECEDING) AS running_sales`, `RANK() OVER (PARTITION BY fare_class ORDER BY price DESC) AS price_rank` columns `fare_class, ticket_id LIMIT 25` display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "из `ticket` `ticket_id`, `fare_class`, `price`, `COUNT(*) OVER (PARTITION BY fare_class) AS class_cnt`, `SUM(price) OVER (PARTITION BY fare_class ORDER BY ticket_id ROWS UNBOUNDED PRECEDING) AS running_sales`, `RANK() OVER (PARTITION BY fare_class ORDER BY price DESC) AS price_rank` столбцы `fare_class, ticket_id LIMIT 25` вывести. 📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code = 'LHR'` uchun `f.flight_no`, `f.scheduled_departure`, `LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS next_dep`, `ROUND(EXTRACT(EPOCH FROM (LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) - f.scheduled_departure)) / 60) AS gap_minutes` ustunlarini `f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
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
    "task": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code = 'LHR'` uchun `f.flight_no`, `f.scheduled_departure`, `LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS next_dep`, `ROUND(EXTRACT(EPOCH FROM (LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) - f.scheduled_departure)) / 60) AS gap_minutes` ustunlarini `f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`LEAD(...) - f.scheduled_departure` ni `EXTRACT(EPOCH FROM ...)` ga bering.",
    "titleEn": "LEAD with two flights Orasidagi Interfal (Sooat/Daqiqa)",
    "titleRu": "LEAD с два рейсы Orasidagi Interfal (Sooat/Daqiqa)",
    "taskEn": "January 2025 `COMPLETED` flights `r.destination_code = 'LHR'` for `f.flight_no`, `f.scheduled_departure`, `LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS next_dep`, `ROUND(EXTRACT(EPOCH FROM (LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) - f.scheduled_departure)) / 60) AS gap_minutes` columns `f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы `r.destination_code = 'LHR'` для `f.flight_no`, `f.scheduled_departure`, `LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS next_dep`, `ROUND(EXTRACT(EPOCH FROM (LEAD(f.scheduled_departure) OVER (ORDER BY f.scheduled_departure, f.flight_id) - f.scheduled_departure)) / 60) AS gap_minutes` столбцы `f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code = 'TAS'` uchun `f.flight_no`, `f.scheduled_departure`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `LAG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS prev_delay` ustunlarini `f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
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
    "task": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code = 'TAS'` uchun `f.flight_no`, `f.scheduled_departure`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `LAG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS prev_delay` ustunlarini `f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`LAG(...) OVER (ORDER BY f.scheduled_departure, f.flight_id)`.",
    "titleEn": "LAG with previous flights delay compare",
    "titleRu": "LAG с предыдущий рейсы задержка сравнить",
    "taskEn": "January 2025 `COMPLETED` flights `r.destination_code = 'TAS'` for `f.flight_no`, `f.scheduled_departure`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `LAG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS prev_delay` columns `f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы `r.destination_code = 'TAS'` для `f.flight_no`, `f.scheduled_departure`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes`, `LAG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (ORDER BY f.scheduled_departure, f.flight_id) AS prev_delay` столбцы `f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslari (`r.destination_code = 'IST'`) uchun `f.flight_no`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS rnk`, `DENSE_RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS drnk` ustunlarini `rnk, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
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
    "task": "Yanvar 2025 `COMPLETED` reyslari (`r.destination_code = 'IST'`) uchun `f.flight_no`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS rnk`, `DENSE_RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS drnk` ustunlarini `rnk, f.flight_id` chiqaring.",
    "explanation": "`RANK()` va `DENSE_RANK()` ni bitta manzilda solishtiring.",
    "titleEn": "DENSE_RANK vs RANK delay (January 2025)",
    "titleRu": "DENSE_RANK vs RANK задержка (январь 2025)",
    "taskEn": "January 2025 `COMPLETED` flights (`r.destination_code = 'IST'`) for `f.flight_no`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS rnk`, `DENSE_RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS drnk` columns `rnk, f.flight_id` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы (`r.destination_code = 'IST'`) для `f.flight_no`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS rnk`, `DENSE_RANK() OVER (ORDER BY ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) DESC) AS drnk` столбцы `rnk, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` va `f.actual_departure > f.scheduled_departure` reyslari uchun Mock Q9 ning barcha 10 ta ustunini `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.actual_departure > f.scheduled_departure AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25",
    "hint": "`AND f.actual_departure > f.scheduled_departure` qo'shing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "DELAY_ONLY"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.actual_departure > f.scheduled_departure AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25"
    ],
    "task": "Yanvar 2025 `COMPLETED` va `f.actual_departure > f.scheduled_departure` reyslari uchun Mock Q9 ning barcha 10 ta ustunini `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` chiqaring.",
    "explanation": "`AND f.actual_departure > f.scheduled_departure` qo'shing.",
    "titleEn": "only Kechikkan (delay > 0) flights for Mock Q9",
    "titleRu": "только Kechikkan (delay > 0) рейсы для Mock Q9",
    "taskEn": "January 2025 `COMPLETED` and `f.actual_departure > f.scheduled_departure` flights for Mock Q9 of all 10 ta column `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` display. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "январь 2025 `COMPLETED` и `f.actual_departure > f.scheduled_departure` рейсы для Mock Q9 все 10 ta столбец `r.destination_code, f.scheduled_departure, f.flight_id LIMIT 25` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "taskUz": "Derived table `x` ichida Yanvar 2025 `COMPLETED` reyslari uchun `delay_rank` hisoblang, tashqida `WHERE x.delay_rank <= 2` ni `x.destination_code, x.delay_rank, x.flight_no` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT x.flight_no, x.destination_code, x.registration, x.delay_minutes, x.delay_rank FROM (SELECT f.flight_no, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') x WHERE x.delay_rank <= 2 ORDER BY x.destination_code, x.delay_rank, x.flight_no",
    "hint": "Mock Q9 ni sub-so'rovga olib `WHERE x.delay_rank <= 2` bering.",
    "tags": [
      "MOCK_Q9_DRILL",
      "TOP_N_PER_GROUP"
    ],
    "solutions": [
      "SELECT x.flight_no, x.destination_code, x.registration, x.delay_minutes, x.delay_rank FROM (SELECT f.flight_no, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') x WHERE x.delay_rank <= 2 ORDER BY x.destination_code, x.delay_rank, x.flight_no"
    ],
    "task": "Derived table `x` ichida Yanvar 2025 `COMPLETED` reyslari uchun `delay_rank` hisoblang, tashqida `WHERE x.delay_rank <= 2` ni `x.destination_code, x.delay_rank, x.flight_no` bo'yicha chiqaring.",
    "explanation": "Mock Q9 ni sub-so'rovga olib `WHERE x.delay_rank <= 2` bering.",
    "titleEn": "January 2025 Boshidagi most greater delay (Top-2 Per Destination)",
    "titleRu": "январь 2025 Boshidagi самый больше задержка (Top-2 Per Destination)",
    "taskEn": "Derived table `x` inside January 2025 `COMPLETED` flights for `delay_rank` calculate, outside `WHERE x.delay_rank <= 2` `x.destination_code, x.delay_rank, x.flight_no` ordered by it. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Derived table `x` внутри январь 2025 `COMPLETED` рейсы для `delay_rank` вычислить, снаружи `WHERE x.delay_rank <= 2` `x.destination_code, x.delay_rank, x.flight_no` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` va `d.country_code IN ('GB', 'FR', 'DE')` reyslari uchun Mock Q9 ning 10 ta ustunini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft, airport`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE d.country_code IN ('GB', 'FR', 'DE') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`JOIN airport d ON d.airport_code = r.destination_code` qo'shing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "EUROPE"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE d.country_code IN ('GB', 'FR', 'DE') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "Yanvar 2025 `COMPLETED` va `d.country_code IN ('GB', 'FR', 'DE')` reyslari uchun Mock Q9 ning 10 ta ustunini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`JOIN airport d ON d.airport_code = r.destination_code` qo'shing.",
    "titleEn": "Europe destination departed January flights for Mock Q9",
    "titleRu": "Европа пункт назначения вылетел январь рейсы для Mock Q9",
    "taskEn": "January 2025 `COMPLETED` and `d.country_code IN ('GB', 'FR', 'DE')` flights for Mock Q9 of 10 ta column `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft, airport`",
    "taskRu": "январь 2025 `COMPLETED` и `d.country_code IN ('GB', 'FR', 'DE')` рейсы для Mock Q9 10 ta столбец `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft, airport`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` va `r.origin_code = 'LHR'` reyslari uchun Mock Q9 ustunlari + `captain` ni `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft, employee`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE r.origin_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`JOIN employee c ON c.emp_id = f.captain_id`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE r.origin_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "Yanvar 2025 `COMPLETED` va `r.origin_code = 'LHR'` reyslari uchun Mock Q9 ustunlari + `captain` ni `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`JOIN employee c ON c.emp_id = f.captain_id`.",
    "titleEn": "Mock Q9 + captains first name with (employee JOIN)",
    "titleRu": "Mock Q9 + капитаны имя с (employee JOIN)",
    "taskEn": "January 2025 `COMPLETED` and `r.origin_code = 'LHR'` flights for Mock Q9 columns + `captain` `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft, employee`",
    "taskRu": "январь 2025 `COMPLETED` и `r.origin_code = 'LHR'` рейсы для Mock Q9 столбцы + `captain` `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft, employee`",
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
    "taskUz": "`aircraft a JOIN aircraft_type t ON t.type_code = a.type_code` orqali `a.home_base IS NOT NULL` samolyotlar uchun `a.home_base`, `a.registration`, `a.delivery_date`, `t.seats_economy`, `ROW_NUMBER() OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id) AS seq`, `SUM(t.seats_economy) OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id ROWS UNBOUNDED PRECEDING) AS running_econ_seats` ustunlarini `a.home_base, seq` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT a.home_base, a.registration, a.delivery_date, t.seats_economy, ROW_NUMBER() OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id) AS seq, SUM(t.seats_economy) OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id ROWS UNBOUNDED PRECEDING) AS running_econ_seats FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.home_base IS NOT NULL ORDER BY a.home_base, seq",
    "hint": "`PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id`.",
    "tags": [
      "WINDOW",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT a.home_base, a.registration, a.delivery_date, t.seats_economy, ROW_NUMBER() OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id) AS seq, SUM(t.seats_economy) OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id ROWS UNBOUNDED PRECEDING) AS running_econ_seats FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.home_base IS NOT NULL ORDER BY a.home_base, seq"
    ],
    "task": "`aircraft a JOIN aircraft_type t ON t.type_code = a.type_code` orqali `a.home_base IS NOT NULL` samolyotlar uchun `a.home_base`, `a.registration`, `a.delivery_date`, `t.seats_economy`, `ROW_NUMBER() OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id) AS seq`, `SUM(t.seats_economy) OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id ROWS UNBOUNDED PRECEDING) AS running_econ_seats` ustunlarini `a.home_base, seq` chiqaring.",
    "explanation": "`PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id`.",
    "titleEn": "aircraft Yetkazilish Running Count & Rank (aircraft)",
    "titleRu": "самолёты Yetkazilish Running Count & Rank (aircraft)",
    "taskEn": "`aircraft a JOIN aircraft_type t ON t.type_code = a.type_code` using `a.home_base IS NOT NULL` aircraft for `a.home_base`, `a.registration`, `a.delivery_date`, `t.seats_economy`, `ROW_NUMBER() OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id) AS seq`, `SUM(t.seats_economy) OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id ROWS UNBOUNDED PRECEDING) AS running_econ_seats` columns `a.home_base, seq` display. 📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "`aircraft a JOIN aircraft_type t ON t.type_code = a.type_code` через `a.home_base IS NOT NULL` самолёты для `a.home_base`, `a.registration`, `a.delivery_date`, `t.seats_economy`, `ROW_NUMBER() OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id) AS seq`, `SUM(t.seats_economy) OVER (PARTITION BY a.home_base ORDER BY a.delivery_date, a.aircraft_id ROWS UNBOUNDED PRECEDING) AS running_econ_seats` столбцы `a.home_base, seq` вывести. 📋 **Исходные таблицы:** `aircraft, aircraft_type`",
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
    "taskUz": "`employee` dan `last_name`, `base_airport`, `salary`, `MAX(salary) OVER (PARTITION BY base_airport) AS hub_max`, `MAX(salary) OVER (PARTITION BY base_airport) - salary AS gap_to_top` ustunlarini `base_airport, gap_to_top ASC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, base_airport, salary, MAX(salary) OVER (PARTITION BY base_airport) AS hub_max, MAX(salary) OVER (PARTITION BY base_airport) - salary AS gap_to_top FROM employee ORDER BY base_airport, gap_to_top ASC, last_name",
    "hint": "`MAX(salary) OVER (PARTITION BY base_airport) - salary`.",
    "tags": [
      "WINDOW",
      "MAX_OVER"
    ],
    "solutions": [
      "SELECT last_name, base_airport, salary, MAX(salary) OVER (PARTITION BY base_airport) AS hub_max, MAX(salary) OVER (PARTITION BY base_airport) - salary AS gap_to_top FROM employee ORDER BY base_airport, gap_to_top ASC, last_name"
    ],
    "task": "`employee` dan `last_name`, `base_airport`, `salary`, `MAX(salary) OVER (PARTITION BY base_airport) AS hub_max`, `MAX(salary) OVER (PARTITION BY base_airport) - salary AS gap_to_top` ustunlarini `base_airport, gap_to_top ASC, last_name` chiqaring.",
    "explanation": "`MAX(salary) OVER (PARTITION BY base_airport) - salary`.",
    "titleEn": "employees salary base MAX from difference (MAX OVER)",
    "titleRu": "сотрудники зарплата база MAX из различие (MAX OVER)",
    "taskEn": "from `employee` `last_name`, `base_airport`, `salary`, `MAX(salary) OVER (PARTITION BY base_airport) AS hub_max`, `MAX(salary) OVER (PARTITION BY base_airport) - salary AS gap_to_top` columns `base_airport, gap_to_top ASC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "из `employee` `last_name`, `base_airport`, `salary`, `MAX(salary) OVER (PARTITION BY base_airport) AS hub_max`, `MAX(salary) OVER (PARTITION BY base_airport) - salary AS gap_to_top` столбцы `base_airport, gap_to_top ASC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`status = 'CONFIRMED'` bronlari uchun `channel`, `booking_ref`, `booked_at`, `total_amount`, `LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id) AS prev_amount` ustunlarini `channel, booked_at, booking_id LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT channel, booking_ref, booked_at, total_amount, LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id) AS prev_amount FROM booking WHERE status = 'CONFIRMED' ORDER BY channel, booked_at, booking_id LIMIT 20",
    "hint": "`LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id)`.",
    "tags": [
      "LAG",
      "BOOKING"
    ],
    "solutions": [
      "SELECT channel, booking_ref, booked_at, total_amount, LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id) AS prev_amount FROM booking WHERE status = 'CONFIRMED' ORDER BY channel, booked_at, booking_id LIMIT 20"
    ],
    "task": "`status = 'CONFIRMED'` bronlari uchun `channel`, `booking_ref`, `booked_at`, `total_amount`, `LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id) AS prev_amount` ustunlarini `channel, booked_at, booking_id LIMIT 20` chiqaring.",
    "explanation": "`LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id)`.",
    "titleEn": "passengers bookings: LAG with Avvalgi bookings Summasi",
    "titleRu": "пассажиры бронирования: LAG с Avvalgi бронирования Summasi",
    "taskEn": "`status = 'CONFIRMED'` bookings for `channel`, `booking_ref`, `booked_at`, `total_amount`, `LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id) AS prev_amount` columns `channel, booked_at, booking_id LIMIT 20` display. 📋 **Source Table(s):** `booking`",
    "taskRu": "`status = 'CONFIRMED'` бронирования для `channel`, `booking_ref`, `booked_at`, `total_amount`, `LAG(total_amount) OVER (PARTITION BY channel ORDER BY booked_at, booking_id) AS prev_amount` столбцы `channel, booked_at, booking_id LIMIT 20` вывести. 📋 **Исходные таблицы:** `booking`",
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
    "taskUz": "`ticket` dan `ticket_id`, `flight_id`, `fare_class`, `price`, `COUNT(*) OVER (PARTITION BY flight_id) AS tickets_on_flight`, `ROUND(AVG(price) OVER (PARTITION BY flight_id), 2) AS flight_avg_price` ustunlarini `flight_id, ticket_id LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, flight_id, fare_class, price, COUNT(*) OVER (PARTITION BY flight_id) AS tickets_on_flight, ROUND(AVG(price) OVER (PARTITION BY flight_id), 2) AS flight_avg_price FROM ticket ORDER BY flight_id, ticket_id LIMIT 20",
    "hint": "`PARTITION BY flight_id`.",
    "tags": [
      "WINDOW",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, flight_id, fare_class, price, COUNT(*) OVER (PARTITION BY flight_id) AS tickets_on_flight, ROUND(AVG(price) OVER (PARTITION BY flight_id), 2) AS flight_avg_price FROM ticket ORDER BY flight_id, ticket_id LIMIT 20"
    ],
    "task": "`ticket` dan `ticket_id`, `flight_id`, `fare_class`, `price`, `COUNT(*) OVER (PARTITION BY flight_id) AS tickets_on_flight`, `ROUND(AVG(price) OVER (PARTITION BY flight_id), 2) AS flight_avg_price` ustunlarini `flight_id, ticket_id LIMIT 20` chiqaring.",
    "explanation": "`PARTITION BY flight_id`.",
    "titleEn": "tickets price: aircraft by average and total Summa (OVER PARTITION)",
    "titleRu": "билеты цена: самолёты по среднее и итого Summa (OVER PARTITION)",
    "taskEn": "from `ticket` `ticket_id`, `flight_id`, `fare_class`, `price`, `COUNT(*) OVER (PARTITION BY flight_id) AS tickets_on_flight`, `ROUND(AVG(price) OVER (PARTITION BY flight_id), 2) AS flight_avg_price` columns `flight_id, ticket_id LIMIT 20` display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "из `ticket` `ticket_id`, `flight_id`, `fare_class`, `price`, `COUNT(*) OVER (PARTITION BY flight_id) AS tickets_on_flight`, `ROUND(AVG(price) OVER (PARTITION BY flight_id), 2) AS flight_avg_price` столбцы `flight_id, ticket_id LIMIT 20` вывести. 📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`route` dan `origin_code`, `destination_code`, `is_international`, `base_fare`, `RANK() OVER (PARTITION BY is_international ORDER BY base_fare DESC) AS fare_rank`, `LEAD(base_fare) OVER (PARTITION BY is_international ORDER BY base_fare DESC, route_id) AS next_lower_fare` ustunlarini `is_international, fare_rank LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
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
    "task": "`route` dan `origin_code`, `destination_code`, `is_international`, `base_fare`, `RANK() OVER (PARTITION BY is_international ORDER BY base_fare DESC) AS fare_rank`, `LEAD(base_fare) OVER (PARTITION BY is_international ORDER BY base_fare DESC, route_id) AS next_lower_fare` ustunlarini `is_international, fare_rank LIMIT 20` chiqaring.",
    "explanation": "`PARTITION BY is_international`.",
    "titleEn": "routes price: International vs Domestic inside rank",
    "titleRu": "маршруты цена: International vs Domestic внутри рейтинг",
    "taskEn": "from `route` `origin_code`, `destination_code`, `is_international`, `base_fare`, `RANK() OVER (PARTITION BY is_international ORDER BY base_fare DESC) AS fare_rank`, `LEAD(base_fare) OVER (PARTITION BY is_international ORDER BY base_fare DESC, route_id) AS next_lower_fare` columns `is_international, fare_rank LIMIT 20` display. 📋 **Source Table(s):** `route`",
    "taskRu": "из `route` `origin_code`, `destination_code`, `is_international`, `base_fare`, `RANK() OVER (PARTITION BY is_international ORDER BY base_fare DESC) AS fare_rank`, `LEAD(base_fare) OVER (PARTITION BY is_international ORDER BY base_fare DESC, route_id) AS next_lower_fare` столбцы `is_international, fare_rank LIMIT 20` вывести. 📋 **Исходные таблицы:** `route`",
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
    "taskUz": "2025-yil 1–10 yanvardagi `COMPLETED` parvozlar uchun Mock Q9 ning barcha 10 ta ustunini (`flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, `delay_minutes`, `flights_in_group`, `running_delay`, `delay_rank`, `next_departure`) `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-11' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`< DATE '2025-01-11'` bilan Mock Q9 ni yozing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "WINDOW"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-11' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "2025-yil 1–10 yanvardagi `COMPLETED` parvozlar uchun Mock Q9 ning barcha 10 ta ustunini (`flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, `delay_minutes`, `flights_in_group`, `running_delay`, `delay_rank`, `next_departure`) `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`< DATE '2025-01-11'` bilan Mock Q9 ni yozing.",
    "titleEn": "Mock Q9 Prep #1: January 1–10 range for full Mock Q9",
    "titleRu": "Mock Q9 Подготовка #1: январь 1–10 диапазон для полный Mock Q9",
    "taskEn": "2025 1–10 January `COMPLETED` flights for Mock Q9 of all 10 ta column (`flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, `delay_minutes`, `flights_in_group`, `running_delay`, `delay_rank`, `next_departure`) `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "2025 г. 1–10 январь `COMPLETED` рейсы для Mock Q9 все 10 ta столбец (`flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, `delay_minutes`, `flights_in_group`, `running_delay`, `delay_rank`, `next_departure`) `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "taskUz": "2025-yil 15–31 yanvardagi `COMPLETED` parvozlar uchun Mock Q9 ning 10 ta ustunini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-15' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`>= DATE '2025-01-15' AND < DATE '2025-02-01'`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "WINDOW"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-15' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "2025-yil 15–31 yanvardagi `COMPLETED` parvozlar uchun Mock Q9 ning 10 ta ustunini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`>= DATE '2025-01-15' AND < DATE '2025-02-01'`.",
    "titleEn": "Mock Q9 Prep #2: January 15–31 range for Mock Q9",
    "titleRu": "Mock Q9 Подготовка #2: январь 15–31 диапазон для Mock Q9",
    "taskEn": "2025 15–31 January `COMPLETED` flights for Mock Q9 of 10 ta column `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "2025 г. 15–31 январь `COMPLETED` рейсы для Mock Q9 10 ta столбец `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslari (`r.destination_code IN ('TAS', 'DXB', 'LHR')`) uchun `RANK()` o'rniga `DENSE_RANK()` ishlatib Mock Q9 ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, DENSE_RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.destination_code IN ('TAS', 'DXB', 'LHR') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`DENSE_RANK() OVER (...)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "DENSE_RANK"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, DENSE_RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.destination_code IN ('TAS', 'DXB', 'LHR') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslari (`r.destination_code IN ('TAS', 'DXB', 'LHR')`) uchun `RANK()` o'rniga `DENSE_RANK()` ishlatib Mock Q9 ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`DENSE_RANK() OVER (...)`.",
    "titleEn": "Mock Q9 Prep #3: DENSE_RANK with rank",
    "titleRu": "Mock Q9 Подготовка #3: DENSE_RANK с рейтинг",
    "taskEn": "January 2025 `COMPLETED` flights (`r.destination_code IN ('TAS', 'DXB', 'LHR')`) for `RANK()` instead of `DENSE_RANK()` use Mock Q9 columns `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "январь 2025 `COMPLETED` рейсы (`r.destination_code IN ('TAS', 'DXB', 'LHR')`) для `RANK()` вместо `DENSE_RANK()` использовать Mock Q9 столбцы `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslaridan `r.origin_code = 'DXB'` uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_min`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_block`, `RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.scheduled_arrival - f.scheduled_departure) DESC) AS dur_rank` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_min, SUM(ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_block, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.scheduled_arrival - f.scheduled_departure) DESC) AS dur_rank FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'DXB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`scheduled_arrival - scheduled_departure` ni barcha oyna funksiyalarida ishlating.",
    "tags": [
      "MOCK_Q9_DRILL",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_min, SUM(ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_block, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.scheduled_arrival - f.scheduled_departure) DESC) AS dur_rank FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'DXB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslaridan `r.origin_code = 'DXB'` uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_min`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_block`, `RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.scheduled_arrival - f.scheduled_departure) DESC) AS dur_rank` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`scheduled_arrival - scheduled_departure` ni barcha oyna funksiyalarida ishlating.",
    "titleEn": "Mock Q9 Prep #4: flights duration (Block Minutes) Running Total",
    "titleRu": "Mock Q9 Подготовка #4: рейсы длительность (Block Minutes) Running Total",
    "taskEn": "January 2025 `COMPLETED` flights `r.origin_code = 'DXB'` for `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_min`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_block`, `RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.scheduled_arrival - f.scheduled_departure) DESC) AS dur_rank` columns `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы `r.origin_code = 'DXB'` для `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_min`, `SUM(ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_block`, `RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.scheduled_arrival - f.scheduled_departure) DESC) AS dur_rank` столбцы `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code = 'MAN'` uchun `f.flight_no`, `f.scheduled_departure`, `LEAD(TO_CHAR(f.scheduled_departure, 'DD/MM HH24:MI'), 1, 'NONE') OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_dep` ustunlarini `f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, LEAD(TO_CHAR(f.scheduled_departure, 'DD/MM HH24:MI'), 1, 'NONE') OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_dep FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code = 'MAN' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id",
    "hint": "`LEAD(expr, 1, 'NONE')` 3-argument sifatida default qiymat oladi.",
    "tags": [
      "MOCK_Q9_DRILL",
      "LEAD_DEFAULT"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, LEAD(TO_CHAR(f.scheduled_departure, 'DD/MM HH24:MI'), 1, 'NONE') OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_dep FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code = 'MAN' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY f.scheduled_departure, f.flight_id"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code = 'MAN'` uchun `f.flight_no`, `f.scheduled_departure`, `LEAD(TO_CHAR(f.scheduled_departure, 'DD/MM HH24:MI'), 1, 'NONE') OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_dep` ustunlarini `f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`LEAD(expr, 1, 'NONE')` 3-argument sifatida default qiymat oladi.",
    "titleEn": "Mock Q9 Prep #5: LEAD Default value with ('last flights')",
    "titleRu": "Mock Q9 Подготовка #5: LEAD Default значение с ('последний рейсы')",
    "taskEn": "January 2025 `COMPLETED` flights `r.destination_code = 'MAN'` for `f.flight_no`, `f.scheduled_departure`, `LEAD(TO_CHAR(f.scheduled_departure, 'DD/MM HH24:MI'), 1, 'NONE') OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_dep` columns `f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы `r.destination_code = 'MAN'` для `f.flight_no`, `f.scheduled_departure`, `LEAD(TO_CHAR(f.scheduled_departure, 'DD/MM HH24:MI'), 1, 'NONE') OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_dep` столбцы `f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "title": "Mock Q9 Tayyorgarlik #6: AVG() OVER (PARTITION BY destination_code) Qo'shilgan",
    "story": "Mock Q9 ga qo'shimcha ravishda manzildagi o'rtacha kechikishni ham chiqaring.",
    "taskUz": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code IN ('JFK', 'SIN', 'CDG')` uchun Mock Q9 ustunlari + `ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS avg_delay` ustunini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS avg_delay, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.destination_code IN ('JFK', 'SIN', 'CDG') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "Mock Q9 ichiga `ROUND(AVG(...) OVER (...), 1)` qo'shing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "AVG_OVER"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS avg_delay, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.destination_code IN ('JFK', 'SIN', 'CDG') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code IN ('JFK', 'SIN', 'CDG')` uchun Mock Q9 ustunlari + `ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS avg_delay` ustunini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "Mock Q9 ichiga `ROUND(AVG(...) OVER (...), 1)` qo'shing.",
    "titleEn": "Mock Q9 Prep #6: AVG() OVER (PARTITION BY destination_code) add",
    "titleRu": "Mock Q9 Подготовка #6: AVG() OVER (PARTITION BY destination_code) добавить",
    "taskEn": "January 2025 `COMPLETED` flights `r.destination_code IN ('JFK', 'SIN', 'CDG')` for Mock Q9 columns + `ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS avg_delay` column `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "январь 2025 `COMPLETED` рейсы `r.destination_code IN ('JFK', 'SIN', 'CDG')` для Mock Q9 столбцы + `ROUND(AVG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code), 1) AS avg_delay` столбец `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "title": "Mock Q9 Tayyorgarlik #7: ROW_NUMBER() Bilan Xronologik Tartib Raqami",
    "story": "Har bir manzilga uchgan reyslarni jo'nash vaqti bo'yicha 1, 2, 3... tartiblang (`ROW_NUMBER()`).",
    "taskUz": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code IN ('ALA', 'BOM', 'FRA')` uchun `f.flight_no`, `r.destination_code`, `f.scheduled_departure`, `ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS seq_no`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS total_dest` ustunlarini `r.destination_code, seq_no` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, f.scheduled_departure, ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS seq_no, COUNT(*) OVER (PARTITION BY r.destination_code) AS total_dest FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('ALA', 'BOM', 'FRA') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, seq_no",
    "hint": "`ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "ROW_NUMBER"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, f.scheduled_departure, ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS seq_no, COUNT(*) OVER (PARTITION BY r.destination_code) AS total_dest FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('ALA', 'BOM', 'FRA') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, seq_no"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code IN ('ALA', 'BOM', 'FRA')` uchun `f.flight_no`, `r.destination_code`, `f.scheduled_departure`, `ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS seq_no`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS total_dest` ustunlarini `r.destination_code, seq_no` chiqaring.",
    "explanation": "`ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id)`.",
    "titleEn": "Mock Q9 Prep #7: ROW_NUMBER() with Xronologik order Raqami",
    "titleRu": "Mock Q9 Подготовка #7: ROW_NUMBER() с Xronologik порядок Raqami",
    "taskEn": "January 2025 `COMPLETED` flights `r.destination_code IN ('ALA', 'BOM', 'FRA')` for `f.flight_no`, `r.destination_code`, `f.scheduled_departure`, `ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS seq_no`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS total_dest` columns `r.destination_code, seq_no` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы `r.destination_code IN ('ALA', 'BOM', 'FRA')` для `f.flight_no`, `r.destination_code`, `f.scheduled_departure`, `ROW_NUMBER() OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS seq_no`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS total_dest` столбцы `r.destination_code, seq_no` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslari (`r.origin_code = 'MAN'`) uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `MAX(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS max_dest_delay`, `MIN(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS min_dest_delay` ustunlarini `r.destination_code, f.scheduled_departure` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min, MAX(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS max_dest_delay, MIN(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS min_dest_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'MAN' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure",
    "hint": "`MAX(...) OVER` va `MIN(...) OVER`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "MIN_MAX_OVER"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min, MAX(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS max_dest_delay, MIN(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS min_dest_delay FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'MAN' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslari (`r.origin_code = 'MAN'`) uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `MAX(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS max_dest_delay`, `MIN(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS min_dest_delay` ustunlarini `r.destination_code, f.scheduled_departure` chiqaring.",
    "explanation": "`MAX(...) OVER` va `MIN(...) OVER`.",
    "titleEn": "Mock Q9 Prep #8: most greater and most smaller delay (MAX & MIN OVER)",
    "titleRu": "Mock Q9 Подготовка #8: самый больше и самый меньше задержка (MAX & MIN OVER)",
    "taskEn": "January 2025 `COMPLETED` flights (`r.origin_code = 'MAN'`) for `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `MAX(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS max_dest_delay`, `MIN(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS min_dest_delay` columns `r.destination_code, f.scheduled_departure` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы (`r.origin_code = 'MAN'`) для `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min`, `MAX(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS max_dest_delay`, `MIN(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code) AS min_dest_delay` столбцы `r.destination_code, f.scheduled_departure` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "`WITH bf AS (...)` CTE ichida `delay_minutes` ni bir marta hisoblang, tashqi `SELECT` da `COUNT(*) OVER`, `SUM(bf.delay_minutes) OVER (... ROWS UNBOUNDED PRECEDING)`, `RANK() OVER`, `LEAD(bf.scheduled_departure) OVER` funksiyalarini Yanvar 2025 `COMPLETED` reyslari uchun `bf.destination_code, bf.scheduled_departure, bf.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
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
    "task": "`WITH bf AS (...)` CTE ichida `delay_minutes` ni bir marta hisoblang, tashqi `SELECT` da `COUNT(*) OVER`, `SUM(bf.delay_minutes) OVER (... ROWS UNBOUNDED PRECEDING)`, `RANK() OVER`, `LEAD(bf.scheduled_departure) OVER` funksiyalarini Yanvar 2025 `COMPLETED` reyslari uchun `bf.destination_code, bf.scheduled_departure, bf.flight_id` chiqaring.",
    "explanation": "CTE ichida `delay_minutes` hisoblab, tashqarida toza oyna funksiyalarini yozing!",
    "titleEn": "Mock Q9 Prep #9: CTE with delay a / one times calculate (clean code)",
    "titleRu": "Mock Q9 Подготовка #9: CTE с задержка один раз вычислить (чистый код)",
    "taskEn": "`WITH bf AS (...)` CTE inside `delay_minutes` a / one times calculate, outer in `SELECT` `COUNT(*) OVER`, `SUM(bf.delay_minutes) OVER (... ROWS UNBOUNDED PRECEDING)`, `RANK() OVER`, `LEAD(bf.scheduled_departure) OVER` function January 2025 `COMPLETED` flights for `bf.destination_code, bf.scheduled_departure, bf.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "`WITH bf AS (...)` CTE внутри `delay_minutes` один раз вычислить, внешний в `SELECT` `COUNT(*) OVER`, `SUM(bf.delay_minutes) OVER (... ROWS UNBOUNDED PRECEDING)`, `RANK() OVER`, `LEAD(bf.scheduled_departure) OVER` функция январь 2025 `COMPLETED` рейсы для `bf.destination_code, bf.scheduled_departure, bf.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "taskUz": "`r.is_international = TRUE`, `f.status = 'COMPLETED'`, `2025-01-01`..`2025-02-01` uchun Mock Q9 ning barcha 10 ta ustunini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`WHERE r.is_international = TRUE AND ...`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "INTL"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`r.is_international = TRUE`, `f.status = 'COMPLETED'`, `2025-01-01`..`2025-02-01` uchun Mock Q9 ning barcha 10 ta ustunini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`WHERE r.is_international = TRUE AND ...`.",
    "titleEn": "Mock Q9 Prep #10: Xalqaro flights (is_international = TRUE) for Mock Q9",
    "titleRu": "Mock Q9 Подготовка #10: Xalqaro рейсы (is_international = TRUE) для Mock Q9",
    "taskEn": "`r.is_international = TRUE`, `f.status = 'COMPLETED'`, `2025-01-01`..`2025-02-01` for Mock Q9 of all 10 ta column `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "`r.is_international = TRUE`, `f.status = 'COMPLETED'`, `2025-01-01`..`2025-02-01` для Mock Q9 все 10 ta столбец `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "taskUz": "`t.manufacturer = 'Boeing'`, `f.status = 'COMPLETED'`, Yanvar 2025 reyslari uchun Mock Q9 ning 10 ta ustunini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE t.manufacturer = 'Boeing' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`JOIN aircraft_type t ... WHERE t.manufacturer = 'Boeing'`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "BOEING"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE t.manufacturer = 'Boeing' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`t.manufacturer = 'Boeing'`, `f.status = 'COMPLETED'`, Yanvar 2025 reyslari uchun Mock Q9 ning 10 ta ustunini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`JOIN aircraft_type t ... WHERE t.manufacturer = 'Boeing'`.",
    "titleEn": "Mock Q9 Prep #11: Boeing aircraft for Mock Q9",
    "titleRu": "Mock Q9 Подготовка #11: Boeing самолёты для Mock Q9",
    "taskEn": "`t.manufacturer = 'Boeing'`, `f.status = 'COMPLETED'`, January 2025 flights for Mock Q9 of 10 ta column `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft, aircraft_type`",
    "taskRu": "`t.manufacturer = 'Boeing'`, `f.status = 'COMPLETED'`, январь 2025 рейсы для Mock Q9 10 ta столбец `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft, aircraft_type`",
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
    "taskUz": "`r.distance_km > 4000`, `f.status = 'COMPLETED'`, Yanvar 2025 reyslari uchun Mock Q9 ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.distance_km > 4000 AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`WHERE r.distance_km > 4000`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "DISTANCE"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.distance_km > 4000 AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`r.distance_km > 4000`, `f.status = 'COMPLETED'`, Yanvar 2025 reyslari uchun Mock Q9 ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`WHERE r.distance_km > 4000`.",
    "titleEn": "Mock Q9 Prep #12: distance > 4000 km with / matching far / long flights for Mock Q9",
    "titleRu": "Mock Q9 Подготовка #12: дистанция > 4000 km с длинный рейсы для Mock Q9",
    "taskEn": "`r.distance_km > 4000`, `f.status = 'COMPLETED'`, January 2025 flights for Mock Q9 columns `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "`r.distance_km > 4000`, `f.status = 'COMPLETED'`, январь 2025 рейсы для Mock Q9 столбцы `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "taskUz": "Mock Q9 ni `FROM (...) x` ichiga olib, `WHERE x.flights_in_group >= 4` shartida barcha 10 ta ustunni `x.destination_code, x.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT x.flight_no, x.scheduled_departure, x.origin_code, x.destination_code, x.registration, x.delay_minutes, x.flights_in_group, x.running_delay, x.delay_rank, x.next_departure FROM (SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') x WHERE x.flights_in_group >= 4 ORDER BY x.destination_code, x.scheduled_departure",
    "hint": "Window natijasini filtrlash uchun tashqi `WHERE x.flights_in_group >= 4` yozing.",
    "tags": [
      "MOCK_Q9_DRILL",
      "FILTER_WINDOW"
    ],
    "solutions": [
      "SELECT x.flight_no, x.scheduled_departure, x.origin_code, x.destination_code, x.registration, x.delay_minutes, x.flights_in_group, x.running_delay, x.delay_rank, x.next_departure FROM (SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') x WHERE x.flights_in_group >= 4 ORDER BY x.destination_code, x.scheduled_departure"
    ],
    "task": "Mock Q9 ni `FROM (...) x` ichiga olib, `WHERE x.flights_in_group >= 4` shartida barcha 10 ta ustunni `x.destination_code, x.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "Window natijasini filtrlash uchun tashqi `WHERE x.flights_in_group >= 4` yozing.",
    "titleEn": "Mock Q9 Prep #13: a / one same destination at least 4 Ta flights with / matching",
    "titleRu": "Mock Q9 Подготовка #13: один одинаковый пункт назначения не менее 4 Ta рейсы с",
    "taskEn": "Mock Q9 ni `FROM (...) x` into retrieve, `WHERE x.flights_in_group >= 4` condition all 10 ta columns `x.destination_code, x.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Mock Q9 ni `FROM (...) x` внутрь получить, `WHERE x.flights_in_group >= 4` условие все 10 ta столбцы `x.destination_code, x.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "taskUz": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code IN ('LHR', 'DXB')` uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS dep_fmt`, `r.destination_code`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group`, `TO_CHAR(LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id), 'DD/MM/YYYY HH24:MI') AS next_dep_fmt` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS dep_fmt, r.destination_code, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, TO_CHAR(LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id), 'DD/MM/YYYY HH24:MI') AS next_dep_fmt FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('LHR', 'DXB') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`TO_CHAR(LEAD(...) OVER (...), 'DD/MM/YYYY HH24:MI')`.",
    "tags": [
      "MOCK_Q9_DRILL",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS dep_fmt, r.destination_code, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, TO_CHAR(LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id), 'DD/MM/YYYY HH24:MI') AS next_dep_fmt FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.destination_code IN ('LHR', 'DXB') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "Yanvar 2025 `COMPLETED` reyslaridan `r.destination_code IN ('LHR', 'DXB')` uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS dep_fmt`, `r.destination_code`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group`, `TO_CHAR(LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id), 'DD/MM/YYYY HH24:MI') AS next_dep_fmt` ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` chiqaring.",
    "explanation": "`TO_CHAR(LEAD(...) OVER (...), 'DD/MM/YYYY HH24:MI')`.",
    "titleEn": "Mock Q9 Prep #14: Formatlangan `scheduled_departure` and `next_departure`",
    "titleRu": "Mock Q9 Подготовка #14: Formatlangan `scheduled_departure` и `next_departure`",
    "taskEn": "January 2025 `COMPLETED` flights `r.destination_code IN ('LHR', 'DXB')` for `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS dep_fmt`, `r.destination_code`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group`, `TO_CHAR(LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id), 'DD/MM/YYYY HH24:MI') AS next_dep_fmt` columns `r.destination_code, f.scheduled_departure, f.flight_id` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "январь 2025 `COMPLETED` рейсы `r.destination_code IN ('LHR', 'DXB')` для `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS dep_fmt`, `r.destination_code`, `COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group`, `TO_CHAR(LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id), 'DD/MM/YYYY HH24:MI') AS next_dep_fmt` столбцы `r.destination_code, f.scheduled_departure, f.flight_id` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "taskUz": "2025-yil yanvarda amalga oshirilgan har bir `COMPLETED` parvoz uchun: `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `a.registration`, `delay_minutes`, `flights_in_group`, `running_delay` (`ROWS UNBOUNDED PRECEDING`), `delay_rank` (`RANK()`), `next_departure` (`LEAD()`) ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` tartibida chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "`ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING` ni unutmang!",
    "tags": [
      "MOCK_Q9_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "2025-yil yanvarda amalga oshirilgan har bir `COMPLETED` parvoz uchun: `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `a.registration`, `delay_minutes`, `flights_in_group`, `running_delay` (`ROWS UNBOUNDED PRECEDING`), `delay_rank` (`RANK()`), `next_departure` (`LEAD()`) ustunlarini `r.destination_code, f.scheduled_departure, f.flight_id` tartibida chiqaring.",
    "explanation": "`ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING` ni unutmang!",
    "titleEn": "Mock Q9 final Boss #15: official Mock Q9 Rehearsal",
    "titleRu": "Mock Q9 итоговый Boss #15: официальный Mock Q9 Rehearsal",
    "taskEn": "2025 January amalga oshirilgan each `COMPLETED` flights for: `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `a.registration`, `delay_minutes`, `flights_in_group`, `running_delay` (`ROWS UNBOUNDED PRECEDING`), `delay_rank` (`RANK()`), `next_departure` (`LEAD()`) columns `r.destination_code, f.scheduled_departure, f.flight_id` order display. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "2025 г. январь amalga oshirilgan для каждого `COMPLETED` рейсы для: `f.flight_no`, `f.scheduled_departure`, `r.origin_code`, `r.destination_code`, `a.registration`, `delay_minutes`, `flights_in_group`, `running_delay` (`ROWS UNBOUNDED PRECEDING`), `delay_rank` (`RANK()`), `next_departure` (`LEAD()`) столбцы `r.destination_code, f.scheduled_departure, f.flight_id` порядок вывести. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
