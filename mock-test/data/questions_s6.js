/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 6 (251–300)
 */
(function (root) {
  const list = [
  {
    "id": 251,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Umumiy Xodimlar Soni vs Bonusi Borlar Soni (COUNT(*) vs COUNT(bonus))",
    "story": "Mock Q6 ning eng muhim qoidasi: `COUNT(*)` barcha qatorlarni, `COUNT(bonus)` esa faqat `NULL` bo'lmagan (0.00 ham sanaladi!) qatorlarni sanaydi.",
    "taskUz": "`employee` jadvalidan jami xodimlar soni `COUNT(*) AS total_staff` va bonusi yozilganlar soni `COUNT(bonus) AS on_bonus_scheme` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT COUNT(*) AS total_staff, COUNT(bonus) AS on_bonus_scheme FROM employee",
    "hint": "`COUNT(*)`, `COUNT(bonus)` farqini ko'ring.",
    "tags": [
      "COUNT_STAR",
      "COUNT_COL",
      "MOCK_Q6"
    ],
    "solutions": [
      "SELECT COUNT(*) AS total_staff, COUNT(bonus) AS on_bonus_scheme FROM employee"
    ],
    "task": "`employee` jadvalidan jami xodimlar soni `COUNT(*) AS total_staff` va bonusi yozilganlar soni `COUNT(bonus) AS on_bonus_scheme` ustunlarini chiqaring.",
    "explanation": "`COUNT(*)`, `COUNT(bonus)` farqini ko'ring."
  },
  {
    "id": 252,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Kompaniya Maosh Fondi: SUM, AVG, MIN, MAX",
    "story": "Moliya bo'limi barcha 46 xodim bo'yicha umumiy maosh statistikasini so'ramoqda.",
    "taskUz": "`employee` dan `SUM(salary) AS total_sal`, `ROUND(AVG(salary), 2) AS avg_sal`, `MIN(salary) AS min_sal`, `MAX(salary) AS max_sal` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT SUM(salary) AS total_sal, ROUND(AVG(salary), 2) AS avg_sal, MIN(salary) AS min_sal, MAX(salary) AS max_sal FROM employee",
    "hint": "`ROUND(AVG(salary), 2)` orqali o'rtacha maoshni 2 o'nlikda chiqaring.",
    "tags": [
      "AGGREGATES",
      "ROUND",
      "W5"
    ],
    "solutions": [
      "SELECT SUM(salary) AS total_sal, ROUND(AVG(salary), 2) AS avg_sal, MIN(salary) AS min_sal, MAX(salary) AS max_sal FROM employee"
    ],
    "task": "`employee` dan `SUM(salary) AS total_sal`, `ROUND(AVG(salary), 2) AS avg_sal`, `MIN(salary) AS min_sal`, `MAX(salary) AS max_sal` ustunlarini chiqaring.",
    "explanation": "`ROUND(AVG(salary), 2)` orqali o'rtacha maoshni 2 o'nlikda chiqaring."
  },
  {
    "id": 253,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Eng Yuqori va Eng Past Maosh Farqi (Salary Spread)",
    "story": "Mock Q6 da so'raladigan ko'rsatkich: `MAX(salary) - MIN(salary)`.",
    "taskUz": "Har bir `base_airport` bo'yicha `base_airport`, `COUNT(*) AS staff`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `salary_spread DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS staff, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY base_airport ORDER BY salary_spread DESC",
    "hint": "`GROUP BY base_airport` va `MAX(salary) - MIN(salary)` yozing.",
    "tags": [
      "SPREAD",
      "GROUP_BY",
      "MOCK_Q6"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS staff, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY base_airport ORDER BY salary_spread DESC"
    ],
    "task": "Har bir `base_airport` bo'yicha `base_airport`, `COUNT(*) AS staff`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `salary_spread DESC` chiqaring.",
    "explanation": "`GROUP BY base_airport` va `MAX(salary) - MIN(salary)` yozing."
  },
  {
    "id": 254,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Lavozimlar Bo'yicha Xodimlar va O'rtacha Maosh",
    "story": "Har bir `job_title` dagi xodimlar soni va o'rtacha maoshi tahlili.",
    "taskUz": "`employee` jadvalidan `job_title`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `avg_salary DESC` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, COUNT(*) AS staff, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY job_title ORDER BY avg_salary DESC",
    "hint": "`GROUP BY job_title ORDER BY avg_salary DESC`.",
    "tags": [
      "GROUP_BY",
      "AVG",
      "W5"
    ],
    "solutions": [
      "SELECT job_title, COUNT(*) AS staff, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY job_title ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadvalidan `job_title`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `avg_salary DESC` saralab chiqaring.",
    "explanation": "`GROUP BY job_title ORDER BY avg_salary DESC`."
  },
  {
    "id": 255,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Samolyot Bazalari Bo'yicha Flot Taqsimoti",
    "story": "Bazasi `NULL` bo'lmagan samolyotlar orasida har bir aeroportda nechta samolyot turibdi?",
    "taskUz": "`home_base IS NOT NULL` samolyotlari uchun `home_base`, `COUNT(*) AS ac_count`, `MIN(delivery_date) AS oldest_del`, `MAX(delivery_date) AS newest_del` ustunlarini `ac_count DESC, home_base` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT home_base, COUNT(*) AS ac_count, MIN(delivery_date) AS oldest_del, MAX(delivery_date) AS newest_del FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY ac_count DESC, home_base",
    "hint": "`WHERE home_base IS NOT NULL` `GROUP BY` dan oldin yoziladi.",
    "tags": [
      "GROUP_BY",
      "MIN_MAX",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT home_base, COUNT(*) AS ac_count, MIN(delivery_date) AS oldest_del, MAX(delivery_date) AS newest_del FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY ac_count DESC, home_base"
    ],
    "task": "`home_base IS NOT NULL` samolyotlari uchun `home_base`, `COUNT(*) AS ac_count`, `MIN(delivery_date) AS oldest_del`, `MAX(delivery_date) AS newest_del` ustunlarini `ac_count DESC, home_base` chiqaring.",
    "explanation": "`WHERE home_base IS NOT NULL` `GROUP BY` dan oldin yoziladi."
  },
  {
    "id": 256,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Texnik Xizmat Turlari Bo'yicha Xarajatlar (maintenance_event)",
    "story": "Har bir `event_type` (`AOG`, `C-CHECK`, `B-CHECK`, `A-CHECK`, `LINE`) nechta va jami xarajati qancha?",
    "taskUz": "`maintenance_event` dan `event_type`, `COUNT(*) AS events`, `COUNT(engineer_id) AS internal_done`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost` ustunlarini `total_cost DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_type, COUNT(*) AS events, COUNT(engineer_id) AS internal_done, SUM(cost) AS total_cost, ROUND(AVG(cost), 2) AS avg_cost FROM maintenance_event GROUP BY event_type ORDER BY total_cost DESC",
    "hint": "`COUNT(engineer_id)` pudratchilarni (`NULL`) hisoblamaydi.",
    "tags": [
      "COUNT_COL",
      "SUM_AVG",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_type, COUNT(*) AS events, COUNT(engineer_id) AS internal_done, SUM(cost) AS total_cost, ROUND(AVG(cost), 2) AS avg_cost FROM maintenance_event GROUP BY event_type ORDER BY total_cost DESC"
    ],
    "task": "`maintenance_event` dan `event_type`, `COUNT(*) AS events`, `COUNT(engineer_id) AS internal_done`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost` ustunlarini `total_cost DESC` chiqaring.",
    "explanation": "`COUNT(engineer_id)` pudratchilarni (`NULL`) hisoblamaydi."
  },
  {
    "id": 257,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Bron Kanallari Bo'yicha Daromad (booking)",
    "story": "`WEB`, `MOBILE`, `AGENT`, `PHONE` kanallarining jami tushumi va o'rtacha cheki.",
    "taskUz": "`status = 'CONFIRMED'` bronlari uchun `channel`, `COUNT(*) AS bookings`, `SUM(total_amount) AS revenue`, `ROUND(AVG(total_amount), 2) AS avg_ticket` ustunlarini `revenue DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT channel, COUNT(*) AS bookings, SUM(total_amount) AS revenue, ROUND(AVG(total_amount), 2) AS avg_ticket FROM booking WHERE status = 'CONFIRMED' GROUP BY channel ORDER BY revenue DESC",
    "hint": "`WHERE status = 'CONFIRMED' GROUP BY channel`.",
    "tags": [
      "GROUP_BY",
      "BOOKING"
    ],
    "solutions": [
      "SELECT channel, COUNT(*) AS bookings, SUM(total_amount) AS revenue, ROUND(AVG(total_amount), 2) AS avg_ticket FROM booking WHERE status = 'CONFIRMED' GROUP BY channel ORDER BY revenue DESC"
    ],
    "task": "`status = 'CONFIRMED'` bronlari uchun `channel`, `COUNT(*) AS bookings`, `SUM(total_amount) AS revenue`, `ROUND(AVG(total_amount), 2) AS avg_ticket` ustunlarini `revenue DESC` chiqaring.",
    "explanation": "`WHERE status = 'CONFIRMED' GROUP BY channel`."
  },
  {
    "id": 258,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Yo'nalishlar Hubi Bo'yicha Masofa Statistikasi",
    "story": "4 ta asosiy hub (`LHR`, `MAN`, `TAS`, `DXB`) dan chiquvchi reyslarning o'rtacha va maksimal masofasi.",
    "taskUz": "`route` jadvalidan `origin_code`, `COUNT(*) AS routes`, `ROUND(AVG(distance_km), 1) AS avg_dist`, `MAX(distance_km) - MIN(distance_km) AS dist_spread` ustunlarini `routes DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT origin_code, COUNT(*) AS routes, ROUND(AVG(distance_km), 1) AS avg_dist, MAX(distance_km) - MIN(distance_km) AS dist_spread FROM route GROUP BY origin_code ORDER BY routes DESC",
    "hint": "`GROUP BY origin_code`.",
    "tags": [
      "GROUP_BY",
      "SPREAD",
      "ROUTE"
    ],
    "solutions": [
      "SELECT origin_code, COUNT(*) AS routes, ROUND(AVG(distance_km), 1) AS avg_dist, MAX(distance_km) - MIN(distance_km) AS dist_spread FROM route GROUP BY origin_code ORDER BY routes DESC"
    ],
    "task": "`route` jadvalidan `origin_code`, `COUNT(*) AS routes`, `ROUND(AVG(distance_km), 1) AS avg_dist`, `MAX(distance_km) - MIN(distance_km) AS dist_spread` ustunlarini `routes DESC` chiqaring.",
    "explanation": "`GROUP BY origin_code`."
  },
  {
    "id": 259,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Chipta Klasslari Bo'yicha Narx va Bagaj Statistikasi",
    "story": "`ECONOMY`, `PREMIUM`, `BUSINESS` klasslari bo'yicha bagaj sotib olganlar soni (`COUNT(baggage_kg)`).",
    "taskUz": "`ticket` jadvalidan `fare_class`, `COUNT(*) AS total_tickets`, `COUNT(baggage_kg) AS with_baggage`, `ROUND(AVG(price), 2) AS avg_price` ustunlarini `avg_price DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT fare_class, COUNT(*) AS total_tickets, COUNT(baggage_kg) AS with_baggage, ROUND(AVG(price), 2) AS avg_price FROM ticket GROUP BY fare_class ORDER BY avg_price DESC",
    "hint": "`COUNT(baggage_kg)` faqat yuk olgan chiptalarni sanaydi.",
    "tags": [
      "COUNT_COL",
      "TICKET"
    ],
    "solutions": [
      "SELECT fare_class, COUNT(*) AS total_tickets, COUNT(baggage_kg) AS with_baggage, ROUND(AVG(price), 2) AS avg_price FROM ticket GROUP BY fare_class ORDER BY avg_price DESC"
    ],
    "task": "`ticket` jadvalidan `fare_class`, `COUNT(*) AS total_tickets`, `COUNT(baggage_kg) AS with_baggage`, `ROUND(AVG(price), 2) AS avg_price` ustunlarini `avg_price DESC` chiqaring.",
    "explanation": "`COUNT(baggage_kg)` faqat yuk olgan chiptalarni sanaydi."
  },
  {
    "id": 260,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mintaqalar Bo'yicha Davlatlar Soni (country)",
    "story": "Har bir geografik mintaqada SkyLink nechta davlatga uchadi?",
    "taskUz": "`country` jadvalidan `region`, `COUNT(*) AS country_cnt` ustunlarini `country_cnt DESC, region` chiqaring.\n\n📋 **Manba Jadval(lar):** `country`",
    "expectedSql": "SELECT region, COUNT(*) AS country_cnt FROM country GROUP BY region ORDER BY country_cnt DESC, region",
    "hint": "`GROUP BY region ORDER BY country_cnt DESC, region`.",
    "tags": [
      "GROUP_BY",
      "COUNTRY"
    ],
    "solutions": [
      "SELECT region, COUNT(*) AS country_cnt FROM country GROUP BY region ORDER BY country_cnt DESC, region"
    ],
    "task": "`country` jadvalidan `region`, `COUNT(*) AS country_cnt` ustunlarini `country_cnt DESC, region` chiqaring.",
    "explanation": "`GROUP BY region ORDER BY country_cnt DESC, region`."
  },
  {
    "id": 261,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "COUNT(DISTINCT ...) Bilan Unikal Turlar Soni",
    "story": "Har bir bazada nechta har xil samolyot turi (`type_code`) joylashgan?",
    "taskUz": "`aircraft` jadvalidan `home_base IS NOT NULL` bazalar uchun `home_base`, `COUNT(*) AS total_planes`, `COUNT(DISTINCT type_code) AS distinct_types` ustunlarini `distinct_types DESC, home_base` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT home_base, COUNT(*) AS total_planes, COUNT(DISTINCT type_code) AS distinct_types FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY distinct_types DESC, home_base",
    "hint": "`COUNT(DISTINCT type_code)` unikal modellarni sanaydi.",
    "tags": [
      "COUNT_DISTINCT",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT home_base, COUNT(*) AS total_planes, COUNT(DISTINCT type_code) AS distinct_types FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY distinct_types DESC, home_base"
    ],
    "task": "`aircraft` jadvalidan `home_base IS NOT NULL` bazalar uchun `home_base`, `COUNT(*) AS total_planes`, `COUNT(DISTINCT type_code) AS distinct_types` ustunlarini `distinct_types DESC, home_base` chiqaring.",
    "explanation": "`COUNT(DISTINCT type_code)` unikal modellarni sanaydi."
  },
  {
    "id": 262,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Parvoz Statuslari Bo'yicha Statistika",
    "story": "`flight` jadvalidagi `COMPLETED`, `CANCELLED`, `SCHEDULED` parvozlar soni va haqiqiy uchganlar soni (`COUNT(actual_departure)`).",
    "taskUz": "`flight` jadvalidan `status`, `COUNT(*) AS total`, `COUNT(actual_departure) AS departed_cnt`, `COUNT(captain_id) AS rostered_cnt` ustunlarini `total DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "SELECT status, COUNT(*) AS total, COUNT(actual_departure) AS departed_cnt, COUNT(captain_id) AS rostered_cnt FROM flight GROUP BY status ORDER BY total DESC",
    "hint": "`COUNT(actual_departure)` va `COUNT(captain_id)` NULL larni tashlaydi.",
    "tags": [
      "COUNT_COL",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT status, COUNT(*) AS total, COUNT(actual_departure) AS departed_cnt, COUNT(captain_id) AS rostered_cnt FROM flight GROUP BY status ORDER BY total DESC"
    ],
    "task": "`flight` jadvalidan `status`, `COUNT(*) AS total`, `COUNT(actual_departure) AS departed_cnt`, `COUNT(captain_id) AS rostered_cnt` ustunlarini `total DESC` chiqaring.",
    "explanation": "`COUNT(actual_departure)` va `COUNT(captain_id)` NULL larni tashlaydi."
  },
  {
    "id": 263,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Ekipaj Rollari Bo'yicha Taqsimot (crew_assignment)",
    "story": "Bortdagi ekipaj tayinlanishlari orasida nechta unikal parvoz va nechta unikal xodim qatnashgan?",
    "taskUz": "`crew_assignment` dan `crew_role`, `COUNT(*) AS assignments`, `COUNT(DISTINCT emp_id) AS unique_staff` ustunlarini `assignments DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `crew_assignment`",
    "expectedSql": "SELECT crew_role, COUNT(*) AS assignments, COUNT(DISTINCT emp_id) AS unique_staff FROM crew_assignment GROUP BY crew_role ORDER BY assignments DESC",
    "hint": "`COUNT(DISTINCT emp_id)`.",
    "tags": [
      "COUNT_DISTINCT",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT crew_role, COUNT(*) AS assignments, COUNT(DISTINCT emp_id) AS unique_staff FROM crew_assignment GROUP BY crew_role ORDER BY assignments DESC"
    ],
    "task": "`crew_assignment` dan `crew_role`, `COUNT(*) AS assignments`, `COUNT(DISTINCT emp_id) AS unique_staff` ustunlarini `assignments DESC` chiqaring.",
    "explanation": "`COUNT(DISTINCT emp_id)`."
  },
  {
    "id": 264,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Nomzodlar Bazalar Bo'yicha Taqsimoti (job_applicant)",
    "story": "Har bir aeroportga qancha nomzod ariza topshirgan va eng oxirgi ariza sanasi qaysi?",
    "taskUz": "`job_applicant` dan `base_airport`, `COUNT(*) AS applicants`, `MAX(applied_date) AS latest_app` ustunlarini `applicants DESC, base_airport` chiqaring.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS applicants, MAX(applied_date) AS latest_app FROM job_applicant GROUP BY base_airport ORDER BY applicants DESC, base_airport",
    "hint": "`MAX(applied_date)` eng oxirgi sanani beradi.",
    "tags": [
      "MAX",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS applicants, MAX(applied_date) AS latest_app FROM job_applicant GROUP BY base_airport ORDER BY applicants DESC, base_airport"
    ],
    "task": "`job_applicant` dan `base_airport`, `COUNT(*) AS applicants`, `MAX(applied_date) AS latest_app` ustunlarini `applicants DESC, base_airport` chiqaring.",
    "explanation": "`MAX(applied_date)` eng oxirgi sanani beradi."
  },
  {
    "id": 265,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Ishlab Chiqaruvchi Bo'yicha Umumiy Sig'im",
    "story": "Airbus va Boeing turlarining o'rtacha uchish masofasi va maksimal biznes o'rindiqlari.",
    "taskUz": "`aircraft_type` dan `manufacturer`, `COUNT(*) AS models`, `ROUND(AVG(range_km), 0) AS avg_range`, `MAX(seats_business) AS max_biz` ustunlarini `manufacturer` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT manufacturer, COUNT(*) AS models, ROUND(AVG(range_km), 0) AS avg_range, MAX(seats_business) AS max_biz FROM aircraft_type GROUP BY manufacturer ORDER BY manufacturer",
    "hint": "`GROUP BY manufacturer`.",
    "tags": [
      "GROUP_BY",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT manufacturer, COUNT(*) AS models, ROUND(AVG(range_km), 0) AS avg_range, MAX(seats_business) AS max_biz FROM aircraft_type GROUP BY manufacturer ORDER BY manufacturer"
    ],
    "task": "`aircraft_type` dan `manufacturer`, `COUNT(*) AS models`, `ROUND(AVG(range_km), 0) AS avg_range`, `MAX(seats_business) AS max_biz` ustunlarini `manufacturer` bo'yicha chiqaring.",
    "explanation": "`GROUP BY manufacturer`."
  },
  {
    "id": 266,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Yillar Bo'yicha Ishga Qabul Qilish (GROUP BY EXTRACT YEAR)",
    "story": "Mock Q6 texnikasi: `GROUP BY` ichiga to'g'ridan-to'g'ri `EXTRACT(YEAR FROM hire_date)` ifodasini yozamiz.",
    "taskUz": "Har bir kalendar yil uchun `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme` ustunlarini `hire_year` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) ORDER BY hire_year",
    "hint": "`GROUP BY EXTRACT(YEAR FROM hire_date)` yozing.",
    "tags": [
      "GROUP_BY_EXPR",
      "EXTRACT",
      "MOCK_Q6"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) ORDER BY hire_year"
    ],
    "task": "Har bir kalendar yil uchun `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme` ustunlarini `hire_year` bo'yicha chiqaring.",
    "explanation": "`GROUP BY EXTRACT(YEAR FROM hire_date)` yozing."
  },
  {
    "id": 267,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "HAVING Bilan Guruhlarni Filtrlash: 3 Tadan Ko'p Xodim",
    "story": "Faqat kamida 4 kishi (`COUNT(*) > 3`) yollangan yillarni ajratib olamiz.",
    "taskUz": "`employee` jadvalidan `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `HAVING COUNT(*) > 3` bilan `hire_year` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 ORDER BY hire_year",
    "hint": "Guruh agregati sharti `HAVING` da yoziladi, `WHERE` da emas!",
    "tags": [
      "HAVING",
      "GROUP_BY",
      "MOCK_Q6"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 ORDER BY hire_year"
    ],
    "task": "`employee` jadvalidan `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `HAVING COUNT(*) > 3` bilan `hire_year` bo'yicha chiqaring.",
    "explanation": "Guruh agregati sharti `HAVING` da yoziladi, `WHERE` da emas!"
  },
  {
    "id": 268,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "WHERE va HAVING Farqi: Avval Filtr, Keyin Guruh!",
    "story": "`CEO` ni guruhlashdan OLDIN (`WHERE`), so'ng kamida 2 kishilik bazalarni `HAVING` bilan ajrating.",
    "taskUz": "`job_title <> 'CEO'` xodimlarini `base_airport` bo'yicha guruhlab, `HAVING AVG(salary) > 55000` bo'lgan bazalar uchun `base_airport`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_sal` ustunlarini `avg_sal DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS staff, ROUND(AVG(salary), 2) AS avg_sal FROM employee WHERE job_title <> 'CEO' GROUP BY base_airport HAVING AVG(salary) > 55000 ORDER BY avg_sal DESC",
    "hint": "`WHERE` qatorlarni, `HAVING` esa guruhlarni filtrlaydi.",
    "tags": [
      "WHERE_VS_HAVING",
      "W5"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS staff, ROUND(AVG(salary), 2) AS avg_sal FROM employee WHERE job_title <> 'CEO' GROUP BY base_airport HAVING AVG(salary) > 55000 ORDER BY avg_sal DESC"
    ],
    "task": "`job_title <> 'CEO'` xodimlarini `base_airport` bo'yicha guruhlab, `HAVING AVG(salary) > 55000` bo'lgan bazalar uchun `base_airport`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_sal` ustunlarini `avg_sal DESC` chiqaring.",
    "explanation": "`WHERE` qatorlarni, `HAVING` esa guruhlarni filtrlaydi."
  },
  {
    "id": 269,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "2 ta Shartli HAVING (COUNT va AVG)",
    "story": "Mock Q6 kabi `HAVING COUNT(*) >= 3 AND AVG(salary) > 50000` shartini `job_title` bo'yicha qo'llang.",
    "taskUz": "Har bir `job_title` uchun `job_title`, `COUNT(*) AS staff`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `HAVING COUNT(*) >= 3 AND AVG(salary) > 50000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, COUNT(*) AS staff, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY job_title HAVING COUNT(*) >= 3 AND AVG(salary) > 50000 ORDER BY avg_salary DESC",
    "hint": "`HAVING COUNT(*) >= 3 AND AVG(salary) > 50000`.",
    "tags": [
      "HAVING_MULTI",
      "MOCK_Q6"
    ],
    "solutions": [
      "SELECT job_title, COUNT(*) AS staff, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY job_title HAVING COUNT(*) >= 3 AND AVG(salary) > 50000 ORDER BY avg_salary DESC"
    ],
    "task": "Har bir `job_title` uchun `job_title`, `COUNT(*) AS staff`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `HAVING COUNT(*) >= 3 AND AVG(salary) > 50000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`HAVING COUNT(*) >= 3 AND AVG(salary) > 50000`."
  },
  {
    "id": 270,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Oylar Bo'yicha Texnik Xizmatlar (EXTRACT MONTH + HAVING)",
    "story": "20 tadan ko'p texnik xizmat bajarilgan oylarni topamiz.",
    "taskUz": "`maintenance_event` dan `EXTRACT(MONTH FROM event_date) AS ev_month`, `COUNT(*) AS events`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost` ustunlarini `HAVING COUNT(*) > 20` bilan `ev_month` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT EXTRACT(MONTH FROM event_date) AS ev_month, COUNT(*) AS events, SUM(cost) AS total_cost, ROUND(AVG(cost), 2) AS avg_cost FROM maintenance_event GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) > 20 ORDER BY ev_month",
    "hint": "`GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) > 20`.",
    "tags": [
      "GROUP_BY_EXPR",
      "HAVING",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT EXTRACT(MONTH FROM event_date) AS ev_month, COUNT(*) AS events, SUM(cost) AS total_cost, ROUND(AVG(cost), 2) AS avg_cost FROM maintenance_event GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) > 20 ORDER BY ev_month"
    ],
    "task": "`maintenance_event` dan `EXTRACT(MONTH FROM event_date) AS ev_month`, `COUNT(*) AS events`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost` ustunlarini `HAVING COUNT(*) > 20` bilan `ev_month` bo'yicha chiqaring.",
    "explanation": "`GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) > 20`."
  },
  {
    "id": 271,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Samolyot Yetkazish Yillari Bo'yicha Guruhlash",
    "story": "Kamida 2 ta samolyot yetkazib berilgan yillar va bazalar soni.",
    "taskUz": "`aircraft` dan `EXTRACT(YEAR FROM delivery_date) AS del_year`, `COUNT(*) AS delivered`, `COUNT(home_base) AS assigned_base` ustunlarini `HAVING COUNT(*) >= 2` bilan `del_year` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM delivery_date) AS del_year, COUNT(*) AS delivered, COUNT(home_base) AS assigned_base FROM aircraft GROUP BY EXTRACT(YEAR FROM delivery_date) HAVING COUNT(*) >= 2 ORDER BY del_year",
    "hint": "`COUNT(home_base)` `STORED` samolyotlarni (`NULL`) sanamaydi.",
    "tags": [
      "COUNT_COL",
      "HAVING",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM delivery_date) AS del_year, COUNT(*) AS delivered, COUNT(home_base) AS assigned_base FROM aircraft GROUP BY EXTRACT(YEAR FROM delivery_date) HAVING COUNT(*) >= 2 ORDER BY del_year"
    ],
    "task": "`aircraft` dan `EXTRACT(YEAR FROM delivery_date) AS del_year`, `COUNT(*) AS delivered`, `COUNT(home_base) AS assigned_base` ustunlarini `HAVING COUNT(*) >= 2` bilan `del_year` bo'yicha chiqaring.",
    "explanation": "`COUNT(home_base)` `STORED` samolyotlarni (`NULL`) sanamaydi."
  },
  {
    "id": 272,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Ko'p Ustunli GROUP BY (base_airport, job_title)",
    "story": "Qaysi aeroportda qaysi lavozimdan 2 ta yoki ko'p xodim ishlaydi?",
    "taskUz": "`employee` dan `base_airport`, `job_title`, `COUNT(*) AS cnt`, `ROUND(AVG(salary), 2) AS avg_sal` ustunlarini `GROUP BY base_airport, job_title HAVING COUNT(*) >= 2` bilan `cnt DESC, base_airport` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, job_title, COUNT(*) AS cnt, ROUND(AVG(salary), 2) AS avg_sal FROM employee GROUP BY base_airport, job_title HAVING COUNT(*) >= 2 ORDER BY cnt DESC, base_airport",
    "hint": "`GROUP BY base_airport, job_title`.",
    "tags": [
      "GROUP_BY_MULTI",
      "HAVING"
    ],
    "solutions": [
      "SELECT base_airport, job_title, COUNT(*) AS cnt, ROUND(AVG(salary), 2) AS avg_sal FROM employee GROUP BY base_airport, job_title HAVING COUNT(*) >= 2 ORDER BY cnt DESC, base_airport"
    ],
    "task": "`employee` dan `base_airport`, `job_title`, `COUNT(*) AS cnt`, `ROUND(AVG(salary), 2) AS avg_sal` ustunlarini `GROUP BY base_airport, job_title HAVING COUNT(*) >= 2` bilan `cnt DESC, base_airport` chiqaring.",
    "explanation": "`GROUP BY base_airport, job_title`."
  },
  {
    "id": 273,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "JOIN + GROUP BY: Mamlakatlar Bo'yicha Aeroportlar va Eng Qadimgisi",
    "story": "Kamida 2 ta aeroporti bor mamlakatlar va eng qadimiy aeroport ochilgan yili.",
    "taskUz": "`airport a JOIN country c ON c.country_code = a.country_code` orqali `c.country_name`, `COUNT(*) AS airports`, `MIN(a.opened_year) AS oldest_opened`, `MAX(a.opened_year) AS newest_opened` ustunlarini `HAVING COUNT(*) >= 2` bilan `airports DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `airport, country`",
    "expectedSql": "SELECT c.country_name, COUNT(*) AS airports, MIN(a.opened_year) AS oldest_opened, MAX(a.opened_year) AS newest_opened FROM airport a JOIN country c ON c.country_code = a.country_code GROUP BY c.country_code, c.country_name HAVING COUNT(*) >= 2 ORDER BY airports DESC",
    "hint": "`JOIN` dan keyin `GROUP BY c.country_code, c.country_name HAVING COUNT(*) >= 2`.",
    "tags": [
      "JOIN",
      "GROUP_BY",
      "HAVING"
    ],
    "solutions": [
      "SELECT c.country_name, COUNT(*) AS airports, MIN(a.opened_year) AS oldest_opened, MAX(a.opened_year) AS newest_opened FROM airport a JOIN country c ON c.country_code = a.country_code GROUP BY c.country_code, c.country_name HAVING COUNT(*) >= 2 ORDER BY airports DESC"
    ],
    "task": "`airport a JOIN country c ON c.country_code = a.country_code` orqali `c.country_name`, `COUNT(*) AS airports`, `MIN(a.opened_year) AS oldest_opened`, `MAX(a.opened_year) AS newest_opened` ustunlarini `HAVING COUNT(*) >= 2` bilan `airports DESC` chiqaring.",
    "explanation": "`JOIN` dan keyin `GROUP BY c.country_code, c.country_name HAVING COUNT(*) >= 2`."
  },
  {
    "id": 274,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "JOIN + GROUP BY: Kapitanlarning Reyslari va O'rtacha Kechikishi",
    "story": "2025-yil yanvarida kamida 10 ta `COMPLETED` reys boshqargan kapitanlar.",
    "taskUz": "`flight f JOIN employee c ON c.emp_id = f.captain_id` orqali `f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01'` reyslari uchun `c.first_name || ' ' || c.last_name AS captain`, `COUNT(*) AS flights`, `ROUND(AVG(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60), 1) AS avg_delay_min` ustunlarini `HAVING COUNT(*) >= 10` bilan `avg_delay_min DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, employee`",
    "expectedSql": "SELECT c.first_name || ' ' || c.last_name AS captain, COUNT(*) AS flights, ROUND(AVG(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60), 1) AS avg_delay_min FROM flight f JOIN employee c ON c.emp_id = f.captain_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' GROUP BY c.emp_id, c.first_name, c.last_name HAVING COUNT(*) >= 10 ORDER BY avg_delay_min DESC",
    "hint": "`AVG(EXTRACT(EPOCH FROM (...)) / 60)`.",
    "tags": [
      "JOIN",
      "GROUP_BY",
      "EPOCH"
    ],
    "solutions": [
      "SELECT c.first_name || ' ' || c.last_name AS captain, COUNT(*) AS flights, ROUND(AVG(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60), 1) AS avg_delay_min FROM flight f JOIN employee c ON c.emp_id = f.captain_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' GROUP BY c.emp_id, c.first_name, c.last_name HAVING COUNT(*) >= 10 ORDER BY avg_delay_min DESC"
    ],
    "task": "`flight f JOIN employee c ON c.emp_id = f.captain_id` orqali `f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01'` reyslari uchun `c.first_name || ' ' || c.last_name AS captain`, `COUNT(*) AS flights`, `ROUND(AVG(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60), 1) AS avg_delay_min` ustunlarini `HAVING COUNT(*) >= 10` bilan `avg_delay_min DESC` chiqaring.",
    "explanation": "`AVG(EXTRACT(EPOCH FROM (...)) / 60)`."
  },
  {
    "id": 275,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Jami To'lov (salary + COALESCE(bonus, 0)) Agregatsiyasi",
    "story": "Har bir bazadagi xodimlarning `salary + COALESCE(bonus, 0)` yig'indisi va o'rtachasi.",
    "taskUz": "`employee` dan `base_airport`, `COUNT(*) AS staff`, `SUM(salary + COALESCE(bonus, 0)) AS total_comp`, `ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp` ustunlarini `HAVING SUM(salary + COALESCE(bonus, 0)) > 400000` bilan `total_comp DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS staff, SUM(salary + COALESCE(bonus, 0)) AS total_comp, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp FROM employee GROUP BY base_airport HAVING SUM(salary + COALESCE(bonus, 0)) > 400000 ORDER BY total_comp DESC",
    "hint": "`SUM(salary + COALESCE(bonus, 0))`.",
    "tags": [
      "SUM",
      "COALESCE",
      "HAVING"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS staff, SUM(salary + COALESCE(bonus, 0)) AS total_comp, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp FROM employee GROUP BY base_airport HAVING SUM(salary + COALESCE(bonus, 0)) > 400000 ORDER BY total_comp DESC"
    ],
    "task": "`employee` dan `base_airport`, `COUNT(*) AS staff`, `SUM(salary + COALESCE(bonus, 0)) AS total_comp`, `ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp` ustunlarini `HAVING SUM(salary + COALESCE(bonus, 0)) > 400000` bilan `total_comp DESC` chiqaring.",
    "explanation": "`SUM(salary + COALESCE(bonus, 0))`."
  },
  {
    "id": 276,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Shartli Agregatsiya: SUM(CASE WHEN ...)",
    "story": "Bitta `GROUP BY` so'rovida `bonus IS NULL` va `bonus IS NOT NULL` sonlarini alohida ustunlarda sanaymiz.",
    "taskUz": "`employee` dan `base_airport`, `COUNT(*) AS staff`, `SUM(CASE WHEN bonus IS NULL THEN 1 ELSE 0 END) AS no_bonus_cnt`, `SUM(CASE WHEN bonus = 0 THEN 1 ELSE 0 END) AS zero_bonus_cnt`, `SUM(CASE WHEN bonus > 0 THEN 1 ELSE 0 END) AS paid_bonus_cnt` ustunlarini `base_airport` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS staff, SUM(CASE WHEN bonus IS NULL THEN 1 ELSE 0 END) AS no_bonus_cnt, SUM(CASE WHEN bonus = 0 THEN 1 ELSE 0 END) AS zero_bonus_cnt, SUM(CASE WHEN bonus > 0 THEN 1 ELSE 0 END) AS paid_bonus_cnt FROM employee GROUP BY base_airport ORDER BY base_airport",
    "hint": "`SUM(CASE WHEN ... THEN 1 ELSE 0 END)`.",
    "tags": [
      "CONDITIONAL_AGG",
      "CASE",
      "GROUP_BY"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS staff, SUM(CASE WHEN bonus IS NULL THEN 1 ELSE 0 END) AS no_bonus_cnt, SUM(CASE WHEN bonus = 0 THEN 1 ELSE 0 END) AS zero_bonus_cnt, SUM(CASE WHEN bonus > 0 THEN 1 ELSE 0 END) AS paid_bonus_cnt FROM employee GROUP BY base_airport ORDER BY base_airport"
    ],
    "task": "`employee` dan `base_airport`, `COUNT(*) AS staff`, `SUM(CASE WHEN bonus IS NULL THEN 1 ELSE 0 END) AS no_bonus_cnt`, `SUM(CASE WHEN bonus = 0 THEN 1 ELSE 0 END) AS zero_bonus_cnt`, `SUM(CASE WHEN bonus > 0 THEN 1 ELSE 0 END) AS paid_bonus_cnt` ustunlarini `base_airport` bo'yicha chiqaring.",
    "explanation": "`SUM(CASE WHEN ... THEN 1 ELSE 0 END)`."
  },
  {
    "id": 277,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Oylar Bo'yicha Bronlar va Bekor Qilishlar (booking)",
    "story": "Bron qilingan oylar (`EXTRACT(MONTH FROM booked_at)`) kesimida tasdiqlangan daromadlar.",
    "taskUz": "`status = 'CONFIRMED'` bronlari uchun `EXTRACT(YEAR FROM booked_at) AS b_year`, `EXTRACT(MONTH FROM booked_at) AS b_month`, `COUNT(*) AS cnt`, `SUM(total_amount) AS rev` ustunlarini `GROUP BY EXTRACT(YEAR FROM booked_at), EXTRACT(MONTH FROM booked_at) HAVING COUNT(*) >= 5` bilan `b_year, b_month` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM booked_at) AS b_year, EXTRACT(MONTH FROM booked_at) AS b_month, COUNT(*) AS cnt, SUM(total_amount) AS rev FROM booking WHERE status = 'CONFIRMED' GROUP BY EXTRACT(YEAR FROM booked_at), EXTRACT(MONTH FROM booked_at) HAVING COUNT(*) >= 5 ORDER BY b_year, b_month",
    "hint": "Ikkita `EXTRACT` ifodasini `GROUP BY` ga qo'ying.",
    "tags": [
      "GROUP_BY_EXPR",
      "HAVING",
      "BOOKING"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM booked_at) AS b_year, EXTRACT(MONTH FROM booked_at) AS b_month, COUNT(*) AS cnt, SUM(total_amount) AS rev FROM booking WHERE status = 'CONFIRMED' GROUP BY EXTRACT(YEAR FROM booked_at), EXTRACT(MONTH FROM booked_at) HAVING COUNT(*) >= 5 ORDER BY b_year, b_month"
    ],
    "task": "`status = 'CONFIRMED'` bronlari uchun `EXTRACT(YEAR FROM booked_at) AS b_year`, `EXTRACT(MONTH FROM booked_at) AS b_month`, `COUNT(*) AS cnt`, `SUM(total_amount) AS rev` ustunlarini `GROUP BY EXTRACT(YEAR FROM booked_at), EXTRACT(MONTH FROM booked_at) HAVING COUNT(*) >= 5` bilan `b_year, b_month` chiqaring.",
    "explanation": "Ikkita `EXTRACT` ifodasini `GROUP BY` ga qo'ying."
  },
  {
    "id": 278,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Yo'lovchi Mamlakatlari Bo'yicha O'rtacha Yosh (2026 - EXTRACT YEAR)",
    "story": "Kamida 5 ta yo'lovchisi bor mamlakatlarda o'rtacha yosh va eng yosh/keksa farqi.",
    "taskUz": "`passenger` dan `country_code`, `COUNT(*) AS pax`, `ROUND(AVG(2026 - EXTRACT(YEAR FROM date_of_birth)), 1) AS avg_age`, `MAX(2026 - EXTRACT(YEAR FROM date_of_birth)) - MIN(2026 - EXTRACT(YEAR FROM date_of_birth)) AS age_spread` ustunlarini `HAVING COUNT(*) >= 5` bilan `pax DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT country_code, COUNT(*) AS pax, ROUND(AVG(2026 - EXTRACT(YEAR FROM date_of_birth)), 1) AS avg_age, MAX(2026 - EXTRACT(YEAR FROM date_of_birth)) - MIN(2026 - EXTRACT(YEAR FROM date_of_birth)) AS age_spread FROM passenger GROUP BY country_code HAVING COUNT(*) >= 5 ORDER BY pax DESC",
    "hint": "`GROUP BY country_code HAVING COUNT(*) >= 5`.",
    "tags": [
      "GROUP_BY",
      "SPREAD",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT country_code, COUNT(*) AS pax, ROUND(AVG(2026 - EXTRACT(YEAR FROM date_of_birth)), 1) AS avg_age, MAX(2026 - EXTRACT(YEAR FROM date_of_birth)) - MIN(2026 - EXTRACT(YEAR FROM date_of_birth)) AS age_spread FROM passenger GROUP BY country_code HAVING COUNT(*) >= 5 ORDER BY pax DESC"
    ],
    "task": "`passenger` dan `country_code`, `COUNT(*) AS pax`, `ROUND(AVG(2026 - EXTRACT(YEAR FROM date_of_birth)), 1) AS avg_age`, `MAX(2026 - EXTRACT(YEAR FROM date_of_birth)) - MIN(2026 - EXTRACT(YEAR FROM date_of_birth)) AS age_spread` ustunlarini `HAVING COUNT(*) >= 5` bilan `pax DESC` chiqaring.",
    "explanation": "`GROUP BY country_code HAVING COUNT(*) >= 5`."
  },
  {
    "id": 279,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Samolyotlar Bo'yicha AOG Xarajatlar Yig'indisi > 100,000",
    "story": "`aircraft` va `maintenance_event` ni bog'lab, umumiy ta'mir xarajati `$200,000` dan oshgan samolyotlarni toping.",
    "taskUz": "`maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id` orqali `a.registration`, `COUNT(*) AS events`, `COUNT(m.engineer_id) AS internal_cnt`, `SUM(m.cost) AS total_cost`, `MAX(m.cost) - MIN(m.cost) AS cost_spread` ustunlarini `HAVING SUM(m.cost) > 200000` bilan `total_cost DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft`",
    "expectedSql": "SELECT a.registration, COUNT(*) AS events, COUNT(m.engineer_id) AS internal_cnt, SUM(m.cost) AS total_cost, MAX(m.cost) - MIN(m.cost) AS cost_spread FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id GROUP BY a.aircraft_id, a.registration HAVING SUM(m.cost) > 200000 ORDER BY total_cost DESC",
    "hint": "`HAVING SUM(m.cost) > 200000`.",
    "tags": [
      "JOIN",
      "HAVING",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, COUNT(*) AS events, COUNT(m.engineer_id) AS internal_cnt, SUM(m.cost) AS total_cost, MAX(m.cost) - MIN(m.cost) AS cost_spread FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id GROUP BY a.aircraft_id, a.registration HAVING SUM(m.cost) > 200000 ORDER BY total_cost DESC"
    ],
    "task": "`maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id` orqali `a.registration`, `COUNT(*) AS events`, `COUNT(m.engineer_id) AS internal_cnt`, `SUM(m.cost) AS total_cost`, `MAX(m.cost) - MIN(m.cost) AS cost_spread` ustunlarini `HAVING SUM(m.cost) > 200000` bilan `total_cost DESC` chiqaring.",
    "explanation": "`HAVING SUM(m.cost) > 200000`."
  },
  {
    "id": 280,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Yo'nalishlar Bo'yicha O'rtacha Narx vs Masofa (route)",
    "story": "Xalqaro (`is_international = TRUE`) yo'nalishlarda har bir hubning o'rtacha narxi va eng qimmat-arzon farqi.",
    "taskUz": "`is_international = TRUE` yo'nalishlari uchun `origin_code`, `COUNT(*) AS intl_routes`, `SUM(base_fare) AS sum_fares`, `ROUND(AVG(base_fare), 2) AS avg_fare`, `MAX(base_fare) - MIN(base_fare) AS fare_spread` ustunlarini `HAVING COUNT(*) > 15` bilan `avg_fare DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT origin_code, COUNT(*) AS intl_routes, SUM(base_fare) AS sum_fares, ROUND(AVG(base_fare), 2) AS avg_fare, MAX(base_fare) - MIN(base_fare) AS fare_spread FROM route WHERE is_international = TRUE GROUP BY origin_code HAVING COUNT(*) > 15 ORDER BY avg_fare DESC",
    "hint": "`WHERE is_international = TRUE ... HAVING COUNT(*) > 15`.",
    "tags": [
      "WHERE_VS_HAVING",
      "SPREAD",
      "ROUTE"
    ],
    "solutions": [
      "SELECT origin_code, COUNT(*) AS intl_routes, SUM(base_fare) AS sum_fares, ROUND(AVG(base_fare), 2) AS avg_fare, MAX(base_fare) - MIN(base_fare) AS fare_spread FROM route WHERE is_international = TRUE GROUP BY origin_code HAVING COUNT(*) > 15 ORDER BY avg_fare DESC"
    ],
    "task": "`is_international = TRUE` yo'nalishlari uchun `origin_code`, `COUNT(*) AS intl_routes`, `SUM(base_fare) AS sum_fares`, `ROUND(AVG(base_fare), 2) AS avg_fare`, `MAX(base_fare) - MIN(base_fare) AS fare_spread` ustunlarini `HAVING COUNT(*) > 15` bilan `avg_fare DESC` chiqaring.",
    "explanation": "`WHERE is_international = TRUE ... HAVING COUNT(*) > 15`."
  },
  {
    "id": 281,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "2010–2020 Yillar Oralig'ida Yollanganlar Yillik Statistikasi",
    "story": "Ma'lum yillar oralig'ini `WHERE` bilan cheklab, so'ng `GROUP BY EXTRACT(YEAR FROM hire_date)` bajaring.",
    "taskUz": "`hire_date >= DATE '2010-01-01' AND hire_date < DATE '2021-01-01'` xodimlari uchun `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `HAVING COUNT(*) >= 3` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus, ROUND(AVG(salary), 2) AS avg_salary FROM employee WHERE hire_date >= DATE '2010-01-01' AND hire_date < DATE '2021-01-01' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 ORDER BY avg_salary DESC",
    "hint": "`WHERE` sana oralig'i + `GROUP BY EXTRACT(YEAR FROM hire_date)`.",
    "tags": [
      "WHERE_VS_HAVING",
      "EXTRACT"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus, ROUND(AVG(salary), 2) AS avg_salary FROM employee WHERE hire_date >= DATE '2010-01-01' AND hire_date < DATE '2021-01-01' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 ORDER BY avg_salary DESC"
    ],
    "task": "`hire_date >= DATE '2010-01-01' AND hire_date < DATE '2021-01-01'` xodimlari uchun `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `HAVING COUNT(*) >= 3` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`WHERE` sana oralig'i + `GROUP BY EXTRACT(YEAR FROM hire_date)`."
  },
  {
    "id": 282,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Chipta Narxlari: Samolyot Turi Kesimida (ticket -> flight -> aircraft)",
    "story": "Qaysi samolyot turlarida kamida 10 ta chipta sotilgan va o'rtacha chipta narxi qancha?",
    "taskUz": "`ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id` orqali `a.type_code`, `COUNT(*) AS t_cnt`, `COUNT(t.baggage_kg) AS bag_cnt`, `ROUND(AVG(t.price), 2) AS avg_price`, `MAX(t.price) - MIN(t.price) AS price_spread` ustunlarini `HAVING COUNT(*) >= 10` bilan `avg_price DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, flight, aircraft`",
    "expectedSql": "SELECT a.type_code, COUNT(*) AS t_cnt, COUNT(t.baggage_kg) AS bag_cnt, ROUND(AVG(t.price), 2) AS avg_price, MAX(t.price) - MIN(t.price) AS price_spread FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id GROUP BY a.type_code HAVING COUNT(*) >= 10 ORDER BY avg_price DESC",
    "hint": "`JOIN` + `GROUP BY a.type_code HAVING COUNT(*) >= 10`.",
    "tags": [
      "JOIN_3",
      "GROUP_BY",
      "HAVING"
    ],
    "solutions": [
      "SELECT a.type_code, COUNT(*) AS t_cnt, COUNT(t.baggage_kg) AS bag_cnt, ROUND(AVG(t.price), 2) AS avg_price, MAX(t.price) - MIN(t.price) AS price_spread FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id GROUP BY a.type_code HAVING COUNT(*) >= 10 ORDER BY avg_price DESC"
    ],
    "task": "`ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id` orqali `a.type_code`, `COUNT(*) AS t_cnt`, `COUNT(t.baggage_kg) AS bag_cnt`, `ROUND(AVG(t.price), 2) AS avg_price`, `MAX(t.price) - MIN(t.price) AS price_spread` ustunlarini `HAVING COUNT(*) >= 10` bilan `avg_price DESC` chiqaring.",
    "explanation": "`JOIN` + `GROUP BY a.type_code HAVING COUNT(*) >= 10`."
  },
  {
    "id": 283,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Salary Band Bo'yicha To'liq HR Statistikasi",
    "story": "Har bir `salary_band` dagi xodimlar soni, bonusi borlar soni, jami va o'rtacha maosh.",
    "taskUz": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` orqali `sb.band_name`, `COUNT(*) AS staff`, `COUNT(e.bonus) AS on_bonus_scheme`, `SUM(e.salary) AS total_sal`, `ROUND(AVG(e.salary), 2) AS avg_sal`, `MAX(e.hire_date) AS newest_hire` ustunlarini `HAVING COUNT(*) >= 5` bilan `avg_sal DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "expectedSql": "SELECT sb.band_name, COUNT(*) AS staff, COUNT(e.bonus) AS on_bonus_scheme, SUM(e.salary) AS total_sal, ROUND(AVG(e.salary), 2) AS avg_sal, MAX(e.hire_date) AS newest_hire FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name HAVING COUNT(*) >= 5 ORDER BY avg_sal DESC",
    "hint": "Range JOIN + Mock Q6 agregatlari.",
    "tags": [
      "NON_EQUI_JOIN",
      "MOCK_Q6"
    ],
    "solutions": [
      "SELECT sb.band_name, COUNT(*) AS staff, COUNT(e.bonus) AS on_bonus_scheme, SUM(e.salary) AS total_sal, ROUND(AVG(e.salary), 2) AS avg_sal, MAX(e.hire_date) AS newest_hire FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name HAVING COUNT(*) >= 5 ORDER BY avg_sal DESC"
    ],
    "task": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` orqali `sb.band_name`, `COUNT(*) AS staff`, `COUNT(e.bonus) AS on_bonus_scheme`, `SUM(e.salary) AS total_sal`, `ROUND(AVG(e.salary), 2) AS avg_sal`, `MAX(e.hire_date) AS newest_hire` ustunlarini `HAVING COUNT(*) >= 5` bilan `avg_sal DESC` chiqaring.",
    "explanation": "Range JOIN + Mock Q6 agregatlari."
  },
  {
    "id": 284,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Ishga Kirish Oylari Bo'yicha Statistika (EXTRACT MONTH)",
    "story": "Yil bo'yicha emas, kalendar OY (`EXTRACT(MONTH FROM hire_date)`) bo'yicha guruhlab tekshiramiz (Mock Q6 va Q7 ko'prigi!).",
    "taskUz": "`employee` dan `EXTRACT(MONTH FROM hire_date) AS hire_month`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) >= 3` bilan `hire_month` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(MONTH FROM hire_date) AS hire_month, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, ROUND(AVG(salary), 2) AS avg_salary, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(MONTH FROM hire_date) HAVING COUNT(*) >= 3 ORDER BY hire_month",
    "hint": "`GROUP BY EXTRACT(MONTH FROM hire_date) HAVING COUNT(*) >= 3`.",
    "tags": [
      "EXTRACT_MONTH",
      "HAVING",
      "MOCK_Q6"
    ],
    "solutions": [
      "SELECT EXTRACT(MONTH FROM hire_date) AS hire_month, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, ROUND(AVG(salary), 2) AS avg_salary, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(MONTH FROM hire_date) HAVING COUNT(*) >= 3 ORDER BY hire_month"
    ],
    "task": "`employee` dan `EXTRACT(MONTH FROM hire_date) AS hire_month`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) >= 3` bilan `hire_month` bo'yicha chiqaring.",
    "explanation": "`GROUP BY EXTRACT(MONTH FROM hire_date) HAVING COUNT(*) >= 3`."
  },
  {
    "id": 285,
    "sector": 6,
    "difficulty": "Sektor 6 • O'rta",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Menejerlar Jamoasi Bo'yicha Maosh Statistikasi",
    "story": "Kamida 3 ta xodimga rahbarlik qiluvchi menejerlar jamoasining o'rtacha maoshi va tarqoqligi.",
    "taskUz": "`employee e JOIN employee m ON m.emp_id = e.manager_id` orqali `m.last_name AS manager`, `COUNT(*) AS team_cnt`, `COUNT(e.bonus) AS on_bonus`, `SUM(e.salary) AS total_sal`, `ROUND(AVG(e.salary), 2) AS avg_sal`, `MAX(e.salary) - MIN(e.salary) AS spread` ustunlarini `HAVING COUNT(*) >= 3` bilan `avg_sal DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT m.last_name AS manager, COUNT(*) AS team_cnt, COUNT(e.bonus) AS on_bonus, SUM(e.salary) AS total_sal, ROUND(AVG(e.salary), 2) AS avg_sal, MAX(e.salary) - MIN(e.salary) AS spread FROM employee e JOIN employee m ON m.emp_id = e.manager_id GROUP BY m.emp_id, m.last_name HAVING COUNT(*) >= 3 ORDER BY avg_sal DESC",
    "hint": "Self-join + `HAVING COUNT(*) >= 3`.",
    "tags": [
      "SELF_JOIN",
      "GROUP_BY",
      "MOCK_Q6"
    ],
    "solutions": [
      "SELECT m.last_name AS manager, COUNT(*) AS team_cnt, COUNT(e.bonus) AS on_bonus, SUM(e.salary) AS total_sal, ROUND(AVG(e.salary), 2) AS avg_sal, MAX(e.salary) - MIN(e.salary) AS spread FROM employee e JOIN employee m ON m.emp_id = e.manager_id GROUP BY m.emp_id, m.last_name HAVING COUNT(*) >= 3 ORDER BY avg_sal DESC"
    ],
    "task": "`employee e JOIN employee m ON m.emp_id = e.manager_id` orqali `m.last_name AS manager`, `COUNT(*) AS team_cnt`, `COUNT(e.bonus) AS on_bonus`, `SUM(e.salary) AS total_sal`, `ROUND(AVG(e.salary), 2) AS avg_sal`, `MAX(e.salary) - MIN(e.salary) AS spread` ustunlarini `HAVING COUNT(*) >= 3` bilan `avg_sal DESC` chiqaring.",
    "explanation": "Self-join + `HAVING COUNT(*) >= 3`."
  },
  {
    "id": 286,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #1: Kamida 3 Xodim va AVG > 40,000",
    "story": "Mock Q6 ning barcha 7 ta ustunini `COUNT(*) >= 3 AND AVG(salary) > 40000` shartida mashq qilamiz.",
    "taskUz": "Har bir yollash yili uchun `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) >= 3 AND AVG(salary) > 40000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) > 40000 ORDER BY avg_salary DESC",
    "hint": "7 ta ustunni aniq Mock Q6 tartibida yozing.",
    "tags": [
      "MOCK_Q6_DRILL",
      "HAVING"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) > 40000 ORDER BY avg_salary DESC"
    ],
    "task": "Har bir yollash yili uchun `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) >= 3 AND AVG(salary) > 40000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "7 ta ustunni aniq Mock Q6 tartibida yozing."
  },
  {
    "id": 287,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #2: Bazalar Kesimida 7 ta Ustunli Hisobot",
    "story": "Xuddi Mock Q6 dagi 7 ta ko'rsatkichni endi `base_airport` bo'yicha hisoblaymiz.",
    "taskUz": "`employee` dan `base_airport`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) >= 5 AND AVG(salary) > 50000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000 ORDER BY avg_salary DESC",
    "hint": "`GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "BASE_AIRPORT"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` dan `base_airport`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) >= 5 AND AVG(salary) > 50000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000`."
  },
  {
    "id": 288,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #3: CEO Siz Yillik Statistika",
    "story": "`CEO` ni chiqarib tashlagan holda (`WHERE job_title <> 'CEO'`) yillik guruhlash.",
    "taskUz": "`job_title <> 'CEO'` xodimlaridan `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE job_title <> 'CEO' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`WHERE job_title <> 'CEO'` ni `GROUP BY` dan oldin qo'ying.",
    "tags": [
      "MOCK_Q6_DRILL",
      "WHERE_VS_HAVING"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE job_title <> 'CEO' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`job_title <> 'CEO'` xodimlaridan `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`WHERE job_title <> 'CEO'` ni `GROUP BY` dan oldin qo'ying."
  },
  {
    "id": 289,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #4: 2012-yildan Keyingi Yillar Uchun",
    "story": "`hire_date >= DATE '2012-01-01'` sharti bilan yillik guruhlash.",
    "taskUz": "`hire_date >= DATE '2012-01-01'` shartida Mock Q6 ning barcha 7 ta ustunini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE hire_date >= DATE '2012-01-01' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`WHERE hire_date >= DATE '2012-01-01'`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "DATE"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE hire_date >= DATE '2012-01-01' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`hire_date >= DATE '2012-01-01'` shartida Mock Q6 ning barcha 7 ta ustunini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`WHERE hire_date >= DATE '2012-01-01'`."
  },
  {
    "id": 290,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #5: Kamida 2 Ta Bonusi Bor Yillar (HAVING COUNT(bonus))",
    "story": "`HAVING` ichida `COUNT(*)` o'rniga `COUNT(bonus)` dan foydalanish!",
    "taskUz": "Har bir yollash yili uchun Mock Q6 ning 7 ta ustunini `HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000 ORDER BY avg_salary DESC",
    "hint": "`HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "COUNT_COL"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000 ORDER BY avg_salary DESC"
    ],
    "task": "Har bir yollash yili uchun Mock Q6 ning 7 ta ustunini `HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000`."
  },
  {
    "id": 291,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #6: Maosh Farqi 50,000+ Bo'lgan Yillar",
    "story": "`HAVING MAX(salary) - MIN(salary) > 50000` sharti bilan guruhlarni ajratish.",
    "taskUz": "Har bir yollash yili uchun Mock Q6 ning 7 ta ustunini `HAVING MAX(salary) - MIN(salary) > 50000` sharti bilan `salary_spread DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING MAX(salary) - MIN(salary) > 50000 ORDER BY salary_spread DESC",
    "hint": "`HAVING MAX(salary) - MIN(salary) > 50000`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "SPREAD"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING MAX(salary) - MIN(salary) > 50000 ORDER BY salary_spread DESC"
    ],
    "task": "Har bir yollash yili uchun Mock Q6 ning 7 ta ustunini `HAVING MAX(salary) - MIN(salary) > 50000` sharti bilan `salary_spread DESC` chiqaring.",
    "explanation": "`HAVING MAX(salary) - MIN(salary) > 50000`."
  },
  {
    "id": 292,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #7: Jami To'lov Bo'yicha Yillik Guruhlash",
    "story": "`salary` o'rniga `salary + COALESCE(bonus, 0)` asosida guruh agregatlarini hisoblang.",
    "taskUz": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary + COALESCE(bonus, 0)) AS total_comp`, `ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp`, `MAX(hire_date) AS newest_recruit`, `MAX(salary + COALESCE(bonus, 0)) - MIN(salary + COALESCE(bonus, 0)) AS comp_spread` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary + COALESCE(bonus, 0)) > 50000` bilan `avg_comp DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary + COALESCE(bonus, 0)) AS total_comp, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp, MAX(hire_date) AS newest_recruit, MAX(salary + COALESCE(bonus, 0)) - MIN(salary + COALESCE(bonus, 0)) AS comp_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary + COALESCE(bonus, 0)) > 50000 ORDER BY avg_comp DESC",
    "hint": "`COALESCE(bonus, 0)` ni `SUM`, `AVG`, `MIN`, `MAX` ichida qo'llang.",
    "tags": [
      "MOCK_Q6_DRILL",
      "COALESCE"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary + COALESCE(bonus, 0)) AS total_comp, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp, MAX(hire_date) AS newest_recruit, MAX(salary + COALESCE(bonus, 0)) - MIN(salary + COALESCE(bonus, 0)) AS comp_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary + COALESCE(bonus, 0)) > 50000 ORDER BY avg_comp DESC"
    ],
    "task": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary + COALESCE(bonus, 0)) AS total_comp`, `ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp`, `MAX(hire_date) AS newest_recruit`, `MAX(salary + COALESCE(bonus, 0)) - MIN(salary + COALESCE(bonus, 0)) AS comp_spread` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary + COALESCE(bonus, 0)) > 50000` bilan `avg_comp DESC` chiqaring.",
    "explanation": "`COALESCE(bonus, 0)` ni `SUM`, `AVG`, `MIN`, `MAX` ichida qo'llang."
  },
  {
    "id": 293,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #8: Texnik Xizmat Turlari Bo'yicha 7-Ustunli Hisobot",
    "story": "`maintenance_event` da `EXTRACT(MONTH FROM event_date)` bo'yicha Mock Q6 uslubidagi to'liq tahlil.",
    "taskUz": "`EXTRACT(MONTH FROM event_date) AS ev_month`, `COUNT(*) AS events`, `COUNT(engineer_id) AS internal_cnt`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost`, `MAX(event_date) AS latest_ev`, `MAX(cost) - MIN(cost) AS cost_spread` ustunlarini `HAVING COUNT(*) >= 18 AND AVG(cost) > 25000` bilan `avg_cost DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT EXTRACT(MONTH FROM event_date) AS ev_month, COUNT(*) AS events, COUNT(engineer_id) AS internal_cnt, SUM(cost) AS total_cost, ROUND(AVG(cost), 2) AS avg_cost, MAX(event_date) AS latest_ev, MAX(cost) - MIN(cost) AS cost_spread FROM maintenance_event GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) >= 18 AND AVG(cost) > 25000 ORDER BY avg_cost DESC",
    "hint": "Mock Q6 agregatlarini `maintenance_event` ga qo'llang.",
    "tags": [
      "MOCK_Q6_DRILL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT EXTRACT(MONTH FROM event_date) AS ev_month, COUNT(*) AS events, COUNT(engineer_id) AS internal_cnt, SUM(cost) AS total_cost, ROUND(AVG(cost), 2) AS avg_cost, MAX(event_date) AS latest_ev, MAX(cost) - MIN(cost) AS cost_spread FROM maintenance_event GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) >= 18 AND AVG(cost) > 25000 ORDER BY avg_cost DESC"
    ],
    "task": "`EXTRACT(MONTH FROM event_date) AS ev_month`, `COUNT(*) AS events`, `COUNT(engineer_id) AS internal_cnt`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost`, `MAX(event_date) AS latest_ev`, `MAX(cost) - MIN(cost) AS cost_spread` ustunlarini `HAVING COUNT(*) >= 18 AND AVG(cost) > 25000` bilan `avg_cost DESC` chiqaring.",
    "explanation": "Mock Q6 agregatlarini `maintenance_event` ga qo'llang."
  },
  {
    "id": 294,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #9: Yillik Yollashda Eng Eski va Eng Yangi Sana (MIN & MAX)",
    "story": "Mock Q6 ga qo'shimcha ravishda o'sha yildagi birinchi (`MIN`) va oxirgi (`MAX`) ishga kirish sanasini ham chiqaring.",
    "taskUz": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MIN(hire_date) AS earliest_recruit`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MIN(hire_date) AS earliest_recruit, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`MIN(hire_date)` ni qo'shing.",
    "tags": [
      "MOCK_Q6_DRILL",
      "MIN_MAX"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MIN(hire_date) AS earliest_recruit, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MIN(hire_date) AS earliest_recruit`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`MIN(hire_date)` ni qo'shing."
  },
  {
    "id": 295,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #10: Bonus Foizi O'rtachasi (AVG) Bilan",
    "story": "Har bir yil bo'yicha o'rtacha bonusni (`ROUND(AVG(COALESCE(bonus, 0)), 2)`) ham ko'rsating.",
    "taskUz": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `ROUND(AVG(COALESCE(bonus, 0)), 2) AS avg_bonus`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, ROUND(AVG(COALESCE(bonus, 0)), 2) AS avg_bonus, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`ROUND(AVG(COALESCE(bonus, 0)), 2)` yozing.",
    "tags": [
      "MOCK_Q6_DRILL",
      "COALESCE"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, ROUND(AVG(COALESCE(bonus, 0)), 2) AS avg_bonus, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `ROUND(AVG(COALESCE(bonus, 0)), 2) AS avg_bonus`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`ROUND(AVG(COALESCE(bonus, 0)), 2)` yozing."
  },
  {
    "id": 296,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #11: LHR vs MAN Yillik Yollash Taqqoslashi",
    "story": "Faqat `base_airport IN ('LHR', 'MAN')` bo'yicha 3+ xodim yollangan yillar.",
    "taskUz": "`WHERE base_airport IN ('LHR', 'MAN')` shartida Mock Q6 ning 7 ta ustunini `HAVING COUNT(*) >= 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE base_airport IN ('LHR', 'MAN') GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`WHERE base_airport IN ('LHR', 'MAN')` qo'shing.",
    "tags": [
      "MOCK_Q6_DRILL",
      "IN"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE base_airport IN ('LHR', 'MAN') GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`WHERE base_airport IN ('LHR', 'MAN')` shartida Mock Q6 ning 7 ta ustunini `HAVING COUNT(*) >= 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`WHERE base_airport IN ('LHR', 'MAN')` qo'shing."
  },
  {
    "id": 297,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #12: Lavozim Kesimida Mock Q6 Metrikalari",
    "story": "`job_title` bo'yicha 3+ kishi va `AVG(salary) > 45000` bo'lgan lavozimlar.",
    "taskUz": "`job_title`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY job_title HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`GROUP BY job_title`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "JOB_TITLE"
    ],
    "solutions": [
      "SELECT job_title, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY job_title HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`job_title`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`GROUP BY job_title`."
  },
  {
    "id": 298,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #13: Past Maoshli (> 25,000) Guruhlarni Chiqarish",
    "story": "Chegara `AVG(salary) BETWEEN 25000 AND 70000` bo'lganda qaysi yillar chiqadi?",
    "taskUz": "Har bir yil uchun Mock Q6 ning 7 ta ustunini `HAVING COUNT(*) >= 3 AND AVG(salary) BETWEEN 25000 AND 70000` sharti bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) BETWEEN 25000 AND 70000 ORDER BY avg_salary DESC",
    "hint": "`HAVING ... AND AVG(salary) BETWEEN 25000 AND 70000`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "BETWEEN"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) BETWEEN 25000 AND 70000 ORDER BY avg_salary DESC"
    ],
    "task": "Har bir yil uchun Mock Q6 ning 7 ta ustunini `HAVING COUNT(*) >= 3 AND AVG(salary) BETWEEN 25000 AND 70000` sharti bilan `avg_salary DESC` chiqaring.",
    "explanation": "`HAVING ... AND AVG(salary) BETWEEN 25000 AND 70000`."
  },
  {
    "id": 299,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Tayyorgarlik #14: Yil Ichidagi O'rindiq/Bonus Yo'qlar Soni",
    "story": "Mock Q6 da `COUNT(*) - COUNT(bonus)` bonussizlar sonini beradi!",
    "taskUz": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `COUNT(*) - COUNT(bonus) AS not_on_scheme`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, COUNT(*) - COUNT(bonus) AS not_on_scheme, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`COUNT(*) - COUNT(bonus) AS not_on_scheme`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "COUNT_COL"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, COUNT(*) - COUNT(bonus) AS not_on_scheme, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `COUNT(*) - COUNT(bonus) AS not_on_scheme`, `ROUND(AVG(salary), 2) AS avg_salary` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` bilan `avg_salary DESC` chiqaring.",
    "explanation": "`COUNT(*) - COUNT(bonus) AS not_on_scheme`."
  },
  {
    "id": 300,
    "sector": 6,
    "difficulty": "Sektor 6 • Mock Darajasi",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Mock Q6 Yakuniy Boss #15: Rasmiy Mock Q6 Rehearsal",
    "story": "Haqiqiy 12 ballik Mock Q6! 3 tadan ko'p xodim yollangan va o'rtacha maoshi `45000` dan katta bo'lgan har bir kalendar yil uchun 7 ta ko'rsatkich.",
    "taskUz": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` sharti bilan `avg_salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC`.",
    "tags": [
      "MOCK_Q6_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` ustunlarini `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` sharti bilan `avg_salary DESC` chiqaring.",
    "explanation": "`GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC`."
  }
];
  root.QUESTIONS_S6 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
