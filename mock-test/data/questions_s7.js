/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 7 (301–350)
 * Trilingual (UZ / RU / EN) • Spoiler-Free Tasks & Explicit Sort Requirements
 */
(function (root) {
  const list = [
  {
    "id": 301,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Kompaniya O'rtacha Maoshidan Katta Oladiganlar",
    "story": "Mock Q7 ga kirish: `WHERE` ichida agregat (`AVG(salary)`) to'g'ridan-to'g'ri ishlamaydi — ichki so'rov (`SELECT AVG(...)`) kerak!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `salary` umumiy jadval o'rtachasidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, job_title, salary FROM employee WHERE salary > (SELECT AVG(salary) FROM employee) ORDER BY salary DESC",
    "hint": "`WHERE salary > (SELECT AVG(salary) FROM employee)` yozing.",
    "tags": [
      "SCALAR_SUBQUERY",
      "W6",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title, salary FROM employee WHERE salary > (SELECT AVG(salary) FROM employee) ORDER BY salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `salary` umumiy jadval o'rtachasidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE salary > (SELECT AVG(salary) FROM employee)` yozing.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#301)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#301)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `job_title`, `salary`. Filter conditions: `salary` is greater than overall table average. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `job_title`, `salary`. Условия отбора: `salary` больше среднего по всей таблице. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE salary > (SELECT AVG(salary) FROM employee)` write.",
    "hintRu": "`WHERE salary > (SELECT AVG(salary) FROM employee)` написать.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 302,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Eng Qimmat Yo'nalish",
    "story": "`route` jadvalida o'rtacha `distance_km` dan uzoqroq `TAS` yo'nalishlarini toping.",
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `destination_code`, `distance_km`, `base_fare`. Shart(lar): `origin_code` qiymati 'TAS' ga teng; `distance_km` umumiy jadval o'rtachasidan katta. Natijani `distance_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT destination_code, distance_km, base_fare FROM route WHERE origin_code = 'TAS' AND distance_km > (SELECT AVG(distance_km) FROM route) ORDER BY distance_km DESC",
    "hint": "`AND distance_km > (SELECT AVG(distance_km) FROM route)`.",
    "tags": [
      "SCALAR_SUBQUERY",
      "ROUTE"
    ],
    "solutions": [
      "SELECT destination_code, distance_km, base_fare FROM route WHERE origin_code = 'TAS' AND distance_km > (SELECT AVG(distance_km) FROM route) ORDER BY distance_km DESC"
    ],
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `destination_code`, `distance_km`, `base_fare`. Shart(lar): `origin_code` qiymati 'TAS' ga teng; `distance_km` umumiy jadval o'rtachasidan katta. Natijani `distance_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`AND distance_km > (SELECT AVG(distance_km) FROM route)`.",
    "titleEn": "Routes: Cohort & Benchmark Comparison (#302)",
    "titleRu": "Маршруты: Сравнение с групповыми показателями (#302)",
    "taskEn": "From `route`, output: `destination_code`, `distance_km`, `base_fare`. Filter conditions: `origin_code` equals 'TAS'; `distance_km` is greater than overall table average. Sort results by `distance_km` (descending).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `destination_code`, `distance_km`, `base_fare`. Условия отбора: `origin_code` равно 'TAS'; `distance_km` больше среднего по всей таблице. Отсортируйте результат по `distance_km` (по убыванию).\n\n📋 **Исходные таблицы:** `route`",
    "hintEn": "`AND distance_km > (SELECT AVG(distance_km) FROM route)`.",
    "hintRu": "`AND distance_km > (SELECT AVG(distance_km) FROM route)`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 303,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Eng Oxirgi Parvoz Qilgan Samolyotlar",
    "story": "2025-yil aprel oyida parvoz bajargan samolyotlarni `IN (SELECT ...)` bilan topamiz.",
    "taskUz": "`aircraft, flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `aircraft_id` `flight` jadvalidagi (`scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik; `aircraft_id` qiymati kiritilgan (bo'sh emas) shartiga mos yozuvlarda) qiymatlar orasida mavjud. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, flight`",
    "expectedSql": "SELECT registration, type_code, home_base FROM aircraft WHERE aircraft_id IN (SELECT DISTINCT aircraft_id FROM flight WHERE scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11' AND aircraft_id IS NOT NULL) ORDER BY registration",
    "hint": "`IN (SELECT ...)` ichida `IS NOT NULL` qo'yish yaxshi odat.",
    "tags": [
      "IN_SUBQUERY",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base FROM aircraft WHERE aircraft_id IN (SELECT DISTINCT aircraft_id FROM flight WHERE scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11' AND aircraft_id IS NOT NULL) ORDER BY registration"
    ],
    "task": "`aircraft, flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `aircraft_id` `flight` jadvalidagi (`scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik; `aircraft_id` qiymati kiritilgan (bo'sh emas) shartiga mos yozuvlarda) qiymatlar orasida mavjud. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, flight`",
    "explanation": "`IN (SELECT ...)` ichida `IS NOT NULL` qo'yish yaxshi odat.",
    "titleEn": "most last flights do make aircraft",
    "titleRu": "самый последний рейсы сделайте самолёты",
    "taskEn": "From `aircraft, flight`, output: `registration`, `type_code`, `home_base`. Filter conditions: `aircraft_id` is among values from `flight` (`scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`; `aircraft_id` is filled in (not empty)). Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft, flight`",
    "taskRu": "Из `aircraft, flight` выведите: `registration`, `type_code`, `home_base`. Условия отбора: `aircraft_id` входит в выборку из `flight` (`scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`; `aircraft_id` заполнено (не пустое)). Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, flight`",
    "hintEn": "`IN (SELECT ...)` inside `IS NOT NULL` place / put yaxshi odat.",
    "hintRu": "`IN (SELECT ...)` внутри `IS NOT NULL` поставьте yaxshi odat.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 304,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Tuzog'i: NULL Qiymatlar Sababli Bo'sh Chiqish!",
    "story": "Agar `NOT IN (SELECT engineer_id FROM maintenance_event)` desangiz va unda `NULL` bo'lsa, natija 0 ta chiqadi! `WHERE engineer_id IS NOT NULL` qo'shish shart.",
    "taskUz": "`employee, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `job_title` ('ENGINEER', 'MANAGER') lardan biri; `emp_id` `maintenance_event` jadvalidagi (`engineer_id` qiymati kiritilgan (bo'sh emas) shartiga mos yozuvlarda) qiymatlar orasida mavjud emas. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event`",
    "expectedSql": "SELECT first_name, last_name, job_title FROM employee WHERE job_title IN ('ENGINEER', 'MANAGER') AND emp_id NOT IN (SELECT engineer_id FROM maintenance_event WHERE engineer_id IS NOT NULL) ORDER BY last_name",
    "hint": "Ichki so'rovda `WHERE engineer_id IS NOT NULL` ni unutmang!",
    "tags": [
      "NOT_IN_TRAP",
      "NULL",
      "W6"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title FROM employee WHERE job_title IN ('ENGINEER', 'MANAGER') AND emp_id NOT IN (SELECT engineer_id FROM maintenance_event WHERE engineer_id IS NOT NULL) ORDER BY last_name"
    ],
    "task": "`employee, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `job_title` ('ENGINEER', 'MANAGER') lardan biri; `emp_id` `maintenance_event` jadvalidagi (`engineer_id` qiymati kiritilgan (bo'sh emas) shartiga mos yozuvlarda) qiymatlar orasida mavjud emas. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event`",
    "explanation": "Ichki so'rovda `WHERE engineer_id IS NOT NULL` ni unutmang!",
    "titleEn": "trap: NULL value Sababli empty output!",
    "titleRu": "ловушка: NULL значение Sababli пустой выйти!",
    "taskEn": "From `employee, maintenance_event`, output: `first_name`, `last_name`, `job_title`. Filter conditions: `job_title` is one of ('ENGINEER', 'MANAGER'); `emp_id` is not among values from `maintenance_event` (`engineer_id` is filled in (not empty)). Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee, maintenance_event`",
    "taskRu": "Из `employee, maintenance_event` выведите: `first_name`, `last_name`, `job_title`. Условия отбора: `job_title` входит в ('ENGINEER', 'MANAGER'); `emp_id` не входит в выборку из `maintenance_event` (`engineer_id` заполнено (не пустое)). Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee, maintenance_event`",
    "hintEn": "inner query `WHERE engineer_id IS NOT NULL` unutmang!",
    "hintRu": "внутренний запрос `WHERE engineer_id IS NOT NULL` unutmang!",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 305,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Subquery: Samolyoti Bor Turlar",
    "story": "`EXISTS` har doim `NULL` tuzog'idan xoli va tezkor ishlaydi!",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`. Shart(lar): `aircraft` jadvalida (shu `type_code` bo'yicha) (`home_base` qiymati 'LHR' ga teng shartida) mos yozuv mavjud. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model FROM aircraft_type t WHERE EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR') ORDER BY t.type_code",
    "hint": "`WHERE EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')`.",
    "tags": [
      "EXISTS",
      "CORRELATED",
      "W6"
    ],
    "solutions": [
      "SELECT t.type_code, t.model FROM aircraft_type t WHERE EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR') ORDER BY t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`. Shart(lar): `aircraft` jadvalida (shu `type_code` bo'yicha) (`home_base` qiymati 'LHR' ga teng shartida) mos yozuv mavjud. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`WHERE EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')`.",
    "titleEn": "Aircraft Types: Cohort & Benchmark Comparison (#305)",
    "titleRu": "Типы самолётов: Сравнение с групповыми показателями (#305)",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`. Filter conditions: at least one record exists in `aircraft` matching by `type_code` where `home_base` equals 'LHR'. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`. Условия отбора: в `aircraft` существует запись по `type_code`, где `home_base` равно 'LHR'. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`WHERE EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')`.",
    "hintRu": "`WHERE EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 306,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Flotda Mavjud Bo'lmagan Samolyot Turi",
    "story": "Birorta ham samolyotga ega bo'lmagan (`NOT EXISTS`) `aircraft_type` ni aniqlang.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`. Shart(lar): `aircraft` jadvalida (shu `type_code` bo'yicha) birorta ham mos yozuv mavjud emas.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model FROM aircraft_type t WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)",
    "hint": "`WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)`.",
    "tags": [
      "NOT_EXISTS",
      "ANTI_JOIN"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model FROM aircraft_type t WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`. Shart(lar): `aircraft` jadvalida (shu `type_code` bo'yicha) birorta ham mos yozuv mavjud emas.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)`.",
    "titleEn": "fleet existing without aircraft type",
    "titleRu": "флот существующий без самолёты тип",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`. Filter conditions: no record exists in `aircraft` matching by `type_code`.\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`. Условия отбора: в `aircraft` отсутствует запись по `type_code`.\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)`.",
    "hintRu": "`WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 307,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "C-CHECK Ko'rmagan Faol Samolyotlar",
    "story": "Faol (`ACTIVE`) samolyotlardan qaysi birlari hali `'C-CHECK'` texnik ko'rigidan o'tmagan?",
    "taskUz": "`aircraft, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `status` qiymati 'ACTIVE' ga teng; `maintenance_event` jadvalida (shu `aircraft_id` bo'yicha) (`event_type` qiymati 'C-CHECK' ga teng shartida) birorta ham mos yozuv mavjud emas. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event`",
    "expectedSql": "SELECT a.registration, a.type_code, a.home_base FROM aircraft a WHERE a.status = 'ACTIVE' AND NOT EXISTS (SELECT 1 FROM maintenance_event m WHERE m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK') ORDER BY a.registration",
    "hint": "`NOT EXISTS` ichida `m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK'`.",
    "tags": [
      "NOT_EXISTS",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, a.type_code, a.home_base FROM aircraft a WHERE a.status = 'ACTIVE' AND NOT EXISTS (SELECT 1 FROM maintenance_event m WHERE m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK') ORDER BY a.registration"
    ],
    "task": "`aircraft, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `status` qiymati 'ACTIVE' ga teng; `maintenance_event` jadvalida (shu `aircraft_id` bo'yicha) (`event_type` qiymati 'C-CHECK' ga teng shartida) birorta ham mos yozuv mavjud emas. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event`",
    "explanation": "`NOT EXISTS` ichida `m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK'`.",
    "titleEn": "C-CHECK inspect active aircraft",
    "titleRu": "C-CHECK просмотреть активный самолёты",
    "taskEn": "From `aircraft, maintenance_event`, output: `registration`, `type_code`, `home_base`. Filter conditions: `status` equals 'ACTIVE'; no record exists in `maintenance_event` matching by `aircraft_id` where `event_type` equals 'C-CHECK'. Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft, maintenance_event`",
    "taskRu": "Из `aircraft, maintenance_event` выведите: `registration`, `type_code`, `home_base`. Условия отбора: `status` равно 'ACTIVE'; в `maintenance_event` отсутствует запись по `aircraft_id`, где `event_type` равно 'C-CHECK'. Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, maintenance_event`",
    "hintEn": "`NOT EXISTS` inside `m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK'`.",
    "hintRu": "`NOT EXISTS` внутри `m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK'`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 308,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "O'rtachadan Qancha Ko'p?",
    "story": "Har bir `DIRECTOR` maoshi kompaniya o'rtacha maoshidan necha dollarga ko'p?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `salary`, `salary` dan butun jadval bo'yicha o'rtacha (`salary`) ayirmasi (2 o'nlik xonagacha yaxlitlab) (`diff_from_avg`). Shart(lar): `job_title` qiymati 'DIRECTOR' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, salary, ROUND(salary - (SELECT AVG(salary) FROM employee), 2) AS diff_from_avg FROM employee WHERE job_title = 'DIRECTOR' ORDER BY salary DESC",
    "hint": "`SELECT` ichida skalyar `(SELECT AVG(salary) FROM employee)` yozing.",
    "tags": [
      "SCALAR_SUBQUERY",
      "SELECT_EXPR"
    ],
    "solutions": [
      "SELECT first_name, last_name, salary, ROUND(salary - (SELECT AVG(salary) FROM employee), 2) AS diff_from_avg FROM employee WHERE job_title = 'DIRECTOR' ORDER BY salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `salary`, `salary` dan butun jadval bo'yicha o'rtacha (`salary`) ayirmasi (2 o'nlik xonagacha yaxlitlab) (`diff_from_avg`). Shart(lar): `job_title` qiymati 'DIRECTOR' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`SELECT` ichida skalyar `(SELECT AVG(salary) FROM employee)` yozing.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#308)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#308)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `salary`, `salary` minus overall table average of `salary` (rounded to 2 decimals) (`diff_from_avg`). Filter conditions: `job_title` equals 'DIRECTOR'. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `salary`, `salary` минус общее среднее (`salary`) по таблице (округлено до 2 знака) (`diff_from_avg`). Условия отбора: `job_title` равно 'DIRECTOR'. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`SELECT` inside scalar `(SELECT AVG(salary) FROM employee)` write.",
    "hintRu": "`SELECT` внутри скалярный `(SELECT AVG(salary) FROM employee)` написать.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 309,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Barcha CABIN CREW Lardan Ko'p Oladigan ANALYST",
    "story": "`salary > ALL (SELECT salary FROM employee WHERE job_title = 'CABIN CREW')` yordamida taqqoslash.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`. Shart(lar): `job_title` ('ANALYST', 'DISPATCHER') lardan biri; `salary` qiymati barcha `'CABIN CREW'` xodimlari ko'rsatkichidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary FROM employee WHERE job_title IN ('ANALYST', 'DISPATCHER') AND salary > ALL (SELECT salary FROM employee WHERE job_title = 'CABIN CREW') ORDER BY salary DESC",
    "hint": "`salary > ALL (SELECT salary FROM employee WHERE job_title = 'CABIN CREW')`.",
    "tags": [
      "ALL",
      "SUBQUERY",
      "W6"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary FROM employee WHERE job_title IN ('ANALYST', 'DISPATCHER') AND salary > ALL (SELECT salary FROM employee WHERE job_title = 'CABIN CREW') ORDER BY salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`. Shart(lar): `job_title` ('ANALYST', 'DISPATCHER') lardan biri; `salary` qiymati barcha `'CABIN CREW'` xodimlari ko'rsatkichidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`salary > ALL (SELECT salary FROM employee WHERE job_title = 'CABIN CREW')`.",
    "titleEn": "ALL operator: all CABIN CREW many retrieve ANALYST",
    "titleRu": "ALL оператор: все CABIN CREW много получить ANALYST",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`. Filter conditions: `job_title` is one of ('ANALYST', 'DISPATCHER'); `salary` is greater than every salary of `'CABIN CREW'`. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`. Условия отбора: `job_title` входит в ('ANALYST', 'DISPATCHER'); `salary` больше всех значений у `'CABIN CREW'`. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`salary > ALL (SELECT salary FROM employee WHERE job_title = 'CABIN CREW')`.",
    "hintRu": "`salary > ALL (SELECT salary FROM employee WHERE job_title = 'CABIN CREW')`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 310,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Kamida Bitta MANAGER Dan Ko'p Oladiganlar",
    "story": "Maoshi eng kamida bitta `MANAGER` ning maoshidan katta bo'lgan `CAPTAIN` larni toping.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`. Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng; `salary` qiymati kamida bitta `'MANAGER'` ko'rsatkichidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary FROM employee WHERE job_title = 'CAPTAIN' AND salary > ANY (SELECT salary FROM employee WHERE job_title = 'MANAGER') ORDER BY salary DESC",
    "hint": "`> ANY (...)` kamida bittasidan kattaligini tekshiradi.",
    "tags": [
      "ANY",
      "SUBQUERY",
      "W6"
    ],
    "solutions": [
      "SELECT last_name, salary FROM employee WHERE job_title = 'CAPTAIN' AND salary > ANY (SELECT salary FROM employee WHERE job_title = 'MANAGER') ORDER BY salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`. Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng; `salary` qiymati kamida bitta `'MANAGER'` ko'rsatkichidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`> ANY (...)` kamida bittasidan kattaligini tekshiradi.",
    "titleEn": "ANY operator: at least one MANAGER from many retrieve",
    "titleRu": "ANY оператор: не менее один MANAGER из много получить",
    "taskEn": "From `employee`, output: `last_name`, `salary`. Filter conditions: `job_title` equals 'CAPTAIN'; `salary` is greater than at least one salary of `'MANAGER'`. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `salary`. Условия отбора: `job_title` равно 'CAPTAIN'; `salary` больше хотя бы одного значения у `'MANAGER'`. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`> ANY (...)` at least one kattaligini check.",
    "hintRu": "`> ANY (...)` не менее один kattaligini проверить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 311,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Xodim Bo'lgan Nomzodlar",
    "story": "`job_applicant` jadvalidan haqiqatan ham ishga qabul qilingan (`employee` da ismi-familiyasi bor) nomzodlarni toping.",
    "taskUz": "`job_applicant, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `employee` jadvalida (shu `first_name`, `last_name` bo'yicha) mos yozuv mavjud. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "expectedSql": "SELECT ja.first_name, ja.last_name, ja.job_title FROM job_applicant ja WHERE EXISTS (SELECT 1 FROM employee e WHERE e.first_name = ja.first_name AND e.last_name = ja.last_name) ORDER BY ja.last_name",
    "hint": "`WHERE EXISTS (...)` orqali `first_name` va `last_name` ni solishtiring.",
    "tags": [
      "EXISTS",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT ja.first_name, ja.last_name, ja.job_title FROM job_applicant ja WHERE EXISTS (SELECT 1 FROM employee e WHERE e.first_name = ja.first_name AND e.last_name = ja.last_name) ORDER BY ja.last_name"
    ],
    "task": "`job_applicant, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `employee` jadvalida (shu `first_name`, `last_name` bo'yicha) mos yozuv mavjud. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "explanation": "`WHERE EXISTS (...)` orqali `first_name` va `last_name` ni solishtiring.",
    "titleEn": "employees with matching applicants",
    "titleRu": "сотрудники с кандидаты",
    "taskEn": "From `job_applicant, employee`, output: `first_name`, `last_name`, `job_title`. Filter conditions: at least one record exists in `employee` matching by `first_name`, `last_name`. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `job_applicant, employee`",
    "taskRu": "Из `job_applicant, employee` выведите: `first_name`, `last_name`, `job_title`. Условия отбора: в `employee` существует запись по `first_name`, `last_name`. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `job_applicant, employee`",
    "hintEn": "`WHERE EXISTS (...)` using `first_name` and `last_name` compare.",
    "hintRu": "`WHERE EXISTS (...)` через `first_name` и `last_name` сравнить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 312,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "SELECT Ichida Skalyar Subquery: Guruh Soni",
    "story": "Har bir `aircraft_type` qatorining yonida jami nechta samolyot (`(SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code)`) borligini ko'rsating.",
    "taskUz": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, guruhdagi qatorlar soni (`total_ac`). Natijani `total_ac` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.model, (SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code) AS total_ac FROM aircraft_type t ORDER BY total_ac DESC, t.type_code",
    "hint": "`SELECT` ro'yxatida korrelyatsiyali `(SELECT COUNT(*) ...)` yozing.",
    "tags": [
      "CORRELATED_SELECT",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, (SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code) AS total_ac FROM aircraft_type t ORDER BY total_ac DESC, t.type_code"
    ],
    "task": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, guruhdagi qatorlar soni (`total_ac`). Natijani `total_ac` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`SELECT` ro'yxatida korrelyatsiyali `(SELECT COUNT(*) ...)` yozing.",
    "titleEn": "Aircraft: Cohort & Benchmark Comparison (#312)",
    "titleRu": "Самолёты: Сравнение с групповыми показателями (#312)",
    "taskEn": "From `aircraft, aircraft_type`, output: `type_code`, `model`, same-group row count (`total_ac`). Sort results by `total_ac` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "Из `aircraft, aircraft_type` выведите: `type_code`, `model`, число записей в группе (`total_ac`). Отсортируйте результат по `total_ac` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`SELECT` list correlated `(SELECT COUNT(*) ...)` write.",
    "hintRu": "`SELECT` список коррелированный `(SELECT COUNT(*) ...)` написать.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 313,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Eng Qimmat AOG Hodisalari (O'rtachadan Yuqori)",
    "story": "`event_type = 'AOG'` bo'lib, narxi barcha `AOG` hodisalari o'rtacha narxidan yuqori bo'lganlari.",
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `aircraft_id`, `event_date`, `cost`. Shart(lar): `event_type` qiymati 'AOG' ga teng; `cost` umumiy jadval o'rtachasidan katta. Natijani `cost` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, aircraft_id, event_date, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > (SELECT AVG(cost) FROM maintenance_event WHERE event_type = 'AOG') ORDER BY cost DESC LIMIT 15",
    "hint": "Ichki so'rovda ham `WHERE event_type = 'AOG'` ni unutmang.",
    "tags": [
      "SCALAR_SUBQUERY",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, aircraft_id, event_date, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > (SELECT AVG(cost) FROM maintenance_event WHERE event_type = 'AOG') ORDER BY cost DESC LIMIT 15"
    ],
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `aircraft_id`, `event_date`, `cost`. Shart(lar): `event_type` qiymati 'AOG' ga teng; `cost` umumiy jadval o'rtachasidan katta. Natijani `cost` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "Ichki so'rovda ham `WHERE event_type = 'AOG'` ni unutmang.",
    "titleEn": "most expensive AOG events",
    "titleRu": "самый дорогой AOG события (среднее выше)",
    "taskEn": "From `maintenance_event`, output: `event_id`, `aircraft_id`, `event_date`, `cost`. Filter conditions: `event_type` equals 'AOG'; `cost` is greater than overall table average. Sort results by `cost` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `aircraft_id`, `event_date`, `cost`. Условия отбора: `event_type` равно 'AOG'; `cost` больше среднего по всей таблице. Отсортируйте результат по `cost` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "inner query also `WHERE event_type = 'AOG'` unutmang.",
    "hintRu": "внутренний запрос также `WHERE event_type = 'AOG'` unutmang.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 314,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Derived Table Asosi (FROM (SELECT ...) x)",
    "story": "Mock Q7 dagi `FROM (...) x` uslubini mashq qilamiz: avval `total_pay` ni hisoblab, keyin tashqi so'rovda filtrlaymiz!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`). Shart(lar): `total_pay` qiymati 100000 dan katta. Natijani `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.total_pay FROM (SELECT first_name, last_name, salary + COALESCE(bonus, 0) AS total_pay FROM employee) x WHERE x.total_pay > 100000 ORDER BY x.total_pay DESC",
    "hint": "`FROM (SELECT ...) x` deb nomlang va `WHERE x.total_pay > 100000` bering.",
    "tags": [
      "DERIVED_TABLE",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.total_pay FROM (SELECT first_name, last_name, salary + COALESCE(bonus, 0) AS total_pay FROM employee) x WHERE x.total_pay > 100000 ORDER BY x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`). Shart(lar): `total_pay` qiymati 100000 dan katta. Natijani `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`FROM (SELECT ...) x` deb nomlang va `WHERE x.total_pay > 100000` bering.",
    "titleEn": "Derived Table basics (FROM (SELECT ...) x)",
    "titleRu": "Derived Table основы (FROM (SELECT ...) x)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`). Filter conditions: `total_pay` is greater than 100000. Sort results by `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`). Условия отбора: `total_pay` больше 100000. Отсортируйте результат по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`FROM (SELECT ...) x` as nomlang and `WHERE x.total_pay > 100000` give.",
    "hintRu": "`FROM (SELECT ...) x` как nomlang и `WHERE x.total_pay > 100000` дать.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 315,
    "sector": 7,
    "difficulty": "Sektor 7 • Oson",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Eng Eski Samolyot Bilan Bir Xil Yilda Olinganlar",
    "story": "`EXTRACT(YEAR FROM delivery_date)` bo'yicha eng so'nggi (`MAX`) yilda olingan samolyotlar.",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Shart(lar): `delivery_date` dan yil qismi eng katta qiymatga teng.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date FROM aircraft WHERE EXTRACT(YEAR FROM delivery_date) = (SELECT MAX(EXTRACT(YEAR FROM delivery_date)) FROM aircraft)",
    "hint": "Ichki so'rovda `MAX(EXTRACT(YEAR FROM delivery_date))` oling.",
    "tags": [
      "SCALAR_SUBQUERY",
      "EXTRACT"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date FROM aircraft WHERE EXTRACT(YEAR FROM delivery_date) = (SELECT MAX(EXTRACT(YEAR FROM delivery_date)) FROM aircraft)"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Shart(lar): `delivery_date` dan yil qismi eng katta qiymatga teng.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Ichki so'rovda `MAX(EXTRACT(YEAR FROM delivery_date))` oling.",
    "titleEn": "most old aircraft with a one same year Olinganlar",
    "titleRu": "самый старый самолёты с один одинаковый год Olinganlar",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `delivery_date`. Filter conditions: year of `delivery_date` equals the maximum.\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `delivery_date`. Условия отбора: год из `delivery_date` равно максимального.\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "inner query `MAX(EXTRACT(YEAR FROM delivery_date))` retrieve.",
    "hintRu": "внутренний запрос `MAX(EXTRACT(YEAR FROM delivery_date))` получить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 316,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "O'z Lavozimi O'rtachasidan Ko'p Oladiganlar",
    "story": "Tashqi jadval `e` ning `e.job_title` ustunini ichki jadval `e2.job_title = e.job_title` bilan bog'laymiz!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `job_title` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, e.job_title, e.salary FROM employee e WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title) ORDER BY e.job_title, e.salary DESC",
    "hint": "Ichki so'rov `WHERE e2.job_title = e.job_title` orqali korrelyatsiyalanadi.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, e.job_title, e.salary FROM employee e WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title) ORDER BY e.job_title, e.salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `job_title` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Ichki so'rov `WHERE e2.job_title = e.job_title` orqali korrelyatsiyalanadi.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#316)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#316)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `job_title`, `salary`. Filter conditions: `salary` is greater than its own group average. Sort results by `job_title` (ascending), then `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `job_title`, `salary`. Условия отбора: `salary` больше среднего по своей группе. Отсортируйте результат по `job_title` (по возрастанию), затем по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "inner query `WHERE e2.job_title = e.job_title` using korrelyatsiyalanadi.",
    "hintRu": "внутренний запрос `WHERE e2.job_title = e.job_title` через korrelyatsiyalanadi.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 317,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "O'z Bazasi O'rtachasidan Yuqori",
    "story": "Har bir xodim o'z aeroportidagi (`e.base_airport`) o'rtacha maoshdan ko'p oladimi?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `base_airport`, `job_title`, `salary`. Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.last_name, e.base_airport, e.job_title, e.salary FROM employee e WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.base_airport = e.base_airport) ORDER BY e.base_airport, e.salary DESC",
    "hint": "`WHERE e2.base_airport = e.base_airport`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "BASE_AIRPORT"
    ],
    "solutions": [
      "SELECT e.last_name, e.base_airport, e.job_title, e.salary FROM employee e WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.base_airport = e.base_airport) ORDER BY e.base_airport, e.salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `base_airport`, `job_title`, `salary`. Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE e2.base_airport = e.base_airport`.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#317)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#317)",
    "taskEn": "From `employee`, output: `last_name`, `base_airport`, `job_title`, `salary`. Filter conditions: `salary` is greater than its own group average. Sort results by `base_airport` (ascending), then `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `base_airport`, `job_title`, `salary`. Условия отбора: `salary` больше среднего по своей группе. Отсортируйте результат по `base_airport` (по возрастанию), затем по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE e2.base_airport = e.base_airport`.",
    "hintRu": "`WHERE e2.base_airport = e.base_airport`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 318,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "O'z Menejeri Jamoasi O'rtachasidan Yuqori",
    "story": "Bir menejer qo'l ostidagi hamkasblari o'rtachasidan ko'proq maosh oluvchi xodimlar.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `manager_id`, `salary`. Shart(lar): `manager_id` qiymati kiritilgan (bo'sh emas); `salary` o'z guruhi o'rtachasidan katta. Natijani `manager_id` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.last_name, e.manager_id, e.salary FROM employee e WHERE e.manager_id IS NOT NULL AND e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.manager_id = e.manager_id) ORDER BY e.manager_id, e.salary DESC",
    "hint": "`e2.manager_id = e.manager_id`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "MANAGER"
    ],
    "solutions": [
      "SELECT e.last_name, e.manager_id, e.salary FROM employee e WHERE e.manager_id IS NOT NULL AND e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.manager_id = e.manager_id) ORDER BY e.manager_id, e.salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `manager_id`, `salary`. Shart(lar): `manager_id` qiymati kiritilgan (bo'sh emas); `salary` o'z guruhi o'rtachasidan katta. Natijani `manager_id` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`e2.manager_id = e.manager_id`.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#318)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#318)",
    "taskEn": "From `employee`, output: `last_name`, `manager_id`, `salary`. Filter conditions: `manager_id` is filled in (not empty); `salary` is greater than its own group average. Sort results by `manager_id` (ascending), then `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `manager_id`, `salary`. Условия отбора: `manager_id` заполнено (не пустое); `salary` больше среднего по своей группе. Отсортируйте результат по `manager_id` (по возрастанию), затем по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`e2.manager_id = e.manager_id`.",
    "hintRu": "`e2.manager_id = e.manager_id`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 319,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Shu Oyda Yollanganlar O'rtachasi",
    "story": "Mock Q7 ning o'zagi: yili qat'i nazar, bir xil kalendar oyda (`EXTRACT(MONTH FROM ...)`) yollanganlarning o'rtachasi!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `salary`. Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary FROM employee e WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) ORDER BY hire_month, e.salary DESC",
    "hint": "`EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "EXTRACT_MONTH",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary FROM employee e WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) ORDER BY hire_month, e.salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `salary`. Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)`.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#319)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#319)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `salary`. Filter conditions: `salary` is greater than its own group average. Sort results by `hire_month` (ascending), then `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `salary`. Условия отбора: `salary` больше среднего по своей группе. Отсортируйте результат по `hire_month` (по возрастанию), затем по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)`.",
    "hintRu": "`EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 320,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "SELECT Ichida Guruh O'rtachasini Ko'rsatish",
    "story": "Endi xodim qatori yonida o'z lavozimi (`job_title`) o'rtacha maoshini ham `ROUND(..., 2)` qilib chiqaramiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, o'z guruhi bo'yicha o'rtacha (`salary`) (`role_avg`). Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `job_title` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.last_name, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE e2.job_title = e.job_title) AS role_avg FROM employee e WHERE e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE e3.job_title = e.job_title) ORDER BY e.job_title, e.salary DESC",
    "hint": "`SELECT` dagi va `WHERE` dagi korrelyatsiyali subquery larni ikki xil alias (`e2`, `e3`) bilan yozing.",
    "tags": [
      "CORRELATED_SELECT",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT e.last_name, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE e2.job_title = e.job_title) AS role_avg FROM employee e WHERE e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE e3.job_title = e.job_title) ORDER BY e.job_title, e.salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, o'z guruhi bo'yicha o'rtacha (`salary`) (`role_avg`). Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `job_title` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`SELECT` dagi va `WHERE` dagi korrelyatsiyali subquery larni ikki xil alias (`e2`, `e3`) bilan yozing.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#320)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#320)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, same-group average of `salary` (`role_avg`). Filter conditions: `salary` is greater than its own group average. Sort results by `job_title` (ascending), then `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, среднее (`salary`) по своей группе (`role_avg`). Условия отбора: `salary` больше среднего по своей группе. Отсортируйте результат по `job_title` (по возрастанию), затем по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "in `SELECT` and in `WHERE` correlated subquery two same alias (`e2`, `e3`) with write.",
    "hintRu": "в `SELECT` и в `WHERE` коррелированный subquery два одинаковый псевдоним (`e2`, `e3`) с написать.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 321,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "O'z Bazasi Bo'yicha O'rtacha Total Pay va %",
    "story": "Mock Q7 dagi foiz formulasi: `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1)`.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.base_airport, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, e.base_airport, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE e2.base_airport = e.base_airport) AS avg_in_group FROM employee e WHERE e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE e3.base_airport = e.base_airport)) x ORDER BY x.base_airport, x.total_pay DESC",
    "hint": "Mock Q7 strukturasida guruhlash sharti sifatida `base_airport` ni oling.",
    "tags": [
      "MOCK_Q7_DRILL",
      "PERCENT",
      "DERIVED_TABLE"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.base_airport, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, e.base_airport, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE e2.base_airport = e.base_airport) AS avg_in_group FROM employee e WHERE e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE e3.base_airport = e.base_airport)) x ORDER BY x.base_airport, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Mock Q7 strukturasida guruhlash sharti sifatida `base_airport` ni oling.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#321)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#321)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `base_airport`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average. Sort results by `base_airport` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `base_airport`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе. Отсортируйте результат по `base_airport` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "Mock Q7 strukturasida grouping condition as `base_airport` retrieve.",
    "hintRu": "Mock Q7 strukturasida группировка условие как `base_airport` получить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 322,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "CEO Qoidasi: Tashqida Chiqarib Tashlash, Ichkarida Qoldirish!",
    "story": "Mock Q7 ning nozik sharti: `WHERE e.job_title <> 'CEO'` faqat tashqi `e` ga yoziladi, ichki `e2` va `e3` da CEO saqlanadi (shunda CEO ning $245k maoshi o'rtachaga ta'sir qiladi!).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, `salary`. Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` o'z guruhi o'rtachasidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, e.base_airport, e.salary FROM employee e WHERE e.job_title <> 'CEO' AND e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.base_airport = e.base_airport) ORDER BY e.salary DESC",
    "hint": "`e2` da `job_title <> 'CEO'` yozmang!",
    "tags": [
      "CEO_RULE",
      "CORRELATED_SUBQUERY",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, e.base_airport, e.salary FROM employee e WHERE e.job_title <> 'CEO' AND e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.base_airport = e.base_airport) ORDER BY e.salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, `salary`. Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` o'z guruhi o'rtachasidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`e2` da `job_title <> 'CEO'` yozmang!",
    "titleEn": "CEO rule: outside display ignores, inside Qoldirish!",
    "titleRu": "CEO правило: снаружи вывести пропускает, внутри Qoldirish!",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `base_airport`, `salary`. Filter conditions: `job_title` is not equal to 'CEO'; `salary` is greater than its own group average. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `base_airport`, `salary`. Условия отбора: `job_title` не равно 'CEO'; `salary` больше среднего по своей группе. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "in `e2` `job_title <> 'CEO'` yozmang!",
    "hintRu": "в `e2` `job_title <> 'CEO'` yozmang!",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 323,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Ta'mir Turi O'rtachasidan Qimmat Hodisalar",
    "story": "Har bir `maintenance_event m` narxi o'z turidagi (`m2.event_type = m.event_type`) o'rtacha narxdan 30% qimmatmi (`> 1.3 * AVG(...)`)?",
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `cost`. Shart(lar): `cost` o'z guruhi o'rtachasidan 1.3 baravar katta. Natijani `cost` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT m.event_id, m.event_type, m.cost FROM maintenance_event m WHERE m.cost > 1.3 * (SELECT AVG(m2.cost) FROM maintenance_event m2 WHERE m2.event_type = m.event_type) ORDER BY m.cost DESC LIMIT 15",
    "hint": "`1.3 * (SELECT AVG(m2.cost) ...)`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT m.event_id, m.event_type, m.cost FROM maintenance_event m WHERE m.cost > 1.3 * (SELECT AVG(m2.cost) FROM maintenance_event m2 WHERE m2.event_type = m.event_type) ORDER BY m.cost DESC LIMIT 15"
    ],
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `cost`. Shart(lar): `cost` o'z guruhi o'rtachasidan 1.3 baravar katta. Natijani `cost` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`1.3 * (SELECT AVG(m2.cost) ...)`.",
    "titleEn": "Maintenance Events: Cohort & Benchmark Comparison (#323)",
    "titleRu": "Техобслуживание: Сравнение с групповыми показателями (#323)",
    "taskEn": "From `maintenance_event`, output: `event_id`, `event_type`, `cost`. Filter conditions: `cost` is greater than 1.3x its own group average. Sort results by `cost` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `event_type`, `cost`. Условия отбора: `cost` больше 1.3x среднего по своей группе. Отсортируйте результат по `cost` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`1.3 * (SELECT AVG(m2.cost) ...)`.",
    "hintRu": "`1.3 * (SELECT AVG(m2.cost) ...)`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 324,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Hub Yo'nalishi O'rtacha Masofasidan Uzoqlar",
    "story": "`route r` jadvalida masofasi o'z `origin_code` hubidagi o'rtacha masofadan katta bo'lgan `TAS` va `MAN` yo'nalishlari.",
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, `destination_code`, `distance_km`. Shart(lar): `origin_code` ('TAS', 'MAN') lardan biri; `distance_km` o'z guruhi o'rtachasidan katta. Natijani `origin_code` bo'yicha o'sish, teng bo'lsa `distance_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT r.origin_code, r.destination_code, r.distance_km FROM route r WHERE r.origin_code IN ('TAS', 'MAN') AND r.distance_km > (SELECT AVG(r2.distance_km) FROM route r2 WHERE r2.origin_code = r.origin_code) ORDER BY r.origin_code, r.distance_km DESC",
    "hint": "`WHERE r2.origin_code = r.origin_code`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "ROUTE"
    ],
    "solutions": [
      "SELECT r.origin_code, r.destination_code, r.distance_km FROM route r WHERE r.origin_code IN ('TAS', 'MAN') AND r.distance_km > (SELECT AVG(r2.distance_km) FROM route r2 WHERE r2.origin_code = r.origin_code) ORDER BY r.origin_code, r.distance_km DESC"
    ],
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, `destination_code`, `distance_km`. Shart(lar): `origin_code` ('TAS', 'MAN') lardan biri; `distance_km` o'z guruhi o'rtachasidan katta. Natijani `origin_code` bo'yicha o'sish, teng bo'lsa `distance_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`WHERE r2.origin_code = r.origin_code`.",
    "titleEn": "Routes: Cohort & Benchmark Comparison (#324)",
    "titleRu": "Маршруты: Сравнение с групповыми показателями (#324)",
    "taskEn": "From `route`, output: `origin_code`, `destination_code`, `distance_km`. Filter conditions: `origin_code` is one of ('TAS', 'MAN'); `distance_km` is greater than its own group average. Sort results by `origin_code` (ascending), then `distance_km` (descending).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `origin_code`, `destination_code`, `distance_km`. Условия отбора: `origin_code` входит в ('TAS', 'MAN'); `distance_km` больше среднего по своей группе. Отсортируйте результат по `origin_code` (по возрастанию), затем по `distance_km` (по убыванию).\n\n📋 **Исходные таблицы:** `route`",
    "hintEn": "`WHERE r2.origin_code = r.origin_code`.",
    "hintRu": "`WHERE r2.origin_code = r.origin_code`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 325,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Klassi Bo'yicha O'rtachadan Qimmat Chiptalar",
    "story": "Har bir `fare_class` dagi o'rtacha narxdan 50% qimmat (`> 1.5 * AVG`) chiptalar.",
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `fare_class`, `price`. Shart(lar): `price` o'z guruhi o'rtachasidan 1.5 baravar katta. Natijani `price` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT t.ticket_id, t.fare_class, t.price FROM ticket t WHERE t.price > 1.5 * (SELECT AVG(t2.price) FROM ticket t2 WHERE t2.fare_class = t.fare_class) ORDER BY t.price DESC LIMIT 15",
    "hint": "`t2.fare_class = t.fare_class`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "TICKET"
    ],
    "solutions": [
      "SELECT t.ticket_id, t.fare_class, t.price FROM ticket t WHERE t.price > 1.5 * (SELECT AVG(t2.price) FROM ticket t2 WHERE t2.fare_class = t.fare_class) ORDER BY t.price DESC LIMIT 15"
    ],
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `fare_class`, `price`. Shart(lar): `price` o'z guruhi o'rtachasidan 1.5 baravar katta. Natijani `price` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`t2.fare_class = t.fare_class`.",
    "titleEn": "Tickets: Cohort & Benchmark Comparison (#325)",
    "titleRu": "Билеты: Сравнение с групповыми показателями (#325)",
    "taskEn": "From `ticket`, output: `ticket_id`, `fare_class`, `price`. Filter conditions: `price` is greater than 1.5x its own group average. Sort results by `price` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `ticket_id`, `fare_class`, `price`. Условия отбора: `price` больше 1.5x среднего по своей группе. Отсортируйте результат по `price` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`t2.fare_class = t.fare_class`.",
    "hintRu": "`t2.fare_class = t.fare_class`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 326,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "O'z Boshlig'idan Ko'p Oladiganlar?",
    "story": "Kompaniyada o'z menejerining maoshidan ko'p maosh oladigan (`CAPTAIN` lar `MANAGER` lardan ko'p oladi!) xodimlarni topamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `manager_id` qiymati kiritilgan (bo'sh emas); `salary` qiymati o'z menejerining (`manager_id`) maoshidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, e.job_title, e.salary FROM employee e WHERE e.manager_id IS NOT NULL AND e.salary > (SELECT m.salary FROM employee m WHERE m.emp_id = e.manager_id) ORDER BY e.salary DESC",
    "hint": "`m.emp_id = e.manager_id`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "MANAGER"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, e.job_title, e.salary FROM employee e WHERE e.manager_id IS NOT NULL AND e.salary > (SELECT m.salary FROM employee m WHERE m.emp_id = e.manager_id) ORDER BY e.salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `manager_id` qiymati kiritilgan (bo'sh emas); `salary` qiymati o'z menejerining (`manager_id`) maoshidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`m.emp_id = e.manager_id`.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#326)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#326)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `job_title`, `salary`. Filter conditions: `manager_id` is filled in (not empty); `salary` is greater than their own manager's salary. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `job_title`, `salary`. Условия отбора: `manager_id` заполнено (не пустое); `salary` больше зарплаты своего руководителя. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`m.emp_id = e.manager_id`.",
    "hintRu": "`m.emp_id = e.manager_id`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 327,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Samolyot Turidagi Eng Yangi Samolyot",
    "story": "Har bir `type_code` dagi eng oxirgi yetkazib berilgan (`delivery_date = (SELECT MAX(a2.delivery_date) ...)`) samolyot.",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `registration`, `delivery_date`. Shart(lar): `delivery_date` eng katta qiymatga teng. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT a.type_code, a.registration, a.delivery_date FROM aircraft a WHERE a.delivery_date = (SELECT MAX(a2.delivery_date) FROM aircraft a2 WHERE a2.type_code = a.type_code) ORDER BY a.type_code",
    "hint": "`a2.type_code = a.type_code` bilan `MAX(a2.delivery_date)` ni solishtiring.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "MAX",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT a.type_code, a.registration, a.delivery_date FROM aircraft a WHERE a.delivery_date = (SELECT MAX(a2.delivery_date) FROM aircraft a2 WHERE a2.type_code = a.type_code) ORDER BY a.type_code"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `registration`, `delivery_date`. Shart(lar): `delivery_date` eng katta qiymatga teng. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`a2.type_code = a.type_code` bilan `MAX(a2.delivery_date)` ni solishtiring.",
    "titleEn": "Aircraft: Cohort & Benchmark Comparison (#327)",
    "titleRu": "Самолёты: Сравнение с групповыми показателями (#327)",
    "taskEn": "From `aircraft`, output: `type_code`, `registration`, `delivery_date`. Filter conditions: `delivery_date` equals the maximum. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `type_code`, `registration`, `delivery_date`. Условия отбора: `delivery_date` равно максимального. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`a2.type_code = a.type_code` with `MAX(a2.delivery_date)` compare.",
    "hintRu": "`a2.type_code = a.type_code` с `MAX(a2.delivery_date)` сравнить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 328,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Kanal O'rtachasidan Katta Bronlar",
    "story": "`status = 'CONFIRMED'` bronlari orasida o'z `channel` o'rtachasidan kamida 2 baravar katta bronlar.",
    "taskUz": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `channel`, `total_amount`. Shart(lar): `status` qiymati 'CONFIRMED' ga teng; `total_amount` o'z guruhi o'rtachasidan 2 baravar katta. Natijani `total_amount` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT b.booking_ref, b.channel, b.total_amount FROM booking b WHERE b.status = 'CONFIRMED' AND b.total_amount > 2 * (SELECT AVG(b2.total_amount) FROM booking b2 WHERE b2.channel = b.channel AND b2.status = 'CONFIRMED') ORDER BY b.total_amount DESC LIMIT 15",
    "hint": "Ichki so'rovda ham `b2.status = 'CONFIRMED'` filtrini qo'ying.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "BOOKING"
    ],
    "solutions": [
      "SELECT b.booking_ref, b.channel, b.total_amount FROM booking b WHERE b.status = 'CONFIRMED' AND b.total_amount > 2 * (SELECT AVG(b2.total_amount) FROM booking b2 WHERE b2.channel = b.channel AND b2.status = 'CONFIRMED') ORDER BY b.total_amount DESC LIMIT 15"
    ],
    "task": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `channel`, `total_amount`. Shart(lar): `status` qiymati 'CONFIRMED' ga teng; `total_amount` o'z guruhi o'rtachasidan 2 baravar katta. Natijani `total_amount` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "Ichki so'rovda ham `b2.status = 'CONFIRMED'` filtrini qo'ying.",
    "titleEn": "Bookings: Cohort & Benchmark Comparison (#328)",
    "titleRu": "Бронирования: Сравнение с групповыми показателями (#328)",
    "taskEn": "From `booking`, output: `booking_ref`, `channel`, `total_amount`. Filter conditions: `status` equals 'CONFIRMED'; `total_amount` is greater than 2x its own group average. Sort results by `total_amount` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Из `booking` выведите: `booking_ref`, `channel`, `total_amount`. Условия отбора: `status` равно 'CONFIRMED'; `total_amount` больше 2x среднего по своей группе. Отсортируйте результат по `total_amount` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `booking`",
    "hintEn": "inner query also `b2.status = 'CONFIRMED'` filter place / put.",
    "hintRu": "внутренний запрос также `b2.status = 'CONFIRMED'` фильтр поставьте.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 329,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Yillik Yollash Guruhi O'rtachasidan Yuqori",
    "story": "Endi kalendar OY emas, bir xil `EXTRACT(YEAR FROM hire_date)` da yollanganlarning o'rtacha `total_pay` idan yuqori oladigan xodimlarni topamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan yil qismi (`hire_year`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_year` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_year, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(YEAR FROM e.hire_date) AS hire_year, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(YEAR FROM e2.hire_date) = EXTRACT(YEAR FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(YEAR FROM e3.hire_date) = EXTRACT(YEAR FROM e.hire_date))) x ORDER BY x.hire_year, x.total_pay DESC",
    "hint": "`EXTRACT(YEAR FROM ...)` bo'yicha korrelyatsiyalang.",
    "tags": [
      "MOCK_Q7_DRILL",
      "YEAR",
      "CORRELATED_SUBQUERY"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_year, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(YEAR FROM e.hire_date) AS hire_year, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(YEAR FROM e2.hire_date) = EXTRACT(YEAR FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(YEAR FROM e3.hire_date) = EXTRACT(YEAR FROM e.hire_date))) x ORDER BY x.hire_year, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan yil qismi (`hire_year`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_year` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`EXTRACT(YEAR FROM ...)` bo'yicha korrelyatsiyalang.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#329)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#329)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, year of `hire_date` (`hire_year`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_year` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, год из `hire_date` (`hire_year`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_year` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`EXTRACT(YEAR FROM ...)` by korrelyatsiyalang.",
    "hintRu": "`EXTRACT(YEAR FROM ...)` по korrelyatsiyalang.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 330,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Shu Mamlakatda 2+ Aeroporti Bor Shaharlar",
    "story": "`(SELECT COUNT(*) FROM airport a2 WHERE a2.country_code = a.country_code) >= 2` sharti orqali filtrlash.",
    "taskUz": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `country_code`. Shart(lar): `airport` jadvalida shu guruhga tegishli yozuvlar soni 2 tadan kam bo'lmagan. Natijani `country_code` bo'yicha o'sish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT a.airport_code, a.city, a.country_code FROM airport a WHERE (SELECT COUNT(*) FROM airport a2 WHERE a2.country_code = a.country_code) >= 2 ORDER BY a.country_code, a.airport_code",
    "hint": "`WHERE (SELECT COUNT(*) ... WHERE a2.country_code = a.country_code) >= 2`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "COUNT"
    ],
    "solutions": [
      "SELECT a.airport_code, a.city, a.country_code FROM airport a WHERE (SELECT COUNT(*) FROM airport a2 WHERE a2.country_code = a.country_code) >= 2 ORDER BY a.country_code, a.airport_code"
    ],
    "task": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `country_code`. Shart(lar): `airport` jadvalida shu guruhga tegishli yozuvlar soni 2 tadan kam bo'lmagan. Natijani `country_code` bo'yicha o'sish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
    "explanation": "`WHERE (SELECT COUNT(*) ... WHERE a2.country_code = a.country_code) >= 2`.",
    "titleEn": "Airports: Cohort & Benchmark Comparison (#330)",
    "titleRu": "Аэропорты: Сравнение с групповыми показателями (#330)",
    "taskEn": "From `airport`, output: `airport_code`, `city`, `country_code`. Filter conditions: group record count in `airport` is at least 2. Sort results by `country_code` (ascending), then `airport_code` (ascending).\n\n📋 **Source Table(s):** `airport`",
    "taskRu": "Из `airport` выведите: `airport_code`, `city`, `country_code`. Условия отбора: число записей группы в `airport` не менее 2. Отсортируйте результат по `country_code` (по возрастанию), затем по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport`",
    "hintEn": "`WHERE (SELECT COUNT(*) ... WHERE a2.country_code = a.country_code) >= 2`.",
    "hintRu": "`WHERE (SELECT COUNT(*) ... WHERE a2.country_code = a.country_code) >= 2`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 331,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "O'rtachadan Yuqori Salary Band Bilan JOIN",
    "story": "Maoshi o'z `job_title` o'rtachasidan yuqori bo'lgan xodimlarning `salary_band` nomini ham chiqaring.",
    "taskUz": "`employee, salary_band` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `band_name`. Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "expectedSql": "SELECT e.last_name, e.job_title, e.salary, sb.band_name FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title) ORDER BY e.salary DESC",
    "hint": "Range JOIN + korrelyatsiyali `WHERE`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "NON_EQUI_JOIN"
    ],
    "solutions": [
      "SELECT e.last_name, e.job_title, e.salary, sb.band_name FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title) ORDER BY e.salary DESC"
    ],
    "task": "`employee, salary_band` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `band_name`. Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "explanation": "Range JOIN + korrelyatsiyali `WHERE`.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#331)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#331)",
    "taskEn": "From `employee, salary_band`, output: `last_name`, `job_title`, `salary`, `band_name`. Filter conditions: `salary` is greater than its own group average. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee, salary_band`",
    "taskRu": "Из `employee, salary_band` выведите: `last_name`, `job_title`, `salary`, `band_name`. Условия отбора: `salary` больше среднего по своей группе. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee, salary_band`",
    "hintEn": "Range JOIN + correlated `WHERE`.",
    "hintRu": "Range JOIN + коррелированный `WHERE`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 332,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "CTE Bilan Korrelyatsiyali Subquery Muqobili",
    "story": "Xuddi Mock Q7 dagi mantiqni `WITH month_avg AS (...)` CTE yordamida ham yozish mumkin!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `m` (`hire_month`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `avg_in_group`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi qiymati `raw_avg` dan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "WITH month_avg AS (SELECT EXTRACT(MONTH FROM hire_date) AS m, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_in_group, AVG(salary + COALESCE(bonus, 0)) AS raw_avg FROM employee GROUP BY EXTRACT(MONTH FROM hire_date)) SELECT e.first_name, e.last_name, ma.m AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, ma.avg_in_group, ROUND(100.0 * (e.salary + COALESCE(e.bonus, 0) - ma.avg_in_group) / ma.avg_in_group, 1) AS pct_above_avg FROM employee e JOIN month_avg ma ON ma.m = EXTRACT(MONTH FROM e.hire_date) WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > ma.raw_avg ORDER BY hire_month, total_pay DESC",
    "hint": "`WITH month_avg AS (...)` CTE dan foydalanib Mock Q7 natijasini oling.",
    "tags": [
      "CTE",
      "MOCK_Q7_ALT"
    ],
    "solutions": [
      "WITH month_avg AS (SELECT EXTRACT(MONTH FROM hire_date) AS m, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_in_group, AVG(salary + COALESCE(bonus, 0)) AS raw_avg FROM employee GROUP BY EXTRACT(MONTH FROM hire_date)) SELECT e.first_name, e.last_name, ma.m AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, ma.avg_in_group, ROUND(100.0 * (e.salary + COALESCE(e.bonus, 0) - ma.avg_in_group) / ma.avg_in_group, 1) AS pct_above_avg FROM employee e JOIN month_avg ma ON ma.m = EXTRACT(MONTH FROM e.hire_date) WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > ma.raw_avg ORDER BY hire_month, total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `m` (`hire_month`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `avg_in_group`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi qiymati `raw_avg` dan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WITH month_avg AS (...)` CTE dan foydalanib Mock Q7 natijasini oling.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#332)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#332)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `m` (`hire_month`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `avg_in_group`, sum of `salary` and `bonus` (using `0` if missing) minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) is greater than `raw_avg`. Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `m` (`hire_month`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `avg_in_group`, сумма (`salary` и `bonus` (или `0`, если пусто)) минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше `raw_avg`. Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WITH month_avg AS (...)` CTE from use Mock Q7 result retrieve.",
    "hintRu": "`WITH month_avg AS (...)` CTE из использовать Mock Q7 результат получить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 333,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Kechikish O'rtachasidan Kechikkan Reyslar",
    "story": "Yanvar 2025 reyslari orasidan kechikishi o'z yo'nalishi (`route_id`) o'rtacha kechikishidan yuqori bo'lganlari.",
    "taskUz": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `route_id`, uchish kechikishi butun daqiqalarda (`delay_min`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik; vaqt farqi soniyalarda o'z guruhi o'rtachasidan katta. Natijani `delay_min` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "SELECT f.flight_no, f.route_id, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' AND EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) > (SELECT AVG(EXTRACT(EPOCH FROM (f2.actual_departure - f2.scheduled_departure))) FROM flight f2 WHERE f2.route_id = f.route_id AND f2.status = 'COMPLETED') ORDER BY delay_min DESC LIMIT 15",
    "hint": "`f2.route_id = f.route_id` bilan solishtiring.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "FLIGHT",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, f.route_id, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' AND EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) > (SELECT AVG(EXTRACT(EPOCH FROM (f2.actual_departure - f2.scheduled_departure))) FROM flight f2 WHERE f2.route_id = f.route_id AND f2.status = 'COMPLETED') ORDER BY delay_min DESC LIMIT 15"
    ],
    "task": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `route_id`, uchish kechikishi butun daqiqalarda (`delay_min`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik; vaqt farqi soniyalarda o'z guruhi o'rtachasidan katta. Natijani `delay_min` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`f2.route_id = f.route_id` bilan solishtiring.",
    "titleEn": "Flights: Cohort & Benchmark Comparison (#333)",
    "titleRu": "Рейсы: Сравнение с групповыми показателями (#333)",
    "taskEn": "From `flight`, output: `flight_no`, `route_id`, departure delay in whole minutes (`delay_min`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`; seconds between timestamps is greater than its own group average. Sort results by `delay_min` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Из `flight` выведите: `flight_no`, `route_id`, задержка вылета в целых минутах (`delay_min`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`; разница в секундах больше среднего по своей группе. Отсортируйте результат по `delay_min` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `flight`",
    "hintEn": "`f2.route_id = f.route_id` with compare.",
    "hintRu": "`f2.route_id = f.route_id` с сравнить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 334,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Xuddi Shu Lavozimda Undan Katta Maosh Yo'q (Eng Katta)",
    "story": "`NOT EXISTS` yordamida har bir `job_title` dagi eng ko'p maosh oluvchi xodimni (yoki tenglarni) toping!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, `first_name`, `last_name`, `salary`. Shart(lar): `employee` jadvalida (shu `job_title` bo'yicha) (undan kattaroq `salary` qiymatiga ega boshqa qator shartida) birorta ham mos yozuv mavjud emas. Natijani `salary` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.job_title, e.first_name, e.last_name, e.salary FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.job_title = e.job_title AND e2.salary > e.salary) ORDER BY e.salary DESC, e.last_name",
    "hint": "O'z lavozimida undan katta maosh (`e2.salary > e.salary`) mavjud bo'lmasa — demak u maksimum!",
    "tags": [
      "NOT_EXISTS",
      "TOP_IN_GROUP"
    ],
    "solutions": [
      "SELECT e.job_title, e.first_name, e.last_name, e.salary FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.job_title = e.job_title AND e2.salary > e.salary) ORDER BY e.salary DESC, e.last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, `first_name`, `last_name`, `salary`. Shart(lar): `employee` jadvalida (shu `job_title` bo'yicha) (undan kattaroq `salary` qiymatiga ega boshqa qator shartida) birorta ham mos yozuv mavjud emas. Natijani `salary` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "O'z lavozimida undan katta maosh (`e2.salary > e.salary`) mavjud bo'lmasa — demak u maksimum!",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#334)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#334)",
    "taskEn": "From `employee`, output: `job_title`, `first_name`, `last_name`, `salary`. Filter conditions: no record exists in `employee` matching by `job_title` where another row with a higher `salary`. Sort results by `salary` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `job_title`, `first_name`, `last_name`, `salary`. Условия отбора: в `employee` отсутствует запись по `job_title`, где другая запись с большим `salary`. Отсортируйте результат по `salary` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "own job roles than it greater salary (`e2.salary > e.salary`) existing bo'lmasa — demak u maksimum!",
    "hintRu": "свой должности чем он больше зарплата (`e2.salary > e.salary`) существующий bo'lmasa — demak u maksimum!",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 335,
    "sector": 7,
    "difficulty": "Sektor 7 • O'rta",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Xuddi Shu Bazadagi Eng Eski Xodim",
    "story": "`NOT EXISTS` orqali har bir `base_airport` da undan oldinroq (`e2.hire_date < e.hire_date`) yollangan odam yo'q bo'lgan xodimni toping.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, `first_name`, `last_name`, `hire_date`. Shart(lar): `employee` jadvalida (shu `base_airport` bo'yicha) (undan kichikroq `hire_date` qiymatiga ega boshqa qator shartida) birorta ham mos yozuv mavjud emas. Natijani `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.base_airport, e.first_name, e.last_name, e.hire_date FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.base_airport = e.base_airport AND e2.hire_date < e.hire_date) ORDER BY e.base_airport",
    "hint": "`e2.hire_date < e.hire_date`.",
    "tags": [
      "NOT_EXISTS",
      "OLDEST_IN_GROUP"
    ],
    "solutions": [
      "SELECT e.base_airport, e.first_name, e.last_name, e.hire_date FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.base_airport = e.base_airport AND e2.hire_date < e.hire_date) ORDER BY e.base_airport"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, `first_name`, `last_name`, `hire_date`. Shart(lar): `employee` jadvalida (shu `base_airport` bo'yicha) (undan kichikroq `hire_date` qiymatiga ega boshqa qator shartida) birorta ham mos yozuv mavjud emas. Natijani `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`e2.hire_date < e.hire_date`.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#335)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#335)",
    "taskEn": "From `employee`, output: `base_airport`, `first_name`, `last_name`, `hire_date`. Filter conditions: no record exists in `employee` matching by `base_airport` where another row with a lower `hire_date`. Sort results by `base_airport` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, `first_name`, `last_name`, `hire_date`. Условия отбора: в `employee` отсутствует запись по `base_airport`, где другая запись с меньшим `hire_date`. Отсортируйте результат по `base_airport` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`e2.hire_date < e.hire_date`.",
    "hintRu": "`e2.hire_date < e.hire_date`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 336,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #1: Oylik O'rtacha Maosh Taqqoslashi",
    "story": "Mock Q7 ning osonlashtirilgan varianti: faqat `salary` (bonus qo'shmasdan) oylik o'rtachadan katta xodimlar (`CEO` siz, lekin o'rtachada CEO bor).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary`, o'z guruhi bo'yicha o'rtacha (`salary`) (`avg_in_group`), `salary` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.salary, x.avg_in_group, ROUND(100.0 * (x.salary - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.salary DESC",
    "hint": "`FROM (...) x` ichida korrelyatsiyali `e2` va `e3` ishlating.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CORRELATED_SUBQUERY"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.salary, x.avg_in_group, ROUND(100.0 * (x.salary - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary`, o'z guruhi bo'yicha o'rtacha (`salary`) (`avg_in_group`), `salary` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`FROM (...) x` ichida korrelyatsiyali `e2` va `e3` ishlating.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#336)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#336)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, `salary`, same-group average of `salary` (`avg_in_group`), `salary` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; `salary` is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, `salary`, среднее (`salary`) по своей группе (`avg_in_group`), `salary` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; `salary` больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`FROM (...) x` inside correlated `e2` and `e3` use.",
    "hintRu": "`FROM (...) x` внутри коррелированный `e2` и `e3` использовать.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 337,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #2: O'rtachadan PAST Oylik Oladiganlar",
    "story": "Endi aksi: jami to'lovi shu oyda kirganlar o'rtachasidan KAM bo'lgan xodimlar va necha foiz kamligi.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `avg_in_group` dan `total_pay` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_below_avg`). Shart(lar): `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan kichik. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `pct_below_avg` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.avg_in_group - x.total_pay) / x.avg_in_group, 1) AS pct_below_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.salary + COALESCE(e.bonus, 0) < (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, pct_below_avg DESC",
    "hint": "`(x.avg_in_group - x.total_pay) / x.avg_in_group` orqali kamlik foizini toping.",
    "tags": [
      "MOCK_Q7_DRILL",
      "PERCENT"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.avg_in_group - x.total_pay) / x.avg_in_group, 1) AS pct_below_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.salary + COALESCE(e.bonus, 0) < (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, pct_below_avg DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `avg_in_group` dan `total_pay` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_below_avg`). Shart(lar): `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan kichik. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `pct_below_avg` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`(x.avg_in_group - x.total_pay) / x.avg_in_group` orqali kamlik foizini toping.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#337)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#337)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `avg_in_group` minus `total_pay` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_below_avg`). Filter conditions: sum of `salary` and `bonus` (using `0` if missing) is less than its own group average. Sort results by `hire_month` (ascending), then `pct_below_avg` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `avg_in_group` минус `total_pay`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_below_avg`). Условия отбора: сумма (`salary` и `bonus` (или `0`, если пусто)) меньше среднего по своей группе. Отсортируйте результат по `hire_month` (по возрастанию), затем по `pct_below_avg` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`(x.avg_in_group - x.total_pay) / x.avg_in_group` using few percent find.",
    "hintRu": "`(x.avg_in_group - x.total_pay) / x.avg_in_group` через мало процент найти.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 338,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #3: Direktorlarni Ham Tashqida Istisno Qilish",
    "story": "Tashqida `e.job_title NOT IN ('CEO', 'DIRECTOR')` bo'lib, lekin ichki guruh o'rtachasida barcha xodimlar qatnashsin!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` ('CEO', 'DIRECTOR') lardan biri emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title NOT IN ('CEO', 'DIRECTOR') AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Tashqi `WHERE` da `NOT IN ('CEO', 'DIRECTOR')`, ichki `e2/e3` da esa filtr yo'q.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CEO_RULE"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title NOT IN ('CEO', 'DIRECTOR') AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` ('CEO', 'DIRECTOR') lardan biri emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Tashqi `WHERE` da `NOT IN ('CEO', 'DIRECTOR')`, ichki `e2/e3` da esa filtr yo'q.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#338)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#338)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not one of ('CEO', 'DIRECTOR'); sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не входит в ('CEO', 'DIRECTOR'); сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "outer in `WHERE` `NOT IN ('CEO', 'DIRECTOR')`, inner in `e2/e3` whereas filter absent.",
    "hintRu": "внешний в `WHERE` `NOT IN ('CEO', 'DIRECTOR')`, внутренний в `e2/e3` а фильтр нет.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 339,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #4: Chorak (Quarter: 1..4) O'rtachasidan Yuqori",
    "story": "Oy o'rniga chorak (`FLOOR((EXTRACT(MONTH FROM hire_date) - 1) / 3) + 1`) bo'yicha guruh o'rtachasi bilan solishtirish!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` bo'yicha yil choragi (1–4) (`hire_q`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_q` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_q, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1 AS hire_q, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE FLOOR((EXTRACT(MONTH FROM e2.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE FLOOR((EXTRACT(MONTH FROM e3.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1)) x ORDER BY x.hire_q, x.total_pay DESC",
    "hint": "`FLOOR((EXTRACT(MONTH FROM ...) - 1) / 3) + 1` chorak raqamini (1..4) beradi.",
    "tags": [
      "MOCK_Q7_DRILL",
      "FLOOR"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_q, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1 AS hire_q, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE FLOOR((EXTRACT(MONTH FROM e2.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE FLOOR((EXTRACT(MONTH FROM e3.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1)) x ORDER BY x.hire_q, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` bo'yicha yil choragi (1–4) (`hire_q`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_q` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`FLOOR((EXTRACT(MONTH FROM ...) - 1) / 3) + 1` chorak raqamini (1..4) beradi.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#339)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#339)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, calendar quarter (1–4) of `hire_date` (`hire_q`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_q` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, календарный квартал (1–4) по `hire_date` (`hire_q`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_q` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`FLOOR((EXTRACT(MONTH FROM ...) - 1) / 3) + 1` quarter raqamini (1..4) give.",
    "hintRu": "`FLOOR((EXTRACT(MONTH FROM ...) - 1) / 3) + 1` квартал raqamini (1..4) дать.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 340,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #5: Kamida 20% Yuqori Oluvchilar",
    "story": "Mock Q7 natijasidan faqat oylik guruh o'rtachasidan kamida 20% ko'p oladiganlarni chiqaring!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!); `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat qiymati 20 dan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x WHERE 100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20 ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Tashqi `WHERE` da `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` tekshiring.",
    "tags": [
      "MOCK_Q7_DRILL",
      "PERCENT"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x WHERE 100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20 ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!); `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat qiymati 20 dan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Tashqi `WHERE` da `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` tekshiring.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#340)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#340)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!); `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` is greater than 20. Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!); `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` больше 20. Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "outer in `WHERE` `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` check.",
    "hintRu": "внешний в `WHERE` `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` проверить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 341,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #6: Guruhdagi Odamlar Soni Bilan",
    "story": "Oylik o'rtacha yoniga shu oyda jami nechta odam (`group_size`) yollanganini ham chiqaring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), guruhdagi qatorlar soni (`group_size`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, x.group_size, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group, (SELECT COUNT(*) FROM employee e4 WHERE EXTRACT(MONTH FROM e4.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS group_size FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Ichki SELECT ga yana bitta korrelyatsiyali `COUNT(*)` qo'shing.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CORRELATED_SELECT"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, x.group_size, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group, (SELECT COUNT(*) FROM employee e4 WHERE EXTRACT(MONTH FROM e4.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS group_size FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), guruhdagi qatorlar soni (`group_size`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Ichki SELECT ga yana bitta korrelyatsiyali `COUNT(*)` qo'shing.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#341)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#341)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), same-group row count (`group_size`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), число записей в группе (`group_size`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "inner SELECT to yana one correlated `COUNT(*)` add.",
    "hintRu": "внутренний SELECT в yana один коррелированный `COUNT(*)` добавить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 342,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #7: LHR Xodimlari Uchun Oylik O'rtacha Taqqoslashi",
    "story": "Tashqida faqat `e.base_airport = 'LHR'` va `e.job_title <> 'CEO'` xodimlarini chiqaring, lekin ichki o'rtachada barcha aeroportlar qatnashsin.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `base_airport` qiymati 'LHR' ga teng; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.base_airport = 'LHR' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`AND e.base_airport = 'LHR'` ni tashqi `e` WHERE ga qo'ying.",
    "tags": [
      "MOCK_Q7_DRILL",
      "LHR"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.base_airport = 'LHR' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `base_airport` qiymati 'LHR' ga teng; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`AND e.base_airport = 'LHR'` ni tashqi `e` WHERE ga qo'ying.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#342)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#342)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; `base_airport` equals 'LHR'; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; `base_airport` равно 'LHR'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`AND e.base_airport = 'LHR'` outer `e` WHERE to place / put.",
    "hintRu": "`AND e.base_airport = 'LHR'` внешний `e` WHERE в поставьте.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 343,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #8: Birinchi Yarim Yillikda (1–6 Oylar) Kirganlar",
    "story": "Faqat 1–6 oylarda (`EXTRACT(MONTH FROM e.hire_date) <= 6`) yollanganlar uchun Mock Q7 tahlili.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `hire_date` oyi `6` dan kichik yoki teng; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND EXTRACT(MONTH FROM e.hire_date) <= 6 AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`AND EXTRACT(MONTH FROM e.hire_date) <= 6`.",
    "tags": [
      "MOCK_Q7_DRILL",
      "EXTRACT_MONTH"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND EXTRACT(MONTH FROM e.hire_date) <= 6 AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `hire_date` oyi `6` dan kichik yoki teng; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`AND EXTRACT(MONTH FROM e.hire_date) <= 6`.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#343)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#343)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; month of `hire_date` is less than or equal to 6; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; месяц `hire_date` меньше или равен 6; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`AND EXTRACT(MONTH FROM e.hire_date) <= 6`.",
    "hintRu": "`AND EXTRACT(MONTH FROM e.hire_date) <= 6`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 344,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #9: Ikki O'nlik Xonali Foiz",
    "story": "O'rtachadan oshish foizini `ROUND(..., 2)` bilan 2 o'nlik xonada chiqaring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (2 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 2) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Tashqi `ROUND(..., 2)`.",
    "tags": [
      "MOCK_Q7_DRILL",
      "ROUND"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 2) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (2 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Tashqi `ROUND(..., 2)`.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#344)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#344)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 2 decimals) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 2 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "outer `ROUND(..., 2)`.",
    "hintRu": "внешний `ROUND(..., 2)`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 345,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #10: Maxsus 'avg_in_group' O'rniga Unrounded AVG Bilan Foiz",
    "story": "Mock Q7 da `avg_in_group` 2 o'nlikda ko'rsatiladi, foiz ham o'sha `x.avg_in_group` dan hisoblanadi; endi `pct_above_avg DESC` bo'yicha saralang!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `pct_above_avg` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY pct_above_avg DESC, x.last_name",
    "hint": "`ORDER BY pct_above_avg DESC, x.last_name`.",
    "tags": [
      "MOCK_Q7_DRILL",
      "ORDER_BY"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY pct_above_avg DESC, x.last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `pct_above_avg` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ORDER BY pct_above_avg DESC, x.last_name`.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#345)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#345)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `pct_above_avg` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `pct_above_avg` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ORDER BY pct_above_avg DESC, x.last_name`.",
    "hintRu": "`ORDER BY pct_above_avg DESC, x.last_name`.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 346,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #11: Guruh Maksimumidan Foiz",
    "story": "Endi shu oyda yollanganlarning `AVG` si bilan emas, balki `MIN` i bilan solishtirib, minimaldan necha foiz yuqori ekanligini chiqaring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhidagi eng kichik (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`min_in_group`), `total_pay` dan `min_in_group` ayirmasi ni `min_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_min`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi eng kichik qiymatga katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.min_in_group, ROUND(100.0 * (x.total_pay - x.min_in_group) / x.min_in_group, 1) AS pct_above_min FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(MIN(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS min_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT MIN(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`AVG` o'rniga `MIN` funksiyasini qo'llang.",
    "tags": [
      "MOCK_Q7_DRILL",
      "MIN"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.min_in_group, ROUND(100.0 * (x.total_pay - x.min_in_group) / x.min_in_group, 1) AS pct_above_min FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(MIN(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS min_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT MIN(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhidagi eng kichik (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`min_in_group`), `total_pay` dan `min_in_group` ayirmasi ni `min_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_min`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi eng kichik qiymatga katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`AVG` o'rniga `MIN` funksiyasini qo'llang.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#346)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#346)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group minimum of sum of `salary` and `bonus` (using `0` if missing) (`min_in_group`), `total_pay` minus `min_in_group` divided by `min_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_min`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) greater than the minimum. Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), минимум (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`min_in_group`), `total_pay` минус `min_in_group`, делённое на `min_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_min`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше минимального. Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`AVG` instead of `MIN` function apply.",
    "hintRu": "`AVG` вместо `MIN` функция применить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 347,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #12: Ta'mirlash Hodisalari Uchun Mock Q7 Modeli",
    "story": "Har bir `maintenance_event` narxi o'z `event_type` o'rtachasidan necha foiz qimmatligini korrelyatsiyali subquery + derived table orqali chiqaring (`LIMIT 15`).",
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `cost`, o'z guruhi bo'yicha o'rtacha (`cost`) (`avg_type_cost`), `cost` dan `avg_type_cost` ayirmasi ni `avg_type_cost` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `cost` umumiy jadval o'rtachasidan katta. Natijani `pct_above_avg` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT x.event_id, x.event_type, x.cost, x.avg_type_cost, ROUND(100.0 * (x.cost - x.avg_type_cost) / x.avg_type_cost, 1) AS pct_above_avg FROM (SELECT m.event_id, m.event_type, m.cost, (SELECT ROUND(AVG(m2.cost), 2) FROM maintenance_event m2 WHERE m2.event_type = m.event_type) AS avg_type_cost FROM maintenance_event m WHERE m.cost > (SELECT AVG(m3.cost) FROM maintenance_event m3 WHERE m3.event_type = m.event_type)) x ORDER BY pct_above_avg DESC LIMIT 15",
    "hint": "Mock Q7 shablonini `maintenance_event` ga qo'llang.",
    "tags": [
      "MOCK_Q7_DRILL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT x.event_id, x.event_type, x.cost, x.avg_type_cost, ROUND(100.0 * (x.cost - x.avg_type_cost) / x.avg_type_cost, 1) AS pct_above_avg FROM (SELECT m.event_id, m.event_type, m.cost, (SELECT ROUND(AVG(m2.cost), 2) FROM maintenance_event m2 WHERE m2.event_type = m.event_type) AS avg_type_cost FROM maintenance_event m WHERE m.cost > (SELECT AVG(m3.cost) FROM maintenance_event m3 WHERE m3.event_type = m.event_type)) x ORDER BY pct_above_avg DESC LIMIT 15"
    ],
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `cost`, o'z guruhi bo'yicha o'rtacha (`cost`) (`avg_type_cost`), `cost` dan `avg_type_cost` ayirmasi ni `avg_type_cost` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `cost` umumiy jadval o'rtachasidan katta. Natijani `pct_above_avg` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "Mock Q7 shablonini `maintenance_event` ga qo'llang.",
    "titleEn": "Maintenance Events: Cohort & Benchmark Comparison (#347)",
    "titleRu": "Техобслуживание: Сравнение с групповыми показателями (#347)",
    "taskEn": "From `maintenance_event`, output: `event_id`, `event_type`, `cost`, same-group average of `cost` (`avg_type_cost`), `cost` minus `avg_type_cost` divided by `avg_type_cost`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `cost` is greater than overall table average. Sort results by `pct_above_avg` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `event_type`, `cost`, среднее (`cost`) по своей группе (`avg_type_cost`), `cost` минус `avg_type_cost`, делённое на `avg_type_cost` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `cost` больше среднего по всей таблице. Отсортируйте результат по `pct_above_avg` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "Mock Q7 pattern to `maintenance_event` apply.",
    "hintRu": "Mock Q7 шаблон к `maintenance_event` применить.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 348,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #13: Aeroportlar Kesimida Oylik Emas Baza O'rtachasi",
    "story": "`e.job_title <> 'CEO'` sharti bilan o'z `base_airport` o'rtacha `total_pay` idan yuqori xodimlar (`LHR` da CEO `185k+60k` o'rtachani keskin oshiradi!).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.base_airport, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, e.base_airport, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE e2.base_airport = e.base_airport) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE e3.base_airport = e.base_airport)) x ORDER BY x.base_airport, x.total_pay DESC",
    "hint": "Mock Q7 dagi CEO qoidasini `base_airport` guruhlashida sinang.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CEO_RULE"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.base_airport, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, e.base_airport, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE e2.base_airport = e.base_airport) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE e3.base_airport = e.base_airport)) x ORDER BY x.base_airport, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Mock Q7 dagi CEO qoidasini `base_airport` guruhlashida sinang.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#348)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#348)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `base_airport`, `job_title`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `base_airport` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `base_airport`, `job_title`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `base_airport` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "Mock Q7 in CEO rule `base_airport` grouping sinang.",
    "hintRu": "Mock Q7 в CEO правило `base_airport` группировка sinang.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 349,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Tayyorgarlik #14: To'g'ridan-To'g'ri Derived Tablesiz Tekshirish",
    "story": "Mock Q7 ning 1-bosqichini (`FROM (...) x` siz) tekshiramiz: to'g'ri satrlar chiqyaptimi?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date)) ORDER BY hire_month, total_pay DESC",
    "hint": "Avval faqat filtrlovchi korrelyatsiyali `WHERE` qismini mukammal yozing.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CORRELATED_SUBQUERY"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date)) ORDER BY hire_month, total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Avval faqat filtrlovchi korrelyatsiyali `WHERE` qismini mukammal yozing.",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#349)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#349)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average. Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе. Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "first only filtrlovchi correlated `WHERE` part mukammal write.",
    "hintRu": "сначала только filtrlovchi коррелированный `WHERE` часть mukammal написать.",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  },
  {
    "id": 350,
    "sector": 7,
    "difficulty": "Sektor 7 • Mock Darajasi",
    "source": "Mock Q7 Prep • W6 Correlated Subqueries",
    "title": "Mock Q7 Yakuniy Boss #15: Rasmiy Mock Q7 Rehearsal",
    "story": "Haqiqiy 12 ballik Mock Q7! Korrelyatsiyali subquery + `CEO` qoidasi + derived table `x` + o'rtachadan oshish foizi (`ROUND 1`).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`FROM (SELECT ... (SELECT AVG ... e2 ...) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND ...) x ORDER BY x.hire_month, x.total_pay DESC`!",
    "tags": [
      "MOCK_Q7_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_group`), `total_pay` dan `avg_in_group` ayirmasi ni `avg_in_group` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`FROM (SELECT ... (SELECT AVG ... e2 ...) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND ...) x ORDER BY x.hire_month, x.total_pay DESC`!",
    "titleEn": "Employees: Cohort & Benchmark Comparison (#350)",
    "titleRu": "Сотрудники: Сравнение с групповыми показателями (#350)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_group`), `total_pay` minus `avg_in_group` divided by `avg_in_group`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_group`), `total_pay` минус `avg_in_group`, делённое на `avg_in_group` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`FROM (SELECT ... (SELECT AVG ... e2 ...) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND ...) x ORDER BY x.hire_month, x.total_pay DESC`!",
    "hintRu": "`FROM (SELECT ... (SELECT AVG ... e2 ...) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND ...) x ORDER BY x.hire_month, x.total_pay DESC`!",
    "difficultyEn": "Sector 7 • Medium",
    "difficultyRu": "Сектор 7 • Средний"
  }
];
  root.QUESTIONS_S7 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
