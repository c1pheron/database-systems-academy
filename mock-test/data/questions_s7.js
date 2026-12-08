/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 7 (301–350)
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
    "explanation": "`WHERE salary > (SELECT AVG(salary) FROM employee)` yozing."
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
    "explanation": "`AND distance_km > (SELECT AVG(distance_km) FROM route)`."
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
    "explanation": "`IN (SELECT ...)` ichida `IS NOT NULL` qo'yish yaxshi odat."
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
    "explanation": "Ichki so'rovda `WHERE engineer_id IS NOT NULL` ni unutmang!"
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
    "explanation": "`WHERE EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code AND a.home_base = 'LHR')`."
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
    "explanation": "`WHERE NOT EXISTS (SELECT 1 FROM aircraft a WHERE a.type_code = t.type_code)`."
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
    "explanation": "`NOT EXISTS` ichida `m.aircraft_id = a.aircraft_id AND m.event_type = 'C-CHECK'`."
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
    "explanation": "`SELECT` ichida skalyar `(SELECT AVG(salary) FROM employee)` yozing."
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
    "explanation": "`salary > ALL (SELECT salary FROM employee WHERE job_title = 'CABIN CREW')`."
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
    "explanation": "`> ANY (...)` kamida bittasidan kattaligini tekshiradi."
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
    "explanation": "`WHERE EXISTS (...)` orqali `first_name` va `last_name` ni solishtiring."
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
    "explanation": "`SELECT` ro'yxatida korrelyatsiyali `(SELECT COUNT(*) ...)` yozing."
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
    "explanation": "Ichki so'rovda ham `WHERE event_type = 'AOG'` ni unutmang."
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
    "explanation": "`FROM (SELECT ...) x` deb nomlang va `WHERE x.total_pay > 100000` bering."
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
    "explanation": "Ichki so'rovda `MAX(EXTRACT(YEAR FROM delivery_date))` oling."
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
    "explanation": "Ichki so'rov `WHERE e2.job_title = e.job_title` orqali korrelyatsiyalanadi."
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
    "explanation": "`WHERE e2.base_airport = e.base_airport`."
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
    "explanation": "`e2.manager_id = e.manager_id`."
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
    "explanation": "`EXTRACT(MONTH FROM e2.hire_date) = EXTRACT(MONTH FROM e.hire_date)`."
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
    "explanation": "`SELECT` dagi va `WHERE` dagi korrelyatsiyali subquery larni ikki xil alias (`e2`, `e3`) bilan yozing."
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
    "explanation": "Mock Q7 strukturasida guruhlash sharti sifatida `base_airport` ni oling."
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
    "explanation": "`e2` da `job_title <> 'CEO'` yozmang!"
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
    "explanation": "`1.3 * (SELECT AVG(m2.cost) ...)`."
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
    "explanation": "`WHERE r2.origin_code = r.origin_code`."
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
    "explanation": "`t2.fare_class = t.fare_class`."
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
    "explanation": "`m.emp_id = e.manager_id`."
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
    "explanation": "`a2.type_code = a.type_code` bilan `MAX(a2.delivery_date)` ni solishtiring."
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
    "explanation": "Ichki so'rovda ham `b2.status = 'CONFIRMED'` filtrini qo'ying."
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
    "explanation": "`EXTRACT(YEAR FROM ...)` bo'yicha korrelyatsiyalang."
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
    "explanation": "`WHERE (SELECT COUNT(*) ... WHERE a2.country_code = a.country_code) >= 2`."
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
    "explanation": "Range JOIN + korrelyatsiyali `WHERE`."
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
    "explanation": "`WITH month_avg AS (...)` CTE dan foydalanib Mock Q7 natijasini oling."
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
    "explanation": "`f2.route_id = f.route_id` bilan solishtiring."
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
    "explanation": "O'z lavozimida undan katta maosh (`e2.salary > e.salary`) mavjud bo'lmasa — demak u maksimum!"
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
    "explanation": "`e2.hire_date < e.hire_date`."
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
    "explanation": "`FROM (...) x` ichida korrelyatsiyali `e2` va `e3` ishlating."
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
    "explanation": "`(x.avg_in_group - x.total_pay) / x.avg_in_group` orqali kamlik foizini toping."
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
    "explanation": "Tashqi `WHERE` da `NOT IN ('CEO', 'DIRECTOR')`, ichki `e2/e3` da esa filtr yo'q."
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
    "explanation": "`FLOOR((EXTRACT(MONTH FROM ...) - 1) / 3) + 1` chorak raqamini (1..4) beradi."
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
    "explanation": "Tashqi `WHERE` da `100.0 * (x.total_pay - x.avg_in_group) / x.avg_in_group > 20` tekshiring."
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
    "explanation": "Ichki SELECT ga yana bitta korrelyatsiyali `COUNT(*)` qo'shing."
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
    "explanation": "`AND e.base_airport = 'LHR'` ni tashqi `e` WHERE ga qo'ying."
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
    "explanation": "`AND EXTRACT(MONTH FROM e.hire_date) <= 6`."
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
    "explanation": "Tashqi `ROUND(..., 2)`."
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
    "explanation": "`ORDER BY pct_above_avg DESC, x.last_name`."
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
    "explanation": "`AVG` o'rniga `MIN` funksiyasini qo'llang."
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
    "explanation": "Mock Q7 shablonini `maintenance_event` ga qo'llang."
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
    "explanation": "Mock Q7 dagi CEO qoidasini `base_airport` guruhlashida sinang."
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
    "explanation": "Avval faqat filtrlovchi korrelyatsiyali `WHERE` qismini mukammal yozing."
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
    "explanation": "`FROM (SELECT ... (SELECT AVG ... e2 ...) AS avg_in_group FROM employee e WHERE e.job_title <> 'CEO' AND ...) x ORDER BY x.hire_month, x.total_pay DESC`!"
  }
];
  root.QUESTIONS_S7 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
