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
    "title": "Skalyar Subquery: Kompaniya O'rtacha Maoshidan Katta Oladiganlar",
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
    "titleEn": "scalar Subquery: company average salary greater retrieve",
    "titleRu": "скалярный Subquery: компания среднее зарплата больше получить",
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
    "title": "Skalyar Subquery: Eng Qimmat Yo'nalish",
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
    "titleEn": "scalar Subquery: most expensive routes",
    "titleRu": "скалярный Subquery: самый дорогой маршруты",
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
    "title": "IN Subquery: Eng Oxirgi Parvoz Qilgan Samolyotlar",
    "story": "2025-yil aprel oyida parvoz bajargan samolyotlarni `IN (SELECT ...)` bilan topamiz.",
    "taskUz": "`aircraft, flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `aircraft_id` `flight` jadvalidagi natijada mavjud. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, flight`",
    "expectedSql": "SELECT registration, type_code, home_base FROM aircraft WHERE aircraft_id IN (SELECT DISTINCT aircraft_id FROM flight WHERE scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11' AND aircraft_id IS NOT NULL) ORDER BY registration",
    "hint": "`IN (SELECT ...)` ichida `IS NOT NULL` qo'yish yaxshi odat.",
    "tags": [
      "IN_SUBQUERY",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base FROM aircraft WHERE aircraft_id IN (SELECT DISTINCT aircraft_id FROM flight WHERE scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11' AND aircraft_id IS NOT NULL) ORDER BY registration"
    ],
    "task": "`aircraft, flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `aircraft_id` `flight` jadvalidagi natijada mavjud. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, flight`",
    "explanation": "`IN (SELECT ...)` ichida `IS NOT NULL` qo'yish yaxshi odat.",
    "titleEn": "IN Subquery: most last flights do / make aircraft",
    "titleRu": "IN Subquery: самый последний рейсы сделайте самолёты",
    "taskEn": "From `aircraft, flight`, output: `registration`, `type_code`, `home_base`. Filter conditions: `aircraft_id` is present in `flight`. Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft, flight`",
    "taskRu": "Из `aircraft, flight` выведите: `registration`, `type_code`, `home_base`. Условия отбора: `aircraft_id` встречается в `flight`. Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, flight`",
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
    "title": "NOT IN Tuzog'i: NULL Qiymatlar Sababli Bo'sh Chiqish!",
    "story": "Agar `NOT IN (SELECT engineer_id FROM maintenance_event)` desangiz va unda `NULL` bo'lsa, natija 0 ta chiqadi! `WHERE engineer_id IS NOT NULL` qo'shish shart.",
    "taskUz": "`employee, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `job_title` ('ENGINEER', 'MANAGER') lardan biri; `emp_id` `maintenance_event` jadvalidagi natijada mavjud emas. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event`",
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
    "task": "`employee, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `job_title` ('ENGINEER', 'MANAGER') lardan biri; `emp_id` `maintenance_event` jadvalidagi natijada mavjud emas. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event`",
    "explanation": "Ichki so'rovda `WHERE engineer_id IS NOT NULL` ni unutmang!",
    "titleEn": "NOT IN trap: NULL value Sababli empty output!",
    "titleRu": "NOT IN ловушка: NULL значение Sababli пустой выйти!",
    "taskEn": "From `employee, maintenance_event`, output: `first_name`, `last_name`, `job_title`. Filter conditions: `job_title` is one of ('ENGINEER', 'MANAGER'); `emp_id` is not present in `maintenance_event`. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee, maintenance_event`",
    "taskRu": "Из `employee, maintenance_event` выведите: `first_name`, `last_name`, `job_title`. Условия отбора: `job_title` входит в ('ENGINEER', 'MANAGER'); `emp_id` не встречается в `maintenance_event`. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee, maintenance_event`",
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
    "title": "EXISTS Subquery: Samolyoti Bor Turlar",
    "story": "`EXISTS` har doim `NULL` tuzog'idan xoli va tezkor ishlaydi!",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`. Shart(lar): `aircraft` jadvalida bog'liq yozuvi mavjud bo'lgan. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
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
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`. Shart(lar): `aircraft` jadvalida bog'liq yozuvi mavjud bo'lgan. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`WHERE EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')`.",
    "titleEn": "EXISTS Subquery: aircraft present type",
    "titleRu": "EXISTS Subquery: самолёты есть тип",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`. Filter conditions: a matching record exists in `aircraft`. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`. Условия отбора: есть хотя бы одна связанная запись в `aircraft`. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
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
    "title": "NOT EXISTS: Flotda Mavjud Bo'lmagan Samolyot Turi",
    "story": "Birorta ham samolyotga ega bo'lmagan (`NOT EXISTS`) `aircraft_type` ni aniqlang.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`. Shart(lar): `aircraft` jadvalida birorta ham bog'liq yozuvi mavjud bo'lmagan.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model FROM aircraft_type t WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)",
    "hint": "`WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)`.",
    "tags": [
      "NOT_EXISTS",
      "ANTI_JOIN"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model FROM aircraft_type t WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`. Shart(lar): `aircraft` jadvalida birorta ham bog'liq yozuvi mavjud bo'lmagan.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)`.",
    "titleEn": "NOT EXISTS: fleet existing without aircraft type",
    "titleRu": "NOT EXISTS: флот существующий без самолёты тип",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`. Filter conditions: no matching record exists in `aircraft`.\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`. Условия отбора: нет ни одной связанной записи в `aircraft`.\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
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
    "title": "NOT EXISTS: C-CHECK Ko'rmagan Faol Samolyotlar",
    "story": "Faol (`ACTIVE`) samolyotlardan qaysi birlari hali `'C-CHECK'` texnik ko'rigidan o'tmagan?",
    "taskUz": "`aircraft, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `status` qiymati 'ACTIVE' ga teng; `maintenance_event` jadvalida birorta ham bog'liq yozuvi mavjud bo'lmagan. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event`",
    "expectedSql": "SELECT a.registration, a.type_code, a.home_base FROM aircraft a WHERE a.status = 'ACTIVE' AND NOT EXISTS (SELECT 1 FROM maintenance_event m WHERE m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK') ORDER BY a.registration",
    "hint": "`NOT EXISTS` ichida `m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK'`.",
    "tags": [
      "NOT_EXISTS",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, a.type_code, a.home_base FROM aircraft a WHERE a.status = 'ACTIVE' AND NOT EXISTS (SELECT 1 FROM maintenance_event m WHERE m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK') ORDER BY a.registration"
    ],
    "task": "`aircraft, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `status` qiymati 'ACTIVE' ga teng; `maintenance_event` jadvalida birorta ham bog'liq yozuvi mavjud bo'lmagan. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event`",
    "explanation": "`NOT EXISTS` ichida `m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK'`.",
    "titleEn": "NOT EXISTS: C-CHECK inspect active aircraft",
    "titleRu": "NOT EXISTS: C-CHECK просмотреть активный самолёты",
    "taskEn": "From `aircraft, maintenance_event`, output: `registration`, `type_code`, `home_base`. Filter conditions: `status` equals 'ACTIVE'; no matching record exists in `maintenance_event`. Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft, maintenance_event`",
    "taskRu": "Из `aircraft, maintenance_event` выведите: `registration`, `type_code`, `home_base`. Условия отбора: `status` равно 'ACTIVE'; нет ни одной связанной записи в `maintenance_event`. Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, maintenance_event`",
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
    "title": "Skalyar Subquery + Arimetika: O'rtachadan Qancha Ko'p?",
    "story": "Har bir `DIRECTOR` maoshi kompaniya o'rtacha maoshidan necha dollarga ko'p?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `salary`, hisoblangan qiymat o'rtachasi (2 xonagacha yaxlitlab) (`diff_from_avg`). Shart(lar): `job_title` qiymati 'DIRECTOR' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, salary, ROUND(salary - (SELECT AVG(salary) FROM employee), 2) AS diff_from_avg FROM employee WHERE job_title = 'DIRECTOR' ORDER BY salary DESC",
    "hint": "`SELECT` ichida skalyar `(SELECT AVG(salary) FROM employee)` yozing.",
    "tags": [
      "SCALAR_SUBQUERY",
      "SELECT_EXPR"
    ],
    "solutions": [
      "SELECT first_name, last_name, salary, ROUND(salary - (SELECT AVG(salary) FROM employee), 2) AS diff_from_avg FROM employee WHERE job_title = 'DIRECTOR' ORDER BY salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `salary`, hisoblangan qiymat o'rtachasi (2 xonagacha yaxlitlab) (`diff_from_avg`). Shart(lar): `job_title` qiymati 'DIRECTOR' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`SELECT` ichida skalyar `(SELECT AVG(salary) FROM employee)` yozing.",
    "titleEn": "scalar Subquery + Arimetika: average Qancha many?",
    "titleRu": "скалярный Subquery + Arimetika: среднее Qancha много?",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `salary`, average computed value (rounded to 2 decimals) (`diff_from_avg`). Filter conditions: `job_title` equals 'DIRECTOR'. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `salary`, среднее (вычисляемое значение, до 2 знака) (`diff_from_avg`). Условия отбора: `job_title` равно 'DIRECTOR'. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "ALL Operatori: Barcha CABIN CREW Lardan Ko'p Oladigan ANALYST",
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
    "title": "ANY Operatori: Kamida Bitta MANAGER Dan Ko'p Oladiganlar",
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
    "taskUz": "`job_applicant, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `employee` jadvalida bog'liq yozuvi mavjud bo'lgan. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "expectedSql": "SELECT ja.first_name, ja.last_name, ja.job_title FROM job_applicant ja WHERE EXISTS (SELECT 1 FROM employee e WHERE e.first_name = ja.first_name AND e.last_name = ja.last_name) ORDER BY ja.last_name",
    "hint": "`WHERE EXISTS (...)` orqali `first_name` va `last_name` ni solishtiring.",
    "tags": [
      "EXISTS",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT ja.first_name, ja.last_name, ja.job_title FROM job_applicant ja WHERE EXISTS (SELECT 1 FROM employee e WHERE e.first_name = ja.first_name AND e.last_name = ja.last_name) ORDER BY ja.last_name"
    ],
    "task": "`job_applicant, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `employee` jadvalida bog'liq yozuvi mavjud bo'lgan. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "explanation": "`WHERE EXISTS (...)` orqali `first_name` va `last_name` ni solishtiring.",
    "titleEn": "employees with / matching applicants",
    "titleRu": "сотрудники с кандидаты",
    "taskEn": "From `job_applicant, employee`, output: `first_name`, `last_name`, `job_title`. Filter conditions: a matching record exists in `employee`. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `job_applicant, employee`",
    "taskRu": "Из `job_applicant, employee` выведите: `first_name`, `last_name`, `job_title`. Условия отбора: есть хотя бы одна связанная запись в `employee`. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `job_applicant, employee`",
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
    "taskUz": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, guruhdagi xodimlar soni (`total_ac`). Natijani `total_ac` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT t.type_code, t.model, (SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code) AS total_ac FROM aircraft_type t ORDER BY total_ac DESC, t.type_code",
    "hint": "`SELECT` ro'yxatida korrelyatsiyali `(SELECT COUNT(*) ...)` yozing.",
    "tags": [
      "CORRELATED_SELECT",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, (SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code) AS total_ac FROM aircraft_type t ORDER BY total_ac DESC, t.type_code"
    ],
    "task": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, guruhdagi xodimlar soni (`total_ac`). Natijani `total_ac` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`SELECT` ro'yxatida korrelyatsiyali `(SELECT COUNT(*) ...)` yozing.",
    "titleEn": "SELECT inside scalar Subquery: group count",
    "titleRu": "SELECT внутри скалярный Subquery: группа количество",
    "taskEn": "From `aircraft, aircraft_type`, output: `type_code`, `model`, same-group member count (`total_ac`). Sort results by `total_ac` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "Из `aircraft, aircraft_type` выведите: `type_code`, `model`, число сотрудников в группе (`total_ac`). Отсортируйте результат по `total_ac` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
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
    "titleEn": "most expensive AOG events (average higher / above)",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, jami to'lov (maosh va `0` deb olingan bonus yig'indisi) (`total_pay`). Shart(lar): `total_pay` qiymati 100000 dan katta. Natijani `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.total_pay FROM (SELECT first_name, last_name, salary + COALESCE(bonus, 0) AS total_pay FROM employee) x WHERE x.total_pay > 100000 ORDER BY x.total_pay DESC",
    "hint": "`FROM (SELECT ...) x` deb nomlang va `WHERE x.total_pay > 100000` bering.",
    "tags": [
      "DERIVED_TABLE",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.total_pay FROM (SELECT first_name, last_name, salary + COALESCE(bonus, 0) AS total_pay FROM employee) x WHERE x.total_pay > 100000 ORDER BY x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, jami to'lov (maosh va `0` deb olingan bonus yig'indisi) (`total_pay`). Shart(lar): `total_pay` qiymati 100000 dan katta. Natijani `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`FROM (SELECT ...) x` deb nomlang va `WHERE x.total_pay > 100000` bering.",
    "titleEn": "Derived Table basics (FROM (SELECT ...) x)",
    "titleRu": "Derived Table основы (FROM (SELECT ...) x)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, total pay (`salary` plus `bonus`, treating missing as 0) (`total_pay`). Filter conditions: `total_pay` is greater than 100000. Sort results by `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, общий доход (зарплата и бонус, если пусто — 0) (`total_pay`). Условия отбора: `total_pay` больше 100000. Отсортируйте результат по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "titleEn": "most old aircraft with a / one same year Olinganlar",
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
    "title": "Korrelyatsiyali Subquery #1: O'z Lavozimi O'rtachasidan Ko'p Oladiganlar",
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
    "titleEn": "correlated Subquery #1: own job roles average many retrieve",
    "titleRu": "коррелированный Subquery #1: свой должности среднее много получить",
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
    "title": "Korrelyatsiyali Subquery #2: O'z Bazasi (base_airport) O'rtachasidan Yuqori",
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
    "titleEn": "correlated Subquery #2: own base (base_airport) average higher / above",
    "titleRu": "коррелированный Subquery #2: свой база (base_airport) среднее выше",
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
    "title": "Korrelyatsiyali Subquery #3: O'z Menejeri Jamoasi O'rtachasidan Yuqori",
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
    "titleEn": "correlated Subquery #3: own managers team average higher / above",
    "titleRu": "коррелированный Subquery #3: свой менеджеры команда среднее выше",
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
    "title": "Korrelyatsiyali Subquery #4: Shu Oyda ( MONTH) Yollanganlar O'rtachasi",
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
    "titleEn": "correlated Subquery #4: this / same month ( MONTH) Yollanganlar average",
    "titleRu": "коррелированный Subquery #4: тот же месяц ( MONTH) Yollanganlar среднее",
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
    "title": "Korrelyatsiyali Subquery #5: SELECT Ichida Guruh O'rtachasini Ko'rsatish",
    "story": "Endi xodim qatori yonida o'z lavozimi (`job_title`) o'rtacha maoshini ham `ROUND(..., 2)` qilib chiqaramiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, o'z guruhining o'rtacha qiymati (`role_avg`). Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `job_title` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.last_name, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE e2.job_title = e.job_title) AS role_avg FROM employee e WHERE e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE e3.job_title = e.job_title) ORDER BY e.job_title, e.salary DESC",
    "hint": "`SELECT` dagi va `WHERE` dagi korrelyatsiyali subquery larni ikki xil alias (`e2`, `e3`) bilan yozing.",
    "tags": [
      "CORRELATED_SELECT",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT e.last_name, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE e2.job_title = e.job_title) AS role_avg FROM employee e WHERE e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE e3.job_title = e.job_title) ORDER BY e.job_title, e.salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, o'z guruhining o'rtacha qiymati (`role_avg`). Shart(lar): `salary` o'z guruhi o'rtachasidan katta. Natijani `job_title` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`SELECT` dagi va `WHERE` dagi korrelyatsiyali subquery larni ikki xil alias (`e2`, `e3`) bilan yozing.",
    "titleEn": "correlated Subquery #5: SELECT inside group average show",
    "titleRu": "коррелированный Subquery #5: SELECT внутри группа среднее показать",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, same-group average compensation (`role_avg`). Filter conditions: `salary` is greater than its own group average. Sort results by `job_title` (ascending), then `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, среднее по своей группе (`role_avg`). Условия отбора: `salary` больше среднего по своей группе. Отсортируйте результат по `job_title` (по возрастанию), затем по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Korrelyatsiyali Subquery #6: O'z Bazasi Bo'yicha O'rtacha Total Pay va %",
    "story": "Mock Q7 dagi foiz formulasi: `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1)`.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Mock Q7 strukturasida guruhlash sharti sifatida `base_airport` ni oling.",
    "titleEn": "correlated Subquery #6: own base by average Total Pay and %",
    "titleRu": "коррелированный Subquery #6: свой база по среднее Total Pay и %",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `base_airport`, total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average. Sort results by `base_airport` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `base_airport`, общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе. Отсортируйте результат по `base_airport` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Korrelyatsiyali Subquery: Ta'mir Turi O'rtachasidan Qimmat Hodisalar",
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
    "titleEn": "correlated Subquery: maintenance type average expensive events",
    "titleRu": "коррелированный Subquery: техобслуживание тип среднее дорогой события",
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
    "title": "Korrelyatsiyali Subquery: Hub Yo'nalishi O'rtacha Masofasidan Uzoqlar",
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
    "titleEn": "correlated Subquery: hub routes average distance far / long",
    "titleRu": "коррелированный Subquery: хаб маршруты среднее дистанция длинный",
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
    "title": "Korrelyatsiyali Subquery: Klassi Bo'yicha O'rtachadan Qimmat Chiptalar",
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
    "titleEn": "correlated Subquery: class by average expensive tickets",
    "titleRu": "коррелированный Subquery: класс по среднее дорогой билеты",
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
    "title": "Korrelyatsiyali Subquery: O'z Boshlig'idan (Manager) Ko'p Oladiganlar?",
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
    "titleEn": "correlated Subquery: own Boshlig'idan (Manager) many retrieve?",
    "titleRu": "коррелированный Subquery: свой Boshlig'idan (Manager) много получить?",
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
    "title": "Korrelyatsiyali Subquery: Samolyot Turidagi Eng Yangi Samolyot",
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
    "titleEn": "correlated Subquery: aircraft Turidagi most new aircraft",
    "titleRu": "коррелированный Subquery: самолёты Turidagi самый новый самолёты",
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
    "title": "Korrelyatsiyali Subquery: Kanal O'rtachasidan Katta Bronlar",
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
    "titleEn": "correlated Subquery: Kanal average greater bookings",
    "titleRu": "коррелированный Subquery: Kanal среднее больше бронирования",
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
    "title": "Korrelyatsiyali Subquery: Yillik Yollash Guruhi O'rtachasidan Yuqori",
    "story": "Endi kalendar OY emas, bir xil `EXTRACT(YEAR FROM hire_date)` da yollanganlarning o'rtacha `total_pay` idan yuqori oladigan xodimlarni topamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan yil qismi (`hire_year`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_year` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan yil qismi (`hire_year`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_year` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`EXTRACT(YEAR FROM ...)` bo'yicha korrelyatsiyalang.",
    "titleEn": "correlated Subquery: annual hired group average higher / above",
    "titleRu": "коррелированный Subquery: годовой нанят группа среднее выше",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, year of `hire_date` (`hire_year`), total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_year` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, год из `hire_date` (`hire_year`), общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_year` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Korrelyatsiyali Subquery: Shu Mamlakatda 2+ Aeroporti Bor Shaharlar",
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
    "titleEn": "correlated Subquery: this / same countries 2+ airports present cities",
    "titleRu": "коррелированный Subquery: тот же страны 2+ аэропорты есть города",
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
    "title": "Korrelyatsiyali Subquery: O'rtachadan Yuqori + Salary Band Bilan JOIN",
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
    "titleEn": "correlated Subquery: average higher / above + Salary Band with JOIN",
    "titleRu": "коррелированный Subquery: среднее выше + Salary Band с JOIN",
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
    "title": "CTE (WITH) Bilan Korrelyatsiyali Subquery Muqobili",
    "story": "Xuddi Mock Q7 dagi mantiqni `WITH month_avg AS (...)` CTE yordamida ham yozish mumkin!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `m` (`hire_month`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), `avg_in_group`, foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) qiymati `raw_avg` dan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "WITH month_avg AS (SELECT EXTRACT(MONTH FROM hire_date) AS m, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_in_group, AVG(salary + COALESCE(bonus, 0)) AS raw_avg FROM employee GROUP BY EXTRACT(MONTH FROM hire_date)) SELECT e.first_name, e.last_name, ma.m AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, ma.avg_in_group, ROUND(100.0 * (e.salary + COALESCE(e.bonus, 0) - ma.avg_in_group) / ma.avg_in_group, 1) AS pct_above_avg FROM employee e JOIN month_avg ma ON ma.m = EXTRACT(MONTH FROM e.hire_date) WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > ma.raw_avg ORDER BY hire_month, total_pay DESC",
    "hint": "`WITH month_avg AS (...)` CTE dan foydalanib Mock Q7 natijasini oling.",
    "tags": [
      "CTE",
      "MOCK_Q7_ALT"
    ],
    "solutions": [
      "WITH month_avg AS (SELECT EXTRACT(MONTH FROM hire_date) AS m, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_in_group, AVG(salary + COALESCE(bonus, 0)) AS raw_avg FROM employee GROUP BY EXTRACT(MONTH FROM hire_date)) SELECT e.first_name, e.last_name, ma.m AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, ma.avg_in_group, ROUND(100.0 * (e.salary + COALESCE(e.bonus, 0) - ma.avg_in_group) / ma.avg_in_group, 1) AS pct_above_avg FROM employee e JOIN month_avg ma ON ma.m = EXTRACT(MONTH FROM e.hire_date) WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > ma.raw_avg ORDER BY hire_month, total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `m` (`hire_month`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), `avg_in_group`, foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) qiymati `raw_avg` dan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WITH month_avg AS (...)` CTE dan foydalanib Mock Q7 natijasini oling.",
    "titleEn": "CTE (WITH) with correlated Subquery Muqobili",
    "titleRu": "CTE (WITH) с коррелированный Subquery Muqobili",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `m` (`hire_month`), total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), `avg_in_group`, percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than `raw_avg`. Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `m` (`hire_month`), общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), `avg_in_group`, процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше `raw_avg`. Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Korrelyatsiyali Subquery: Kechikish O'rtachasidan Kechikkan Reyslar",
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
    "titleEn": "correlated Subquery: delay average Kechikkan flights",
    "titleRu": "коррелированный Subquery: задержка среднее Kechikkan рейсы",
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
    "title": "Korrelyatsiyali Subquery: Xuddi Shu Lavozimda Undan Katta Maosh Yo'q (Eng Katta)",
    "story": "`NOT EXISTS` yordamida har bir `job_title` dagi eng ko'p maosh oluvchi xodimni (yoki tenglarni) toping!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, `first_name`, `last_name`, `salary`. Shart(lar): `employee` jadvalida birorta ham bog'liq yozuvi mavjud bo'lmagan. Natijani `salary` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.job_title, e.first_name, e.last_name, e.salary FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.job_title = e.job_title AND e2.salary > e.salary) ORDER BY e.salary DESC, e.last_name",
    "hint": "O'z lavozimida undan katta maosh (`e2.salary > e.salary`) mavjud bo'lmasa — demak u maksimum!",
    "tags": [
      "NOT_EXISTS",
      "TOP_IN_GROUP"
    ],
    "solutions": [
      "SELECT e.job_title, e.first_name, e.last_name, e.salary FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.job_title = e.job_title AND e2.salary > e.salary) ORDER BY e.salary DESC, e.last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, `first_name`, `last_name`, `salary`. Shart(lar): `employee` jadvalida birorta ham bog'liq yozuvi mavjud bo'lmagan. Natijani `salary` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "O'z lavozimida undan katta maosh (`e2.salary > e.salary`) mavjud bo'lmasa — demak u maksimum!",
    "titleEn": "correlated Subquery: the exact same job roles than it greater salary absent (most greater)",
    "titleRu": "коррелированный Subquery: тот же самый должности чем он больше зарплата нет (самый больше)",
    "taskEn": "From `employee`, output: `job_title`, `first_name`, `last_name`, `salary`. Filter conditions: no matching record exists in `employee`. Sort results by `salary` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `job_title`, `first_name`, `last_name`, `salary`. Условия отбора: нет ни одной связанной записи в `employee`. Отсортируйте результат по `salary` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Korrelyatsiyali Subquery: Xuddi Shu Bazadagi Eng Eski Xodim",
    "story": "`NOT EXISTS` orqali har bir `base_airport` da undan oldinroq (`e2.hire_date < e.hire_date`) yollangan odam yo'q bo'lgan xodimni toping.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, `first_name`, `last_name`, `hire_date`. Shart(lar): `employee` jadvalida birorta ham bog'liq yozuvi mavjud bo'lmagan. Natijani `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.base_airport, e.first_name, e.last_name, e.hire_date FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.base_airport = e.base_airport AND e2.hire_date < e.hire_date) ORDER BY e.base_airport",
    "hint": "`e2.hire_date < e.hire_date`.",
    "tags": [
      "NOT_EXISTS",
      "OLDEST_IN_GROUP"
    ],
    "solutions": [
      "SELECT e.base_airport, e.first_name, e.last_name, e.hire_date FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.base_airport = e.base_airport AND e2.hire_date < e.hire_date) ORDER BY e.base_airport"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, `first_name`, `last_name`, `hire_date`. Shart(lar): `employee` jadvalida birorta ham bog'liq yozuvi mavjud bo'lmagan. Natijani `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`e2.hire_date < e.hire_date`.",
    "titleEn": "correlated Subquery: the exact same base most old employees",
    "titleRu": "коррелированный Subquery: тот же самый база самый старый сотрудники",
    "taskEn": "From `employee`, output: `base_airport`, `first_name`, `last_name`, `hire_date`. Filter conditions: no matching record exists in `employee`. Sort results by `base_airport` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, `first_name`, `last_name`, `hire_date`. Условия отбора: нет ни одной связанной записи в `employee`. Отсортируйте результат по `base_airport` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q7 Tayyorgarlik #1: Oylik O'rtacha Maosh (Bonussiz) Taqqoslashi",
    "story": "Mock Q7 ning osonlashtirilgan varianti: faqat `salary` (bonus qo'shmasdan) oylik o'rtachadan katta xodimlar (`CEO` siz, lekin o'rtachada CEO bor).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary`, o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.salary, x.avg_in_group, ROUND(100.0 * (x.salary - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.salary DESC",
    "hint": "`FROM (...) x` ichida korrelyatsiyali `e2` va `e3` ishlating.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CORRELATED_SUBQUERY"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.salary, x.avg_in_group, ROUND(100.0 * (x.salary - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, `salary`, o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `salary` o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`FROM (...) x` ichida korrelyatsiyali `e2` va `e3` ishlating.",
    "titleEn": "Mock Q7 Prep #1: monthly average salary (bonus) comparison",
    "titleRu": "Mock Q7 Подготовка #1: месячный среднее зарплата (бонус) сравнение",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, `salary`, same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; `salary` is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, `salary`, среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; `salary` больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q7 Tayyorgarlik #2: O'rtachadan PAST Oylik Oladiganlar (Total Pay < Avg)",
    "story": "Endi aksi: jami to'lovi shu oyda kirganlar o'rtachasidan KAM bo'lgan xodimlar va necha foiz kamligi.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_below_avg`). Shart(lar): jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan kichik. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `pct_below_avg` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.avg_in_group - x.total_pay) / x.avg_in_group, 1) AS pct_below_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.salary + COALESCE(e.bonus, 0) < (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, pct_below_avg DESC",
    "hint": "`(x.avg_in_group - x.total_pay) / x.avg_in_group` orqali kamlik foizini toping.",
    "tags": [
      "MOCK_Q7_DRILL",
      "PERCENT"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.avg_in_group - x.total_pay) / x.avg_in_group, 1) AS pct_below_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.salary + COALESCE(e.bonus, 0) < (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, pct_below_avg DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_below_avg`). Shart(lar): jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan kichik. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `pct_below_avg` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`(x.avg_in_group - x.total_pay) / x.avg_in_group` orqali kamlik foizini toping.",
    "titleEn": "Mock Q7 Prep #2: average lower / low monthly retrieve (Total Pay < Avg)",
    "titleRu": "Mock Q7 Подготовка #2: среднее ниже месячный получить (Total Pay < Avg)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_below_avg`). Filter conditions: total compensation (`salary` plus `bonus`, 0 if missing) is less than its own group average. Sort results by `hire_month` (ascending), then `pct_below_avg` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_below_avg`). Условия отбора: общий доход (`salary` и `bonus`, если пусто — 0) меньше среднего по своей группе. Отсортируйте результат по `hire_month` (по возрастанию), затем по `pct_below_avg` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` ('CEO', 'DIRECTOR') lardan biri emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title NOT IN ('CEO', 'DIRECTOR') AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Tashqi `WHERE` da `NOT IN ('CEO', 'DIRECTOR')`, ichki `e2/e3` da esa filtr yo'q.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CEO_RULE"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title NOT IN ('CEO', 'DIRECTOR') AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` ('CEO', 'DIRECTOR') lardan biri emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Tashqi `WHERE` da `NOT IN ('CEO', 'DIRECTOR')`, ichki `e2/e3` da esa filtr yo'q.",
    "titleEn": "Mock Q7 Prep #3: Direktorlarni also outside Istisno do / make",
    "titleRu": "Mock Q7 Подготовка #3: Direktorlarni также снаружи Istisno сделайте",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not one of ('CEO', 'DIRECTOR'); total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не входит в ('CEO', 'DIRECTOR'); общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` bo'yicha yil choragi (1–4) (`hire_q`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_q` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_q, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1 AS hire_q, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE FLOOR((EXTRACT(MONTH FROM e2.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE FLOOR((EXTRACT(MONTH FROM e3.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1)) x ORDER BY x.hire_q, x.total_pay DESC",
    "hint": "`FLOOR((EXTRACT(MONTH FROM ...) - 1) / 3) + 1` chorak raqamini (1..4) beradi.",
    "tags": [
      "MOCK_Q7_DRILL",
      "FLOOR"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_q, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1 AS hire_q, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE FLOOR((EXTRACT(MONTH FROM e2.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE FLOOR((EXTRACT(MONTH FROM e3.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1)) x ORDER BY x.hire_q, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` bo'yicha yil choragi (1–4) (`hire_q`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_q` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`FLOOR((EXTRACT(MONTH FROM ...) - 1) / 3) + 1` chorak raqamini (1..4) beradi.",
    "titleEn": "Mock Q7 Prep #4: quarter (Quarter: 1..4) average higher / above",
    "titleRu": "Mock Q7 Подготовка #4: квартал (Quarter: 1..4) среднее выше",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, calendar quarter (1–4) of `hire_date` (`hire_q`), total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_q` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, календарный квартал (1–4) по `hire_date` (`hire_q`), общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_q` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q7 Tayyorgarlik #5: Kamida 20% Yuqori Oluvchilar (pct_above_avg > 20)",
    "story": "Mock Q7 natijasidan faqat oylik guruh o'rtachasidan kamida 20% ko'p oladiganlarni chiqaring!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!); foiz nisbati qiymati 20 dan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x WHERE 100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20 ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Tashqi `WHERE` da `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` tekshiring.",
    "tags": [
      "MOCK_Q7_DRILL",
      "PERCENT"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x WHERE 100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20 ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!); foiz nisbati qiymati 20 dan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Tashqi `WHERE` da `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` tekshiring.",
    "titleEn": "Mock Q7 Prep #5: at least 20% higher / above retrieve (pct_above_avg > 20)",
    "titleRu": "Mock Q7 Подготовка #5: не менее 20% выше получить (pct_above_avg > 20)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!); percentage ratio is greater than 20. Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!); процентное соотношение больше 20. Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q7 Tayyorgarlik #6: Guruhdagi Odamlar Soni (group_size) Bilan",
    "story": "Oylik o'rtacha yoniga shu oyda jami nechta odam (`group_size`) yollanganini ham chiqaring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), guruhdagi xodimlar soni (`group_size`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, x.group_size, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group, (SELECT COUNT(*) FROM employee e4 WHERE EXTRACT(MONTH FROM e4.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS group_size FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Ichki SELECT ga yana bitta korrelyatsiyali `COUNT(*)` qo'shing.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CORRELATED_SELECT"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, x.group_size, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group, (SELECT COUNT(*) FROM employee e4 WHERE EXTRACT(MONTH FROM e4.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS group_size FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), guruhdagi xodimlar soni (`group_size`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Ichki SELECT ga yana bitta korrelyatsiyali `COUNT(*)` qo'shing.",
    "titleEn": "Mock Q7 Prep #6: group Odamlar count (group_size) with",
    "titleRu": "Mock Q7 Подготовка #6: группа Odamlar количество (group_size) с",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), same-group member count (`group_size`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), число сотрудников в группе (`group_size`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `base_airport` qiymati 'LHR' ga teng; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.base_airport = 'LHR' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`AND e.base_airport = 'LHR'` ni tashqi `e` WHERE ga qo'ying.",
    "tags": [
      "MOCK_Q7_DRILL",
      "LHR"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.base_airport = 'LHR' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `base_airport` qiymati 'LHR' ga teng; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`AND e.base_airport = 'LHR'` ni tashqi `e` WHERE ga qo'ying.",
    "titleEn": "Mock Q7 Prep #7: LHR employees for monthly average comparison",
    "titleRu": "Mock Q7 Подготовка #7: LHR сотрудники для месячный среднее сравнение",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; `base_airport` equals 'LHR'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; `base_airport` равно 'LHR'; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `hire_date` oyi `6` dan kichik yoki teng; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND EXTRACT(MONTH FROM e.hire_date) <= 6 AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`AND EXTRACT(MONTH FROM e.hire_date) <= 6`.",
    "tags": [
      "MOCK_Q7_DRILL",
      "EXTRACT_MONTH"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND EXTRACT(MONTH FROM e.hire_date) <= 6 AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; `hire_date` oyi `6` dan kichik yoki teng; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`AND EXTRACT(MONTH FROM e.hire_date) <= 6`.",
    "titleEn": "Mock Q7 Prep #8: first half annual (1–6 month) included",
    "titleRu": "Mock Q7 Подготовка #8: первый половина годовой (1–6 месяц) входить",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; month of `hire_date` is less than or equal to 6; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; месяц `hire_date` меньше или равен 6; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q7 Tayyorgarlik #9: Ikki O'nlik Xonali Foiz (ROUND ..., 2)",
    "story": "O'rtachadan oshish foizini `ROUND(..., 2)` bilan 2 o'nlik xonada chiqaring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (2 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 2) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Tashqi `ROUND(..., 2)`.",
    "tags": [
      "MOCK_Q7_DRILL",
      "ROUND"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 2) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (2 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Tashqi `ROUND(..., 2)`.",
    "titleEn": "Mock Q7 Prep #9: two decimal decimal percent (ROUND ..., 2)",
    "titleRu": "Mock Q7 Подготовка #9: два десятичный значный процент (ROUND ..., 2)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 2 decimals) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 2 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `pct_above_avg` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY pct_above_avg DESC, x.last_name",
    "hint": "`ORDER BY pct_above_avg DESC, x.last_name`.",
    "tags": [
      "MOCK_Q7_DRILL",
      "ORDER_BY"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY pct_above_avg DESC, x.last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `pct_above_avg` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ORDER BY pct_above_avg DESC, x.last_name`.",
    "titleEn": "Mock Q7 Prep #10: Maxsus 'avg_in_group' instead of Unrounded AVG with percent",
    "titleRu": "Mock Q7 Подготовка #10: Maxsus 'avg_in_group' вместо Unrounded AVG с процент",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `pct_above_avg` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `pct_above_avg` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q7 Tayyorgarlik #11: Guruh Maksimumidan Foiz (MAX o'rniga AVG emas!)",
    "story": "Endi shu oyda yollanganlarning `AVG` si bilan emas, balki `MIN` i bilan solishtirib, minimaldan necha foiz yuqori ekanligini chiqaring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), sub-so'rov hisoblagan qiymat (`min_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_min`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) eng kichik qiymatga katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.min_in_group, ROUND(100.0 * (x.total_pay - x.min_in_group) / x.min_in_group, 1) AS pct_above_min FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(MIN(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS min_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT MIN(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`AVG` o'rniga `MIN` funksiyasini qo'llang.",
    "tags": [
      "MOCK_Q7_DRILL",
      "MIN"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.min_in_group, ROUND(100.0 * (x.total_pay - x.min_in_group) / x.min_in_group, 1) AS pct_above_min FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(MIN(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS min_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT MIN(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), sub-so'rov hisoblagan qiymat (`min_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_min`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) eng kichik qiymatga katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`AVG` o'rniga `MIN` funksiyasini qo'llang.",
    "titleEn": "Mock Q7 Prep #11: group Maksimumidan percent (MAX instead of AVG not!)",
    "titleRu": "Mock Q7 Подготовка #11: группа Maksimumidan процент (MAX вместо AVG не!)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), computed subquery metric (`min_in_group`), percentage (rounded to 1 decimal) (`pct_above_min`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) greater than the minimum. Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), вычисляемое значение подзапроса (`min_in_group`), процент (округлено до 1 знака) (`pct_above_min`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше минимального. Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `cost`, o'z guruhining o'rtacha qiymati (`avg_type_cost`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `cost` umumiy jadval o'rtachasidan katta. Natijani `pct_above_avg` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT x.event_id, x.event_type, x.cost, x.avg_type_cost, ROUND(100.0 * (x.cost - x.avg_type_cost) / x.avg_type_cost, 1) AS pct_above_avg FROM (SELECT m.event_id, m.event_type, m.cost, (SELECT ROUND(AVG(m2.cost), 2) FROM maintenance_event m2 WHERE m2.event_type = m.event_type) AS avg_type_cost FROM maintenance_event m WHERE m.cost > (SELECT AVG(m3.cost) FROM maintenance_event m3 WHERE m3.event_type = m.event_type)) x ORDER BY pct_above_avg DESC LIMIT 15",
    "hint": "Mock Q7 shablonini `maintenance_event` ga qo'llang.",
    "tags": [
      "MOCK_Q7_DRILL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT x.event_id, x.event_type, x.cost, x.avg_type_cost, ROUND(100.0 * (x.cost - x.avg_type_cost) / x.avg_type_cost, 1) AS pct_above_avg FROM (SELECT m.event_id, m.event_type, m.cost, (SELECT ROUND(AVG(m2.cost), 2) FROM maintenance_event m2 WHERE m2.event_type = m.event_type) AS avg_type_cost FROM maintenance_event m WHERE m.cost > (SELECT AVG(m3.cost) FROM maintenance_event m3 WHERE m3.event_type = m.event_type)) x ORDER BY pct_above_avg DESC LIMIT 15"
    ],
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `cost`, o'z guruhining o'rtacha qiymati (`avg_type_cost`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `cost` umumiy jadval o'rtachasidan katta. Natijani `pct_above_avg` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "Mock Q7 shablonini `maintenance_event` ga qo'llang.",
    "titleEn": "Mock Q7 Prep #12: maintenance events for Mock Q7 model",
    "titleRu": "Mock Q7 Подготовка #12: техобслуживание события для Mock Q7 модель",
    "taskEn": "From `maintenance_event`, output: `event_id`, `event_type`, `cost`, same-group average compensation (`avg_type_cost`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `cost` is greater than overall table average. Sort results by `pct_above_avg` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `event_type`, `cost`, среднее по своей группе (`avg_type_cost`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `cost` больше среднего по всей таблице. Отсортируйте результат по `pct_above_avg` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "title": "Mock Q7 Tayyorgarlik #13: Aeroportlar Kesimida Oylik Emas Baza O'rtachasi (CEO Siz Chiqarish, CEO Bilan Avg)",
    "story": "`e.job_title <> 'CEO'` sharti bilan o'z `base_airport` o'rtacha `total_pay` idan yuqori xodimlar (`LHR` da CEO `185k+60k` o'rtachani keskin oshiradi!).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.base_airport, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, e.base_airport, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE e2.base_airport = e.base_airport) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE e3.base_airport = e.base_airport)) x ORDER BY x.base_airport, x.total_pay DESC",
    "hint": "Mock Q7 dagi CEO qoidasini `base_airport` guruhlashida sinang.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CEO_RULE"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.base_airport, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, e.base_airport, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE e2.base_airport = e.base_airport) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE e3.base_airport = e.base_airport)) x ORDER BY x.base_airport, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Mock Q7 dagi CEO qoidasini `base_airport` guruhlashida sinang.",
    "titleEn": "Mock Q7 Prep #13: airports breakdown monthly not base average (CEO you display, CEO with Avg)",
    "titleRu": "Mock Q7 Подготовка #13: аэропорты разрез месячный не база среднее (CEO вы вывести, CEO с Avg)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `base_airport`, `job_title`, total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `base_airport` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `base_airport`, `job_title`, общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `base_airport` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q7 Tayyorgarlik #14: To'g'ridan-To'g'ri Derived Tablesiz Tekshirish (Faqat WHERE)",
    "story": "Mock Q7 ning 1-bosqichini (`FROM (...) x` siz) tekshiramiz: to'g'ri satrlar chiqyaptimi?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date)) ORDER BY hire_month, total_pay DESC",
    "hint": "Avval faqat filtrlovchi korrelyatsiyali `WHERE` qismini mukammal yozing.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CORRELATED_SUBQUERY"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date)) ORDER BY hire_month, total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta. Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Avval faqat filtrlovchi korrelyatsiyali `WHERE` qismini mukammal yozing.",
    "titleEn": "Mock Q7 Prep #14: To'g'ridan-To'g'ri Derived Tablesiz check (only WHERE)",
    "titleRu": "Mock Q7 Подготовка #14: To'g'ridan-To'g'ri Derived Tablesiz проверить (только WHERE)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average. Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе. Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`FROM (SELECT ... (SELECT AVG ... e2 ...) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND ...) x ORDER BY x.hire_month, x.total_pay DESC`!",
    "tags": [
      "MOCK_Q7_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date` dan oy raqami (`hire_month`), `job_title`, jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) (`total_pay`), o'z guruhining o'rtacha qiymati (`avg_in_group`), foiz ulushi (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas; jami to'lov (maosh va bo'sh bo'lsa 0 deb olingan bonus yig'indisi) o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!). Natijani `hire_month` bo'yicha o'sish, teng bo'lsa `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`FROM (SELECT ... (SELECT AVG ... e2 ...) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND ...) x ORDER BY x.hire_month, x.total_pay DESC`!",
    "titleEn": "Mock Q7 final Boss #15: official Mock Q7 Rehearsal",
    "titleRu": "Mock Q7 итоговый Boss #15: официальный Mock Q7 Rehearsal",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, month number of `hire_date` (`hire_month`), `job_title`, total compensation (`salary` plus `bonus`, 0 if missing) (`total_pay`), same-group average compensation (`avg_in_group`), percentage (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not equal to 'CEO'; total compensation (`salary` plus `bonus`, 0 if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!). Sort results by `hire_month` (ascending), then `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, номер месяца из `hire_date` (`hire_month`), `job_title`, общий доход (`salary` и `bonus`, если пусто — 0) (`total_pay`), среднее по своей группе (`avg_in_group`), процент (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не равно 'CEO'; общий доход (`salary` и `bonus`, если пусто — 0) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!). Отсортируйте результат по `hire_month` (по возрастанию), затем по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
