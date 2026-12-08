/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 5 (201–250)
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
    "explanation": "`LEFT JOIN aircraft a ON a.type_code = t.type_code` yozing."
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
    "explanation": "`WHERE a.aircraft_id IS NULL` shartini bering."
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
    "explanation": "`COUNT(*)` emas, `COUNT(a.aircraft_id)` ishlating!"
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
    "explanation": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`!"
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
    "explanation": "`COUNT(a.airport_code)` bilan NULL larni 0 deb sanang."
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
    "explanation": "`WHERE e.job_title = 'ENGINEER'` chap jadvalga tegishli bo'lgani uchun xavfsiz!"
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
    "explanation": "`AND a.home_base = 'TAS'` ni `ON` ga yozing."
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
    "explanation": "`COUNT(r.route_id)` yozing."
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
    "explanation": "Parvozga oid barcha filtrlar `LEFT JOIN ... ON` ichida turishi shart!"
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
    "explanation": "Self `LEFT JOIN` ishlating."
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
    "explanation": "`LEFT JOIN ... ON e.salary BETWEEN ...`."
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
    "explanation": "`AND m.event_type = 'AOG'` ni `ON` ichiga qo'ying."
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
    "explanation": "`WHERE e.emp_id IS NULL` anti-join."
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
    "explanation": "`AND a.status = 'ACTIVE'` shartini `ON` ichiga qo'ying."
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
    "explanation": "`AND a.status = 'STORED'` ni `ON` ga yozing."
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
    "explanation": "`STRING_AGG(registration, ', ')` yozing."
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
    "explanation": "`STRING_AGG(registration, ', ' ORDER BY registration)`."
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
    "explanation": "`COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '')`!"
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
    "explanation": "`COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '')`."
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
    "explanation": "`STRING_AGG(last_name, ', ' ORDER BY last_name)`."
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
    "explanation": "`; ` ajratuvchi sifatida `STRING_AGG(..., '; ' ORDER BY last_name)` yozing."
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
    "explanation": "Self `LEFT JOIN` + `COALESCE(STRING_AGG(...), '')`."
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
    "explanation": "Ikkita ketma-ket `LEFT JOIN` ishlating."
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
    "explanation": "`STRING_AGG(model, ' | ' ORDER BY model)`."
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
    "explanation": "`STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name)` ishlating."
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
    "explanation": "`WHERE c.region = 'Europe'` va `LEFT JOIN`."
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
    "explanation": "`AND r.is_international = FALSE` ni `ON` ichiga yozing!"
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
    "explanation": "Range `LEFT JOIN` + `STRING_AGG`."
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
    "explanation": "`STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id)`."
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
    "explanation": "`STRING_AGG` NULL qiymatlarni (`home_base = NULL`) avtomatik o'tkazib yuboradi."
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
    "explanation": "`AND a.delivery_date >= DATE '2020-01-01'` shartini `ON` ichiga yozing!"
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
    "explanation": "`LEFT JOIN` zanjirida ikkala bog'lanish ham `LEFT JOIN` bo'lsin."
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
    "explanation": "Mock Q5 shablonida `'MAN'` ishlating."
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
    "explanation": "`AND a.home_base = 'TAS'`."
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
    "explanation": "`AND a.home_base = 'EDI'`."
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
    "explanation": "Ikkala shart (`home_base = 'LHR'` va `status = 'ACTIVE'`) ham `ON` ichida bo'lishi shart!"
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
    "explanation": "`AND a.home_base = 'LGW'`."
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
    "explanation": "`AND a.home_base IN ('LHR', 'MAN')` ni `ON` ichiga yozing."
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
    "explanation": "`ORDER BY a.registration DESC` ni `STRING_AGG` ichiga qo'ying."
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
    "explanation": "`t.manufacturer = 'Boeing'` chap jadval ustuni bo'lgani uchun `WHERE` ga yoziladi."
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
    "explanation": "`WHERE t.manufacturer = 'Airbus'`."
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
    "explanation": "`AND a.home_base IS NULL` shartini `ON` ga yozing."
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
    "explanation": "`LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE'`."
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
    "explanation": "`AND e.job_title = 'CAPTAIN'` ni `ON` ichiga yozing!"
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
    "explanation": "Ikkita ketma-ket `LEFT JOIN` + `COUNT(f.flight_id)`."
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
    "explanation": "`HAVING COUNT(a.aircraft_id) > 0` qo'shing."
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
    "explanation": "`STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration)`."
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
    "explanation": "Sana shartini ham `ON` ga joylashtiring."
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
    "explanation": "`COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE')`."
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
    "explanation": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`, `COUNT(a.aircraft_id)`, `COALESCE(STRING_AGG(...), '')`!"
  }
];
  root.QUESTIONS_S5 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
