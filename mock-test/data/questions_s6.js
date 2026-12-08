/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 6 (251–300)
 * Trilingual (UZ / RU / EN)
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
    "explanation": "`COUNT(*)`, `COUNT(bonus)` farqini ko'ring.",
    "titleEn": "overall employees count vs bonus present count (COUNT(*) vs COUNT(bonus))",
    "titleRu": "общий сотрудники количество vs бонус есть количество (COUNT(*) vs COUNT(bonus))",
    "taskEn": "`employee` table total employees count `COUNT(*) AS total_staff` and bonus write count `COUNT(bonus) AS on_bonus_scheme` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee` таблица итого сотрудники количество `COUNT(*) AS total_staff` и бонус написать количество `COUNT(bonus) AS on_bonus_scheme` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`COUNT(*)`, `COUNT(bonus)` difference inspect.",
    "hintRu": "`COUNT(*)`, `COUNT(bonus)` различие просмотреть.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`ROUND(AVG(salary), 2)` orqali o'rtacha maoshni 2 o'nlikda chiqaring.",
    "titleEn": "company salary Fondi: SUM, AVG, MIN, MAX",
    "titleRu": "компания зарплата Fondi: SUM, AVG, MIN, MAX",
    "taskEn": "from `employee` `SUM(salary) AS total_sal`, `ROUND(AVG(salary), 2) AS avg_sal`, `MIN(salary) AS min_sal`, `MAX(salary) AS max_sal` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "из `employee` `SUM(salary) AS total_sal`, `ROUND(AVG(salary), 2) AS avg_sal`, `MIN(salary) AS min_sal`, `MAX(salary) AS max_sal` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ROUND(AVG(salary), 2)` using average salary 2 decimal display.",
    "hintRu": "`ROUND(AVG(salary), 2)` через среднее зарплата 2 десятичный вывести.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY base_airport` va `MAX(salary) - MIN(salary)` yozing.",
    "titleEn": "most higher / above and most lower / low salary difference (Salary Spread)",
    "titleRu": "самый выше и самый ниже зарплата различие (Salary Spread)",
    "taskEn": "each `base_airport` by `base_airport`, `COUNT(*) AS staff`, `MAX(salary) - MIN(salary) AS salary_spread` columns `salary_spread DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "для каждого `base_airport` по `base_airport`, `COUNT(*) AS staff`, `MAX(salary) - MIN(salary) AS salary_spread` столбцы `salary_spread DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`GROUP BY base_airport` and `MAX(salary) - MIN(salary)` write.",
    "hintRu": "`GROUP BY base_airport` и `MAX(salary) - MIN(salary)` написать.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY job_title ORDER BY avg_salary DESC`.",
    "titleEn": "job roles by employees and average salary",
    "titleRu": "должности по сотрудники и среднее зарплата",
    "taskEn": "`employee` table `job_title`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_salary` columns `avg_salary DESC` sort display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee` таблица `job_title`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_salary` столбцы `avg_salary DESC` сортировать вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`GROUP BY job_title ORDER BY avg_salary DESC`.",
    "hintRu": "`GROUP BY job_title ORDER BY avg_salary DESC`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`WHERE home_base IS NOT NULL` `GROUP BY` dan oldin yoziladi.",
    "titleEn": "aircraft base by fleet distribution",
    "titleRu": "самолёты база по флот распределение",
    "taskEn": "`home_base IS NOT NULL` aircraft for `home_base`, `COUNT(*) AS ac_count`, `MIN(delivery_date) AS oldest_del`, `MAX(delivery_date) AS newest_del` columns `ac_count DESC, home_base` display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`home_base IS NOT NULL` самолёты для `home_base`, `COUNT(*) AS ac_count`, `MIN(delivery_date) AS oldest_del`, `MAX(delivery_date) AS newest_del` столбцы `ac_count DESC, home_base` вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`WHERE home_base IS NOT NULL` from `GROUP BY` before write.",
    "hintRu": "`WHERE home_base IS NOT NULL` из `GROUP BY` до написать.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`COUNT(engineer_id)` pudratchilarni (`NULL`) hisoblamaydi.",
    "titleEn": "technical service type by cost (maintenance_event)",
    "titleRu": "технический обслуживание тип по расходы (maintenance_event)",
    "taskEn": "from `maintenance_event` `event_type`, `COUNT(*) AS events`, `COUNT(engineer_id) AS internal_done`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost` columns `total_cost DESC` display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "из `maintenance_event` `event_type`, `COUNT(*) AS events`, `COUNT(engineer_id) AS internal_done`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost` столбцы `total_cost DESC` вывести. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`COUNT(engineer_id)` contractor (`NULL`) hisoblamaydi.",
    "hintRu": "`COUNT(engineer_id)` подрядчик (`NULL`) hisoblamaydi.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`WHERE status = 'CONFIRMED' GROUP BY channel`.",
    "titleEn": "bookings Kanallari by Daromad (booking)",
    "titleRu": "бронирования Kanallari по Daromad (booking)",
    "taskEn": "`status = 'CONFIRMED'` bookings for `channel`, `COUNT(*) AS bookings`, `SUM(total_amount) AS revenue`, `ROUND(AVG(total_amount), 2) AS avg_ticket` columns `revenue DESC` display. 📋 **Source Table(s):** `booking`",
    "taskRu": "`status = 'CONFIRMED'` бронирования для `channel`, `COUNT(*) AS bookings`, `SUM(total_amount) AS revenue`, `ROUND(AVG(total_amount), 2) AS avg_ticket` столбцы `revenue DESC` вывести. 📋 **Исходные таблицы:** `booking`",
    "hintEn": "`WHERE status = 'CONFIRMED' GROUP BY channel`.",
    "hintRu": "`WHERE status = 'CONFIRMED' GROUP BY channel`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY origin_code`.",
    "titleEn": "routes hub by distance statistics",
    "titleRu": "маршруты хаб по дистанция статистика",
    "taskEn": "`route` table `origin_code`, `COUNT(*) AS routes`, `ROUND(AVG(distance_km), 1) AS avg_dist`, `MAX(distance_km) - MIN(distance_km) AS dist_spread` columns `routes DESC` display. 📋 **Source Table(s):** `route`",
    "taskRu": "`route` таблица `origin_code`, `COUNT(*) AS routes`, `ROUND(AVG(distance_km), 1) AS avg_dist`, `MAX(distance_km) - MIN(distance_km) AS dist_spread` столбцы `routes DESC` вывести. 📋 **Исходные таблицы:** `route`",
    "hintEn": "`GROUP BY origin_code`.",
    "hintRu": "`GROUP BY origin_code`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`COUNT(baggage_kg)` faqat yuk olgan chiptalarni sanaydi.",
    "titleEn": "tickets class by price and baggage statistics",
    "titleRu": "билеты класс по цена и багаж статистика",
    "taskEn": "`ticket` table `fare_class`, `COUNT(*) AS total_tickets`, `COUNT(baggage_kg) AS with_baggage`, `ROUND(AVG(price), 2) AS avg_price` columns `avg_price DESC` display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`ticket` таблица `fare_class`, `COUNT(*) AS total_tickets`, `COUNT(baggage_kg) AS with_baggage`, `ROUND(AVG(price), 2) AS avg_price` столбцы `avg_price DESC` вывести. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`COUNT(baggage_kg)` only cargo retrieve tickets sanaydi.",
    "hintRu": "`COUNT(baggage_kg)` только груз получить билеты sanaydi.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY region ORDER BY country_cnt DESC, region`.",
    "titleEn": "Mintaqalar by countries count (country)",
    "titleRu": "Mintaqalar по страны количество (country)",
    "taskEn": "`country` table `region`, `COUNT(*) AS country_cnt` columns `country_cnt DESC, region` display. 📋 **Source Table(s):** `country`",
    "taskRu": "`country` таблица `region`, `COUNT(*) AS country_cnt` столбцы `country_cnt DESC, region` вывести. 📋 **Исходные таблицы:** `country`",
    "hintEn": "`GROUP BY region ORDER BY country_cnt DESC, region`.",
    "hintRu": "`GROUP BY region ORDER BY country_cnt DESC, region`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`COUNT(DISTINCT type_code)` unikal modellarni sanaydi.",
    "titleEn": "COUNT(DISTINCT ...) with unique type count",
    "titleRu": "COUNT(DISTINCT ...) с уникальный тип количество",
    "taskEn": "`aircraft` table `home_base IS NOT NULL` base for `home_base`, `COUNT(*) AS total_planes`, `COUNT(DISTINCT type_code) AS distinct_types` columns `distinct_types DESC, home_base` display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`aircraft` таблица `home_base IS NOT NULL` база для `home_base`, `COUNT(*) AS total_planes`, `COUNT(DISTINCT type_code) AS distinct_types` столбцы `distinct_types DESC, home_base` вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`COUNT(DISTINCT type_code)` unique model sanaydi.",
    "hintRu": "`COUNT(DISTINCT type_code)` уникальный модель sanaydi.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`COUNT(actual_departure)` va `COUNT(captain_id)` NULL larni tashlaydi.",
    "titleEn": "flights Statuslari by statistics",
    "titleRu": "рейсы Statuslari по статистика",
    "taskEn": "`flight` table `status`, `COUNT(*) AS total`, `COUNT(actual_departure) AS departed_cnt`, `COUNT(captain_id) AS rostered_cnt` columns `total DESC` display. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `status`, `COUNT(*) AS total`, `COUNT(actual_departure) AS departed_cnt`, `COUNT(captain_id) AS rostered_cnt` столбцы `total DESC` вывести. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`COUNT(actual_departure)` and `COUNT(captain_id)` NULL tashlaydi.",
    "hintRu": "`COUNT(actual_departure)` и `COUNT(captain_id)` NULL tashlaydi.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`COUNT(DISTINCT emp_id)`.",
    "titleEn": "crew Rollari by distribution (crew_assignment)",
    "titleRu": "экипаж Rollari по распределение (crew_assignment)",
    "taskEn": "from `crew_assignment` `crew_role`, `COUNT(*) AS assignments`, `COUNT(DISTINCT emp_id) AS unique_staff` columns `assignments DESC` display. 📋 **Source Table(s):** `crew_assignment`",
    "taskRu": "из `crew_assignment` `crew_role`, `COUNT(*) AS assignments`, `COUNT(DISTINCT emp_id) AS unique_staff` столбцы `assignments DESC` вывести. 📋 **Исходные таблицы:** `crew_assignment`",
    "hintEn": "`COUNT(DISTINCT emp_id)`.",
    "hintRu": "`COUNT(DISTINCT emp_id)`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`MAX(applied_date)` eng oxirgi sanani beradi.",
    "titleEn": "applicants base by distribution (job_applicant)",
    "titleRu": "кандидаты база по распределение (job_applicant)",
    "taskEn": "from `job_applicant` `base_airport`, `COUNT(*) AS applicants`, `MAX(applied_date) AS latest_app` columns `applicants DESC, base_airport` display. 📋 **Source Table(s):** `job_applicant`",
    "taskRu": "из `job_applicant` `base_airport`, `COUNT(*) AS applicants`, `MAX(applied_date) AS latest_app` столбцы `applicants DESC, base_airport` вывести. 📋 **Исходные таблицы:** `job_applicant`",
    "hintEn": "`MAX(applied_date)` most last count give.",
    "hintRu": "`MAX(applied_date)` самый последний посчитать дать.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY manufacturer`.",
    "titleEn": "manufacturer by overall Sig'im",
    "titleRu": "производитель по общий Sig'im",
    "taskEn": "from `aircraft_type` `manufacturer`, `COUNT(*) AS models`, `ROUND(AVG(range_km), 0) AS avg_range`, `MAX(seats_business) AS max_biz` columns `manufacturer` ordered by it. 📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "из `aircraft_type` `manufacturer`, `COUNT(*) AS models`, `ROUND(AVG(range_km), 0) AS avg_range`, `MAX(seats_business) AS max_biz` столбцы `manufacturer` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft_type`",
    "hintEn": "`GROUP BY manufacturer`.",
    "hintRu": "`GROUP BY manufacturer`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY EXTRACT(YEAR FROM hire_date)` yozing.",
    "titleEn": "year by to work accepted do / make (GROUP BY EXTRACT YEAR)",
    "titleRu": "год по на работу принят сделайте (GROUP BY EXTRACT YEAR)",
    "taskEn": "each kalendar year for `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme` columns `hire_year` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "для каждого kalendar год для `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme` столбцы `hire_year` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`GROUP BY EXTRACT(YEAR FROM hire_date)` write.",
    "hintRu": "`GROUP BY EXTRACT(YEAR FROM hire_date)` написать.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "Guruh agregati sharti `HAVING` da yoziladi, `WHERE` da emas!",
    "titleEn": "HAVING with group filter: 3 Tadan many employees",
    "titleRu": "HAVING с группа фильтр: 3 Tadan много сотрудники",
    "taskEn": "`employee` table `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_salary` columns `HAVING COUNT(*) > 3` with `hire_year` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee` таблица `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_salary` столбцы `HAVING COUNT(*) > 3` с `hire_year` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "group agregati condition in `HAVING` write, in `WHERE` not!",
    "hintRu": "группа agregati условие в `HAVING` написать, в `WHERE` не!",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`WHERE` qatorlarni, `HAVING` esa guruhlarni filtrlaydi.",
    "titleEn": "WHERE and HAVING difference: first filter, after group!",
    "titleRu": "WHERE и HAVING различие: сначала фильтр, после группа!",
    "taskEn": "`job_title <> 'CEO'` employees `base_airport` by group, `HAVING AVG(salary) > 55000` with / matching base for `base_airport`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_sal` columns `avg_sal DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title <> 'CEO'` сотрудники `base_airport` по группа, `HAVING AVG(salary) > 55000` с база для `base_airport`, `COUNT(*) AS staff`, `ROUND(AVG(salary), 2) AS avg_sal` столбцы `avg_sal DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE` rows, `HAVING` whereas group filtrlaydi.",
    "hintRu": "`WHERE` строки, `HAVING` а группа filtrlaydi.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`HAVING COUNT(*) >= 3 AND AVG(salary) > 50000`.",
    "titleEn": "2 ta condition HAVING (COUNT and AVG)",
    "titleRu": "2 ta условие HAVING (COUNT и AVG)",
    "taskEn": "each `job_title` for `job_title`, `COUNT(*) AS staff`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary` columns `HAVING COUNT(*) >= 3 AND AVG(salary) > 50000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "для каждого `job_title` для `job_title`, `COUNT(*) AS staff`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary` столбцы `HAVING COUNT(*) >= 3 AND AVG(salary) > 50000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`HAVING COUNT(*) >= 3 AND AVG(salary) > 50000`.",
    "hintRu": "`HAVING COUNT(*) >= 3 AND AVG(salary) > 50000`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) > 20`.",
    "titleEn": "month by technical service (EXTRACT MONTH + HAVING)",
    "titleRu": "месяц по технический обслуживание (EXTRACT MONTH + HAVING)",
    "taskEn": "from `maintenance_event` `EXTRACT(MONTH FROM event_date) AS ev_month`, `COUNT(*) AS events`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost` columns `HAVING COUNT(*) > 20` with `ev_month` ordered by it. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "из `maintenance_event` `EXTRACT(MONTH FROM event_date) AS ev_month`, `COUNT(*) AS events`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost` столбцы `HAVING COUNT(*) > 20` с `ev_month` и отсортируйте по нему. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) > 20`.",
    "hintRu": "`GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) > 20`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`COUNT(home_base)` `STORED` samolyotlarni (`NULL`) sanamaydi.",
    "titleEn": "aircraft delivered year by grouping",
    "titleRu": "самолёты доставлен год по группировка",
    "taskEn": "from `aircraft` `EXTRACT(YEAR FROM delivery_date) AS del_year`, `COUNT(*) AS delivered`, `COUNT(home_base) AS assigned_base` columns `HAVING COUNT(*) >= 2` with `del_year` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "из `aircraft` `EXTRACT(YEAR FROM delivery_date) AS del_year`, `COUNT(*) AS delivered`, `COUNT(home_base) AS assigned_base` столбцы `HAVING COUNT(*) >= 2` с `del_year` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`COUNT(home_base)` `STORED` aircraft (`NULL`) sanamaydi.",
    "hintRu": "`COUNT(home_base)` `STORED` самолёты (`NULL`) sanamaydi.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY base_airport, job_title`.",
    "titleEn": "many columns GROUP BY (base_airport, job_title)",
    "titleRu": "много столбцы GROUP BY (base_airport, job_title)",
    "taskEn": "from `employee` `base_airport`, `job_title`, `COUNT(*) AS cnt`, `ROUND(AVG(salary), 2) AS avg_sal` columns `GROUP BY base_airport, job_title HAVING COUNT(*) >= 2` with `cnt DESC, base_airport` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "из `employee` `base_airport`, `job_title`, `COUNT(*) AS cnt`, `ROUND(AVG(salary), 2) AS avg_sal` столбцы `GROUP BY base_airport, job_title HAVING COUNT(*) >= 2` с `cnt DESC, base_airport` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`GROUP BY base_airport, job_title`.",
    "hintRu": "`GROUP BY base_airport, job_title`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`JOIN` dan keyin `GROUP BY c.country_code, c.country_name HAVING COUNT(*) >= 2`.",
    "titleEn": "JOIN + GROUP BY: countries by airports and most Qadimgisi",
    "titleRu": "JOIN + GROUP BY: страны по аэропорты и самый Qadimgisi",
    "taskEn": "`airport a JOIN country c ON c.country_code = a.country_code` using `c.country_name`, `COUNT(*) AS airports`, `MIN(a.opened_year) AS oldest_opened`, `MAX(a.opened_year) AS newest_opened` columns `HAVING COUNT(*) >= 2` with `airports DESC` display. 📋 **Source Table(s):** `airport, country`",
    "taskRu": "`airport a JOIN country c ON c.country_code = a.country_code` через `c.country_name`, `COUNT(*) AS airports`, `MIN(a.opened_year) AS oldest_opened`, `MAX(a.opened_year) AS newest_opened` столбцы `HAVING COUNT(*) >= 2` с `airports DESC` вывести. 📋 **Исходные таблицы:** `airport, country`",
    "hintEn": "from `JOIN` after `GROUP BY c.country_code, c.country_name HAVING COUNT(*) >= 2`.",
    "hintRu": "из `JOIN` после `GROUP BY c.country_code, c.country_name HAVING COUNT(*) >= 2`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`AVG(EXTRACT(EPOCH FROM (...)) / 60)`.",
    "titleEn": "JOIN + GROUP BY: captains flights and average delay",
    "titleRu": "JOIN + GROUP BY: капитаны рейсы и среднее задержка",
    "taskEn": "`flight f JOIN employee c ON c.emp_id = f.captain_id` using `f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01'` flights for `c.first_name || ' ' || c.last_name AS captain`, `COUNT(*) AS flights`, `ROUND(AVG(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60), 1) AS avg_delay_min` columns `HAVING COUNT(*) >= 10` with `avg_delay_min DESC` display. 📋 **Source Table(s):** `flight, employee`",
    "taskRu": "`flight f JOIN employee c ON c.emp_id = f.captain_id` через `f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01'` рейсы для `c.first_name || ' ' || c.last_name AS captain`, `COUNT(*) AS flights`, `ROUND(AVG(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60), 1) AS avg_delay_min` столбцы `HAVING COUNT(*) >= 10` с `avg_delay_min DESC` вывести. 📋 **Исходные таблицы:** `flight, employee`",
    "hintEn": "`AVG(EXTRACT(EPOCH FROM (...)) / 60)`.",
    "hintRu": "`AVG(EXTRACT(EPOCH FROM (...)) / 60)`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`SUM(salary + COALESCE(bonus, 0))`.",
    "titleEn": "total total pay (salary + COALESCE(bonus, 0)) Agregatsiyasi",
    "titleRu": "итого выплата (salary + COALESCE(bonus, 0)) Agregatsiyasi",
    "taskEn": "from `employee` `base_airport`, `COUNT(*) AS staff`, `SUM(salary + COALESCE(bonus, 0)) AS total_comp`, `ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp` columns `HAVING SUM(salary + COALESCE(bonus, 0)) > 400000` with `total_comp DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "из `employee` `base_airport`, `COUNT(*) AS staff`, `SUM(salary + COALESCE(bonus, 0)) AS total_comp`, `ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp` столбцы `HAVING SUM(salary + COALESCE(bonus, 0)) > 400000` с `total_comp DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`SUM(salary + COALESCE(bonus, 0))`.",
    "hintRu": "`SUM(salary + COALESCE(bonus, 0))`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`SUM(CASE WHEN ... THEN 1 ELSE 0 END)`.",
    "titleEn": "condition Agregatsiya: SUM(CASE WHEN ...)",
    "titleRu": "условие Agregatsiya: SUM(CASE WHEN ...)",
    "taskEn": "from `employee` `base_airport`, `COUNT(*) AS staff`, `SUM(CASE WHEN bonus IS NULL THEN 1 ELSE 0 END) AS no_bonus_cnt`, `SUM(CASE WHEN bonus = 0 THEN 1 ELSE 0 END) AS zero_bonus_cnt`, `SUM(CASE WHEN bonus > 0 THEN 1 ELSE 0 END) AS paid_bonus_cnt` columns `base_airport` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "из `employee` `base_airport`, `COUNT(*) AS staff`, `SUM(CASE WHEN bonus IS NULL THEN 1 ELSE 0 END) AS no_bonus_cnt`, `SUM(CASE WHEN bonus = 0 THEN 1 ELSE 0 END) AS zero_bonus_cnt`, `SUM(CASE WHEN bonus > 0 THEN 1 ELSE 0 END) AS paid_bonus_cnt` столбцы `base_airport` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`SUM(CASE WHEN ... THEN 1 ELSE 0 END)`.",
    "hintRu": "`SUM(CASE WHEN ... THEN 1 ELSE 0 END)`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "Ikkita `EXTRACT` ifodasini `GROUP BY` ga qo'ying.",
    "titleEn": "month by bookings and cancelled Qilishlar (booking)",
    "titleRu": "месяц по бронирования и отменён Qilishlar (booking)",
    "taskEn": "`status = 'CONFIRMED'` bookings for `EXTRACT(YEAR FROM booked_at) AS b_year`, `EXTRACT(MONTH FROM booked_at) AS b_month`, `COUNT(*) AS cnt`, `SUM(total_amount) AS rev` columns `GROUP BY EXTRACT(YEAR FROM booked_at), EXTRACT(MONTH FROM booked_at) HAVING COUNT(*) >= 5` with `b_year, b_month` display. 📋 **Source Table(s):** `booking`",
    "taskRu": "`status = 'CONFIRMED'` бронирования для `EXTRACT(YEAR FROM booked_at) AS b_year`, `EXTRACT(MONTH FROM booked_at) AS b_month`, `COUNT(*) AS cnt`, `SUM(total_amount) AS rev` столбцы `GROUP BY EXTRACT(YEAR FROM booked_at), EXTRACT(MONTH FROM booked_at) HAVING COUNT(*) >= 5` с `b_year, b_month` вывести. 📋 **Исходные таблицы:** `booking`",
    "hintEn": "two `EXTRACT` ifodasini to `GROUP BY` place / put.",
    "hintRu": "два `EXTRACT` ifodasini к `GROUP BY` поставьте.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY country_code HAVING COUNT(*) >= 5`.",
    "titleEn": "passengers countries by average age (2026 - EXTRACT YEAR)",
    "titleRu": "пассажиры страны по среднее возраст (2026 - EXTRACT YEAR)",
    "taskEn": "from `passenger` `country_code`, `COUNT(*) AS pax`, `ROUND(AVG(2026 - EXTRACT(YEAR FROM date_of_birth)), 1) AS avg_age`, `MAX(2026 - EXTRACT(YEAR FROM date_of_birth)) - MIN(2026 - EXTRACT(YEAR FROM date_of_birth)) AS age_spread` columns `HAVING COUNT(*) >= 5` with `pax DESC` display. 📋 **Source Table(s):** `passenger`",
    "taskRu": "из `passenger` `country_code`, `COUNT(*) AS pax`, `ROUND(AVG(2026 - EXTRACT(YEAR FROM date_of_birth)), 1) AS avg_age`, `MAX(2026 - EXTRACT(YEAR FROM date_of_birth)) - MIN(2026 - EXTRACT(YEAR FROM date_of_birth)) AS age_spread` столбцы `HAVING COUNT(*) >= 5` с `pax DESC` вывести. 📋 **Исходные таблицы:** `passenger`",
    "hintEn": "`GROUP BY country_code HAVING COUNT(*) >= 5`.",
    "hintRu": "`GROUP BY country_code HAVING COUNT(*) >= 5`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`HAVING SUM(m.cost) > 200000`.",
    "titleEn": "aircraft by AOG cost sum > 100,000",
    "titleRu": "самолёты по AOG расходы сумма > 100,000",
    "taskEn": "`maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id` using `a.registration`, `COUNT(*) AS events`, `COUNT(m.engineer_id) AS internal_cnt`, `SUM(m.cost) AS total_cost`, `MAX(m.cost) - MIN(m.cost) AS cost_spread` columns `HAVING SUM(m.cost) > 200000` with `total_cost DESC` display. 📋 **Source Table(s):** `maintenance_event, aircraft`",
    "taskRu": "`maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id` через `a.registration`, `COUNT(*) AS events`, `COUNT(m.engineer_id) AS internal_cnt`, `SUM(m.cost) AS total_cost`, `MAX(m.cost) - MIN(m.cost) AS cost_spread` столбцы `HAVING SUM(m.cost) > 200000` с `total_cost DESC` вывести. 📋 **Исходные таблицы:** `maintenance_event, aircraft`",
    "hintEn": "`HAVING SUM(m.cost) > 200000`.",
    "hintRu": "`HAVING SUM(m.cost) > 200000`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`WHERE is_international = TRUE ... HAVING COUNT(*) > 15`.",
    "titleEn": "routes by average price vs distance (route)",
    "titleRu": "маршруты по среднее цена vs дистанция (route)",
    "taskEn": "`is_international = TRUE` routes for `origin_code`, `COUNT(*) AS intl_routes`, `SUM(base_fare) AS sum_fares`, `ROUND(AVG(base_fare), 2) AS avg_fare`, `MAX(base_fare) - MIN(base_fare) AS fare_spread` columns `HAVING COUNT(*) > 15` with `avg_fare DESC` display. 📋 **Source Table(s):** `route`",
    "taskRu": "`is_international = TRUE` маршруты для `origin_code`, `COUNT(*) AS intl_routes`, `SUM(base_fare) AS sum_fares`, `ROUND(AVG(base_fare), 2) AS avg_fare`, `MAX(base_fare) - MIN(base_fare) AS fare_spread` столбцы `HAVING COUNT(*) > 15` с `avg_fare DESC` вывести. 📋 **Исходные таблицы:** `route`",
    "hintEn": "`WHERE is_international = TRUE ... HAVING COUNT(*) > 15`.",
    "hintRu": "`WHERE is_international = TRUE ... HAVING COUNT(*) > 15`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`WHERE` sana oralig'i + `GROUP BY EXTRACT(YEAR FROM hire_date)`.",
    "titleEn": "2010–2020 year range Yollanganlar annual statistics",
    "titleRu": "2010–2020 год диапазон Yollanganlar годовой статистика",
    "taskEn": "`hire_date >= DATE '2010-01-01' AND hire_date < DATE '2021-01-01'` employees for `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus`, `ROUND(AVG(salary), 2) AS avg_salary` columns `HAVING COUNT(*) >= 3` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`hire_date >= DATE '2010-01-01' AND hire_date < DATE '2021-01-01'` сотрудники для `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus`, `ROUND(AVG(salary), 2) AS avg_salary` столбцы `HAVING COUNT(*) >= 3` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE` count range + `GROUP BY EXTRACT(YEAR FROM hire_date)`.",
    "hintRu": "`WHERE` посчитать диапазон + `GROUP BY EXTRACT(YEAR FROM hire_date)`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`JOIN` + `GROUP BY a.type_code HAVING COUNT(*) >= 10`.",
    "titleEn": "tickets price: aircraft type breakdown (ticket -> flight -> aircraft)",
    "titleRu": "билеты цена: самолёты тип разрез (ticket -> flight -> aircraft)",
    "taskEn": "`ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id` using `a.type_code`, `COUNT(*) AS t_cnt`, `COUNT(t.baggage_kg) AS bag_cnt`, `ROUND(AVG(t.price), 2) AS avg_price`, `MAX(t.price) - MIN(t.price) AS price_spread` columns `HAVING COUNT(*) >= 10` with `avg_price DESC` display. 📋 **Source Table(s):** `ticket, flight, aircraft`",
    "taskRu": "`ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id` через `a.type_code`, `COUNT(*) AS t_cnt`, `COUNT(t.baggage_kg) AS bag_cnt`, `ROUND(AVG(t.price), 2) AS avg_price`, `MAX(t.price) - MIN(t.price) AS price_spread` столбцы `HAVING COUNT(*) >= 10` с `avg_price DESC` вывести. 📋 **Исходные таблицы:** `ticket, flight, aircraft`",
    "hintEn": "`JOIN` + `GROUP BY a.type_code HAVING COUNT(*) >= 10`.",
    "hintRu": "`JOIN` + `GROUP BY a.type_code HAVING COUNT(*) >= 10`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "Range JOIN + Mock Q6 agregatlari.",
    "titleEn": "Salary Band by full HR statistics",
    "titleRu": "Salary Band по полный HR статистика",
    "taskEn": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` using `sb.band_name`, `COUNT(*) AS staff`, `COUNT(e.bonus) AS on_bonus_scheme`, `SUM(e.salary) AS total_sal`, `ROUND(AVG(e.salary), 2) AS avg_sal`, `MAX(e.hire_date) AS newest_hire` columns `HAVING COUNT(*) >= 5` with `avg_sal DESC` display. 📋 **Source Table(s):** `employee, salary_band`",
    "taskRu": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` через `sb.band_name`, `COUNT(*) AS staff`, `COUNT(e.bonus) AS on_bonus_scheme`, `SUM(e.salary) AS total_sal`, `ROUND(AVG(e.salary), 2) AS avg_sal`, `MAX(e.hire_date) AS newest_hire` столбцы `HAVING COUNT(*) >= 5` с `avg_sal DESC` вывести. 📋 **Исходные таблицы:** `employee, salary_band`",
    "hintEn": "Range JOIN + Mock Q6 agregatlari.",
    "hintRu": "Range JOIN + Mock Q6 agregatlari.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY EXTRACT(MONTH FROM hire_date) HAVING COUNT(*) >= 3`.",
    "titleEn": "to work included month by statistics (EXTRACT MONTH)",
    "titleRu": "на работу входить месяц по статистика (EXTRACT MONTH)",
    "taskEn": "from `employee` `EXTRACT(MONTH FROM hire_date) AS hire_month`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(salary) - MIN(salary) AS salary_spread` columns `HAVING COUNT(*) >= 3` with `hire_month` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "из `employee` `EXTRACT(MONTH FROM hire_date) AS hire_month`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(salary) - MIN(salary) AS salary_spread` столбцы `HAVING COUNT(*) >= 3` с `hire_month` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`GROUP BY EXTRACT(MONTH FROM hire_date) HAVING COUNT(*) >= 3`.",
    "hintRu": "`GROUP BY EXTRACT(MONTH FROM hire_date) HAVING COUNT(*) >= 3`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "Self-join + `HAVING COUNT(*) >= 3`.",
    "titleEn": "managers team by salary statistics",
    "titleRu": "менеджеры команда по зарплата статистика",
    "taskEn": "`employee e JOIN employee m ON m.emp_id = e.manager_id` using `m.last_name AS manager`, `COUNT(*) AS team_cnt`, `COUNT(e.bonus) AS on_bonus`, `SUM(e.salary) AS total_sal`, `ROUND(AVG(e.salary), 2) AS avg_sal`, `MAX(e.salary) - MIN(e.salary) AS spread` columns `HAVING COUNT(*) >= 3` with `avg_sal DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee e JOIN employee m ON m.emp_id = e.manager_id` через `m.last_name AS manager`, `COUNT(*) AS team_cnt`, `COUNT(e.bonus) AS on_bonus`, `SUM(e.salary) AS total_sal`, `ROUND(AVG(e.salary), 2) AS avg_sal`, `MAX(e.salary) - MIN(e.salary) AS spread` столбцы `HAVING COUNT(*) >= 3` с `avg_sal DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "Self-join + `HAVING COUNT(*) >= 3`.",
    "hintRu": "Self-join + `HAVING COUNT(*) >= 3`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "7 ta ustunni aniq Mock Q6 tartibida yozing.",
    "titleEn": "Mock Q6 Prep #1: at least 3 employees and AVG > 40,000",
    "titleRu": "Mock Q6 Подготовка #1: не менее 3 сотрудники и AVG > 40,000",
    "taskEn": "each hired year for `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` columns `HAVING COUNT(*) >= 3 AND AVG(salary) > 40000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "для каждого нанят год для `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` столбцы `HAVING COUNT(*) >= 3 AND AVG(salary) > 40000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "7 ta columns exact Mock Q6 order write.",
    "hintRu": "7 ta столбцы точный Mock Q6 порядок написать.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000`.",
    "titleEn": "Mock Q6 Prep #2: base breakdown 7 ta columns report",
    "titleRu": "Mock Q6 Подготовка #2: база разрез 7 ta столбцы отчёт",
    "taskEn": "from `employee` `base_airport`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` columns `HAVING COUNT(*) >= 5 AND AVG(salary) > 50000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "из `employee` `base_airport`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` столбцы `HAVING COUNT(*) >= 5 AND AVG(salary) > 50000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000`.",
    "hintRu": "`GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`WHERE job_title <> 'CEO'` ni `GROUP BY` dan oldin qo'ying.",
    "titleEn": "Mock Q6 Prep #3: CEO you annual statistics",
    "titleRu": "Mock Q6 Подготовка #3: CEO вы годовой статистика",
    "taskEn": "`job_title <> 'CEO'` employees `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` columns `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title <> 'CEO'` сотрудники `EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` столбцы `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE job_title <> 'CEO'` from `GROUP BY` before place / put.",
    "hintRu": "`WHERE job_title <> 'CEO'` из `GROUP BY` до поставьте.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`WHERE hire_date >= DATE '2012-01-01'`.",
    "titleEn": "Mock Q6 Prep #4: since 2012 next year for",
    "titleRu": "Mock Q6 Подготовка #4: с 2012 г. следующий год для",
    "taskEn": "`hire_date >= DATE '2012-01-01'` condition Mock Q6 of all 7 ta column `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`hire_date >= DATE '2012-01-01'` условие Mock Q6 все 7 ta столбец `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE hire_date >= DATE '2012-01-01'`.",
    "hintRu": "`WHERE hire_date >= DATE '2012-01-01'`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000`.",
    "titleEn": "Mock Q6 Prep #5: at least 2 Ta bonus present year (HAVING COUNT(bonus))",
    "titleRu": "Mock Q6 Подготовка #5: не менее 2 Ta бонус есть год (HAVING COUNT(bonus))",
    "taskEn": "each hired year for Mock Q6 of 7 ta column `HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "для каждого нанят год для Mock Q6 7 ta столбец `HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000`.",
    "hintRu": "`HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`HAVING MAX(salary) - MIN(salary) > 50000`.",
    "titleEn": "Mock Q6 Prep #6: salary difference 50,000+ with / matching year",
    "titleRu": "Mock Q6 Подготовка #6: зарплата различие 50,000+ с год",
    "taskEn": "each hired year for Mock Q6 of 7 ta column `HAVING MAX(salary) - MIN(salary) > 50000` condition with `salary_spread DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "для каждого нанят год для Mock Q6 7 ta столбец `HAVING MAX(salary) - MIN(salary) > 50000` условие с `salary_spread DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`HAVING MAX(salary) - MIN(salary) > 50000`.",
    "hintRu": "`HAVING MAX(salary) - MIN(salary) > 50000`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`COALESCE(bonus, 0)` ni `SUM`, `AVG`, `MIN`, `MAX` ichida qo'llang.",
    "titleEn": "Mock Q6 Prep #7: total total pay by annual grouping",
    "titleRu": "Mock Q6 Подготовка #7: итого выплата по годовой группировка",
    "taskEn": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary + COALESCE(bonus, 0)) AS total_comp`, `ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp`, `MAX(hire_date) AS newest_recruit`, `MAX(salary + COALESCE(bonus, 0)) - MIN(salary + COALESCE(bonus, 0)) AS comp_spread` columns `HAVING COUNT(*) > 3 AND AVG(salary + COALESCE(bonus, 0)) > 50000` with `avg_comp DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary + COALESCE(bonus, 0)) AS total_comp`, `ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp`, `MAX(hire_date) AS newest_recruit`, `MAX(salary + COALESCE(bonus, 0)) - MIN(salary + COALESCE(bonus, 0)) AS comp_spread` столбцы `HAVING COUNT(*) > 3 AND AVG(salary + COALESCE(bonus, 0)) > 50000` с `avg_comp DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`COALESCE(bonus, 0)` `SUM`, `AVG`, `MIN`, `MAX` inside apply.",
    "hintRu": "`COALESCE(bonus, 0)` `SUM`, `AVG`, `MIN`, `MAX` внутри применить.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "Mock Q6 agregatlarini `maintenance_event` ga qo'llang.",
    "titleEn": "Mock Q6 Prep #8: technical service type by 7-Ustunli report",
    "titleRu": "Mock Q6 Подготовка #8: технический обслуживание тип по 7-Ustunli отчёт",
    "taskEn": "`EXTRACT(MONTH FROM event_date) AS ev_month`, `COUNT(*) AS events`, `COUNT(engineer_id) AS internal_cnt`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost`, `MAX(event_date) AS latest_ev`, `MAX(cost) - MIN(cost) AS cost_spread` columns `HAVING COUNT(*) >= 18 AND AVG(cost) > 25000` with `avg_cost DESC` display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`EXTRACT(MONTH FROM event_date) AS ev_month`, `COUNT(*) AS events`, `COUNT(engineer_id) AS internal_cnt`, `SUM(cost) AS total_cost`, `ROUND(AVG(cost), 2) AS avg_cost`, `MAX(event_date) AS latest_ev`, `MAX(cost) - MIN(cost) AS cost_spread` столбцы `HAVING COUNT(*) >= 18 AND AVG(cost) > 25000` с `avg_cost DESC` вывести. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "Mock Q6 agregatlarini to `maintenance_event` apply.",
    "hintRu": "Mock Q6 agregatlarini к `maintenance_event` применить.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`MIN(hire_date)` ni qo'shing.",
    "titleEn": "Mock Q6 Prep #9: annual Yollashda most old and most new count (MIN & MAX)",
    "titleRu": "Mock Q6 Подготовка #9: годовой Yollashda самый старый и самый новый посчитать (MIN & MAX)",
    "taskEn": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MIN(hire_date) AS earliest_recruit`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` columns `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MIN(hire_date) AS earliest_recruit`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` столбцы `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`MIN(hire_date)` add.",
    "hintRu": "`MIN(hire_date)` добавить.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`ROUND(AVG(COALESCE(bonus, 0)), 2)` yozing.",
    "titleEn": "Mock Q6 Prep #10: Bonus percent average (AVG) with",
    "titleRu": "Mock Q6 Подготовка #10: Bonus процент среднее (AVG) с",
    "taskEn": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `ROUND(AVG(COALESCE(bonus, 0)), 2) AS avg_bonus`, `ROUND(AVG(salary), 2) AS avg_salary` columns `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `ROUND(AVG(COALESCE(bonus, 0)), 2) AS avg_bonus`, `ROUND(AVG(salary), 2) AS avg_salary` столбцы `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ROUND(AVG(COALESCE(bonus, 0)), 2)` write.",
    "hintRu": "`ROUND(AVG(COALESCE(bonus, 0)), 2)` написать.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`WHERE base_airport IN ('LHR', 'MAN')` qo'shing.",
    "titleEn": "Mock Q6 Prep #11: LHR vs MAN annual hired comparison",
    "titleRu": "Mock Q6 Подготовка #11: LHR vs MAN годовой нанят сравнение",
    "taskEn": "`WHERE base_airport IN ('LHR', 'MAN')` condition Mock Q6 of 7 ta column `HAVING COUNT(*) >= 3 AND AVG(salary) > 45000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`WHERE base_airport IN ('LHR', 'MAN')` условие Mock Q6 7 ta столбец `HAVING COUNT(*) >= 3 AND AVG(salary) > 45000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE base_airport IN ('LHR', 'MAN')` add.",
    "hintRu": "`WHERE base_airport IN ('LHR', 'MAN')` добавить.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY job_title`.",
    "titleEn": "Mock Q6 Prep #12: job roles breakdown Mock Q6 Metrikalari",
    "titleRu": "Mock Q6 Подготовка #12: должности разрез Mock Q6 Metrikalari",
    "taskEn": "`job_title`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` columns `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` столбцы `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`GROUP BY job_title`.",
    "hintRu": "`GROUP BY job_title`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`HAVING ... AND AVG(salary) BETWEEN 25000 AND 70000`.",
    "titleEn": "Mock Q6 Prep #13: lower / low salary (> 25,000) group display",
    "titleRu": "Mock Q6 Подготовка #13: ниже зарплата (> 25,000) группа вывести",
    "taskEn": "each year for Mock Q6 of 7 ta column `HAVING COUNT(*) >= 3 AND AVG(salary) BETWEEN 25000 AND 70000` condition with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "для каждого год для Mock Q6 7 ta столбец `HAVING COUNT(*) >= 3 AND AVG(salary) BETWEEN 25000 AND 70000` условие с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`HAVING ... AND AVG(salary) BETWEEN 25000 AND 70000`.",
    "hintRu": "`HAVING ... AND AVG(salary) BETWEEN 25000 AND 70000`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`COUNT(*) - COUNT(bonus) AS not_on_scheme`.",
    "titleEn": "Mock Q6 Prep #14: year inside O'rindiq/Bonus absent count",
    "titleRu": "Mock Q6 Подготовка #14: год внутри O'rindiq/Bonus нет количество",
    "taskEn": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `COUNT(*) - COUNT(bonus) AS not_on_scheme`, `ROUND(AVG(salary), 2) AS avg_salary` columns `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `COUNT(*) - COUNT(bonus) AS not_on_scheme`, `ROUND(AVG(salary), 2) AS avg_salary` столбцы `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`COUNT(*) - COUNT(bonus) AS not_on_scheme`.",
    "hintRu": "`COUNT(*) - COUNT(bonus) AS not_on_scheme`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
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
    "explanation": "`GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC`.",
    "titleEn": "Mock Q6 final Boss #15: official Mock Q6 Rehearsal",
    "titleRu": "Mock Q6 итоговый Boss #15: официальный Mock Q6 Rehearsal",
    "taskEn": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` columns `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` condition with `avg_salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`EXTRACT(YEAR FROM hire_date) AS hire_year`, `COUNT(*) AS staff`, `COUNT(bonus) AS on_bonus_scheme`, `SUM(salary) AS total_salary`, `ROUND(AVG(salary), 2) AS avg_salary`, `MAX(hire_date) AS newest_recruit`, `MAX(salary) - MIN(salary) AS salary_spread` столбцы `HAVING COUNT(*) > 3 AND AVG(salary) > 45000` условие с `avg_salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC`.",
    "hintRu": "`GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC`.",
    "difficultyEn": "Sector 6 • Medium",
    "difficultyRu": "Сектор 6 • Средний"
  }
];
  root.QUESTIONS_S6 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
