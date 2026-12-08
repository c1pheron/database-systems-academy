/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 4 (151–200)
 * Trilingual (UZ / RU / EN)
 */
(function (root) {
  const list = [
  {
    "id": 151,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "2-Jadvalli JOIN: Samolyot va Uning Modeli",
    "story": "Mock Q4 poydevori: PK-FK (`type_code`) orqali `aircraft` va `aircraft_type` jadvallarini bog'laymiz.",
    "taskUz": "`aircraft a` va `aircraft_type t` jadvallarini birlashtirib, `home_base = 'TAS'` samolyotlari uchun `a.registration`, `t.manufacturer`, `t.model` ustunlarini `a.registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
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
    "task": "`aircraft a` va `aircraft_type t` jadvallarini birlashtirib, `home_base = 'TAS'` samolyotlari uchun `a.registration`, `t.manufacturer`, `t.model` ustunlarini `a.registration` bo'yicha chiqaring.",
    "explanation": "`JOIN aircraft_type t ON t.type_code = a.type_code` yozing.",
    "titleEn": "2-table JOIN: aircraft and its model",
    "titleRu": "2-табличный JOIN: самолёты и его модель",
    "taskEn": "`aircraft a` and `aircraft_type t` joining tables `home_base = 'TAS'` aircraft for `a.registration`, `t.manufacturer`, `t.model` columns `a.registration` ordered by it. 📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "`aircraft a` и `aircraft_type t` объединив таблицы `home_base = 'TAS'` самолёты для `a.registration`, `t.manufacturer`, `t.model` столбцы `a.registration` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft, aircraft_type`",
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
    "title": "2-Jadvalli JOIN: Aeroport va Mamlakat Nomi",
    "story": "`airport` jadvalidagi `country_code` orqali mamlakat nomini (`country_name`) chiqaring.",
    "taskUz": "`airport a` va `country c` ni birlashtirib, `c.region = 'Central Asia'` aeroportlarining `a.airport_code`, `a.city`, `c.country_name` ustunlarini `a.airport_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `airport, country`",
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
    "task": "`airport a` va `country c` ni birlashtirib, `c.region = 'Central Asia'` aeroportlarining `a.airport_code`, `a.city`, `c.country_name` ustunlarini `a.airport_code` bo'yicha chiqaring.",
    "explanation": "`ON c.country_code = a.country_code` orqali bog'lang.",
    "titleEn": "2-table JOIN: airports and countries Nomi",
    "titleRu": "2-табличный JOIN: аэропорты и страны Nomi",
    "taskEn": "`airport a` and `country c` birlashtirib, `c.region = 'Central Asia'` airports `a.airport_code`, `a.city`, `c.country_name` columns `a.airport_code` ordered by it. 📋 **Source Table(s):** `airport, country`",
    "taskRu": "`airport a` и `country c` birlashtirib, `c.region = 'Central Asia'` аэропорты `a.airport_code`, `a.city`, `c.country_name` столбцы `a.airport_code` и отсортируйте по нему. 📋 **Исходные таблицы:** `airport, country`",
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
    "title": "Range JOIN (Equi Bo'lmagan JOIN): Xodim va Salary Band",
    "story": "Eslatma (`skylink_create_postgres.sql` sharhidan): `salary_band` tenglik bilan emas, `BETWEEN low_salary AND high_salary` bilan ulanadi!",
    "taskUz": "`employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary` yordamida `e.base_airport = 'TAS'` xodimlarining `e.last_name`, `e.salary`, `s.band_name` ustunlarini `e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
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
    "task": "`employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary` yordamida `e.base_airport = 'TAS'` xodimlarining `e.last_name`, `e.salary`, `s.band_name` ustunlarini `e.salary DESC` chiqaring.",
    "explanation": "`ON e.salary BETWEEN s.low_salary AND s.high_salary` yozing.",
    "titleEn": "Range JOIN (Equi without JOIN): employees and Salary Band",
    "titleRu": "Range JOIN (Equi без JOIN): сотрудники и Salary Band",
    "taskEn": "`employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary` using `e.base_airport = 'TAS'` employees `e.last_name`, `e.salary`, `s.band_name` columns `e.salary DESC` display. 📋 **Source Table(s):** `employee, salary_band`",
    "taskRu": "`employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary` с помощью `e.base_airport = 'TAS'` сотрудники `e.last_name`, `e.salary`, `s.band_name` столбцы `e.salary DESC` вывести. 📋 **Исходные таблицы:** `employee, salary_band`",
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
    "title": "Self-JOIN: Xodim va Uning Boshlig'i (manager_id)",
    "story": "`employee` jadvalini o'ziga o'zi (`e.manager_id = m.emp_id`) bog'lab, har bir xodimning rahbarini chiqaring.",
    "taskUz": "`e.job_title = 'ANALYST'` xodimlari uchun `e.first_name || ' ' || e.last_name AS analyst_name` va `m.first_name || ' ' || m.last_name AS manager_name` ustunlarini `e.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`e.job_title = 'ANALYST'` xodimlari uchun `e.first_name || ' ' || e.last_name AS analyst_name` va `m.first_name || ' ' || m.last_name AS manager_name` ustunlarini `e.last_name` bo'yicha chiqaring.",
    "explanation": "`JOIN employee m ON m.emp_id = e.manager_id` (ikki xil alias!).",
    "titleEn": "Self-JOIN: employees and its Boshlig'i (manager_id)",
    "titleRu": "Self-JOIN: сотрудники и его Boshlig'i (manager_id)",
    "taskEn": "`e.job_title = 'ANALYST'` employees for `e.first_name || ' ' || e.last_name AS analyst_name` and `m.first_name || ' ' || m.last_name AS manager_name` columns `e.last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`e.job_title = 'ANALYST'` сотрудники для `e.first_name || ' ' || e.last_name AS analyst_name` и `m.first_name || ' ' || m.last_name AS manager_name` столбцы `e.last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "title": "Double JOIN: Yo'nalishning Boshlang'ich va Borish Shaharlari",
    "story": "Mock Q4 ning kaliti: `route` jadvalini `airport` ga 2 marta (`o` origin, `d` destination) ulash!",
    "taskUz": "`r.origin_code = 'TAS'` yo'nalishlari uchun `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km` ustunlarini `r.distance_km DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `route, airport`",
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
    "task": "`r.origin_code = 'TAS'` yo'nalishlari uchun `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km` ustunlarini `r.distance_km DESC` chiqaring.",
    "explanation": "`JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code`.",
    "titleEn": "Double JOIN: routes Boshlang'ich and present cities",
    "titleRu": "Double JOIN: маршруты Boshlang'ich и есть города",
    "taskEn": "`r.origin_code = 'TAS'` routes for `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km` columns `r.distance_km DESC` display. 📋 **Source Table(s):** `route, airport`",
    "taskRu": "`r.origin_code = 'TAS'` маршруты для `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km` столбцы `r.distance_km DESC` вывести. 📋 **Исходные таблицы:** `route, airport`",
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
    "title": "Ta'mir Hodisasi + Samolyot + Muhandis (3-Jadvalli JOIN)",
    "story": "Muhandis bajargan ta'mirlashlarni samolyot raqami va muhandis ismi bilan ko'ramiz.",
    "taskUz": "`maintenance_event m` ni `aircraft a` va `employee e` bilan bog'lab (`m.engineer_id = e.emp_id`), `m.event_type = 'AOG'` va `m.cost > 55000` hodisalari uchun `m.event_id`, `a.registration`, `e.first_name || ' ' || e.last_name AS engineer`, `m.cost` ustunlarini `m.cost DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft, employee`",
    "expectedSql": "SELECT m.event_id, a.registration, e.first_name || ' ' || e.last_name AS engineer, m.cost FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id JOIN employee e ON e.emp_id = m.engineer_id WHERE m.event_type = 'AOG' AND m.cost > 55000 ORDER BY m.cost DESC",
    "hint": "Ikkita `JOIN` yozing: `aircraft a` va `employee e`.",
    "tags": [
      "JOIN_3",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT m.event_id, a.registration, e.first_name || ' ' || e.last_name AS engineer, m.cost FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id JOIN employee e ON e.emp_id = m.engineer_id WHERE m.event_type = 'AOG' AND m.cost > 55000 ORDER BY m.cost DESC"
    ],
    "task": "`maintenance_event m` ni `aircraft a` va `employee e` bilan bog'lab (`m.engineer_id = e.emp_id`), `m.event_type = 'AOG'` va `m.cost > 55000` hodisalari uchun `m.event_id`, `a.registration`, `e.first_name || ' ' || e.last_name AS engineer`, `m.cost` ustunlarini `m.cost DESC` chiqaring.",
    "explanation": "Ikkita `JOIN` yozing: `aircraft a` va `employee e`.",
    "titleEn": "maintenance events + aircraft + engineers (3-table JOIN)",
    "titleRu": "техобслуживание события + самолёты + инженеры (3-табличный JOIN)",
    "taskEn": "`maintenance_event m` `aircraft a` and `employee e` with join (`m.engineer_id = e.emp_id`), `m.event_type = 'AOG'` and `m.cost > 55000` events for `m.event_id`, `a.registration`, `e.first_name || ' ' || e.last_name AS engineer`, `m.cost` columns `m.cost DESC` display. 📋 **Source Table(s):** `maintenance_event, aircraft, employee`",
    "taskRu": "`maintenance_event m` `aircraft a` и `employee e` с соединить (`m.engineer_id = e.emp_id`), `m.event_type = 'AOG'` и `m.cost > 55000` события для `m.event_id`, `a.registration`, `e.first_name || ' ' || e.last_name AS engineer`, `m.cost` столбцы `m.cost DESC` вывести. 📋 **Исходные таблицы:** `maintenance_event, aircraft, employee`",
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
    "title": "Parvoz + Yo'nalish + Samolyot (3-Jadvalli JOIN)",
    "story": "2025-yil aprel oyidagi `G-SKEB` samolyoti reyslari va yo'nalish masofasi.",
    "taskUz": "`flight f JOIN route r ... JOIN aircraft a ...` orqali `a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlar uchun `f.flight_no`, `r.origin_code`, `r.destination_code`, `r.distance_km` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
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
    "task": "`flight f JOIN route r ... JOIN aircraft a ...` orqali `a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlar uchun `f.flight_no`, `r.origin_code`, `r.destination_code`, `r.distance_km` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`flight` ni `route` va `aircraft` bilan bog'lang.",
    "titleEn": "flights + routes + aircraft (3-table JOIN)",
    "titleRu": "рейсы + маршруты + самолёты (3-табличный JOIN)",
    "taskEn": "`flight f JOIN route r ... JOIN aircraft a ...` using `a.registration = 'G-SKEB'` and `f.status = 'COMPLETED'` flights for `f.flight_no`, `r.origin_code`, `r.destination_code`, `r.distance_km` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "`flight f JOIN route r ... JOIN aircraft a ...` через `a.registration = 'G-SKEB'` и `f.status = 'COMPLETED'` рейсы для `f.flight_no`, `r.origin_code`, `r.destination_code`, `r.distance_km` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "title": "Parvoz va Kapitan Ismi (flight -> employee)",
    "story": "`flight.captain_id` `employee.emp_id` ga bog'lanadi.",
    "taskUz": "`flight f JOIN employee c ON c.emp_id = f.captain_id` orqali `f.flight_no`, `c.first_name || ' ' || c.last_name AS captain`, `f.scheduled_departure` ustunlarini `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-03'` shartida `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, employee`",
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
    "task": "`flight f JOIN employee c ON c.emp_id = f.captain_id` orqali `f.flight_no`, `c.first_name || ' ' || c.last_name AS captain`, `f.scheduled_departure` ustunlarini `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-03'` shartida `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`ON c.emp_id = f.captain_id` shartini yozing.",
    "titleEn": "flights and captains first name (flight -> employee)",
    "titleRu": "рейсы и капитаны имя (flight -> employee)",
    "taskEn": "`flight f JOIN employee c ON c.emp_id = f.captain_id` using `f.flight_no`, `c.first_name || ' ' || c.last_name AS captain`, `f.scheduled_departure` columns `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-03'` condition `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, employee`",
    "taskRu": "`flight f JOIN employee c ON c.emp_id = f.captain_id` через `f.flight_no`, `c.first_name || ' ' || c.last_name AS captain`, `f.scheduled_departure` столбцы `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-03'` условие `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, employee`",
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
    "title": "Bron va Yo'lovchi (booking -> passenger)",
    "story": "Tasdiqlangan eng yirik 15 ta bron egasining ismi va davlat kodi kerak.",
    "taskUz": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` yordamida `b.status = 'CONFIRMED'` bronlarning `b.booking_ref`, `p.first_name || ' ' || p.last_name AS passenger`, `p.country_code`, `b.total_amount` ustunlarini `b.total_amount DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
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
    "task": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` yordamida `b.status = 'CONFIRMED'` bronlarning `b.booking_ref`, `p.first_name || ' ' || p.last_name AS passenger`, `p.country_code`, `b.total_amount` ustunlarini `b.total_amount DESC LIMIT 15` chiqaring.",
    "explanation": "`JOIN passenger p ON p.passenger_id = b.passenger_id`.",
    "titleEn": "bookings and passengers (booking -> passenger)",
    "titleRu": "бронирования и пассажиры (booking -> passenger)",
    "taskEn": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` using `b.status = 'CONFIRMED'` bookings `b.booking_ref`, `p.first_name || ' ' || p.last_name AS passenger`, `p.country_code`, `b.total_amount` columns `b.total_amount DESC LIMIT 15` display. 📋 **Source Table(s):** `booking, passenger`",
    "taskRu": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` с помощью `b.status = 'CONFIRMED'` бронирования `b.booking_ref`, `p.first_name || ' ' || p.last_name AS passenger`, `p.country_code`, `b.total_amount` столбцы `b.total_amount DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `booking, passenger`",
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
    "title": "Chipta + Bron + Yo'lovchi (3-Jadvalli JOIN)",
    "story": "`BUSINESS` chiptasi olgan yo'lovchilarning ismi va bron kanali.",
    "taskUz": "`ticket t JOIN booking b ... JOIN passenger p ...` orqali `t.fare_class = 'BUSINESS'` chiptalarining `t.ticket_id`, `b.booking_ref`, `b.channel`, `p.last_name`, `t.price` ustunlarini `t.price DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, booking, passenger`",
    "expectedSql": "SELECT t.ticket_id, b.booking_ref, b.channel, p.last_name, t.price FROM ticket t JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE t.fare_class = 'BUSINESS' ORDER BY t.price DESC LIMIT 15",
    "hint": "`ticket -> booking -> passenger` zanjirini tuzing.",
    "tags": [
      "JOIN_3",
      "TICKET"
    ],
    "solutions": [
      "SELECT t.ticket_id, b.booking_ref, b.channel, p.last_name, t.price FROM ticket t JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE t.fare_class = 'BUSINESS' ORDER BY t.price DESC LIMIT 15"
    ],
    "task": "`ticket t JOIN booking b ... JOIN passenger p ...` orqali `t.fare_class = 'BUSINESS'` chiptalarining `t.ticket_id`, `b.booking_ref`, `b.channel`, `p.last_name`, `t.price` ustunlarini `t.price DESC LIMIT 15` chiqaring.",
    "explanation": "`ticket -> booking -> passenger` zanjirini tuzing.",
    "titleEn": "tickets + bookings + passengers (3-table JOIN)",
    "titleRu": "билеты + бронирования + пассажиры (3-табличный JOIN)",
    "taskEn": "`ticket t JOIN booking b ... JOIN passenger p ...` using `t.fare_class = 'BUSINESS'` tickets `t.ticket_id`, `b.booking_ref`, `b.channel`, `p.last_name`, `t.price` columns `t.price DESC LIMIT 15` display. 📋 **Source Table(s):** `ticket, booking, passenger`",
    "taskRu": "`ticket t JOIN booking b ... JOIN passenger p ...` через `t.fare_class = 'BUSINESS'` билеты `t.ticket_id`, `b.booking_ref`, `b.channel`, `p.last_name`, `t.price` столбцы `t.price DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `ticket, booking, passenger`",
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
    "title": "4-Jadvalli JOIN: Parvoz, Yo'nalish va Ikkita Shahar",
    "story": "`flight` ni `route` ga va ikkita `airport` (`o`, `d`) ga ulaymiz.",
    "taskUz": "`f.status = 'CANCELLED'` bo'lgan parvozlar uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `f.scheduled_departure` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport`",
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
    "task": "`f.status = 'CANCELLED'` bo'lgan parvozlar uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `f.scheduled_departure` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.",
    "explanation": "`route` dan `airport o` va `airport d` ga ulaning.",
    "titleEn": "4-table JOIN: flights, routes and two cities",
    "titleRu": "4-табличный JOIN: рейсы, маршруты и два города",
    "taskEn": "`f.status = 'CANCELLED'` with / matching flights for `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `f.scheduled_departure` columns `f.scheduled_departure LIMIT 15` display. 📋 **Source Table(s):** `flight, route, airport`",
    "taskRu": "`f.status = 'CANCELLED'` с рейсы для `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `f.scheduled_departure` столбцы `f.scheduled_departure LIMIT 15` вывести. 📋 **Исходные таблицы:** `flight, route, airport`",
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
    "title": "Ekipaj Tayinlanishi: Parvoz va Xodim (crew_assignment)",
    "story": "Muayyan parvozlarga biriktirilgan ekipaj a'zolari ro'yxati.",
    "taskUz": "`crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id` orqali `ca.flight_id = 1` reysi ekipajining `e.first_name`, `e.last_name`, `ca.crew_role` ustunlarini `e.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id WHERE ca.flight_id = 1 ORDER BY e.last_name",
    "hint": "`ON e.emp_id = ca.emp_id`.",
    "tags": [
      "JOIN",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id WHERE ca.flight_id = 1 ORDER BY e.last_name"
    ],
    "task": "`crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id` orqali `ca.flight_id = 1` reysi ekipajining `e.first_name`, `e.last_name`, `ca.crew_role` ustunlarini `e.last_name` bo'yicha chiqaring.",
    "explanation": "`ON e.emp_id = ca.emp_id`.",
    "titleEn": "crew Tayinlanishi: flights and employees (crew_assignment)",
    "titleRu": "экипаж Tayinlanishi: рейсы и сотрудники (crew_assignment)",
    "taskEn": "`crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id` using `ca.flight_id = 1` flights crew `e.first_name`, `e.last_name`, `ca.crew_role` columns `e.last_name` ordered by it. 📋 **Source Table(s):** `crew_assignment, employee`",
    "taskRu": "`crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id` через `ca.flight_id = 1` рейсы экипаж `e.first_name`, `e.last_name`, `ca.crew_role` столбцы `e.last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `crew_assignment, employee`",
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
    "taskUz": "`aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code` orqali `a.status = 'ACTIVE'` samolyotlarning `a.registration`, `ap.city`, `c.country_name` ustunlarini `a.registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, airport, country`",
    "expectedSql": "SELECT a.registration, ap.city, c.country_name FROM aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE a.status = 'ACTIVE' ORDER BY a.registration",
    "hint": "`aircraft -> airport -> country` zanjirini yozing.",
    "tags": [
      "JOIN_3",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT a.registration, ap.city, c.country_name FROM aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE a.status = 'ACTIVE' ORDER BY a.registration"
    ],
    "task": "`aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code` orqali `a.status = 'ACTIVE'` samolyotlarning `a.registration`, `ap.city`, `c.country_name` ustunlarini `a.registration` bo'yicha chiqaring.",
    "explanation": "`aircraft -> airport -> country` zanjirini yozing.",
    "titleEn": "aircraft base Shahri and countries (3-table JOIN)",
    "titleRu": "самолёты база Shahri и страны (3-табличный JOIN)",
    "taskEn": "`aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code` using `a.status = 'ACTIVE'` aircraft `a.registration`, `ap.city`, `c.country_name` columns `a.registration` ordered by it. 📋 **Source Table(s):** `aircraft, airport, country`",
    "taskRu": "`aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code` через `a.status = 'ACTIVE'` самолёты `a.registration`, `ap.city`, `c.country_name` столбцы `a.registration` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft, airport, country`",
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
    "title": "Parvoz -> Samolyot -> Samolyot Turi (3-Jadvalli JOIN)",
    "story": "2025-yil 1-aprel parvozlarining aniq samolyot modeli (`t.model`).",
    "taskUz": "`flight f JOIN aircraft a ... JOIN aircraft_type t ...` orqali `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02'` parvozlari uchun `f.flight_no`, `a.registration`, `t.model` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, a.registration, t.model FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02' ORDER BY f.scheduled_departure",
    "hint": "`aircraft` orqali `aircraft_type` ga ulaning.",
    "tags": [
      "JOIN_3",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT f.flight_no, a.registration, t.model FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight f JOIN aircraft a ... JOIN aircraft_type t ...` orqali `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02'` parvozlari uchun `f.flight_no`, `a.registration`, `t.model` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`aircraft` orqali `aircraft_type` ga ulaning.",
    "titleEn": "flights -> aircraft -> aircraft type (3-table JOIN)",
    "titleRu": "рейсы -> самолёты -> самолёты тип (3-табличный JOIN)",
    "taskEn": "`flight f JOIN aircraft a ... JOIN aircraft_type t ...` using `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02'` flights for `f.flight_no`, `a.registration`, `t.model` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, aircraft, aircraft_type`",
    "taskRu": "`flight f JOIN aircraft a ... JOIN aircraft_type t ...` через `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02'` рейсы для `f.flight_no`, `a.registration`, `t.model` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, aircraft, aircraft_type`",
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
    "title": "Yo'lovchi + Mamlakat + Bron (3-Jadvalli JOIN)",
    "story": "`Middle East` mintaqasi yo'lovchilarining `CONFIRMED` bronlari.",
    "taskUz": "`booking b JOIN passenger p ... JOIN country c ...` yordamida `c.region = 'Middle East'` va `b.status = 'CONFIRMED'` bronlarning `b.booking_ref`, `p.last_name`, `c.country_name`, `b.total_amount` ustunlarini `b.total_amount DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger, country`",
    "expectedSql": "SELECT b.booking_ref, p.last_name, c.country_name, b.total_amount FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id JOIN country c ON c.country_code = p.country_code WHERE c.region = 'Middle East' AND b.status = 'CONFIRMED' ORDER BY b.total_amount DESC",
    "hint": "`booking -> passenger -> country` zanjiri.",
    "tags": [
      "JOIN_3",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT b.booking_ref, p.last_name, c.country_name, b.total_amount FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id JOIN country c ON c.country_code = p.country_code WHERE c.region = 'Middle East' AND b.status = 'CONFIRMED' ORDER BY b.total_amount DESC"
    ],
    "task": "`booking b JOIN passenger p ... JOIN country c ...` yordamida `c.region = 'Middle East'` va `b.status = 'CONFIRMED'` bronlarning `b.booking_ref`, `p.last_name`, `c.country_name`, `b.total_amount` ustunlarini `b.total_amount DESC` chiqaring.",
    "explanation": "`booking -> passenger -> country` zanjiri.",
    "titleEn": "passengers + countries + bookings (3-table JOIN)",
    "titleRu": "пассажиры + страны + бронирования (3-табличный JOIN)",
    "taskEn": "`booking b JOIN passenger p ... JOIN country c ...` using `c.region = 'Middle East'` and `b.status = 'CONFIRMED'` bookings `b.booking_ref`, `p.last_name`, `c.country_name`, `b.total_amount` columns `b.total_amount DESC` display. 📋 **Source Table(s):** `booking, passenger, country`",
    "taskRu": "`booking b JOIN passenger p ... JOIN country c ...` с помощью `c.region = 'Middle East'` и `b.status = 'CONFIRMED'` бронирования `b.booking_ref`, `p.last_name`, `c.country_name`, `b.total_amount` столбцы `b.total_amount DESC` вывести. 📋 **Исходные таблицы:** `booking, passenger, country`",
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
    "title": "TO_CHAR Bilan Sana va Soat Formatlash ('DD/MM/YYYY HH24:MI')",
    "story": "Mock Q4 talabi: `scheduled_departure` ni `'DD/MM/YYYY HH24:MI'` ko'rinishiga keltiring.",
    "taskUz": "`a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlari uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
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
    "task": "`a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlari uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI')` funksiyasini qo'llang.",
    "titleEn": "TO_CHAR with count and hour formatting ('DD/MM/YYYY HH24:MI')",
    "titleRu": "TO_CHAR с посчитать и час форматирование ('DD/MM/YYYY HH24:MI')",
    "taskEn": "`a.registration = 'G-SKEB'` and `f.status = 'COMPLETED'` flights for `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "`a.registration = 'G-SKEB'` и `f.status = 'COMPLETED'` рейсы для `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, aircraft`",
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
    "taskUz": "`a.registration = 'G-SKEB'` va `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` parvozlari uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'HH24:MI') AS dep_time`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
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
    "task": "`a.registration = 'G-SKEB'` va `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` parvozlari uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'HH24:MI') AS dep_time`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`f.scheduled_departure - INTERVAL '35 minutes'` ni `TO_CHAR(..., 'HH24:MI')` ichiga bering.",
    "titleEn": "INTERVAL subtraction: Check-in closing time (- 35 minutes)",
    "titleRu": "INTERVAL вычитание: Check-in закрытия время (- 35 minutes)",
    "taskEn": "`a.registration = 'G-SKEB'` and `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` flights for `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'HH24:MI') AS dep_time`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "`a.registration = 'G-SKEB'` и `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` рейсы для `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'HH24:MI') AS dep_time`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, aircraft`",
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
    "title": "Parvoz Davomiyligini Daqiqalarda Hisoblash (EXTRACT EPOCH)",
    "story": "PostgreSQL da `timestamp - timestamp` natijasi `INTERVAL` bo'ladi. Uni soniyalarga o'tkazib 60 ga bo'lsak, butun daqiqalar chiqadi!",
    "taskUz": "`a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlari uchun `f.flight_no`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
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
    "task": "`a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlari uchun `f.flight_no`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)`.",
    "titleEn": "flights duration minutes calculate (EXTRACT EPOCH)",
    "titleRu": "рейсы длительность минуты вычислить (EXTRACT EPOCH)",
    "taskEn": "`a.registration = 'G-SKEB'` and `f.status = 'COMPLETED'` flights for `f.flight_no`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "`a.registration = 'G-SKEB'` и `f.status = 'COMPLETED'` рейсы для `f.flight_no`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, aircraft`",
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
    "title": "Bron Qilingan Sana va Soat Formatlash (booking)",
    "story": "`WEB` kanalidan qilingan tasdiqlangan bronlar vaqtini `'DD/MM/YYYY HH24:MI'` formatida chiqaring.",
    "taskUz": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` orqali `b.channel = 'WEB'` va `b.status = 'CONFIRMED'` bronlari uchun `b.booking_ref`, `p.last_name`, `TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time` ustunlarini `b.booked_at DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "expectedSql": "SELECT b.booking_ref, p.last_name, TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id WHERE b.channel = 'WEB' AND b.status = 'CONFIRMED' ORDER BY b.booked_at DESC LIMIT 15",
    "hint": "`TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI')`.",
    "tags": [
      "TO_CHAR",
      "BOOKING"
    ],
    "solutions": [
      "SELECT b.booking_ref, p.last_name, TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id WHERE b.channel = 'WEB' AND b.status = 'CONFIRMED' ORDER BY b.booked_at DESC LIMIT 15"
    ],
    "task": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` orqali `b.channel = 'WEB'` va `b.status = 'CONFIRMED'` bronlari uchun `b.booking_ref`, `p.last_name`, `TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time` ustunlarini `b.booked_at DESC LIMIT 15` chiqaring.",
    "explanation": "`TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI')`.",
    "titleEn": "bookings Qilingan count and hour formatting (booking)",
    "titleRu": "бронирования Qilingan посчитать и час форматирование (booking)",
    "taskEn": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` using `b.channel = 'WEB'` and `b.status = 'CONFIRMED'` bookings for `b.booking_ref`, `p.last_name`, `TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time` columns `b.booked_at DESC LIMIT 15` display. 📋 **Source Table(s):** `booking, passenger`",
    "taskRu": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` через `b.channel = 'WEB'` и `b.status = 'CONFIRMED'` бронирования для `b.booking_ref`, `p.last_name`, `TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time` столбцы `b.booked_at DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `booking, passenger`",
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
    "title": "Qo'nishga 20 Daqiqa Qolgandagi Signal Vaqti (+ / - INTERVAL)",
    "story": "Yo'lovchilarga qo'nishdan 20 daqiqa oldin xabar beriladi (`scheduled_arrival - INTERVAL '20 minutes'`).",
    "taskUz": "`flight f JOIN aircraft a ...` orqali `a.registration = 'G-SKAA'` va `f.status = 'COMPLETED'` reyslarining `f.flight_no`, `TO_CHAR(f.scheduled_arrival, 'HH24:MI') AS arr_time`, `TO_CHAR(f.scheduled_arrival - INTERVAL '20 minutes', 'HH24:MI') AS cabin_prep` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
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
    "task": "`flight f JOIN aircraft a ...` orqali `a.registration = 'G-SKAA'` va `f.status = 'COMPLETED'` reyslarining `f.flight_no`, `TO_CHAR(f.scheduled_arrival, 'HH24:MI') AS arr_time`, `TO_CHAR(f.scheduled_arrival - INTERVAL '20 minutes', 'HH24:MI') AS cabin_prep` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.",
    "explanation": "`f.scheduled_arrival - INTERVAL '20 minutes'` yozing.",
    "titleEn": "Qo'nishga 20 minutes Qolgandagi Signal time (+ / - INTERVAL)",
    "titleRu": "Qo'nishga 20 минуты Qolgandagi Signal время (+ / - INTERVAL)",
    "taskEn": "`flight f JOIN aircraft a ...` using `a.registration = 'G-SKAA'` and `f.status = 'COMPLETED'` flights `f.flight_no`, `TO_CHAR(f.scheduled_arrival, 'HH24:MI') AS arr_time`, `TO_CHAR(f.scheduled_arrival - INTERVAL '20 minutes', 'HH24:MI') AS cabin_prep` columns `f.scheduled_departure LIMIT 15` display. 📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "`flight f JOIN aircraft a ...` через `a.registration = 'G-SKAA'` и `f.status = 'COMPLETED'` рейсы `f.flight_no`, `TO_CHAR(f.scheduled_arrival, 'HH24:MI') AS arr_time`, `TO_CHAR(f.scheduled_arrival - INTERVAL '20 minutes', 'HH24:MI') AS cabin_prep` столбцы `f.scheduled_departure LIMIT 15` вывести. 📋 **Исходные таблицы:** `flight, aircraft`",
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
    "title": "Haqiqiy Uchish Vaqti vs Rejadagi Uchish Vaqti (Delay Minutes)",
    "story": "Parvoz necha daqiqa kechikib uchganini `actual_departure - scheduled_departure` orqali topamiz.",
    "taskUz": "`flight f JOIN route r ...` orqali `r.origin_code = 'LHR'` va `f.status = 'COMPLETED'` reyslari uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` ustunlarini `delay_min DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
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
    "task": "`flight f JOIN route r ...` orqali `r.origin_code = 'LHR'` va `f.status = 'COMPLETED'` reyslari uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` ustunlarini `delay_min DESC LIMIT 15` chiqaring.",
    "explanation": "`EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60`.",
    "titleEn": "actual departed time vs Rejadagi departed time (Delay Minutes)",
    "titleRu": "фактический вылетел время vs Rejadagi вылетел время (Delay Minutes)",
    "taskEn": "`flight f JOIN route r ...` using `r.origin_code = 'LHR'` and `f.status = 'COMPLETED'` flights for `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` columns `delay_min DESC LIMIT 15` display. 📋 **Source Table(s):** `flight, route`",
    "taskRu": "`flight f JOIN route r ...` через `r.origin_code = 'LHR'` и `f.status = 'COMPLETED'` рейсы для `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` столбцы `delay_min DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `flight, route`",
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
    "title": "5-Jadvalli JOIN: Parvoz, Shaharlar va Samolyot Modeli",
    "story": "Endi 5 ta jadvalni (`flight`, `route`, `airport o`, `airport d`, `aircraft`, `aircraft_type`) bog'laymiz.",
    "taskUz": "`f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-05'` va `f.status = 'COMPLETED'` reyslar uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type`",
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
    "task": "`f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-05'` va `f.status = 'COMPLETED'` reyslar uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "Har bir JOIN zanjirida to'g'ri FK larni ulang (`route_id`, `origin_code`, `destination_code`, `aircraft_id`, `type_code`).",
    "titleEn": "5-table JOIN: flights, cities and aircraft model",
    "titleRu": "5-табличный JOIN: рейсы, города и самолёты модель",
    "taskEn": "`f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-05'` and `f.status = 'COMPLETED'` flights for `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type`",
    "taskRu": "`f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-05'` и `f.status = 'COMPLETED'` рейсы для `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type`",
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
    "title": "Samolyot Yetkazilgan Sanani TO_CHAR Formatida Chiqarish",
    "story": "Har bir `B788` samolyoti va uning turini bog'lab, sanani `'DD/MM/YYYY'` formatida chiqaring.",
    "taskUz": "`aircraft a JOIN aircraft_type t ON t.type_code = a.type_code` orqali `a.type_code = 'B788'` samolyotlarning `a.registration`, `t.model`, `TO_CHAR(a.delivery_date, 'DD/MM/YYYY') AS delivered_on` ustunlarini `a.delivery_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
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
    "task": "`aircraft a JOIN aircraft_type t ON t.type_code = a.type_code` orqali `a.type_code = 'B788'` samolyotlarning `a.registration`, `t.model`, `TO_CHAR(a.delivery_date, 'DD/MM/YYYY') AS delivered_on` ustunlarini `a.delivery_date` bo'yicha chiqaring.",
    "explanation": "`TO_CHAR(a.delivery_date, 'DD/MM/YYYY')`.",
    "titleEn": "aircraft delivered count TO_CHAR in format display",
    "titleRu": "самолёты доставлен посчитать TO_CHAR в формате вывести",
    "taskEn": "`aircraft a JOIN aircraft_type t ON t.type_code = a.type_code` using `a.type_code = 'B788'` aircraft `a.registration`, `t.model`, `TO_CHAR(a.delivery_date, 'DD/MM/YYYY') AS delivered_on` columns `a.delivery_date` ordered by it. 📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "`aircraft a JOIN aircraft_type t ON t.type_code = a.type_code` через `a.type_code = 'B788'` самолёты `a.registration`, `t.model`, `TO_CHAR(a.delivery_date, 'DD/MM/YYYY') AS delivered_on` столбцы `a.delivery_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft, aircraft_type`",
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
    "taskUz": "`employee c JOIN airport ap ON ap.airport_code = c.base_airport JOIN employee m ON m.emp_id = c.manager_id` orqali `c.job_title = 'CAPTAIN'` larning `c.first_name || ' ' || c.last_name AS captain`, `ap.city AS hub_city`, `m.last_name AS manager_name` ustunlarini `c.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, airport`",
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
    "task": "`employee c JOIN airport ap ON ap.airport_code = c.base_airport JOIN employee m ON m.emp_id = c.manager_id` orqali `c.job_title = 'CAPTAIN'` larning `c.first_name || ' ' || c.last_name AS captain`, `ap.city AS hub_city`, `m.last_name AS manager_name` ustunlarini `c.last_name` bo'yicha chiqaring.",
    "explanation": "Self-join + `airport` join birgalikda.",
    "titleEn": "Boshqaruvchisi and base Shahri with captains",
    "titleRu": "Boshqaruvchisi и база Shahri с капитаны",
    "taskEn": "`employee c JOIN airport ap ON ap.airport_code = c.base_airport JOIN employee m ON m.emp_id = c.manager_id` using `c.job_title = 'CAPTAIN'` `c.first_name || ' ' || c.last_name AS captain`, `ap.city AS hub_city`, `m.last_name AS manager_name` columns `c.last_name` ordered by it. 📋 **Source Table(s):** `employee, airport`",
    "taskRu": "`employee c JOIN airport ap ON ap.airport_code = c.base_airport JOIN employee m ON m.emp_id = c.manager_id` через `c.job_title = 'CAPTAIN'` `c.first_name || ' ' || c.last_name AS captain`, `ap.city AS hub_city`, `m.last_name AS manager_name` столбцы `c.last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee, airport`",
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
    "title": "Ekipaj va Ularning Bazasi Shahri (crew -> employee -> airport)",
    "story": "3-reys (`flight_id = 3`) ekipaji a'zolari va ularning tayanch shahri.",
    "taskUz": "`crew_assignment ca JOIN employee e ... JOIN airport ap ...` orqali `ca.flight_id = 3` a'zolarining `e.first_name || ' ' || e.last_name AS crew_member`, `ca.crew_role`, `ap.city` ustunlarini `e.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee, airport`",
    "expectedSql": "SELECT e.first_name || ' ' || e.last_name AS crew_member, ca.crew_role, ap.city FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN airport ap ON ap.airport_code = e.base_airport WHERE ca.flight_id = 3 ORDER BY e.last_name",
    "hint": "`crew_assignment -> employee -> airport` zanjiri.",
    "tags": [
      "JOIN_3",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT e.first_name || ' ' || e.last_name AS crew_member, ca.crew_role, ap.city FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN airport ap ON ap.airport_code = e.base_airport WHERE ca.flight_id = 3 ORDER BY e.last_name"
    ],
    "task": "`crew_assignment ca JOIN employee e ... JOIN airport ap ...` orqali `ca.flight_id = 3` a'zolarining `e.first_name || ' ' || e.last_name AS crew_member`, `ca.crew_role`, `ap.city` ustunlarini `e.last_name` bo'yicha chiqaring.",
    "explanation": "`crew_assignment -> employee -> airport` zanjiri.",
    "titleEn": "crew and their base Shahri (crew -> employee -> airport)",
    "titleRu": "экипаж и их база Shahri (crew -> employee -> airport)",
    "taskEn": "`crew_assignment ca JOIN employee e ... JOIN airport ap ...` using `ca.flight_id = 3` a'zolarining `e.first_name || ' ' || e.last_name AS crew_member`, `ca.crew_role`, `ap.city` columns `e.last_name` ordered by it. 📋 **Source Table(s):** `crew_assignment, employee, airport`",
    "taskRu": "`crew_assignment ca JOIN employee e ... JOIN airport ap ...` через `ca.flight_id = 3` a'zolarining `e.first_name || ' ' || e.last_name AS crew_member`, `ca.crew_role`, `ap.city` столбцы `e.last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `crew_assignment, employee, airport`",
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
    "taskUz": "`flight f JOIN employee c ... JOIN route r ...` orqali `f.status = 'COMPLETED'` va `r.origin_code = 'TAS'` reyslari uchun `f.flight_no`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure - INTERVAL '2 hours', 'DD/MM/YYYY HH24:MI') AS briefing_time` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, employee, route`",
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
    "task": "`flight f JOIN employee c ... JOIN route r ...` orqali `f.status = 'COMPLETED'` va `r.origin_code = 'TAS'` reyslari uchun `f.flight_no`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure - INTERVAL '2 hours', 'DD/MM/YYYY HH24:MI') AS briefing_time` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.",
    "explanation": "`f.scheduled_departure - INTERVAL '2 hours'` ishlating.",
    "titleEn": "flights 2 hour previous Brifing time (INTERVAL '2 hours')",
    "titleRu": "рейсы 2 час предыдущий Brifing время (INTERVAL '2 hours')",
    "taskEn": "`flight f JOIN employee c ... JOIN route r ...` using `f.status = 'COMPLETED'` and `r.origin_code = 'TAS'` flights for `f.flight_no`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure - INTERVAL '2 hours', 'DD/MM/YYYY HH24:MI') AS briefing_time` columns `f.scheduled_departure LIMIT 15` display. 📋 **Source Table(s):** `flight, employee, route`",
    "taskRu": "`flight f JOIN employee c ... JOIN route r ...` через `f.status = 'COMPLETED'` и `r.origin_code = 'TAS'` рейсы для `f.flight_no`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure - INTERVAL '2 hours', 'DD/MM/YYYY HH24:MI') AS briefing_time` столбцы `f.scheduled_departure LIMIT 15` вывести. 📋 **Исходные таблицы:** `flight, employee, route`",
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
    "title": "Samolyot Turining O'rindiqlari va Flot Ro'yxati (2-Jadval + WHERE)",
    "story": "`aircraft` va `aircraft_type` bog'lab, 250+ ekonom o'rindiqli `ACTIVE` samolyotlarni toping.",
    "taskUz": "`t.seats_economy >= 250 AND a.status = 'ACTIVE'` shartida `a.registration`, `t.model`, `t.seats_economy`, `a.home_base` ustunlarini `t.seats_economy DESC, a.registration` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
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
    "task": "`t.seats_economy >= 250 AND a.status = 'ACTIVE'` shartida `a.registration`, `t.model`, `t.seats_economy`, `a.home_base` ustunlarini `t.seats_economy DESC, a.registration` chiqaring.",
    "explanation": "`JOIN aircraft_type t ON t.type_code = a.type_code`.",
    "titleEn": "aircraft type seats and fleet list (2-table + WHERE)",
    "titleRu": "самолёты тип места и флот список (2-табличный + WHERE)",
    "taskEn": "`t.seats_economy >= 250 AND a.status = 'ACTIVE'` condition `a.registration`, `t.model`, `t.seats_economy`, `a.home_base` columns `t.seats_economy DESC, a.registration` display. 📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "`t.seats_economy >= 250 AND a.status = 'ACTIVE'` условие `a.registration`, `t.model`, `t.seats_economy`, `a.home_base` столбцы `t.seats_economy DESC, a.registration` вывести. 📋 **Исходные таблицы:** `aircraft, aircraft_type`",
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
    "title": "Chipta Narxi vs Yo'nalish Asosiy Narxi (ticket -> flight -> route)",
    "story": "Sotilgan chipta narxi (`t.price`) yo'nalish bazaviy narxi (`r.base_fare`) dan qancha farq qiladi?",
    "taskUz": "`ticket t JOIN flight f ... JOIN route r ...` orqali `t.fare_class = 'ECONOMY'` va `t.checked_in = TRUE` chiptalari uchun `t.ticket_id`, `r.origin_code`, `r.destination_code`, `t.price`, `r.base_fare`, `ROUND(t.price - r.base_fare, 2) AS diff` ustunlarini `t.ticket_id LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, flight, route`",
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
    "task": "`ticket t JOIN flight f ... JOIN route r ...` orqali `t.fare_class = 'ECONOMY'` va `t.checked_in = TRUE` chiptalari uchun `t.ticket_id`, `r.origin_code`, `r.destination_code`, `t.price`, `r.base_fare`, `ROUND(t.price - r.base_fare, 2) AS diff` ustunlarini `t.ticket_id LIMIT 15` chiqaring.",
    "explanation": "`ticket -> flight -> route` zanjiri orqali ulaning.",
    "titleEn": "tickets price vs routes main price (ticket -> flight -> route)",
    "titleRu": "билеты цена vs маршруты основной цена (ticket -> flight -> route)",
    "taskEn": "`ticket t JOIN flight f ... JOIN route r ...` using `t.fare_class = 'ECONOMY'` and `t.checked_in = TRUE` tickets for `t.ticket_id`, `r.origin_code`, `r.destination_code`, `t.price`, `r.base_fare`, `ROUND(t.price - r.base_fare, 2) AS diff` columns `t.ticket_id LIMIT 15` display. 📋 **Source Table(s):** `ticket, flight, route`",
    "taskRu": "`ticket t JOIN flight f ... JOIN route r ...` через `t.fare_class = 'ECONOMY'` и `t.checked_in = TRUE` билеты для `t.ticket_id`, `r.origin_code`, `r.destination_code`, `t.price`, `r.base_fare`, `ROUND(t.price - r.base_fare, 2) AS diff` столбцы `t.ticket_id LIMIT 15` вывести. 📋 **Исходные таблицы:** `ticket, flight, route`",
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
    "title": "4-Jadvalli Ta'mir Hisoboti (Event -> Aircraft -> Type + Engineer)",
    "story": "2025-yil aprel oyida qaysi modeldagi samolyotlarga qaysi muhandislar xizmat ko'rsatdi?",
    "taskUz": "`maintenance_event m JOIN aircraft a ... JOIN aircraft_type t ... JOIN employee e ...` orqali `m.event_date >= DATE '2025-04-01' AND m.event_date < DATE '2025-05-01'` hodisalarining `a.registration`, `t.model`, `e.last_name AS engineer`, `TO_CHAR(m.event_date, 'DD/MM/YYYY') AS ev_date`, `m.cost` ustunlarini `m.event_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft, aircraft_type, employee`",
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
    "task": "`maintenance_event m JOIN aircraft a ... JOIN aircraft_type t ... JOIN employee e ...` orqali `m.event_date >= DATE '2025-04-01' AND m.event_date < DATE '2025-05-01'` hodisalarining `a.registration`, `t.model`, `e.last_name AS engineer`, `TO_CHAR(m.event_date, 'DD/MM/YYYY') AS ev_date`, `m.cost` ustunlarini `m.event_date` bo'yicha chiqaring.",
    "explanation": "4 ta jadvalni `INNER JOIN` bilan ulang.",
    "titleEn": "4-table maintenance report (Event -> Aircraft -> Type + Engineer)",
    "titleRu": "4-табличный техобслуживание отчёт (Event -> Aircraft -> Type + Engineer)",
    "taskEn": "`maintenance_event m JOIN aircraft a ... JOIN aircraft_type t ... JOIN employee e ...` using `m.event_date >= DATE '2025-04-01' AND m.event_date < DATE '2025-05-01'` events `a.registration`, `t.model`, `e.last_name AS engineer`, `TO_CHAR(m.event_date, 'DD/MM/YYYY') AS ev_date`, `m.cost` columns `m.event_date` ordered by it. 📋 **Source Table(s):** `maintenance_event, aircraft, aircraft_type, employee`",
    "taskRu": "`maintenance_event m JOIN aircraft a ... JOIN aircraft_type t ... JOIN employee e ...` через `m.event_date >= DATE '2025-04-01' AND m.event_date < DATE '2025-05-01'` события `a.registration`, `t.model`, `e.last_name AS engineer`, `TO_CHAR(m.event_date, 'DD/MM/YYYY') AS ev_date`, `m.cost` столбцы `m.event_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `maintenance_event, aircraft, aircraft_type, employee`",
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
    "title": "Xodim Staji va Salary Band Birgalikda (Range JOIN + DATE)",
    "story": "Xodimning `salary_band` darajasi va `hire_date` formati.",
    "taskUz": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` orqali `sb.band_name = 'Band 4'` xodimlarining `e.first_name || ' ' || e.last_name AS staff`, `sb.band_name`, `TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired`, `e.salary` ustunlarini `e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "expectedSql": "SELECT e.first_name || ' ' || e.last_name AS staff, sb.band_name, TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired, e.salary FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary WHERE sb.band_name = 'Band 4' ORDER BY e.salary DESC",
    "hint": "`BETWEEN sb.low_salary AND sb.high_salary` + `TO_CHAR`.",
    "tags": [
      "NON_EQUI_JOIN",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT e.first_name || ' ' || e.last_name AS staff, sb.band_name, TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired, e.salary FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary WHERE sb.band_name = 'Band 4' ORDER BY e.salary DESC"
    ],
    "task": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` orqali `sb.band_name = 'Band 4'` xodimlarining `e.first_name || ' ' || e.last_name AS staff`, `sb.band_name`, `TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired`, `e.salary` ustunlarini `e.salary DESC` chiqaring.",
    "explanation": "`BETWEEN sb.low_salary AND sb.high_salary` + `TO_CHAR`.",
    "titleEn": "employees tenure and Salary Band together (Range JOIN + DATE)",
    "titleRu": "сотрудники стаж и Salary Band совместно (Range JOIN + DATE)",
    "taskEn": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` using `sb.band_name = 'Band 4'` employees `e.first_name || ' ' || e.last_name AS staff`, `sb.band_name`, `TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired`, `e.salary` columns `e.salary DESC` display. 📋 **Source Table(s):** `employee, salary_band`",
    "taskRu": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` через `sb.band_name = 'Band 4'` сотрудники `e.first_name || ' ' || e.last_name AS staff`, `sb.band_name`, `TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired`, `e.salary` столбцы `e.salary DESC` вывести. 📋 **Исходные таблицы:** `employee, salary_band`",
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
    "taskUz": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06'` reyslari uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport`",
    "expectedSql": "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, r.distance_km, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06' ORDER BY f.scheduled_departure",
    "hint": "Ikkita `airport` aliasidan (`o` va `d`) foydalaning.",
    "tags": [
      "JOIN_4",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, r.distance_km, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06' ORDER BY f.scheduled_departure"
    ],
    "task": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06'` reyslari uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "Ikkita `airport` aliasidan (`o` va `d`) foydalaning.",
    "titleEn": "flights routes Shaharlararo distance and delay (4-table)",
    "titleRu": "рейсы маршруты Shaharlararo дистанция и задержка (4-табличный)",
    "taskEn": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06'` flights for `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport`",
    "taskRu": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06'` рейсы для `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport`",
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
    "title": "Chipta + Parvoz + Samolyot + Yo'lovchi (4-Jadvalli JOIN)",
    "story": "`G-SKEB` samolyoti parvozlariga chipta olgan yo'lovchilar ro'yxati.",
    "taskUz": "`ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id` orqali `a.registration = 'G-SKEB'` uchun `f.flight_no`, `p.first_name || ' ' || p.last_name AS passenger`, `t.fare_class`, `t.price` ustunlarini `f.flight_id, t.ticket_id` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, flight, aircraft, booking, passenger`",
    "expectedSql": "SELECT f.flight_no, p.first_name || ' ' || p.last_name AS passenger, t.fare_class, t.price FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE a.registration = 'G-SKEB' ORDER BY f.flight_id, t.ticket_id",
    "hint": "5 ta jadvalni `PK-FK` orqali bog'lang.",
    "tags": [
      "JOIN_5",
      "TICKET"
    ],
    "solutions": [
      "SELECT f.flight_no, p.first_name || ' ' || p.last_name AS passenger, t.fare_class, t.price FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE a.registration = 'G-SKEB' ORDER BY f.flight_id, t.ticket_id"
    ],
    "task": "`ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id` orqali `a.registration = 'G-SKEB'` uchun `f.flight_no`, `p.first_name || ' ' || p.last_name AS passenger`, `t.fare_class`, `t.price` ustunlarini `f.flight_id, t.ticket_id` bo'yicha chiqaring.",
    "explanation": "5 ta jadvalni `PK-FK` orqali bog'lang.",
    "titleEn": "tickets + flights + aircraft + passengers (4-table JOIN)",
    "titleRu": "билеты + рейсы + самолёты + пассажиры (4-табличный JOIN)",
    "taskEn": "`ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id` using `a.registration = 'G-SKEB'` for `f.flight_no`, `p.first_name || ' ' || p.last_name AS passenger`, `t.fare_class`, `t.price` columns `f.flight_id, t.ticket_id` ordered by it. 📋 **Source Table(s):** `ticket, flight, aircraft, booking, passenger`",
    "taskRu": "`ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id` через `a.registration = 'G-SKEB'` для `f.flight_no`, `p.first_name || ' ' || p.last_name AS passenger`, `t.fare_class`, `t.price` столбцы `f.flight_id, t.ticket_id` и отсортируйте по нему. 📋 **Исходные таблицы:** `ticket, flight, aircraft, booking, passenger`",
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
    "title": "Ekipaj va Parvoz Shaharlari (crew -> flight -> route -> airport)",
    "story": "`flight_id = 2` parvozidagi ekipaj va parvoz shaharlari.",
    "taskUz": "`crew_assignment ca JOIN employee e ... JOIN flight f ... JOIN route r ... JOIN airport d ...` orqali `ca.flight_id = 2` uchun `f.flight_no`, `d.city AS destination_city`, `e.first_name || ' ' || e.last_name AS crew_name`, `ca.crew_role` ustunlarini `e.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee, flight, route, airport`",
    "expectedSql": "SELECT f.flight_no, d.city AS destination_city, e.first_name || ' ' || e.last_name AS crew_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN flight f ON f.flight_id = ca.flight_id JOIN route r ON r.route_id = f.route_id JOIN airport d ON d.airport_code = r.destination_code WHERE ca.flight_id = 2 ORDER BY e.last_name",
    "hint": "`crew_assignment -> flight -> route -> airport` zanjiri.",
    "tags": [
      "JOIN_5",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT f.flight_no, d.city AS destination_city, e.first_name || ' ' || e.last_name AS crew_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN flight f ON f.flight_id = ca.flight_id JOIN route r ON r.route_id = f.route_id JOIN airport d ON d.airport_code = r.destination_code WHERE ca.flight_id = 2 ORDER BY e.last_name"
    ],
    "task": "`crew_assignment ca JOIN employee e ... JOIN flight f ... JOIN route r ... JOIN airport d ...` orqali `ca.flight_id = 2` uchun `f.flight_no`, `d.city AS destination_city`, `e.first_name || ' ' || e.last_name AS crew_name`, `ca.crew_role` ustunlarini `e.last_name` bo'yicha chiqaring.",
    "explanation": "`crew_assignment -> flight -> route -> airport` zanjiri.",
    "titleEn": "crew and flights cities (crew -> flight -> route -> airport)",
    "titleRu": "экипаж и рейсы города (crew -> flight -> route -> airport)",
    "taskEn": "`crew_assignment ca JOIN employee e ... JOIN flight f ... JOIN route r ... JOIN airport d ...` using `ca.flight_id = 2` for `f.flight_no`, `d.city AS destination_city`, `e.first_name || ' ' || e.last_name AS crew_name`, `ca.crew_role` columns `e.last_name` ordered by it. 📋 **Source Table(s):** `crew_assignment, employee, flight, route, airport`",
    "taskRu": "`crew_assignment ca JOIN employee e ... JOIN flight f ... JOIN route r ... JOIN airport d ...` через `ca.flight_id = 2` для `f.flight_no`, `d.city AS destination_city`, `e.first_name || ' ' || e.last_name AS crew_name`, `ca.crew_role` столбцы `e.last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `crew_assignment, employee, flight, route, airport`",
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
    "title": "TO_CHAR Bilan Haftaning Vaqti Va 15 Daqiqa Oldin Boarding",
    "story": "Boarding uchishdan 40 daqiqa oldin boshlanadi (`- INTERVAL '40 minutes'`).",
    "taskUz": "`flight f JOIN aircraft a ... JOIN employee c ...` orqali `a.registration = 'G-SKBC' OR a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` reyslaridan 10 tasini `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_departure - INTERVAL '40 minutes', 'HH24:MI') AS boarding`, `c.last_name AS captain` ustunlari bilan `f.scheduled_departure LIMIT 10` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, employee`",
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
    "task": "`flight f JOIN aircraft a ... JOIN employee c ...` orqali `a.registration = 'G-SKBC' OR a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` reyslaridan 10 tasini `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_departure - INTERVAL '40 minutes', 'HH24:MI') AS boarding`, `c.last_name AS captain` ustunlari bilan `f.scheduled_departure LIMIT 10` chiqaring.",
    "explanation": "`(a.registration = ... OR ...)` qavs ichida yozing.",
    "titleEn": "TO_CHAR with Haftaning time and 15 minutes before Boarding",
    "titleRu": "TO_CHAR с Haftaning время и 15 минуты до Boarding",
    "taskEn": "`flight f JOIN aircraft a ... JOIN employee c ...` using `a.registration = 'G-SKBC' OR a.registration = 'G-SKEB'` and `f.status = 'COMPLETED'` flights 10 tasini `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_departure - INTERVAL '40 minutes', 'HH24:MI') AS boarding`, `c.last_name AS captain` columns with `f.scheduled_departure LIMIT 10` display. 📋 **Source Table(s):** `flight, aircraft, employee`",
    "taskRu": "`flight f JOIN aircraft a ... JOIN employee c ...` через `a.registration = 'G-SKBC' OR a.registration = 'G-SKEB'` и `f.status = 'COMPLETED'` рейсы 10 tasini `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_departure - INTERVAL '40 minutes', 'HH24:MI') AS boarding`, `c.last_name AS captain` столбцы с `f.scheduled_departure LIMIT 10` вывести. 📋 **Исходные таблицы:** `flight, aircraft, employee`",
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
    "title": "Aeroportlar va Ularning Mamlakatlari + Baza Samolyotlari",
    "story": "`aircraft -> airport -> country` va `aircraft_type` ni birgalikda ulab, 4 ta jadvalda hisobot chiqaring.",
    "taskUz": "`aircraft a JOIN aircraft_type t ... JOIN airport ap ... JOIN country c ...` orqali `c.region = 'Europe'` dagi samolyotlar uchun `a.registration`, `t.model`, `ap.city`, `c.country_name`, `TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered` ustunlarini `a.registration LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type, airport, country`",
    "expectedSql": "SELECT a.registration, t.model, ap.city, c.country_name, TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE c.region = 'Europe' ORDER BY a.registration LIMIT 15",
    "hint": "`aircraft -> airport -> country` + `aircraft_type`.",
    "tags": [
      "JOIN_4",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT a.registration, t.model, ap.city, c.country_name, TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE c.region = 'Europe' ORDER BY a.registration LIMIT 15"
    ],
    "task": "`aircraft a JOIN aircraft_type t ... JOIN airport ap ... JOIN country c ...` orqali `c.region = 'Europe'` dagi samolyotlar uchun `a.registration`, `t.model`, `ap.city`, `c.country_name`, `TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered` ustunlarini `a.registration LIMIT 15` chiqaring.",
    "explanation": "`aircraft -> airport -> country` + `aircraft_type`.",
    "titleEn": "airports and their countries + base aircraft",
    "titleRu": "аэропорты и их страны + база самолёты",
    "taskEn": "`aircraft a JOIN aircraft_type t ... JOIN airport ap ... JOIN country c ...` using in `c.region = 'Europe'` aircraft for `a.registration`, `t.model`, `ap.city`, `c.country_name`, `TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered` columns `a.registration LIMIT 15` display. 📋 **Source Table(s):** `aircraft, aircraft_type, airport, country`",
    "taskRu": "`aircraft a JOIN aircraft_type t ... JOIN airport ap ... JOIN country c ...` через в `c.region = 'Europe'` самолёты для `a.registration`, `t.model`, `ap.city`, `c.country_name`, `TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered` столбцы `a.registration LIMIT 15` вывести. 📋 **Исходные таблицы:** `aircraft, aircraft_type, airport, country`",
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
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-06'` uchun Mock Q4 ning barcha 8 ta ustunini (`flight_no`, `departure`, `check_in_closes`, `origin_city`, `destination_city`, `model`, `captain`, `block_minutes`) `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-06'` uchun Mock Q4 ning barcha 8 ta ustunini (`flight_no`, `departure`, `check_in_closes`, `origin_city`, `destination_city`, `model`, `captain`, `block_minutes`) `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "7 ta jadval (airport 2 marta: `o` va `d`) zanjirini to'liq yozing.",
    "titleEn": "Mock Q4 Prep #1: 'G-SKEB' Uchishlari (April 1–5)",
    "titleRu": "Mock Q4 Подготовка #1: 'G-SKEB' Uchishlari (апрель 1–5)",
    "taskEn": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-06'` for Mock Q4 of all 8 ta column (`flight_no`, `departure`, `check_in_closes`, `origin_city`, `destination_city`, `model`, `captain`, `block_minutes`) `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-06'` для Mock Q4 все 8 ta столбец (`flight_no`, `departure`, `check_in_closes`, `origin_city`, `destination_city`, `model`, `captain`, `block_minutes`) `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "taskUz": "`a.registration = 'G-SKEA'`, `f.status = 'COMPLETED'`, `2025-04-01` dan `2025-04-11` gacha bo'lgan reyslar uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "Faqat `a.registration = 'G-SKEA'` ga o'zgartiring.",
    "tags": [
      "MOCK_Q4_DRILL",
      "G-SKEA"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEA'`, `f.status = 'COMPLETED'`, `2025-04-01` dan `2025-04-11` gacha bo'lgan reyslar uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "Faqat `a.registration = 'G-SKEA'` ga o'zgartiring.",
    "titleEn": "Mock Q4 Prep #2: 'G-SKEA' Uchishlari (April 1–10)",
    "titleRu": "Mock Q4 Подготовка #2: 'G-SKEA' Uchishlari (апрель 1–10)",
    "taskEn": "`a.registration = 'G-SKEA'`, `f.status = 'COMPLETED'`, from `2025-04-01` `2025-04-11` until with / matching flights for Mock Q4 of 8 ta column `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`a.registration = 'G-SKEA'`, `f.status = 'COMPLETED'`, из `2025-04-01` `2025-04-11` до с рейсы для Mock Q4 8 ta столбец `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "taskUz": "`a.registration = 'G-SKEB'`, `r.is_international = TRUE`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ustunlarini chiqaring (`check_in_closes` uchishdan 45 daqiqa oldin bo'lsin).\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '45 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`INTERVAL '45 minutes'` va `r.is_international = TRUE` qo'shing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "INTERVAL"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '45 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `r.is_international = TRUE`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ustunlarini chiqaring (`check_in_closes` uchishdan 45 daqiqa oldin bo'lsin).",
    "explanation": "`INTERVAL '45 minutes'` va `r.is_international = TRUE` qo'shing.",
    "titleEn": "Mock Q4 Prep #3: 45 minutes Check-in closing time",
    "titleRu": "Mock Q4 Подготовка #3: 45 минуты Check-in закрытия время",
    "taskEn": "`a.registration = 'G-SKEB'`, `r.is_international = TRUE`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` for Mock Q4 columns display (`check_in_closes` uchishdan 45 minutes before should be). 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`a.registration = 'G-SKEB'`, `r.is_international = TRUE`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` для Mock Q4 столбцы вывести (`check_in_closes` uchishdan 45 минуты до должно быть). 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "taskUz": "`o.airport_code = 'LHR'`, `f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-04` reyslari uchun 6-jadvalli Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE o.airport_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-04' ORDER BY f.scheduled_departure",
    "hint": "`WHERE o.airport_code = 'LHR'` shartini qo'llang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "LHR"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE o.airport_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-04' ORDER BY f.scheduled_departure"
    ],
    "task": "`o.airport_code = 'LHR'`, `f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-04` reyslari uchun 6-jadvalli Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`WHERE o.airport_code = 'LHR'` shartini qo'llang.",
    "titleEn": "Mock Q4 Prep #4: LHR from departed January Boshidagi flights",
    "titleRu": "Mock Q4 Подготовка #4: LHR из вылетел январь Boshidagi рейсы",
    "taskEn": "`o.airport_code = 'LHR'`, `f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-04` flights for 6-table Mock Q4 columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`o.airport_code = 'LHR'`, `f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-04` рейсы для 6-табличный Mock Q4 столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ustunlarini chiqaring, faqat oxirgi ustun `ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes` bo'lsin.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`actual_arrival - actual_departure` ayirmasini oling.",
    "tags": [
      "MOCK_Q4_DRILL",
      "ACTUAL_DURATION"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ustunlarini chiqaring, faqat oxirgi ustun `ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes` bo'lsin.",
    "explanation": "`actual_arrival - actual_departure` ayirmasini oling.",
    "titleEn": "Mock Q4 Prep #5: actual departed duration (Actual Minutes)",
    "titleRu": "Mock Q4 Подготовка #5: фактический вылетел длительность (Actual Minutes)",
    "taskEn": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` for Mock Q4 columns display, only last columns `ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes` should be. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` для Mock Q4 столбцы вывести, только последний столбцы `ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes` должно быть. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "taskUz": "`t.manufacturer = 'Boeing'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-04` reyslari uchun `f.flight_no`, `a.registration`, `t.model`, `o.city AS origin_city`, `d.city AS destination_city`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, a.registration, t.model, o.city AS origin_city, d.city AS destination_city, c.last_name AS captain, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE t.manufacturer = 'Boeing' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-04' ORDER BY f.scheduled_departure",
    "hint": "`t.manufacturer = 'Boeing'` bilan filtrlang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "BOEING"
    ],
    "solutions": [
      "SELECT f.flight_no, a.registration, t.model, o.city AS origin_city, d.city AS destination_city, c.last_name AS captain, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE t.manufacturer = 'Boeing' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-04' ORDER BY f.scheduled_departure"
    ],
    "task": "`t.manufacturer = 'Boeing'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-04` reyslari uchun `f.flight_no`, `a.registration`, `t.model`, `o.city AS origin_city`, `d.city AS destination_city`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`t.manufacturer = 'Boeing'` bilan filtrlang.",
    "titleEn": "Mock Q4 Prep #6: Boeing aircraft April 1–3 flights",
    "titleRu": "Mock Q4 Подготовка #6: Boeing самолёты апрель 1–3 рейсы",
    "taskEn": "`t.manufacturer = 'Boeing'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-04` flights for `f.flight_no`, `a.registration`, `t.model`, `o.city AS origin_city`, `d.city AS destination_city`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`t.manufacturer = 'Boeing'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-04` рейсы для `f.flight_no`, `a.registration`, `t.model`, `o.city AS origin_city`, `d.city AS destination_city`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "taskUz": "`c.first_name = 'Amara' AND c.last_name = 'Diallo'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslari uchun Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo'`.",
    "tags": [
      "MOCK_Q4_DRILL",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`c.first_name = 'Amara' AND c.last_name = 'Diallo'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslari uchun Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo'`.",
    "titleEn": "Mock Q4 Prep #7: captains 'Amara Diallo' flights",
    "titleRu": "Mock Q4 Подготовка #7: капитаны 'Amara Diallo' рейсы",
    "taskEn": "`c.first_name = 'Amara' AND c.last_name = 'Diallo'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` flights for Mock Q4 columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`c.first_name = 'Amara' AND c.last_name = 'Diallo'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` рейсы для Mock Q4 столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun `f.flight_no`, `co.country_name AS origin_country`, `cd.country_name AS dest_country`, `t.model`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, country, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, co.country_name AS origin_country, cd.country_name AS dest_country, t.model, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN country co ON co.country_code = o.country_code JOIN airport d ON d.airport_code = r.destination_code JOIN country cd ON cd.country_code = d.country_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`airport o -> country co` va `airport d -> country cd` deb ikki marta ulang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "JOIN_8"
    ],
    "solutions": [
      "SELECT f.flight_no, co.country_name AS origin_country, cd.country_name AS dest_country, t.model, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN country co ON co.country_code = o.country_code JOIN airport d ON d.airport_code = r.destination_code JOIN country cd ON cd.country_code = d.country_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun `f.flight_no`, `co.country_name AS origin_country`, `cd.country_name AS dest_country`, `t.model`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`airport o -> country co` va `airport d -> country cd` deb ikki marta ulang.",
    "titleEn": "Mock Q4 Prep #8: countries Nomlari with (8-table JOIN!)",
    "titleRu": "Mock Q4 Подготовка #8: страны Nomlari с (8-табличный JOIN!)",
    "taskEn": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` for `f.flight_no`, `co.country_name AS origin_country`, `cd.country_name AS dest_country`, `t.model`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, country, aircraft, aircraft_type`",
    "taskRu": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` для `f.flight_no`, `co.country_name AS origin_country`, `cd.country_name AS dest_country`, `t.model`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, country, aircraft, aircraft_type`",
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
    "title": "Mock Q4 Tayyorgarlik #9: Toshkent (TAS) Bazasiga Keluvchi/Ketuvchi Reyslar",
    "story": "`r.origin_code = 'TAS' OR r.destination_code = 'TAS'` bo'lgan Aprel 1–10 parvozlari (`G-SKEB` siz ham!).",
    "taskUz": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE (r.origin_code = 'TAS' OR r.destination_code = 'TAS') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')` qavs ichida bo'lishi shart!",
    "tags": [
      "MOCK_Q4_DRILL",
      "TAS"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE (r.origin_code = 'TAS' OR r.destination_code = 'TAS') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')` qavs ichida bo'lishi shart!",
    "titleEn": "Mock Q4 Prep #9: Tashkent (TAS) base Keluvchi/Ketuvchi flights",
    "titleRu": "Mock Q4 Подготовка #9: Ташкент (TAS) база Keluvchi/Ketuvchi рейсы",
    "taskEn": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` for Mock Q4 of 8 ta column `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` для Mock Q4 8 ta столбец `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslarida `f.flight_no`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - (f.scheduled_departure - INTERVAL '35 minutes'))) / 60) AS total_journey_min` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, employee`",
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
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslarida `f.flight_no`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - (f.scheduled_departure - INTERVAL '35 minutes'))) / 60) AS total_journey_min` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`INTERVAL '35 minutes'` ayirilgan vaqtdan farqni hisoblang.",
    "titleEn": "Mock Q4 Prep #10: check-indan Qo'nishgacha time",
    "titleRu": "Mock Q4 Подготовка #10: регистрацияdan Qo'nishgacha время",
    "taskEn": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` flights `f.flight_no`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - (f.scheduled_departure - INTERVAL '35 minutes'))) / 60) AS total_journey_min` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, aircraft, employee`",
    "taskRu": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` рейсы `f.flight_no`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - (f.scheduled_departure - INTERVAL '35 minutes'))) / 60) AS total_journey_min` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, aircraft, employee`",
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
    "title": "Mock Q4 Tayyorgarlik #11: G-SKAA + Aprel 1–10 Reyslar",
    "story": "`'G-SKAA'` samolyoti ham Aprel boshida parvoz qilganmi? 6 ta jadvalda tekshiring.",
    "taskUz": "`a.registration = 'G-SKAA'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKAA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`a.registration = 'G-SKAA'` yozing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "G-SKAA"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKAA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKAA'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`a.registration = 'G-SKAA'` yozing.",
    "titleEn": "Mock Q4 Prep #11: G-SKAA + April 1–10 flights",
    "titleRu": "Mock Q4 Подготовка #11: G-SKAA + апрель 1–10 рейсы",
    "taskEn": "`a.registration = 'G-SKAA'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` for Mock Q4 of 8 ta column `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`a.registration = 'G-SKAA'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` для Mock Q4 8 ta столбец `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "title": "Mock Q4 Tayyorgarlik #12: 3 Soatdan Uzoq Parvozlar (block_minutes > 180)",
    "story": "180 daqiqadan uzoq davom etadigan Yanvar 1–10 reyslarini ajratib oling.",
    "taskUz": "`f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-11` va `EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180` shartida `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` ustunlarini `block_minutes DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, t.model, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-11' AND EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180 ORDER BY block_minutes DESC LIMIT 15",
    "hint": "`WHERE` ichida `EXTRACT(EPOCH FROM ...) / 60 > 180` shartini yozing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, t.model, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-11' AND EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180 ORDER BY block_minutes DESC LIMIT 15"
    ],
    "task": "`f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-11` va `EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180` shartida `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` ustunlarini `block_minutes DESC LIMIT 15` chiqaring.",
    "explanation": "`WHERE` ichida `EXTRACT(EPOCH FROM ...) / 60 > 180` shartini yozing.",
    "titleEn": "Mock Q4 Prep #12: 3 hour far / long flights (block_minutes > 180)",
    "titleRu": "Mock Q4 Подготовка #12: 3 час длинный рейсы (block_minutes > 180)",
    "taskEn": "`f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-11` and `EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180` condition `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` columns `block_minutes DESC LIMIT 15` display. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type`",
    "taskRu": "`f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-11` и `EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180` условие `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` столбцы `block_minutes DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type`",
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
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival`, `o.city AS origin_city`, `d.city AS destination_city`, `c.first_name || ' ' || c.last_name AS captain` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival, o.city AS origin_city, d.city AS destination_city, c.first_name || ' ' || c.last_name AS captain FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI')` qo'shing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival, o.city AS origin_city, d.city AS destination_city, c.first_name || ' ' || c.last_name AS captain FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival`, `o.city AS origin_city`, `d.city AS destination_city`, `c.first_name || ' ' || c.last_name AS captain` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI')` qo'shing.",
    "titleEn": "Mock Q4 Prep #13: Formatlangan Qo'nish time with",
    "titleRu": "Mock Q4 Подготовка #13: Formatlangan Qo'nish время с",
    "taskEn": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` for `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival`, `o.city AS origin_city`, `d.city AS destination_city`, `c.first_name || ' ' || c.last_name AS captain` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, employee`",
    "taskRu": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` для `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival`, `o.city AS origin_city`, `d.city AS destination_city`, `c.first_name || ' ' || c.last_name AS captain` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, employee`",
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
    "taskUz": "`a.registration = 'G-SKEB'`, `d.country_code IN ('FR','DE','IT','ES')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslarining Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND d.country_code IN ('FR','DE','IT','ES') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`d.country_code IN ('FR','DE','IT','ES')` shartini qo'shing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "EUROPE"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND d.country_code IN ('FR','DE','IT','ES') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `d.country_code IN ('FR','DE','IT','ES')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslarining Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`d.country_code IN ('FR','DE','IT','ES')` shartini qo'shing.",
    "titleEn": "Mock Q4 Prep #14: Europe routes for 6-table report",
    "titleRu": "Mock Q4 Подготовка #14: Европа маршруты для 6-табличный отчёт",
    "taskEn": "`a.registration = 'G-SKEB'`, `d.country_code IN ('FR','DE','IT','ES')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` flights Mock Q4 columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`a.registration = 'G-SKEB'`, `d.country_code IN ('FR','DE','IT','ES')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` рейсы Mock Q4 столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` uchun `f.flight_no`, `departure` (`DD/MM/YYYY HH24:MI`), `check_in_closes` (`-35 min`, `HH24:MI`), `origin_city`, `destination_city`, `t.model`, `captain`, `block_minutes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`JOIN employee c ON c.emp_id = f.captain_id` ham rostered bo'lmagan (NULL) reyslarni chiqarib tashlaydi!",
    "tags": [
      "MOCK_Q4_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` uchun `f.flight_no`, `departure` (`DD/MM/YYYY HH24:MI`), `check_in_closes` (`-35 min`, `HH24:MI`), `origin_city`, `destination_city`, `t.model`, `captain`, `block_minutes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`JOIN employee c ON c.emp_id = f.captain_id` ham rostered bo'lmagan (NULL) reyslarni chiqarib tashlaydi!",
    "titleEn": "Mock Q4 final Boss #15: official Mock Q4 Rehearsal ('G-SKEB')",
    "titleRu": "Mock Q4 итоговый Boss #15: официальный Mock Q4 Rehearsal ('G-SKEB')",
    "taskEn": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` for `f.flight_no`, `departure` (`DD/MM/YYYY HH24:MI`), `check_in_closes` (`-35 min`, `HH24:MI`), `origin_city`, `destination_city`, `t.model`, `captain`, `block_minutes` columns `f.scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` для `f.flight_no`, `departure` (`DD/MM/YYYY HH24:MI`), `check_in_closes` (`-35 min`, `HH24:MI`), `origin_city`, `destination_city`, `t.model`, `captain`, `block_minutes` столбцы `f.scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
