/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 4 (151–200)
 * Trilingual (UZ / RU / EN) • Spoiler-Free Tasks & Explicit Sort Requirements
 */
(function (root) {
  const list = [
  {
    "id": 151,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Samolyot va Uning Modeli",
    "story": "Mock Q4 poydevori: PK-FK (`type_code`) orqali `aircraft` va `aircraft_type` jadvallarini bog'laymiz.",
    "taskUz": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `manufacturer`, `model`. Shart(lar): `home_base` qiymati 'TAS' ga teng. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT a.registration, t.manufacturer, t.model FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.home_base = 'TAS' ORDER BY a.registration",
    "hint": "`JOIN aircraft_type t ON t.type_code = a.type_code` yozing.",
    "tags": [
      "JOIN",
      "PK_FK",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT a.registration, t.manufacturer, t.model FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.home_base = 'TAS' ORDER BY a.registration"
    ],
    "task": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `manufacturer`, `model`. Shart(lar): `home_base` qiymati 'TAS' ga teng. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`JOIN aircraft_type t ON t.type_code = a.type_code` yozing.",
    "titleEn": "Aircraft: Multi-Table Report (#151)",
    "titleRu": "Самолёты: Сводный отчёт по таблицам (#151)",
    "taskEn": "From `aircraft, aircraft_type`, output: `registration`, `manufacturer`, `model`. Filter conditions: `home_base` equals 'TAS'. Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "Из `aircraft, aircraft_type` выведите: `registration`, `manufacturer`, `model`. Условия отбора: `home_base` равно 'TAS'. Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`JOIN aircraft_type t ON t.type_code = a.type_code` write.",
    "hintRu": "`JOIN aircraft_type t ON t.type_code = a.type_code` написать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 152,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Aeroport va Mamlakat Nomi",
    "story": "`airport` jadvalidagi `country_code` orqali mamlakat nomini (`country_name`) chiqaring.",
    "taskUz": "`airport, country` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `country_name`. Shart(lar): `region` qiymati 'Central Asia' ga teng. Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, country`",
    "expectedSql": "SELECT a.airport_code, a.city, c.country_name FROM airport a JOIN country c ON c.country_code = a.country_code WHERE c.region = 'Central Asia' ORDER BY a.airport_code",
    "hint": "`ON c.country_code = a.country_code` orqali bog'lang.",
    "tags": [
      "JOIN",
      "AIRPORT",
      "COUNTRY"
    ],
    "solutions": [
      "SELECT a.airport_code, a.city, c.country_name FROM airport a JOIN country c ON c.country_code = a.country_code WHERE c.region = 'Central Asia' ORDER BY a.airport_code"
    ],
    "task": "`airport, country` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `country_name`. Shart(lar): `region` qiymati 'Central Asia' ga teng. Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, country`",
    "explanation": "`ON c.country_code = a.country_code` orqali bog'lang.",
    "titleEn": "Airports: Multi-Table Report (#152)",
    "titleRu": "Аэропорты: Сводный отчёт по таблицам (#152)",
    "taskEn": "From `airport, country`, output: `airport_code`, `city`, `country_name`. Filter conditions: `region` equals 'Central Asia'. Sort results by `airport_code` (ascending).\n\n📋 **Source Table(s):** `airport, country`",
    "taskRu": "Из `airport, country` выведите: `airport_code`, `city`, `country_name`. Условия отбора: `region` равно 'Central Asia'. Отсортируйте результат по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport, country`",
    "hintEn": "`ON c.country_code = a.country_code` using join.",
    "hintRu": "`ON c.country_code = a.country_code` через соединить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 153,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Xodim va Salary Band",
    "story": "Eslatma (`skylink_create_postgres.sql` sharhidan): `salary_band` tenglik bilan emas, `BETWEEN low_salary AND high_salary` bilan ulanadi!",
    "taskUz": "`employee, salary_band` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `band_name`. Shart(lar): `base_airport` qiymati 'TAS' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "expectedSql": "SELECT e.last_name, e.salary, s.band_name FROM employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary WHERE e.base_airport = 'TAS' ORDER BY e.salary DESC",
    "hint": "`ON e.salary BETWEEN s.low_salary AND s.high_salary` yozing.",
    "tags": [
      "NON_EQUI_JOIN",
      "SALARY_BAND",
      "W5"
    ],
    "solutions": [
      "SELECT e.last_name, e.salary, s.band_name FROM employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary WHERE e.base_airport = 'TAS' ORDER BY e.salary DESC"
    ],
    "task": "`employee, salary_band` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `band_name`. Shart(lar): `base_airport` qiymati 'TAS' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "explanation": "`ON e.salary BETWEEN s.low_salary AND s.high_salary` yozing.",
    "titleEn": "employees and Salary Band",
    "titleRu": "сотрудники и Salary Band",
    "taskEn": "From `employee, salary_band`, output: `last_name`, `salary`, `band_name`. Filter conditions: `base_airport` equals 'TAS'. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee, salary_band`",
    "taskRu": "Из `employee, salary_band` выведите: `last_name`, `salary`, `band_name`. Условия отбора: `base_airport` равно 'TAS'. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee, salary_band`",
    "hintEn": "`ON e.salary BETWEEN s.low_salary AND s.high_salary` write.",
    "hintRu": "`ON e.salary BETWEEN s.low_salary AND s.high_salary` написать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 154,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Xodim va Uning Boshlig'i",
    "story": "`employee` jadvalini o'ziga o'zi (`e.manager_id = m.emp_id`) bog'lab, har bir xodimning rahbarini chiqaring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`analyst_name`), `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`manager_name`). Shart(lar): `job_title` qiymati 'ANALYST' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name || ' ' || e.last_name AS analyst_name, m.first_name || ' ' || m.last_name AS manager_name FROM employee e JOIN employee m ON m.emp_id = e.manager_id WHERE e.job_title = 'ANALYST' ORDER BY e.last_name",
    "hint": "`JOIN employee m ON m.emp_id = e.manager_id` (ikki xil alias!).",
    "tags": [
      "SELF_JOIN",
      "EMPLOYEE",
      "W5"
    ],
    "solutions": [
      "SELECT e.first_name || ' ' || e.last_name AS analyst_name, m.first_name || ' ' || m.last_name AS manager_name FROM employee e JOIN employee m ON m.emp_id = e.manager_id WHERE e.job_title = 'ANALYST' ORDER BY e.last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`analyst_name`), `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`manager_name`). Shart(lar): `job_title` qiymati 'ANALYST' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`JOIN employee m ON m.emp_id = e.manager_id` (ikki xil alias!).",
    "titleEn": "employees and its Boshlig'i",
    "titleRu": "сотрудники и его Boshlig'i",
    "taskEn": "From `employee`, output: `first_name` and `last_name` joined with a space (`' '`) between them (`analyst_name`), `first_name` and `last_name` joined with a space (`' '`) between them (`manager_name`). Filter conditions: `job_title` equals 'ANALYST'. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name` и `last_name`, объединённые через пробел (`' '`) (`analyst_name`), `first_name` и `last_name`, объединённые через пробел (`' '`) (`manager_name`). Условия отбора: `job_title` равно 'ANALYST'. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`JOIN employee m ON m.emp_id = e.manager_id` (two same alias!).",
    "hintRu": "`JOIN employee m ON m.emp_id = e.manager_id` (два одинаковый псевдоним!).",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 155,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Yo'nalishning Boshlang'ich va Borish Shaharlari",
    "story": "Mock Q4 ning kaliti: `route` jadvalini `airport` ga 2 marta (`o` origin, `d` destination) ulash!",
    "taskUz": "`route, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `city` (`origin_city`), `city` (`destination_city`), `distance_km`. Shart(lar): `origin_code` qiymati 'TAS' ga teng. Natijani `distance_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route, airport`",
    "expectedSql": "SELECT o.city AS origin_city, d.city AS destination_city, r.distance_km FROM route r JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE r.origin_code = 'TAS' ORDER BY r.distance_km DESC",
    "hint": "`JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code`.",
    "tags": [
      "DOUBLE_JOIN",
      "ALIASES",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT o.city AS origin_city, d.city AS destination_city, r.distance_km FROM route r JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE r.origin_code = 'TAS' ORDER BY r.distance_km DESC"
    ],
    "task": "`route, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `city` (`origin_city`), `city` (`destination_city`), `distance_km`. Shart(lar): `origin_code` qiymati 'TAS' ga teng. Natijani `distance_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route, airport`",
    "explanation": "`JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code`.",
    "titleEn": "Routes: Multi-Table Report (#155)",
    "titleRu": "Маршруты: Сводный отчёт по таблицам (#155)",
    "taskEn": "From `route, airport`, output: `city` (`origin_city`), `city` (`destination_city`), `distance_km`. Filter conditions: `origin_code` equals 'TAS'. Sort results by `distance_km` (descending).\n\n📋 **Source Table(s):** `route, airport`",
    "taskRu": "Из `route, airport` выведите: `city` (`origin_city`), `city` (`destination_city`), `distance_km`. Условия отбора: `origin_code` равно 'TAS'. Отсортируйте результат по `distance_km` (по убыванию).\n\n📋 **Исходные таблицы:** `route, airport`",
    "hintEn": "`JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code`.",
    "hintRu": "`JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 156,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Ta'mir Hodisasi Samolyot Muhandis (3-Jadvalli JOIN)",
    "story": "Muhandis bajargan ta'mirlashlarni samolyot raqami va muhandis ismi bilan ko'ramiz.",
    "taskUz": "`maintenance_event, aircraft, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `registration`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`engineer`), `cost`. Shart(lar): `event_type` qiymati 'AOG' ga teng; `cost` qiymati 55000 dan katta. Natijani `cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft, employee`",
    "expectedSql": "SELECT m.event_id, a.registration, e.first_name || ' ' || e.last_name AS engineer, m.cost FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id JOIN employee e ON e.emp_id = m.engineer_id WHERE m.event_type = 'AOG' AND m.cost > 55000 ORDER BY m.cost DESC",
    "hint": "Ikkita `JOIN` yozing: `aircraft a` va `employee e`.",
    "tags": [
      "JOIN_3",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT m.event_id, a.registration, e.first_name || ' ' || e.last_name AS engineer, m.cost FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id JOIN employee e ON e.emp_id = m.engineer_id WHERE m.event_type = 'AOG' AND m.cost > 55000 ORDER BY m.cost DESC"
    ],
    "task": "`maintenance_event, aircraft, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `registration`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`engineer`), `cost`. Shart(lar): `event_type` qiymati 'AOG' ga teng; `cost` qiymati 55000 dan katta. Natijani `cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft, employee`",
    "explanation": "Ikkita `JOIN` yozing: `aircraft a` va `employee e`.",
    "titleEn": "Maintenance Events: Multi-Table Report (#156)",
    "titleRu": "Техобслуживание: Сводный отчёт по таблицам (#156)",
    "taskEn": "From `maintenance_event, aircraft, employee`, output: `event_id`, `registration`, `first_name` and `last_name` joined with a space (`' '`) between them (`engineer`), `cost`. Filter conditions: `event_type` equals 'AOG'; `cost` is greater than 55000. Sort results by `cost` (descending).\n\n📋 **Source Table(s):** `maintenance_event, aircraft, employee`",
    "taskRu": "Из `maintenance_event, aircraft, employee` выведите: `event_id`, `registration`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`engineer`), `cost`. Условия отбора: `event_type` равно 'AOG'; `cost` больше 55000. Отсортируйте результат по `cost` (по убыванию).\n\n📋 **Исходные таблицы:** `maintenance_event, aircraft, employee`",
    "hintEn": "two `JOIN` write: `aircraft a` and `employee e`.",
    "hintRu": "два `JOIN` написать: `aircraft a` и `employee e`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 157,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz Yo'nalish Samolyot (3-Jadvalli JOIN)",
    "story": "2025-yil aprel oyidagi `G-SKEB` samolyoti reyslari va yo'nalish masofasi.",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `origin_code`, `destination_code`, `distance_km`. Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, r.origin_code, r.destination_code, r.distance_km FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure",
    "hint": "`flight` ni `route` va `aircraft` bilan bog'lang.",
    "tags": [
      "JOIN_3",
      "FLIGHT",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, r.origin_code, r.destination_code, r.distance_km FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `origin_code`, `destination_code`, `distance_km`. Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "`flight` ni `route` va `aircraft` bilan bog'lang.",
    "titleEn": "Flights: Multi-Table Report (#157)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#157)",
    "taskEn": "From `flight, route, aircraft`, output: `flight_no`, `origin_code`, `destination_code`, `distance_km`. Filter conditions: `registration` equals 'G-SKEB'; `status` equals 'COMPLETED'. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `flight_no`, `origin_code`, `destination_code`, `distance_km`. Условия отбора: `registration` равно 'G-SKEB'; `status` равно 'COMPLETED'. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "`flight` `route` and `aircraft` with join.",
    "hintRu": "`flight` `route` и `aircraft` с соединить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 158,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz va Kapitan Ismi",
    "story": "`flight.captain_id` `employee.emp_id` ga bog'lanadi.",
    "taskUz": "`flight, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), `scheduled_departure`. Shart(lar): `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-03'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, employee`",
    "expectedSql": "SELECT f.flight_no, c.first_name || ' ' || c.last_name AS captain, f.scheduled_departure FROM flight f JOIN employee c ON c.emp_id = f.captain_id WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-03' ORDER BY f.scheduled_departure",
    "hint": "`ON c.emp_id = f.captain_id` shartini yozing.",
    "tags": [
      "JOIN",
      "CAPTAIN",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, c.first_name || ' ' || c.last_name AS captain, f.scheduled_departure FROM flight f JOIN employee c ON c.emp_id = f.captain_id WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-03' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), `scheduled_departure`. Shart(lar): `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-03'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, employee`",
    "explanation": "`ON c.emp_id = f.captain_id` shartini yozing.",
    "titleEn": "flights and captains first name",
    "titleRu": "рейсы и капитаны имя",
    "taskEn": "From `flight, employee`, output: `flight_no`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), `scheduled_departure`. Filter conditions: `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-03'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, employee`",
    "taskRu": "Из `flight, employee` выведите: `flight_no`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), `scheduled_departure`. Условия отбора: `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-03'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, employee`",
    "hintEn": "`ON c.emp_id = f.captain_id` condition write.",
    "hintRu": "`ON c.emp_id = f.captain_id` условие написать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 159,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Bron va Yo'lovchi",
    "story": "Tasdiqlangan eng yirik 15 ta bron egasining ismi va davlat kodi kerak.",
    "taskUz": "`booking, passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`passenger`), `country_code`, `total_amount`. Shart(lar): `status` qiymati 'CONFIRMED' ga teng. Natijani `total_amount` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "expectedSql": "SELECT b.booking_ref, p.first_name || ' ' || p.last_name AS passenger, p.country_code, b.total_amount FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id WHERE b.status = 'CONFIRMED' ORDER BY b.total_amount DESC LIMIT 15",
    "hint": "`JOIN passenger p ON p.passenger_id = b.passenger_id`.",
    "tags": [
      "JOIN",
      "BOOKING",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT b.booking_ref, p.first_name || ' ' || p.last_name AS passenger, p.country_code, b.total_amount FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id WHERE b.status = 'CONFIRMED' ORDER BY b.total_amount DESC LIMIT 15"
    ],
    "task": "`booking, passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`passenger`), `country_code`, `total_amount`. Shart(lar): `status` qiymati 'CONFIRMED' ga teng. Natijani `total_amount` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "explanation": "`JOIN passenger p ON p.passenger_id = b.passenger_id`.",
    "titleEn": "bookings and passengers",
    "titleRu": "бронирования и пассажиры",
    "taskEn": "From `booking, passenger`, output: `booking_ref`, `first_name` and `last_name` joined with a space (`' '`) between them (`passenger`), `country_code`, `total_amount`. Filter conditions: `status` equals 'CONFIRMED'. Sort results by `total_amount` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `booking, passenger`",
    "taskRu": "Из `booking, passenger` выведите: `booking_ref`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`passenger`), `country_code`, `total_amount`. Условия отбора: `status` равно 'CONFIRMED'. Отсортируйте результат по `total_amount` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `booking, passenger`",
    "hintEn": "`JOIN passenger p ON p.passenger_id = b.passenger_id`.",
    "hintRu": "`JOIN passenger p ON p.passenger_id = b.passenger_id`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 160,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Chipta Bron Yo'lovchi (3-Jadvalli JOIN)",
    "story": "`BUSINESS` chiptasi olgan yo'lovchilarning ismi va bron kanali.",
    "taskUz": "`ticket, booking, passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `booking_ref`, `channel`, `last_name`, `price`. Shart(lar): `fare_class` qiymati 'BUSINESS' ga teng. Natijani `price` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, booking, passenger`",
    "expectedSql": "SELECT t.ticket_id, b.booking_ref, b.channel, p.last_name, t.price FROM ticket t JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE t.fare_class = 'BUSINESS' ORDER BY t.price DESC LIMIT 15",
    "hint": "`ticket -> booking -> passenger` zanjirini tuzing.",
    "tags": [
      "JOIN_3",
      "TICKET"
    ],
    "solutions": [
      "SELECT t.ticket_id, b.booking_ref, b.channel, p.last_name, t.price FROM ticket t JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE t.fare_class = 'BUSINESS' ORDER BY t.price DESC LIMIT 15"
    ],
    "task": "`ticket, booking, passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `booking_ref`, `channel`, `last_name`, `price`. Shart(lar): `fare_class` qiymati 'BUSINESS' ga teng. Natijani `price` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, booking, passenger`",
    "explanation": "`ticket -> booking -> passenger` zanjirini tuzing.",
    "titleEn": "Tickets: Multi-Table Report (#160)",
    "titleRu": "Билеты: Сводный отчёт по таблицам (#160)",
    "taskEn": "From `ticket, booking, passenger`, output: `ticket_id`, `booking_ref`, `channel`, `last_name`, `price`. Filter conditions: `fare_class` equals 'BUSINESS'. Sort results by `price` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `ticket, booking, passenger`",
    "taskRu": "Из `ticket, booking, passenger` выведите: `ticket_id`, `booking_ref`, `channel`, `last_name`, `price`. Условия отбора: `fare_class` равно 'BUSINESS'. Отсортируйте результат по `price` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `ticket, booking, passenger`",
    "hintEn": "`ticket -> booking -> passenger` chain tuzing.",
    "hintRu": "`ticket -> booking -> passenger` цепочка tuzing.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 161,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz, Yo'nalish va Ikkita Shahar",
    "story": "`flight` ni `route` ga va ikkita `airport` (`o`, `d`) ga ulaymiz.",
    "taskUz": "`flight, route, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `scheduled_departure`. Shart(lar): `status` qiymati 'CANCELLED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport`",
    "expectedSql": "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, f.scheduled_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE f.status = 'CANCELLED' ORDER BY f.scheduled_departure LIMIT 15",
    "hint": "`route` dan `airport o` va `airport d` ga ulaning.",
    "tags": [
      "JOIN_4",
      "DOUBLE_JOIN",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, f.scheduled_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE f.status = 'CANCELLED' ORDER BY f.scheduled_departure LIMIT 15"
    ],
    "task": "`flight, route, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `scheduled_departure`. Shart(lar): `status` qiymati 'CANCELLED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport`",
    "explanation": "`route` dan `airport o` va `airport d` ga ulaning.",
    "titleEn": "Flights: Multi-Table Report (#161)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#161)",
    "taskEn": "From `flight, route, airport`, output: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `scheduled_departure`. Filter conditions: `status` equals 'CANCELLED'. Sort results by `scheduled_departure` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `flight, route, airport`",
    "taskRu": "Из `flight, route, airport` выведите: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `scheduled_departure`. Условия отбора: `status` равно 'CANCELLED'. Отсортируйте результат по `scheduled_departure` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `flight, route, airport`",
    "hintEn": "from `route` `airport o` and to `airport d` join.",
    "hintRu": "из `route` `airport o` и к `airport d` присоединить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 162,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Ekipaj Tayinlanishi: Parvoz va Xodim",
    "story": "Muayyan parvozlarga biriktirilgan ekipaj a'zolari ro'yxati.",
    "taskUz": "`crew_assignment, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `crew_role`. Shart(lar): `flight_id` qiymati 1 ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id WHERE ca.flight_id = 1 ORDER BY e.last_name",
    "hint": "`ON e.emp_id = ca.emp_id`.",
    "tags": [
      "JOIN",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id WHERE ca.flight_id = 1 ORDER BY e.last_name"
    ],
    "task": "`crew_assignment, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `crew_role`. Shart(lar): `flight_id` qiymati 1 ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee`",
    "explanation": "`ON e.emp_id = ca.emp_id`.",
    "titleEn": "crew Tayinlanishi: flights and employees",
    "titleRu": "экипаж Tayinlanishi: рейсы и сотрудники",
    "taskEn": "From `crew_assignment, employee`, output: `first_name`, `last_name`, `crew_role`. Filter conditions: `flight_id` equals 1. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `crew_assignment, employee`",
    "taskRu": "Из `crew_assignment, employee` выведите: `first_name`, `last_name`, `crew_role`. Условия отбора: `flight_id` равно 1. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `crew_assignment, employee`",
    "hintEn": "`ON e.emp_id = ca.emp_id`.",
    "hintRu": "`ON e.emp_id = ca.emp_id`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 163,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Samolyot Bazasi Shahri va Davlati (3-Jadvalli JOIN)",
    "story": "Har bir `ACTIVE` samolyot qaysi shahar va qaysi mamlakatda joylashgan?",
    "taskUz": "`aircraft, airport, country` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `city`, `country_name`. Shart(lar): `status` qiymati 'ACTIVE' ga teng. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, airport, country`",
    "expectedSql": "SELECT a.registration, ap.city, c.country_name FROM aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE a.status = 'ACTIVE' ORDER BY a.registration",
    "hint": "`aircraft -> airport -> country` zanjirini yozing.",
    "tags": [
      "JOIN_3",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT a.registration, ap.city, c.country_name FROM aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE a.status = 'ACTIVE' ORDER BY a.registration"
    ],
    "task": "`aircraft, airport, country` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `city`, `country_name`. Shart(lar): `status` qiymati 'ACTIVE' ga teng. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, airport, country`",
    "explanation": "`aircraft -> airport -> country` zanjirini yozing.",
    "titleEn": "Aircraft: Multi-Table Report (#163)",
    "titleRu": "Самолёты: Сводный отчёт по таблицам (#163)",
    "taskEn": "From `aircraft, airport, country`, output: `registration`, `city`, `country_name`. Filter conditions: `status` equals 'ACTIVE'. Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft, airport, country`",
    "taskRu": "Из `aircraft, airport, country` выведите: `registration`, `city`, `country_name`. Условия отбора: `status` равно 'ACTIVE'. Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, airport, country`",
    "hintEn": "`aircraft -> airport -> country` chain write.",
    "hintRu": "`aircraft -> airport -> country` цепочка написать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 164,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz Samolyot Samolyot Turi (3-Jadvalli JOIN)",
    "story": "2025-yil 1-aprel parvozlarining aniq samolyot modeli (`t.model`).",
    "taskUz": "`flight, aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `registration`, `model`. Shart(lar): `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-02'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, a.registration, t.model FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02' ORDER BY f.scheduled_departure",
    "hint": "`aircraft` orqali `aircraft_type` ga ulaning.",
    "tags": [
      "JOIN_3",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT f.flight_no, a.registration, t.model FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `registration`, `model`. Shart(lar): `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-02'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, aircraft_type`",
    "explanation": "`aircraft` orqali `aircraft_type` ga ulaning.",
    "titleEn": "Flights: Multi-Table Report (#164)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#164)",
    "taskEn": "From `flight, aircraft, aircraft_type`, output: `flight_no`, `registration`, `model`. Filter conditions: `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-02'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, aircraft, aircraft_type`",
    "taskRu": "Из `flight, aircraft, aircraft_type` выведите: `flight_no`, `registration`, `model`. Условия отбора: `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-02'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, aircraft, aircraft_type`",
    "hintEn": "`aircraft` using to `aircraft_type` join.",
    "hintRu": "`aircraft` через к `aircraft_type` присоединить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 165,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Yo'lovchi Mamlakat Bron (3-Jadvalli JOIN)",
    "story": "`Middle East` mintaqasi yo'lovchilarining `CONFIRMED` bronlari.",
    "taskUz": "`booking, passenger, country` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `last_name`, `country_name`, `total_amount`. Shart(lar): `region` qiymati 'Middle East' ga teng; `status` qiymati 'CONFIRMED' ga teng. Natijani `total_amount` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking, passenger, country`",
    "expectedSql": "SELECT b.booking_ref, p.last_name, c.country_name, b.total_amount FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id JOIN country c ON c.country_code = p.country_code WHERE c.region = 'Middle East' AND b.status = 'CONFIRMED' ORDER BY b.total_amount DESC",
    "hint": "`booking -> passenger -> country` zanjiri.",
    "tags": [
      "JOIN_3",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT b.booking_ref, p.last_name, c.country_name, b.total_amount FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id JOIN country c ON c.country_code = p.country_code WHERE c.region = 'Middle East' AND b.status = 'CONFIRMED' ORDER BY b.total_amount DESC"
    ],
    "task": "`booking, passenger, country` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `last_name`, `country_name`, `total_amount`. Shart(lar): `region` qiymati 'Middle East' ga teng; `status` qiymati 'CONFIRMED' ga teng. Natijani `total_amount` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking, passenger, country`",
    "explanation": "`booking -> passenger -> country` zanjiri.",
    "titleEn": "Bookings: Multi-Table Report (#165)",
    "titleRu": "Бронирования: Сводный отчёт по таблицам (#165)",
    "taskEn": "From `booking, passenger, country`, output: `booking_ref`, `last_name`, `country_name`, `total_amount`. Filter conditions: `region` equals 'Middle East'; `status` equals 'CONFIRMED'. Sort results by `total_amount` (descending).\n\n📋 **Source Table(s):** `booking, passenger, country`",
    "taskRu": "Из `booking, passenger, country` выведите: `booking_ref`, `last_name`, `country_name`, `total_amount`. Условия отбора: `region` равно 'Middle East'; `status` равно 'CONFIRMED'. Отсортируйте результат по `total_amount` (по убыванию).\n\n📋 **Исходные таблицы:** `booking, passenger, country`",
    "hintEn": "`booking -> passenger -> country` chain.",
    "hintRu": "`booking -> passenger -> country` цепочка.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 166,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Sana va Soat Formatlash",
    "story": "Mock Q4 talabi: `scheduled_departure` ni `'DD/MM/YYYY HH24:MI'` ko'rinishiga keltiring.",
    "taskUz": "`flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure",
    "hint": "`TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI')` funksiyasini qo'llang.",
    "tags": [
      "TO_CHAR",
      "FORMAT",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "explanation": "`TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI')` funksiyasini qo'llang.",
    "titleEn": "with count and hour formatting",
    "titleRu": "с посчитать и час форматирование",
    "taskEn": "From `flight, aircraft`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`). Filter conditions: `registration` equals 'G-SKEB'; `status` equals 'COMPLETED'. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "Из `flight, aircraft` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`). Условия отбора: `registration` равно 'G-SKEB'; `status` равно 'COMPLETED'. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, aircraft`",
    "hintEn": "`TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI')` function apply.",
    "hintRu": "`TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI')` функция применить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 167,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "INTERVAL Ayirish: Check-in Yopilish Vaqti (- 35 minutes)",
    "story": "Mock Q4 qoidasi: Check-in uchishdan 35 daqiqa oldin yopiladi (`scheduled_departure - INTERVAL '35 minutes'`).",
    "taskUz": "`flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'HH24:MI'` formatida (`dep_time`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'HH24:MI') AS dep_time, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`f.scheduled_departure - INTERVAL '35 minutes'` ni `TO_CHAR(..., 'HH24:MI')` ichiga bering.",
    "tags": [
      "INTERVAL",
      "TO_CHAR",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'HH24:MI') AS dep_time, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'HH24:MI'` formatida (`dep_time`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "explanation": "`f.scheduled_departure - INTERVAL '35 minutes'` ni `TO_CHAR(..., 'HH24:MI')` ichiga bering.",
    "titleEn": "INTERVAL subtraction: Check-in closing time (- 35 minutes)",
    "titleRu": "INTERVAL вычитание: Check-in закрытия время (- 35 minutes)",
    "taskEn": "From `flight, aircraft`, output: `flight_no`, `scheduled_departure` formatted as `'HH24:MI'` (`dep_time`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`). Filter conditions: `registration` equals 'G-SKEB'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "Из `flight, aircraft` выведите: `flight_no`, `scheduled_departure` в формате `'HH24:MI'` (`dep_time`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`). Условия отбора: `registration` равно 'G-SKEB'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, aircraft`",
    "hintEn": "`f.scheduled_departure - INTERVAL '35 minutes'` `TO_CHAR(..., 'HH24:MI')` into give.",
    "hintRu": "`f.scheduled_departure - INTERVAL '35 minutes'` `TO_CHAR(..., 'HH24:MI')` внутрь дать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 168,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz Davomiyligini Daqiqalarda Hisoblash",
    "story": "PostgreSQL da `timestamp - timestamp` natijasi `INTERVAL` bo'ladi. Uni soniyalarga o'tkazib 60 ga bo'lsak, butun daqiqalar chiqadi!",
    "taskUz": "`flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "SELECT f.flight_no, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure",
    "hint": "`ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)`.",
    "tags": [
      "EXTRACT_EPOCH",
      "ROUND",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "explanation": "`ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)`.",
    "titleEn": "flights duration minutes calculate",
    "titleRu": "рейсы длительность минуты вычислить",
    "taskEn": "From `flight, aircraft`, output: `flight_no`, duration in whole minutes (`block_minutes`). Filter conditions: `registration` equals 'G-SKEB'; `status` equals 'COMPLETED'. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "Из `flight, aircraft` выведите: `flight_no`, длительность в целых минутах (`block_minutes`). Условия отбора: `registration` равно 'G-SKEB'; `status` равно 'COMPLETED'. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, aircraft`",
    "hintEn": "`ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)`.",
    "hintRu": "`ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 169,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Bron Qilingan Sana va Soat Formatlash",
    "story": "`WEB` kanalidan qilingan tasdiqlangan bronlar vaqtini `'DD/MM/YYYY HH24:MI'` formatida chiqaring.",
    "taskUz": "`booking, passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `last_name`, `booked_at` `'DD/MM/YYYY HH24:MI'` formatida (`booked_time`). Shart(lar): `channel` qiymati 'WEB' ga teng; `status` qiymati 'CONFIRMED' ga teng. Natijani `booked_at` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "expectedSql": "SELECT b.booking_ref, p.last_name, TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id WHERE b.channel = 'WEB' AND b.status = 'CONFIRMED' ORDER BY b.booked_at DESC LIMIT 15",
    "hint": "`TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI')`.",
    "tags": [
      "TO_CHAR",
      "BOOKING"
    ],
    "solutions": [
      "SELECT b.booking_ref, p.last_name, TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id WHERE b.channel = 'WEB' AND b.status = 'CONFIRMED' ORDER BY b.booked_at DESC LIMIT 15"
    ],
    "task": "`booking, passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `last_name`, `booked_at` `'DD/MM/YYYY HH24:MI'` formatida (`booked_time`). Shart(lar): `channel` qiymati 'WEB' ga teng; `status` qiymati 'CONFIRMED' ga teng. Natijani `booked_at` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "explanation": "`TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI')`.",
    "titleEn": "bookings Qilingan count and hour formatting",
    "titleRu": "бронирования Qilingan посчитать и час форматирование",
    "taskEn": "From `booking, passenger`, output: `booking_ref`, `last_name`, `booked_at` formatted as `'DD/MM/YYYY HH24:MI'` (`booked_time`). Filter conditions: `channel` equals 'WEB'; `status` equals 'CONFIRMED'. Sort results by `booked_at` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `booking, passenger`",
    "taskRu": "Из `booking, passenger` выведите: `booking_ref`, `last_name`, `booked_at` в формате `'DD/MM/YYYY HH24:MI'` (`booked_time`). Условия отбора: `channel` равно 'WEB'; `status` равно 'CONFIRMED'. Отсортируйте результат по `booked_at` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `booking, passenger`",
    "hintEn": "`TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI')`.",
    "hintRu": "`TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI')`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 170,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Qo'nishga 20 Daqiqa Qolgandagi Signal Vaqti",
    "story": "Yo'lovchilarga qo'nishdan 20 daqiqa oldin xabar beriladi (`scheduled_arrival - INTERVAL '20 minutes'`).",
    "taskUz": "`flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_arrival` `'HH24:MI'` formatida (`arr_time`), `scheduled_arrival` dan 20 minutes oldingi vaqt `'HH24:MI'` formatida (`cabin_prep`). Shart(lar): `registration` qiymati 'G-SKAA' ga teng; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_arrival, 'HH24:MI') AS arr_time, TO_CHAR(f.scheduled_arrival - INTERVAL '20 minutes', 'HH24:MI') AS cabin_prep FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKAA' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure LIMIT 15",
    "hint": "`f.scheduled_arrival - INTERVAL '20 minutes'` yozing.",
    "tags": [
      "INTERVAL",
      "TO_CHAR",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_arrival, 'HH24:MI') AS arr_time, TO_CHAR(f.scheduled_arrival - INTERVAL '20 minutes', 'HH24:MI') AS cabin_prep FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKAA' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure LIMIT 15"
    ],
    "task": "`flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_arrival` `'HH24:MI'` formatida (`arr_time`), `scheduled_arrival` dan 20 minutes oldingi vaqt `'HH24:MI'` formatida (`cabin_prep`). Shart(lar): `registration` qiymati 'G-SKAA' ga teng; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "explanation": "`f.scheduled_arrival - INTERVAL '20 minutes'` yozing.",
    "titleEn": "Qo'nishga 20 minutes Qolgandagi Signal time",
    "titleRu": "Qo'nishga 20 минуты Qolgandagi Signal время",
    "taskEn": "From `flight, aircraft`, output: `flight_no`, `scheduled_arrival` formatted as `'HH24:MI'` (`arr_time`), `scheduled_arrival` minus 20 minutes formatted as `'HH24:MI'` (`cabin_prep`). Filter conditions: `registration` equals 'G-SKAA'; `status` equals 'COMPLETED'. Sort results by `scheduled_departure` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "Из `flight, aircraft` выведите: `flight_no`, `scheduled_arrival` в формате `'HH24:MI'` (`arr_time`), `scheduled_arrival` минус 20 minutes в формате `'HH24:MI'` (`cabin_prep`). Условия отбора: `registration` равно 'G-SKAA'; `status` равно 'COMPLETED'. Отсортируйте результат по `scheduled_departure` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `flight, aircraft`",
    "hintEn": "`f.scheduled_arrival - INTERVAL '20 minutes'` write.",
    "hintRu": "`f.scheduled_arrival - INTERVAL '20 minutes'` написать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 171,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Haqiqiy Uchish Vaqti Rejadagi Uchish Vaqti",
    "story": "Parvoz necha daqiqa kechikib uchganini `actual_departure - scheduled_departure` orqali topamiz.",
    "taskUz": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_min`). Shart(lar): `origin_code` qiymati 'LHR' ga teng; `status` qiymati 'COMPLETED' ga teng. Natijani `delay_min` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'LHR' AND f.status = 'COMPLETED' ORDER BY delay_min DESC LIMIT 15",
    "hint": "`EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60`.",
    "tags": [
      "EXTRACT_EPOCH",
      "JOIN",
      "DELAY"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'LHR' AND f.status = 'COMPLETED' ORDER BY delay_min DESC LIMIT 15"
    ],
    "task": "`flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `destination_code`, uchish kechikishi butun daqiqalarda (`delay_min`). Shart(lar): `origin_code` qiymati 'LHR' ga teng; `status` qiymati 'COMPLETED' ga teng. Natijani `delay_min` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "explanation": "`EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60`.",
    "titleEn": "actual departed time Rejadagi departed time",
    "titleRu": "фактический вылетел время Rejadagi вылетел время",
    "taskEn": "From `flight, route`, output: `flight_no`, `destination_code`, departure delay in whole minutes (`delay_min`). Filter conditions: `origin_code` equals 'LHR'; `status` equals 'COMPLETED'. Sort results by `delay_min` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `flight, route`",
    "taskRu": "Из `flight, route` выведите: `flight_no`, `destination_code`, задержка вылета в целых минутах (`delay_min`). Условия отбора: `origin_code` равно 'LHR'; `status` равно 'COMPLETED'. Отсортируйте результат по `delay_min` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `flight, route`",
    "hintEn": "`EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60`.",
    "hintRu": "`EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 172,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz, Shaharlar va Samolyot Modeli",
    "story": "Endi 5 ta jadvalni (`flight`, `route`, `airport o`, `airport d`, `aircraft`, `aircraft_type`) bog'laymiz.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `model`. Shart(lar): `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-05'` dan kichik; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, t.model FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-05' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure",
    "hint": "Har bir JOIN zanjirida to'g'ri FK larni ulang (`route_id`, `origin_code`, `destination_code`, `aircraft_id`, `type_code`).",
    "tags": [
      "JOIN_6",
      "MULTI_JOIN",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, t.model FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-05' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `model`. Shart(lar): `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-05'` dan kichik; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type`",
    "explanation": "Har bir JOIN zanjirida to'g'ri FK larni ulang (`route_id`, `origin_code`, `destination_code`, `aircraft_id`, `type_code`).",
    "titleEn": "Flights: Multi-Table Report (#172)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#172)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type`, output: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `model`. Filter conditions: `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-05'`; `status` equals 'COMPLETED'. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type` выведите: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `model`. Условия отбора: `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-05'`; `status` равно 'COMPLETED'. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type`",
    "hintEn": "each JOIN chain to'g'ri FK join (`route_id`, `origin_code`, `destination_code`, `aircraft_id`, `type_code`).",
    "hintRu": "для каждого JOIN цепочка to'g'ri FK соединить (`route_id`, `origin_code`, `destination_code`, `aircraft_id`, `type_code`).",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 173,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Samolyot Yetkazilgan Sanani Formatida Chiqarish",
    "story": "Har bir `B788` samolyoti va uning turini bog'lab, sanani `'DD/MM/YYYY'` formatida chiqaring.",
    "taskUz": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `model`, `delivery_date` `'DD/MM/YYYY'` formatida (`delivered_on`). Shart(lar): `type_code` qiymati 'B788' ga teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT a.registration, t.model, TO_CHAR(a.delivery_date, 'DD/MM/YYYY') AS delivered_on FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.type_code = 'B788' ORDER BY a.delivery_date",
    "hint": "`TO_CHAR(a.delivery_date, 'DD/MM/YYYY')`.",
    "tags": [
      "TO_CHAR",
      "JOIN",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT a.registration, t.model, TO_CHAR(a.delivery_date, 'DD/MM/YYYY') AS delivered_on FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.type_code = 'B788' ORDER BY a.delivery_date"
    ],
    "task": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `model`, `delivery_date` `'DD/MM/YYYY'` formatida (`delivered_on`). Shart(lar): `type_code` qiymati 'B788' ga teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`TO_CHAR(a.delivery_date, 'DD/MM/YYYY')`.",
    "titleEn": "aircraft delivered count in format display",
    "titleRu": "самолёты доставлен посчитать в формате вывести",
    "taskEn": "From `aircraft, aircraft_type`, output: `registration`, `model`, `delivery_date` formatted as `'DD/MM/YYYY'` (`delivered_on`). Filter conditions: `type_code` equals 'B788'. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "Из `aircraft, aircraft_type` выведите: `registration`, `model`, `delivery_date` в формате `'DD/MM/YYYY'` (`delivered_on`). Условия отбора: `type_code` равно 'B788'. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`TO_CHAR(a.delivery_date, 'DD/MM/YYYY')`.",
    "hintRu": "`TO_CHAR(a.delivery_date, 'DD/MM/YYYY')`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 174,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Boshqaruvchisi va Baza Shahri Bilan Kapitanlar",
    "story": "Kapitan, uning bazasi joylashgan shahar (`airport`) va uning menejeri (`employee m`) ni bog'lang.",
    "taskUz": "`employee, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), `city` (`hub_city`), `last_name` (`manager_name`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, airport`",
    "expectedSql": "SELECT c.first_name || ' ' || c.last_name AS captain, ap.city AS hub_city, m.last_name AS manager_name FROM employee c JOIN airport ap ON ap.airport_code = c.base_airport JOIN employee m ON m.emp_id = c.manager_id WHERE c.job_title = 'CAPTAIN' ORDER BY c.last_name",
    "hint": "Self-join + `airport` join birgalikda.",
    "tags": [
      "SELF_JOIN",
      "JOIN_3",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT c.first_name || ' ' || c.last_name AS captain, ap.city AS hub_city, m.last_name AS manager_name FROM employee c JOIN airport ap ON ap.airport_code = c.base_airport JOIN employee m ON m.emp_id = c.manager_id WHERE c.job_title = 'CAPTAIN' ORDER BY c.last_name"
    ],
    "task": "`employee, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), `city` (`hub_city`), `last_name` (`manager_name`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, airport`",
    "explanation": "Self-join + `airport` join birgalikda.",
    "titleEn": "Employees: Multi-Table Report (#174)",
    "titleRu": "Сотрудники: Сводный отчёт по таблицам (#174)",
    "taskEn": "From `employee, airport`, output: `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), `city` (`hub_city`), `last_name` (`manager_name`). Filter conditions: `job_title` equals 'CAPTAIN'. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee, airport`",
    "taskRu": "Из `employee, airport` выведите: `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), `city` (`hub_city`), `last_name` (`manager_name`). Условия отбора: `job_title` равно 'CAPTAIN'. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee, airport`",
    "hintEn": "Self-join + `airport` join together.",
    "hintRu": "Self-join + `airport` join совместно.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 175,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Ekipaj va Ularning Bazasi Shahri",
    "story": "3-reys (`flight_id = 3`) ekipaji a'zolari va ularning tayanch shahri.",
    "taskUz": "`crew_assignment, employee, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`crew_member`), `crew_role`, `city`. Shart(lar): `flight_id` qiymati 3 ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee, airport`",
    "expectedSql": "SELECT e.first_name || ' ' || e.last_name AS crew_member, ca.crew_role, ap.city FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN airport ap ON ap.airport_code = e.base_airport WHERE ca.flight_id = 3 ORDER BY e.last_name",
    "hint": "`crew_assignment -> employee -> airport` zanjiri.",
    "tags": [
      "JOIN_3",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT e.first_name || ' ' || e.last_name AS crew_member, ca.crew_role, ap.city FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN airport ap ON ap.airport_code = e.base_airport WHERE ca.flight_id = 3 ORDER BY e.last_name"
    ],
    "task": "`crew_assignment, employee, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`crew_member`), `crew_role`, `city`. Shart(lar): `flight_id` qiymati 3 ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee, airport`",
    "explanation": "`crew_assignment -> employee -> airport` zanjiri.",
    "titleEn": "Crew Assignments: Multi-Table Report (#175)",
    "titleRu": "Назначения экипажа: Сводный отчёт по таблицам (#175)",
    "taskEn": "From `crew_assignment, employee, airport`, output: `first_name` and `last_name` joined with a space (`' '`) between them (`crew_member`), `crew_role`, `city`. Filter conditions: `flight_id` equals 3. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `crew_assignment, employee, airport`",
    "taskRu": "Из `crew_assignment, employee, airport` выведите: `first_name` и `last_name`, объединённые через пробел (`' '`) (`crew_member`), `crew_role`, `city`. Условия отбора: `flight_id` равно 3. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `crew_assignment, employee, airport`",
    "hintEn": "`crew_assignment -> employee -> airport` chain.",
    "hintRu": "`crew_assignment -> employee -> airport` цепочка.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 176,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvozdan 2 Soat Oldingi Brifing Vaqti (INTERVAL '2 hours')",
    "story": "Kapitanlar uchishdan 2 soat oldin brifingga kirishi shart.",
    "taskUz": "`flight, employee, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `last_name` (`captain`), `scheduled_departure` dan 2 hours oldingi vaqt `'DD/MM/YYYY HH24:MI'` formatida (`briefing_time`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `origin_code` qiymati 'TAS' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, employee, route`",
    "expectedSql": "SELECT f.flight_no, c.last_name AS captain, TO_CHAR(f.scheduled_departure - INTERVAL '2 hours', 'DD/MM/YYYY HH24:MI') AS briefing_time FROM flight f JOIN employee c ON c.emp_id = f.captain_id JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND r.origin_code = 'TAS' ORDER BY f.scheduled_departure LIMIT 15",
    "hint": "`f.scheduled_departure - INTERVAL '2 hours'` ishlating.",
    "tags": [
      "INTERVAL",
      "TO_CHAR",
      "TAS"
    ],
    "solutions": [
      "SELECT f.flight_no, c.last_name AS captain, TO_CHAR(f.scheduled_departure - INTERVAL '2 hours', 'DD/MM/YYYY HH24:MI') AS briefing_time FROM flight f JOIN employee c ON c.emp_id = f.captain_id JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND r.origin_code = 'TAS' ORDER BY f.scheduled_departure LIMIT 15"
    ],
    "task": "`flight, employee, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `last_name` (`captain`), `scheduled_departure` dan 2 hours oldingi vaqt `'DD/MM/YYYY HH24:MI'` formatida (`briefing_time`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `origin_code` qiymati 'TAS' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, employee, route`",
    "explanation": "`f.scheduled_departure - INTERVAL '2 hours'` ishlating.",
    "titleEn": "flights 2 hour previous Brifing time (INTERVAL '2 hours')",
    "titleRu": "рейсы 2 час предыдущий Brifing время (INTERVAL '2 hours')",
    "taskEn": "From `flight, employee, route`, output: `flight_no`, `last_name` (`captain`), `scheduled_departure` minus 2 hours formatted as `'DD/MM/YYYY HH24:MI'` (`briefing_time`). Filter conditions: `status` equals 'COMPLETED'; `origin_code` equals 'TAS'. Sort results by `scheduled_departure` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `flight, employee, route`",
    "taskRu": "Из `flight, employee, route` выведите: `flight_no`, `last_name` (`captain`), `scheduled_departure` минус 2 hours в формате `'DD/MM/YYYY HH24:MI'` (`briefing_time`). Условия отбора: `status` равно 'COMPLETED'; `origin_code` равно 'TAS'. Отсортируйте результат по `scheduled_departure` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `flight, employee, route`",
    "hintEn": "`f.scheduled_departure - INTERVAL '2 hours'` use.",
    "hintRu": "`f.scheduled_departure - INTERVAL '2 hours'` использовать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 177,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Samolyot Turining O'rindiqlari va Flot Ro'yxati",
    "story": "`aircraft` va `aircraft_type` bog'lab, 250+ ekonom o'rindiqli `ACTIVE` samolyotlarni toping.",
    "taskUz": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `model`, `seats_economy`, `home_base`. Shart(lar): `seats_economy` qiymati 250 dan katta yoki teng; `status` qiymati 'ACTIVE' ga teng. Natijani `seats_economy` bo'yicha kamayish, teng bo'lsa `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT a.registration, t.model, t.seats_economy, a.home_base FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE t.seats_economy >= 250 AND a.status = 'ACTIVE' ORDER BY t.seats_economy DESC, a.registration",
    "hint": "`JOIN aircraft_type t ON t.type_code = a.type_code`.",
    "tags": [
      "JOIN",
      "AIRCRAFT",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT a.registration, t.model, t.seats_economy, a.home_base FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE t.seats_economy >= 250 AND a.status = 'ACTIVE' ORDER BY t.seats_economy DESC, a.registration"
    ],
    "task": "`aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `model`, `seats_economy`, `home_base`. Shart(lar): `seats_economy` qiymati 250 dan katta yoki teng; `status` qiymati 'ACTIVE' ga teng. Natijani `seats_economy` bo'yicha kamayish, teng bo'lsa `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "explanation": "`JOIN aircraft_type t ON t.type_code = a.type_code`.",
    "titleEn": "aircraft type seats and fleet list",
    "titleRu": "самолёты тип места и флот список",
    "taskEn": "From `aircraft, aircraft_type`, output: `registration`, `model`, `seats_economy`, `home_base`. Filter conditions: `seats_economy` is greater than or equal to 250; `status` equals 'ACTIVE'. Sort results by `seats_economy` (descending), then `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "Из `aircraft, aircraft_type` выведите: `registration`, `model`, `seats_economy`, `home_base`. Условия отбора: `seats_economy` больше или равно 250; `status` равно 'ACTIVE'. Отсортируйте результат по `seats_economy` (по убыванию), затем по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "hintEn": "`JOIN aircraft_type t ON t.type_code = a.type_code`.",
    "hintRu": "`JOIN aircraft_type t ON t.type_code = a.type_code`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 178,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Chipta Narxi Yo'nalish Asosiy Narxi",
    "story": "Sotilgan chipta narxi (`t.price`) yo'nalish bazaviy narxi (`r.base_fare`) dan qancha farq qiladi?",
    "taskUz": "`ticket, flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `origin_code`, `destination_code`, `price`, `base_fare`, `price` dan `base_fare` ayirmasi (2 o'nlik xonagacha yaxlitlab) (`diff`). Shart(lar): `fare_class` qiymati 'ECONOMY' ga teng; `checked_in` qiymati TRUE ga teng. Natijani `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, flight, route`",
    "expectedSql": "SELECT t.ticket_id, r.origin_code, r.destination_code, t.price, r.base_fare, ROUND(t.price - r.base_fare, 2) AS diff FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN route r ON r.route_id = f.route_id WHERE t.fare_class = 'ECONOMY' AND t.checked_in = TRUE ORDER BY t.ticket_id LIMIT 15",
    "hint": "`ticket -> flight -> route` zanjiri orqali ulaning.",
    "tags": [
      "JOIN_3",
      "TICKET",
      "ROUTE"
    ],
    "solutions": [
      "SELECT t.ticket_id, r.origin_code, r.destination_code, t.price, r.base_fare, ROUND(t.price - r.base_fare, 2) AS diff FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN route r ON r.route_id = f.route_id WHERE t.fare_class = 'ECONOMY' AND t.checked_in = TRUE ORDER BY t.ticket_id LIMIT 15"
    ],
    "task": "`ticket, flight, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `origin_code`, `destination_code`, `price`, `base_fare`, `price` dan `base_fare` ayirmasi (2 o'nlik xonagacha yaxlitlab) (`diff`). Shart(lar): `fare_class` qiymati 'ECONOMY' ga teng; `checked_in` qiymati TRUE ga teng. Natijani `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, flight, route`",
    "explanation": "`ticket -> flight -> route` zanjiri orqali ulaning.",
    "titleEn": "tickets price routes main price",
    "titleRu": "билеты цена маршруты основной цена",
    "taskEn": "From `ticket, flight, route`, output: `ticket_id`, `origin_code`, `destination_code`, `price`, `base_fare`, `price` minus `base_fare` (rounded to 2 decimals) (`diff`). Filter conditions: `fare_class` equals 'ECONOMY'; `checked_in` equals TRUE. Sort results by `ticket_id` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `ticket, flight, route`",
    "taskRu": "Из `ticket, flight, route` выведите: `ticket_id`, `origin_code`, `destination_code`, `price`, `base_fare`, `price` минус `base_fare` (округлено до 2 знака) (`diff`). Условия отбора: `fare_class` равно 'ECONOMY'; `checked_in` равно TRUE. Отсортируйте результат по `ticket_id` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `ticket, flight, route`",
    "hintEn": "`ticket -> flight -> route` chain using join.",
    "hintRu": "`ticket -> flight -> route` цепочка через присоединить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 179,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "4-Jadvalli Ta'mir Hisoboti",
    "story": "2025-yil aprel oyida qaysi modeldagi samolyotlarga qaysi muhandislar xizmat ko'rsatdi?",
    "taskUz": "`maintenance_event, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `model`, `last_name` (`engineer`), `event_date` `'DD/MM/YYYY'` formatida (`ev_date`), `cost`. Shart(lar): `event_date` qiymati `'2025-04-01'` dan katta yoki teng; `event_date` qiymati `'2025-05-01'` dan kichik. Natijani `event_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT a.registration, t.model, e.last_name AS engineer, TO_CHAR(m.event_date, 'DD/MM/YYYY') AS ev_date, m.cost FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee e ON e.emp_id = m.engineer_id WHERE m.event_date >= DATE '2025-04-01' AND m.event_date < DATE '2025-05-01' ORDER BY m.event_date",
    "hint": "4 ta jadvalni `INNER JOIN` bilan ulang.",
    "tags": [
      "JOIN_4",
      "TO_CHAR",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, t.model, e.last_name AS engineer, TO_CHAR(m.event_date, 'DD/MM/YYYY') AS ev_date, m.cost FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee e ON e.emp_id = m.engineer_id WHERE m.event_date >= DATE '2025-04-01' AND m.event_date < DATE '2025-05-01' ORDER BY m.event_date"
    ],
    "task": "`maintenance_event, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `model`, `last_name` (`engineer`), `event_date` `'DD/MM/YYYY'` formatida (`ev_date`), `cost`. Shart(lar): `event_date` qiymati `'2025-04-01'` dan katta yoki teng; `event_date` qiymati `'2025-05-01'` dan kichik. Natijani `event_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft, aircraft_type, employee`",
    "explanation": "4 ta jadvalni `INNER JOIN` bilan ulang.",
    "titleEn": "4-table maintenance report",
    "titleRu": "4-табличный техобслуживание отчёт",
    "taskEn": "From `maintenance_event, aircraft, aircraft_type, employee`, output: `registration`, `model`, `last_name` (`engineer`), `event_date` formatted as `'DD/MM/YYYY'` (`ev_date`), `cost`. Filter conditions: `event_date` is greater than or equal to `'2025-04-01'`; `event_date` is less than `'2025-05-01'`. Sort results by `event_date` (ascending).\n\n📋 **Source Table(s):** `maintenance_event, aircraft, aircraft_type, employee`",
    "taskRu": "Из `maintenance_event, aircraft, aircraft_type, employee` выведите: `registration`, `model`, `last_name` (`engineer`), `event_date` в формате `'DD/MM/YYYY'` (`ev_date`), `cost`. Условия отбора: `event_date` больше или равно `'2025-04-01'`; `event_date` меньше `'2025-05-01'`. Отсортируйте результат по `event_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `maintenance_event, aircraft, aircraft_type, employee`",
    "hintEn": "4 ta table `INNER JOIN` with join.",
    "hintRu": "4 ta таблица `INNER JOIN` с соединить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 180,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Xodim Staji va Salary Band Birgalikda",
    "story": "Xodimning `salary_band` darajasi va `hire_date` formati.",
    "taskUz": "`employee, salary_band` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`staff`), `band_name`, `hire_date` `'DD/MM/YYYY'` formatida (`hired`), `salary`. Shart(lar): `band_name` qiymati 'Band 4' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "expectedSql": "SELECT e.first_name || ' ' || e.last_name AS staff, sb.band_name, TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired, e.salary FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary WHERE sb.band_name = 'Band 4' ORDER BY e.salary DESC",
    "hint": "`BETWEEN sb.low_salary AND sb.high_salary` + `TO_CHAR`.",
    "tags": [
      "NON_EQUI_JOIN",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT e.first_name || ' ' || e.last_name AS staff, sb.band_name, TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired, e.salary FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary WHERE sb.band_name = 'Band 4' ORDER BY e.salary DESC"
    ],
    "task": "`employee, salary_band` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`staff`), `band_name`, `hire_date` `'DD/MM/YYYY'` formatida (`hired`), `salary`. Shart(lar): `band_name` qiymati 'Band 4' ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "explanation": "`BETWEEN sb.low_salary AND sb.high_salary` + `TO_CHAR`.",
    "titleEn": "employees tenure and Salary Band together",
    "titleRu": "сотрудники стаж и Salary Band совместно",
    "taskEn": "From `employee, salary_band`, output: `first_name` and `last_name` joined with a space (`' '`) between them (`staff`), `band_name`, `hire_date` formatted as `'DD/MM/YYYY'` (`hired`), `salary`. Filter conditions: `band_name` equals 'Band 4'. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee, salary_band`",
    "taskRu": "Из `employee, salary_band` выведите: `first_name` и `last_name`, объединённые через пробел (`' '`) (`staff`), `band_name`, `hire_date` в формате `'DD/MM/YYYY'` (`hired`), `salary`. Условия отбора: `band_name` равно 'Band 4'. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee, salary_band`",
    "hintEn": "`BETWEEN sb.low_salary AND sb.high_salary` + `TO_CHAR`.",
    "hintRu": "`BETWEEN sb.low_salary AND sb.high_salary` + `TO_CHAR`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 181,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz Yo'nalishining Shaharlararo Masofasi va Kechikishi (4-Jadval)",
    "story": "`flight -> route -> airport o, airport d` orqali yanvar oyidagi kechikish va masofani bog'laymiz.",
    "taskUz": "`flight, route, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `distance_km`, uchish kechikishi butun daqiqalarda (`delay_min`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-01-06'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport`",
    "expectedSql": "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, r.distance_km, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06' ORDER BY f.scheduled_departure",
    "hint": "Ikkita `airport` aliasidan (`o` va `d`) foydalaning.",
    "tags": [
      "JOIN_4",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, r.distance_km, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `distance_km`, uchish kechikishi butun daqiqalarda (`delay_min`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-01-06'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport`",
    "explanation": "Ikkita `airport` aliasidan (`o` va `d`) foydalaning.",
    "titleEn": "flights routes Shaharlararo distance and delay (4-table)",
    "titleRu": "рейсы маршруты Shaharlararo дистанция и задержка (4-табличный)",
    "taskEn": "From `flight, route, airport`, output: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `distance_km`, departure delay in whole minutes (`delay_min`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-01-06'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport`",
    "taskRu": "Из `flight, route, airport` выведите: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `distance_km`, задержка вылета в целых минутах (`delay_min`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-01-06'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport`",
    "hintEn": "two `airport` alias (`o` and `d`) use.",
    "hintRu": "два `airport` псевдоним (`o` и `d`) использовать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 182,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Chipta Parvoz Samolyot Yo'lovchi (4-Jadvalli JOIN)",
    "story": "`G-SKEB` samolyoti parvozlariga chipta olgan yo'lovchilar ro'yxati.",
    "taskUz": "`ticket, flight, aircraft, booking, passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`passenger`), `fare_class`, `price`. Shart(lar): `registration` qiymati 'G-SKEB' ga teng. Natijani `flight_id` bo'yicha o'sish, teng bo'lsa `ticket_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `ticket, flight, aircraft, booking, passenger`",
    "expectedSql": "SELECT f.flight_no, p.first_name || ' ' || p.last_name AS passenger, t.fare_class, t.price FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE a.registration = 'G-SKEB' ORDER BY f.flight_id, t.ticket_id",
    "hint": "5 ta jadvalni `PK-FK` orqali bog'lang.",
    "tags": [
      "JOIN_5",
      "TICKET"
    ],
    "solutions": [
      "SELECT f.flight_no, p.first_name || ' ' || p.last_name AS passenger, t.fare_class, t.price FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE a.registration = 'G-SKEB' ORDER BY f.flight_id, t.ticket_id"
    ],
    "task": "`ticket, flight, aircraft, booking, passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`passenger`), `fare_class`, `price`. Shart(lar): `registration` qiymati 'G-SKEB' ga teng. Natijani `flight_id` bo'yicha o'sish, teng bo'lsa `ticket_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `ticket, flight, aircraft, booking, passenger`",
    "explanation": "5 ta jadvalni `PK-FK` orqali bog'lang.",
    "titleEn": "Tickets: Multi-Table Report (#182)",
    "titleRu": "Билеты: Сводный отчёт по таблицам (#182)",
    "taskEn": "From `ticket, flight, aircraft, booking, passenger`, output: `flight_no`, `first_name` and `last_name` joined with a space (`' '`) between them (`passenger`), `fare_class`, `price`. Filter conditions: `registration` equals 'G-SKEB'. Sort results by `flight_id` (ascending), then `ticket_id` (ascending).\n\n📋 **Source Table(s):** `ticket, flight, aircraft, booking, passenger`",
    "taskRu": "Из `ticket, flight, aircraft, booking, passenger` выведите: `flight_no`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`passenger`), `fare_class`, `price`. Условия отбора: `registration` равно 'G-SKEB'. Отсортируйте результат по `flight_id` (по возрастанию), затем по `ticket_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `ticket, flight, aircraft, booking, passenger`",
    "hintEn": "5 ta table `PK-FK` using join.",
    "hintRu": "5 ta таблица `PK-FK` через соединить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 183,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Ekipaj va Parvoz Shaharlari",
    "story": "`flight_id = 2` parvozidagi ekipaj va parvoz shaharlari.",
    "taskUz": "`crew_assignment, employee, flight, route, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `city` (`destination_city`), `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`crew_name`), `crew_role`. Shart(lar): `flight_id` qiymati 2 ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee, flight, route, airport`",
    "expectedSql": "SELECT f.flight_no, d.city AS destination_city, e.first_name || ' ' || e.last_name AS crew_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN flight f ON f.flight_id = ca.flight_id JOIN route r ON r.route_id = f.route_id JOIN airport d ON d.airport_code = r.destination_code WHERE ca.flight_id = 2 ORDER BY e.last_name",
    "hint": "`crew_assignment -> flight -> route -> airport` zanjiri.",
    "tags": [
      "JOIN_5",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT f.flight_no, d.city AS destination_city, e.first_name || ' ' || e.last_name AS crew_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN flight f ON f.flight_id = ca.flight_id JOIN route r ON r.route_id = f.route_id JOIN airport d ON d.airport_code = r.destination_code WHERE ca.flight_id = 2 ORDER BY e.last_name"
    ],
    "task": "`crew_assignment, employee, flight, route, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `city` (`destination_city`), `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`crew_name`), `crew_role`. Shart(lar): `flight_id` qiymati 2 ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee, flight, route, airport`",
    "explanation": "`crew_assignment -> flight -> route -> airport` zanjiri.",
    "titleEn": "crew and flights cities",
    "titleRu": "экипаж и рейсы города",
    "taskEn": "From `crew_assignment, employee, flight, route, airport`, output: `flight_no`, `city` (`destination_city`), `first_name` and `last_name` joined with a space (`' '`) between them (`crew_name`), `crew_role`. Filter conditions: `flight_id` equals 2. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `crew_assignment, employee, flight, route, airport`",
    "taskRu": "Из `crew_assignment, employee, flight, route, airport` выведите: `flight_no`, `city` (`destination_city`), `first_name` и `last_name`, объединённые через пробел (`' '`) (`crew_name`), `crew_role`. Условия отбора: `flight_id` равно 2. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `crew_assignment, employee, flight, route, airport`",
    "hintEn": "`crew_assignment -> flight -> route -> airport` chain.",
    "hintRu": "`crew_assignment -> flight -> route -> airport` цепочка.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 184,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Haftaning Vaqti Va 15 Daqiqa Oldin Boarding",
    "story": "Boarding uchishdan 40 daqiqa oldin boshlanadi (`- INTERVAL '40 minutes'`).",
    "taskUz": "`flight, aircraft, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 40 minutes oldingi vaqt `'HH24:MI'` formatida (`boarding`), `last_name` (`captain`). Shart(lar): (`registration` qiymati 'G-SKBC' ga teng yoki `registration` qiymati 'G-SKEB' ga teng); `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 10 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '40 minutes', 'HH24:MI') AS boarding, c.last_name AS captain FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE (a.registration = 'G-SKBC' OR a.registration = 'G-SKEB') AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure LIMIT 10",
    "hint": "`(a.registration = ... OR ...)` qavs ichida yozing.",
    "tags": [
      "INTERVAL",
      "TO_CHAR",
      "JOIN_3"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '40 minutes', 'HH24:MI') AS boarding, c.last_name AS captain FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE (a.registration = 'G-SKBC' OR a.registration = 'G-SKEB') AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure LIMIT 10"
    ],
    "task": "`flight, aircraft, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 40 minutes oldingi vaqt `'HH24:MI'` formatida (`boarding`), `last_name` (`captain`). Shart(lar): (`registration` qiymati 'G-SKBC' ga teng yoki `registration` qiymati 'G-SKEB' ga teng); `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 10 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, employee`",
    "explanation": "`(a.registration = ... OR ...)` qavs ichida yozing.",
    "titleEn": "with Haftaning time and 15 minutes before Boarding",
    "titleRu": "с Haftaning время и 15 минуты до Boarding",
    "taskEn": "From `flight, aircraft, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 40 minutes formatted as `'HH24:MI'` (`boarding`), `last_name` (`captain`). Filter conditions: (`registration` equals 'G-SKBC' OR `registration` equals 'G-SKEB'); `status` equals 'COMPLETED'. Sort results by `scheduled_departure` (ascending). Return only the top 10 rows.\n\n📋 **Source Table(s):** `flight, aircraft, employee`",
    "taskRu": "Из `flight, aircraft, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 40 minutes в формате `'HH24:MI'` (`boarding`), `last_name` (`captain`). Условия отбора: (`registration` равно 'G-SKBC' ИЛИ `registration` равно 'G-SKEB'); `status` равно 'COMPLETED'. Отсортируйте результат по `scheduled_departure` (по возрастанию). Выведите только первые 10 строк.\n\n📋 **Исходные таблицы:** `flight, aircraft, employee`",
    "hintEn": "`(a.registration = ... OR ...)` parentheses inside write.",
    "hintRu": "`(a.registration = ... OR ...)` скобки внутри написать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 185,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Aeroportlar va Ularning Mamlakatlari Baza Samolyotlari",
    "story": "`aircraft -> airport -> country` va `aircraft_type` ni birgalikda ulab, 4 ta jadvalda hisobot chiqaring.",
    "taskUz": "`aircraft, aircraft_type, airport, country` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `model`, `city`, `country_name`, `delivery_date` `'YYYY-MM-DD'` formatida (`delivered`). Shart(lar): `region` qiymati 'Europe' ga teng. Natijani `registration` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type, airport, country`",
    "expectedSql": "SELECT a.registration, t.model, ap.city, c.country_name, TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE c.region = 'Europe' ORDER BY a.registration LIMIT 15",
    "hint": "`aircraft -> airport -> country` + `aircraft_type`.",
    "tags": [
      "JOIN_4",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT a.registration, t.model, ap.city, c.country_name, TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE c.region = 'Europe' ORDER BY a.registration LIMIT 15"
    ],
    "task": "`aircraft, aircraft_type, airport, country` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `model`, `city`, `country_name`, `delivery_date` `'YYYY-MM-DD'` formatida (`delivered`). Shart(lar): `region` qiymati 'Europe' ga teng. Natijani `registration` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type, airport, country`",
    "explanation": "`aircraft -> airport -> country` + `aircraft_type`.",
    "titleEn": "airports and their countries base aircraft",
    "titleRu": "аэропорты и их страны база самолёты",
    "taskEn": "From `aircraft, aircraft_type, airport, country`, output: `registration`, `model`, `city`, `country_name`, `delivery_date` formatted as `'YYYY-MM-DD'` (`delivered`). Filter conditions: `region` equals 'Europe'. Sort results by `registration` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `aircraft, aircraft_type, airport, country`",
    "taskRu": "Из `aircraft, aircraft_type, airport, country` выведите: `registration`, `model`, `city`, `country_name`, `delivery_date` в формате `'YYYY-MM-DD'` (`delivered`). Условия отбора: `region` равно 'Europe'. Отсортируйте результат по `registration` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type, airport, country`",
    "hintEn": "`aircraft -> airport -> country` + `aircraft_type`.",
    "hintRu": "`aircraft -> airport -> country` + `aircraft_type`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 186,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #1: 'G-SKEB' Uchishlari (Aprel 1–5)",
    "story": "Mock Q4 ssenariysini dastlab 1–5 aprel oralig'ida barcha 6 ta jadvalni ulab bajaramiz.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-06'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-06' ORDER BY f.scheduled_departure",
    "hint": "7 ta jadval (airport 2 marta: `o` va `d`) zanjirini to'liq yozing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "JOIN_6",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-06' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-06'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "7 ta jadval (airport 2 marta: `o` va `d`) zanjirini to'liq yozing.",
    "titleEn": "Flights: Multi-Table Report (#186)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#186)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), duration in whole minutes (`block_minutes`). Filter conditions: `registration` equals 'G-SKEB'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-06'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), длительность в целых минутах (`block_minutes`). Условия отбора: `registration` равно 'G-SKEB'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-06'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "7 ta table (airport 2 times: `o` and `d`) chain full write.",
    "hintRu": "7 ta таблица (airport 2 раз: `o` и `d`) цепочка полный написать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 187,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #2: 'G-SKEA' Uchishlari (Aprel 1–10)",
    "story": "Endi xuddi shu 6-jadvalli so'rovni `'G-SKEA'` samolyoti uchun tekshiramiz.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEA' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "Faqat `a.registration = 'G-SKEA'` ga o'zgartiring.",
    "tags": [
      "MOCK_Q4_DRILL",
      "G-SKEA"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEA' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "Faqat `a.registration = 'G-SKEA'` ga o'zgartiring.",
    "titleEn": "Flights: Multi-Table Report (#187)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#187)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), duration in whole minutes (`block_minutes`). Filter conditions: `registration` equals 'G-SKEA'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), длительность в целых минутах (`block_minutes`). Условия отбора: `registration` равно 'G-SKEA'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "only to `a.registration = 'G-SKEA'` convert.",
    "hintRu": "только к `a.registration = 'G-SKEA'` преобразовать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 188,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #3: 45 Daqiqalik Check-in Yopilish Vaqti",
    "story": "Xalqaro reyslarda check-in 45 daqiqa oldin yopiladi (`- INTERVAL '45 minutes'`).",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 45 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `is_international` qiymati TRUE ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '45 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`INTERVAL '45 minutes'` va `r.is_international = TRUE` qo'shing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "INTERVAL"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '45 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 45 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `is_international` qiymati TRUE ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "`INTERVAL '45 minutes'` va `r.is_international = TRUE` qo'shing.",
    "titleEn": "Flights: Multi-Table Report (#188)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#188)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 45 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), duration in whole minutes (`block_minutes`). Filter conditions: `registration` equals 'G-SKEB'; `is_international` equals TRUE; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 45 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), длительность в целых минутах (`block_minutes`). Условия отбора: `registration` равно 'G-SKEB'; `is_international` равно TRUE; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "`INTERVAL '45 minutes'` and `r.is_international = TRUE` add.",
    "hintRu": "`INTERVAL '45 minutes'` и `r.is_international = TRUE` добавить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 189,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #4: LHR Dan Uchgan Yanvar Boshidagi Reyslar",
    "story": "2025-yil 1–3 yanvarda Londondan (`o.airport_code = 'LHR'`) uchgan `COMPLETED` parvozlar.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `airport_code` qiymati 'LHR' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-01-04'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE o.airport_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-04' ORDER BY f.scheduled_departure",
    "hint": "`WHERE o.airport_code = 'LHR'` shartini qo'llang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "LHR"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE o.airport_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-04' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `airport_code` qiymati 'LHR' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-01-04'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "`WHERE o.airport_code = 'LHR'` shartini qo'llang.",
    "titleEn": "Flights: Multi-Table Report (#189)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#189)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), duration in whole minutes (`block_minutes`). Filter conditions: `airport_code` equals 'LHR'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-01-04'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), длительность в целых минутах (`block_minutes`). Условия отбора: `airport_code` равно 'LHR'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-01-04'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "`WHERE o.airport_code = 'LHR'` condition apply.",
    "hintRu": "`WHERE o.airport_code = 'LHR'` условие применить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 190,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #5: Haqiqiy Uchish Davomiyligi (Actual Minutes)",
    "story": "Rejadagi emas, haqiqiy parvoz davomiyligini (`actual_arrival - actual_departure`) hisoblaymiz.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), uchish kechikishi butun daqiqalarda (`actual_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`actual_arrival - actual_departure` ayirmasini oling.",
    "tags": [
      "MOCK_Q4_DRILL",
      "ACTUAL_DURATION"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), uchish kechikishi butun daqiqalarda (`actual_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "`actual_arrival - actual_departure` ayirmasini oling.",
    "titleEn": "Flights: Multi-Table Report (#190)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#190)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), departure delay in whole minutes (`actual_minutes`). Filter conditions: `registration` equals 'G-SKEB'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), задержка вылета в целых минутах (`actual_minutes`). Условия отбора: `registration` равно 'G-SKEB'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "`actual_arrival - actual_departure` spread retrieve.",
    "hintRu": "`actual_arrival - actual_departure` разница получить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 191,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #6: Boeing Samolyotlarining Aprel 1–3 Parvozlari",
    "story": "`t.manufacturer = 'Boeing'` sharti bilan 6-jadvalli JOIN ni filtrlang.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `registration`, `model`, `city` (`origin_city`), `city` (`destination_city`), `last_name` (`captain`), `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`). Shart(lar): `manufacturer` qiymati 'Boeing' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-04'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, a.registration, t.model, o.city AS origin_city, d.city AS destination_city, c.last_name AS captain, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE t.manufacturer = 'Boeing' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-04' ORDER BY f.scheduled_departure",
    "hint": "`t.manufacturer = 'Boeing'` bilan filtrlang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "BOEING"
    ],
    "solutions": [
      "SELECT f.flight_no, a.registration, t.model, o.city AS origin_city, d.city AS destination_city, c.last_name AS captain, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE t.manufacturer = 'Boeing' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-04' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `registration`, `model`, `city` (`origin_city`), `city` (`destination_city`), `last_name` (`captain`), `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`). Shart(lar): `manufacturer` qiymati 'Boeing' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-04'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "`t.manufacturer = 'Boeing'` bilan filtrlang.",
    "titleEn": "Flights: Multi-Table Report (#191)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#191)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `registration`, `model`, `city` (`origin_city`), `city` (`destination_city`), `last_name` (`captain`), `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`). Filter conditions: `manufacturer` equals 'Boeing'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-04'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `registration`, `model`, `city` (`origin_city`), `city` (`destination_city`), `last_name` (`captain`), `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`). Условия отбора: `manufacturer` равно 'Boeing'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-04'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "`t.manufacturer = 'Boeing'` with filter.",
    "hintRu": "`t.manufacturer = 'Boeing'` с фильтровать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 192,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #7: Kapitan 'Amara Diallo' Reyslari",
    "story": "Ma'lum bir kapitan (`c.first_name = 'Amara' AND c.last_name = 'Diallo'`) boshqargan parvozlarni chiqaramiz.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `first_name` qiymati 'Amara' ga teng; `last_name` qiymati 'Diallo' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo'`.",
    "tags": [
      "MOCK_Q4_DRILL",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `first_name` qiymati 'Amara' ga teng; `last_name` qiymati 'Diallo' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "`WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo'`.",
    "titleEn": "Flights: Multi-Table Report (#192)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#192)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), duration in whole minutes (`block_minutes`). Filter conditions: `first_name` equals 'Amara'; `last_name` equals 'Diallo'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), длительность в целых минутах (`block_minutes`). Условия отбора: `first_name` равно 'Amara'; `last_name` равно 'Diallo'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "`WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo'`.",
    "hintRu": "`WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo'`.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 193,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #8: Davlat Nomlari Bilan (8-Jadvalli JOIN!)",
    "story": "`airport o` va `airport d` orqali `country co` va `country cd` jadvallariga ham ulaning!",
    "taskUz": "`flight, route, airport, country, aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `country_name` (`origin_country`), `country_name` (`dest_country`), `model`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, country, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, co.country_name AS origin_country, cd.country_name AS dest_country, t.model, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN country co ON co.country_code = o.country_code JOIN airport d ON d.airport_code = r.destination_code JOIN country cd ON cd.country_code = d.country_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`airport o -> country co` va `airport d -> country cd` deb ikki marta ulang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "JOIN_8"
    ],
    "solutions": [
      "SELECT f.flight_no, co.country_name AS origin_country, cd.country_name AS dest_country, t.model, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN country co ON co.country_code = o.country_code JOIN airport d ON d.airport_code = r.destination_code JOIN country cd ON cd.country_code = d.country_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, country, aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `country_name` (`origin_country`), `country_name` (`dest_country`), `model`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, country, aircraft, aircraft_type`",
    "explanation": "`airport o -> country co` va `airport d -> country cd` deb ikki marta ulang.",
    "titleEn": "Flights: Multi-Table Report (#193)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#193)",
    "taskEn": "From `flight, route, airport, country, aircraft, aircraft_type`, output: `flight_no`, `country_name` (`origin_country`), `country_name` (`dest_country`), `model`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`). Filter conditions: `registration` equals 'G-SKEB'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, country, aircraft, aircraft_type`",
    "taskRu": "Из `flight, route, airport, country, aircraft, aircraft_type` выведите: `flight_no`, `country_name` (`origin_country`), `country_name` (`dest_country`), `model`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`). Условия отбора: `registration` равно 'G-SKEB'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, country, aircraft, aircraft_type`",
    "hintEn": "`airport o -> country co` and `airport d -> country cd` as two times join.",
    "hintRu": "`airport o -> country co` и `airport d -> country cd` как два раз соединить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 194,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #9: Toshkent Bazasiga Keluvchi/Ketuvchi Reyslar",
    "story": "`r.origin_code = 'TAS' OR r.destination_code = 'TAS'` bo'lgan Aprel 1–10 parvozlari (`G-SKEB` siz ham!).",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): (`origin_code` qiymati 'TAS' ga teng yoki `destination_code` qiymati 'TAS' ga teng); `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE (r.origin_code = 'TAS' OR r.destination_code = 'TAS') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')` qavs ichida bo'lishi shart!",
    "tags": [
      "MOCK_Q4_DRILL",
      "TAS"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE (r.origin_code = 'TAS' OR r.destination_code = 'TAS') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): (`origin_code` qiymati 'TAS' ga teng yoki `destination_code` qiymati 'TAS' ga teng); `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')` qavs ichida bo'lishi shart!",
    "titleEn": "Flights: Multi-Table Report (#194)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#194)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), duration in whole minutes (`block_minutes`). Filter conditions: (`origin_code` equals 'TAS' OR `destination_code` equals 'TAS'); `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), длительность в целых минутах (`block_minutes`). Условия отбора: (`origin_code` равно 'TAS' ИЛИ `destination_code` равно 'TAS'); `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')` parentheses inside must be condition!",
    "hintRu": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')` скобки внутри должно быть условие!",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 195,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #10: Ro'yxatdan O'tishdan Qo'nishgacha Vaqt",
    "story": "Yo'lovchi aeroportga check-in yopilishida kelib, qo'nguncha sarflaydigan umumiy vaqt (`block_minutes + 35`).",
    "taskUz": "`flight, aircraft, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), davomiyligi butun daqiqalarda (`total_journey_min`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - (f.scheduled_departure - INTERVAL '35 minutes'))) / 60) AS total_journey_min FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`INTERVAL '35 minutes'` ayirilgan vaqtdan farqni hisoblang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "INTERVAL",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - (f.scheduled_departure - INTERVAL '35 minutes'))) / 60) AS total_journey_min FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, aircraft, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), davomiyligi butun daqiqalarda (`total_journey_min`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, employee`",
    "explanation": "`INTERVAL '35 minutes'` ayirilgan vaqtdan farqni hisoblang.",
    "titleEn": "Flights: Multi-Table Report (#195)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#195)",
    "taskEn": "From `flight, aircraft, employee`, output: `flight_no`, `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), duration in whole minutes (`total_journey_min`). Filter conditions: `registration` equals 'G-SKEB'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, aircraft, employee`",
    "taskRu": "Из `flight, aircraft, employee` выведите: `flight_no`, `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), длительность в целых минутах (`total_journey_min`). Условия отбора: `registration` равно 'G-SKEB'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, aircraft, employee`",
    "hintEn": "`INTERVAL '35 minutes'` ayirilgan time difference calculate.",
    "hintRu": "`INTERVAL '35 minutes'` ayirilgan время различие вычислить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 196,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #11: G-SKAA Aprel 1–10 Reyslar",
    "story": "`'G-SKAA'` samolyoti ham Aprel boshida parvoz qilganmi? 6 ta jadvalda tekshiring.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKAA' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKAA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`a.registration = 'G-SKAA'` yozing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "G-SKAA"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKAA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKAA' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "`a.registration = 'G-SKAA'` yozing.",
    "titleEn": "Flights: Multi-Table Report (#196)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#196)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), duration in whole minutes (`block_minutes`). Filter conditions: `registration` equals 'G-SKAA'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), длительность в целых минутах (`block_minutes`). Условия отбора: `registration` равно 'G-SKAA'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "`a.registration = 'G-SKAA'` write.",
    "hintRu": "`a.registration = 'G-SKAA'` написать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 197,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #12: 3 Soatdan Uzoq Parvozlar",
    "story": "180 daqiqadan uzoq davom etadigan Yanvar 1–10 reyslarini ajratib oling.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `model`, davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-01-11'` dan kichik; davomiyligi daqiqalarda qiymati 180 dan katta. Natijani `block_minutes` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, t.model, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-11' AND EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180 ORDER BY block_minutes DESC LIMIT 15",
    "hint": "`WHERE` ichida `EXTRACT(EPOCH FROM ...) / 60 > 180` shartini yozing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, t.model, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-11' AND EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180 ORDER BY block_minutes DESC LIMIT 15"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `model`, davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-01-11'` dan kichik; davomiyligi daqiqalarda qiymati 180 dan katta. Natijani `block_minutes` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type`",
    "explanation": "`WHERE` ichida `EXTRACT(EPOCH FROM ...) / 60 > 180` shartini yozing.",
    "titleEn": "Flights: Multi-Table Report (#197)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#197)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type`, output: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `model`, duration in whole minutes (`block_minutes`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-01-11'`; duration in minutes is greater than 180. Sort results by `block_minutes` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type` выведите: `flight_no`, `city` (`origin_city`), `city` (`destination_city`), `model`, длительность в целых минутах (`block_minutes`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-01-11'`; длительность в минутах больше 180. Отсортируйте результат по `block_minutes` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type`",
    "hintEn": "`WHERE` inside `EXTRACT(EPOCH FROM ...) / 60 > 180` condition write.",
    "hintRu": "`WHERE` внутри `EXTRACT(EPOCH FROM ...) / 60 > 180` условие написать.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 198,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #13: Formatlangan Qo'nish Vaqti Bilan",
    "story": "Jo'nash vaqti bilan birga rejalashtirilgan qo'nish vaqtini (`TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI')`) ham qo'shing.",
    "taskUz": "`flight, route, airport, aircraft, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_arrival` `'DD/MM/YYYY HH24:MI'` formatida (`arrival`), `city` (`origin_city`), `city` (`destination_city`), `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival, o.city AS origin_city, d.city AS destination_city, c.first_name || ' ' || c.last_name AS captain FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI')` qo'shing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival, o.city AS origin_city, d.city AS destination_city, c.first_name || ' ' || c.last_name AS captain FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_arrival` `'DD/MM/YYYY HH24:MI'` formatida (`arrival`), `city` (`origin_city`), `city` (`destination_city`), `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, employee`",
    "explanation": "`TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI')` qo'shing.",
    "titleEn": "Flights: Multi-Table Report (#198)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#198)",
    "taskEn": "From `flight, route, airport, aircraft, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_arrival` formatted as `'DD/MM/YYYY HH24:MI'` (`arrival`), `city` (`origin_city`), `city` (`destination_city`), `first_name` and `last_name` joined with a space (`' '`) between them (`captain`). Filter conditions: `registration` equals 'G-SKEB'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_arrival` в формате `'DD/MM/YYYY HH24:MI'` (`arrival`), `city` (`origin_city`), `city` (`destination_city`), `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`). Условия отбора: `registration` равно 'G-SKEB'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, employee`",
    "hintEn": "`TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI')` add.",
    "hintRu": "`TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI')` добавить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 199,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #14: Yevropa Yo'nalishlari Uchun 6-Jadvalli Hisobot",
    "story": "Barcha `flight -> route -> airport (o,d) -> aircraft -> aircraft_type -> employee` zanjirini Yevropa kelish shaharlari (`d.country_code IN ('FR','DE','IT','ES')`) uchun bajaring.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `country_code` ('FR','DE','IT','ES') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND d.country_code IN ('FR','DE','IT','ES') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`d.country_code IN ('FR','DE','IT','ES')` shartini qo'shing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "EUROPE"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND d.country_code IN ('FR','DE','IT','ES') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `country_code` ('FR','DE','IT','ES') lardan biri; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "`d.country_code IN ('FR','DE','IT','ES')` shartini qo'shing.",
    "titleEn": "Flights: Multi-Table Report (#199)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#199)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), duration in whole minutes (`block_minutes`). Filter conditions: `registration` equals 'G-SKEB'; `country_code` is one of ('FR','DE','IT','ES'); `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), длительность в целых минутах (`block_minutes`). Условия отбора: `registration` равно 'G-SKEB'; `country_code` входит в ('FR','DE','IT','ES'); `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "`d.country_code IN ('FR','DE','IT','ES')` condition add.",
    "hintRu": "`d.country_code IN ('FR','DE','IT','ES')` условие добавить.",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  },
  {
    "id": 200,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Yakuniy Boss #15: Rasmiy Mock Q4 Rehearsal ('G-SKEB')",
    "story": "Haqiqiy 12 ballik Mock Q4! 6 ta jadvalni (airport 2 marta!) ulab, `'G-SKEB'` ning 1–10 aprel 2025 COMPLETED parvozlarini chiqaring.",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`JOIN employee c ON c.emp_id = f.captain_id` ham rostered bo'lmagan (NULL) reyslarni chiqarib tashlaydi!",
    "tags": [
      "MOCK_Q4_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`). Shart(lar): `registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "`JOIN employee c ON c.emp_id = f.captain_id` ham rostered bo'lmagan (NULL) reyslarni chiqarib tashlaydi!",
    "titleEn": "Flights: Multi-Table Report (#200)",
    "titleRu": "Рейсы: Сводный отчёт по таблицам (#200)",
    "taskEn": "From `flight, route, airport, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), duration in whole minutes (`block_minutes`). Filter conditions: `registration` equals 'G-SKEB'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), длительность в целых минутах (`block_minutes`). Условия отбора: `registration` равно 'G-SKEB'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "`JOIN employee c ON c.emp_id = f.captain_id` also rostered without (NULL) flights display tashlaydi!",
    "hintRu": "`JOIN employee c ON c.emp_id = f.captain_id` также rostered без (NULL) рейсы вывести tashlaydi!",
    "difficultyEn": "Sector 4 • Medium",
    "difficultyRu": "Сектор 4 • Средний"
  }
];
  root.QUESTIONS_S4 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
