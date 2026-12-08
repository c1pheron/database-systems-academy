/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 5 (201–250)
 * Trilingual (UZ / RU / EN)
 */
(function (root) {
  const list = [
  {
    "id": 201,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "LEFT JOIN: Hech Bir Samolyoti Yo'q Turni Ham Chiqarish (B744)",
    "story": "Mock Q5 kaliti: `aircraft_type` jadvalida `B744` turi bor, lekin flotda bitta ham `B744` yo'q (`INNER JOIN` uni yo'qotadi).",
    "taskUz": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code` yordamida har bir turning `t.type_code`, `t.model` va `a.registration` ustunlarini `t.type_code, a.registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, a.registration FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code ORDER BY t.type_code, a.registration",
    "hint": "`LEFT JOIN aircraft a ON a.type_code = t.type_code` yozing.",
    "tags": [
      "LEFT_JOIN",
      "OUTER_JOIN",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, a.registration FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code ORDER BY t.type_code, a.registration"
    ],
    "task": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code` yordamida har bir turning `t.type_code`, `t.model` va `a.registration` ustunlarini `t.type_code, a.registration` bo'yicha chiqaring.",
    "explanation": "`LEFT JOIN aircraft a ON a.type_code = t.type_code` yozing.",
    "titleEn": "LEFT JOIN: with no aircraft type also display (B744)",
    "titleRu": "LEFT JOIN: без самолётов тип также вывести (B744)",
    "taskEn": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code` using each type `t.type_code`, `t.model` and `a.registration` columns `t.type_code, a.registration` ordered by it. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code` с помощью для каждого тип `t.type_code`, `t.model` и `a.registration` столбцы `t.type_code, a.registration` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`LEFT JOIN aircraft a ON a.type_code = t.type_code` write.",
    "hintRu": "`LEFT JOIN aircraft a ON a.type_code = t.type_code` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 202,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "O'ng Jadvalda Moslik Yo'q Qatorlarni Topish (a.aircraft_id IS NULL)",
    "story": "`LEFT JOIN` + `WHERE right.pk IS NULL` yordamida nafaqaga chiqqan (0 ta samolyotli) turni aniqlaymiz.",
    "taskUz": "Flotda birorta ham samolyoti mavjud bo'lmagan `aircraft_type` larning `t.type_code`, `t.manufacturer`, `t.model` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code WHERE a.aircraft_id IS NULL",
    "hint": "`WHERE a.aircraft_id IS NULL` shartini bering.",
    "tags": [
      "LEFT_JOIN",
      "ANTI_JOIN"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code WHERE a.aircraft_id IS NULL"
    ],
    "task": "Flotda birorta ham samolyoti mavjud bo'lmagan `aircraft_type` larning `t.type_code`, `t.manufacturer`, `t.model` ustunlarini chiqaring.",
    "explanation": "`WHERE a.aircraft_id IS NULL` shartini bering.",
    "titleEn": "right table matching absent finding rows (a.aircraft_id IS NULL)",
    "titleRu": "правый таблица подходящий нет поиск строк (a.aircraft_id IS NULL)",
    "taskEn": "fleet not a single aircraft existing without `aircraft_type` `t.type_code`, `t.manufacturer`, `t.model` columns display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "флот ни одного самолёты существующий без `aircraft_type` `t.type_code`, `t.manufacturer`, `t.model` столбцы вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`WHERE a.aircraft_id IS NULL` condition give.",
    "hintRu": "`WHERE a.aircraft_id IS NULL` условие дать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 203,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "COUNT(*) vs COUNT(a.aircraft_id) Tuzog'i!",
    "story": "Agar `COUNT(*)` ishlatsangiz, `B744` ham `1` bo'lib qoladi (chunki NULL qatorni ham sanaydi)! `COUNT(a.aircraft_id)` esa aniq `0` beradi.",
    "taskUz": "Har bir `aircraft_type` uchun `t.type_code`, `t.model` va jami samolyotlar soni `COUNT(a.aircraft_id) AS fleet_count` ustunini `fleet_count DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS fleet_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code GROUP BY t.type_code, t.model ORDER BY fleet_count DESC, t.type_code",
    "hint": "`COUNT(*)` emas, `COUNT(a.aircraft_id)` ishlating!",
    "tags": [
      "COUNT_COL",
      "LEFT_JOIN",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS fleet_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code GROUP BY t.type_code, t.model ORDER BY fleet_count DESC, t.type_code"
    ],
    "task": "Har bir `aircraft_type` uchun `t.type_code`, `t.model` va jami samolyotlar soni `COUNT(a.aircraft_id) AS fleet_count` ustunini `fleet_count DESC, t.type_code` chiqaring.",
    "explanation": "`COUNT(*)` emas, `COUNT(a.aircraft_id)` ishlating!",
    "titleEn": "COUNT(*) vs COUNT(a.aircraft_id) trap!",
    "titleRu": "COUNT(*) vs COUNT(a.aircraft_id) ловушка!",
    "taskEn": "each `aircraft_type` for `t.type_code`, `t.model` and total aircraft count `COUNT(a.aircraft_id) AS fleet_count` column `fleet_count DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "для каждого `aircraft_type` для `t.type_code`, `t.model` и итого самолёты количество `COUNT(a.aircraft_id) AS fleet_count` столбец `fleet_count DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`COUNT(*)` not, `COUNT(a.aircraft_id)` use!",
    "hintRu": "`COUNT(*)` не, `COUNT(a.aircraft_id)` использовать!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 204,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "LEFT JOIN Filter Tuzog'i: ON Ichidagi Shart vs WHERE",
    "story": "Agar `WHERE a.home_base = 'LHR'` deb yozsangiz, `LEFT JOIN` dagi NULL qatorlar yo'qoladi! Shart `ON` ichida bo'lishi shart.",
    "taskUz": "Barcha `aircraft_type` lar uchun `t.type_code`, `t.model`, `'LHR'` dagi samolyotlar soni `COUNT(a.aircraft_id) AS lhr_count` ni chiqaring (0 bo'lgan turlar ham chiqsin!).\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS lhr_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY lhr_count DESC, t.type_code",
    "hint": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`!",
    "tags": [
      "LEFT_JOIN_ON",
      "TRAP",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS lhr_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY lhr_count DESC, t.type_code"
    ],
    "task": "Barcha `aircraft_type` lar uchun `t.type_code`, `t.model`, `'LHR'` dagi samolyotlar soni `COUNT(a.aircraft_id) AS lhr_count` ni chiqaring (0 bo'lgan turlar ham chiqsin!).",
    "explanation": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`!",
    "titleEn": "LEFT JOIN Filter trap: ON inside condition vs WHERE",
    "titleRu": "LEFT JOIN Filter ловушка: ON внутри условие vs WHERE",
    "taskEn": "all `aircraft_type` for `t.type_code`, `t.model`, in `'LHR'` aircraft count `COUNT(a.aircraft_id) AS lhr_count` display (0 with / matching type also output!). 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "все `aircraft_type` для `t.type_code`, `t.model`, в `'LHR'` самолёты количество `COUNT(a.aircraft_id) AS lhr_count` вывести (0 с тип также выйти!). 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`!",
    "hintRu": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 205,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mamlakatlar va Ulardagi Aeroportlar Soni (LEFT JOIN)",
    "story": "Ba'zi mamlakatlarda (`IE` - Ireland) bizning aeroportlarimiz yo'q (`0`). `LEFT JOIN` bilan barchasini ko'ramiz.",
    "taskUz": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` orqali har bir davlat uchun `c.country_code`, `c.country_name`, `COUNT(a.airport_code) AS airport_count` ustunlarini `airport_count DESC, c.country_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `country, airport`",
    "expectedSql": "SELECT c.country_code, c.country_name, COUNT(a.airport_code) AS airport_count FROM country c LEFT JOIN airport a ON a.country_code = c.country_code GROUP BY c.country_code, c.country_name ORDER BY airport_count DESC, c.country_code",
    "hint": "`COUNT(a.airport_code)` bilan NULL larni 0 deb sanang.",
    "tags": [
      "LEFT_JOIN",
      "COUNT_COL",
      "COUNTRY"
    ],
    "solutions": [
      "SELECT c.country_code, c.country_name, COUNT(a.airport_code) AS airport_count FROM country c LEFT JOIN airport a ON a.country_code = c.country_code GROUP BY c.country_code, c.country_name ORDER BY airport_count DESC, c.country_code"
    ],
    "task": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` orqali har bir davlat uchun `c.country_code`, `c.country_name`, `COUNT(a.airport_code) AS airport_count` ustunlarini `airport_count DESC, c.country_code` chiqaring.",
    "explanation": "`COUNT(a.airport_code)` bilan NULL larni 0 deb sanang.",
    "titleEn": "countries and Ulardagi airports count (LEFT JOIN)",
    "titleRu": "страны и Ulardagi аэропорты количество (LEFT JOIN)",
    "taskEn": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` using each countries for `c.country_code`, `c.country_name`, `COUNT(a.airport_code) AS airport_count` columns `airport_count DESC, c.country_code` display. 📋 **Source Table(s):** `country, airport`",
    "taskRu": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` через для каждого страны для `c.country_code`, `c.country_name`, `COUNT(a.airport_code) AS airport_count` столбцы `airport_count DESC, c.country_code` вывести. 📋 **Исходные таблицы:** `country, airport`",
    "hintEn": "`COUNT(a.airport_code)` with NULL 0 as count.",
    "hintRu": "`COUNT(a.airport_code)` с NULL 0 как посчитать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 206,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Muhandislar va Bajargan Ta'mirlari Soni (LEFT JOIN)",
    "story": "Har bir muhandis (`job_title = 'ENGINEER'`) jami nechta ta'mir hodisasini bajargan?",
    "taskUz": "`employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id` orqali `e.job_title = 'ENGINEER'` larning `e.last_name`, `COUNT(m.event_id) AS maint_count` ustunlarini `maint_count DESC, e.last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event`",
    "expectedSql": "SELECT e.last_name, COUNT(m.event_id) AS maint_count FROM employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id WHERE e.job_title = 'ENGINEER' GROUP BY e.emp_id, e.last_name ORDER BY maint_count DESC, e.last_name",
    "hint": "`WHERE e.job_title = 'ENGINEER'` chap jadvalga tegishli bo'lgani uchun xavfsiz!",
    "tags": [
      "LEFT_JOIN",
      "ENGINEER",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT e.last_name, COUNT(m.event_id) AS maint_count FROM employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id WHERE e.job_title = 'ENGINEER' GROUP BY e.emp_id, e.last_name ORDER BY maint_count DESC, e.last_name"
    ],
    "task": "`employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id` orqali `e.job_title = 'ENGINEER'` larning `e.last_name`, `COUNT(m.event_id) AS maint_count` ustunlarini `maint_count DESC, e.last_name` chiqaring.",
    "explanation": "`WHERE e.job_title = 'ENGINEER'` chap jadvalga tegishli bo'lgani uchun xavfsiz!",
    "titleEn": "engineers and execute maintenance count (LEFT JOIN)",
    "titleRu": "инженеры и выполнить техобслуживание количество (LEFT JOIN)",
    "taskEn": "`employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id` using `e.job_title = 'ENGINEER'` `e.last_name`, `COUNT(m.event_id) AS maint_count` columns `maint_count DESC, e.last_name` display. 📋 **Source Table(s):** `employee, maintenance_event`",
    "taskRu": "`employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id` через `e.job_title = 'ENGINEER'` `e.last_name`, `COUNT(m.event_id) AS maint_count` столбцы `maint_count DESC, e.last_name` вывести. 📋 **Исходные таблицы:** `employee, maintenance_event`",
    "hintEn": "`WHERE e.job_title = 'ENGINEER'` left table tegishli with / matching for xavfsiz!",
    "hintRu": "`WHERE e.job_title = 'ENGINEER'` левый таблица tegishli с для xavfsiz!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 207,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Xizmat Ko'rsatmagan Samolyotlar Tekshiruvi (TAS Bazasi)",
    "story": "Barcha `aircraft_type` lar bo'yicha `'TAS'` bazasidagi samolyotlar soni (0 lar bilan).",
    "taskUz": "Barcha `aircraft_type` lar uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS tas_count` ustunlarini `tas_count DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS tas_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'TAS' GROUP BY t.type_code, t.model ORDER BY tas_count DESC, t.type_code",
    "hint": "`AND a.home_base = 'TAS'` ni `ON` ga yozing.",
    "tags": [
      "LEFT_JOIN_ON",
      "TAS"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS tas_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'TAS' GROUP BY t.type_code, t.model ORDER BY tas_count DESC, t.type_code"
    ],
    "task": "Barcha `aircraft_type` lar uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS tas_count` ustunlarini `tas_count DESC, t.type_code` chiqaring.",
    "explanation": "`AND a.home_base = 'TAS'` ni `ON` ga yozing.",
    "titleEn": "service show aircraft inspection / check (TAS base)",
    "titleRu": "обслуживание показать самолёты проверка (TAS база)",
    "taskEn": "all `aircraft_type` for `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS tas_count` columns `tas_count DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "все `aircraft_type` для `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS tas_count` столбцы `tas_count DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base = 'TAS'` to `ON` write.",
    "hintRu": "`AND a.home_base = 'TAS'` к `ON` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 208,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Aeroportlar va Ulardan Boshlanuvchi Yo'nalishlar Soni",
    "story": "Faqat 4 ta hubdan (`LHR`, `MAN`, `TAS`, `DXB`) reyslar uchadi, qolgan 20 ta aeroportda jo'nash yo'nalishi `0`!",
    "taskUz": "`airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code` orqali barcha aeroportlarning `ap.airport_code`, `ap.city`, `COUNT(r.route_id) AS outbound_routes` ustunlarini `outbound_routes DESC, ap.airport_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `airport, route`",
    "expectedSql": "SELECT ap.airport_code, ap.city, COUNT(r.route_id) AS outbound_routes FROM airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code GROUP BY ap.airport_code, ap.city ORDER BY outbound_routes DESC, ap.airport_code",
    "hint": "`COUNT(r.route_id)` yozing.",
    "tags": [
      "LEFT_JOIN",
      "ROUTE",
      "AIRPORT"
    ],
    "solutions": [
      "SELECT ap.airport_code, ap.city, COUNT(r.route_id) AS outbound_routes FROM airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code GROUP BY ap.airport_code, ap.city ORDER BY outbound_routes DESC, ap.airport_code"
    ],
    "task": "`airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code` orqali barcha aeroportlarning `ap.airport_code`, `ap.city`, `COUNT(r.route_id) AS outbound_routes` ustunlarini `outbound_routes DESC, ap.airport_code` chiqaring.",
    "explanation": "`COUNT(r.route_id)` yozing.",
    "titleEn": "airports and Ulardan Boshlanuvchi routes count",
    "titleRu": "аэропорты и Ulardan Boshlanuvchi маршруты количество",
    "taskEn": "`airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code` using all airports `ap.airport_code`, `ap.city`, `COUNT(r.route_id) AS outbound_routes` columns `outbound_routes DESC, ap.airport_code` display. 📋 **Source Table(s):** `airport, route`",
    "taskRu": "`airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code` через все аэропорты `ap.airport_code`, `ap.city`, `COUNT(r.route_id) AS outbound_routes` столбцы `outbound_routes DESC, ap.airport_code` вывести. 📋 **Исходные таблицы:** `airport, route`",
    "hintEn": "`COUNT(r.route_id)` write.",
    "hintRu": "`COUNT(r.route_id)` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 209,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Kapitanlar va Ularning Aprel 1–10 Reyslari Soni",
    "story": "Barcha kapitanlar (`job_title = 'CAPTAIN'`) 2025-yil 1–10 aprel oralig'ida nechta COMPLETED parvoz bajargan (0 bo'lsa ham chiqsin)?",
    "taskUz": "`employee e LEFT JOIN flight f ON f.captain_id = e.emp_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` orqali `e.job_title = 'CAPTAIN'` larning `e.first_name`, `e.last_name`, `COUNT(f.flight_id) AS flight_count` ustunlarini `flight_count DESC, e.last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, flight`",
    "expectedSql": "SELECT e.first_name, e.last_name, COUNT(f.flight_id) AS flight_count FROM employee e LEFT JOIN flight f ON f.captain_id = e.emp_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' WHERE e.job_title = 'CAPTAIN' GROUP BY e.emp_id, e.first_name, e.last_name ORDER BY flight_count DESC, e.last_name",
    "hint": "Parvozga oid barcha filtrlar `LEFT JOIN ... ON` ichida turishi shart!",
    "tags": [
      "LEFT_JOIN_ON",
      "CAPTAIN",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, COUNT(f.flight_id) AS flight_count FROM employee e LEFT JOIN flight f ON f.captain_id = e.emp_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' WHERE e.job_title = 'CAPTAIN' GROUP BY e.emp_id, e.first_name, e.last_name ORDER BY flight_count DESC, e.last_name"
    ],
    "task": "`employee e LEFT JOIN flight f ON f.captain_id = e.emp_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` orqali `e.job_title = 'CAPTAIN'` larning `e.first_name`, `e.last_name`, `COUNT(f.flight_id) AS flight_count` ustunlarini `flight_count DESC, e.last_name` chiqaring.",
    "explanation": "Parvozga oid barcha filtrlar `LEFT JOIN ... ON` ichida turishi shart!",
    "titleEn": "captains and their April 1–10 flights count",
    "titleRu": "капитаны и их апрель 1–10 рейсы количество",
    "taskEn": "`employee e LEFT JOIN flight f ON f.captain_id = e.emp_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` using `e.job_title = 'CAPTAIN'` `e.first_name`, `e.last_name`, `COUNT(f.flight_id) AS flight_count` columns `flight_count DESC, e.last_name` display. 📋 **Source Table(s):** `employee, flight`",
    "taskRu": "`employee e LEFT JOIN flight f ON f.captain_id = e.emp_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` через `e.job_title = 'CAPTAIN'` `e.first_name`, `e.last_name`, `COUNT(f.flight_id) AS flight_count` столбцы `flight_count DESC, e.last_name` вывести. 📋 **Исходные таблицы:** `employee, flight`",
    "hintEn": "flights oid all filter `LEFT JOIN ... ON` inside must be condition!",
    "hintRu": "рейсы oid все фильтр `LEFT JOIN ... ON` внутри должно находиться условие!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 210,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Menejerlar va Ularning Qo'l Ostidagilar Soni",
    "story": "Har bir `MANAGER` qo'l ostida nechta xodim ishlaydi?",
    "taskUz": "`employee m LEFT JOIN employee sub ON sub.manager_id = m.emp_id` yordamida `m.job_title = 'MANAGER'` larning `m.last_name`, `COUNT(sub.emp_id) AS team_size` ustunlarini `team_size DESC, m.last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT m.last_name, COUNT(sub.emp_id) AS team_size FROM employee m LEFT JOIN employee sub ON sub.manager_id = m.emp_id WHERE m.job_title = 'MANAGER' GROUP BY m.emp_id, m.last_name ORDER BY team_size DESC, m.last_name",
    "hint": "Self `LEFT JOIN` ishlating.",
    "tags": [
      "SELF_JOIN",
      "LEFT_JOIN"
    ],
    "solutions": [
      "SELECT m.last_name, COUNT(sub.emp_id) AS team_size FROM employee m LEFT JOIN employee sub ON sub.manager_id = m.emp_id WHERE m.job_title = 'MANAGER' GROUP BY m.emp_id, m.last_name ORDER BY team_size DESC, m.last_name"
    ],
    "task": "`employee m LEFT JOIN employee sub ON sub.manager_id = m.emp_id` yordamida `m.job_title = 'MANAGER'` larning `m.last_name`, `COUNT(sub.emp_id) AS team_size` ustunlarini `team_size DESC, m.last_name` chiqaring.",
    "explanation": "Self `LEFT JOIN` ishlating.",
    "titleEn": "managers and their manual under count",
    "titleRu": "менеджеры и их ручной под количество",
    "taskEn": "`employee m LEFT JOIN employee sub ON sub.manager_id = m.emp_id` using `m.job_title = 'MANAGER'` `m.last_name`, `COUNT(sub.emp_id) AS team_size` columns `team_size DESC, m.last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee m LEFT JOIN employee sub ON sub.manager_id = m.emp_id` с помощью `m.job_title = 'MANAGER'` `m.last_name`, `COUNT(sub.emp_id) AS team_size` столбцы `team_size DESC, m.last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "Self `LEFT JOIN` use.",
    "hintRu": "Self `LEFT JOIN` использовать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 211,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Maosh Darajasi va Xodimlar Soni (LEFT JOIN + BETWEEN)",
    "story": "Har bir `salary_band` ga nechta xodim tushadi?",
    "taskUz": "`salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary` orqali `sb.band_name`, `COUNT(e.emp_id) AS emp_count` ustunlarini `sb.band_id` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `salary_band, employee`",
    "expectedSql": "SELECT sb.band_name, COUNT(e.emp_id) AS emp_count FROM salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name ORDER BY sb.band_id",
    "hint": "`LEFT JOIN ... ON e.salary BETWEEN ...`.",
    "tags": [
      "LEFT_JOIN",
      "SALARY_BAND"
    ],
    "solutions": [
      "SELECT sb.band_name, COUNT(e.emp_id) AS emp_count FROM salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name ORDER BY sb.band_id"
    ],
    "task": "`salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary` orqali `sb.band_name`, `COUNT(e.emp_id) AS emp_count` ustunlarini `sb.band_id` bo'yicha chiqaring.",
    "explanation": "`LEFT JOIN ... ON e.salary BETWEEN ...`.",
    "titleEn": "salary level and employees count (LEFT JOIN + BETWEEN)",
    "titleRu": "зарплата уровень и сотрудники количество (LEFT JOIN + BETWEEN)",
    "taskEn": "`salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary` using `sb.band_name`, `COUNT(e.emp_id) AS emp_count` columns `sb.band_id` ordered by it. 📋 **Source Table(s):** `salary_band, employee`",
    "taskRu": "`salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary` через `sb.band_name`, `COUNT(e.emp_id) AS emp_count` столбцы `sb.band_id` и отсортируйте по нему. 📋 **Исходные таблицы:** `salary_band, employee`",
    "hintEn": "`LEFT JOIN ... ON e.salary BETWEEN ...`.",
    "hintRu": "`LEFT JOIN ... ON e.salary BETWEEN ...`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 212,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Samolyotlar va Ularning AOG Hodisalari Soni",
    "story": "Barcha `LHR` samolyotlarida nechta `'AOG'` favqulodda ta'mir sodir bo'lgan (0 lar bilan)?",
    "taskUz": "`aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id AND m.event_type = 'AOG'` orqali `a.home_base = 'LHR'` samolyotlarining `a.registration`, `COUNT(m.event_id) AS aog_count` ustunlarini `aog_count DESC, a.registration` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event`",
    "expectedSql": "SELECT a.registration, COUNT(m.event_id) AS aog_count FROM aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id AND m.event_type = 'AOG' WHERE a.home_base = 'LHR' GROUP BY a.aircraft_id, a.registration ORDER BY aog_count DESC, a.registration",
    "hint": "`AND m.event_type = 'AOG'` ni `ON` ichiga qo'ying.",
    "tags": [
      "LEFT_JOIN_ON",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, COUNT(m.event_id) AS aog_count FROM aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id AND m.event_type = 'AOG' WHERE a.home_base = 'LHR' GROUP BY a.aircraft_id, a.registration ORDER BY aog_count DESC, a.registration"
    ],
    "task": "`aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id AND m.event_type = 'AOG'` orqali `a.home_base = 'LHR'` samolyotlarining `a.registration`, `COUNT(m.event_id) AS aog_count` ustunlarini `aog_count DESC, a.registration` chiqaring.",
    "explanation": "`AND m.event_type = 'AOG'` ni `ON` ichiga qo'ying.",
    "titleEn": "aircraft and their AOG events count",
    "titleRu": "самолёты и их AOG события количество",
    "taskEn": "`aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id AND m.event_type = 'AOG'` using `a.home_base = 'LHR'` aircraft `a.registration`, `COUNT(m.event_id) AS aog_count` columns `aog_count DESC, a.registration` display. 📋 **Source Table(s):** `aircraft, maintenance_event`",
    "taskRu": "`aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id AND m.event_type = 'AOG'` через `a.home_base = 'LHR'` самолёты `a.registration`, `COUNT(m.event_id) AS aog_count` столбцы `aog_count DESC, a.registration` вывести. 📋 **Исходные таблицы:** `aircraft, maintenance_event`",
    "hintEn": "`AND m.event_type = 'AOG'` `ON` into place / put.",
    "hintRu": "`AND m.event_type = 'AOG'` `ON` внутрь поставьте.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 213,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Ishga Olinmagan Nomzodlar (job_applicant LEFT JOIN employee)",
    "story": "Nomzodlar orasidan hali `employee` jadvaliga qo'shilmaganlarni `LEFT JOIN` bilan toping.",
    "taskUz": "`job_applicant ja LEFT JOIN employee e ON e.first_name = ja.first_name AND e.last_name = ja.last_name` orqali `e.emp_id IS NULL` bo'lgan nomzodlarning `ja.first_name`, `ja.last_name`, `ja.job_title` ustunlarini `ja.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "expectedSql": "SELECT ja.first_name, ja.last_name, ja.job_title FROM job_applicant ja LEFT JOIN employee e ON e.first_name = ja.first_name AND e.last_name = ja.last_name WHERE e.emp_id IS NULL ORDER BY ja.last_name",
    "hint": "`WHERE e.emp_id IS NULL` anti-join.",
    "tags": [
      "LEFT_JOIN",
      "ANTI_JOIN",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT ja.first_name, ja.last_name, ja.job_title FROM job_applicant ja LEFT JOIN employee e ON e.first_name = ja.first_name AND e.last_name = ja.last_name WHERE e.emp_id IS NULL ORDER BY ja.last_name"
    ],
    "task": "`job_applicant ja LEFT JOIN employee e ON e.first_name = ja.first_name AND e.last_name = ja.last_name` orqali `e.emp_id IS NULL` bo'lgan nomzodlarning `ja.first_name`, `ja.last_name`, `ja.job_title` ustunlarini `ja.last_name` bo'yicha chiqaring.",
    "explanation": "`WHERE e.emp_id IS NULL` anti-join.",
    "titleEn": "to work not included applicants (job_applicant LEFT JOIN employee)",
    "titleRu": "на работу не включённые кандидаты (job_applicant LEFT JOIN employee)",
    "taskEn": "`job_applicant ja LEFT JOIN employee e ON e.first_name = ja.first_name AND e.last_name = ja.last_name` using `e.emp_id IS NULL` with / matching applicants `ja.first_name`, `ja.last_name`, `ja.job_title` columns `ja.last_name` ordered by it. 📋 **Source Table(s):** `job_applicant, employee`",
    "taskRu": "`job_applicant ja LEFT JOIN employee e ON e.first_name = ja.first_name AND e.last_name = ja.last_name` через `e.emp_id IS NULL` с кандидаты `ja.first_name`, `ja.last_name`, `ja.job_title` столбцы `ja.last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `job_applicant, employee`",
    "hintEn": "`WHERE e.emp_id IS NULL` anti-join.",
    "hintRu": "`WHERE e.emp_id IS NULL` anti-join.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 214,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "ACTIVE Samolyotlar Soni Har Bir Turda (LEFT JOIN)",
    "story": "Har bir `aircraft_type` dagi faqat `'ACTIVE'` holatdagi samolyotlar soni (0 bo'lsa ham chiqsin).",
    "taskUz": "`t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS active_count` ustunlarini `active_count DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS active_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.status = 'ACTIVE' GROUP BY t.type_code, t.model ORDER BY active_count DESC, t.type_code",
    "hint": "`AND a.status = 'ACTIVE'` shartini `ON` ichiga qo'ying.",
    "tags": [
      "LEFT_JOIN_ON",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS active_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.status = 'ACTIVE' GROUP BY t.type_code, t.model ORDER BY active_count DESC, t.type_code"
    ],
    "task": "`t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS active_count` ustunlarini `active_count DESC, t.type_code` chiqaring.",
    "explanation": "`AND a.status = 'ACTIVE'` shartini `ON` ichiga qo'ying.",
    "titleEn": "ACTIVE aircraft count each type (LEFT JOIN)",
    "titleRu": "ACTIVE самолёты количество для каждого тип (LEFT JOIN)",
    "taskEn": "`t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS active_count` columns `active_count DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "`t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS active_count` столбцы `active_count DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.status = 'ACTIVE'` condition `ON` into place / put.",
    "hintRu": "`AND a.status = 'ACTIVE'` условие `ON` внутрь поставьте.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 215,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Ishlab Chiqaruvchi Bo'yicha Umumiy Flot va Jami Xizmatlar",
    "story": "`aircraft_type` dagi barcha turlar uchun `STORED` samolyotlar sonini hisoblang.",
    "taskUz": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `COUNT(a.aircraft_id) AS stored_count` ustunlarini `stored_count DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, COUNT(a.aircraft_id) AS stored_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.status = 'STORED' GROUP BY t.type_code, t.manufacturer ORDER BY stored_count DESC, t.type_code",
    "hint": "`AND a.status = 'STORED'` ni `ON` ga yozing.",
    "tags": [
      "LEFT_JOIN_ON",
      "STORED"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, COUNT(a.aircraft_id) AS stored_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.status = 'STORED' GROUP BY t.type_code, t.manufacturer ORDER BY stored_count DESC, t.type_code"
    ],
    "task": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `COUNT(a.aircraft_id) AS stored_count` ustunlarini `stored_count DESC, t.type_code` chiqaring.",
    "explanation": "`AND a.status = 'STORED'` ni `ON` ga yozing.",
    "titleEn": "manufacturer by overall fleet and total service",
    "titleRu": "производитель по общий флот и итого обслуживание",
    "taskEn": "each `aircraft_type` for `t.type_code`, `t.manufacturer`, `COUNT(a.aircraft_id) AS stored_count` columns `stored_count DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "для каждого `aircraft_type` для `t.type_code`, `t.manufacturer`, `COUNT(a.aircraft_id) AS stored_count` столбцы `stored_count DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.status = 'STORED'` to `ON` write.",
    "hintRu": "`AND a.status = 'STORED'` к `ON` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 216,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "STRING_AGG Asosi: Baza Bo'yicha Samolyotlar Ro'yxati",
    "story": "Mock Q5 ning ikkinchi asosiy quroli: `STRING_AGG(col, ', ')` bir guruhdagi barcha satrlarni bitta matnga birlashtiradi!",
    "taskUz": "`aircraft` jadvalidan `home_base IS NOT NULL` bazalar uchun `home_base`, `COUNT(*) AS fleet_count` va `STRING_AGG(registration, ', ') AS regs` ustunlarini `home_base` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT home_base, COUNT(*) AS fleet_count, STRING_AGG(registration, ', ') AS regs FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY home_base",
    "hint": "`STRING_AGG(registration, ', ')` yozing.",
    "tags": [
      "STRING_AGG",
      "GROUP_BY",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT home_base, COUNT(*) AS fleet_count, STRING_AGG(registration, ', ') AS regs FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY home_base"
    ],
    "task": "`aircraft` jadvalidan `home_base IS NOT NULL` bazalar uchun `home_base`, `COUNT(*) AS fleet_count` va `STRING_AGG(registration, ', ') AS regs` ustunlarini `home_base` bo'yicha chiqaring.",
    "explanation": "`STRING_AGG(registration, ', ')` yozing.",
    "titleEn": "STRING_AGG basics: base by aircraft list",
    "titleRu": "STRING_AGG основы: база по самолёты список",
    "taskEn": "`aircraft` table `home_base IS NOT NULL` base for `home_base`, `COUNT(*) AS fleet_count` and `STRING_AGG(registration, ', ') AS regs` columns `home_base` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`aircraft` таблица `home_base IS NOT NULL` база для `home_base`, `COUNT(*) AS fleet_count` и `STRING_AGG(registration, ', ') AS regs` столбцы `home_base` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`STRING_AGG(registration, ', ')` write.",
    "hintRu": "`STRING_AGG(registration, ', ')` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 217,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "STRING_AGG Ichida Alifbo Tartiblash (ORDER BY a.registration)",
    "story": "`STRING_AGG` ichida vergul bilan birlashtirilgan qiymatlar alifbo tartibida bo'lishi uchun `ORDER BY` ni qavsning ichiga yozing!",
    "taskUz": "`home_base IS NOT NULL` bazalar uchun `home_base`, `STRING_AGG(registration, ', ' ORDER BY registration) AS sorted_regs` ustunlarini `home_base` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT home_base, STRING_AGG(registration, ', ' ORDER BY registration) AS sorted_regs FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY home_base",
    "hint": "`STRING_AGG(registration, ', ' ORDER BY registration)`.",
    "tags": [
      "STRING_AGG",
      "ORDER_BY",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT home_base, STRING_AGG(registration, ', ' ORDER BY registration) AS sorted_regs FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY home_base"
    ],
    "task": "`home_base IS NOT NULL` bazalar uchun `home_base`, `STRING_AGG(registration, ', ' ORDER BY registration) AS sorted_regs` ustunlarini `home_base` bo'yicha chiqaring.",
    "explanation": "`STRING_AGG(registration, ', ' ORDER BY registration)`.",
    "titleEn": "STRING_AGG inside alphabetical sort (ORDER BY a.registration)",
    "titleRu": "STRING_AGG внутри алфавитный упорядочить (ORDER BY a.registration)",
    "taskEn": "`home_base IS NOT NULL` base for `home_base`, `STRING_AGG(registration, ', ' ORDER BY registration) AS sorted_regs` columns `home_base` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`home_base IS NOT NULL` база для `home_base`, `STRING_AGG(registration, ', ' ORDER BY registration) AS sorted_regs` столбцы `home_base` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`STRING_AGG(registration, ', ' ORDER BY registration)`.",
    "hintRu": "`STRING_AGG(registration, ', ' ORDER BY registration)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 218,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "COALESCE(STRING_AGG(...), '') — NULL Ro'yxatni Bo'sh Satrga Aylantirish",
    "story": "Agar guruhda 0 ta element topilsa, `STRING_AGG` `NULL` qaytaradi. Mock Q5 bo'sh ro'yxat (`''`) talab qiladi!",
    "taskUz": "Barcha `aircraft_type` lar uchun `t.type_code`, `COUNT(a.aircraft_id) AS lgw_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `lgw_count DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, COUNT(a.aircraft_id) AS lgw_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LGW' GROUP BY t.type_code ORDER BY lgw_count DESC, t.type_code",
    "hint": "`COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '')`!",
    "tags": [
      "COALESCE",
      "STRING_AGG",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT t.type_code, COUNT(a.aircraft_id) AS lgw_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LGW' GROUP BY t.type_code ORDER BY lgw_count DESC, t.type_code"
    ],
    "task": "Barcha `aircraft_type` lar uchun `t.type_code`, `COUNT(a.aircraft_id) AS lgw_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `lgw_count DESC, t.type_code` chiqaring.",
    "explanation": "`COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '')`!",
    "titleEn": "COALESCE(STRING_AGG(...), '') — NULL list empty Satrga Aylantirish",
    "titleRu": "COALESCE(STRING_AGG(...), '') — NULL список пустой Satrga Aylantirish",
    "taskEn": "all `aircraft_type` for `t.type_code`, `COUNT(a.aircraft_id) AS lgw_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `lgw_count DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "все `aircraft_type` для `t.type_code`, `COUNT(a.aircraft_id) AS lgw_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `lgw_count DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '')`!",
    "hintRu": "`COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '')`!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 219,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mamlakatlar Bo'yicha Aeroportlar Ro'yxati (STRING_AGG)",
    "story": "Har bir davlatdagi aeroport kodlarini vergul bilan ajratib chiqaring (0 ta aeroportli davlatda bo'sh satr `''`).",
    "taskUz": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` orqali `c.country_name`, `COUNT(a.airport_code) AS cnt`, `COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '') AS codes` ustunlarini `cnt DESC, c.country_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `country, airport`",
    "expectedSql": "SELECT c.country_name, COUNT(a.airport_code) AS cnt, COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '') AS codes FROM country c LEFT JOIN airport a ON a.country_code = c.country_code GROUP BY c.country_code, c.country_name ORDER BY cnt DESC, c.country_name",
    "hint": "`COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '')`.",
    "tags": [
      "STRING_AGG",
      "LEFT_JOIN",
      "COUNTRY"
    ],
    "solutions": [
      "SELECT c.country_name, COUNT(a.airport_code) AS cnt, COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '') AS codes FROM country c LEFT JOIN airport a ON a.country_code = c.country_code GROUP BY c.country_code, c.country_name ORDER BY cnt DESC, c.country_name"
    ],
    "task": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` orqali `c.country_name`, `COUNT(a.airport_code) AS cnt`, `COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '') AS codes` ustunlarini `cnt DESC, c.country_name` chiqaring.",
    "explanation": "`COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '')`.",
    "titleEn": "countries by airports list (STRING_AGG)",
    "titleRu": "страны по аэропорты список (STRING_AGG)",
    "taskEn": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` using `c.country_name`, `COUNT(a.airport_code) AS cnt`, `COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '') AS codes` columns `cnt DESC, c.country_name` display. 📋 **Source Table(s):** `country, airport`",
    "taskRu": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` через `c.country_name`, `COUNT(a.airport_code) AS cnt`, `COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '') AS codes` столбцы `cnt DESC, c.country_name` вывести. 📋 **Исходные таблицы:** `country, airport`",
    "hintEn": "`COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '')`.",
    "hintRu": "`COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '')`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 220,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Lavozim Bo'yicha Xodimlar Familiyalari Ro'yxati",
    "story": "Har bir `job_title` dagi xodimlar familiyalarini alifbo tartibida bitta satrga jamlaymiz.",
    "taskUz": "`employee` jadvalidan `job_title`, `COUNT(*) AS staff_cnt`, `STRING_AGG(last_name, ', ' ORDER BY last_name) AS staff_list` ustunlarini `staff_cnt DESC, job_title` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, COUNT(*) AS staff_cnt, STRING_AGG(last_name, ', ' ORDER BY last_name) AS staff_list FROM employee GROUP BY job_title ORDER BY staff_cnt DESC, job_title",
    "hint": "`STRING_AGG(last_name, ', ' ORDER BY last_name)`.",
    "tags": [
      "STRING_AGG",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT job_title, COUNT(*) AS staff_cnt, STRING_AGG(last_name, ', ' ORDER BY last_name) AS staff_list FROM employee GROUP BY job_title ORDER BY staff_cnt DESC, job_title"
    ],
    "task": "`employee` jadvalidan `job_title`, `COUNT(*) AS staff_cnt`, `STRING_AGG(last_name, ', ' ORDER BY last_name) AS staff_list` ustunlarini `staff_cnt DESC, job_title` chiqaring.",
    "explanation": "`STRING_AGG(last_name, ', ' ORDER BY last_name)`.",
    "titleEn": "job roles by employees last name list",
    "titleRu": "должности по сотрудники фамилия список",
    "taskEn": "`employee` table `job_title`, `COUNT(*) AS staff_cnt`, `STRING_AGG(last_name, ', ' ORDER BY last_name) AS staff_list` columns `staff_cnt DESC, job_title` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee` таблица `job_title`, `COUNT(*) AS staff_cnt`, `STRING_AGG(last_name, ', ' ORDER BY last_name) AS staff_list` столбцы `staff_cnt DESC, job_title` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`STRING_AGG(last_name, ', ' ORDER BY last_name)`.",
    "hintRu": "`STRING_AGG(last_name, ', ' ORDER BY last_name)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 221,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Baza Aeroporti Bo'yicha Kapitanlar Ro'yxati",
    "story": "Har bir aeroportda (`LHR`, `MAN`, `TAS`, `LGW`, `EDI`) qaysi kapitanlar joylashgan?",
    "taskUz": "`employee` jadvalidan `job_title = 'CAPTAIN'` lar uchun `base_airport`, `COUNT(*) AS cap_count`, `STRING_AGG(first_name || ' ' || last_name, '; ' ORDER BY last_name) AS captains` ustunlarini `base_airport` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS cap_count, STRING_AGG(first_name || ' ' || last_name, '; ' ORDER BY last_name) AS captains FROM employee WHERE job_title = 'CAPTAIN' GROUP BY base_airport ORDER BY base_airport",
    "hint": "`; ` ajratuvchi sifatida `STRING_AGG(..., '; ' ORDER BY last_name)` yozing.",
    "tags": [
      "STRING_AGG",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS cap_count, STRING_AGG(first_name || ' ' || last_name, '; ' ORDER BY last_name) AS captains FROM employee WHERE job_title = 'CAPTAIN' GROUP BY base_airport ORDER BY base_airport"
    ],
    "task": "`employee` jadvalidan `job_title = 'CAPTAIN'` lar uchun `base_airport`, `COUNT(*) AS cap_count`, `STRING_AGG(first_name || ' ' || last_name, '; ' ORDER BY last_name) AS captains` ustunlarini `base_airport` bo'yicha chiqaring.",
    "explanation": "`; ` ajratuvchi sifatida `STRING_AGG(..., '; ' ORDER BY last_name)` yozing.",
    "titleEn": "base airports by captains list",
    "titleRu": "база аэропорты по капитаны список",
    "taskEn": "`employee` table `job_title = 'CAPTAIN'` for `base_airport`, `COUNT(*) AS cap_count`, `STRING_AGG(first_name || ' ' || last_name, '; ' ORDER BY last_name) AS captains` columns `base_airport` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee` таблица `job_title = 'CAPTAIN'` для `base_airport`, `COUNT(*) AS cap_count`, `STRING_AGG(first_name || ' ' || last_name, '; ' ORDER BY last_name) AS captains` столбцы `base_airport` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`; ` extract as `STRING_AGG(..., '; ' ORDER BY last_name)` write.",
    "hintRu": "`; ` выделить как `STRING_AGG(..., '; ' ORDER BY last_name)` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 222,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Menejerlar va Qo'l Ostidagi Xodimlar Ro'yxati (STRING_AGG)",
    "story": "Har bir menejerga bo'ysunadigan xodimlar familiyalari ro'yxatini tuzamiz.",
    "taskUz": "`employee m LEFT JOIN employee s ON s.manager_id = m.emp_id` orqali `m.job_title = 'MANAGER'` larning `m.last_name`, `COUNT(s.emp_id) AS team_cnt`, `COALESCE(STRING_AGG(s.last_name, ', ' ORDER BY s.last_name), '') AS team_members` ustunlarini `team_cnt DESC, m.last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT m.last_name, COUNT(s.emp_id) AS team_cnt, COALESCE(STRING_AGG(s.last_name, ', ' ORDER BY s.last_name), '') AS team_members FROM employee m LEFT JOIN employee s ON s.manager_id = m.emp_id WHERE m.job_title = 'MANAGER' GROUP BY m.emp_id, m.last_name ORDER BY team_cnt DESC, m.last_name",
    "hint": "Self `LEFT JOIN` + `COALESCE(STRING_AGG(...), '')`.",
    "tags": [
      "STRING_AGG",
      "SELF_JOIN",
      "LEFT_JOIN"
    ],
    "solutions": [
      "SELECT m.last_name, COUNT(s.emp_id) AS team_cnt, COALESCE(STRING_AGG(s.last_name, ', ' ORDER BY s.last_name), '') AS team_members FROM employee m LEFT JOIN employee s ON s.manager_id = m.emp_id WHERE m.job_title = 'MANAGER' GROUP BY m.emp_id, m.last_name ORDER BY team_cnt DESC, m.last_name"
    ],
    "task": "`employee m LEFT JOIN employee s ON s.manager_id = m.emp_id` orqali `m.job_title = 'MANAGER'` larning `m.last_name`, `COUNT(s.emp_id) AS team_cnt`, `COALESCE(STRING_AGG(s.last_name, ', ' ORDER BY s.last_name), '') AS team_members` ustunlarini `team_cnt DESC, m.last_name` chiqaring.",
    "explanation": "Self `LEFT JOIN` + `COALESCE(STRING_AGG(...), '')`.",
    "titleEn": "managers and manual Ostidagi employees list (STRING_AGG)",
    "titleRu": "менеджеры и ручной Ostidagi сотрудники список (STRING_AGG)",
    "taskEn": "`employee m LEFT JOIN employee s ON s.manager_id = m.emp_id` using `m.job_title = 'MANAGER'` `m.last_name`, `COUNT(s.emp_id) AS team_cnt`, `COALESCE(STRING_AGG(s.last_name, ', ' ORDER BY s.last_name), '') AS team_members` columns `team_cnt DESC, m.last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee m LEFT JOIN employee s ON s.manager_id = m.emp_id` через `m.job_title = 'MANAGER'` `m.last_name`, `COUNT(s.emp_id) AS team_cnt`, `COALESCE(STRING_AGG(s.last_name, ', ' ORDER BY s.last_name), '') AS team_members` столбцы `team_cnt DESC, m.last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "Self `LEFT JOIN` + `COALESCE(STRING_AGG(...), '')`.",
    "hintRu": "Self `LEFT JOIN` + `COALESCE(STRING_AGG(...), '')`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 223,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Parvozlar va Biriktirilgan Ekipaj Ro'yxati (STRING_AGG)",
    "story": "1–5 raqamli parvozlarning bortida kimlar ishlaganini bitta satrda ko'ring.",
    "taskUz": "`flight f LEFT JOIN crew_assignment ca ON ca.flight_id = f.flight_id LEFT JOIN employee e ON e.emp_id = ca.emp_id` orqali `f.flight_id <= 5` parvozlari uchun `f.flight_no`, `COUNT(e.emp_id) AS crew_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS crew_names` ustunlarini `f.flight_id` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, crew_assignment, employee`",
    "expectedSql": "SELECT f.flight_no, COUNT(e.emp_id) AS crew_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS crew_names FROM flight f LEFT JOIN crew_assignment ca ON ca.flight_id = f.flight_id LEFT JOIN employee e ON e.emp_id = ca.emp_id WHERE f.flight_id <= 5 GROUP BY f.flight_id, f.flight_no ORDER BY f.flight_id",
    "hint": "Ikkita ketma-ket `LEFT JOIN` ishlating.",
    "tags": [
      "STRING_AGG",
      "LEFT_JOIN",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT f.flight_no, COUNT(e.emp_id) AS crew_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS crew_names FROM flight f LEFT JOIN crew_assignment ca ON ca.flight_id = f.flight_id LEFT JOIN employee e ON e.emp_id = ca.emp_id WHERE f.flight_id <= 5 GROUP BY f.flight_id, f.flight_no ORDER BY f.flight_id"
    ],
    "task": "`flight f LEFT JOIN crew_assignment ca ON ca.flight_id = f.flight_id LEFT JOIN employee e ON e.emp_id = ca.emp_id` orqali `f.flight_id <= 5` parvozlari uchun `f.flight_no`, `COUNT(e.emp_id) AS crew_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS crew_names` ustunlarini `f.flight_id` bo'yicha chiqaring.",
    "explanation": "Ikkita ketma-ket `LEFT JOIN` ishlating.",
    "titleEn": "flights and Biriktirilgan crew list (STRING_AGG)",
    "titleRu": "рейсы и Biriktirilgan экипаж список (STRING_AGG)",
    "taskEn": "`flight f LEFT JOIN crew_assignment ca ON ca.flight_id = f.flight_id LEFT JOIN employee e ON e.emp_id = ca.emp_id` using `f.flight_id <= 5` flights for `f.flight_no`, `COUNT(e.emp_id) AS crew_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS crew_names` columns `f.flight_id` ordered by it. 📋 **Source Table(s):** `flight, crew_assignment, employee`",
    "taskRu": "`flight f LEFT JOIN crew_assignment ca ON ca.flight_id = f.flight_id LEFT JOIN employee e ON e.emp_id = ca.emp_id` через `f.flight_id <= 5` рейсы для `f.flight_no`, `COUNT(e.emp_id) AS crew_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS crew_names` столбцы `f.flight_id` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight, crew_assignment, employee`",
    "hintEn": "two ketma-ket `LEFT JOIN` use.",
    "hintRu": "два ketma-ket `LEFT JOIN` использовать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 224,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Ishlab Chiqaruvchilar Bo'yicha Modellar Ro'yxati",
    "story": "Airbus va Boeing ishlab chiqaradigan barcha modellarni bitta qatorda ko'rsating.",
    "taskUz": "`aircraft_type` jadvalidan `manufacturer`, `COUNT(*) AS type_count`, `STRING_AGG(model, ' | ' ORDER BY model) AS models` ustunlarini `manufacturer` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT manufacturer, COUNT(*) AS type_count, STRING_AGG(model, ' | ' ORDER BY model) AS models FROM aircraft_type GROUP BY manufacturer ORDER BY manufacturer",
    "hint": "`STRING_AGG(model, ' | ' ORDER BY model)`.",
    "tags": [
      "STRING_AGG",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT manufacturer, COUNT(*) AS type_count, STRING_AGG(model, ' | ' ORDER BY model) AS models FROM aircraft_type GROUP BY manufacturer ORDER BY manufacturer"
    ],
    "task": "`aircraft_type` jadvalidan `manufacturer`, `COUNT(*) AS type_count`, `STRING_AGG(model, ' | ' ORDER BY model) AS models` ustunlarini `manufacturer` bo'yicha chiqaring.",
    "explanation": "`STRING_AGG(model, ' | ' ORDER BY model)`.",
    "titleEn": "manufacturerlar by model list",
    "titleRu": "производительlar по модель список",
    "taskEn": "`aircraft_type` table `manufacturer`, `COUNT(*) AS type_count`, `STRING_AGG(model, ' | ' ORDER BY model) AS models` columns `manufacturer` ordered by it. 📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "`aircraft_type` таблица `manufacturer`, `COUNT(*) AS type_count`, `STRING_AGG(model, ' | ' ORDER BY model) AS models` столбцы `manufacturer` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft_type`",
    "hintEn": "`STRING_AGG(model, ' | ' ORDER BY model)`.",
    "hintRu": "`STRING_AGG(model, ' | ' ORDER BY model)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 225,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "STRING_AGG(DISTINCT ...) — Takrorlanmas Ro'yxatlar",
    "story": "Agar bir samolyotda bir muhandis bir necha marta ta'mir qilgan bo'lsa, nomini faqat 1 marta chiqarish uchun `DISTINCT` qo'shiladi.",
    "taskUz": "`aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id LEFT JOIN employee e ON e.emp_id = m.engineer_id` yordamida `a.home_base = 'TAS'` samolyotlari uchun `a.registration`, `COALESCE(STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name), '') AS engineers` ustunlarini `a.registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event, employee`",
    "expectedSql": "SELECT a.registration, COALESCE(STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name), '') AS engineers FROM aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id LEFT JOIN employee e ON e.emp_id = m.engineer_id WHERE a.home_base = 'TAS' GROUP BY a.aircraft_id, a.registration ORDER BY a.registration",
    "hint": "`STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name)` ishlating.",
    "tags": [
      "STRING_AGG_DISTINCT",
      "LEFT_JOIN"
    ],
    "solutions": [
      "SELECT a.registration, COALESCE(STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name), '') AS engineers FROM aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id LEFT JOIN employee e ON e.emp_id = m.engineer_id WHERE a.home_base = 'TAS' GROUP BY a.aircraft_id, a.registration ORDER BY a.registration"
    ],
    "task": "`aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id LEFT JOIN employee e ON e.emp_id = m.engineer_id` yordamida `a.home_base = 'TAS'` samolyotlari uchun `a.registration`, `COALESCE(STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name), '') AS engineers` ustunlarini `a.registration` bo'yicha chiqaring.",
    "explanation": "`STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name)` ishlating.",
    "titleEn": "STRING_AGG(DISTINCT ...) — distinct list",
    "titleRu": "STRING_AGG(DISTINCT ...) — уникальный список",
    "taskEn": "`aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id LEFT JOIN employee e ON e.emp_id = m.engineer_id` using `a.home_base = 'TAS'` aircraft for `a.registration`, `COALESCE(STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name), '') AS engineers` columns `a.registration` ordered by it. 📋 **Source Table(s):** `aircraft, maintenance_event, employee`",
    "taskRu": "`aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id LEFT JOIN employee e ON e.emp_id = m.engineer_id` с помощью `a.home_base = 'TAS'` самолёты для `a.registration`, `COALESCE(STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name), '') AS engineers` столбцы `a.registration` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft, maintenance_event, employee`",
    "hintEn": "`STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name)` use.",
    "hintRu": "`STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name)` использовать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 226,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Yevropa Mamlakatlari Shaharlari Ro'yxati (STRING_AGG)",
    "story": "Faqat `region = 'Europe'` mamlakatlaridagi aeroport shaharlarini bitta ro'yxatga yig'amiz (0 ta bo'lsa `''`).",
    "taskUz": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` orqali `c.region = 'Europe'` uchun `c.country_name`, `COUNT(a.airport_code) AS cnt`, `COALESCE(STRING_AGG(a.city, ', ' ORDER BY a.city), '') AS cities` ustunlarini `cnt DESC, c.country_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `country, airport`",
    "expectedSql": "SELECT c.country_name, COUNT(a.airport_code) AS cnt, COALESCE(STRING_AGG(a.city, ', ' ORDER BY a.city), '') AS cities FROM country c LEFT JOIN airport a ON a.country_code = c.country_code WHERE c.region = 'Europe' GROUP BY c.country_code, c.country_name ORDER BY cnt DESC, c.country_name",
    "hint": "`WHERE c.region = 'Europe'` va `LEFT JOIN`.",
    "tags": [
      "STRING_AGG",
      "LEFT_JOIN",
      "EUROPE"
    ],
    "solutions": [
      "SELECT c.country_name, COUNT(a.airport_code) AS cnt, COALESCE(STRING_AGG(a.city, ', ' ORDER BY a.city), '') AS cities FROM country c LEFT JOIN airport a ON a.country_code = c.country_code WHERE c.region = 'Europe' GROUP BY c.country_code, c.country_name ORDER BY cnt DESC, c.country_name"
    ],
    "task": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` orqali `c.region = 'Europe'` uchun `c.country_name`, `COUNT(a.airport_code) AS cnt`, `COALESCE(STRING_AGG(a.city, ', ' ORDER BY a.city), '') AS cities` ustunlarini `cnt DESC, c.country_name` chiqaring.",
    "explanation": "`WHERE c.region = 'Europe'` va `LEFT JOIN`.",
    "titleEn": "Europe countries cities list (STRING_AGG)",
    "titleRu": "Европа страны города список (STRING_AGG)",
    "taskEn": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` using `c.region = 'Europe'` for `c.country_name`, `COUNT(a.airport_code) AS cnt`, `COALESCE(STRING_AGG(a.city, ', ' ORDER BY a.city), '') AS cities` columns `cnt DESC, c.country_name` display. 📋 **Source Table(s):** `country, airport`",
    "taskRu": "`country c LEFT JOIN airport a ON a.country_code = c.country_code` через `c.region = 'Europe'` для `c.country_name`, `COUNT(a.airport_code) AS cnt`, `COALESCE(STRING_AGG(a.city, ', ' ORDER BY a.city), '') AS cities` столбцы `cnt DESC, c.country_name` вывести. 📋 **Исходные таблицы:** `country, airport`",
    "hintEn": "`WHERE c.region = 'Europe'` and `LEFT JOIN`.",
    "hintRu": "`WHERE c.region = 'Europe'` и `LEFT JOIN`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 227,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "4 ta Hubdan Uchuvchi Ichki Yo'nalishlar (LEFT JOIN + STRING_AGG)",
    "story": "Faqat `LHR, MAN, TAS, DXB` aeroportlaridan boshlanadigan ICHKI (`is_international = FALSE`) yo'nalishlar.",
    "taskUz": "`airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code AND r.is_international = FALSE` orqali `ap.airport_code IN ('LHR','MAN','TAS','DXB')` hublari uchun `ap.airport_code`, `COUNT(r.route_id) AS dom_count`, `COALESCE(STRING_AGG(r.destination_code, ', ' ORDER BY r.destination_code), '') AS dom_dests` ustunlarini `dom_count DESC, ap.airport_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `airport, route`",
    "expectedSql": "SELECT ap.airport_code, COUNT(r.route_id) AS dom_count, COALESCE(STRING_AGG(r.destination_code, ', ' ORDER BY r.destination_code), '') AS dom_dests FROM airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code AND r.is_international = FALSE WHERE ap.airport_code IN ('LHR','MAN','TAS','DXB') GROUP BY ap.airport_code ORDER BY dom_count DESC, ap.airport_code",
    "hint": "`AND r.is_international = FALSE` ni `ON` ichiga yozing!",
    "tags": [
      "LEFT_JOIN_ON",
      "STRING_AGG",
      "ROUTE"
    ],
    "solutions": [
      "SELECT ap.airport_code, COUNT(r.route_id) AS dom_count, COALESCE(STRING_AGG(r.destination_code, ', ' ORDER BY r.destination_code), '') AS dom_dests FROM airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code AND r.is_international = FALSE WHERE ap.airport_code IN ('LHR','MAN','TAS','DXB') GROUP BY ap.airport_code ORDER BY dom_count DESC, ap.airport_code"
    ],
    "task": "`airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code AND r.is_international = FALSE` orqali `ap.airport_code IN ('LHR','MAN','TAS','DXB')` hublari uchun `ap.airport_code`, `COUNT(r.route_id) AS dom_count`, `COALESCE(STRING_AGG(r.destination_code, ', ' ORDER BY r.destination_code), '') AS dom_dests` ustunlarini `dom_count DESC, ap.airport_code` chiqaring.",
    "explanation": "`AND r.is_international = FALSE` ni `ON` ichiga yozing!",
    "titleEn": "4 ta hub departed inner routes (LEFT JOIN + STRING_AGG)",
    "titleRu": "4 ta хаб вылетел внутренний маршруты (LEFT JOIN + STRING_AGG)",
    "taskEn": "`airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code AND r.is_international = FALSE` using `ap.airport_code IN ('LHR','MAN','TAS','DXB')` hub for `ap.airport_code`, `COUNT(r.route_id) AS dom_count`, `COALESCE(STRING_AGG(r.destination_code, ', ' ORDER BY r.destination_code), '') AS dom_dests` columns `dom_count DESC, ap.airport_code` display. 📋 **Source Table(s):** `airport, route`",
    "taskRu": "`airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code AND r.is_international = FALSE` через `ap.airport_code IN ('LHR','MAN','TAS','DXB')` хаб для `ap.airport_code`, `COUNT(r.route_id) AS dom_count`, `COALESCE(STRING_AGG(r.destination_code, ', ' ORDER BY r.destination_code), '') AS dom_dests` столбцы `dom_count DESC, ap.airport_code` вывести. 📋 **Исходные таблицы:** `airport, route`",
    "hintEn": "`AND r.is_international = FALSE` `ON` into write!",
    "hintRu": "`AND r.is_international = FALSE` `ON` внутрь написать!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 228,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Maosh Darajasidagi Xodimlar Ro'yxati",
    "story": "Har bir `salary_band` ga tegishli xodimlar familiyasini `STRING_AGG` bilan ko'rsating.",
    "taskUz": "`salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary` orqali `sb.band_name`, `COUNT(e.emp_id) AS emp_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS staff` ustunlarini `sb.band_id` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `salary_band, employee`",
    "expectedSql": "SELECT sb.band_name, COUNT(e.emp_id) AS emp_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS staff FROM salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name ORDER BY sb.band_id",
    "hint": "Range `LEFT JOIN` + `STRING_AGG`.",
    "tags": [
      "STRING_AGG",
      "NON_EQUI_JOIN"
    ],
    "solutions": [
      "SELECT sb.band_name, COUNT(e.emp_id) AS emp_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS staff FROM salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name ORDER BY sb.band_id"
    ],
    "task": "`salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary` orqali `sb.band_name`, `COUNT(e.emp_id) AS emp_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS staff` ustunlarini `sb.band_id` bo'yicha chiqaring.",
    "explanation": "Range `LEFT JOIN` + `STRING_AGG`.",
    "titleEn": "salary level employees list",
    "titleRu": "зарплата уровень сотрудники список",
    "taskEn": "`salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary` using `sb.band_name`, `COUNT(e.emp_id) AS emp_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS staff` columns `sb.band_id` ordered by it. 📋 **Source Table(s):** `salary_band, employee`",
    "taskRu": "`salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary` через `sb.band_name`, `COUNT(e.emp_id) AS emp_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS staff` столбцы `sb.band_id` и отсортируйте по нему. 📋 **Исходные таблицы:** `salary_band, employee`",
    "hintEn": "Range `LEFT JOIN` + `STRING_AGG`.",
    "hintRu": "Range `LEFT JOIN` + `STRING_AGG`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 229,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Bronlar Bo'yicha Chipta Klasslari Ro'yxati",
    "story": "Bir bron ichida bir nechta chiptalar bo'lishi mumkin (`booking -> ticket`).",
    "taskUz": "`booking b JOIN ticket t ON t.booking_id = b.booking_id` orqali birinchi 10 ta bron (`b.booking_id`, `b.booking_ref`) uchun `COUNT(t.ticket_id) AS tickets`, `STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id) AS classes` ustunlarini `b.booking_id` bo'yicha `LIMIT 10` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, ticket`",
    "expectedSql": "SELECT b.booking_id, b.booking_ref, COUNT(t.ticket_id) AS tickets, STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id) AS classes FROM booking b JOIN ticket t ON t.booking_id = b.booking_id GROUP BY b.booking_id, b.booking_ref ORDER BY b.booking_id LIMIT 10",
    "hint": "`STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id)`.",
    "tags": [
      "STRING_AGG",
      "BOOKING",
      "TICKET"
    ],
    "solutions": [
      "SELECT b.booking_id, b.booking_ref, COUNT(t.ticket_id) AS tickets, STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id) AS classes FROM booking b JOIN ticket t ON t.booking_id = b.booking_id GROUP BY b.booking_id, b.booking_ref ORDER BY b.booking_id LIMIT 10"
    ],
    "task": "`booking b JOIN ticket t ON t.booking_id = b.booking_id` orqali birinchi 10 ta bron (`b.booking_id`, `b.booking_ref`) uchun `COUNT(t.ticket_id) AS tickets`, `STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id) AS classes` ustunlarini `b.booking_id` bo'yicha `LIMIT 10` chiqaring.",
    "explanation": "`STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id)`.",
    "titleEn": "bookings by tickets class list",
    "titleRu": "бронирования по билеты класс список",
    "taskEn": "`booking b JOIN ticket t ON t.booking_id = b.booking_id` using first 10 ta bookings (`b.booking_id`, `b.booking_ref`) for `COUNT(t.ticket_id) AS tickets`, `STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id) AS classes` columns `b.booking_id` by `LIMIT 10` display. 📋 **Source Table(s):** `booking, ticket`",
    "taskRu": "`booking b JOIN ticket t ON t.booking_id = b.booking_id` через первый 10 ta бронирования (`b.booking_id`, `b.booking_ref`) для `COUNT(t.ticket_id) AS tickets`, `STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id) AS classes` столбцы `b.booking_id` по `LIMIT 10` вывести. 📋 **Исходные таблицы:** `booking, ticket`",
    "hintEn": "`STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id)`.",
    "hintRu": "`STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 230,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "B77W va B788 Turlari Bo'yicha Baza Ro'yxati",
    "story": "Katta Boeing turlari (`B77W`, `B788`) qaysi bazalarda (`DISTINCT home_base`) turganini chiqaring.",
    "taskUz": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code` orqali `t.type_code IN ('B77W', 'B788')` uchun `t.type_code`, `COUNT(a.aircraft_id) AS total_ac`, `COALESCE(STRING_AGG(DISTINCT a.home_base, ', ' ORDER BY a.home_base), '') AS bases` ustunlarini `t.type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, COUNT(a.aircraft_id) AS total_ac, COALESCE(STRING_AGG(DISTINCT a.home_base, ', ' ORDER BY a.home_base), '') AS bases FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code WHERE t.type_code IN ('B77W', 'B788') GROUP BY t.type_code ORDER BY t.type_code",
    "hint": "`STRING_AGG` NULL qiymatlarni (`home_base = NULL`) avtomatik o'tkazib yuboradi.",
    "tags": [
      "STRING_AGG_DISTINCT",
      "LEFT_JOIN"
    ],
    "solutions": [
      "SELECT t.type_code, COUNT(a.aircraft_id) AS total_ac, COALESCE(STRING_AGG(DISTINCT a.home_base, ', ' ORDER BY a.home_base), '') AS bases FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code WHERE t.type_code IN ('B77W', 'B788') GROUP BY t.type_code ORDER BY t.type_code"
    ],
    "task": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code` orqali `t.type_code IN ('B77W', 'B788')` uchun `t.type_code`, `COUNT(a.aircraft_id) AS total_ac`, `COALESCE(STRING_AGG(DISTINCT a.home_base, ', ' ORDER BY a.home_base), '') AS bases` ustunlarini `t.type_code` bo'yicha chiqaring.",
    "explanation": "`STRING_AGG` NULL qiymatlarni (`home_base = NULL`) avtomatik o'tkazib yuboradi.",
    "titleEn": "B77W and B788 type by base list",
    "titleRu": "B77W и B788 тип по база список",
    "taskEn": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code` using `t.type_code IN ('B77W', 'B788')` for `t.type_code`, `COUNT(a.aircraft_id) AS total_ac`, `COALESCE(STRING_AGG(DISTINCT a.home_base, ', ' ORDER BY a.home_base), '') AS bases` columns `t.type_code` ordered by it. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code` через `t.type_code IN ('B77W', 'B788')` для `t.type_code`, `COUNT(a.aircraft_id) AS total_ac`, `COALESCE(STRING_AGG(DISTINCT a.home_base, ', ' ORDER BY a.home_base), '') AS bases` столбцы `t.type_code` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`STRING_AGG` NULL value (`home_base = NULL`) avtomatik convert yuboradi.",
    "hintRu": "`STRING_AGG` NULL значение (`home_base = NULL`) avtomatik перевести yuboradi.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 231,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "2020+ Samolyotlar va Turlari Bo'yicha Ro'yxat (ON Sana Sharti)",
    "story": "Barcha `aircraft_type` larni chiqarib, faqat 2020-yil 1-yanvardan keyin yetkazilgan samolyotlarni hisoblang.",
    "taskUz": "`t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS new_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS new_regs` ustunlarini `new_count DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS new_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS new_regs FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.delivery_date >= DATE '2020-01-01' GROUP BY t.type_code, t.model ORDER BY new_count DESC, t.type_code",
    "hint": "`AND a.delivery_date >= DATE '2020-01-01'` shartini `ON` ichiga yozing!",
    "tags": [
      "LEFT_JOIN_ON",
      "DATE",
      "STRING_AGG"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS new_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS new_regs FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.delivery_date >= DATE '2020-01-01' GROUP BY t.type_code, t.model ORDER BY new_count DESC, t.type_code"
    ],
    "task": "`t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS new_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS new_regs` ustunlarini `new_count DESC, t.type_code` chiqaring.",
    "explanation": "`AND a.delivery_date >= DATE '2020-01-01'` shartini `ON` ichiga yozing!",
    "titleEn": "2020+ aircraft and type by list (ON count condition)",
    "titleRu": "2020+ самолёты и тип по список (ON посчитать условие)",
    "taskEn": "`t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS new_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS new_regs` columns `new_count DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "`t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS new_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS new_regs` столбцы `new_count DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.delivery_date >= DATE '2020-01-01'` condition `ON` into write!",
    "hintRu": "`AND a.delivery_date >= DATE '2020-01-01'` условие `ON` внутрь написать!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 232,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Muhandislar va Ta'mir Qilgan Samolyotlari (3-Jadval)",
    "story": "Har bir muhandis (`job_title = 'ENGINEER'`) qaysi samolyot registratsiyalarini ta'mirlagan?",
    "taskUz": "`employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id LEFT JOIN aircraft a ON a.aircraft_id = m.aircraft_id` orqali `e.job_title = 'ENGINEER'` larning `e.last_name`, `COUNT(m.event_id) AS jobs`, `COALESCE(STRING_AGG(DISTINCT a.registration, ', ' ORDER BY a.registration), '') AS planes` ustunlarini `e.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event, aircraft`",
    "expectedSql": "SELECT e.last_name, COUNT(m.event_id) AS jobs, COALESCE(STRING_AGG(DISTINCT a.registration, ', ' ORDER BY a.registration), '') AS planes FROM employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id LEFT JOIN aircraft a ON a.aircraft_id = m.aircraft_id WHERE e.job_title = 'ENGINEER' GROUP BY e.emp_id, e.last_name ORDER BY e.last_name",
    "hint": "`LEFT JOIN` zanjirida ikkala bog'lanish ham `LEFT JOIN` bo'lsin.",
    "tags": [
      "LEFT_JOIN",
      "STRING_AGG_DISTINCT"
    ],
    "solutions": [
      "SELECT e.last_name, COUNT(m.event_id) AS jobs, COALESCE(STRING_AGG(DISTINCT a.registration, ', ' ORDER BY a.registration), '') AS planes FROM employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id LEFT JOIN aircraft a ON a.aircraft_id = m.aircraft_id WHERE e.job_title = 'ENGINEER' GROUP BY e.emp_id, e.last_name ORDER BY e.last_name"
    ],
    "task": "`employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id LEFT JOIN aircraft a ON a.aircraft_id = m.aircraft_id` orqali `e.job_title = 'ENGINEER'` larning `e.last_name`, `COUNT(m.event_id) AS jobs`, `COALESCE(STRING_AGG(DISTINCT a.registration, ', ' ORDER BY a.registration), '') AS planes` ustunlarini `e.last_name` bo'yicha chiqaring.",
    "explanation": "`LEFT JOIN` zanjirida ikkala bog'lanish ham `LEFT JOIN` bo'lsin.",
    "titleEn": "engineers and maintenance do / make aircraft (3-table)",
    "titleRu": "инженеры и техобслуживание сделайте самолёты (3-табличный)",
    "taskEn": "`employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id LEFT JOIN aircraft a ON a.aircraft_id = m.aircraft_id` using `e.job_title = 'ENGINEER'` `e.last_name`, `COUNT(m.event_id) AS jobs`, `COALESCE(STRING_AGG(DISTINCT a.registration, ', ' ORDER BY a.registration), '') AS planes` columns `e.last_name` ordered by it. 📋 **Source Table(s):** `employee, maintenance_event, aircraft`",
    "taskRu": "`employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id LEFT JOIN aircraft a ON a.aircraft_id = m.aircraft_id` через `e.job_title = 'ENGINEER'` `e.last_name`, `COUNT(m.event_id) AS jobs`, `COALESCE(STRING_AGG(DISTINCT a.registration, ', ' ORDER BY a.registration), '') AS planes` столбцы `e.last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee, maintenance_event, aircraft`",
    "hintEn": "`LEFT JOIN` chain both bog'lanish also `LEFT JOIN` should be.",
    "hintRu": "`LEFT JOIN` цепочка оба bog'lanish также `LEFT JOIN` должно быть.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 233,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Barcha Samolyot Turlari: MAN Bazasidagi Ro'yxat",
    "story": "Endi Manchester (`'MAN'`) bazasi uchun xuddi Mock Q5 kabi so'rov tuzamiz.",
    "taskUz": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_man`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_man DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_man, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'MAN' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_man DESC, t.type_code",
    "hint": "Mock Q5 shablonida `'MAN'` ishlating.",
    "tags": [
      "MOCK_Q5_DRILL",
      "MAN"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_man, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'MAN' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_man DESC, t.type_code"
    ],
    "task": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_man`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_man DESC, t.type_code` chiqaring.",
    "explanation": "Mock Q5 shablonida `'MAN'` ishlating.",
    "titleEn": "all aircraft type: MAN base list",
    "titleRu": "все самолёты тип: MAN база список",
    "taskEn": "each `aircraft_type` for `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_man`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `based_at_man DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "для каждого `aircraft_type` для `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_man`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `based_at_man DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "Mock Q5 pattern `'MAN'` use.",
    "hintRu": "Mock Q5 шаблон `'MAN'` использовать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 234,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Barcha Samolyot Turlari: TAS Bazasidagi Ro'yxat",
    "story": "Toshkent (`'TAS'`) bazasidagi samolyot turlari taqsimoti.",
    "taskUz": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_tas`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_tas DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_tas, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'TAS' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_tas DESC, t.type_code",
    "hint": "`AND a.home_base = 'TAS'`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "TAS"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_tas, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'TAS' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_tas DESC, t.type_code"
    ],
    "task": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_tas`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_tas DESC, t.type_code` chiqaring.",
    "explanation": "`AND a.home_base = 'TAS'`.",
    "titleEn": "all aircraft type: TAS base list",
    "titleRu": "все самолёты тип: TAS база список",
    "taskEn": "each `aircraft_type` for `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_tas`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `based_at_tas DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "для каждого `aircraft_type` для `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_tas`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `based_at_tas DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base = 'TAS'`.",
    "hintRu": "`AND a.home_base = 'TAS'`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 235,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Barcha Samolyot Turlari: EDI (Edinburgh) Bazasidagi Ro'yxat",
    "story": "Edinburgh (`'EDI'`) bazasi bo'yicha Mock Q5 mashqi.",
    "taskUz": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_edi`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_edi DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_edi, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'EDI' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_edi DESC, t.type_code",
    "hint": "`AND a.home_base = 'EDI'`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "EDI"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_edi, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'EDI' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_edi DESC, t.type_code"
    ],
    "task": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_edi`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_edi DESC, t.type_code` chiqaring.",
    "explanation": "`AND a.home_base = 'EDI'`.",
    "titleEn": "all aircraft type: EDI (Edinburgh) base list",
    "titleRu": "все самолёты тип: EDI (Edinburgh) база список",
    "taskEn": "each `aircraft_type` for `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_edi`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `based_at_edi DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "для каждого `aircraft_type` для `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_edi`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `based_at_edi DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base = 'EDI'`.",
    "hintRu": "`AND a.home_base = 'EDI'`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 236,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #1: LHR + ACTIVE Filtrlari ON Ichida",
    "story": "Faqat `'LHR'` da turgan VA holati `'ACTIVE'` bo'lgan samolyotlarni (`MAINTENANCE` emas!) hisoblang.",
    "taskUz": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS active_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `active_lhr DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS active_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.status = 'ACTIVE' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY active_lhr DESC, t.type_code",
    "hint": "Ikkala shart (`home_base = 'LHR'` va `status = 'ACTIVE'`) ham `ON` ichida bo'lishi shart!",
    "tags": [
      "MOCK_Q5_DRILL",
      "LEFT_JOIN_ON"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS active_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.status = 'ACTIVE' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY active_lhr DESC, t.type_code"
    ],
    "task": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS active_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `active_lhr DESC, t.type_code` chiqaring.",
    "explanation": "Ikkala shart (`home_base = 'LHR'` va `status = 'ACTIVE'`) ham `ON` ichida bo'lishi shart!",
    "titleEn": "Mock Q5 Prep #1: LHR + ACTIVE filter ON inside",
    "titleRu": "Mock Q5 Подготовка #1: LHR + ACTIVE фильтр ON внутри",
    "taskEn": "each `aircraft_type` for `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS active_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `active_lhr DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "для каждого `aircraft_type` для `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS active_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `active_lhr DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "both condition (`home_base = 'LHR'` and `status = 'ACTIVE'`) also `ON` inside must be condition!",
    "hintRu": "оба условие (`home_base = 'LHR'` и `status = 'ACTIVE'`) также `ON` внутри должно быть условие!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 237,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #2: LGW Bazasi (London Gatwick)",
    "story": "London Gatwick (`'LGW'`) bazasi uchun to'liq 5-savol formati.",
    "taskUz": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lgw`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_lgw DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lgw, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LGW' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lgw DESC, t.type_code",
    "hint": "`AND a.home_base = 'LGW'`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "LGW"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lgw, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LGW' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lgw DESC, t.type_code"
    ],
    "task": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lgw`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_lgw DESC, t.type_code` chiqaring.",
    "explanation": "`AND a.home_base = 'LGW'`.",
    "titleEn": "Mock Q5 Prep #2: LGW base (London Gatwick)",
    "titleRu": "Mock Q5 Подготовка #2: LGW база (London Gatwick)",
    "taskEn": "each `aircraft_type` for `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lgw`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `based_at_lgw DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "для каждого `aircraft_type` для `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lgw`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `based_at_lgw DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base = 'LGW'`.",
    "hintRu": "`AND a.home_base = 'LGW'`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 238,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #3: LHR va MAN Birgalikda (IN ('LHR', 'MAN'))",
    "story": "Barcha `aircraft_type` lar uchun `'LHR'` yoki `'MAN'` bazalaridagi samolyotlar soni va ro'yxati.",
    "taskUz": "`ON a.type_code = t.type_code AND a.home_base IN ('LHR', 'MAN')` sharti bilan `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS uk_hub_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `uk_hub_count DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS uk_hub_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base IN ('LHR', 'MAN') GROUP BY t.type_code, t.manufacturer, t.model ORDER BY uk_hub_count DESC, t.type_code",
    "hint": "`AND a.home_base IN ('LHR', 'MAN')` ni `ON` ichiga yozing.",
    "tags": [
      "MOCK_Q5_DRILL",
      "IN"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS uk_hub_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base IN ('LHR', 'MAN') GROUP BY t.type_code, t.manufacturer, t.model ORDER BY uk_hub_count DESC, t.type_code"
    ],
    "task": "`ON a.type_code = t.type_code AND a.home_base IN ('LHR', 'MAN')` sharti bilan `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS uk_hub_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `uk_hub_count DESC, t.type_code` chiqaring.",
    "explanation": "`AND a.home_base IN ('LHR', 'MAN')` ni `ON` ichiga yozing.",
    "titleEn": "Mock Q5 Prep #3: LHR and MAN together (IN ('LHR', 'MAN'))",
    "titleRu": "Mock Q5 Подготовка #3: LHR и MAN совместно (IN ('LHR', 'MAN'))",
    "taskEn": "`ON a.type_code = t.type_code AND a.home_base IN ('LHR', 'MAN')` condition with `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS uk_hub_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `uk_hub_count DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "`ON a.type_code = t.type_code AND a.home_base IN ('LHR', 'MAN')` условие с `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS uk_hub_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `uk_hub_count DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base IN ('LHR', 'MAN')` `ON` into write.",
    "hintRu": "`AND a.home_base IN ('LHR', 'MAN')` `ON` внутрь написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 239,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #4: Qat'iy Teskari Tartib (ORDER BY registration DESC)",
    "story": "`STRING_AGG` ichida ro'yxatni teskari alifbo (`DESC`) bo'yicha yig'ish.",
    "taskUz": "Barcha `aircraft_type` lar uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration DESC), '') AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration DESC), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`ORDER BY a.registration DESC` ni `STRING_AGG` ichiga qo'ying.",
    "tags": [
      "MOCK_Q5_DRILL",
      "STRING_AGG"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration DESC), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "Barcha `aircraft_type` lar uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration DESC), '') AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring.",
    "explanation": "`ORDER BY a.registration DESC` ni `STRING_AGG` ichiga qo'ying.",
    "titleEn": "Mock Q5 Prep #4: strict reverse order (ORDER BY registration DESC)",
    "titleRu": "Mock Q5 Подготовка #4: строгий обратный порядок (ORDER BY registration DESC)",
    "taskEn": "all `aircraft_type` for `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration DESC), '') AS registrations` columns `based_at_lhr DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "все `aircraft_type` для `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration DESC), '') AS registrations` столбцы `based_at_lhr DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`ORDER BY a.registration DESC` `STRING_AGG` into place / put.",
    "hintRu": "`ORDER BY a.registration DESC` `STRING_AGG` внутрь поставьте.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 240,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #5: Faqat Boeing Turlari Uchun LHR Hisoboti",
    "story": "Chap jadval (`aircraft_type`) ga tegishli filtr (`WHERE t.manufacturer = 'Boeing'`) bilan LHR taqsimoti.",
    "taskUz": "`t.manufacturer = 'Boeing'` bo'lgan barcha turlar uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring (`B744` ham 0 bilan chiqsin!).\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' WHERE t.manufacturer = 'Boeing' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`t.manufacturer = 'Boeing'` chap jadval ustuni bo'lgani uchun `WHERE` ga yoziladi.",
    "tags": [
      "MOCK_Q5_DRILL",
      "BOEING"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' WHERE t.manufacturer = 'Boeing' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "`t.manufacturer = 'Boeing'` bo'lgan barcha turlar uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring (`B744` ham 0 bilan chiqsin!).",
    "explanation": "`t.manufacturer = 'Boeing'` chap jadval ustuni bo'lgani uchun `WHERE` ga yoziladi.",
    "titleEn": "Mock Q5 Prep #5: only Boeing type for LHR report",
    "titleRu": "Mock Q5 Подготовка #5: только Boeing тип для LHR отчёт",
    "taskEn": "`t.manufacturer = 'Boeing'` with / matching all type for `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `based_at_lhr DESC, t.type_code` display (`B744` also 0 with output!). 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "`t.manufacturer = 'Boeing'` с все тип для `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `based_at_lhr DESC, t.type_code` вывести (`B744` также 0 с выйти!). 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`t.manufacturer = 'Boeing'` left table columns with / matching for to `WHERE` write.",
    "hintRu": "`t.manufacturer = 'Boeing'` левый таблица столбцы с для к `WHERE` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 241,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #6: Airbus Turlari Uchun LHR Hisoboti",
    "story": "Endi faqat `Airbus` modellari uchun `LHR` dagi soni va registratsiya ro'yxati.",
    "taskUz": "`t.manufacturer = 'Airbus'` turlari uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' WHERE t.manufacturer = 'Airbus' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`WHERE t.manufacturer = 'Airbus'`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "AIRBUS"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' WHERE t.manufacturer = 'Airbus' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "`t.manufacturer = 'Airbus'` turlari uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring.",
    "explanation": "`WHERE t.manufacturer = 'Airbus'`.",
    "titleEn": "Mock Q5 Prep #6: Airbus type for LHR report",
    "titleRu": "Mock Q5 Подготовка #6: Airbus тип для LHR отчёт",
    "taskEn": "`t.manufacturer = 'Airbus'` type for `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `based_at_lhr DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "`t.manufacturer = 'Airbus'` тип для `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `based_at_lhr DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`WHERE t.manufacturer = 'Airbus'`.",
    "hintRu": "`WHERE t.manufacturer = 'Airbus'`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 242,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #7: Bazasi Yo'q (STORED) Samolyotlar Turlar Kesimida",
    "story": "Barcha `aircraft_type` larda `home_base IS NULL` samolyotlar soni va ro'yxatini chiqaring.",
    "taskUz": "Har bir `aircraft_type` uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS stored_cnt`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS stored_regs` ustunlarini `stored_cnt DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS stored_cnt, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS stored_regs FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base IS NULL GROUP BY t.type_code, t.model ORDER BY stored_cnt DESC, t.type_code",
    "hint": "`AND a.home_base IS NULL` shartini `ON` ga yozing.",
    "tags": [
      "MOCK_Q5_DRILL",
      "IS_NULL"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS stored_cnt, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS stored_regs FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base IS NULL GROUP BY t.type_code, t.model ORDER BY stored_cnt DESC, t.type_code"
    ],
    "task": "Har bir `aircraft_type` uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS stored_cnt`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS stored_regs` ustunlarini `stored_cnt DESC, t.type_code` chiqaring.",
    "explanation": "`AND a.home_base IS NULL` shartini `ON` ga yozing.",
    "titleEn": "Mock Q5 Prep #7: base absent (STORED) aircraft type breakdown",
    "titleRu": "Mock Q5 Подготовка #7: база нет (STORED) самолёты тип разрез",
    "taskEn": "each `aircraft_type` for `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS stored_cnt`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS stored_regs` columns `stored_cnt DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "для каждого `aircraft_type` для `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS stored_cnt`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS stored_regs` столбцы `stored_cnt DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base IS NULL` condition to `ON` write.",
    "hintRu": "`AND a.home_base IS NULL` условие к `ON` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 243,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #8: Yevropa Aeroportlari va LHR/MAN Samolyotlar Bazasi",
    "story": "Barcha `GB` aeroportlarida joylashgan `ACTIVE` samolyotlar soni va registratsiyalari (`airport LEFT JOIN aircraft`).",
    "taskUz": "`ap.country_code = 'GB'` aeroportlari uchun `ap.airport_code`, `ap.city`, `COUNT(a.aircraft_id) AS ac_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS regs` ustunlarini `ac_count DESC, ap.airport_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `airport, aircraft`",
    "expectedSql": "SELECT ap.airport_code, ap.city, COUNT(a.aircraft_id) AS ac_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS regs FROM airport ap LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE' WHERE ap.country_code = 'GB' GROUP BY ap.airport_code, ap.city ORDER BY ac_count DESC, ap.airport_code",
    "hint": "`LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE'`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "AIRPORT"
    ],
    "solutions": [
      "SELECT ap.airport_code, ap.city, COUNT(a.aircraft_id) AS ac_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS regs FROM airport ap LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE' WHERE ap.country_code = 'GB' GROUP BY ap.airport_code, ap.city ORDER BY ac_count DESC, ap.airport_code"
    ],
    "task": "`ap.country_code = 'GB'` aeroportlari uchun `ap.airport_code`, `ap.city`, `COUNT(a.aircraft_id) AS ac_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS regs` ustunlarini `ac_count DESC, ap.airport_code` chiqaring.",
    "explanation": "`LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE'`.",
    "titleEn": "Mock Q5 Prep #8: Europe airports and LHR/MAN aircraft base",
    "titleRu": "Mock Q5 Подготовка #8: Европа аэропорты и LHR/MAN самолёты база",
    "taskEn": "`ap.country_code = 'GB'` airports for `ap.airport_code`, `ap.city`, `COUNT(a.aircraft_id) AS ac_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS regs` columns `ac_count DESC, ap.airport_code` display. 📋 **Source Table(s):** `airport, aircraft`",
    "taskRu": "`ap.country_code = 'GB'` аэропорты для `ap.airport_code`, `ap.city`, `COUNT(a.aircraft_id) AS ac_count`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS regs` столбцы `ac_count DESC, ap.airport_code` вывести. 📋 **Исходные таблицы:** `airport, aircraft`",
    "hintEn": "`LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE'`.",
    "hintRu": "`LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE'`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 244,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #9: Har Bir Aeroportda Ishlovchi Kapitanlar Ro'yxati",
    "story": "Barcha `GB` va `UZ` aeroportlarida nechta `CAPTAIN` ishlaydi va ularning familiyalari ro'yxati (`0` lar bilan)?",
    "taskUz": "`ap.country_code IN ('GB', 'UZ')` aeroportlari uchun `ap.airport_code`, `ap.city`, `COUNT(e.emp_id) AS cap_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS captains` ustunlarini `cap_cnt DESC, ap.airport_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `airport, employee`",
    "expectedSql": "SELECT ap.airport_code, ap.city, COUNT(e.emp_id) AS cap_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS captains FROM airport ap LEFT JOIN employee e ON e.base_airport = ap.airport_code AND e.job_title = 'CAPTAIN' WHERE ap.country_code IN ('GB', 'UZ') GROUP BY ap.airport_code, ap.city ORDER BY cap_cnt DESC, ap.airport_code",
    "hint": "`AND e.job_title = 'CAPTAIN'` ni `ON` ichiga yozing!",
    "tags": [
      "MOCK_Q5_DRILL",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT ap.airport_code, ap.city, COUNT(e.emp_id) AS cap_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS captains FROM airport ap LEFT JOIN employee e ON e.base_airport = ap.airport_code AND e.job_title = 'CAPTAIN' WHERE ap.country_code IN ('GB', 'UZ') GROUP BY ap.airport_code, ap.city ORDER BY cap_cnt DESC, ap.airport_code"
    ],
    "task": "`ap.country_code IN ('GB', 'UZ')` aeroportlari uchun `ap.airport_code`, `ap.city`, `COUNT(e.emp_id) AS cap_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS captains` ustunlarini `cap_cnt DESC, ap.airport_code` chiqaring.",
    "explanation": "`AND e.job_title = 'CAPTAIN'` ni `ON` ichiga yozing!",
    "titleEn": "Mock Q5 Prep #9: each airports Ishlovchi captains list",
    "titleRu": "Mock Q5 Подготовка #9: для каждого аэропорты Ishlovchi капитаны список",
    "taskEn": "`ap.country_code IN ('GB', 'UZ')` airports for `ap.airport_code`, `ap.city`, `COUNT(e.emp_id) AS cap_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS captains` columns `cap_cnt DESC, ap.airport_code` display. 📋 **Source Table(s):** `airport, employee`",
    "taskRu": "`ap.country_code IN ('GB', 'UZ')` аэропорты для `ap.airport_code`, `ap.city`, `COUNT(e.emp_id) AS cap_cnt`, `COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS captains` столбцы `cap_cnt DESC, ap.airport_code` вывести. 📋 **Исходные таблицы:** `airport, employee`",
    "hintEn": "`AND e.job_title = 'CAPTAIN'` `ON` into write!",
    "hintRu": "`AND e.job_title = 'CAPTAIN'` `ON` внутрь написать!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 245,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #10: Barcha Turlarda Jami Aprel Reyslari Soni (3-Jadval LEFT JOIN)",
    "story": "Har bir `aircraft_type` da 2025-yil 1–10 aprel oralig'ida nechta `COMPLETED` reys bajarilgan (0 lar bilan)?",
    "taskUz": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code LEFT JOIN flight f ON f.aircraft_id = a.aircraft_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` orqali `t.type_code`, `t.model`, `COUNT(f.flight_id) AS apr_flights` ustunlarini `apr_flights DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft, flight`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(f.flight_id) AS apr_flights FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code LEFT JOIN flight f ON f.aircraft_id = a.aircraft_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' GROUP BY t.type_code, t.model ORDER BY apr_flights DESC, t.type_code",
    "hint": "Ikkita ketma-ket `LEFT JOIN` + `COUNT(f.flight_id)`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "JOIN_3"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(f.flight_id) AS apr_flights FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code LEFT JOIN flight f ON f.aircraft_id = a.aircraft_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' GROUP BY t.type_code, t.model ORDER BY apr_flights DESC, t.type_code"
    ],
    "task": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code LEFT JOIN flight f ON f.aircraft_id = a.aircraft_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` orqali `t.type_code`, `t.model`, `COUNT(f.flight_id) AS apr_flights` ustunlarini `apr_flights DESC, t.type_code` chiqaring.",
    "explanation": "Ikkita ketma-ket `LEFT JOIN` + `COUNT(f.flight_id)`.",
    "titleEn": "Mock Q5 Prep #10: all type total April flights count (3-table LEFT JOIN)",
    "titleRu": "Mock Q5 Подготовка #10: все тип итого апрель рейсы количество (3-табличный LEFT JOIN)",
    "taskEn": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code LEFT JOIN flight f ON f.aircraft_id = a.aircraft_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` using `t.type_code`, `t.model`, `COUNT(f.flight_id) AS apr_flights` columns `apr_flights DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft, flight`",
    "taskRu": "`aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code LEFT JOIN flight f ON f.aircraft_id = a.aircraft_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` через `t.type_code`, `t.model`, `COUNT(f.flight_id) AS apr_flights` столбцы `apr_flights DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft, flight`",
    "hintEn": "two ketma-ket `LEFT JOIN` + `COUNT(f.flight_id)`.",
    "hintRu": "два ketma-ket `LEFT JOIN` + `COUNT(f.flight_id)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 246,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #11: LHR da Kamida 1 ta Samolyoti Bor Turlar (HAVING)",
    "story": "Agar `LEFT JOIN` natijasida `HAVING COUNT(a.aircraft_id) > 0` qo'shilsa, 0 bo'lgan turlar olib tashlanadi.",
    "taskUz": "LHR da kamida 1 ta samolyoti bor `aircraft_type` lar uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `STRING_AGG(a.registration, ', ' ORDER BY a.registration) AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, STRING_AGG(a.registration, ', ' ORDER BY a.registration) AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model HAVING COUNT(a.aircraft_id) > 0 ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`HAVING COUNT(a.aircraft_id) > 0` qo'shing.",
    "tags": [
      "MOCK_Q5_DRILL",
      "HAVING"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, STRING_AGG(a.registration, ', ' ORDER BY a.registration) AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model HAVING COUNT(a.aircraft_id) > 0 ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "LHR da kamida 1 ta samolyoti bor `aircraft_type` lar uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `STRING_AGG(a.registration, ', ' ORDER BY a.registration) AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring.",
    "explanation": "`HAVING COUNT(a.aircraft_id) > 0` qo'shing.",
    "titleEn": "Mock Q5 Prep #11: LHR in at least 1 ta aircraft present type (HAVING)",
    "titleRu": "Mock Q5 Подготовка #11: LHR в не менее 1 ta самолёты есть тип (HAVING)",
    "taskEn": "LHR in at least 1 ta aircraft present `aircraft_type` for `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `STRING_AGG(a.registration, ', ' ORDER BY a.registration) AS registrations` columns `based_at_lhr DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "LHR в не менее 1 ta самолёты есть `aircraft_type` для `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `STRING_AGG(a.registration, ', ' ORDER BY a.registration) AS registrations` столбцы `based_at_lhr DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`HAVING COUNT(a.aircraft_id) > 0` add.",
    "hintRu": "`HAVING COUNT(a.aircraft_id) > 0` добавить.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 247,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #12: LHR Samolyotlari Registratsiya + Status Formatda",
    "story": "`STRING_AGG` ichiga murakkab matn `a.registration || ' (' || a.status || ')'` yozish mumkin!",
    "taskUz": "Barcha `aircraft_type` lar uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration), '') AS reg_status_list` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration), '') AS reg_status_list FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration)`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "STRING_AGG"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration), '') AS reg_status_list FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "Barcha `aircraft_type` lar uchun `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration), '') AS reg_status_list` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring.",
    "explanation": "`STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration)`.",
    "titleEn": "Mock Q5 Prep #12: LHR aircraft registration + Status in format",
    "titleRu": "Mock Q5 Подготовка #12: LHR самолёты регистрация + Status в формате",
    "taskEn": "all `aircraft_type` for `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration), '') AS reg_status_list` columns `based_at_lhr DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "все `aircraft_type` для `t.type_code`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration), '') AS reg_status_list` столбцы `based_at_lhr DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration)`.",
    "hintRu": "`STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 248,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #13: 2018-yildan Oldingi LHR Samolyotlari",
    "story": "Barcha `aircraft_type` lar uchun `'LHR'` da bazalangan va `delivery_date < DATE '2018-01-01'` bo'lgan eski samolyotlar ro'yxati.",
    "taskUz": "`ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.delivery_date < DATE '2018-01-01'` sharti bilan `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS old_lhr_cnt`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `old_lhr_cnt DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS old_lhr_cnt, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.delivery_date < DATE '2018-01-01' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY old_lhr_cnt DESC, t.type_code",
    "hint": "Sana shartini ham `ON` ga joylashtiring.",
    "tags": [
      "MOCK_Q5_DRILL",
      "DATE",
      "LEFT_JOIN_ON"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS old_lhr_cnt, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.delivery_date < DATE '2018-01-01' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY old_lhr_cnt DESC, t.type_code"
    ],
    "task": "`ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.delivery_date < DATE '2018-01-01'` sharti bilan `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS old_lhr_cnt`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `old_lhr_cnt DESC, t.type_code` chiqaring.",
    "explanation": "Sana shartini ham `ON` ga joylashtiring.",
    "titleEn": "Mock Q5 Prep #13: since 2018 previous LHR aircraft",
    "titleRu": "Mock Q5 Подготовка #13: с 2018 г. предыдущий LHR самолёты",
    "taskEn": "`ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.delivery_date < DATE '2018-01-01'` condition with `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS old_lhr_cnt`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `old_lhr_cnt DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "`ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.delivery_date < DATE '2018-01-01'` условие с `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS old_lhr_cnt`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `old_lhr_cnt DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "count condition also to `ON` joylashtiring.",
    "hintRu": "посчитать условие также к `ON` joylashtiring.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 249,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #14: Nuqta-Vergul Bilan Ajratilgan Ro'yxat ('; ')",
    "story": "Mock Q5 ning vergul o'rniga `; ` bilan ajratilgan ko'rinishi va bo'sh joyda `'NONE'` yozuvi.",
    "taskUz": "Barcha `aircraft_type` lar uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE') AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE')`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "COALESCE"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "Barcha `aircraft_type` lar uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE') AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` chiqaring.",
    "explanation": "`COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE')`.",
    "titleEn": "Mock Q5 Prep #14: Nuqta-Vergul with extract list ('; ')",
    "titleRu": "Mock Q5 Подготовка #14: Nuqta-Vergul с выделить список ('; ')",
    "taskEn": "all `aircraft_type` for `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE') AS registrations` columns `based_at_lhr DESC, t.type_code` display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "все `aircraft_type` для `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE') AS registrations` столбцы `based_at_lhr DESC, t.type_code` вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE')`.",
    "hintRu": "`COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE')`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 250,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Yakuniy Boss #15: Rasmiy Mock Q5 Rehearsal ('LHR')",
    "story": "Haqiqiy Mock Q5! Barcha 9 ta `aircraft_type` (`B744` ham `0` va `''` bilan!) LHR dagi samolyotlari soni va alifbo tartibidagi vergul-ro'yxati bilan chiqishi shart!",
    "taskUz": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`, `COUNT(a.aircraft_id)`, `COALESCE(STRING_AGG(...), '')`!",
    "tags": [
      "MOCK_Q5_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "Har bir `aircraft_type` uchun `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` ustunlarini `based_at_lhr DESC, t.type_code` saralab chiqaring.",
    "explanation": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`, `COUNT(a.aircraft_id)`, `COALESCE(STRING_AGG(...), '')`!",
    "titleEn": "Mock Q5 final Boss #15: official Mock Q5 Rehearsal ('LHR')",
    "titleRu": "Mock Q5 итоговый Boss #15: официальный Mock Q5 Rehearsal ('LHR')",
    "taskEn": "each `aircraft_type` for `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` columns `based_at_lhr DESC, t.type_code` sort display. 📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "для каждого `aircraft_type` для `t.type_code`, `t.manufacturer`, `t.model`, `COUNT(a.aircraft_id) AS based_at_lhr`, `COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations` столбцы `based_at_lhr DESC, t.type_code` сортировать вывести. 📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`, `COUNT(a.aircraft_id)`, `COALESCE(STRING_AGG(...), '')`!",
    "hintRu": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`, `COUNT(a.aircraft_id)`, `COALESCE(STRING_AGG(...), '')`!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  }
];
  root.QUESTIONS_S5 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
