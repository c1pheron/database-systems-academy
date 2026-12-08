/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 6 (251–300)
 * Trilingual (UZ / RU / EN) • Spoiler-Free Tasks & Explicit Sort Requirements
 */
(function (root) {
  const list = [
  {
    "id": 251,
    "sector": 6,
    "difficulty": "Sektor 6 • Oson",
    "source": "Mock Q6 Prep • W5–W6 Aggregation & HAVING",
    "title": "Umumiy Xodimlar Soni Bonusi Borlar Soni",
    "story": "Mock Q6 ning eng muhim qoidasi: `COUNT(*)` barcha qatorlarni, `COUNT(bonus)` esa faqat `NULL` bo'lmagan (0.00 ham sanaladi!) qatorlarni sanaydi.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: jami yozuvlar soni (`total_staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`).\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: jami yozuvlar soni (`total_staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`).\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`COUNT(*)`, `COUNT(bonus)` farqini ko'ring.",
    "titleEn": "overall employees count bonus present count",
    "titleRu": "общий сотрудники количество бонус есть количество",
    "taskEn": "From `employee`, output: total row count (`total_staff`), count of non-NULL `bonus` (`on_bonus_scheme`).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: общее число строк (`total_staff`), число непустых `bonus` (`on_bonus_scheme`).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: (`salary`) yig'indisi (`total_sal`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_sal`), eng kichik (`salary`) (`min_sal`), eng katta (`salary`) (`max_sal`).\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: (`salary`) yig'indisi (`total_sal`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_sal`), eng kichik (`salary`) (`min_sal`), eng katta (`salary`) (`max_sal`).\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ROUND(AVG(salary), 2)` orqali o'rtacha maoshni 2 o'nlikda chiqaring.",
    "titleEn": "company salary Fondi: SUM, AVG, MIN, MAX",
    "titleRu": "компания зарплата Fondi: SUM, AVG, MIN, MAX",
    "taskEn": "From `employee`, output: sum of (`salary`) (`total_sal`), average `salary` (rounded to 2 decimals) (`avg_sal`), minimum (`salary`) (`min_sal`), maximum (`salary`) (`max_sal`).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: сумма (`salary`) (`total_sal`), среднее (`salary`) (округлено до 2 знака) (`avg_sal`), минимальное (`salary`) (`min_sal`), максимальное (`salary`) (`max_sal`).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Eng Yuqori va Eng Past Maosh Farqi",
    "story": "Mock Q6 da so'raladigan ko'rsatkich: `MAX(salary) - MIN(salary)`.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `base_airport` bo'yicha guruhlang. Natijani `salary_spread` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `base_airport` bo'yicha guruhlang. Natijani `salary_spread` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`GROUP BY base_airport` va `MAX(salary) - MIN(salary)` yozing.",
    "titleEn": "most higher above and most low salary difference",
    "titleRu": "самый выше и самый ниже зарплата различие",
    "taskEn": "From `employee`, output: `base_airport`, total row count (`staff`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Group rows by `base_airport`. Sort results by `salary_spread` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, общее число строк (`staff`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Сгруппируйте строки по `base_airport`. Отсортируйте результат по `salary_spread` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, jami yozuvlar soni (`staff`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Qatorlarni `job_title` bo'yicha guruhlang. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, jami yozuvlar soni (`staff`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Qatorlarni `job_title` bo'yicha guruhlang. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`GROUP BY job_title ORDER BY avg_salary DESC`.",
    "titleEn": "job roles by employees and average salary",
    "titleRu": "должности по сотрудники и среднее зарплата",
    "taskEn": "From `employee`, output: `job_title`, total row count (`staff`), average `salary` (rounded to 2 decimals) (`avg_salary`). Group rows by `job_title`. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `job_title`, общее число строк (`staff`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`). Сгруппируйте строки по `job_title`. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `home_base`, jami yozuvlar soni (`ac_count`), eng kichik (`delivery_date`) (`oldest_del`), eng katta (`delivery_date`) (`newest_del`). Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Qatorlarni `home_base` bo'yicha guruhlang. Natijani `ac_count` bo'yicha kamayish, teng bo'lsa `home_base` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `home_base`, jami yozuvlar soni (`ac_count`), eng kichik (`delivery_date`) (`oldest_del`), eng katta (`delivery_date`) (`newest_del`). Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Qatorlarni `home_base` bo'yicha guruhlang. Natijani `ac_count` bo'yicha kamayish, teng bo'lsa `home_base` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`WHERE home_base IS NOT NULL` `GROUP BY` dan oldin yoziladi.",
    "titleEn": "aircraft base by fleet distribution",
    "titleRu": "самолёты база по флот распределение",
    "taskEn": "From `aircraft`, output: `home_base`, total row count (`ac_count`), minimum (`delivery_date`) (`oldest_del`), maximum (`delivery_date`) (`newest_del`). Filter conditions: `home_base` is filled in (not empty). Group rows by `home_base`. Sort results by `ac_count` (descending), then `home_base` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `home_base`, общее число строк (`ac_count`), минимальное (`delivery_date`) (`oldest_del`), максимальное (`delivery_date`) (`newest_del`). Условия отбора: `home_base` заполнено (не пустое). Сгруппируйте строки по `home_base`. Отсортируйте результат по `ac_count` (по убыванию), затем по `home_base` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_type`, jami yozuvlar soni (`events`), `engineer_id` bo'sh bo'lmaganlar soni (`internal_done`), (`cost`) yig'indisi (`total_cost`), `cost` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_cost`). Qatorlarni `event_type` bo'yicha guruhlang. Natijani `total_cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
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
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_type`, jami yozuvlar soni (`events`), `engineer_id` bo'sh bo'lmaganlar soni (`internal_done`), (`cost`) yig'indisi (`total_cost`), `cost` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_cost`). Qatorlarni `event_type` bo'yicha guruhlang. Natijani `total_cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`COUNT(engineer_id)` pudratchilarni (`NULL`) hisoblamaydi.",
    "titleEn": "technical service type by cost (maintenance_event)",
    "titleRu": "технический обслуживание тип по расходы (maintenance_event)",
    "taskEn": "From `maintenance_event`, output: `event_type`, total row count (`events`), count of non-NULL `engineer_id` (`internal_done`), sum of (`cost`) (`total_cost`), average `cost` (rounded to 2 decimals) (`avg_cost`). Group rows by `event_type`. Sort results by `total_cost` (descending).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_type`, общее число строк (`events`), число непустых `engineer_id` (`internal_done`), сумма (`cost`) (`total_cost`), среднее (`cost`) (округлено до 2 знака) (`avg_cost`). Сгруппируйте строки по `event_type`. Отсортируйте результат по `total_cost` (по убыванию).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `channel`, jami yozuvlar soni (`bookings`), (`total_amount`) yig'indisi (`revenue`), `total_amount` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_ticket`). Shart(lar): `status` qiymati 'CONFIRMED' ga teng. Qatorlarni `channel` bo'yicha guruhlang. Natijani `revenue` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT channel, COUNT(*) AS bookings, SUM(total_amount) AS revenue, ROUND(AVG(total_amount), 2) AS avg_ticket FROM booking WHERE status = 'CONFIRMED' GROUP BY channel ORDER BY revenue DESC",
    "hint": "`WHERE status = 'CONFIRMED' GROUP BY channel`.",
    "tags": [
      "GROUP_BY",
      "BOOKING"
    ],
    "solutions": [
      "SELECT channel, COUNT(*) AS bookings, SUM(total_amount) AS revenue, ROUND(AVG(total_amount), 2) AS avg_ticket FROM booking WHERE status = 'CONFIRMED' GROUP BY channel ORDER BY revenue DESC"
    ],
    "task": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `channel`, jami yozuvlar soni (`bookings`), (`total_amount`) yig'indisi (`revenue`), `total_amount` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_ticket`). Shart(lar): `status` qiymati 'CONFIRMED' ga teng. Qatorlarni `channel` bo'yicha guruhlang. Natijani `revenue` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "`WHERE status = 'CONFIRMED' GROUP BY channel`.",
    "titleEn": "bookings Kanallari by Daromad (booking)",
    "titleRu": "бронирования Kanallari по Daromad (booking)",
    "taskEn": "From `booking`, output: `channel`, total row count (`bookings`), sum of (`total_amount`) (`revenue`), average `total_amount` (rounded to 2 decimals) (`avg_ticket`). Filter conditions: `status` equals 'CONFIRMED'. Group rows by `channel`. Sort results by `revenue` (descending).\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Из `booking` выведите: `channel`, общее число строк (`bookings`), сумма (`total_amount`) (`revenue`), среднее (`total_amount`) (округлено до 2 знака) (`avg_ticket`). Условия отбора: `status` равно 'CONFIRMED'. Сгруппируйте строки по `channel`. Отсортируйте результат по `revenue` (по убыванию).\n\n📋 **Исходные таблицы:** `booking`",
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
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, jami yozuvlar soni (`routes`), `distance_km` o'rtachasi (1 o'nlik xonagacha yaxlitlab) (`avg_dist`), eng katta (`distance_km`) dan eng kichik (`distance_km`) ayirmasi (`dist_spread`). Qatorlarni `origin_code` bo'yicha guruhlang. Natijani `routes` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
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
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, jami yozuvlar soni (`routes`), `distance_km` o'rtachasi (1 o'nlik xonagacha yaxlitlab) (`avg_dist`), eng katta (`distance_km`) dan eng kichik (`distance_km`) ayirmasi (`dist_spread`). Qatorlarni `origin_code` bo'yicha guruhlang. Natijani `routes` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`GROUP BY origin_code`.",
    "titleEn": "routes hub by distance statistics",
    "titleRu": "маршруты хаб по дистанция статистика",
    "taskEn": "From `route`, output: `origin_code`, total row count (`routes`), average `distance_km` (rounded to 1 decimal) (`avg_dist`), maximum (`distance_km`) minus minimum (`distance_km`) (`dist_spread`). Group rows by `origin_code`. Sort results by `routes` (descending).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `origin_code`, общее число строк (`routes`), среднее (`distance_km`) (округлено до 1 знака) (`avg_dist`), максимальное (`distance_km`) минус минимальное (`distance_km`) (`dist_spread`). Сгруппируйте строки по `origin_code`. Отсортируйте результат по `routes` (по убыванию).\n\n📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `fare_class`, jami yozuvlar soni (`total_tickets`), `baggage_kg` bo'sh bo'lmaganlar soni (`with_baggage`), `price` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_price`). Qatorlarni `fare_class` bo'yicha guruhlang. Natijani `avg_price` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT fare_class, COUNT(*) AS total_tickets, COUNT(baggage_kg) AS with_baggage, ROUND(AVG(price), 2) AS avg_price FROM ticket GROUP BY fare_class ORDER BY avg_price DESC",
    "hint": "`COUNT(baggage_kg)` faqat yuk olgan chiptalarni sanaydi.",
    "tags": [
      "COUNT_COL",
      "TICKET"
    ],
    "solutions": [
      "SELECT fare_class, COUNT(*) AS total_tickets, COUNT(baggage_kg) AS with_baggage, ROUND(AVG(price), 2) AS avg_price FROM ticket GROUP BY fare_class ORDER BY avg_price DESC"
    ],
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `fare_class`, jami yozuvlar soni (`total_tickets`), `baggage_kg` bo'sh bo'lmaganlar soni (`with_baggage`), `price` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_price`). Qatorlarni `fare_class` bo'yicha guruhlang. Natijani `avg_price` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`COUNT(baggage_kg)` faqat yuk olgan chiptalarni sanaydi.",
    "titleEn": "tickets class by price and baggage statistics",
    "titleRu": "билеты класс по цена и багаж статистика",
    "taskEn": "From `ticket`, output: `fare_class`, total row count (`total_tickets`), count of non-NULL `baggage_kg` (`with_baggage`), average `price` (rounded to 2 decimals) (`avg_price`). Group rows by `fare_class`. Sort results by `avg_price` (descending).\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `fare_class`, общее число строк (`total_tickets`), число непустых `baggage_kg` (`with_baggage`), среднее (`price`) (округлено до 2 знака) (`avg_price`). Сгруппируйте строки по `fare_class`. Отсортируйте результат по `avg_price` (по убыванию).\n\n📋 **Исходные таблицы:** `ticket`",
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
    "title": "Mintaqalar Bo'yicha Davlatlar Soni",
    "story": "Har bir geografik mintaqada SkyLink nechta davlatga uchadi?",
    "taskUz": "`country` jadval(lar)idan quyidagi ustunlarni chiqaring: `region`, jami yozuvlar soni (`country_cnt`). Qatorlarni `region` bo'yicha guruhlang. Natijani `country_cnt` bo'yicha kamayish, teng bo'lsa `region` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country`",
    "expectedSql": "SELECT region, COUNT(*) AS country_cnt FROM country GROUP BY region ORDER BY country_cnt DESC, region",
    "hint": "`GROUP BY region ORDER BY country_cnt DESC, region`.",
    "tags": [
      "GROUP_BY",
      "COUNTRY"
    ],
    "solutions": [
      "SELECT region, COUNT(*) AS country_cnt FROM country GROUP BY region ORDER BY country_cnt DESC, region"
    ],
    "task": "`country` jadval(lar)idan quyidagi ustunlarni chiqaring: `region`, jami yozuvlar soni (`country_cnt`). Qatorlarni `region` bo'yicha guruhlang. Natijani `country_cnt` bo'yicha kamayish, teng bo'lsa `region` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country`",
    "explanation": "`GROUP BY region ORDER BY country_cnt DESC, region`.",
    "titleEn": "Mintaqalar by countries count",
    "titleRu": "Mintaqalar по страны количество",
    "taskEn": "From `country`, output: `region`, total row count (`country_cnt`). Group rows by `region`. Sort results by `country_cnt` (descending), then `region` (ascending).\n\n📋 **Source Table(s):** `country`",
    "taskRu": "Из `country` выведите: `region`, общее число строк (`country_cnt`). Сгруппируйте строки по `region`. Отсортируйте результат по `country_cnt` (по убыванию), затем по `region` (по возрастанию).\n\n📋 **Исходные таблицы:** `country`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `home_base`, jami yozuvlar soni (`total_planes`), takrorlanmas `type_code` soni (`distinct_types`). Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Qatorlarni `home_base` bo'yicha guruhlang. Natijani `distinct_types` bo'yicha kamayish, teng bo'lsa `home_base` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT home_base, COUNT(*) AS total_planes, COUNT(DISTINCT type_code) AS distinct_types FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY distinct_types DESC, home_base",
    "hint": "`COUNT(DISTINCT type_code)` unikal modellarni sanaydi.",
    "tags": [
      "COUNT_DISTINCT",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT home_base, COUNT(*) AS total_planes, COUNT(DISTINCT type_code) AS distinct_types FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY distinct_types DESC, home_base"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `home_base`, jami yozuvlar soni (`total_planes`), takrorlanmas `type_code` soni (`distinct_types`). Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Qatorlarni `home_base` bo'yicha guruhlang. Natijani `distinct_types` bo'yicha kamayish, teng bo'lsa `home_base` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`COUNT(DISTINCT type_code)` unikal modellarni sanaydi.",
    "titleEn": "COUNT(DISTINCT ...) with unique type count",
    "titleRu": "COUNT(DISTINCT ...) с уникальный тип количество",
    "taskEn": "From `aircraft`, output: `home_base`, total row count (`total_planes`), distinct count of `type_code` (`distinct_types`). Filter conditions: `home_base` is filled in (not empty). Group rows by `home_base`. Sort results by `distinct_types` (descending), then `home_base` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `home_base`, общее число строк (`total_planes`), число уникальных `type_code` (`distinct_types`). Условия отбора: `home_base` заполнено (не пустое). Сгруппируйте строки по `home_base`. Отсортируйте результат по `distinct_types` (по убыванию), затем по `home_base` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `status`, jami yozuvlar soni (`total`), `actual_departure` bo'sh bo'lmaganlar soni (`departed_cnt`), `captain_id` bo'sh bo'lmaganlar soni (`rostered_cnt`). Qatorlarni `status` bo'yicha guruhlang. Natijani `total` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "SELECT status, COUNT(*) AS total, COUNT(actual_departure) AS departed_cnt, COUNT(captain_id) AS rostered_cnt FROM flight GROUP BY status ORDER BY total DESC",
    "hint": "`COUNT(actual_departure)` va `COUNT(captain_id)` NULL larni tashlaydi.",
    "tags": [
      "COUNT_COL",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT status, COUNT(*) AS total, COUNT(actual_departure) AS departed_cnt, COUNT(captain_id) AS rostered_cnt FROM flight GROUP BY status ORDER BY total DESC"
    ],
    "task": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `status`, jami yozuvlar soni (`total`), `actual_departure` bo'sh bo'lmaganlar soni (`departed_cnt`), `captain_id` bo'sh bo'lmaganlar soni (`rostered_cnt`). Qatorlarni `status` bo'yicha guruhlang. Natijani `total` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`COUNT(actual_departure)` va `COUNT(captain_id)` NULL larni tashlaydi.",
    "titleEn": "flights Statuslari by statistics",
    "titleRu": "рейсы Statuslari по статистика",
    "taskEn": "From `flight`, output: `status`, total row count (`total`), count of non-NULL `actual_departure` (`departed_cnt`), count of non-NULL `captain_id` (`rostered_cnt`). Group rows by `status`. Sort results by `total` (descending).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Из `flight` выведите: `status`, общее число строк (`total`), число непустых `actual_departure` (`departed_cnt`), число непустых `captain_id` (`rostered_cnt`). Сгруппируйте строки по `status`. Отсортируйте результат по `total` (по убыванию).\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`crew_assignment` jadval(lar)idan quyidagi ustunlarni chiqaring: `crew_role`, jami yozuvlar soni (`assignments`), takrorlanmas `emp_id` soni (`unique_staff`). Qatorlarni `crew_role` bo'yicha guruhlang. Natijani `assignments` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `crew_assignment`",
    "expectedSql": "SELECT crew_role, COUNT(*) AS assignments, COUNT(DISTINCT emp_id) AS unique_staff FROM crew_assignment GROUP BY crew_role ORDER BY assignments DESC",
    "hint": "`COUNT(DISTINCT emp_id)`.",
    "tags": [
      "COUNT_DISTINCT",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT crew_role, COUNT(*) AS assignments, COUNT(DISTINCT emp_id) AS unique_staff FROM crew_assignment GROUP BY crew_role ORDER BY assignments DESC"
    ],
    "task": "`crew_assignment` jadval(lar)idan quyidagi ustunlarni chiqaring: `crew_role`, jami yozuvlar soni (`assignments`), takrorlanmas `emp_id` soni (`unique_staff`). Qatorlarni `crew_role` bo'yicha guruhlang. Natijani `assignments` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `crew_assignment`",
    "explanation": "`COUNT(DISTINCT emp_id)`.",
    "titleEn": "crew Rollari by distribution (crew_assignment)",
    "titleRu": "экипаж Rollari по распределение (crew_assignment)",
    "taskEn": "From `crew_assignment`, output: `crew_role`, total row count (`assignments`), distinct count of `emp_id` (`unique_staff`). Group rows by `crew_role`. Sort results by `assignments` (descending).\n\n📋 **Source Table(s):** `crew_assignment`",
    "taskRu": "Из `crew_assignment` выведите: `crew_role`, общее число строк (`assignments`), число уникальных `emp_id` (`unique_staff`). Сгруппируйте строки по `crew_role`. Отсортируйте результат по `assignments` (по убыванию).\n\n📋 **Исходные таблицы:** `crew_assignment`",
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
    "taskUz": "`job_applicant` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`applicants`), eng katta (`applied_date`) (`latest_app`). Qatorlarni `base_airport` bo'yicha guruhlang. Natijani `applicants` bo'yicha kamayish, teng bo'lsa `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS applicants, MAX(applied_date) AS latest_app FROM job_applicant GROUP BY base_airport ORDER BY applicants DESC, base_airport",
    "hint": "`MAX(applied_date)` eng oxirgi sanani beradi.",
    "tags": [
      "MAX",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS applicants, MAX(applied_date) AS latest_app FROM job_applicant GROUP BY base_airport ORDER BY applicants DESC, base_airport"
    ],
    "task": "`job_applicant` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`applicants`), eng katta (`applied_date`) (`latest_app`). Qatorlarni `base_airport` bo'yicha guruhlang. Natijani `applicants` bo'yicha kamayish, teng bo'lsa `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
    "explanation": "`MAX(applied_date)` eng oxirgi sanani beradi.",
    "titleEn": "applicants base by distribution (job_applicant)",
    "titleRu": "кандидаты база по распределение (job_applicant)",
    "taskEn": "From `job_applicant`, output: `base_airport`, total row count (`applicants`), maximum (`applied_date`) (`latest_app`). Group rows by `base_airport`. Sort results by `applicants` (descending), then `base_airport` (ascending).\n\n📋 **Source Table(s):** `job_applicant`",
    "taskRu": "Из `job_applicant` выведите: `base_airport`, общее число строк (`applicants`), максимальное (`applied_date`) (`latest_app`). Сгруппируйте строки по `base_airport`. Отсортируйте результат по `applicants` (по убыванию), затем по `base_airport` (по возрастанию).\n\n📋 **Исходные таблицы:** `job_applicant`",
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
    "taskUz": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `manufacturer`, jami yozuvlar soni (`models`), `range_km` o'rtachasi (butun songacha yaxlitlab) (`avg_range`), eng katta (`seats_business`) (`max_biz`). Qatorlarni `manufacturer` bo'yicha guruhlang. Natijani `manufacturer` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT manufacturer, COUNT(*) AS models, ROUND(AVG(range_km), 0) AS avg_range, MAX(seats_business) AS max_biz FROM aircraft_type GROUP BY manufacturer ORDER BY manufacturer",
    "hint": "`GROUP BY manufacturer`.",
    "tags": [
      "GROUP_BY",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT manufacturer, COUNT(*) AS models, ROUND(AVG(range_km), 0) AS avg_range, MAX(seats_business) AS max_biz FROM aircraft_type GROUP BY manufacturer ORDER BY manufacturer"
    ],
    "task": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `manufacturer`, jami yozuvlar soni (`models`), `range_km` o'rtachasi (butun songacha yaxlitlab) (`avg_range`), eng katta (`seats_business`) (`max_biz`). Qatorlarni `manufacturer` bo'yicha guruhlang. Natijani `manufacturer` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "explanation": "`GROUP BY manufacturer`.",
    "titleEn": "manufacturer by overall Sig'im",
    "titleRu": "производитель по общий Sig'im",
    "taskEn": "From `aircraft_type`, output: `manufacturer`, total row count (`models`), average `range_km` (rounded to whole number) (`avg_range`), maximum (`seats_business`) (`max_biz`). Group rows by `manufacturer`. Sort results by `manufacturer` (ascending).\n\n📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "Из `aircraft_type` выведите: `manufacturer`, общее число строк (`models`), среднее (`range_km`) (округлено до целого) (`avg_range`), максимальное (`seats_business`) (`max_biz`). Сгруппируйте строки по `manufacturer`. Отсортируйте результат по `manufacturer` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type`",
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
    "title": "Yillar Bo'yicha Ishga Qabul Qilish",
    "story": "Mock Q6 texnikasi: `GROUP BY` ichiga to'g'ridan-to'g'ri `EXTRACT(YEAR FROM hire_date)` ifodasini yozamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Natijani `hire_year` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Natijani `hire_year` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`GROUP BY EXTRACT(YEAR FROM hire_date)` yozing.",
    "titleEn": "year by to work accepted do make",
    "titleRu": "год по на работу принят сделайте",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`). Group rows by year of `hire_date`. Sort results by `hire_year` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`). Сгруппируйте строки по год из `hire_date`. Отсортируйте результат по `hire_year` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Bilan Guruhlarni Filtrlash: 3 Tadan Ko'p Xodim",
    "story": "Faqat kamida 4 kishi (`COUNT(*) > 3`) yollangan yillarni ajratib olamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta bo'lgan guruhlarni qoldiring. Natijani `hire_year` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta bo'lgan guruhlarni qoldiring. Natijani `hire_year` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Guruh agregati sharti `HAVING` da yoziladi, `WHERE` da emas!",
    "titleEn": "with group filter: 3 Tadan many employees",
    "titleRu": "с группа фильтр: 3 Tadan много сотрудники",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), average `salary` (rounded to 2 decimals) (`avg_salary`). Group rows by year of `hire_date`. Keep only groups where total row count is greater than 3. Sort results by `hire_year` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше 3. Отсортируйте результат по `hire_year` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "WHERE va Farqi: Avval Filtr, Keyin Guruh!",
    "story": "`CEO` ni guruhlashdan OLDIN (`WHERE`), so'ng kamida 2 kishilik bazalarni `HAVING` bilan ajrating.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_sal`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas. Qatorlarni `base_airport` bo'yicha guruhlang. Faqat o'rtacha (`salary`) qiymati 55000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_sal` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS staff, ROUND(AVG(salary), 2) AS avg_sal FROM employee WHERE job_title <> 'CEO' GROUP BY base_airport HAVING AVG(salary) > 55000 ORDER BY avg_sal DESC",
    "hint": "`WHERE` qatorlarni, `HAVING` esa guruhlarni filtrlaydi.",
    "tags": [
      "WHERE_VS_HAVING",
      "W5"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS staff, ROUND(AVG(salary), 2) AS avg_sal FROM employee WHERE job_title <> 'CEO' GROUP BY base_airport HAVING AVG(salary) > 55000 ORDER BY avg_sal DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_sal`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas. Qatorlarni `base_airport` bo'yicha guruhlang. Faqat o'rtacha (`salary`) qiymati 55000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_sal` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE` qatorlarni, `HAVING` esa guruhlarni filtrlaydi.",
    "titleEn": "WHERE and difference: first filter, after group!",
    "titleRu": "WHERE и различие: сначала фильтр, после группа!",
    "taskEn": "From `employee`, output: `base_airport`, total row count (`staff`), average `salary` (rounded to 2 decimals) (`avg_sal`). Filter conditions: `job_title` is not equal to 'CEO'. Group rows by `base_airport`. Keep only groups where average (`salary`) is greater than 55000. Sort results by `avg_sal` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, общее число строк (`staff`), среднее (`salary`) (округлено до 2 знака) (`avg_sal`). Условия отбора: `job_title` не равно 'CEO'. Сгруппируйте строки по `base_airport`. Оставьте только группы, где среднее (`salary`) больше 55000. Отсортируйте результат по `avg_sal` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "2 ta Shartli",
    "story": "Mock Q6 kabi `HAVING COUNT(*) >= 3 AND AVG(salary) > 50000` shartini `job_title` bo'yicha qo'llang.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, jami yozuvlar soni (`staff`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Qatorlarni `job_title` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng; o'rtacha (`salary`) qiymati 50000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, COUNT(*) AS staff, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY job_title HAVING COUNT(*) >= 3 AND AVG(salary) > 50000 ORDER BY avg_salary DESC",
    "hint": "`HAVING COUNT(*) >= 3 AND AVG(salary) > 50000`.",
    "tags": [
      "HAVING_MULTI",
      "MOCK_Q6"
    ],
    "solutions": [
      "SELECT job_title, COUNT(*) AS staff, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY job_title HAVING COUNT(*) >= 3 AND AVG(salary) > 50000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, jami yozuvlar soni (`staff`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Qatorlarni `job_title` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng; o'rtacha (`salary`) qiymati 50000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`HAVING COUNT(*) >= 3 AND AVG(salary) > 50000`.",
    "titleEn": "Employees: Grouped Summary & Metrics (#269)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#269)",
    "taskEn": "From `employee`, output: `job_title`, total row count (`staff`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`). Group rows by `job_title`. Keep only groups where total row count is greater than or equal to 3; average (`salary`) is greater than 50000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `job_title`, общее число строк (`staff`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`). Сгруппируйте строки по `job_title`. Оставьте только группы, где общее число строк больше или равно 3; среднее (`salary`) больше 50000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Oylar Bo'yicha Texnik Xizmatlar",
    "story": "20 tadan ko'p texnik xizmat bajarilgan oylarni topamiz.",
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_date` dan oy raqami (`ev_month`), jami yozuvlar soni (`events`), (`cost`) yig'indisi (`total_cost`), `cost` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_cost`). Qatorlarni `event_date` dan oy raqami bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 20 dan katta bo'lgan guruhlarni qoldiring. Natijani `ev_month` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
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
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_date` dan oy raqami (`ev_month`), jami yozuvlar soni (`events`), (`cost`) yig'indisi (`total_cost`), `cost` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_cost`). Qatorlarni `event_date` dan oy raqami bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 20 dan katta bo'lgan guruhlarni qoldiring. Natijani `ev_month` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) > 20`.",
    "titleEn": "month by technical service",
    "titleRu": "месяц по технический обслуживание",
    "taskEn": "From `maintenance_event`, output: month number of `event_date` (`ev_month`), total row count (`events`), sum of (`cost`) (`total_cost`), average `cost` (rounded to 2 decimals) (`avg_cost`). Group rows by month number of `event_date`. Keep only groups where total row count is greater than 20. Sort results by `ev_month` (ascending).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: номер месяца из `event_date` (`ev_month`), общее число строк (`events`), сумма (`cost`) (`total_cost`), среднее (`cost`) (округлено до 2 знака) (`avg_cost`). Сгруппируйте строки по номер месяца из `event_date`. Оставьте только группы, где общее число строк больше 20. Отсортируйте результат по `ev_month` (по возрастанию).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `delivery_date` dan yil qismi (`del_year`), jami yozuvlar soni (`delivered`), `home_base` bo'sh bo'lmaganlar soni (`assigned_base`). Qatorlarni `delivery_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 2 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `del_year` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `delivery_date` dan yil qismi (`del_year`), jami yozuvlar soni (`delivered`), `home_base` bo'sh bo'lmaganlar soni (`assigned_base`). Qatorlarni `delivery_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 2 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `del_year` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`COUNT(home_base)` `STORED` samolyotlarni (`NULL`) sanamaydi.",
    "titleEn": "aircraft delivered year by grouping",
    "titleRu": "самолёты доставлен год по группировка",
    "taskEn": "From `aircraft`, output: year of `delivery_date` (`del_year`), total row count (`delivered`), count of non-NULL `home_base` (`assigned_base`). Group rows by year of `delivery_date`. Keep only groups where total row count is greater than or equal to 2. Sort results by `del_year` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: год из `delivery_date` (`del_year`), общее число строк (`delivered`), число непустых `home_base` (`assigned_base`). Сгруппируйте строки по год из `delivery_date`. Оставьте только группы, где общее число строк больше или равно 2. Отсортируйте результат по `del_year` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "title": "Ko'p Ustunli",
    "story": "Qaysi aeroportda qaysi lavozimdan 2 ta yoki ko'p xodim ishlaydi?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, `job_title`, jami yozuvlar soni (`cnt`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_sal`). Qatorlarni `base_airport`, `job_title` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 2 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `cnt` bo'yicha kamayish, teng bo'lsa `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, job_title, COUNT(*) AS cnt, ROUND(AVG(salary), 2) AS avg_sal FROM employee GROUP BY base_airport, job_title HAVING COUNT(*) >= 2 ORDER BY cnt DESC, base_airport",
    "hint": "`GROUP BY base_airport, job_title`.",
    "tags": [
      "GROUP_BY_MULTI",
      "HAVING"
    ],
    "solutions": [
      "SELECT base_airport, job_title, COUNT(*) AS cnt, ROUND(AVG(salary), 2) AS avg_sal FROM employee GROUP BY base_airport, job_title HAVING COUNT(*) >= 2 ORDER BY cnt DESC, base_airport"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, `job_title`, jami yozuvlar soni (`cnt`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_sal`). Qatorlarni `base_airport`, `job_title` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 2 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `cnt` bo'yicha kamayish, teng bo'lsa `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`GROUP BY base_airport, job_title`.",
    "titleEn": "many columns",
    "titleRu": "много столбцы",
    "taskEn": "From `employee`, output: `base_airport`, `job_title`, total row count (`cnt`), average `salary` (rounded to 2 decimals) (`avg_sal`). Group rows by `base_airport`, `job_title`. Keep only groups where total row count is greater than or equal to 2. Sort results by `cnt` (descending), then `base_airport` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, `job_title`, общее число строк (`cnt`), среднее (`salary`) (округлено до 2 знака) (`avg_sal`). Сгруппируйте строки по `base_airport`, `job_title`. Оставьте только группы, где общее число строк больше или равно 2. Отсортируйте результат по `cnt` (по убыванию), затем по `base_airport` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mamlakatlar Bo'yicha Aeroportlar va Eng Qadimgisi",
    "story": "Kamida 2 ta aeroporti bor mamlakatlar va eng qadimiy aeroport ochilgan yili.",
    "taskUz": "`airport, country` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_name`, jami yozuvlar soni (`airports`), eng kichik (`opened_year`) (`oldest_opened`), eng katta (`opened_year`) (`newest_opened`). Qatorlarni `country_code`, `country_name` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 2 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `airports` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, country`",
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
    "task": "`airport, country` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_name`, jami yozuvlar soni (`airports`), eng kichik (`opened_year`) (`oldest_opened`), eng katta (`opened_year`) (`newest_opened`). Qatorlarni `country_code`, `country_name` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 2 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `airports` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, country`",
    "explanation": "`JOIN` dan keyin `GROUP BY c.country_code, c.country_name HAVING COUNT(*) >= 2`.",
    "titleEn": "countries by airports and most Qadimgisi",
    "titleRu": "страны по аэропорты и самый Qadimgisi",
    "taskEn": "From `airport, country`, output: `country_name`, total row count (`airports`), minimum (`opened_year`) (`oldest_opened`), maximum (`opened_year`) (`newest_opened`). Group rows by `country_code`, `country_name`. Keep only groups where total row count is greater than or equal to 2. Sort results by `airports` (descending).\n\n📋 **Source Table(s):** `airport, country`",
    "taskRu": "Из `airport, country` выведите: `country_name`, общее число строк (`airports`), минимальное (`opened_year`) (`oldest_opened`), максимальное (`opened_year`) (`newest_opened`). Сгруппируйте строки по `country_code`, `country_name`. Оставьте только группы, где общее число строк больше или равно 2. Отсортируйте результат по `airports` (по убыванию).\n\n📋 **Исходные таблицы:** `airport, country`",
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
    "title": "Kapitanlarning Reyslari va O'rtacha Kechikishi",
    "story": "2025-yil yanvarida kamida 10 ta `COMPLETED` reys boshqargan kapitanlar.",
    "taskUz": "`flight, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, bo'shliq (`' '`), `last_name` ni ketma-ket birlashtirgan yozuv (`captain`), jami yozuvlar soni (`flights`), uchish kechikishi butun daqiqalarda (`avg_delay_min`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Qatorlarni `emp_id`, `first_name`, `last_name` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 10 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `avg_delay_min` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, employee`",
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
    "task": "`flight, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, bo'shliq (`' '`), `last_name` ni ketma-ket birlashtirgan yozuv (`captain`), jami yozuvlar soni (`flights`), uchish kechikishi butun daqiqalarda (`avg_delay_min`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik. Qatorlarni `emp_id`, `first_name`, `last_name` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 10 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `avg_delay_min` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, employee`",
    "explanation": "`AVG(EXTRACT(EPOCH FROM (...)) / 60)`.",
    "titleEn": "captains flights and average delay",
    "titleRu": "капитаны рейсы и среднее задержка",
    "taskEn": "From `flight, employee`, output: formatted text combining `first_name`, a space (`' '`), `last_name` (`captain`), total row count (`flights`), departure delay in whole minutes (`avg_delay_min`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Group rows by `emp_id`, `first_name`, `last_name`. Keep only groups where total row count is greater than or equal to 10. Sort results by `avg_delay_min` (descending).\n\n📋 **Source Table(s):** `flight, employee`",
    "taskRu": "Из `flight, employee` выведите: текст, объединяющий `first_name`, пробел (`' '`), `last_name` (`captain`), общее число строк (`flights`), задержка вылета в целых минутах (`avg_delay_min`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Сгруппируйте строки по `emp_id`, `first_name`, `last_name`. Оставьте только группы, где общее число строк больше или равно 10. Отсортируйте результат по `avg_delay_min` (по убыванию).\n\n📋 **Исходные таблицы:** `flight, employee`",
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
    "title": "Jami To'lov Agregatsiyasi",
    "story": "Har bir bazadagi xodimlarning `salary + COALESCE(bonus, 0)` yig'indisi va o'rtachasi.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) yig'indisi (`total_comp`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_comp`). Qatorlarni `base_airport` bo'yicha guruhlang. Faqat (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) yig'indisi qiymati 400000 dan katta bo'lgan guruhlarni qoldiring. Natijani `total_comp` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) yig'indisi (`total_comp`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_comp`). Qatorlarni `base_airport` bo'yicha guruhlang. Faqat (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) yig'indisi qiymati 400000 dan katta bo'lgan guruhlarni qoldiring. Natijani `total_comp` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`SUM(salary + COALESCE(bonus, 0))`.",
    "titleEn": "total total pay Agregatsiyasi",
    "titleRu": "итого выплата Agregatsiyasi",
    "taskEn": "From `employee`, output: `base_airport`, total row count (`staff`), sum of (sum of `salary` and `bonus` (using `0` if missing)) (`total_comp`), average sum of `salary` and `bonus` (using `0` if missing) (rounded to 2 decimals) (`avg_comp`). Group rows by `base_airport`. Keep only groups where sum of (sum of `salary` and `bonus` (using `0` if missing)) is greater than 400000. Sort results by `total_comp` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, общее число строк (`staff`), сумма (сумма (`salary` и `bonus` (или `0`, если пусто))) (`total_comp`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) (округлено до 2 знака) (`avg_comp`). Сгруппируйте строки по `base_airport`. Оставьте только группы, где сумма (сумма (`salary` и `bonus` (или `0`, если пусто))) больше 400000. Отсортируйте результат по `total_comp` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), `bonus` qiymati ko'rsatilmagan (bo'sh) shartiga mos qatorlar soni (`no_bonus_cnt`), `bonus` qiymati 0 ga teng shartiga mos qatorlar soni (`zero_bonus_cnt`), `bonus` qiymati 0 dan katta shartiga mos qatorlar soni (`paid_bonus_cnt`). Qatorlarni `base_airport` bo'yicha guruhlang. Natijani `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), `bonus` qiymati ko'rsatilmagan (bo'sh) shartiga mos qatorlar soni (`no_bonus_cnt`), `bonus` qiymati 0 ga teng shartiga mos qatorlar soni (`zero_bonus_cnt`), `bonus` qiymati 0 dan katta shartiga mos qatorlar soni (`paid_bonus_cnt`). Qatorlarni `base_airport` bo'yicha guruhlang. Natijani `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`SUM(CASE WHEN ... THEN 1 ELSE 0 END)`.",
    "titleEn": "condition Agregatsiya: SUM(CASE WHEN ...)",
    "titleRu": "условие Agregatsiya: SUM(CASE WHEN ...)",
    "taskEn": "From `employee`, output: `base_airport`, total row count (`staff`), count of rows where `bonus` is empty (no value recorded) (`no_bonus_cnt`), count of rows where `bonus` equals 0 (`zero_bonus_cnt`), count of rows where `bonus` is greater than 0 (`paid_bonus_cnt`). Group rows by `base_airport`. Sort results by `base_airport` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, общее число строк (`staff`), число строк, где `bonus` не заполнено (пустое значение) (`no_bonus_cnt`), число строк, где `bonus` равно 0 (`zero_bonus_cnt`), число строк, где `bonus` больше 0 (`paid_bonus_cnt`). Сгруппируйте строки по `base_airport`. Отсортируйте результат по `base_airport` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `booked_at` dan yil qismi (`b_year`), `booked_at` dan oy raqami (`b_month`), jami yozuvlar soni (`cnt`), (`total_amount`) yig'indisi (`rev`). Shart(lar): `status` qiymati 'CONFIRMED' ga teng. Qatorlarni `booked_at` dan yil qismi, `booked_at` dan oy raqami bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 5 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `b_year` bo'yicha o'sish, teng bo'lsa `b_month` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking`",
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
    "task": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `booked_at` dan yil qismi (`b_year`), `booked_at` dan oy raqami (`b_month`), jami yozuvlar soni (`cnt`), (`total_amount`) yig'indisi (`rev`). Shart(lar): `status` qiymati 'CONFIRMED' ga teng. Qatorlarni `booked_at` dan yil qismi, `booked_at` dan oy raqami bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 5 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `b_year` bo'yicha o'sish, teng bo'lsa `b_month` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "Ikkita `EXTRACT` ifodasini `GROUP BY` ga qo'ying.",
    "titleEn": "month by bookings and cancelled Qilishlar (booking)",
    "titleRu": "месяц по бронирования и отменён Qilishlar (booking)",
    "taskEn": "From `booking`, output: year of `booked_at` (`b_year`), month number of `booked_at` (`b_month`), total row count (`cnt`), sum of (`total_amount`) (`rev`). Filter conditions: `status` equals 'CONFIRMED'. Group rows by year of `booked_at`, month number of `booked_at`. Keep only groups where total row count is greater than or equal to 5. Sort results by `b_year` (ascending), then `b_month` (ascending).\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Из `booking` выведите: год из `booked_at` (`b_year`), номер месяца из `booked_at` (`b_month`), общее число строк (`cnt`), сумма (`total_amount`) (`rev`). Условия отбора: `status` равно 'CONFIRMED'. Сгруппируйте строки по год из `booked_at`, номер месяца из `booked_at`. Оставьте только группы, где общее число строк больше или равно 5. Отсортируйте результат по `b_year` (по возрастанию), затем по `b_month` (по возрастанию).\n\n📋 **Исходные таблицы:** `booking`",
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
    "title": "Yo'lovchi Mamlakatlari Bo'yicha O'rtacha Yosh",
    "story": "Kamida 5 ta yo'lovchisi bor mamlakatlarda o'rtacha yosh va eng yosh/keksa farqi.",
    "taskUz": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_code`, jami yozuvlar soni (`pax`), `date_of_birth` dan 2026-yilgacha bo'lgan yillar farqi o'rtachasi (1 o'nlik xonagacha yaxlitlab) (`avg_age`), eng katta va eng kichik yosh farqi (`age_spread`). Qatorlarni `country_code` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 5 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `pax` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `passenger`",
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
    "task": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_code`, jami yozuvlar soni (`pax`), `date_of_birth` dan 2026-yilgacha bo'lgan yillar farqi o'rtachasi (1 o'nlik xonagacha yaxlitlab) (`avg_age`), eng katta va eng kichik yosh farqi (`age_spread`). Qatorlarni `country_code` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 5 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `pax` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "explanation": "`GROUP BY country_code HAVING COUNT(*) >= 5`.",
    "titleEn": "passengers countries by average age",
    "titleRu": "пассажиры страны по среднее возраст",
    "taskEn": "From `passenger`, output: `country_code`, total row count (`pax`), average approximate years up to 2026 (from `date_of_birth`) (rounded to 1 decimal) (`avg_age`), age spread (oldest minus youngest) (`age_spread`). Group rows by `country_code`. Keep only groups where total row count is greater than or equal to 5. Sort results by `pax` (descending).\n\n📋 **Source Table(s):** `passenger`",
    "taskRu": "Из `passenger` выведите: `country_code`, общее число строк (`pax`), среднее (число лет к 2026 году (по `date_of_birth`)) (округлено до 1 знака) (`avg_age`), разброс возраста (макс. минус мин.) (`age_spread`). Сгруппируйте строки по `country_code`. Оставьте только группы, где общее число строк больше или равно 5. Отсортируйте результат по `pax` (по убыванию).\n\n📋 **Исходные таблицы:** `passenger`",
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
    "title": "Samolyotlar Bo'yicha AOG Xarajatlar Yig'indisi 100,000",
    "story": "`aircraft` va `maintenance_event` ni bog'lab, umumiy ta'mir xarajati `$200,000` dan oshgan samolyotlarni toping.",
    "taskUz": "`maintenance_event, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, jami yozuvlar soni (`events`), `engineer_id` bo'sh bo'lmaganlar soni (`internal_cnt`), (`cost`) yig'indisi (`total_cost`), eng katta (`cost`) dan eng kichik (`cost`) ayirmasi (`cost_spread`). Qatorlarni `aircraft_id`, `registration` bo'yicha guruhlang. Faqat (`cost`) yig'indisi qiymati 200000 dan katta bo'lgan guruhlarni qoldiring. Natijani `total_cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft`",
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
    "task": "`maintenance_event, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, jami yozuvlar soni (`events`), `engineer_id` bo'sh bo'lmaganlar soni (`internal_cnt`), (`cost`) yig'indisi (`total_cost`), eng katta (`cost`) dan eng kichik (`cost`) ayirmasi (`cost_spread`). Qatorlarni `aircraft_id`, `registration` bo'yicha guruhlang. Faqat (`cost`) yig'indisi qiymati 200000 dan katta bo'lgan guruhlarni qoldiring. Natijani `total_cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft`",
    "explanation": "`HAVING SUM(m.cost) > 200000`.",
    "titleEn": "aircraft by AOG cost sum 100,000",
    "titleRu": "самолёты по AOG расходы сумма 100,000",
    "taskEn": "From `maintenance_event, aircraft`, output: `registration`, total row count (`events`), count of non-NULL `engineer_id` (`internal_cnt`), sum of (`cost`) (`total_cost`), maximum (`cost`) minus minimum (`cost`) (`cost_spread`). Group rows by `aircraft_id`, `registration`. Keep only groups where sum of (`cost`) is greater than 200000. Sort results by `total_cost` (descending).\n\n📋 **Source Table(s):** `maintenance_event, aircraft`",
    "taskRu": "Из `maintenance_event, aircraft` выведите: `registration`, общее число строк (`events`), число непустых `engineer_id` (`internal_cnt`), сумма (`cost`) (`total_cost`), максимальное (`cost`) минус минимальное (`cost`) (`cost_spread`). Сгруппируйте строки по `aircraft_id`, `registration`. Оставьте только группы, где сумма (`cost`) больше 200000. Отсортируйте результат по `total_cost` (по убыванию).\n\n📋 **Исходные таблицы:** `maintenance_event, aircraft`",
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
    "title": "Yo'nalishlar Bo'yicha O'rtacha Narx Masofa (route)",
    "story": "Xalqaro (`is_international = TRUE`) yo'nalishlarda har bir hubning o'rtacha narxi va eng qimmat-arzon farqi.",
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, jami yozuvlar soni (`intl_routes`), (`base_fare`) yig'indisi (`sum_fares`), `base_fare` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_fare`), eng katta (`base_fare`) dan eng kichik (`base_fare`) ayirmasi (`fare_spread`). Shart(lar): `is_international` qiymati TRUE ga teng. Qatorlarni `origin_code` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 15 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_fare` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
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
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, jami yozuvlar soni (`intl_routes`), (`base_fare`) yig'indisi (`sum_fares`), `base_fare` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_fare`), eng katta (`base_fare`) dan eng kichik (`base_fare`) ayirmasi (`fare_spread`). Shart(lar): `is_international` qiymati TRUE ga teng. Qatorlarni `origin_code` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 15 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_fare` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`WHERE is_international = TRUE ... HAVING COUNT(*) > 15`.",
    "titleEn": "routes by average price distance (route)",
    "titleRu": "маршруты по среднее цена дистанция (route)",
    "taskEn": "From `route`, output: `origin_code`, total row count (`intl_routes`), sum of (`base_fare`) (`sum_fares`), average `base_fare` (rounded to 2 decimals) (`avg_fare`), maximum (`base_fare`) minus minimum (`base_fare`) (`fare_spread`). Filter conditions: `is_international` equals TRUE. Group rows by `origin_code`. Keep only groups where total row count is greater than 15. Sort results by `avg_fare` (descending).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `origin_code`, общее число строк (`intl_routes`), сумма (`base_fare`) (`sum_fares`), среднее (`base_fare`) (округлено до 2 знака) (`avg_fare`), максимальное (`base_fare`) минус минимальное (`base_fare`) (`fare_spread`). Условия отбора: `is_international` равно TRUE. Сгруппируйте строки по `origin_code`. Оставьте только группы, где общее число строк больше 15. Отсортируйте результат по `avg_fare` (по убыванию).\n\n📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Shart(lar): `hire_date` qiymati `'2010-01-01'` dan katta yoki teng; `hire_date` qiymati `'2021-01-01'` dan kichik. Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus, ROUND(AVG(salary), 2) AS avg_salary FROM employee WHERE hire_date >= DATE '2010-01-01' AND hire_date < DATE '2021-01-01' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 ORDER BY avg_salary DESC",
    "hint": "`WHERE` sana oralig'i + `GROUP BY EXTRACT(YEAR FROM hire_date)`.",
    "tags": [
      "WHERE_VS_HAVING",
      "EXTRACT"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus, ROUND(AVG(salary), 2) AS avg_salary FROM employee WHERE hire_date >= DATE '2010-01-01' AND hire_date < DATE '2021-01-01' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Shart(lar): `hire_date` qiymati `'2010-01-01'` dan katta yoki teng; `hire_date` qiymati `'2021-01-01'` dan kichik. Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE` sana oralig'i + `GROUP BY EXTRACT(YEAR FROM hire_date)`.",
    "titleEn": "2010–2020 year range Yollanganlar annual statistics",
    "titleRu": "2010–2020 год диапазон Yollanganlar годовой статистика",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus`), average `salary` (rounded to 2 decimals) (`avg_salary`). Filter conditions: `hire_date` is greater than or equal to `'2010-01-01'`; `hire_date` is less than `'2021-01-01'`. Group rows by year of `hire_date`. Keep only groups where total row count is greater than or equal to 3. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`). Условия отбора: `hire_date` больше или равно `'2010-01-01'`; `hire_date` меньше `'2021-01-01'`. Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше или равно 3. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Chipta Narxlari: Samolyot Turi Kesimida",
    "story": "Qaysi samolyot turlarida kamida 10 ta chipta sotilgan va o'rtacha chipta narxi qancha?",
    "taskUz": "`ticket, flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, jami yozuvlar soni (`t_cnt`), `baggage_kg` bo'sh bo'lmaganlar soni (`bag_cnt`), `price` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_price`), eng katta (`price`) dan eng kichik (`price`) ayirmasi (`price_spread`). Qatorlarni `type_code` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 10 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `avg_price` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `ticket, flight, aircraft`",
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
    "task": "`ticket, flight, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, jami yozuvlar soni (`t_cnt`), `baggage_kg` bo'sh bo'lmaganlar soni (`bag_cnt`), `price` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_price`), eng katta (`price`) dan eng kichik (`price`) ayirmasi (`price_spread`). Qatorlarni `type_code` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 10 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `avg_price` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `ticket, flight, aircraft`",
    "explanation": "`JOIN` + `GROUP BY a.type_code HAVING COUNT(*) >= 10`.",
    "titleEn": "tickets price: aircraft type breakdown",
    "titleRu": "билеты цена: самолёты тип разрез",
    "taskEn": "From `ticket, flight, aircraft`, output: `type_code`, total row count (`t_cnt`), count of non-NULL `baggage_kg` (`bag_cnt`), average `price` (rounded to 2 decimals) (`avg_price`), maximum (`price`) minus minimum (`price`) (`price_spread`). Group rows by `type_code`. Keep only groups where total row count is greater than or equal to 10. Sort results by `avg_price` (descending).\n\n📋 **Source Table(s):** `ticket, flight, aircraft`",
    "taskRu": "Из `ticket, flight, aircraft` выведите: `type_code`, общее число строк (`t_cnt`), число непустых `baggage_kg` (`bag_cnt`), среднее (`price`) (округлено до 2 знака) (`avg_price`), максимальное (`price`) минус минимальное (`price`) (`price_spread`). Сгруппируйте строки по `type_code`. Оставьте только группы, где общее число строк больше или равно 10. Отсортируйте результат по `avg_price` (по убыванию).\n\n📋 **Исходные таблицы:** `ticket, flight, aircraft`",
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
    "taskUz": "`employee, salary_band` jadval(lar)idan quyidagi ustunlarni chiqaring: `band_name`, jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_sal`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_sal`), eng katta (`hire_date`) (`newest_hire`). Qatorlarni `band_id`, `band_name` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 5 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `avg_sal` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "expectedSql": "SELECT sb.band_name, COUNT(*) AS staff, COUNT(e.bonus) AS on_bonus_scheme, SUM(e.salary) AS total_sal, ROUND(AVG(e.salary), 2) AS avg_sal, MAX(e.hire_date) AS newest_hire FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name HAVING COUNT(*) >= 5 ORDER BY avg_sal DESC",
    "hint": "Range JOIN + Mock Q6 agregatlari.",
    "tags": [
      "NON_EQUI_JOIN",
      "MOCK_Q6"
    ],
    "solutions": [
      "SELECT sb.band_name, COUNT(*) AS staff, COUNT(e.bonus) AS on_bonus_scheme, SUM(e.salary) AS total_sal, ROUND(AVG(e.salary), 2) AS avg_sal, MAX(e.hire_date) AS newest_hire FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name HAVING COUNT(*) >= 5 ORDER BY avg_sal DESC"
    ],
    "task": "`employee, salary_band` jadval(lar)idan quyidagi ustunlarni chiqaring: `band_name`, jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_sal`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_sal`), eng katta (`hire_date`) (`newest_hire`). Qatorlarni `band_id`, `band_name` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 5 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `avg_sal` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "explanation": "Range JOIN + Mock Q6 agregatlari.",
    "titleEn": "Salary Band by full HR statistics",
    "titleRu": "Salary Band по полный HR статистика",
    "taskEn": "From `employee, salary_band`, output: `band_name`, total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_sal`), average `salary` (rounded to 2 decimals) (`avg_sal`), maximum (`hire_date`) (`newest_hire`). Group rows by `band_id`, `band_name`. Keep only groups where total row count is greater than or equal to 5. Sort results by `avg_sal` (descending).\n\n📋 **Source Table(s):** `employee, salary_band`",
    "taskRu": "Из `employee, salary_band` выведите: `band_name`, общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_sal`), среднее (`salary`) (округлено до 2 знака) (`avg_sal`), максимальное (`hire_date`) (`newest_hire`). Сгруппируйте строки по `band_id`, `band_name`. Оставьте только группы, где общее число строк больше или равно 5. Отсортируйте результат по `avg_sal` (по убыванию).\n\n📋 **Исходные таблицы:** `employee, salary_band`",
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
    "title": "Ishga Kirish Oylari Bo'yicha Statistika",
    "story": "Yil bo'yicha emas, kalendar OY (`EXTRACT(MONTH FROM hire_date)`) bo'yicha guruhlab tekshiramiz (Mock Q6 va Q7 ko'prigi!).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan oy raqami (`hire_month`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan oy raqami bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `hire_month` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan oy raqami (`hire_month`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan oy raqami bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `hire_month` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`GROUP BY EXTRACT(MONTH FROM hire_date) HAVING COUNT(*) >= 3`.",
    "titleEn": "to work included month by statistics",
    "titleRu": "на работу входить месяц по статистика",
    "taskEn": "From `employee`, output: month number of `hire_date` (`hire_month`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Group rows by month number of `hire_date`. Keep only groups where total row count is greater than or equal to 3. Sort results by `hire_month` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: номер месяца из `hire_date` (`hire_month`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Сгруппируйте строки по номер месяца из `hire_date`. Оставьте только группы, где общее число строк больше или равно 3. Отсортируйте результат по `hire_month` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` (`manager`), jami yozuvlar soni (`team_cnt`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus`), (`salary`) yig'indisi (`total_sal`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_sal`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`spread`). Qatorlarni `emp_id`, `last_name` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `avg_sal` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` (`manager`), jami yozuvlar soni (`team_cnt`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus`), (`salary`) yig'indisi (`total_sal`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_sal`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`spread`). Qatorlarni `emp_id`, `last_name` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng bo'lgan guruhlarni qoldiring. Natijani `avg_sal` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Self-join + `HAVING COUNT(*) >= 3`.",
    "titleEn": "managers team by salary statistics",
    "titleRu": "менеджеры команда по зарплата статистика",
    "taskEn": "From `employee`, output: `last_name` (`manager`), total row count (`team_cnt`), count of non-NULL `bonus` (`on_bonus`), sum of (`salary`) (`total_sal`), average `salary` (rounded to 2 decimals) (`avg_sal`), maximum (`salary`) minus minimum (`salary`) (`spread`). Group rows by `emp_id`, `last_name`. Keep only groups where total row count is greater than or equal to 3. Sort results by `avg_sal` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` (`manager`), общее число строк (`team_cnt`), число непустых `bonus` (`on_bonus`), сумма (`salary`) (`total_sal`), среднее (`salary`) (округлено до 2 знака) (`avg_sal`), максимальное (`salary`) минус минимальное (`salary`) (`spread`). Сгруппируйте строки по `emp_id`, `last_name`. Оставьте только группы, где общее число строк больше или равно 3. Отсортируйте результат по `avg_sal` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q6 Tayyorgarlik #1: Kamida 3 Xodim va AVG 40,000",
    "story": "Mock Q6 ning barcha 7 ta ustunini `COUNT(*) >= 3 AND AVG(salary) > 40000` shartida mashq qilamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng; o'rtacha (`salary`) qiymati 40000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) > 40000 ORDER BY avg_salary DESC",
    "hint": "7 ta ustunni aniq Mock Q6 tartibida yozing.",
    "tags": [
      "MOCK_Q6_DRILL",
      "HAVING"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) > 40000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng; o'rtacha (`salary`) qiymati 40000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "7 ta ustunni aniq Mock Q6 tartibida yozing.",
    "titleEn": "Employees: Grouped Summary & Metrics (#286)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#286)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Group rows by year of `hire_date`. Keep only groups where total row count is greater than or equal to 3; average (`salary`) is greater than 40000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше или равно 3; среднее (`salary`) больше 40000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `base_airport` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 5 dan katta yoki teng; o'rtacha (`salary`) qiymati 50000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000 ORDER BY avg_salary DESC",
    "hint": "`GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "BASE_AIRPORT"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `base_airport` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 5 dan katta yoki teng; o'rtacha (`salary`) qiymati 50000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`GROUP BY base_airport HAVING COUNT(*) >= 5 AND AVG(salary) > 50000`.",
    "titleEn": "Employees: Grouped Summary & Metrics (#287)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#287)",
    "taskEn": "From `employee`, output: `base_airport`, total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Group rows by `base_airport`. Keep only groups where total row count is greater than or equal to 5; average (`salary`) is greater than 50000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Сгруппируйте строки по `base_airport`. Оставьте только группы, где общее число строк больше или равно 5; среднее (`salary`) больше 50000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas. Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE job_title <> 'CEO' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`WHERE job_title <> 'CEO'` ni `GROUP BY` dan oldin qo'ying.",
    "tags": [
      "MOCK_Q6_DRILL",
      "WHERE_VS_HAVING"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE job_title <> 'CEO' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Shart(lar): `job_title` qiymati 'CEO' ga teng emas. Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE job_title <> 'CEO'` ni `GROUP BY` dan oldin qo'ying.",
    "titleEn": "Employees: Grouped Summary & Metrics (#288)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#288)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Filter conditions: `job_title` is not equal to 'CEO'. Group rows by year of `hire_date`. Keep only groups where total row count is greater than 3; average (`salary`) is greater than 45000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Условия отбора: `job_title` не равно 'CEO'. Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше 3; среднее (`salary`) больше 45000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Shart(lar): `hire_date` qiymati `'2012-01-01'` dan katta yoki teng. Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE hire_date >= DATE '2012-01-01' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`WHERE hire_date >= DATE '2012-01-01'`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "DATE"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE hire_date >= DATE '2012-01-01' GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Shart(lar): `hire_date` qiymati `'2012-01-01'` dan katta yoki teng. Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE hire_date >= DATE '2012-01-01'`.",
    "titleEn": "Employees: Grouped Summary & Metrics (#289)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#289)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Filter conditions: `hire_date` is greater than or equal to `'2012-01-01'`. Group rows by year of `hire_date`. Keep only groups where total row count is greater than 3; average (`salary`) is greater than 45000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Условия отбора: `hire_date` больше или равно `'2012-01-01'`. Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше 3; среднее (`salary`) больше 45000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q6 Tayyorgarlik #5: Kamida 2 Ta Bonusi Bor Yillar",
    "story": "`HAVING` ichida `COUNT(*)` o'rniga `COUNT(bonus)` dan foydalanish!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat `bonus` bo'sh bo'lmaganlar soni qiymati 2 dan katta yoki teng; o'rtacha (`salary`) qiymati 40000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000 ORDER BY avg_salary DESC",
    "hint": "`HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "COUNT_COL"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat `bonus` bo'sh bo'lmaganlar soni qiymati 2 dan katta yoki teng; o'rtacha (`salary`) qiymati 40000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`HAVING COUNT(bonus) >= 2 AND AVG(salary) > 40000`.",
    "titleEn": "Employees: Grouped Summary & Metrics (#290)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#290)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Group rows by year of `hire_date`. Keep only groups where count of non-NULL `bonus` is greater than or equal to 2; average (`salary`) is greater than 40000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где число непустых `bonus` больше или равно 2; среднее (`salary`) больше 40000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat eng katta (`salary`) dan eng kichik (`salary`) ayirmasi qiymati 50000 dan katta bo'lgan guruhlarni qoldiring. Natijani `salary_spread` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING MAX(salary) - MIN(salary) > 50000 ORDER BY salary_spread DESC",
    "hint": "`HAVING MAX(salary) - MIN(salary) > 50000`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "SPREAD"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING MAX(salary) - MIN(salary) > 50000 ORDER BY salary_spread DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat eng katta (`salary`) dan eng kichik (`salary`) ayirmasi qiymati 50000 dan katta bo'lgan guruhlarni qoldiring. Natijani `salary_spread` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`HAVING MAX(salary) - MIN(salary) > 50000`.",
    "titleEn": "Employees: Grouped Summary & Metrics (#291)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#291)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Group rows by year of `hire_date`. Keep only groups where maximum (`salary`) minus minimum (`salary`) is greater than 50000. Sort results by `salary_spread` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где максимальное (`salary`) минус минимальное (`salary`) больше 50000. Отсортируйте результат по `salary_spread` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) yig'indisi (`total_comp`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_comp`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) dan eng kichik (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) ayirmasi (`comp_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) qiymati 50000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_comp` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary + COALESCE(bonus, 0)) AS total_comp, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp, MAX(hire_date) AS newest_recruit, MAX(salary + COALESCE(bonus, 0)) - MIN(salary + COALESCE(bonus, 0)) AS comp_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary + COALESCE(bonus, 0)) > 50000 ORDER BY avg_comp DESC",
    "hint": "`COALESCE(bonus, 0)` ni `SUM`, `AVG`, `MIN`, `MAX` ichida qo'llang.",
    "tags": [
      "MOCK_Q6_DRILL",
      "COALESCE"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary + COALESCE(bonus, 0)) AS total_comp, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_comp, MAX(hire_date) AS newest_recruit, MAX(salary + COALESCE(bonus, 0)) - MIN(salary + COALESCE(bonus, 0)) AS comp_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary + COALESCE(bonus, 0)) > 50000 ORDER BY avg_comp DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) yig'indisi (`total_comp`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_comp`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) dan eng kichik (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) ayirmasi (`comp_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) qiymati 50000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_comp` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`COALESCE(bonus, 0)` ni `SUM`, `AVG`, `MIN`, `MAX` ichida qo'llang.",
    "titleEn": "Employees: Grouped Summary & Metrics (#292)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#292)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (sum of `salary` and `bonus` (using `0` if missing)) (`total_comp`), average sum of `salary` and `bonus` (using `0` if missing) (rounded to 2 decimals) (`avg_comp`), maximum (`hire_date`) (`newest_recruit`), maximum (sum of `salary` and `bonus` (using `0` if missing)) minus minimum (sum of `salary` and `bonus` (using `0` if missing)) (`comp_spread`). Group rows by year of `hire_date`. Keep only groups where total row count is greater than 3; average (sum of `salary` and `bonus` (using `0` if missing)) is greater than 50000. Sort results by `avg_comp` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (сумма (`salary` и `bonus` (или `0`, если пусто))) (`total_comp`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) (округлено до 2 знака) (`avg_comp`), максимальное (`hire_date`) (`newest_recruit`), максимальное (сумма (`salary` и `bonus` (или `0`, если пусто))) минус минимальное (сумма (`salary` и `bonus` (или `0`, если пусто))) (`comp_spread`). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше 3; среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) больше 50000. Отсортируйте результат по `avg_comp` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_date` dan oy raqami (`ev_month`), jami yozuvlar soni (`events`), `engineer_id` bo'sh bo'lmaganlar soni (`internal_cnt`), (`cost`) yig'indisi (`total_cost`), `cost` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_cost`), eng katta (`event_date`) (`latest_ev`), eng katta (`cost`) dan eng kichik (`cost`) ayirmasi (`cost_spread`). Qatorlarni `event_date` dan oy raqami bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 18 dan katta yoki teng; o'rtacha (`cost`) qiymati 25000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT EXTRACT(MONTH FROM event_date) AS ev_month, COUNT(*) AS events, COUNT(engineer_id) AS internal_cnt, SUM(cost) AS total_cost, ROUND(AVG(cost), 2) AS avg_cost, MAX(event_date) AS latest_ev, MAX(cost) - MIN(cost) AS cost_spread FROM maintenance_event GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) >= 18 AND AVG(cost) > 25000 ORDER BY avg_cost DESC",
    "hint": "Mock Q6 agregatlarini `maintenance_event` ga qo'llang.",
    "tags": [
      "MOCK_Q6_DRILL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT EXTRACT(MONTH FROM event_date) AS ev_month, COUNT(*) AS events, COUNT(engineer_id) AS internal_cnt, SUM(cost) AS total_cost, ROUND(AVG(cost), 2) AS avg_cost, MAX(event_date) AS latest_ev, MAX(cost) - MIN(cost) AS cost_spread FROM maintenance_event GROUP BY EXTRACT(MONTH FROM event_date) HAVING COUNT(*) >= 18 AND AVG(cost) > 25000 ORDER BY avg_cost DESC"
    ],
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_date` dan oy raqami (`ev_month`), jami yozuvlar soni (`events`), `engineer_id` bo'sh bo'lmaganlar soni (`internal_cnt`), (`cost`) yig'indisi (`total_cost`), `cost` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_cost`), eng katta (`event_date`) (`latest_ev`), eng katta (`cost`) dan eng kichik (`cost`) ayirmasi (`cost_spread`). Qatorlarni `event_date` dan oy raqami bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 18 dan katta yoki teng; o'rtacha (`cost`) qiymati 25000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "Mock Q6 agregatlarini `maintenance_event` ga qo'llang.",
    "titleEn": "Maintenance Events: Grouped Summary & Metrics (#293)",
    "titleRu": "Техобслуживание: Группировка и сводные метрики (#293)",
    "taskEn": "From `maintenance_event`, output: month number of `event_date` (`ev_month`), total row count (`events`), count of non-NULL `engineer_id` (`internal_cnt`), sum of (`cost`) (`total_cost`), average `cost` (rounded to 2 decimals) (`avg_cost`), maximum (`event_date`) (`latest_ev`), maximum (`cost`) minus minimum (`cost`) (`cost_spread`). Group rows by month number of `event_date`. Keep only groups where total row count is greater than or equal to 18; average (`cost`) is greater than 25000. Sort results by `avg_cost` (descending).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: номер месяца из `event_date` (`ev_month`), общее число строк (`events`), число непустых `engineer_id` (`internal_cnt`), сумма (`cost`) (`total_cost`), среднее (`cost`) (округлено до 2 знака) (`avg_cost`), максимальное (`event_date`) (`latest_ev`), максимальное (`cost`) минус минимальное (`cost`) (`cost_spread`). Сгруппируйте строки по номер месяца из `event_date`. Оставьте только группы, где общее число строк больше или равно 18; среднее (`cost`) больше 25000. Отсортируйте результат по `avg_cost` (по убыванию).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "title": "Mock Q6 Tayyorgarlik #9: Yillik Yollashda Eng Eski va Eng Yangi Sana",
    "story": "Mock Q6 ga qo'shimcha ravishda o'sha yildagi birinchi (`MIN`) va oxirgi (`MAX`) ishga kirish sanasini ham chiqaring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng kichik (`hire_date`) (`earliest_recruit`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MIN(hire_date) AS earliest_recruit, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`MIN(hire_date)` ni qo'shing.",
    "tags": [
      "MOCK_Q6_DRILL",
      "MIN_MAX"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MIN(hire_date) AS earliest_recruit, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng kichik (`hire_date`) (`earliest_recruit`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`MIN(hire_date)` ni qo'shing.",
    "titleEn": "Employees: Grouped Summary & Metrics (#294)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#294)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), minimum (`hire_date`) (`earliest_recruit`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Group rows by year of `hire_date`. Keep only groups where total row count is greater than 3; average (`salary`) is greater than 45000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), минимальное (`hire_date`) (`earliest_recruit`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше 3; среднее (`salary`) больше 45000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q6 Tayyorgarlik #10: Bonus Foizi O'rtachasi Bilan",
    "story": "Har bir yil bo'yicha o'rtacha bonusni (`ROUND(AVG(COALESCE(bonus, 0)), 2)`) ham ko'rsating.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), `bonus` (bo'sh bo'lsa `0`) o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_bonus`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, ROUND(AVG(COALESCE(bonus, 0)), 2) AS avg_bonus, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`ROUND(AVG(COALESCE(bonus, 0)), 2)` yozing.",
    "tags": [
      "MOCK_Q6_DRILL",
      "COALESCE"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, ROUND(AVG(COALESCE(bonus, 0)), 2) AS avg_bonus, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), `bonus` (bo'sh bo'lsa `0`) o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_bonus`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ROUND(AVG(COALESCE(bonus, 0)), 2)` yozing.",
    "titleEn": "Employees: Grouped Summary & Metrics (#295)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#295)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), average `bonus` (using `0` if missing) (rounded to 2 decimals) (`avg_bonus`), average `salary` (rounded to 2 decimals) (`avg_salary`). Group rows by year of `hire_date`. Keep only groups where total row count is greater than 3; average (`salary`) is greater than 45000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), среднее (`bonus` (или `0`, если пусто)) (округлено до 2 знака) (`avg_bonus`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше 3; среднее (`salary`) больше 45000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q6 Tayyorgarlik #11: LHR MAN Yillik Yollash Taqqoslashi",
    "story": "Faqat `base_airport IN ('LHR', 'MAN')` bo'yicha 3+ xodim yollangan yillar.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Shart(lar): `base_airport` ('LHR', 'MAN') lardan biri. Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE base_airport IN ('LHR', 'MAN') GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`WHERE base_airport IN ('LHR', 'MAN')` qo'shing.",
    "tags": [
      "MOCK_Q6_DRILL",
      "IN"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee WHERE base_airport IN ('LHR', 'MAN') GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Shart(lar): `base_airport` ('LHR', 'MAN') lardan biri. Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE base_airport IN ('LHR', 'MAN')` qo'shing.",
    "titleEn": "Employees: Grouped Summary & Metrics (#296)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#296)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Filter conditions: `base_airport` is one of ('LHR', 'MAN'). Group rows by year of `hire_date`. Keep only groups where total row count is greater than or equal to 3; average (`salary`) is greater than 45000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Условия отбора: `base_airport` входит в ('LHR', 'MAN'). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше или равно 3; среднее (`salary`) больше 45000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `job_title` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY job_title HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`GROUP BY job_title`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "JOB_TITLE"
    ],
    "solutions": [
      "SELECT job_title, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY job_title HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `job_title` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`GROUP BY job_title`.",
    "titleEn": "Employees: Grouped Summary & Metrics (#297)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#297)",
    "taskEn": "From `employee`, output: `job_title`, total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Group rows by `job_title`. Keep only groups where total row count is greater than 3; average (`salary`) is greater than 45000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `job_title`, общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Сгруппируйте строки по `job_title`. Оставьте только группы, где общее число строк больше 3; среднее (`salary`) больше 45000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q6 Tayyorgarlik #13: Past Maoshli Guruhlarni Chiqarish",
    "story": "Chegara `AVG(salary) BETWEEN 25000 AND 70000` bo'lganda qaysi yillar chiqadi?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng; o'rtacha (`salary`) qiymati 25000 dan 70000 gacha bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) BETWEEN 25000 AND 70000 ORDER BY avg_salary DESC",
    "hint": "`HAVING ... AND AVG(salary) BETWEEN 25000 AND 70000`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "BETWEEN"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) >= 3 AND AVG(salary) BETWEEN 25000 AND 70000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta yoki teng; o'rtacha (`salary`) qiymati 25000 dan 70000 gacha bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`HAVING ... AND AVG(salary) BETWEEN 25000 AND 70000`.",
    "titleEn": "Employees: Grouped Summary & Metrics (#298)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#298)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Group rows by year of `hire_date`. Keep only groups where total row count is greater than or equal to 3; average (`salary`) is from 25000 to 70000 inclusive. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше или равно 3; среднее (`salary`) в диапазоне от 25000 до 70000 включительно. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), `bonus` ko'rsatilmagan (bo'sh) qatorlar soni (`not_on_scheme`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, COUNT(*) - COUNT(bonus) AS not_on_scheme, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`COUNT(*) - COUNT(bonus) AS not_on_scheme`.",
    "tags": [
      "MOCK_Q6_DRILL",
      "COUNT_COL"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, COUNT(*) - COUNT(bonus) AS not_on_scheme, ROUND(AVG(salary), 2) AS avg_salary FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), `bonus` ko'rsatilmagan (bo'sh) qatorlar soni (`not_on_scheme`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`COUNT(*) - COUNT(bonus) AS not_on_scheme`.",
    "titleEn": "Employees: Grouped Summary & Metrics (#299)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#299)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), rows where `bonus` is missing (NULL) (`not_on_scheme`), average `salary` (rounded to 2 decimals) (`avg_salary`). Group rows by year of `hire_date`. Keep only groups where total row count is greater than 3; average (`salary`) is greater than 45000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), число строк, где `bonus` равно NULL (`not_on_scheme`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше 3; среднее (`salary`) больше 45000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC",
    "hint": "`GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC`.",
    "tags": [
      "MOCK_Q6_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS staff, COUNT(bonus) AS on_bonus_scheme, SUM(salary) AS total_salary, ROUND(AVG(salary), 2) AS avg_salary, MAX(hire_date) AS newest_recruit, MAX(salary) - MIN(salary) AS salary_spread FROM employee GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `hire_date` dan yil qismi (`hire_year`), jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_bonus_scheme`), (`salary`) yig'indisi (`total_salary`), `salary` o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_salary`), eng katta (`hire_date`) (`newest_recruit`), eng katta (`salary`) dan eng kichik (`salary`) ayirmasi (`salary_spread`). Qatorlarni `hire_date` dan yil qismi bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 3 dan katta; o'rtacha (`salary`) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`GROUP BY EXTRACT(YEAR FROM hire_date) HAVING COUNT(*) > 3 AND AVG(salary) > 45000 ORDER BY avg_salary DESC`.",
    "titleEn": "Employees: Grouped Summary & Metrics (#300)",
    "titleRu": "Сотрудники: Группировка и сводные метрики (#300)",
    "taskEn": "From `employee`, output: year of `hire_date` (`hire_year`), total row count (`staff`), count of non-NULL `bonus` (`on_bonus_scheme`), sum of (`salary`) (`total_salary`), average `salary` (rounded to 2 decimals) (`avg_salary`), maximum (`hire_date`) (`newest_recruit`), maximum (`salary`) minus minimum (`salary`) (`salary_spread`). Group rows by year of `hire_date`. Keep only groups where total row count is greater than 3; average (`salary`) is greater than 45000. Sort results by `avg_salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: год из `hire_date` (`hire_year`), общее число строк (`staff`), число непустых `bonus` (`on_bonus_scheme`), сумма (`salary`) (`total_salary`), среднее (`salary`) (округлено до 2 знака) (`avg_salary`), максимальное (`hire_date`) (`newest_recruit`), максимальное (`salary`) минус минимальное (`salary`) (`salary_spread`). Сгруппируйте строки по год из `hire_date`. Оставьте только группы, где общее число строк больше 3; среднее (`salary`) больше 45000. Отсортируйте результат по `avg_salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
