/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 7 (301–350)
 * Trilingual (UZ / RU / EN)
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
    "taskUz": "Maoshi kompaniya o'rtacha maoshidan katta bo'lgan xodimlarning `first_name`, `last_name`, `job_title`, `salary` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "Maoshi kompaniya o'rtacha maoshidan katta bo'lgan xodimlarning `first_name`, `last_name`, `job_title`, `salary` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`WHERE salary > (SELECT AVG(salary) FROM employee)` yozing.",
    "titleEn": "scalar Subquery: company average salary greater retrieve",
    "titleRu": "скалярный Subquery: компания среднее зарплата больше получить",
    "taskEn": "salary company average salary greater with / matching employees `first_name`, `last_name`, `job_title`, `salary` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "зарплата компания среднее зарплата больше с сотрудники `first_name`, `last_name`, `job_title`, `salary` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`origin_code = 'TAS'` va `distance_km > (SELECT AVG(distance_km) FROM route)` shartiga mos `destination_code`, `distance_km`, `base_fare` ustunlarini `distance_km DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT destination_code, distance_km, base_fare FROM route WHERE origin_code = 'TAS' AND distance_km > (SELECT AVG(distance_km) FROM route) ORDER BY distance_km DESC",
    "hint": "`AND distance_km > (SELECT AVG(distance_km) FROM route)`.",
    "tags": [
      "SCALAR_SUBQUERY",
      "ROUTE"
    ],
    "solutions": [
      "SELECT destination_code, distance_km, base_fare FROM route WHERE origin_code = 'TAS' AND distance_km > (SELECT AVG(distance_km) FROM route) ORDER BY distance_km DESC"
    ],
    "task": "`origin_code = 'TAS'` va `distance_km > (SELECT AVG(distance_km) FROM route)` shartiga mos `destination_code`, `distance_km`, `base_fare` ustunlarini `distance_km DESC` chiqaring.",
    "explanation": "`AND distance_km > (SELECT AVG(distance_km) FROM route)`.",
    "titleEn": "scalar Subquery: most expensive routes",
    "titleRu": "скалярный Subquery: самый дорогой маршруты",
    "taskEn": "`origin_code = 'TAS'` and `distance_km > (SELECT AVG(distance_km) FROM route)` condition matching `destination_code`, `distance_km`, `base_fare` columns `distance_km DESC` display. 📋 **Source Table(s):** `route`",
    "taskRu": "`origin_code = 'TAS'` и `distance_km > (SELECT AVG(distance_km) FROM route)` условие подходящий `destination_code`, `distance_km`, `base_fare` столбцы `distance_km DESC` вывести. 📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`aircraft_id IN (SELECT DISTINCT aircraft_id FROM flight WHERE scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11' AND aircraft_id IS NOT NULL)` shartida samolyotlarning `registration`, `type_code`, `home_base` ustunlarini `registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, flight`",
    "expectedSql": "SELECT registration, type_code, home_base FROM aircraft WHERE aircraft_id IN (SELECT DISTINCT aircraft_id FROM flight WHERE scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11' AND aircraft_id IS NOT NULL) ORDER BY registration",
    "hint": "`IN (SELECT ...)` ichida `IS NOT NULL` qo'yish yaxshi odat.",
    "tags": [
      "IN_SUBQUERY",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base FROM aircraft WHERE aircraft_id IN (SELECT DISTINCT aircraft_id FROM flight WHERE scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11' AND aircraft_id IS NOT NULL) ORDER BY registration"
    ],
    "task": "`aircraft_id IN (SELECT DISTINCT aircraft_id FROM flight WHERE scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11' AND aircraft_id IS NOT NULL)` shartida samolyotlarning `registration`, `type_code`, `home_base` ustunlarini `registration` bo'yicha chiqaring.",
    "explanation": "`IN (SELECT ...)` ichida `IS NOT NULL` qo'yish yaxshi odat.",
    "titleEn": "IN Subquery: most last flights do / make aircraft",
    "titleRu": "IN Subquery: самый последний рейсы сделайте самолёты",
    "taskEn": "`aircraft_id IN (SELECT DISTINCT aircraft_id FROM flight WHERE scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11' AND aircraft_id IS NOT NULL)` condition aircraft `registration`, `type_code`, `home_base` columns `registration` ordered by it. 📋 **Source Table(s):** `aircraft, flight`",
    "taskRu": "`aircraft_id IN (SELECT DISTINCT aircraft_id FROM flight WHERE scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11' AND aircraft_id IS NOT NULL)` условие самолёты `registration`, `type_code`, `home_base` столбцы `registration` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft, flight`",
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
    "taskUz": "Hech qanday ta'mirlash ishida qatnashmagan `ENGINEER` yoki `MANAGER` xodimlarini `emp_id NOT IN (SELECT engineer_id FROM maintenance_event WHERE engineer_id IS NOT NULL)` yordamida toping (`first_name`, `last_name`, `job_title`).\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event`",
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
    "task": "Hech qanday ta'mirlash ishida qatnashmagan `ENGINEER` yoki `MANAGER` xodimlarini `emp_id NOT IN (SELECT engineer_id FROM maintenance_event WHERE engineer_id IS NOT NULL)` yordamida toping (`first_name`, `last_name`, `job_title`).",
    "explanation": "Ichki so'rovda `WHERE engineer_id IS NOT NULL` ni unutmang!",
    "titleEn": "NOT IN trap: NULL value Sababli empty output!",
    "titleRu": "NOT IN ловушка: NULL значение Sababli пустой выйти!",
    "taskEn": "no / none maintenance work containing `ENGINEER` or `MANAGER` employees `emp_id NOT IN (SELECT engineer_id FROM maintenance_event WHERE engineer_id IS NOT NULL)` using find (`first_name`, `last_name`, `job_title`). 📋 **Source Table(s):** `employee, maintenance_event`",
    "taskRu": "никаких техобслуживание работа содержащий `ENGINEER` или `MANAGER` сотрудники `emp_id NOT IN (SELECT engineer_id FROM maintenance_event WHERE engineer_id IS NOT NULL)` с помощью найти (`first_name`, `last_name`, `job_title`). 📋 **Исходные таблицы:** `employee, maintenance_event`",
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
    "taskUz": "`EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')` shartiga mos `aircraft_type t` larning `t.type_code`, `t.model` ustunlarini `t.type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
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
    "task": "`EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')` shartiga mos `aircraft_type t` larning `t.type_code`, `t.model` ustunlarini `t.type_code` bo'yicha chiqaring.",
    "explanation": "`WHERE EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')`.",
    "titleEn": "EXISTS Subquery: aircraft present type",
    "titleRu": "EXISTS Subquery: самолёты есть тип",
    "taskEn": "`EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')` condition matching `aircraft_type t` `t.type_code`, `t.model` columns `t.type_code` ordered by it. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "`EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')` условие подходящий `aircraft_type t` `t.type_code`, `t.model` столбцы `t.type_code` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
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
    "taskUz": "`NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)` shartida `t.type_code`, `t.manufacturer`, `t.model` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model FROM aircraft_type t WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)",
    "hint": "`WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)`.",
    "tags": [
      "NOT_EXISTS",
      "ANTI_JOIN"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model FROM aircraft_type t WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)"
    ],
    "task": "`NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)` shartida `t.type_code`, `t.manufacturer`, `t.model` ustunlarini chiqaring.",
    "explanation": "`WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)`.",
    "titleEn": "NOT EXISTS: fleet existing without aircraft type",
    "titleRu": "NOT EXISTS: флот существующий без самолёты тип",
    "taskEn": "`NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)` condition `t.type_code`, `t.manufacturer`, `t.model` columns display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "`NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)` условие `t.type_code`, `t.manufacturer`, `t.model` столбцы вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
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
    "taskUz": "`a.status = 'ACTIVE'` bo'lib, `NOT EXISTS (SELECT 1 FROM maintenance_event m WHERE m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK')` bo'lgan samolyotlarning `a.registration`, `a.type_code`, `a.home_base` ustunlarini `a.registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event`",
    "expectedSql": "SELECT a.registration, a.type_code, a.home_base FROM aircraft a WHERE a.status = 'ACTIVE' AND NOT EXISTS (SELECT 1 FROM maintenance_event m WHERE m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK') ORDER BY a.registration",
    "hint": "`NOT EXISTS` ichida `m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK'`.",
    "tags": [
      "NOT_EXISTS",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, a.type_code, a.home_base FROM aircraft a WHERE a.status = 'ACTIVE' AND NOT EXISTS (SELECT 1 FROM maintenance_event m WHERE m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK') ORDER BY a.registration"
    ],
    "task": "`a.status = 'ACTIVE'` bo'lib, `NOT EXISTS (SELECT 1 FROM maintenance_event m WHERE m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK')` bo'lgan samolyotlarning `a.registration`, `a.type_code`, `a.home_base` ustunlarini `a.registration` bo'yicha chiqaring.",
    "explanation": "`NOT EXISTS` ichida `m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK'`.",
    "titleEn": "NOT EXISTS: C-CHECK inspect active aircraft",
    "titleRu": "NOT EXISTS: C-CHECK просмотреть активный самолёты",
    "taskEn": "`a.status = 'ACTIVE'` being, `NOT EXISTS (SELECT 1 FROM maintenance_event m WHERE m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK')` with / matching aircraft `a.registration`, `a.type_code`, `a.home_base` columns `a.registration` ordered by it. 📋 **Source Table(s):** `aircraft, maintenance_event`",
    "taskRu": "`a.status = 'ACTIVE'` будучи, `NOT EXISTS (SELECT 1 FROM maintenance_event m WHERE m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK')` с самолёты `a.registration`, `a.type_code`, `a.home_base` столбцы `a.registration` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft, maintenance_event`",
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
    "taskUz": "`job_title = 'DIRECTOR'` lar uchun `first_name`, `last_name`, `salary`, `ROUND(salary - (SELECT AVG(salary) FROM employee), 2) AS diff_from_avg` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, salary, ROUND(salary - (SELECT AVG(salary) FROM employee), 2) AS diff_from_avg FROM employee WHERE job_title = 'DIRECTOR' ORDER BY salary DESC",
    "hint": "`SELECT` ichida skalyar `(SELECT AVG(salary) FROM employee)` yozing.",
    "tags": [
      "SCALAR_SUBQUERY",
      "SELECT_EXPR"
    ],
    "solutions": [
      "SELECT first_name, last_name, salary, ROUND(salary - (SELECT AVG(salary) FROM employee), 2) AS diff_from_avg FROM employee WHERE job_title = 'DIRECTOR' ORDER BY salary DESC"
    ],
    "task": "`job_title = 'DIRECTOR'` lar uchun `first_name`, `last_name`, `salary`, `ROUND(salary - (SELECT AVG(salary) FROM employee), 2) AS diff_from_avg` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`SELECT` ichida skalyar `(SELECT AVG(salary) FROM employee)` yozing.",
    "titleEn": "scalar Subquery + Arimetika: average Qancha many?",
    "titleRu": "скалярный Subquery + Arimetika: среднее Qancha много?",
    "taskEn": "`job_title = 'DIRECTOR'` for `first_name`, `last_name`, `salary`, `ROUND(salary - (SELECT AVG(salary) FROM employee), 2) AS diff_from_avg` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'DIRECTOR'` для `first_name`, `last_name`, `salary`, `ROUND(salary - (SELECT AVG(salary) FROM employee), 2) AS diff_from_avg` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Maoshi barcha `CABIN CREW` xodimlaridan yuqori bo'lgan `ANALYST` va `DISPATCHER` larning `last_name`, `job_title`, `salary` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "Maoshi barcha `CABIN CREW` xodimlaridan yuqori bo'lgan `ANALYST` va `DISPATCHER` larning `last_name`, `job_title`, `salary` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`salary > ALL (SELECT salary FROM employee WHERE job_title = 'CABIN CREW')`.",
    "titleEn": "ALL operator: all CABIN CREW many retrieve ANALYST",
    "titleRu": "ALL оператор: все CABIN CREW много получить ANALYST",
    "taskEn": "salary all `CABIN CREW` employees higher / above with / matching `ANALYST` and `DISPATCHER` `last_name`, `job_title`, `salary` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "зарплата все `CABIN CREW` сотрудники выше с `ANALYST` и `DISPATCHER` `last_name`, `job_title`, `salary` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`job_title = 'CAPTAIN' AND salary > ANY (SELECT salary FROM employee WHERE job_title = 'MANAGER')` shartiga mos kapitanlarning `last_name`, `salary` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`job_title = 'CAPTAIN' AND salary > ANY (SELECT salary FROM employee WHERE job_title = 'MANAGER')` shartiga mos kapitanlarning `last_name`, `salary` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`> ANY (...)` kamida bittasidan kattaligini tekshiradi.",
    "titleEn": "ANY operator: at least one MANAGER from many retrieve",
    "titleRu": "ANY оператор: не менее один MANAGER из много получить",
    "taskEn": "`job_title = 'CAPTAIN' AND salary > ANY (SELECT salary FROM employee WHERE job_title = 'MANAGER')` condition matching captains `last_name`, `salary` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'CAPTAIN' AND salary > ANY (SELECT salary FROM employee WHERE job_title = 'MANAGER')` условие подходящий капитаны `last_name`, `salary` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "title": "Xodim Bo'lgan Nomzodlar (EXISTS)",
    "story": "`job_applicant` jadvalidan haqiqatan ham ishga qabul qilingan (`employee` da ismi-familiyasi bor) nomzodlarni toping.",
    "taskUz": "`EXISTS (SELECT 1 FROM employee e WHERE e.first_name = ja.first_name AND e.last_name = ja.last_name)` shartida `ja.first_name`, `ja.last_name`, `ja.job_title` ustunlarini `ja.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "expectedSql": "SELECT ja.first_name, ja.last_name, ja.job_title FROM job_applicant ja WHERE EXISTS (SELECT 1 FROM employee e WHERE e.first_name = ja.first_name AND e.last_name = ja.last_name) ORDER BY ja.last_name",
    "hint": "`WHERE EXISTS (...)` orqali `first_name` va `last_name` ni solishtiring.",
    "tags": [
      "EXISTS",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT ja.first_name, ja.last_name, ja.job_title FROM job_applicant ja WHERE EXISTS (SELECT 1 FROM employee e WHERE e.first_name = ja.first_name AND e.last_name = ja.last_name) ORDER BY ja.last_name"
    ],
    "task": "`EXISTS (SELECT 1 FROM employee e WHERE e.first_name = ja.first_name AND e.last_name = ja.last_name)` shartida `ja.first_name`, `ja.last_name`, `ja.job_title` ustunlarini `ja.last_name` bo'yicha chiqaring.",
    "explanation": "`WHERE EXISTS (...)` orqali `first_name` va `last_name` ni solishtiring.",
    "titleEn": "employees with / matching applicants (EXISTS)",
    "titleRu": "сотрудники с кандидаты (EXISTS)",
    "taskEn": "`EXISTS (SELECT 1 FROM employee e WHERE e.first_name = ja.first_name AND e.last_name = ja.last_name)` condition `ja.first_name`, `ja.last_name`, `ja.job_title` columns `ja.last_name` ordered by it. 📋 **Source Table(s):** `job_applicant, employee`",
    "taskRu": "`EXISTS (SELECT 1 FROM employee e WHERE e.first_name = ja.first_name AND e.last_name = ja.last_name)` условие `ja.first_name`, `ja.last_name`, `ja.job_title` столбцы `ja.last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `job_applicant, employee`",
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
    "taskUz": "`aircraft_type t` dan `t.type_code`, `t.model`, `(SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code) AS total_ac` ustunlarini `total_ac DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, (SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code) AS total_ac FROM aircraft_type t ORDER BY total_ac DESC, t.type_code",
    "hint": "`SELECT` ro'yxatida korrelyatsiyali `(SELECT COUNT(*) ...)` yozing.",
    "tags": [
      "CORRELATED_SELECT",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, (SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code) AS total_ac FROM aircraft_type t ORDER BY total_ac DESC, t.type_code"
    ],
    "task": "`aircraft_type t` dan `t.type_code`, `t.model`, `(SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code) AS total_ac` ustunlarini `total_ac DESC, t.type_code` chiqaring.",
    "explanation": "`SELECT` ro'yxatida korrelyatsiyali `(SELECT COUNT(*) ...)` yozing.",
    "titleEn": "SELECT inside scalar Subquery: group count",
    "titleRu": "SELECT внутри скалярный Subquery: группа количество",
    "taskEn": "from `aircraft_type t` `t.type_code`, `t.model`, `(SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code) AS total_ac` columns `total_ac DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "из `aircraft_type t` `t.type_code`, `t.model`, `(SELECT COUNT(*) FROM aircraft a WHERE a.type_code = t.type_code) AS total_ac` столбцы `total_ac DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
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
    "taskUz": "`event_type = 'AOG' AND cost > (SELECT AVG(cost) FROM maintenance_event WHERE event_type = 'AOG')` shartida `event_id`, `aircraft_id`, `event_date`, `cost` ustunlarini `cost DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, aircraft_id, event_date, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > (SELECT AVG(cost) FROM maintenance_event WHERE event_type = 'AOG') ORDER BY cost DESC LIMIT 15",
    "hint": "Ichki so'rovda ham `WHERE event_type = 'AOG'` ni unutmang.",
    "tags": [
      "SCALAR_SUBQUERY",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, aircraft_id, event_date, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > (SELECT AVG(cost) FROM maintenance_event WHERE event_type = 'AOG') ORDER BY cost DESC LIMIT 15"
    ],
    "task": "`event_type = 'AOG' AND cost > (SELECT AVG(cost) FROM maintenance_event WHERE event_type = 'AOG')` shartida `event_id`, `aircraft_id`, `event_date`, `cost` ustunlarini `cost DESC LIMIT 15` chiqaring.",
    "explanation": "Ichki so'rovda ham `WHERE event_type = 'AOG'` ni unutmang.",
    "titleEn": "most expensive AOG events (average higher / above)",
    "titleRu": "самый дорогой AOG события (среднее выше)",
    "taskEn": "`event_type = 'AOG' AND cost > (SELECT AVG(cost) FROM maintenance_event WHERE event_type = 'AOG')` condition `event_id`, `aircraft_id`, `event_date`, `cost` columns `cost DESC LIMIT 15` display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`event_type = 'AOG' AND cost > (SELECT AVG(cost) FROM maintenance_event WHERE event_type = 'AOG')` условие `event_id`, `aircraft_id`, `event_date`, `cost` столбцы `cost DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "Ichki so'rovda `first_name`, `last_name`, `salary + COALESCE(bonus, 0) AS total_pay` hisoblang; tashqi so'rovda `WHERE x.total_pay > 100000` ni `x.total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.total_pay FROM (SELECT first_name, last_name, salary + COALESCE(bonus, 0) AS total_pay FROM employee) x WHERE x.total_pay > 100000 ORDER BY x.total_pay DESC",
    "hint": "`FROM (SELECT ...) x` deb nomlang va `WHERE x.total_pay > 100000` bering.",
    "tags": [
      "DERIVED_TABLE",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.total_pay FROM (SELECT first_name, last_name, salary + COALESCE(bonus, 0) AS total_pay FROM employee) x WHERE x.total_pay > 100000 ORDER BY x.total_pay DESC"
    ],
    "task": "Ichki so'rovda `first_name`, `last_name`, `salary + COALESCE(bonus, 0) AS total_pay` hisoblang; tashqi so'rovda `WHERE x.total_pay > 100000` ni `x.total_pay DESC` chiqaring.",
    "explanation": "`FROM (SELECT ...) x` deb nomlang va `WHERE x.total_pay > 100000` bering.",
    "titleEn": "Derived Table basics (FROM (SELECT ...) x)",
    "titleRu": "Derived Table основы (FROM (SELECT ...) x)",
    "taskEn": "inner query `first_name`, `last_name`, `salary + COALESCE(bonus, 0) AS total_pay` calculate; outer query `WHERE x.total_pay > 100000` `x.total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "внутренний запрос `first_name`, `last_name`, `salary + COALESCE(bonus, 0) AS total_pay` вычислить; внешний запрос `WHERE x.total_pay > 100000` `x.total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`EXTRACT(YEAR FROM delivery_date) = (SELECT MAX(EXTRACT(YEAR FROM delivery_date)) FROM aircraft)` bo'lgan samolyotlarning `registration`, `type_code`, `delivery_date` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date FROM aircraft WHERE EXTRACT(YEAR FROM delivery_date) = (SELECT MAX(EXTRACT(YEAR FROM delivery_date)) FROM aircraft)",
    "hint": "Ichki so'rovda `MAX(EXTRACT(YEAR FROM delivery_date))` oling.",
    "tags": [
      "SCALAR_SUBQUERY",
      "EXTRACT"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date FROM aircraft WHERE EXTRACT(YEAR FROM delivery_date) = (SELECT MAX(EXTRACT(YEAR FROM delivery_date)) FROM aircraft)"
    ],
    "task": "`EXTRACT(YEAR FROM delivery_date) = (SELECT MAX(EXTRACT(YEAR FROM delivery_date)) FROM aircraft)` bo'lgan samolyotlarning `registration`, `type_code`, `delivery_date` ustunlarini chiqaring.",
    "explanation": "Ichki so'rovda `MAX(EXTRACT(YEAR FROM delivery_date))` oling.",
    "titleEn": "most old aircraft with a / one same year Olinganlar",
    "titleRu": "самый старый самолёты с один одинаковый год Olinganlar",
    "taskEn": "`EXTRACT(YEAR FROM delivery_date) = (SELECT MAX(EXTRACT(YEAR FROM delivery_date)) FROM aircraft)` with / matching aircraft `registration`, `type_code`, `delivery_date` columns display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`EXTRACT(YEAR FROM delivery_date) = (SELECT MAX(EXTRACT(YEAR FROM delivery_date)) FROM aircraft)` с самолёты `registration`, `type_code`, `delivery_date` столбцы вывести. 📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title)` bo'lgan xodimlarning `e.first_name`, `e.last_name`, `e.job_title`, `e.salary` ustunlarini `e.job_title, e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, e.job_title, e.salary FROM employee e WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title) ORDER BY e.job_title, e.salary DESC",
    "hint": "Ichki so'rov `WHERE e2.job_title = e.job_title` orqali korrelyatsiyalanadi.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, e.job_title, e.salary FROM employee e WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title) ORDER BY e.job_title, e.salary DESC"
    ],
    "task": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title)` bo'lgan xodimlarning `e.first_name`, `e.last_name`, `e.job_title`, `e.salary` ustunlarini `e.job_title, e.salary DESC` chiqaring.",
    "explanation": "Ichki so'rov `WHERE e2.job_title = e.job_title` orqali korrelyatsiyalanadi.",
    "titleEn": "correlated Subquery #1: own job roles average many retrieve",
    "titleRu": "коррелированный Subquery #1: свой должности среднее много получить",
    "taskEn": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title)` with / matching employees `e.first_name`, `e.last_name`, `e.job_title`, `e.salary` columns `e.job_title, e.salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title)` с сотрудники `e.first_name`, `e.last_name`, `e.job_title`, `e.salary` столбцы `e.job_title, e.salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.base_airport = e.base_airport)` shartida `e.last_name`, `e.base_airport`, `e.job_title`, `e.salary` ustunlarini `e.base_airport, e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.last_name, e.base_airport, e.job_title, e.salary FROM employee e WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.base_airport = e.base_airport) ORDER BY e.base_airport, e.salary DESC",
    "hint": "`WHERE e2.base_airport = e.base_airport`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "BASE_AIRPORT"
    ],
    "solutions": [
      "SELECT e.last_name, e.base_airport, e.job_title, e.salary FROM employee e WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.base_airport = e.base_airport) ORDER BY e.base_airport, e.salary DESC"
    ],
    "task": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.base_airport = e.base_airport)` shartida `e.last_name`, `e.base_airport`, `e.job_title`, `e.salary` ustunlarini `e.base_airport, e.salary DESC` chiqaring.",
    "explanation": "`WHERE e2.base_airport = e.base_airport`.",
    "titleEn": "correlated Subquery #2: own base (base_airport) average higher / above",
    "titleRu": "коррелированный Subquery #2: свой база (base_airport) среднее выше",
    "taskEn": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.base_airport = e.base_airport)` condition `e.last_name`, `e.base_airport`, `e.job_title`, `e.salary` columns `e.base_airport, e.salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.base_airport = e.base_airport)` условие `e.last_name`, `e.base_airport`, `e.job_title`, `e.salary` столбцы `e.base_airport, e.salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`e.manager_id IS NOT NULL AND e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.manager_id = e.manager_id)` bo'yicha `e.last_name`, `e.manager_id`, `e.salary` ustunlarini `e.manager_id, e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.last_name, e.manager_id, e.salary FROM employee e WHERE e.manager_id IS NOT NULL AND e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.manager_id = e.manager_id) ORDER BY e.manager_id, e.salary DESC",
    "hint": "`e2.manager_id = e.manager_id`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "MANAGER"
    ],
    "solutions": [
      "SELECT e.last_name, e.manager_id, e.salary FROM employee e WHERE e.manager_id IS NOT NULL AND e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.manager_id = e.manager_id) ORDER BY e.manager_id, e.salary DESC"
    ],
    "task": "`e.manager_id IS NOT NULL AND e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.manager_id = e.manager_id)` bo'yicha `e.last_name`, `e.manager_id`, `e.salary` ustunlarini `e.manager_id, e.salary DESC` chiqaring.",
    "explanation": "`e2.manager_id = e.manager_id`.",
    "titleEn": "correlated Subquery #3: own managers team average higher / above",
    "titleRu": "коррелированный Subquery #3: свой менеджеры команда среднее выше",
    "taskEn": "`e.manager_id IS NOT NULL AND e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.manager_id = e.manager_id)` by `e.last_name`, `e.manager_id`, `e.salary` columns `e.manager_id, e.salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`e.manager_id IS NOT NULL AND e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.manager_id = e.manager_id)` по `e.last_name`, `e.manager_id`, `e.salary` столбцы `e.manager_id, e.salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "title": "Korrelyatsiyali Subquery #4: Shu Oyda (EXTRACT MONTH) Yollanganlar O'rtachasi",
    "story": "Mock Q7 ning o'zagi: yili qat'i nazar, bir xil kalendar oyda (`EXTRACT(MONTH FROM ...)`) yollanganlarning o'rtachasi!",
    "taskUz": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date))` shartida `e.first_name`, `e.last_name`, `EXTRACT(MONTH FROM e.hire_date) AS hire_month`, `e.salary` ustunlarini `hire_month, e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date))` shartida `e.first_name`, `e.last_name`, `EXTRACT(MONTH FROM e.hire_date) AS hire_month`, `e.salary` ustunlarini `hire_month, e.salary DESC` chiqaring.",
    "explanation": "`EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)`.",
    "titleEn": "correlated Subquery #4: this / same month (EXTRACT MONTH) Yollanganlar average",
    "titleRu": "коррелированный Subquery #4: тот же месяц (EXTRACT MONTH) Yollanganlar среднее",
    "taskEn": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date))` condition `e.first_name`, `e.last_name`, `EXTRACT(MONTH FROM e.hire_date) AS hire_month`, `e.salary` columns `hire_month, e.salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date))` условие `e.first_name`, `e.last_name`, `EXTRACT(MONTH FROM e.hire_date) AS hire_month`, `e.salary` столбцы `hire_month, e.salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee e` dan `e.last_name`, `e.job_title`, `e.salary`, `(SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE e2.job_title = e.job_title) AS role_avg` ustunlarini `WHERE e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE e3.job_title = e.job_title)` sharti bilan `e.job_title, e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.last_name, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE e2.job_title = e.job_title) AS role_avg FROM employee e WHERE e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE e3.job_title = e.job_title) ORDER BY e.job_title, e.salary DESC",
    "hint": "`SELECT` dagi va `WHERE` dagi korrelyatsiyali subquery larni ikki xil alias (`e2`, `e3`) bilan yozing.",
    "tags": [
      "CORRELATED_SELECT",
      "MOCK_Q7"
    ],
    "solutions": [
      "SELECT e.last_name, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE e2.job_title = e.job_title) AS role_avg FROM employee e WHERE e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE e3.job_title = e.job_title) ORDER BY e.job_title, e.salary DESC"
    ],
    "task": "`employee e` dan `e.last_name`, `e.job_title`, `e.salary`, `(SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE e2.job_title = e.job_title) AS role_avg` ustunlarini `WHERE e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE e3.job_title = e.job_title)` sharti bilan `e.job_title, e.salary DESC` chiqaring.",
    "explanation": "`SELECT` dagi va `WHERE` dagi korrelyatsiyali subquery larni ikki xil alias (`e2`, `e3`) bilan yozing.",
    "titleEn": "correlated Subquery #5: SELECT inside group average show",
    "titleRu": "коррелированный Subquery #5: SELECT внутри группа среднее показать",
    "taskEn": "from `employee e` `e.last_name`, `e.job_title`, `e.salary`, `(SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE e2.job_title = e.job_title) AS role_avg` columns `WHERE e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE e3.job_title = e.job_title)` condition with `e.job_title, e.salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "из `employee e` `e.last_name`, `e.job_title`, `e.salary`, `(SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE e2.job_title = e.job_title) AS role_avg` столбцы `WHERE e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE e3.job_title = e.job_title)` условие с `e.job_title, e.salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Derived table `FROM (...) x` yordamida har bir xodimning `total_pay` (`salary + COALESCE(bonus, 0)`) i o'z `base_airport` guruhi o'rtachasidan (`avg_in_group`) katta bo'lsa: `x.first_name`, `x.last_name`, `x.base_airport`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` ustunlarini `x.base_airport, x.total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "Derived table `FROM (...) x` yordamida har bir xodimning `total_pay` (`salary + COALESCE(bonus, 0)`) i o'z `base_airport` guruhi o'rtachasidan (`avg_in_group`) katta bo'lsa: `x.first_name`, `x.last_name`, `x.base_airport`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` ustunlarini `x.base_airport, x.total_pay DESC` chiqaring.",
    "explanation": "Mock Q7 strukturasida guruhlash sharti sifatida `base_airport` ni oling.",
    "titleEn": "correlated Subquery #6: own base by average Total Pay and %",
    "titleRu": "коррелированный Subquery #6: свой база по среднее Total Pay и %",
    "taskEn": "Derived table `FROM (...) x` using each employees `total_pay` (`salary + COALESCE(bonus, 0)`) i own `base_airport` group average (`avg_in_group`) greater if: `x.first_name`, `x.last_name`, `x.base_airport`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` columns `x.base_airport, x.total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "Derived table `FROM (...) x` с помощью для каждого сотрудники `total_pay` (`salary + COALESCE(bonus, 0)`) i свой `base_airport` группа среднее (`avg_in_group`) больше если: `x.first_name`, `x.last_name`, `x.base_airport`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` столбцы `x.base_airport, x.total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`job_title <> 'CEO'` bo'lib, lekin maoshi `CEO` ni ham o'z ichiga olgan `base_airport` o'rtachasidan katta xodimlarning `e.first_name`, `e.last_name`, `e.base_airport`, `e.salary` ustunlarini `e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`job_title <> 'CEO'` bo'lib, lekin maoshi `CEO` ni ham o'z ichiga olgan `base_airport` o'rtachasidan katta xodimlarning `e.first_name`, `e.last_name`, `e.base_airport`, `e.salary` ustunlarini `e.salary DESC` chiqaring.",
    "explanation": "`e2` da `job_title <> 'CEO'` yozmang!",
    "titleEn": "CEO rule: outside display ignores, inside Qoldirish!",
    "titleRu": "CEO правило: снаружи вывести пропускает, внутри Qoldirish!",
    "taskEn": "`job_title <> 'CEO'` being, but salary `CEO` also own into retrieve `base_airport` average greater employees `e.first_name`, `e.last_name`, `e.base_airport`, `e.salary` columns `e.salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title <> 'CEO'` будучи, но зарплата `CEO` также свой внутрь получить `base_airport` среднее больше сотрудники `e.first_name`, `e.last_name`, `e.base_airport`, `e.salary` столбцы `e.salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`m.cost > 1.3 * (SELECT AVG(m2.cost) FROM maintenance_event m2 WHERE m2.event_type = m.event_type)` shartida `m.event_id`, `m.event_type`, `m.cost` ustunlarini `m.cost DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT m.event_id, m.event_type, m.cost FROM maintenance_event m WHERE m.cost > 1.3 * (SELECT AVG(m2.cost) FROM maintenance_event m2 WHERE m2.event_type = m.event_type) ORDER BY m.cost DESC LIMIT 15",
    "hint": "`1.3 * (SELECT AVG(m2.cost) ...)`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT m.event_id, m.event_type, m.cost FROM maintenance_event m WHERE m.cost > 1.3 * (SELECT AVG(m2.cost) FROM maintenance_event m2 WHERE m2.event_type = m.event_type) ORDER BY m.cost DESC LIMIT 15"
    ],
    "task": "`m.cost > 1.3 * (SELECT AVG(m2.cost) FROM maintenance_event m2 WHERE m2.event_type = m.event_type)` shartida `m.event_id`, `m.event_type`, `m.cost` ustunlarini `m.cost DESC LIMIT 15` chiqaring.",
    "explanation": "`1.3 * (SELECT AVG(m2.cost) ...)`.",
    "titleEn": "correlated Subquery: maintenance type average expensive events",
    "titleRu": "коррелированный Subquery: техобслуживание тип среднее дорогой события",
    "taskEn": "`m.cost > 1.3 * (SELECT AVG(m2.cost) FROM maintenance_event m2 WHERE m2.event_type = m.event_type)` condition `m.event_id`, `m.event_type`, `m.cost` columns `m.cost DESC LIMIT 15` display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`m.cost > 1.3 * (SELECT AVG(m2.cost) FROM maintenance_event m2 WHERE m2.event_type = m.event_type)` условие `m.event_id`, `m.event_type`, `m.cost` столбцы `m.cost DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`r.origin_code IN ('TAS', 'MAN') AND r.distance_km > (SELECT AVG(r2.distance_km) FROM route r2 WHERE r2.origin_code = r.origin_code)` shartida `r.origin_code`, `r.destination_code`, `r.distance_km` ustunlarini `r.origin_code, r.distance_km DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT r.origin_code, r.destination_code, r.distance_km FROM route r WHERE r.origin_code IN ('TAS', 'MAN') AND r.distance_km > (SELECT AVG(r2.distance_km) FROM route r2 WHERE r2.origin_code = r.origin_code) ORDER BY r.origin_code, r.distance_km DESC",
    "hint": "`WHERE r2.origin_code = r.origin_code`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "ROUTE"
    ],
    "solutions": [
      "SELECT r.origin_code, r.destination_code, r.distance_km FROM route r WHERE r.origin_code IN ('TAS', 'MAN') AND r.distance_km > (SELECT AVG(r2.distance_km) FROM route r2 WHERE r2.origin_code = r.origin_code) ORDER BY r.origin_code, r.distance_km DESC"
    ],
    "task": "`r.origin_code IN ('TAS', 'MAN') AND r.distance_km > (SELECT AVG(r2.distance_km) FROM route r2 WHERE r2.origin_code = r.origin_code)` shartida `r.origin_code`, `r.destination_code`, `r.distance_km` ustunlarini `r.origin_code, r.distance_km DESC` chiqaring.",
    "explanation": "`WHERE r2.origin_code = r.origin_code`.",
    "titleEn": "correlated Subquery: hub routes average distance far / long",
    "titleRu": "коррелированный Subquery: хаб маршруты среднее дистанция длинный",
    "taskEn": "`r.origin_code IN ('TAS', 'MAN') AND r.distance_km > (SELECT AVG(r2.distance_km) FROM route r2 WHERE r2.origin_code = r.origin_code)` condition `r.origin_code`, `r.destination_code`, `r.distance_km` columns `r.origin_code, r.distance_km DESC` display. 📋 **Source Table(s):** `route`",
    "taskRu": "`r.origin_code IN ('TAS', 'MAN') AND r.distance_km > (SELECT AVG(r2.distance_km) FROM route r2 WHERE r2.origin_code = r.origin_code)` условие `r.origin_code`, `r.destination_code`, `r.distance_km` столбцы `r.origin_code, r.distance_km DESC` вывести. 📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`t.price > 1.5 * (SELECT AVG(t2.price) FROM ticket t2 WHERE t2.fare_class = t.fare_class)` shartida `t.ticket_id`, `t.fare_class`, `t.price` ustunlarini `t.price DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT t.ticket_id, t.fare_class, t.price FROM ticket t WHERE t.price > 1.5 * (SELECT AVG(t2.price) FROM ticket t2 WHERE t2.fare_class = t.fare_class) ORDER BY t.price DESC LIMIT 15",
    "hint": "`t2.fare_class = t.fare_class`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "TICKET"
    ],
    "solutions": [
      "SELECT t.ticket_id, t.fare_class, t.price FROM ticket t WHERE t.price > 1.5 * (SELECT AVG(t2.price) FROM ticket t2 WHERE t2.fare_class = t.fare_class) ORDER BY t.price DESC LIMIT 15"
    ],
    "task": "`t.price > 1.5 * (SELECT AVG(t2.price) FROM ticket t2 WHERE t2.fare_class = t.fare_class)` shartida `t.ticket_id`, `t.fare_class`, `t.price` ustunlarini `t.price DESC LIMIT 15` chiqaring.",
    "explanation": "`t2.fare_class = t.fare_class`.",
    "titleEn": "correlated Subquery: class by average expensive tickets",
    "titleRu": "коррелированный Subquery: класс по среднее дорогой билеты",
    "taskEn": "`t.price > 1.5 * (SELECT AVG(t2.price) FROM ticket t2 WHERE t2.fare_class = t.fare_class)` condition `t.ticket_id`, `t.fare_class`, `t.price` columns `t.price DESC LIMIT 15` display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`t.price > 1.5 * (SELECT AVG(t2.price) FROM ticket t2 WHERE t2.fare_class = t.fare_class)` условие `t.ticket_id`, `t.fare_class`, `t.price` столбцы `t.price DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`e.manager_id IS NOT NULL AND e.salary > (SELECT m.salary FROM employee m WHERE m.emp_id = e.manager_id)` shartida `e.first_name`, `e.last_name`, `e.job_title`, `e.salary` ustunlarini `e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, e.job_title, e.salary FROM employee e WHERE e.manager_id IS NOT NULL AND e.salary > (SELECT m.salary FROM employee m WHERE m.emp_id = e.manager_id) ORDER BY e.salary DESC",
    "hint": "`m.emp_id = e.manager_id`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "MANAGER"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, e.job_title, e.salary FROM employee e WHERE e.manager_id IS NOT NULL AND e.salary > (SELECT m.salary FROM employee m WHERE m.emp_id = e.manager_id) ORDER BY e.salary DESC"
    ],
    "task": "`e.manager_id IS NOT NULL AND e.salary > (SELECT m.salary FROM employee m WHERE m.emp_id = e.manager_id)` shartida `e.first_name`, `e.last_name`, `e.job_title`, `e.salary` ustunlarini `e.salary DESC` chiqaring.",
    "explanation": "`m.emp_id = e.manager_id`.",
    "titleEn": "correlated Subquery: own Boshlig'idan (Manager) many retrieve?",
    "titleRu": "коррелированный Subquery: свой Boshlig'idan (Manager) много получить?",
    "taskEn": "`e.manager_id IS NOT NULL AND e.salary > (SELECT m.salary FROM employee m WHERE m.emp_id = e.manager_id)` condition `e.first_name`, `e.last_name`, `e.job_title`, `e.salary` columns `e.salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`e.manager_id IS NOT NULL AND e.salary > (SELECT m.salary FROM employee m WHERE m.emp_id = e.manager_id)` условие `e.first_name`, `e.last_name`, `e.job_title`, `e.salary` столбцы `e.salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`a.delivery_date = (SELECT MAX(a2.delivery_date) FROM aircraft a2 WHERE a2.type_code = a.type_code)` shartida `a.type_code`, `a.registration`, `a.delivery_date` ustunlarini `a.type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`a.delivery_date = (SELECT MAX(a2.delivery_date) FROM aircraft a2 WHERE a2.type_code = a.type_code)` shartida `a.type_code`, `a.registration`, `a.delivery_date` ustunlarini `a.type_code` bo'yicha chiqaring.",
    "explanation": "`a2.type_code = a.type_code` bilan `MAX(a2.delivery_date)` ni solishtiring.",
    "titleEn": "correlated Subquery: aircraft Turidagi most new aircraft",
    "titleRu": "коррелированный Subquery: самолёты Turidagi самый новый самолёты",
    "taskEn": "`a.delivery_date = (SELECT MAX(a2.delivery_date) FROM aircraft a2 WHERE a2.type_code = a.type_code)` condition `a.type_code`, `a.registration`, `a.delivery_date` columns `a.type_code` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`a.delivery_date = (SELECT MAX(a2.delivery_date) FROM aircraft a2 WHERE a2.type_code = a.type_code)` условие `a.type_code`, `a.registration`, `a.delivery_date` столбцы `a.type_code` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`b.status = 'CONFIRMED' AND b.total_amount > 2 * (SELECT AVG(b2.total_amount) FROM booking b2 WHERE b2.channel = b.channel AND b2.status = 'CONFIRMED')` shartida `b.booking_ref`, `b.channel`, `b.total_amount` ustunlarini `b.total_amount DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT b.booking_ref, b.channel, b.total_amount FROM booking b WHERE b.status = 'CONFIRMED' AND b.total_amount > 2 * (SELECT AVG(b2.total_amount) FROM booking b2 WHERE b2.channel = b.channel AND b2.status = 'CONFIRMED') ORDER BY b.total_amount DESC LIMIT 15",
    "hint": "Ichki so'rovda ham `b2.status = 'CONFIRMED'` filtrini qo'ying.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "BOOKING"
    ],
    "solutions": [
      "SELECT b.booking_ref, b.channel, b.total_amount FROM booking b WHERE b.status = 'CONFIRMED' AND b.total_amount > 2 * (SELECT AVG(b2.total_amount) FROM booking b2 WHERE b2.channel = b.channel AND b2.status = 'CONFIRMED') ORDER BY b.total_amount DESC LIMIT 15"
    ],
    "task": "`b.status = 'CONFIRMED' AND b.total_amount > 2 * (SELECT AVG(b2.total_amount) FROM booking b2 WHERE b2.channel = b.channel AND b2.status = 'CONFIRMED')` shartida `b.booking_ref`, `b.channel`, `b.total_amount` ustunlarini `b.total_amount DESC LIMIT 15` chiqaring.",
    "explanation": "Ichki so'rovda ham `b2.status = 'CONFIRMED'` filtrini qo'ying.",
    "titleEn": "correlated Subquery: Kanal average greater bookings",
    "titleRu": "коррелированный Subquery: Kanal среднее больше бронирования",
    "taskEn": "`b.status = 'CONFIRMED' AND b.total_amount > 2 * (SELECT AVG(b2.total_amount) FROM booking b2 WHERE b2.channel = b.channel AND b2.status = 'CONFIRMED')` condition `b.booking_ref`, `b.channel`, `b.total_amount` columns `b.total_amount DESC LIMIT 15` display. 📋 **Source Table(s):** `booking`",
    "taskRu": "`b.status = 'CONFIRMED' AND b.total_amount > 2 * (SELECT AVG(b2.total_amount) FROM booking b2 WHERE b2.channel = b.channel AND b2.status = 'CONFIRMED')` условие `b.booking_ref`, `b.channel`, `b.total_amount` столбцы `b.total_amount DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `booking`",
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
    "taskUz": "`x.first_name`, `x.last_name`, `x.hire_year`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` ustunlarini `CEO` dan tashqari (`e.job_title <> 'CEO'`) chiqaring, `x.hire_year, x.total_pay DESC` saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`x.first_name`, `x.last_name`, `x.hire_year`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` ustunlarini `CEO` dan tashqari (`e.job_title <> 'CEO'`) chiqaring, `x.hire_year, x.total_pay DESC` saralang.",
    "explanation": "`EXTRACT(YEAR FROM ...)` bo'yicha korrelyatsiyalang.",
    "titleEn": "correlated Subquery: annual hired group average higher / above",
    "titleRu": "коррелированный Subquery: годовой нанят группа среднее выше",
    "taskEn": "`x.first_name`, `x.last_name`, `x.hire_year`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` columns from `CEO` except (`e.job_title <> 'CEO'`) display, `x.hire_year, x.total_pay DESC` sort. 📋 **Source Table(s):** `employee`",
    "taskRu": "`x.first_name`, `x.last_name`, `x.hire_year`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` столбцы из `CEO` кроме (`e.job_title <> 'CEO'`) вывести, `x.hire_year, x.total_pay DESC` сортировать. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`(SELECT COUNT(*) FROM airport a2 WHERE a2.country_code = a.country_code) >= 2` shartiga mos aeroportlarning `a.airport_code`, `a.city`, `a.country_code` ustunlarini `a.country_code, a.airport_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT a.airport_code, a.city, a.country_code FROM airport a WHERE (SELECT COUNT(*) FROM airport a2 WHERE a2.country_code = a.country_code) >= 2 ORDER BY a.country_code, a.airport_code",
    "hint": "`WHERE (SELECT COUNT(*) ... WHERE a2.country_code = a.country_code) >= 2`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "COUNT"
    ],
    "solutions": [
      "SELECT a.airport_code, a.city, a.country_code FROM airport a WHERE (SELECT COUNT(*) FROM airport a2 WHERE a2.country_code = a.country_code) >= 2 ORDER BY a.country_code, a.airport_code"
    ],
    "task": "`(SELECT COUNT(*) FROM airport a2 WHERE a2.country_code = a.country_code) >= 2` shartiga mos aeroportlarning `a.airport_code`, `a.city`, `a.country_code` ustunlarini `a.country_code, a.airport_code` chiqaring.",
    "explanation": "`WHERE (SELECT COUNT(*) ... WHERE a2.country_code = a.country_code) >= 2`.",
    "titleEn": "correlated Subquery: this / same countries 2+ airports present cities",
    "titleRu": "коррелированный Subquery: тот же страны 2+ аэропорты есть города",
    "taskEn": "`(SELECT COUNT(*) FROM airport a2 WHERE a2.country_code = a.country_code) >= 2` condition matching airports `a.airport_code`, `a.city`, `a.country_code` columns `a.country_code, a.airport_code` display. 📋 **Source Table(s):** `airport`",
    "taskRu": "`(SELECT COUNT(*) FROM airport a2 WHERE a2.country_code = a.country_code) >= 2` условие подходящий аэропорты `a.airport_code`, `a.city`, `a.country_code` столбцы `a.country_code, a.airport_code` вывести. 📋 **Исходные таблицы:** `airport`",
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
    "taskUz": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` va `WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title)` orqali `e.last_name`, `e.job_title`, `e.salary`, `sb.band_name` ustunlarini `e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "expectedSql": "SELECT e.last_name, e.job_title, e.salary, sb.band_name FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title) ORDER BY e.salary DESC",
    "hint": "Range JOIN + korrelyatsiyali `WHERE`.",
    "tags": [
      "CORRELATED_SUBQUERY",
      "NON_EQUI_JOIN"
    ],
    "solutions": [
      "SELECT e.last_name, e.job_title, e.salary, sb.band_name FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title) ORDER BY e.salary DESC"
    ],
    "task": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` va `WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title)` orqali `e.last_name`, `e.job_title`, `e.salary`, `sb.band_name` ustunlarini `e.salary DESC` chiqaring.",
    "explanation": "Range JOIN + korrelyatsiyali `WHERE`.",
    "titleEn": "correlated Subquery: average higher / above + Salary Band with JOIN",
    "titleRu": "коррелированный Subquery: среднее выше + Salary Band с JOIN",
    "taskEn": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` and `WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title)` using `e.last_name`, `e.job_title`, `e.salary`, `sb.band_name` columns `e.salary DESC` display. 📋 **Source Table(s):** `employee, salary_band`",
    "taskRu": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` и `WHERE e.salary > (SELECT AVG(e2.salary) FROM employee e2 WHERE e2.job_title = e.job_title)` через `e.last_name`, `e.job_title`, `e.salary`, `sb.band_name` столбцы `e.salary DESC` вывести. 📋 **Исходные таблицы:** `employee, salary_band`",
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
    "taskUz": "`WITH month_avg AS (SELECT EXTRACT(MONTH FROM hire_date) AS m, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_in_group, AVG(salary + COALESCE(bonus, 0)) AS raw_avg FROM employee GROUP BY EXTRACT(MONTH FROM hire_date))` orqali `e.job_title <> 'CEO'` va `e.salary + COALESCE(e.bonus, 0) > ma.raw_avg` xodimlarning `e.first_name`, `e.last_name`, `ma.m AS hire_month`, `e.salary + COALESCE(e.bonus, 0) AS total_pay`, `ma.avg_in_group`, `ROUND(100.0 * (e.salary + COALESCE(e.bonus, 0) - ma.avg_in_group) / ma.avg_in_group, 1) AS pct_above_avg` ustunlarini `hire_month, total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "WITH month_avg AS (SELECT EXTRACT(MONTH FROM hire_date) AS m, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_in_group, AVG(salary + COALESCE(bonus, 0)) AS raw_avg FROM employee GROUP BY EXTRACT(MONTH FROM hire_date)) SELECT e.first_name, e.last_name, ma.m AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, ma.avg_in_group, ROUND(100.0 * (e.salary + COALESCE(e.bonus, 0) - ma.avg_in_group) / ma.avg_in_group, 1) AS pct_above_avg FROM employee e JOIN month_avg ma ON ma.m = EXTRACT(MONTH FROM e.hire_date) WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > ma.raw_avg ORDER BY hire_month, total_pay DESC",
    "hint": "`WITH month_avg AS (...)` CTE dan foydalanib Mock Q7 natijasini oling.",
    "tags": [
      "CTE",
      "MOCK_Q7_ALT"
    ],
    "solutions": [
      "WITH month_avg AS (SELECT EXTRACT(MONTH FROM hire_date) AS m, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_in_group, AVG(salary + COALESCE(bonus, 0)) AS raw_avg FROM employee GROUP BY EXTRACT(MONTH FROM hire_date)) SELECT e.first_name, e.last_name, ma.m AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, ma.avg_in_group, ROUND(100.0 * (e.salary + COALESCE(e.bonus, 0) - ma.avg_in_group) / ma.avg_in_group, 1) AS pct_above_avg FROM employee e JOIN month_avg ma ON ma.m = EXTRACT(MONTH FROM e.hire_date) WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > ma.raw_avg ORDER BY hire_month, total_pay DESC"
    ],
    "task": "`WITH month_avg AS (SELECT EXTRACT(MONTH FROM hire_date) AS m, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_in_group, AVG(salary + COALESCE(bonus, 0)) AS raw_avg FROM employee GROUP BY EXTRACT(MONTH FROM hire_date))` orqali `e.job_title <> 'CEO'` va `e.salary + COALESCE(e.bonus, 0) > ma.raw_avg` xodimlarning `e.first_name`, `e.last_name`, `ma.m AS hire_month`, `e.salary + COALESCE(e.bonus, 0) AS total_pay`, `ma.avg_in_group`, `ROUND(100.0 * (e.salary + COALESCE(e.bonus, 0) - ma.avg_in_group) / ma.avg_in_group, 1) AS pct_above_avg` ustunlarini `hire_month, total_pay DESC` chiqaring.",
    "explanation": "`WITH month_avg AS (...)` CTE dan foydalanib Mock Q7 natijasini oling.",
    "titleEn": "CTE (WITH) with correlated Subquery Muqobili",
    "titleRu": "CTE (WITH) с коррелированный Subquery Muqobili",
    "taskEn": "`WITH month_avg AS (SELECT EXTRACT(MONTH FROM hire_date) AS m, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_in_group, AVG(salary + COALESCE(bonus, 0)) AS raw_avg FROM employee GROUP BY EXTRACT(MONTH FROM hire_date))` using `e.job_title <> 'CEO'` and `e.salary + COALESCE(e.bonus, 0) > ma.raw_avg` employees `e.first_name`, `e.last_name`, `ma.m AS hire_month`, `e.salary + COALESCE(e.bonus, 0) AS total_pay`, `ma.avg_in_group`, `ROUND(100.0 * (e.salary + COALESCE(e.bonus, 0) - ma.avg_in_group) / ma.avg_in_group, 1) AS pct_above_avg` columns `hire_month, total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`WITH month_avg AS (SELECT EXTRACT(MONTH FROM hire_date) AS m, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_in_group, AVG(salary + COALESCE(bonus, 0)) AS raw_avg FROM employee GROUP BY EXTRACT(MONTH FROM hire_date))` через `e.job_title <> 'CEO'` и `e.salary + COALESCE(e.bonus, 0) > ma.raw_avg` сотрудники `e.first_name`, `e.last_name`, `ma.m AS hire_month`, `e.salary + COALESCE(e.bonus, 0) AS total_pay`, `ma.avg_in_group`, `ROUND(100.0 * (e.salary + COALESCE(e.bonus, 0) - ma.avg_in_group) / ma.avg_in_group, 1) AS pct_above_avg` столбцы `hire_month, total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' AND EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) > (SELECT AVG(EXTRACT(EPOCH FROM (f2.actual_departure - f2.scheduled_departure))) FROM flight f2 WHERE f2.route_id = f.route_id AND f2.status = 'COMPLETED')` shartida `f.flight_no`, `f.route_id`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` ustunlarini `delay_min DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' AND EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) > (SELECT AVG(EXTRACT(EPOCH FROM (f2.actual_departure - f2.scheduled_departure))) FROM flight f2 WHERE f2.route_id = f.route_id AND f2.status = 'COMPLETED')` shartida `f.flight_no`, `f.route_id`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` ustunlarini `delay_min DESC LIMIT 15` chiqaring.",
    "explanation": "`f2.route_id = f.route_id` bilan solishtiring.",
    "titleEn": "correlated Subquery: delay average Kechikkan flights",
    "titleRu": "коррелированный Subquery: задержка среднее Kechikkan рейсы",
    "taskEn": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' AND EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) > (SELECT AVG(EXTRACT(EPOCH FROM (f2.actual_departure - f2.scheduled_departure))) FROM flight f2 WHERE f2.route_id = f.route_id AND f2.status = 'COMPLETED')` condition `f.flight_no`, `f.route_id`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` columns `delay_min DESC LIMIT 15` display. 📋 **Source Table(s):** `flight`",
    "taskRu": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' AND EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) > (SELECT AVG(EXTRACT(EPOCH FROM (f2.actual_departure - f2.scheduled_departure))) FROM flight f2 WHERE f2.route_id = f.route_id AND f2.status = 'COMPLETED')` условие `f.flight_no`, `f.route_id`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` столбцы `delay_min DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.job_title = e.job_title AND e2.salary > e.salary)` shartida `e.job_title`, `e.first_name`, `e.last_name`, `e.salary` ustunlarini `e.salary DESC, e.last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.job_title, e.first_name, e.last_name, e.salary FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.job_title = e.job_title AND e2.salary > e.salary) ORDER BY e.salary DESC, e.last_name",
    "hint": "O'z lavozimida undan katta maosh (`e2.salary > e.salary`) mavjud bo'lmasa — demak u maksimum!",
    "tags": [
      "NOT_EXISTS",
      "TOP_IN_GROUP"
    ],
    "solutions": [
      "SELECT e.job_title, e.first_name, e.last_name, e.salary FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.job_title = e.job_title AND e2.salary > e.salary) ORDER BY e.salary DESC, e.last_name"
    ],
    "task": "`NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.job_title = e.job_title AND e2.salary > e.salary)` shartida `e.job_title`, `e.first_name`, `e.last_name`, `e.salary` ustunlarini `e.salary DESC, e.last_name` chiqaring.",
    "explanation": "O'z lavozimida undan katta maosh (`e2.salary > e.salary`) mavjud bo'lmasa — demak u maksimum!",
    "titleEn": "correlated Subquery: the exact same job roles than it greater salary absent (most greater)",
    "titleRu": "коррелированный Subquery: тот же самый должности чем он больше зарплата нет (самый больше)",
    "taskEn": "`NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.job_title = e.job_title AND e2.salary > e.salary)` condition `e.job_title`, `e.first_name`, `e.last_name`, `e.salary` columns `e.salary DESC, e.last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.job_title = e.job_title AND e2.salary > e.salary)` условие `e.job_title`, `e.first_name`, `e.last_name`, `e.salary` столбцы `e.salary DESC, e.last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.base_airport = e.base_airport AND e2.hire_date < e.hire_date)` shartida `e.base_airport`, `e.first_name`, `e.last_name`, `e.hire_date` ustunlarini `e.base_airport` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.base_airport, e.first_name, e.last_name, e.hire_date FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.base_airport = e.base_airport AND e2.hire_date < e.hire_date) ORDER BY e.base_airport",
    "hint": "`e2.hire_date < e.hire_date`.",
    "tags": [
      "NOT_EXISTS",
      "OLDEST_IN_GROUP"
    ],
    "solutions": [
      "SELECT e.base_airport, e.first_name, e.last_name, e.hire_date FROM employee e WHERE NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.base_airport = e.base_airport AND e2.hire_date < e.hire_date) ORDER BY e.base_airport"
    ],
    "task": "`NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.base_airport = e.base_airport AND e2.hire_date < e.hire_date)` shartida `e.base_airport`, `e.first_name`, `e.last_name`, `e.hire_date` ustunlarini `e.base_airport` bo'yicha chiqaring.",
    "explanation": "`e2.hire_date < e.hire_date`.",
    "titleEn": "correlated Subquery: the exact same base most old employees",
    "titleRu": "коррелированный Subquery: тот же самый база самый старый сотрудники",
    "taskEn": "`NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.base_airport = e.base_airport AND e2.hire_date < e.hire_date)` condition `e.base_airport`, `e.first_name`, `e.last_name`, `e.hire_date` columns `e.base_airport` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`NOT EXISTS (SELECT 1 FROM employee e2 WHERE e2.base_airport = e.base_airport AND e2.hire_date < e.hire_date)` условие `e.base_airport`, `e.first_name`, `e.last_name`, `e.hire_date` столбцы `e.base_airport` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`x.first_name`, `x.last_name`, `x.hire_month`, `x.job_title`, `x.salary`, `x.avg_in_group`, `ROUND(100.0 * (x.salary - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` ustunlarini `x.hire_month, x.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.salary, x.avg_in_group, ROUND(100.0 * (x.salary - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.salary DESC",
    "hint": "`FROM (...) x` ichida korrelyatsiyali `e2` va `e3` ishlating.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CORRELATED_SUBQUERY"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.salary, x.avg_in_group, ROUND(100.0 * (x.salary - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary, (SELECT ROUND(AVG(e2.salary), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary > (SELECT AVG(e3.salary) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.salary DESC"
    ],
    "task": "`x.first_name`, `x.last_name`, `x.hire_month`, `x.job_title`, `x.salary`, `x.avg_in_group`, `ROUND(100.0 * (x.salary - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` ustunlarini `x.hire_month, x.salary DESC` chiqaring.",
    "explanation": "`FROM (...) x` ichida korrelyatsiyali `e2` va `e3` ishlating.",
    "titleEn": "Mock Q7 Prep #1: monthly average salary (bonus) comparison",
    "titleRu": "Mock Q7 Подготовка #1: месячный среднее зарплата (бонус) сравнение",
    "taskEn": "`x.first_name`, `x.last_name`, `x.hire_month`, `x.job_title`, `x.salary`, `x.avg_in_group`, `ROUND(100.0 * (x.salary - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` columns `x.hire_month, x.salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`x.first_name`, `x.last_name`, `x.hire_month`, `x.job_title`, `x.salary`, `x.avg_in_group`, `ROUND(100.0 * (x.salary - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` столбцы `x.hire_month, x.salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`e.salary + COALESCE(e.bonus, 0) < (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) ...)` shartida `x.first_name`, `x.last_name`, `x.hire_month`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.avg_in_group - x.total_pay) / x.avg_in_group, 1) AS pct_below_avg` ustunlarini `x.hire_month, pct_below_avg DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.avg_in_group - x.total_pay) / x.avg_in_group, 1) AS pct_below_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.salary + COALESCE(e.bonus, 0) < (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, pct_below_avg DESC",
    "hint": "`(x.avg_in_group - x.total_pay) / x.avg_in_group` orqali kamlik foizini toping.",
    "tags": [
      "MOCK_Q7_DRILL",
      "PERCENT"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.avg_in_group - x.total_pay) / x.avg_in_group, 1) AS pct_below_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.salary + COALESCE(e.bonus, 0) < (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, pct_below_avg DESC"
    ],
    "task": "`e.salary + COALESCE(e.bonus, 0) < (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) ...)` shartida `x.first_name`, `x.last_name`, `x.hire_month`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.avg_in_group - x.total_pay) / x.avg_in_group, 1) AS pct_below_avg` ustunlarini `x.hire_month, pct_below_avg DESC` chiqaring.",
    "explanation": "`(x.avg_in_group - x.total_pay) / x.avg_in_group` orqali kamlik foizini toping.",
    "titleEn": "Mock Q7 Prep #2: average lower / low monthly retrieve (Total Pay < Avg)",
    "titleRu": "Mock Q7 Подготовка #2: среднее ниже месячный получить (Total Pay < Avg)",
    "taskEn": "`e.salary + COALESCE(e.bonus, 0) < (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) ...)` condition `x.first_name`, `x.last_name`, `x.hire_month`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.avg_in_group - x.total_pay) / x.avg_in_group, 1) AS pct_below_avg` columns `x.hire_month, pct_below_avg DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`e.salary + COALESCE(e.bonus, 0) < (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) ...)` условие `x.first_name`, `x.last_name`, `x.hire_month`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.avg_in_group - x.total_pay) / x.avg_in_group, 1) AS pct_below_avg` столбцы `x.hire_month, pct_below_avg DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Mock Q7 ustunlarini (`first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group`, `pct_above_avg`) `e.job_title NOT IN ('CEO', 'DIRECTOR')` shartida `x.hire_month, x.total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title NOT IN ('CEO', 'DIRECTOR') AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Tashqi `WHERE` da `NOT IN ('CEO', 'DIRECTOR')`, ichki `e2/e3` da esa filtr yo'q.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CEO_RULE"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title NOT IN ('CEO', 'DIRECTOR') AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "Mock Q7 ustunlarini (`first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group`, `pct_above_avg`) `e.job_title NOT IN ('CEO', 'DIRECTOR')` shartida `x.hire_month, x.total_pay DESC` chiqaring.",
    "explanation": "Tashqi `WHERE` da `NOT IN ('CEO', 'DIRECTOR')`, ichki `e2/e3` da esa filtr yo'q.",
    "titleEn": "Mock Q7 Prep #3: Direktorlarni also outside Istisno do / make",
    "titleRu": "Mock Q7 Подготовка #3: Direktorlarni также снаружи Istisno сделайте",
    "taskEn": "Mock Q7 columns (`first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group`, `pct_above_avg`) `e.job_title NOT IN ('CEO', 'DIRECTOR')` condition `x.hire_month, x.total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "Mock Q7 столбцы (`first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group`, `pct_above_avg`) `e.job_title NOT IN ('CEO', 'DIRECTOR')` условие `x.hire_month, x.total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Bir xil chorakda yollanganlarning o'rtacha `total_pay` idan katta xodimlarni (`CEO` siz, ichki o'rtachada `CEO` bor) `x.first_name`, `x.last_name`, `x.hire_q`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` ustunlari bilan `x.hire_q, x.total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_q, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1 AS hire_q, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE FLOOR((EXTRACT(MONTH FROM e2.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE FLOOR((EXTRACT(MONTH FROM e3.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1)) x ORDER BY x.hire_q, x.total_pay DESC",
    "hint": "`FLOOR((EXTRACT(MONTH FROM ...) - 1) / 3) + 1` chorak raqamini (1..4) beradi.",
    "tags": [
      "MOCK_Q7_DRILL",
      "FLOOR"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_q, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1 AS hire_q, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE FLOOR((EXTRACT(MONTH FROM e2.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE FLOOR((EXTRACT(MONTH FROM e3.hire_date) - 1) / 3) + 1 = FLOOR((EXTRACT(MONTH FROM e.hire_date) - 1) / 3) + 1)) x ORDER BY x.hire_q, x.total_pay DESC"
    ],
    "task": "Bir xil chorakda yollanganlarning o'rtacha `total_pay` idan katta xodimlarni (`CEO` siz, ichki o'rtachada `CEO` bor) `x.first_name`, `x.last_name`, `x.hire_q`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` ustunlari bilan `x.hire_q, x.total_pay DESC` chiqaring.",
    "explanation": "`FLOOR((EXTRACT(MONTH FROM ...) - 1) / 3) + 1` chorak raqamini (1..4) beradi.",
    "titleEn": "Mock Q7 Prep #4: quarter (Quarter: 1..4) average higher / above",
    "titleRu": "Mock Q7 Подготовка #4: квартал (Quarter: 1..4) среднее выше",
    "taskEn": "a / one same quarter yollanganlarning average `total_pay` idan greater employees (`CEO` you, inner average `CEO` present) `x.first_name`, `x.last_name`, `x.hire_q`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` columns with `x.hire_q, x.total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "один одинаковый квартал yollanganlarning среднее `total_pay` idan больше сотрудники (`CEO` вы, внутренний среднее `CEO` есть) `x.first_name`, `x.last_name`, `x.hire_q`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` столбцы с `x.hire_q, x.total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Mock Q7 ustunlarini (`first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group`, `pct_above_avg`) faqat `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` bo'lganlar uchun `x.hire_month, x.total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x WHERE 100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20 ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Tashqi `WHERE` da `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` tekshiring.",
    "tags": [
      "MOCK_Q7_DRILL",
      "PERCENT"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x WHERE 100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20 ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "Mock Q7 ustunlarini (`first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group`, `pct_above_avg`) faqat `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` bo'lganlar uchun `x.hire_month, x.total_pay DESC` chiqaring.",
    "explanation": "Tashqi `WHERE` da `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` tekshiring.",
    "titleEn": "Mock Q7 Prep #5: at least 20% higher / above retrieve (pct_above_avg > 20)",
    "titleRu": "Mock Q7 Подготовка #5: не менее 20% выше получить (pct_above_avg > 20)",
    "taskEn": "Mock Q7 columns (`first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group`, `pct_above_avg`) only `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` with / matching for `x.hire_month, x.total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "Mock Q7 столбцы (`first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group`, `pct_above_avg`) только `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` с для `x.hire_month, x.total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Mock Q7 so'roviga `(SELECT COUNT(*) FROM employee e4 WHERE EXTRACT(MONTH FROM e4.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS group_size` ustunini qo'shib `x.hire_month, x.total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, x.group_size, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group, (SELECT COUNT(*) FROM employee e4 WHERE EXTRACT(MONTH FROM e4.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS group_size FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Ichki SELECT ga yana bitta korrelyatsiyali `COUNT(*)` qo'shing.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CORRELATED_SELECT"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, x.group_size, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group, (SELECT COUNT(*) FROM employee e4 WHERE EXTRACT(MONTH FROM e4.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS group_size FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "Mock Q7 so'roviga `(SELECT COUNT(*) FROM employee e4 WHERE EXTRACT(MONTH FROM e4.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS group_size` ustunini qo'shib `x.hire_month, x.total_pay DESC` chiqaring.",
    "explanation": "Ichki SELECT ga yana bitta korrelyatsiyali `COUNT(*)` qo'shing.",
    "titleEn": "Mock Q7 Prep #6: group Odamlar count (group_size) with",
    "titleRu": "Mock Q7 Подготовка #6: группа Odamlar количество (group_size) с",
    "taskEn": "Mock Q7 query `(SELECT COUNT(*) FROM employee e4 WHERE EXTRACT(MONTH FROM e4.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS group_size` column add `x.hire_month, x.total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "Mock Q7 запрос `(SELECT COUNT(*) FROM employee e4 WHERE EXTRACT(MONTH FROM e4.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS group_size` столбец добавить `x.hire_month, x.total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Mock Q7 ustunlarini tashqida `e.base_airport = 'LHR' AND e.job_title <> 'CEO'` shartida `x.hire_month, x.total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.base_airport = 'LHR' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`AND e.base_airport = 'LHR'` ni tashqi `e` WHERE ga qo'ying.",
    "tags": [
      "MOCK_Q7_DRILL",
      "LHR"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.base_airport = 'LHR' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "Mock Q7 ustunlarini tashqida `e.base_airport = 'LHR' AND e.job_title <> 'CEO'` shartida `x.hire_month, x.total_pay DESC` chiqaring.",
    "explanation": "`AND e.base_airport = 'LHR'` ni tashqi `e` WHERE ga qo'ying.",
    "titleEn": "Mock Q7 Prep #7: LHR employees for monthly average comparison",
    "titleRu": "Mock Q7 Подготовка #7: LHR сотрудники для месячный среднее сравнение",
    "taskEn": "Mock Q7 columns outside `e.base_airport = 'LHR' AND e.job_title <> 'CEO'` condition `x.hire_month, x.total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "Mock Q7 столбцы снаружи `e.base_airport = 'LHR' AND e.job_title <> 'CEO'` условие `x.hire_month, x.total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Mock Q7 ustunlarini `EXTRACT(MONTH FROM e.hire_date) <= 6` va `e.job_title <> 'CEO'` shartida `x.hire_month, x.total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND EXTRACT(MONTH FROM e.hire_date) <= 6 AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`AND EXTRACT(MONTH FROM e.hire_date) <= 6`.",
    "tags": [
      "MOCK_Q7_DRILL",
      "EXTRACT_MONTH"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND EXTRACT(MONTH FROM e.hire_date) <= 6 AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "Mock Q7 ustunlarini `EXTRACT(MONTH FROM e.hire_date) <= 6` va `e.job_title <> 'CEO'` shartida `x.hire_month, x.total_pay DESC` chiqaring.",
    "explanation": "`AND EXTRACT(MONTH FROM e.hire_date) <= 6`.",
    "titleEn": "Mock Q7 Prep #8: first half annual (1–6 month) included",
    "titleRu": "Mock Q7 Подготовка #8: первый половина годовой (1–6 месяц) входить",
    "taskEn": "Mock Q7 columns `EXTRACT(MONTH FROM e.hire_date) <= 6` and `e.job_title <> 'CEO'` condition `x.hire_month, x.total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "Mock Q7 столбцы `EXTRACT(MONTH FROM e.hire_date) <= 6` и `e.job_title <> 'CEO'` условие `x.hire_month, x.total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Mock Q7 so'rovini `pct_above_avg` ni 2 o'nlik xonada (`ROUND(..., 2)`) chiqarib, `x.hire_month, x.total_pay DESC` saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 2) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "Tashqi `ROUND(..., 2)`.",
    "tags": [
      "MOCK_Q7_DRILL",
      "ROUND"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 2) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "Mock Q7 so'rovini `pct_above_avg` ni 2 o'nlik xonada (`ROUND(..., 2)`) chiqarib, `x.hire_month, x.total_pay DESC` saralang.",
    "explanation": "Tashqi `ROUND(..., 2)`.",
    "titleEn": "Mock Q7 Prep #9: two decimal decimal percent (ROUND ..., 2)",
    "titleRu": "Mock Q7 Подготовка #9: два десятичный значный процент (ROUND ..., 2)",
    "taskEn": "Mock Q7 query `pct_above_avg` 2 decimal xonada (`ROUND(..., 2)`) display, `x.hire_month, x.total_pay DESC` sort. 📋 **Source Table(s):** `employee`",
    "taskRu": "Mock Q7 запрос `pct_above_avg` 2 десятичный xonada (`ROUND(..., 2)`) вывести, `x.hire_month, x.total_pay DESC` сортировать. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Mock Q7 ning barcha 7 ta ustunini `pct_above_avg DESC, x.last_name` tartibida chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY pct_above_avg DESC, x.last_name",
    "hint": "`ORDER BY pct_above_avg DESC, x.last_name`.",
    "tags": [
      "MOCK_Q7_DRILL",
      "ORDER_BY"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY pct_above_avg DESC, x.last_name"
    ],
    "task": "Mock Q7 ning barcha 7 ta ustunini `pct_above_avg DESC, x.last_name` tartibida chiqaring.",
    "explanation": "`ORDER BY pct_above_avg DESC, x.last_name`.",
    "titleEn": "Mock Q7 Prep #10: Maxsus 'avg_in_group' instead of Unrounded AVG with percent",
    "titleRu": "Mock Q7 Подготовка #10: Maxsus 'avg_in_group' вместо Unrounded AVG с процент",
    "taskEn": "Mock Q7 of all 7 ta column `pct_above_avg DESC, x.last_name` order display. 📋 **Source Table(s):** `employee`",
    "taskRu": "Mock Q7 все 7 ta столбец `pct_above_avg DESC, x.last_name` порядок вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`e.job_title <> 'CEO'` va `total_pay > MIN` (ya'ni `MIN` dan qat'iy katta) xodimlarning `x.first_name`, `x.last_name`, `x.hire_month`, `x.total_pay`, `x.min_in_group`, `ROUND(100.0 * (x.total_pay - x.min_in_group) / x.min_in_group, 1) AS pct_above_min` ustunlarini `x.hire_month, x.total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.min_in_group, ROUND(100.0 * (x.total_pay - x.min_in_group) / x.min_in_group, 1) AS pct_above_min FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(MIN(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS min_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT MIN(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`AVG` o'rniga `MIN` funksiyasini qo'llang.",
    "tags": [
      "MOCK_Q7_DRILL",
      "MIN"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.total_pay, x.min_in_group, ROUND(100.0 * (x.total_pay - x.min_in_group) / x.min_in_group, 1) AS pct_above_min FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(MIN(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS min_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT MIN(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "`e.job_title <> 'CEO'` va `total_pay > MIN` (ya'ni `MIN` dan qat'iy katta) xodimlarning `x.first_name`, `x.last_name`, `x.hire_month`, `x.total_pay`, `x.min_in_group`, `ROUND(100.0 * (x.total_pay - x.min_in_group) / x.min_in_group, 1) AS pct_above_min` ustunlarini `x.hire_month, x.total_pay DESC` chiqaring.",
    "explanation": "`AVG` o'rniga `MIN` funksiyasini qo'llang.",
    "titleEn": "Mock Q7 Prep #11: group Maksimumidan percent (MAX instead of AVG not!)",
    "titleRu": "Mock Q7 Подготовка #11: группа Maksimumidan процент (MAX вместо AVG не!)",
    "taskEn": "`e.job_title <> 'CEO'` and `total_pay > MIN` (ya'ni from `MIN` strict greater) employees `x.first_name`, `x.last_name`, `x.hire_month`, `x.total_pay`, `x.min_in_group`, `ROUND(100.0 * (x.total_pay - x.min_in_group) / x.min_in_group, 1) AS pct_above_min` columns `x.hire_month, x.total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`e.job_title <> 'CEO'` и `total_pay > MIN` (ya'ni из `MIN` строгий больше) сотрудники `x.first_name`, `x.last_name`, `x.hire_month`, `x.total_pay`, `x.min_in_group`, `ROUND(100.0 * (x.total_pay - x.min_in_group) / x.min_in_group, 1) AS pct_above_min` столбцы `x.hire_month, x.total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`x.event_id`, `x.event_type`, `x.cost`, `x.avg_type_cost`, `ROUND(100.0 * (x.cost - x.avg_type_cost) / x.avg_type_cost, 1) AS pct_above_avg` ustunlarini `pct_above_avg DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT x.event_id, x.event_type, x.cost, x.avg_type_cost, ROUND(100.0 * (x.cost - x.avg_type_cost) / x.avg_type_cost, 1) AS pct_above_avg FROM (SELECT m.event_id, m.event_type, m.cost, (SELECT ROUND(AVG(m2.cost), 2) FROM maintenance_event m2 WHERE m2.event_type = m.event_type) AS avg_type_cost FROM maintenance_event m WHERE m.cost > (SELECT AVG(m3.cost) FROM maintenance_event m3 WHERE m3.event_type = m.event_type)) x ORDER BY pct_above_avg DESC LIMIT 15",
    "hint": "Mock Q7 shablonini `maintenance_event` ga qo'llang.",
    "tags": [
      "MOCK_Q7_DRILL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT x.event_id, x.event_type, x.cost, x.avg_type_cost, ROUND(100.0 * (x.cost - x.avg_type_cost) / x.avg_type_cost, 1) AS pct_above_avg FROM (SELECT m.event_id, m.event_type, m.cost, (SELECT ROUND(AVG(m2.cost), 2) FROM maintenance_event m2 WHERE m2.event_type = m.event_type) AS avg_type_cost FROM maintenance_event m WHERE m.cost > (SELECT AVG(m3.cost) FROM maintenance_event m3 WHERE m3.event_type = m.event_type)) x ORDER BY pct_above_avg DESC LIMIT 15"
    ],
    "task": "`x.event_id`, `x.event_type`, `x.cost`, `x.avg_type_cost`, `ROUND(100.0 * (x.cost - x.avg_type_cost) / x.avg_type_cost, 1) AS pct_above_avg` ustunlarini `pct_above_avg DESC LIMIT 15` chiqaring.",
    "explanation": "Mock Q7 shablonini `maintenance_event` ga qo'llang.",
    "titleEn": "Mock Q7 Prep #12: maintenance events for Mock Q7 model",
    "titleRu": "Mock Q7 Подготовка #12: техобслуживание события для Mock Q7 модель",
    "taskEn": "`x.event_id`, `x.event_type`, `x.cost`, `x.avg_type_cost`, `ROUND(100.0 * (x.cost - x.avg_type_cost) / x.avg_type_cost, 1) AS pct_above_avg` columns `pct_above_avg DESC LIMIT 15` display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`x.event_id`, `x.event_type`, `x.cost`, `x.avg_type_cost`, `ROUND(100.0 * (x.cost - x.avg_type_cost) / x.avg_type_cost, 1) AS pct_above_avg` столбцы `pct_above_avg DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`x.first_name`, `x.last_name`, `x.base_airport`, `x.job_title`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` ustunlarini `x.base_airport, x.total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.base_airport, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, e.base_airport, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE e2.base_airport = e.base_airport) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE e3.base_airport = e.base_airport)) x ORDER BY x.base_airport, x.total_pay DESC",
    "hint": "Mock Q7 dagi CEO qoidasini `base_airport` guruhlashida sinang.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CEO_RULE"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.base_airport, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, e.base_airport, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE e2.base_airport = e.base_airport) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE e3.base_airport = e.base_airport)) x ORDER BY x.base_airport, x.total_pay DESC"
    ],
    "task": "`x.first_name`, `x.last_name`, `x.base_airport`, `x.job_title`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` ustunlarini `x.base_airport, x.total_pay DESC` chiqaring.",
    "explanation": "Mock Q7 dagi CEO qoidasini `base_airport` guruhlashida sinang.",
    "titleEn": "Mock Q7 Prep #13: airports breakdown monthly not base average (CEO you display, CEO with Avg)",
    "titleRu": "Mock Q7 Подготовка #13: аэропорты разрез месячный не база среднее (CEO вы вывести, CEO с Avg)",
    "taskEn": "`x.first_name`, `x.last_name`, `x.base_airport`, `x.job_title`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` columns `x.base_airport, x.total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`x.first_name`, `x.last_name`, `x.base_airport`, `x.job_title`, `x.total_pay`, `x.avg_in_group`, `ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg` столбцы `x.base_airport, x.total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`e.job_title <> 'CEO'` va `e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))` shartiga mos xodimlarning `e.first_name`, `e.last_name`, `EXTRACT(MONTH FROM e.hire_date) AS hire_month`, `e.salary + COALESCE(e.bonus, 0) AS total_pay` ustunlarini `hire_month, total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date)) ORDER BY hire_month, total_pay DESC",
    "hint": "Avval faqat filtrlovchi korrelyatsiyali `WHERE` qismini mukammal yozing.",
    "tags": [
      "MOCK_Q7_DRILL",
      "CORRELATED_SUBQUERY"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.salary + COALESCE(e.bonus, 0) AS total_pay FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date)) ORDER BY hire_month, total_pay DESC"
    ],
    "task": "`e.job_title <> 'CEO'` va `e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))` shartiga mos xodimlarning `e.first_name`, `e.last_name`, `EXTRACT(MONTH FROM e.hire_date) AS hire_month`, `e.salary + COALESCE(e.bonus, 0) AS total_pay` ustunlarini `hire_month, total_pay DESC` chiqaring.",
    "explanation": "Avval faqat filtrlovchi korrelyatsiyali `WHERE` qismini mukammal yozing.",
    "titleEn": "Mock Q7 Prep #14: To'g'ridan-To'g'ri Derived Tablesiz check (only WHERE)",
    "titleRu": "Mock Q7 Подготовка #14: To'g'ridan-To'g'ri Derived Tablesiz проверить (только WHERE)",
    "taskEn": "`e.job_title <> 'CEO'` and `e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))` condition matching employees `e.first_name`, `e.last_name`, `EXTRACT(MONTH FROM e.hire_date) AS hire_month`, `e.salary + COALESCE(e.bonus, 0) AS total_pay` columns `hire_month, total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`e.job_title <> 'CEO'` и `e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))` условие подходящий сотрудники `e.first_name`, `e.last_name`, `EXTRACT(MONTH FROM e.hire_date) AS hire_month`, `e.salary + COALESCE(e.bonus, 0) AS total_pay` столбцы `hire_month, total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "Jami to'lovi (`salary + COALESCE(bonus, 0)`) o'zi bilan bir oyda (`EXTRACT(MONTH FROM hire_date)`) yollanganlarning o'rtachasidan katta bo'lgan barcha xodimlarni (`CEO` dan tashqari, lekin o'rtacha hisobga CEO kiradi!) chiqaring: `first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group` (`ROUND(..., 2)`), `pct_above_avg` (`ROUND(..., 1)`), tartiblash `hire_month, total_pay DESC`.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC",
    "hint": "`FROM (SELECT ... (SELECT AVG ... e2 ...) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND ...) x ORDER BY x.hire_month, x.total_pay DESC`!",
    "tags": [
      "MOCK_Q7_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT x.first_name, x.last_name, x.hire_month, x.job_title, x.total_pay, x.avg_in_group, ROUND(100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, EXTRACT(MONTH FROM e.hire_date) AS hire_month, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE EXTRACT(MONTH FROM e3.hire_date) = EXTRACT(MONTH FROM e.hire_date))) x ORDER BY x.hire_month, x.total_pay DESC"
    ],
    "task": "Jami to'lovi (`salary + COALESCE(bonus, 0)`) o'zi bilan bir oyda (`EXTRACT(MONTH FROM hire_date)`) yollanganlarning o'rtachasidan katta bo'lgan barcha xodimlarni (`CEO` dan tashqari, lekin o'rtacha hisobga CEO kiradi!) chiqaring: `first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group` (`ROUND(..., 2)`), `pct_above_avg` (`ROUND(..., 1)`), tartiblash `hire_month, total_pay DESC`.",
    "explanation": "`FROM (SELECT ... (SELECT AVG ... e2 ...) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND ...) x ORDER BY x.hire_month, x.total_pay DESC`!",
    "titleEn": "Mock Q7 final Boss #15: official Mock Q7 Rehearsal",
    "titleRu": "Mock Q7 итоговый Boss #15: официальный Mock Q7 Rehearsal",
    "taskEn": "total total pay (`salary + COALESCE(bonus, 0)`) own with a / one month (`EXTRACT(MONTH FROM hire_date)`) yollanganlarning average greater with / matching all employees (from `CEO` except, but average hisobga CEO included!) display: `first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group` (`ROUND(..., 2)`), `pct_above_avg` (`ROUND(..., 1)`), sort `hire_month, total_pay DESC`. 📋 **Source Table(s):** `employee`",
    "taskRu": "итого выплата (`salary + COALESCE(bonus, 0)`) свой с один месяц (`EXTRACT(MONTH FROM hire_date)`) yollanganlarning среднее больше с все сотрудники (из `CEO` кроме, но среднее hisobga CEO входить!) вывести: `first_name`, `last_name`, `hire_month`, `job_title`, `total_pay`, `avg_in_group` (`ROUND(..., 2)`), `pct_above_avg` (`ROUND(..., 1)`), упорядочить `hire_month, total_pay DESC`. 📋 **Исходные таблицы:** `employee`",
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
