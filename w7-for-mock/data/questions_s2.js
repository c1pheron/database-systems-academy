window.QUESTIONS_S2 = [
  {
    "id": 51,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "employee"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #51",
    "titleEn": "LAG & LEAD Row Navigation #51",
    "titleRu": "Навигация LAG и LEAD #51",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT emp_id, last_name, hire_date, LEAD(hire_date) OVER (ORDER BY hire_date ASC, emp_id ASC) AS next_hire_date, LEAD(last_name) OVER (ORDER BY hire_date ASC, emp_id ASC) AS next_colleague FROM employee ORDER BY hire_date ASC, emp_id ASC",
    "taskUz": "S07 5a uslubida: barcha xodimlarni `hire_date, emp_id` tartibida chiqarib, yonida navbatdagi ishga kirgan xodim sanasi (`next_hire_date`) va familiyasini (`next_colleague`) `LEAD()` bilan ko'rsating (`hire_date` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "S07 Task 5a style: list all employees ordered by `hire_date ASC, emp_id ASC` with the next hire's date (`next_hire_date`) and `last_name` (`next_colleague`) via `LEAD()`. Sort by `hire_date` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "В стиле S07 Task 5a выведите сотрудников по `hire_date ASC, emp_id ASC` со следующей датой найма (`next_hire_date`) и фамилией (`next_colleague`) через `LEAD()` (`hire_date` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "S07 5a uslubida: barcha xodimlarni `hire_date, emp_id` tartibida chiqarib, yonida navbatdagi ishga kirgan xodim sanasi (`next_hire_date`) va familiyasini (`next_colleague`) `LEAD()` bilan ko'rsating (`hire_date` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 52,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "employee"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #52",
    "titleEn": "LAG & LEAD Row Navigation #52",
    "titleRu": "Навигация LAG и LEAD #52",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, salary, LAG(salary) OVER (PARTITION BY base_airport ORDER BY salary ASC, emp_id ASC) AS prev_sal, salary - LAG(salary) OVER (PARTITION BY base_airport ORDER BY salary ASC, emp_id ASC) AS sal_step FROM employee ORDER BY base_airport ASC, salary ASC, emp_id ASC",
    "taskUz": "S07 5b uslubida: har bir `base_airport` ichida maosh o'sishi (`salary ASC, emp_id ASC`) bo'yicha oldingi xodim maoshi (`prev_sal` via `LAG`) va undan farqini (`sal_step` = `salary - prev_sal`) chiqaring (`base_airport` ASC, `salary` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "S07 Task 5b style: inside each `base_airport` ordered by `salary ASC, emp_id ASC`, show the previous colleague's salary (`prev_sal` via `LAG`) and salary gap (`sal_step`). Sort by `base_airport` ASC, `salary` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "В стиле S07 Task 5b внутри каждого `base_airport` (по `salary ASC, emp_id ASC`) выведите зарплату предыдущего коллеги (`prev_sal` через `LAG`) и разницу `sal_step` (`base_airport` ASC, `salary` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "S07 5b uslubida: har bir `base_airport` ichida maosh o'sishi (`salary ASC, emp_id ASC`) bo'yicha oldingi xodim maoshi (`prev_sal` via `LAG`) va undan farqini (`sal_step` = `salary - prev_sal`) chiqaring (`base_airport` ASC, `salary` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 53,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "employee"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #53",
    "titleEn": "LAG & LEAD Row Navigation #53",
    "titleRu": "Навигация LAG и LEAD #53",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, hire_date, salary, COALESCE(LAG(salary) OVER (PARTITION BY base_airport ORDER BY hire_date ASC, emp_id ASC), 0) AS prev_hire_sal FROM employee ORDER BY base_airport ASC, hire_date ASC, emp_id ASC",
    "taskUz": "Har bir `base_airport` da ishga kirish tartibida oldingi xodim maoshini `LAG()` bilan oling va birinchi qatordagi `NULL` ni `COALESCE(..., 0)` bilan `0` ga aylantiring (`prev_hire_sal`). Tartib: `base_airport` ASC, `hire_date` ASC, `emp_id` ASC.\nManba: `employee`",
    "taskEn": "Within `base_airport` ordered by `hire_date ASC, emp_id ASC`, return the previous hire's salary using `LAG` wrapped in `COALESCE(..., 0)` (`prev_hire_sal`). Sort by `base_airport` ASC, `hire_date` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Внутри `base_airport` по `hire_date, emp_id` выведите зарплату предыдущего сотрудника (`prev_hire_sal`), заменяя `NULL` на `0` (`COALESCE` или значение по умолчанию в `LAG`). Сортировка: `base_airport` ASC, `hire_date` ASC, `emp_id` ASC.\nТаблицы: `employee`",
    "task": "Har bir `base_airport` da ishga kirish tartibida oldingi xodim maoshini `LAG()` bilan oling va birinchi qatordagi `NULL` ni `COALESCE(..., 0)` bilan `0` ga aylantiring (`prev_hire_sal`). Tartib: `base_airport` ASC, `hire_date` ASC, `emp_id` ASC.\nManba: `employee`"
  },
  {
    "id": 54,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "employee"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #54",
    "titleEn": "LAG & LEAD Row Navigation #54",
    "titleRu": "Навигация LAG и LEAD #54",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT emp_id, last_name, job_title, salary, LEAD(salary, 1, 0) OVER (PARTITION BY job_title ORDER BY salary DESC, emp_id ASC) AS next_lower_sal FROM employee ORDER BY job_title ASC, salary DESC, emp_id ASC",
    "taskUz": "`LEAD(salary, 1, 0)` (3-argumentli default qiymat `0`!) yordamida har bir `job_title` ichida o'zidan keyingi kamroq maoshni (`next_lower_sal`) chiqaring (`job_title` ASC, `salary` DESC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Using 3-argument `LEAD(salary, 1, 0)`, display the next lower salary inside each `job_title` (`next_lower_sal`, defaulting to `0`). Sort by `job_title` ASC, `salary` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Используя 3 аргумента `LEAD(salary, 1, 0)`, выведите следующую меньшую зарплату в каждой должности (`next_lower_sal`; `job_title` ASC, `salary` DESC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "`LEAD(salary, 1, 0)` (3-argumentli default qiymat `0`!) yordamida har bir `job_title` ichida o'zidan keyingi kamroq maoshni (`next_lower_sal`) chiqaring (`job_title` ASC, `salary` DESC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 55,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "maintenance_event"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #55",
    "titleEn": "LAG & LEAD Row Navigation #55",
    "titleRu": "Навигация LAG и LEAD #55",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT event_id, aircraft_id, event_date, cost, LAG(cost) OVER (PARTITION BY aircraft_id ORDER BY event_date ASC, event_id ASC) AS prev_cost, cost - LAG(cost) OVER (PARTITION BY aircraft_id ORDER BY event_date ASC, event_id ASC) AS cost_change FROM maintenance_event ORDER BY aircraft_id ASC, event_date ASC, event_id ASC",
    "taskUz": "Har bir samolyotning texnik xizmat xarajatlari qanday o'zgarishini (`cost_change` = `cost - LAG(cost)`) `event_date, event_id` tartibida chiqaring (`event_id`, `aircraft_id`, `event_date`, `cost`, `prev_cost`, `cost_change`). Tartib: `aircraft_id` ASC, `event_date` ASC, `event_id` ASC.\nManba: `maintenance_event`",
    "taskEn": "Track cost changes per `aircraft_id` ordered by `event_date ASC, event_id ASC`: `prev_cost` (`LAG(cost)`) and `cost_change` (`cost - LAG(cost)`). Sort by `aircraft_id` ASC, `event_date` ASC, `event_id` ASC.\nTables: `maintenance_event`",
    "taskRu": "Отследите изменение затрат по каждому `aircraft_id` (по `event_date, event_id`): `prev_cost` и `cost_change` (`cost - LAG(cost)`). Сортировка: `aircraft_id` ASC, `event_date` ASC, `event_id` ASC.\nТаблицы: `maintenance_event`",
    "task": "Har bir samolyotning texnik xizmat xarajatlari qanday o'zgarishini (`cost_change` = `cost - LAG(cost)`) `event_date, event_id` tartibida chiqaring (`event_id`, `aircraft_id`, `event_date`, `cost`, `prev_cost`, `cost_change`). Tartib: `aircraft_id` ASC, `event_date` ASC, `event_id` ASC.\nManba: `maintenance_event`"
  },
  {
    "id": 56,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "booking"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #56",
    "titleEn": "LAG & LEAD Row Navigation #56",
    "titleRu": "Навигация LAG и LEAD #56",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT booking_id, passenger_id, booked_at, total_amount, LAG(booked_at) OVER (PARTITION BY passenger_id ORDER BY booked_at ASC, booking_id ASC) AS prev_booked_at, LEAD(total_amount) OVER (PARTITION BY passenger_id ORDER BY booked_at ASC, booking_id ASC) AS next_amount FROM booking ORDER BY passenger_id ASC, booked_at ASC, booking_id ASC",
    "taskUz": "Har bir yo'lovchining buyurtmalari orasidan oldingi buyurtma vaqtini (`prev_booked_at` via `LAG`) hamda keyingi buyurtma summasini (`next_amount` via `LEAD`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "For each `passenger_id` ordered by `booked_at ASC, booking_id ASC`, display `prev_booked_at` (`LAG`) and `next_amount` (`LEAD`). Sort by `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC.\nTables: `booking`",
    "taskRu": "Для каждого `passenger_id` по `booked_at, booking_id` выведите время прошлой брони (`prev_booked_at` через `LAG`) и сумму следующей (`next_amount` через `LEAD`; `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "Har bir yo'lovchining buyurtmalari orasidan oldingi buyurtma vaqtini (`prev_booked_at` via `LAG`) hamda keyingi buyurtma summasini (`next_amount` via `LEAD`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 57,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "flight"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #57",
    "titleEn": "LAG & LEAD Row Navigation #57",
    "titleRu": "Навигация LAG и LEAD #57",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT f.flight_id, f.flight_no, f.aircraft_id, f.scheduled_departure, LEAD(f.scheduled_departure) OVER (PARTITION BY f.aircraft_id ORDER BY f.scheduled_departure ASC, f.flight_id ASC) AS next_ac_dep FROM flight f WHERE f.status = 'COMPLETED' ORDER BY f.aircraft_id ASC, f.scheduled_departure ASC, f.flight_id ASC",
    "taskUz": "`'COMPLETED'` reyslarda har bir samolyot (`aircraft_id`) navbatdagi marta qachon uchishini (`next_ac_dep` via `LEAD`) `scheduled_departure, flight_id` tartibida chiqaring (`aircraft_id` ASC, `scheduled_departure` ASC, `flight_id` ASC).\nManba: `flight`",
    "taskEn": "On `'COMPLETED'` flights, show each aircraft's next scheduled departure `next_ac_dep` (`LEAD` partitioned by `aircraft_id` ordered by `scheduled_departure, flight_id`). Sort by `aircraft_id` ASC, `scheduled_departure` ASC, `flight_id` ASC.\nTables: `flight`",
    "taskRu": "Для `'COMPLETED'` рейсов покажите следующий вылет этого же борта `next_ac_dep` через `LEAD` (`aircraft_id` ASC, `scheduled_departure` ASC, `flight_id` ASC).\nТаблицы: `flight`",
    "task": "`'COMPLETED'` reyslarda har bir samolyot (`aircraft_id`) navbatdagi marta qachon uchishini (`next_ac_dep` via `LEAD`) `scheduled_departure, flight_id` tartibida chiqaring (`aircraft_id` ASC, `scheduled_departure` ASC, `flight_id` ASC).\nManba: `flight`"
  },
  {
    "id": 58,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "route"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #58",
    "titleEn": "LAG & LEAD Row Navigation #58",
    "titleRu": "Навигация LAG и LEAD #58",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT route_id, origin_code, destination_code, distance_km, LAG(distance_km, 2, 0) OVER (PARTITION BY origin_code ORDER BY distance_km DESC, route_id ASC) AS two_longer_km FROM route ORDER BY origin_code ASC, distance_km DESC, route_id ASC",
    "taskUz": "2 qadam siljish: har bir `origin_code` dan chiquvchi yo'nalishlar orasida o'zidan `2` pog'ona uzunroq yo'nalish masofasini (`two_longer_km` = `LAG(distance_km, 2, 0)`) chiqaring (`origin_code` ASC, `distance_km` DESC, `route_id` ASC).\nManba: `route`",
    "taskEn": "Use offset 2 (`LAG(distance_km, 2, 0)`) per `origin_code` ordered by `distance_km DESC, route_id ASC` to fetch `two_longer_km`. Sort by `origin_code` ASC, `distance_km` DESC, `route_id` ASC.\nTables: `route`",
    "taskRu": "Используйте сдвиг 2: `LAG(distance_km, 2, 0)` внутри `origin_code` по `distance_km DESC, route_id ASC` как `two_longer_km` (`origin_code` ASC, `distance_km` DESC, `route_id` ASC).\nТаблицы: `route`",
    "task": "2 qadam siljish: har bir `origin_code` dan chiquvchi yo'nalishlar orasida o'zidan `2` pog'ona uzunroq yo'nalish masofasini (`two_longer_km` = `LAG(distance_km, 2, 0)`) chiqaring (`origin_code` ASC, `distance_km` DESC, `route_id` ASC).\nManba: `route`"
  },
  {
    "id": 59,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "ticket"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #59",
    "titleEn": "LAG & LEAD Row Navigation #59",
    "titleRu": "Навигация LAG и LEAD #59",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT ticket_id, fare_class, price, LEAD(price) OVER (PARTITION BY fare_class ORDER BY price ASC, ticket_id ASC) - price AS step_to_next FROM ticket ORDER BY fare_class ASC, price ASC, ticket_id ASC",
    "taskUz": "Har bir `fare_class` ichida narxlar o'sish tartibida (`price ASC, ticket_id ASC`) keyingi chiptagacha bo'lgan narx farqini (`step_to_next` = `LEAD(price) - price`) chiqaring (`fare_class` ASC, `price` ASC, `ticket_id` ASC).\nManba: `ticket`",
    "taskEn": "Within each `fare_class` ordered by `price ASC, ticket_id ASC`, compute `step_to_next` (`LEAD(price) - price`). Sort by `fare_class` ASC, `price` ASC, `ticket_id` ASC.\nTables: `ticket`",
    "taskRu": "Внутри каждого `fare_class` по возрастанию цены вычислите шаг до следующего билета `step_to_next` (`LEAD(price) - price`; `fare_class` ASC, `price` ASC, `ticket_id` ASC).\nТаблицы: `ticket`",
    "task": "Har bir `fare_class` ichida narxlar o'sish tartibida (`price ASC, ticket_id ASC`) keyingi chiptagacha bo'lgan narx farqini (`step_to_next` = `LEAD(price) - price`) chiqaring (`fare_class` ASC, `price` ASC, `ticket_id` ASC).\nManba: `ticket`"
  },
  {
    "id": 60,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "booking"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #60",
    "titleEn": "LAG & LEAD Row Navigation #60",
    "titleRu": "Навигация LAG и LEAD #60",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT booking_id, channel, booked_at, total_amount, LAG(total_amount, 1, 0) OVER (PARTITION BY channel ORDER BY booked_at ASC, booking_id ASC) AS prev_ch_amt FROM booking WHERE status = 'CONFIRMED' ORDER BY channel ASC, booked_at ASC, booking_id ASC",
    "taskUz": "`'CONFIRMED'` buyurtmalarda har bir `channel` bo'yicha oldingi buyurtma summasini (`prev_ch_amt` via `LAG(..., 1, 0)`) chiqaring (`channel` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "For `'CONFIRMED'` bookings, display `prev_ch_amt` using `LAG(total_amount, 1, 0)` per `channel` ordered by `booked_at ASC, booking_id ASC`. Sort by `channel` ASC, `booked_at` ASC, `booking_id` ASC.\nTables: `booking`",
    "taskRu": "Для `'CONFIRMED'` броней выведите `prev_ch_amt` через `LAG(total_amount, 1, 0)` в каждом `channel` (`channel` ASC, `booked_at` ASC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "`'CONFIRMED'` buyurtmalarda har bir `channel` bo'yicha oldingi buyurtma summasini (`prev_ch_amt` via `LAG(..., 1, 0)`) chiqaring (`channel` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 61,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "flight",
      "route"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #61",
    "titleEn": "LAG & LEAD Row Navigation #61",
    "titleRu": "Навигация LAG и LEAD #61",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT r.route_id, r.origin_code, r.destination_code, f.flight_id, f.scheduled_departure, LAG(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure ASC, f.flight_id ASC) AS prev_dest_dep FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' ORDER BY r.destination_code ASC, f.scheduled_departure ASC, f.flight_id ASC",
    "taskUz": "`flight` va `route` dan `'COMPLETED'` reyslar uchun bir xil qo'nish aeroportiga (`destination_code`) uchgan oldingi reys vaqtini (`prev_dest_dep` via `LAG`) chiqaring (`destination_code` ASC, `scheduled_departure` ASC, `flight_id` ASC).\nManba: `flight, route`",
    "taskEn": "Join `flight` and `route` for `'COMPLETED'` flights and return the previous flight's departure to the same `destination_code` (`prev_dest_dep` via `LAG`). Sort by `destination_code` ASC, `scheduled_departure` ASC, `flight_id` ASC.\nTables: `flight, route`",
    "taskRu": "Соедините `flight` и `route` для `'COMPLETED'` рейсов и выведите время прошлого вылета в тот же `destination_code` (`prev_dest_dep` через `LAG`; `destination_code` ASC, `scheduled_departure` ASC, `flight_id` ASC).\nТаблицы: `flight, route`",
    "task": "`flight` va `route` dan `'COMPLETED'` reyslar uchun bir xil qo'nish aeroportiga (`destination_code`) uchgan oldingi reys vaqtini (`prev_dest_dep` via `LAG`) chiqaring (`destination_code` ASC, `scheduled_departure` ASC, `flight_id` ASC).\nManba: `flight, route`"
  },
  {
    "id": 62,
    "sector": 2,
    "difficulty": "Medium",
    "source": "W7 S2 • LAG & LEAD Navigation",
    "tables": [
      "airport"
    ],
    "title": "LAG / LEAD Qo'shni Qatorlar #62",
    "titleEn": "LAG & LEAD Row Navigation #62",
    "titleRu": "Навигация LAG и LEAD #62",
    "hint": "`LAG(col, offset, default)` orqaga, `LEAD(col, offset, default)` oldinga qaraydi. `ORDER BY` bo'lmasa qo'shni qator tartibi noaniq bo'lib qoladi!",
    "hintEn": "`LAG()` reads previous rows; `LEAD()` reads following rows. Always include a unique tie-breaker inside `OVER (ORDER BY ...)`.",
    "hintRu": "`LAG()` смотрит назад, `LEAD()` — вперёд. Обязательно добавляйте уникальный столбец в `ORDER BY`.",
    "expectedSql": "SELECT a.country_code, a.airport_code, a.opened_year, a.opened_year - LAG(a.opened_year) OVER (PARTITION BY a.country_code ORDER BY a.opened_year ASC, a.airport_code ASC) AS years_since_prev_ap FROM airport a ORDER BY a.country_code ASC, a.opened_year ASC, a.airport_code ASC",
    "taskUz": "`airport` da har bir davlat (`country_code`) ichida oldingi aeroport ochilganidan keyin necha yil o'tib keyingisi ochilganini (`years_since_prev_ap` = `opened_year - LAG(opened_year)`) chiqaring (`country_code` ASC, `opened_year` ASC, `airport_code` ASC).\nManba: `airport`",
    "taskEn": "Within each `country_code` in `airport` ordered by `opened_year ASC, airport_code ASC`, calculate `years_since_prev_ap` (`opened_year - LAG(opened_year)`). Sort by `country_code` ASC, `opened_year` ASC, `airport_code` ASC.\nTables: `airport`",
    "taskRu": "В `airport` по каждой стране (`opened_year ASC, airport_code ASC`) вычислите число лет с открытия прошлого аэропорта (`years_since_prev_ap`; `country_code` ASC, `opened_year` ASC, `airport_code` ASC).\nТаблицы: `airport`",
    "task": "`airport` da har bir davlat (`country_code`) ichida oldingi aeroport ochilganidan keyin necha yil o'tib keyingisi ochilganini (`years_since_prev_ap` = `opened_year - LAG(opened_year)`) chiqaring (`country_code` ASC, `opened_year` ASC, `airport_code` ASC).\nManba: `airport`"
  },
  {
    "id": 63,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Sliding Window Frames",
    "tables": [
      "maintenance_event"
    ],
    "title": "Sirpanuvchi Oyna Ramkalari (ROWS BETWEEN) #63",
    "titleEn": "Sliding Window Frames (ROWS BETWEEN) #63",
    "titleRu": "Скользящие фреймы (ROWS BETWEEN) #63",
    "hint": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` — aniq qatorlar oynasi; `1 PRECEDING` bilan tugatish joriy qatorni hisobdan chiqaradi.",
    "hintEn": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` sets exact row offsets; ending at `1 PRECEDING` excludes the current row.",
    "hintRu": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` задаёт точные границы в строках; `AND 1 PRECEDING` исключает текущую строку.",
    "expectedSql": "SELECT event_id, event_date, cost, ROUND(AVG(cost) OVER (ORDER BY event_date ASC, event_id ASC ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS mov_avg_3 FROM maintenance_event ORDER BY event_date ASC, event_id ASC",
    "taskUz": "`maintenance_event` da `event_date, event_id` tartibida oxirgi 3 ta hodisaning (joriy + oldingi 2 ta: `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`) sirpanuvchi o'rtacha narxini (`mov_avg_3`, 2 kasr) chiqaring (`event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`",
    "taskEn": "Compute a 3-event rolling average cost (`mov_avg_3`, 2 dec) over `maintenance_event` using `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` ordered by `event_date ASC, event_id ASC`.\nTables: `maintenance_event`",
    "taskRu": "Вычислите скользящее среднее за 3 события (`mov_avg_3`, 2 знака) по `maintenance_event` с `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` (`event_date` ASC, `event_id` ASC).\nТаблицы: `maintenance_event`",
    "task": "`maintenance_event` da `event_date, event_id` tartibida oxirgi 3 ta hodisaning (joriy + oldingi 2 ta: `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`) sirpanuvchi o'rtacha narxini (`mov_avg_3`, 2 kasr) chiqaring (`event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`"
  },
  {
    "id": 64,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Sliding Window Frames",
    "tables": [
      "maintenance_event"
    ],
    "title": "Sirpanuvchi Oyna Ramkalari (ROWS BETWEEN) #64",
    "titleEn": "Sliding Window Frames (ROWS BETWEEN) #64",
    "titleRu": "Скользящие фреймы (ROWS BETWEEN) #64",
    "hint": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` — aniq qatorlar oynasi; `1 PRECEDING` bilan tugatish joriy qatorni hisobdan chiqaradi.",
    "hintEn": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` sets exact row offsets; ending at `1 PRECEDING` excludes the current row.",
    "hintRu": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` задаёт точные границы в строках; `AND 1 PRECEDING` исключает текущую строку.",
    "expectedSql": "SELECT event_id, event_date, cost, ROUND(AVG(cost) OVER (ORDER BY event_date ASC, event_id ASC ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING), 2) AS avg_prev_3, COUNT(*) OVER (ORDER BY event_date ASC, event_id ASC ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING) AS prev_cnt FROM maintenance_event ORDER BY event_date ASC, event_id ASC",
    "taskUz": "S07 C10 uslubida (`CURRENT ROW` kirmaydi!): har bir hodisa uchun o'zidan OLDINGI 3 ta hodisaning o'rtacha narxi (`avg_prev_3`, 2 kasr) va ularning sonini (`prev_cnt`) `ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING` ramkasi bilan chiqaring (`event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`",
    "taskEn": "S07 Challenge C10 style (excluding current row!): compute average cost of the previous 3 events (`avg_prev_3`, 2 dec) and count of available prior events (`prev_cnt`) using `ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING` (`event_date` ASC, `event_id` ASC).\nTables: `maintenance_event`",
    "taskRu": "В стиле S07 C10 (без текущей строки!): посчитайте среднюю стоимость 3 предыдущих событий (`avg_prev_3`, 2 знака) и их число (`prev_cnt`) с фреймом `ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING` (`event_date` ASC, `event_id` ASC).\nТаблицы: `maintenance_event`",
    "task": "S07 C10 uslubida (`CURRENT ROW` kirmaydi!): har bir hodisa uchun o'zidan OLDINGI 3 ta hodisaning o'rtacha narxi (`avg_prev_3`, 2 kasr) va ularning sonini (`prev_cnt`) `ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING` ramkasi bilan chiqaring (`event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`"
  },
  {
    "id": 65,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Sliding Window Frames",
    "tables": [
      "employee"
    ],
    "title": "Sirpanuvchi Oyna Ramkalari (ROWS BETWEEN) #65",
    "titleEn": "Sliding Window Frames (ROWS BETWEEN) #65",
    "titleRu": "Скользящие фреймы (ROWS BETWEEN) #65",
    "hint": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` — aniq qatorlar oynasi; `1 PRECEDING` bilan tugatish joriy qatorni hisobdan chiqaradi.",
    "hintEn": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` sets exact row offsets; ending at `1 PRECEDING` excludes the current row.",
    "hintRu": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` задаёт точные границы в строках; `AND 1 PRECEDING` исключает текущую строку.",
    "expectedSql": "SELECT emp_id, last_name, hire_date, salary, ROUND(AVG(salary) OVER (ORDER BY hire_date ASC, emp_id ASC ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING), 2) AS centered_3_avg FROM employee ORDER BY hire_date ASC, emp_id ASC",
    "taskUz": "Markazlashgan 3-qatorli oyna: har bir xodim uchun o'zi, oldingi va keyingi hamkasbining (`ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING`) o'rtacha maoshini (`centered_3_avg`, 2 kasr) `hire_date, emp_id` tartibida chiqaring (`hire_date` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Compute a centered 3-row moving salary average (`centered_3_avg`, 2 dec) over `employee` using `ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING` ordered by `hire_date ASC, emp_id ASC`.\nTables: `employee`",
    "taskRu": "Вычислите центрированное скользящее среднее зарплаты по 3 сотрудникам (`centered_3_avg`, 2 знака) через `ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING` (`hire_date` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "Markazlashgan 3-qatorli oyna: har bir xodim uchun o'zi, oldingi va keyingi hamkasbining (`ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING`) o'rtacha maoshini (`centered_3_avg`, 2 kasr) `hire_date, emp_id` tartibida chiqaring (`hire_date` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 66,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Sliding Window Frames",
    "tables": [
      "booking"
    ],
    "title": "Sirpanuvchi Oyna Ramkalari (ROWS BETWEEN) #66",
    "titleEn": "Sliding Window Frames (ROWS BETWEEN) #66",
    "titleRu": "Скользящие фреймы (ROWS BETWEEN) #66",
    "hint": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` — aniq qatorlar oynasi; `1 PRECEDING` bilan tugatish joriy qatorni hisobdan chiqaradi.",
    "hintEn": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` sets exact row offsets; ending at `1 PRECEDING` excludes the current row.",
    "hintRu": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` задаёт точные границы в строках; `AND 1 PRECEDING` исключает текущую строку.",
    "expectedSql": "SELECT booking_id, channel, booked_at, total_amount, SUM(total_amount) OVER (PARTITION BY channel ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS roll3_ch_sum FROM booking WHERE status = 'CONFIRMED' ORDER BY channel ASC, booked_at ASC, booking_id ASC",
    "taskUz": "`'CONFIRMED'` buyurtmalarda har bir `channel` ichida ketma-ket `3` ta buyurtmaning sirpanuvchi yig'indisini (`roll3_ch_sum` via `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`) chiqaring (`channel` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "For `'CONFIRMED'` bookings, compute the rolling 3-booking sum (`roll3_ch_sum`) inside each `channel` using `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` (`channel` ASC, `booked_at` ASC, `booking_id` ASC).\nTables: `booking`",
    "taskRu": "Для `'CONFIRMED'` броней посчитайте скользящую сумму за 3 последние брони в каждом `channel` (`roll3_ch_sum`, фрейм `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`; `channel` ASC, `booked_at` ASC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "`'CONFIRMED'` buyurtmalarda har bir `channel` ichida ketma-ket `3` ta buyurtmaning sirpanuvchi yig'indisini (`roll3_ch_sum` via `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`) chiqaring (`channel` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 67,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Sliding Window Frames",
    "tables": [
      "maintenance_event"
    ],
    "title": "Sirpanuvchi Oyna Ramkalari (ROWS BETWEEN) #67",
    "titleEn": "Sliding Window Frames (ROWS BETWEEN) #67",
    "titleRu": "Скользящие фреймы (ROWS BETWEEN) #67",
    "hint": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` — aniq qatorlar oynasi; `1 PRECEDING` bilan tugatish joriy qatorni hisobdan chiqaradi.",
    "hintEn": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` sets exact row offsets; ending at `1 PRECEDING` excludes the current row.",
    "hintRu": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` задаёт точные границы в строках; `AND 1 PRECEDING` исключает текущую строку.",
    "expectedSql": "SELECT event_id, aircraft_id, event_date, cost, MAX(cost) OVER (PARTITION BY aircraft_id ORDER BY event_date ASC, event_id ASC ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS max_last_2 FROM maintenance_event ORDER BY aircraft_id ASC, event_date ASC, event_id ASC",
    "taskUz": "Har bir samolyot (`aircraft_id`) bo'yicha oxirgi 2 ta texnik xizmat hodisasi ichidagi eng qimmatini (`max_last_2` via `ROWS BETWEEN 1 PRECEDING AND CURRENT ROW`) toping (`aircraft_id` ASC, `event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`",
    "taskEn": "Per `aircraft_id`, find the maximum cost across the current and immediately preceding event (`max_last_2` via `ROWS BETWEEN 1 PRECEDING AND CURRENT ROW`). Sort by `aircraft_id` ASC, `event_date` ASC, `event_id` ASC.\nTables: `maintenance_event`",
    "taskRu": "По каждому `aircraft_id` найдите максимум стоимости из текущей и предыдущей записи (`max_last_2` через `ROWS BETWEEN 1 PRECEDING AND CURRENT ROW`; `aircraft_id` ASC, `event_date` ASC, `event_id` ASC).\nТаблицы: `maintenance_event`",
    "task": "Har bir samolyot (`aircraft_id`) bo'yicha oxirgi 2 ta texnik xizmat hodisasi ichidagi eng qimmatini (`max_last_2` via `ROWS BETWEEN 1 PRECEDING AND CURRENT ROW`) toping (`aircraft_id` ASC, `event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`"
  },
  {
    "id": 68,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Sliding Window Frames",
    "tables": [
      "employee"
    ],
    "title": "Sirpanuvchi Oyna Ramkalari (ROWS BETWEEN) #68",
    "titleEn": "Sliding Window Frames (ROWS BETWEEN) #68",
    "titleRu": "Скользящие фреймы (ROWS BETWEEN) #68",
    "hint": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` — aniq qatorlar oynasi; `1 PRECEDING` bilan tugatish joriy qatorni hisobdan chiqaradi.",
    "hintEn": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` sets exact row offsets; ending at `1 PRECEDING` excludes the current row.",
    "hintRu": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` задаёт точные границы в строках; `AND 1 PRECEDING` исключает текущую строку.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, salary, SUM(salary) OVER (PARTITION BY base_airport ORDER BY salary ASC, emp_id ASC ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING) AS remaining_payroll FROM employee ORDER BY base_airport ASC, salary ASC, emp_id ASC",
    "taskUz": "Oldinga qarovchi ramka (`CURRENT ROW AND UNBOUNDED FOLLOWING`): har bir `base_airport` da joriy xodimdan boshlab oxirigacha qolgan maoshlar yig'indisini (`remaining_payroll`) chiqaring (`base_airport` ASC, `salary` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Use forward-looking `ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` per `base_airport` ordered by `salary ASC, emp_id ASC` to sum salaries from current employee to the highest earner (`remaining_payroll`). Sort by `base_airport` ASC, `salary` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Используйте рамку `ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` в каждом `base_airport` для подсчёта оставшегося фонда `remaining_payroll` (`base_airport` ASC, `salary` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "Oldinga qarovchi ramka (`CURRENT ROW AND UNBOUNDED FOLLOWING`): har bir `base_airport` da joriy xodimdan boshlab oxirigacha qolgan maoshlar yig'indisini (`remaining_payroll`) chiqaring (`base_airport` ASC, `salary` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 69,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Sliding Window Frames",
    "tables": [
      "booking"
    ],
    "title": "Sirpanuvchi Oyna Ramkalari (ROWS BETWEEN) #69",
    "titleEn": "Sliding Window Frames (ROWS BETWEEN) #69",
    "titleRu": "Скользящие фреймы (ROWS BETWEEN) #69",
    "hint": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` — aniq qatorlar oynasi; `1 PRECEDING` bilan tugatish joriy qatorni hisobdan chiqaradi.",
    "hintEn": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` sets exact row offsets; ending at `1 PRECEDING` excludes the current row.",
    "hintRu": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` задаёт точные границы в строках; `AND 1 PRECEDING` исключает текущую строку.",
    "expectedSql": "SELECT booking_id, passenger_id, booked_at, total_amount, ROUND(AVG(total_amount) OVER (PARTITION BY passenger_id ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING), 2) AS avg_prior_3 FROM booking ORDER BY passenger_id ASC, booked_at ASC, booking_id ASC",
    "taskUz": "Har bir yo'lovchining joriy buyurtmasigacha bo'lgan oldingi `3` ta buyurtmasi o'rtacha summasini (`avg_prior_3`, 2 kasr, `ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "Per `passenger_id`, compute the average of up to 3 prior bookings (`avg_prior_3`, 2 dec) excluding the current booking via `ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING` (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nTables: `booking`",
    "taskRu": "Для каждого `passenger_id` вычислите среднее до 3 прошлых броней (`avg_prior_3`, 2 знака) без учёта текущей через `ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING` (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "Har bir yo'lovchining joriy buyurtmasigacha bo'lgan oldingi `3` ta buyurtmasi o'rtacha summasini (`avg_prior_3`, 2 kasr, `ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 70,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Sliding Window Frames",
    "tables": [
      "ticket"
    ],
    "title": "Sirpanuvchi Oyna Ramkalari (ROWS BETWEEN) #70",
    "titleEn": "Sliding Window Frames (ROWS BETWEEN) #70",
    "titleRu": "Скользящие фреймы (ROWS BETWEEN) #70",
    "hint": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` — aniq qatorlar oynasi; `1 PRECEDING` bilan tugatish joriy qatorni hisobdan chiqaradi.",
    "hintEn": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` sets exact row offsets; ending at `1 PRECEDING` excludes the current row.",
    "hintRu": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` задаёт точные границы в строках; `AND 1 PRECEDING` исключает текущую строку.",
    "expectedSql": "SELECT ticket_id, flight_id, price, MIN(price) OVER (PARTITION BY flight_id ORDER BY ticket_id ASC ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS min_3_price, MAX(price) OVER (PARTITION BY flight_id ORDER BY ticket_id ASC ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS max_3_price FROM ticket ORDER BY flight_id ASC, ticket_id ASC",
    "taskUz": "Har bir reys (`flight_id`) ichida oxirgi 3 ta sotilgan chipta orasida eng arzon (`min_3_price`) va eng qimmat (`max_3_price`) narxlarni `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` bilan chiqaring (`flight_id` ASC, `ticket_id` ASC).\nManba: `ticket`",
    "taskEn": "Within each `flight_id`, compute rolling 3-ticket `MIN(price)` (`min_3_price`) and `MAX(price)` (`max_3_price`) using `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` ordered by `ticket_id ASC`. Sort by `flight_id` ASC, `ticket_id` ASC.\nTables: `ticket`",
    "taskRu": "Внутри каждого `flight_id` найдите скользящие `min_3_price` и `max_3_price` по 3 последним билетам (`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`; `flight_id` ASC, `ticket_id` ASC).\nТаблицы: `ticket`",
    "task": "Har bir reys (`flight_id`) ichida oxirgi 3 ta sotilgan chipta orasida eng arzon (`min_3_price`) va eng qimmat (`max_3_price`) narxlarni `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` bilan chiqaring (`flight_id` ASC, `ticket_id` ASC).\nManba: `ticket`"
  },
  {
    "id": 71,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Sliding Window Frames",
    "tables": [
      "route"
    ],
    "title": "Sirpanuvchi Oyna Ramkalari (ROWS BETWEEN) #71",
    "titleEn": "Sliding Window Frames (ROWS BETWEEN) #71",
    "titleRu": "Скользящие фреймы (ROWS BETWEEN) #71",
    "hint": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` — aniq qatorlar oynasi; `1 PRECEDING` bilan tugatish joriy qatorni hisobdan chiqaradi.",
    "hintEn": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` sets exact row offsets; ending at `1 PRECEDING` excludes the current row.",
    "hintRu": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` задаёт точные границы в строках; `AND 1 PRECEDING` исключает текущую строку.",
    "expectedSql": "SELECT route_id, origin_code, distance_km, SUM(distance_km) OVER (ORDER BY distance_km ASC, route_id ASC ROWS BETWEEN 2 PRECEDING AND 2 FOLLOWING) AS win5_km FROM route ORDER BY distance_km ASC, route_id ASC",
    "taskUz": "5-qatorli sirpanuvchi oyna (`ROWS BETWEEN 2 PRECEDING AND 2 FOLLOWING`): `distance_km, route_id` tartibida joriy, oldingi 2 va keyingi 2 yo'nalishlar masofalari yig'indisini (`win5_km`) chiqaring (`distance_km` ASC, `route_id` ASC).\nManba: `route`",
    "taskEn": "Compute a 5-row centered sliding sum of `distance_km` (`win5_km`) over `route` using `ROWS BETWEEN 2 PRECEDING AND 2 FOLLOWING` ordered by `distance_km ASC, route_id ASC`.\nTables: `route`",
    "taskRu": "Вычислите скользящую сумму из 5 соседних маршрутов (`win5_km`) в `route` с фреймом `ROWS BETWEEN 2 PRECEDING AND 2 FOLLOWING` (`distance_km` ASC, `route_id` ASC).\nТаблицы: `route`",
    "task": "5-qatorli sirpanuvchi oyna (`ROWS BETWEEN 2 PRECEDING AND 2 FOLLOWING`): `distance_km, route_id` tartibida joriy, oldingi 2 va keyingi 2 yo'nalishlar masofalari yig'indisini (`win5_km`) chiqaring (`distance_km` ASC, `route_id` ASC).\nManba: `route`"
  },
  {
    "id": 72,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Sliding Window Frames",
    "tables": [
      "maintenance_event"
    ],
    "title": "Sirpanuvchi Oyna Ramkalari (ROWS BETWEEN) #72",
    "titleEn": "Sliding Window Frames (ROWS BETWEEN) #72",
    "titleRu": "Скользящие фреймы (ROWS BETWEEN) #72",
    "hint": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` — aniq qatorlar oynasi; `1 PRECEDING` bilan tugatish joriy qatorni hisobdan chiqaradi.",
    "hintEn": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` sets exact row offsets; ending at `1 PRECEDING` excludes the current row.",
    "hintRu": "`ROWS BETWEEN N PRECEDING AND M FOLLOWING` задаёт точные границы в строках; `AND 1 PRECEDING` исключает текущую строку.",
    "expectedSql": "SELECT event_id, event_type, event_date, cost, ROUND(AVG(cost) OVER (PARTITION BY event_type ORDER BY event_date ASC, event_id ASC ROWS BETWEEN 4 PRECEDING AND CURRENT ROW), 2) AS roll5_type_avg FROM maintenance_event ORDER BY event_type ASC, event_date ASC, event_id ASC",
    "taskUz": "Har bir `event_type` ichida oxirgi 5 ta hodisaning (`ROWS BETWEEN 4 PRECEDING AND CURRENT ROW`) o'rtacha xarajatini (`roll5_type_avg`, 2 kasr) chiqaring (`event_type` ASC, `event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`",
    "taskEn": "Within each `event_type`, calculate a 5-event rolling average cost (`roll5_type_avg`, 2 dec) using `ROWS BETWEEN 4 PRECEDING AND CURRENT ROW` (`event_type` ASC, `event_date` ASC, `event_id` ASC).\nTables: `maintenance_event`",
    "taskRu": "Внутри каждого `event_type` вычислите скользящее среднее по 5 событиям (`roll5_type_avg`, 2 знака) с `ROWS BETWEEN 4 PRECEDING AND CURRENT ROW` (`event_type` ASC, `event_date` ASC, `event_id` ASC).\nТаблицы: `maintenance_event`",
    "task": "Har bir `event_type` ichida oxirgi 5 ta hodisaning (`ROWS BETWEEN 4 PRECEDING AND CURRENT ROW`) o'rtacha xarajatini (`roll5_type_avg`, 2 kasr) chiqaring (`event_type` ASC, `event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`"
  },
  {
    "id": 73,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "employee"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #73",
    "titleEn": "CTE & Window Filtering #73",
    "titleRu": "CTE и фильтрация оконных функций #73",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH emp_win AS (SELECT emp_id, last_name, base_airport, salary, ROUND(AVG(salary) OVER (PARTITION BY base_airport), 2) AS base_avg, ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport), 1) AS base_pct FROM employee) SELECT emp_id, last_name, base_airport, salary, base_avg, base_pct FROM emp_win WHERE salary > base_avg ORDER BY base_airport ASC, salary DESC, emp_id ASC",
    "taskUz": "S07 8-masala: CTE (`WITH emp_win AS (...)`) ichida har bir xodim uchun `base_avg` (2 kasr) va `base_pct` (1 kasr) ni oyna funksiyasi bilan hisoblang, so'ng tashqi `SELECT` da faqat `salary > base_avg` xodimlarni chiqaring (`base_airport` ASC, `salary` DESC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "S07 Task 8: inside CTE `emp_win`, compute `base_avg` (2 dec) and `base_pct` (1 dec) per `base_airport` via window functions, then filter `WHERE salary > base_avg` outside. Sort by `base_airport` ASC, `salary` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "S07 Task 8: в CTE `emp_win` вычислите `base_avg` (2 знака) и `base_pct` (1 знак) по `base_airport`, затем отфильтруйте `WHERE salary > base_avg` снаружи (`base_airport` ASC, `salary` DESC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "S07 8-masala: CTE (`WITH emp_win AS (...)`) ichida har bir xodim uchun `base_avg` (2 kasr) va `base_pct` (1 kasr) ni oyna funksiyasi bilan hisoblang, so'ng tashqi `SELECT` da faqat `salary > base_avg` xodimlarni chiqaring (`base_airport` ASC, `salary` DESC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 74,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "employee"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #74",
    "titleEn": "CTE & Window Filtering #74",
    "titleRu": "CTE и фильтрация оконных функций #74",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH ranked AS (SELECT emp_id, last_name, base_airport, salary, DENSE_RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC) AS rnk FROM employee) SELECT emp_id, last_name, base_airport, salary, rnk FROM ranked WHERE rnk <= 2 ORDER BY base_airport ASC, rnk ASC, emp_id ASC",
    "taskUz": "Har bir `base_airport` dagi eng yuqori maoshli Top-2 (`rnk <= 2`) xodimlarni `WITH ranked AS (...)` + `DENSE_RANK()` bilan chiqaring (`emp_id`, `last_name`, `base_airport`, `salary`, `rnk`). Tartib: `base_airport` ASC, `rnk` ASC, `emp_id` ASC.\nManba: `employee`",
    "taskEn": "Using a CTE with `DENSE_RANK()`, retrieve the Top-2 highest salary ranks (`rnk <= 2`) per `base_airport` (`emp_id`, `last_name`, `base_airport`, `salary`, `rnk`). Sort by `base_airport` ASC, `rnk` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Через CTE и `DENSE_RANK()` выберите Top-2 уровней зарплаты (`rnk <= 2`) в каждом `base_airport` (`base_airport` ASC, `rnk` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "Har bir `base_airport` dagi eng yuqori maoshli Top-2 (`rnk <= 2`) xodimlarni `WITH ranked AS (...)` + `DENSE_RANK()` bilan chiqaring (`emp_id`, `last_name`, `base_airport`, `salary`, `rnk`). Tartib: `base_airport` ASC, `rnk` ASC, `emp_id` ASC.\nManba: `employee`"
  },
  {
    "id": 75,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "employee"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #75",
    "titleEn": "CTE & Window Filtering #75",
    "titleRu": "CTE и фильтрация оконных функций #75",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH first_hires AS (SELECT emp_id, last_name, base_airport, hire_date, ROW_NUMBER() OVER (PARTITION BY base_airport ORDER BY hire_date ASC, emp_id ASC) AS rn FROM employee) SELECT emp_id, last_name, base_airport, hire_date FROM first_hires WHERE rn = 1 ORDER BY base_airport ASC",
    "taskUz": "S07 2-masala: har bir `base_airport` da eng birinchi ishga olingan (`rn = 1` via `ROW_NUMBER` CTE ichida) yagona xodimni (`emp_id`, `last_name`, `base_airport`, `hire_date`) chiqaring (`base_airport` ASC).\nManba: `employee`",
    "taskEn": "S07 Task 2: use `ROW_NUMBER()` inside a CTE partitioned by `base_airport` ordered by `hire_date ASC, emp_id ASC` and filter `WHERE rn = 1` outside (`base_airport` ASC).\nTables: `employee`",
    "taskRu": "S07 Task 2: внутри CTE пронумеруйте по `hire_date ASC, emp_id ASC` в каждом `base_airport` и оставьте `WHERE rn = 1` (`base_airport` ASC).\nТаблицы: `employee`",
    "task": "S07 2-masala: har bir `base_airport` da eng birinchi ishga olingan (`rn = 1` via `ROW_NUMBER` CTE ichida) yagona xodimni (`emp_id`, `last_name`, `base_airport`, `hire_date`) chiqaring (`base_airport` ASC).\nManba: `employee`"
  },
  {
    "id": 76,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "passenger"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #76",
    "titleEn": "CTE & Window Filtering #76",
    "titleRu": "CTE и фильтрация оконных функций #76",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH dup_names AS (SELECT passenger_id, first_name, last_name, COUNT(*) OVER (PARTITION BY last_name) AS name_copies, ROW_NUMBER() OVER (PARTITION BY last_name ORDER BY passenger_id ASC) AS copy_no FROM passenger) SELECT passenger_id, first_name, last_name, name_copies, copy_no FROM dup_names WHERE name_copies > 1 ORDER BY last_name ASC, copy_no ASC",
    "taskUz": "S07 9a uslubida (duplikatlarni aniqlash): `passenger` da bir xil `last_name` ga ega barcha yo'lovchilarni `COUNT(*) OVER (PARTITION BY last_name) AS name_copies` va `ROW_NUMBER() ... AS copy_no` CTE orqali topib, faqat `name_copies > 1` larni chiqaring (`last_name` ASC, `copy_no` ASC).\nManba: `passenger`",
    "taskEn": "S07 Task 9a duplicate check: use a CTE with `COUNT(*) OVER (PARTITION BY last_name) AS name_copies` and `ROW_NUMBER() ... AS copy_no`, filtering `WHERE name_copies > 1`. Sort by `last_name` ASC, `copy_no` ASC.\nTables: `passenger`",
    "taskRu": "S07 Task 9a поиск повторов: в CTE посчитайте `name_copies` и `copy_no` по `last_name`, выведите строки с `name_copies > 1` (`last_name` ASC, `copy_no` ASC).\nТаблицы: `passenger`",
    "task": "S07 9a uslubida (duplikatlarni aniqlash): `passenger` da bir xil `last_name` ga ega barcha yo'lovchilarni `COUNT(*) OVER (PARTITION BY last_name) AS name_copies` va `ROW_NUMBER() ... AS copy_no` CTE orqali topib, faqat `name_copies > 1` larni chiqaring (`last_name` ASC, `copy_no` ASC).\nManba: `passenger`"
  },
  {
    "id": 77,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "route"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #77",
    "titleEn": "CTE & Window Filtering #77",
    "titleRu": "CTE и фильтрация оконных функций #77",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH rt_top AS (SELECT route_id, origin_code, destination_code, distance_km, RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC) AS rnk FROM route) SELECT route_id, origin_code, destination_code, distance_km, rnk FROM rt_top WHERE rnk <= 3 ORDER BY origin_code ASC, rnk ASC, route_id ASC",
    "taskUz": "Har bir `origin_code` dan chiquvchi eng uzun Top-3 yo'nalishni (`rnk <= 3` via `RANK()`) CTE bilan chiqaring (`origin_code` ASC, `rnk` ASC, `route_id` ASC).\nManba: `route`",
    "taskEn": "Use a CTE with `RANK()` to find the Top-3 longest routes (`rnk <= 3`) per `origin_code`. Sort by `origin_code` ASC, `rnk` ASC, `route_id` ASC.\nTables: `route`",
    "taskRu": "Через CTE и `RANK()` выведите Top-3 самых длинных маршрутов (`rnk <= 3`) из каждого `origin_code` (`origin_code` ASC, `rnk` ASC, `route_id` ASC).\nТаблицы: `route`",
    "task": "Har bir `origin_code` dan chiquvchi eng uzun Top-3 yo'nalishni (`rnk <= 3` via `RANK()`) CTE bilan chiqaring (`origin_code` ASC, `rnk` ASC, `route_id` ASC).\nManba: `route`"
  },
  {
    "id": 78,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "booking"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #78",
    "titleEn": "CTE & Window Filtering #78",
    "titleRu": "CTE и фильтрация оконных функций #78",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH ch_top AS (SELECT booking_id, booking_ref, channel, total_amount, ROW_NUMBER() OVER (PARTITION BY channel ORDER BY total_amount DESC, booking_id ASC) AS rn FROM booking WHERE status = 'CONFIRMED') SELECT booking_id, booking_ref, channel, total_amount, rn FROM ch_top WHERE rn <= 3 ORDER BY channel ASC, rn ASC",
    "taskUz": "Har bir savdo kanali (`channel`) bo'yicha eng qimmat `3` ta `'CONFIRMED'` buyurtmani (`rn <= 3` via `ROW_NUMBER`) CTE orqali toping (`channel` ASC, `rn` ASC).\nManba: `booking`",
    "taskEn": "Use a CTE with `ROW_NUMBER()` to select the Top-3 costliest `'CONFIRMED'` bookings (`rn <= 3`) per `channel`. Sort by `channel` ASC, `rn` ASC.\nTables: `booking`",
    "taskRu": "Через CTE и `ROW_NUMBER()` выберите Top-3 самых дорогих `'CONFIRMED'` броней (`rn <= 3`) в каждом `channel` (`channel` ASC, `rn` ASC).\nТаблицы: `booking`",
    "task": "Har bir savdo kanali (`channel`) bo'yicha eng qimmat `3` ta `'CONFIRMED'` buyurtmani (`rn <= 3` via `ROW_NUMBER`) CTE orqali toping (`channel` ASC, `rn` ASC).\nManba: `booking`"
  },
  {
    "id": 79,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "maintenance_event"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #79",
    "titleEn": "CTE & Window Filtering #79",
    "titleRu": "CTE и фильтрация оконных функций #79",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH ac_top AS (SELECT event_id, aircraft_id, event_type, cost, DENSE_RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS dr FROM maintenance_event) SELECT event_id, aircraft_id, event_type, cost, dr FROM ac_top WHERE dr <= 2 ORDER BY event_type ASC, dr ASC, event_id ASC",
    "taskUz": "Har bir texnik xizmat turi (`event_type`) bo'yicha eng qimmat Top-2 hodisalarni (`dr <= 2` via `DENSE_RANK`) CTE bilan chiqaring (`event_type` ASC, `dr` ASC, `event_id` ASC).\nManba: `maintenance_event`",
    "taskEn": "Find the Top-2 costliest maintenance events (`dr <= 2`) per `event_type` using `DENSE_RANK()` inside a CTE. Sort by `event_type` ASC, `dr` ASC, `event_id` ASC.\nTables: `maintenance_event`",
    "taskRu": "Через CTE и `DENSE_RANK()` выведите Top-2 самых дорогих событий (`dr <= 2`) в каждом `event_type` (`event_type` ASC, `dr` ASC, `event_id` ASC).\nТаблицы: `maintenance_event`",
    "task": "Har bir texnik xizmat turi (`event_type`) bo'yicha eng qimmat Top-2 hodisalarni (`dr <= 2` via `DENSE_RANK`) CTE bilan chiqaring (`event_type` ASC, `dr` ASC, `event_id` ASC).\nManba: `maintenance_event`"
  },
  {
    "id": 80,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "employee",
      "flight",
      "ticket",
      "booking"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #80",
    "titleEn": "CTE & Window Filtering #80",
    "titleRu": "CTE и фильтрация оконных функций #80",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH emp_rev AS (SELECT e.emp_id, e.last_name, SUM(b.total_amount) AS rev FROM employee e JOIN flight f ON f.captain_id = e.emp_id JOIN ticket t ON t.flight_id = f.flight_id JOIN booking b ON b.booking_id = t.booking_id GROUP BY e.emp_id, e.last_name), ranked_rev AS (SELECT emp_id, last_name, rev, SUM(rev) OVER (ORDER BY rev DESC, emp_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cum_rev, SUM(rev) OVER () AS grand_rev FROM emp_rev) SELECT emp_id, last_name, rev, ROUND(100.0 * cum_rev / grand_rev, 1) AS cum_pct FROM ranked_rev ORDER BY rev DESC, emp_id ASC",
    "taskUz": "2 bosqichli Chained CTE (`WITH emp_rev AS (...), ranked_rev AS (...)`): har bir kapitan uchgan reyslarga sotilgan chiptalar bo'yicha buyurtma daromadini (`rev`) jamlang, 2-CTE da yig'ma (`cum_rev`, `ROWS`) va jami (`grand_rev`) ni hisoblang, tashqarida `cum_pct` (1 kasr) ni chiqaring (`rev` DESC, `emp_id` ASC).\nManba: `employee, flight, ticket, booking`",
    "taskEn": "Two-step chained CTE (`emp_rev`, `ranked_rev`): aggregate revenue per captain (`rev`), compute cumulative (`ROWS`) and overall revenue in step 2, then display `cum_pct` (1 dec). Sort by `rev` DESC, `emp_id` ASC.\nTables: `employee, flight, ticket, booking`",
    "taskRu": "Двухшаговый CTE (`emp_rev`, `ranked_rev`): посчитайте выручку по капитанам (`rev`), накопительный итог `ROWS` и общую выручку, затем выведите `cum_pct` (1 знак; `rev` DESC, `emp_id` ASC).\nТаблицы: `employee, flight, ticket, booking`",
    "task": "2 bosqichli Chained CTE (`WITH emp_rev AS (...), ranked_rev AS (...)`): har bir kapitan uchgan reyslarga sotilgan chiptalar bo'yicha buyurtma daromadini (`rev`) jamlang, 2-CTE da yig'ma (`cum_rev`, `ROWS`) va jami (`grand_rev`) ni hisoblang, tashqarida `cum_pct` (1 kasr) ni chiqaring (`rev` DESC, `emp_id` ASC).\nManba: `employee, flight, ticket, booking`"
  },
  {
    "id": 81,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "route",
      "flight",
      "ticket"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #81",
    "titleEn": "CTE & Window Filtering #81",
    "titleRu": "CTE и фильтрация оконных функций #81",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH route_rev AS (SELECT r.route_id, r.origin_code, r.destination_code, SUM(t.price) AS rev FROM route r JOIN flight f ON f.route_id = r.route_id JOIN ticket t ON t.flight_id = f.flight_id GROUP BY r.route_id, r.origin_code, r.destination_code), pareto AS (SELECT route_id, origin_code, destination_code, rev, ROUND(100.0 * SUM(rev) OVER (ORDER BY rev DESC, route_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) / SUM(rev) OVER (), 1) AS cum_pct FROM route_rev) SELECT route_id, origin_code, destination_code, rev, cum_pct FROM pareto WHERE cum_pct <= 50.0 ORDER BY rev DESC, route_id ASC",
    "taskUz": "S07 C4 Pareto qoidasi: `route_rev` CTE da har bir yo'nalish tushumini (`SUM(t.price)`) hisoblang, `pareto` CTE da kamayish tartibida yig'ma foiz (`cum_pct`, 1 kasr) toping va tushumning birinchi `50%` ini beruvchi (`cum_pct <= 50.0`) asosiy yo'nalishlarni chiqaring (`rev` DESC, `route_id` ASC).\nManba: `route, flight, ticket`",
    "taskEn": "S07 C4 Pareto analysis: aggregate route ticket revenue (`rev`) in CTE 1, compute cumulative percentage `cum_pct` (1 dec, `ROWS`) in CTE 2, and filter top routes contributing the first 50% (`WHERE cum_pct <= 50.0`). Sort by `rev` DESC, `route_id` ASC.\nTables: `route, flight, ticket`",
    "taskRu": "S07 C4 Парето-анализ: соберите выручку маршрутов в 1-м CTE, вычислите накопительный процент `cum_pct` (1 знак) во 2-м CTE и оставьте лидеров, дающих первые 50% (`WHERE cum_pct <= 50.0`; `rev` DESC, `route_id` ASC).\nТаблицы: `route, flight, ticket`",
    "task": "S07 C4 Pareto qoidasi: `route_rev` CTE da har bir yo'nalish tushumini (`SUM(t.price)`) hisoblang, `pareto` CTE da kamayish tartibida yig'ma foiz (`cum_pct`, 1 kasr) toping va tushumning birinchi `50%` ini beruvchi (`cum_pct <= 50.0`) asosiy yo'nalishlarni chiqaring (`rev` DESC, `route_id` ASC).\nManba: `route, flight, ticket`"
  },
  {
    "id": 82,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "flight",
      "route",
      "aircraft"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #82",
    "titleEn": "CTE & Window Filtering #82",
    "titleRu": "CTE и фильтрация оконных функций #82",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH flt_stats AS (SELECT f.aircraft_id, COUNT(*) AS flts, SUM(r.distance_km) AS total_km FROM flight f JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' GROUP BY f.aircraft_id), with_avg AS (SELECT fs.aircraft_id, a.registration, a.type_code, fs.flts, fs.total_km, ROUND(AVG(fs.total_km) OVER (PARTITION BY a.type_code), 1) AS type_avg_km FROM flt_stats fs JOIN aircraft a ON a.aircraft_id = fs.aircraft_id) SELECT aircraft_id, registration, type_code, flts, total_km, type_avg_km FROM with_avg WHERE total_km > type_avg_km ORDER BY total_km DESC, aircraft_id ASC",
    "taskUz": "2 bosqichli CTE: `'COMPLETED'` reyslarda har bir samolyot uchgan jami masofani (`total_km`) hisoblab, o'z rusumi (`type_code`) o'rtacha masofasidan (`type_avg_km`, 1 kasr) ko'proq uchgan samolyotlarni chiqaring (`total_km` DESC, `aircraft_id` ASC).\nManba: `flight, route, aircraft`",
    "taskEn": "Chained CTE: compute `'COMPLETED'` total distance per aircraft (`total_km`), compare against per-`type_code` window average `type_avg_km` (1 dec), and filter `WHERE total_km > type_avg_km`. Sort by `total_km` DESC, `aircraft_id` ASC.\nTables: `flight, route, aircraft`",
    "taskRu": "Цепочка CTE: найдите общий пробег борта на завершённых рейсах (`total_km`), сравните со средним по `type_code` (`type_avg_km`, 1 знак) и выведите где `total_km > type_avg_km` (`total_km` DESC, `aircraft_id` ASC).\nТаблицы: `flight, route, aircraft`",
    "task": "2 bosqichli CTE: `'COMPLETED'` reyslarda har bir samolyot uchgan jami masofani (`total_km`) hisoblab, o'z rusumi (`type_code`) o'rtacha masofasidan (`type_avg_km`, 1 kasr) ko'proq uchgan samolyotlarni chiqaring (`total_km` DESC, `aircraft_id` ASC).\nManba: `flight, route, aircraft`"
  },
  {
    "id": 83,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "flight",
      "ticket"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #83",
    "titleEn": "CTE & Window Filtering #83",
    "titleRu": "CTE и фильтрация оконных функций #83",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH cls_totals AS (SELECT f.route_id, t.fare_class, SUM(t.price) AS cls_rev FROM flight f JOIN ticket t ON t.flight_id = f.flight_id GROUP BY f.route_id, t.fare_class), ranked_cls AS (SELECT route_id, fare_class, cls_rev, ROW_NUMBER() OVER (PARTITION BY route_id ORDER BY cls_rev DESC, fare_class ASC) AS rn FROM cls_totals) SELECT route_id, fare_class, cls_rev FROM ranked_cls WHERE rn = 1 ORDER BY cls_rev DESC, route_id ASC",
    "taskUz": "2 bosqichli CTE: har bir `route_id` uchun eng ko'p chipta daromadi keltirgan bitta `fare_class` ni (`rn = 1` via `ROW_NUMBER`) toping (`route_id`, `fare_class`, `cls_rev`). Tartib: `cls_rev` DESC, `route_id` ASC.\nManba: `flight, ticket`",
    "taskEn": "Two-step CTE: find the top revenue-generating `fare_class` (`rn = 1`) for every `route_id` (`route_id`, `fare_class`, `cls_rev`). Sort by `cls_rev` DESC, `route_id` ASC.\nTables: `flight, ticket`",
    "taskRu": "Двухшаговый CTE: найдите самый доходный класс билетов (`rn = 1`) для каждого `route_id` (`cls_rev` DESC, `route_id` ASC).\nТаблицы: `flight, ticket`",
    "task": "2 bosqichli CTE: har bir `route_id` uchun eng ko'p chipta daromadi keltirgan bitta `fare_class` ni (`rn = 1` via `ROW_NUMBER`) toping (`route_id`, `fare_class`, `cls_rev`). Tartib: `cls_rev` DESC, `route_id` ASC.\nManba: `flight, ticket`"
  },
  {
    "id": 84,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "employee",
      "salary_band"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #84",
    "titleEn": "CTE & Window Filtering #84",
    "titleRu": "CTE и фильтрация оконных функций #84",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH salary_bands AS (SELECT e.emp_id, e.last_name, e.salary, s.band_name, DENSE_RANK() OVER (PARTITION BY s.band_name ORDER BY e.salary DESC) AS band_rnk FROM employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary) SELECT emp_id, last_name, band_name, salary, band_rnk FROM salary_bands WHERE band_rnk = 1 ORDER BY salary DESC, emp_id ASC",
    "taskUz": "CTE + Non-Equi JOIN: har bir maosh darajasi (`salary_band.band_name`) ichida eng yuqori maosh oluvchi xodimlarni (`band_rnk = 1` via `DENSE_RANK`) chiqaring (`emp_id`, `last_name`, `band_name`, `salary`, `band_rnk`). Tartib: `salary` DESC, `emp_id` ASC.\nManba: `employee, salary_band`",
    "taskEn": "CTE + non-equi join: join `employee` to `salary_band` with `BETWEEN`, rank inside `band_name` using `DENSE_RANK()`, and return the top rank (`band_rnk = 1`). Sort by `salary` DESC, `emp_id` ASC.\nTables: `employee, salary_band`",
    "taskRu": "CTE + `BETWEEN`: соедините `employee` и `salary_band`, проранжируйте по `band_name` и выберите лидеров (`band_rnk = 1`; `salary` DESC, `emp_id` ASC).\nТаблицы: `employee, salary_band`",
    "task": "CTE + Non-Equi JOIN: har bir maosh darajasi (`salary_band.band_name`) ichida eng yuqori maosh oluvchi xodimlarni (`band_rnk = 1` via `DENSE_RANK`) chiqaring (`emp_id`, `last_name`, `band_name`, `salary`, `band_rnk`). Tartib: `salary` DESC, `emp_id` ASC.\nManba: `employee, salary_band`"
  },
  {
    "id": 85,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "passenger",
      "country"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #85",
    "titleEn": "CTE & Window Filtering #85",
    "titleRu": "CTE и фильтрация оконных функций #85",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH country_pax AS (SELECT country_code, COUNT(*) AS pax_cnt FROM passenger GROUP BY country_code), with_share AS (SELECT c.country_code, c.country_name, cp.pax_cnt, RANK() OVER (ORDER BY cp.pax_cnt DESC) AS pax_rank FROM country c JOIN country_pax cp ON cp.country_code = c.country_code) SELECT country_code, country_name, pax_cnt, pax_rank FROM with_share WHERE pax_rank <= 5 ORDER BY pax_rank ASC, country_code ASC",
    "taskUz": "2 bosqichli CTE: yo'lovchilar soni (`pax_cnt`) bo'yicha Top-5 davlatlarni (`pax_rank <= 5` via `RANK()`) `country` jadvali bilan birga chiqaring (`country_code`, `country_name`, `pax_cnt`, `pax_rank`). Tartib: `pax_rank` ASC, `country_code` ASC.\nManba: `passenger, country`",
    "taskEn": "Chained CTE: count passengers per `country_code`, rank via `RANK()`, and return the Top-5 countries (`WHERE pax_rank <= 5`). Sort by `pax_rank` ASC, `country_code` ASC.\nTables: `passenger, country`",
    "taskRu": "Цепочка CTE: посчитайте пассажиров по странам, проранжируйте и выведите Top-5 (`WHERE pax_rank <= 5`; `pax_rank` ASC, `country_code` ASC).\nТаблицы: `passenger, country`",
    "task": "2 bosqichli CTE: yo'lovchilar soni (`pax_cnt`) bo'yicha Top-5 davlatlarni (`pax_rank <= 5` via `RANK()`) `country` jadvali bilan birga chiqaring (`country_code`, `country_name`, `pax_cnt`, `pax_rank`). Tartib: `pax_rank` ASC, `country_code` ASC.\nManba: `passenger, country`"
  },
  {
    "id": 86,
    "sector": 2,
    "difficulty": "Hard",
    "source": "W7 S2 • Single & Chained CTEs",
    "tables": [
      "employee"
    ],
    "title": "CTE (WITH) va Oyna Filtrlash #86",
    "titleEn": "CTE & Window Filtering #86",
    "titleRu": "CTE и фильтрация оконных функций #86",
    "hint": "Oyna funksiyalari `WHERE` dan keyin bajarilgani uchun `WHERE rn <= 2` to'g'ridan-to'g'ri ishlamaydi — avval `WITH cte AS (...)` ichida hisoblab, keyin tashqi `WHERE` da filtrlang!",
    "hintEn": "Window functions evaluate after `WHERE` — wrap the window calculation inside `WITH cte AS (...)` and filter on the outer `WHERE`.",
    "hintRu": "Оконные функции вычисляются после `WHERE` — вынесите их в `WITH cte AS (...)` и фильтруйте во внешнем `WHERE`.",
    "expectedSql": "WITH ord_gaps AS (SELECT emp_id, last_name, base_airport, hire_date, salary, salary - LAG(salary) OVER (PARTITION BY base_airport ORDER BY hire_date ASC, emp_id ASC) AS prev_diff FROM employee) SELECT emp_id, last_name, base_airport, hire_date, salary, prev_diff FROM ord_gaps WHERE prev_diff > 0 ORDER BY base_airport ASC, prev_diff DESC, emp_id ASC",
    "taskUz": "S07 CTE qoidasi (`LAG` ni `WHERE` da ishlatib bo'lmaydi!): `ord_gaps` CTE ichida o'zidan oldingi ishga kirgan hamkasbidan ko'p maosh (`prev_diff = salary - LAG(salary)`) oluvchi xodimlarni toping va tashqarida faqat `prev_diff > 0` larni chiqaring (`base_airport` ASC, `prev_diff` DESC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Inside CTE `ord_gaps`, compute `prev_diff = salary - LAG(salary)` per `base_airport` ordered by `hire_date ASC, emp_id ASC`, then filter `WHERE prev_diff > 0` in the outer query. Sort by `base_airport` ASC, `prev_diff` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "В CTE `ord_gaps` вычислите `prev_diff = salary - LAG(salary)` по `base_airport`, затем отфильтруйте `WHERE prev_diff > 0` снаружи (`base_airport` ASC, `prev_diff` DESC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "S07 CTE qoidasi (`LAG` ni `WHERE` da ishlatib bo'lmaydi!): `ord_gaps` CTE ichida o'zidan oldingi ishga kirgan hamkasbidan ko'p maosh (`prev_diff = salary - LAG(salary)`) oluvchi xodimlarni toping va tashqarida faqat `prev_diff > 0` larni chiqaring (`base_airport` ASC, `prev_diff` DESC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 87,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #87",
    "titleEn": "Recursive CTEs (Trees & Series) #87",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #87",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE org AS (SELECT emp_id, last_name, job_title, manager_id, 1 AS lvl FROM employee WHERE manager_id IS NULL UNION ALL SELECT e.emp_id, e.last_name, e.job_title, e.manager_id, o.lvl + 1 FROM employee e JOIN org o ON e.manager_id = o.emp_id) SELECT emp_id, last_name, job_title, manager_id, lvl FROM org ORDER BY lvl ASC, emp_id ASC",
    "taskUz": "S07 C7 tashkiliy daraxt: `WITH RECURSIVE org AS (...)` bilan CEO (`manager_id IS NULL`, `lvl = 1`) dan boshlab barcha xodimlarni rahbari (`manager_id`) orqali pastga qarab aylanib chiqing (`emp_id`, `last_name`, `job_title`, `manager_id`, `lvl`). Tartib: `lvl` ASC, `emp_id` ASC.\nManba: `employee`",
    "taskEn": "S07 C7 Org Hierarchy: use `WITH RECURSIVE org` starting from the CEO (`manager_id IS NULL` as `lvl = 1`) and joining `employee e ON e.manager_id = o.emp_id` to output `emp_id`, `last_name`, `job_title`, `manager_id`, `lvl`. Sort by `lvl` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "S07 C7 Иерархия: с помощью `WITH RECURSIVE org` начните с CEO (`manager_id IS NULL`, `lvl = 1`) и пройдите вниз по дереву (`e.manager_id = o.emp_id`). Сортировка: `lvl` ASC, `emp_id` ASC.\nТаблицы: `employee`",
    "task": "S07 C7 tashkiliy daraxt: `WITH RECURSIVE org AS (...)` bilan CEO (`manager_id IS NULL`, `lvl = 1`) dan boshlab barcha xodimlarni rahbari (`manager_id`) orqali pastga qarab aylanib chiqing (`emp_id`, `last_name`, `job_title`, `manager_id`, `lvl`). Tartib: `lvl` ASC, `emp_id` ASC.\nManba: `employee`"
  },
  {
    "id": 88,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #88",
    "titleEn": "Recursive CTEs (Trees & Series) #88",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #88",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE org AS (SELECT emp_id, last_name, job_title, salary, 1 AS lvl FROM employee WHERE emp_id = 100 UNION ALL SELECT e.emp_id, e.last_name, e.job_title, e.salary, o.lvl + 1 FROM employee e JOIN org o ON e.manager_id = o.emp_id) SELECT lvl, COUNT(*) AS staff_cnt, ROUND(AVG(salary), 2) AS avg_sal, SUM(salary) AS level_payroll FROM org GROUP BY lvl ORDER BY lvl ASC",
    "taskUz": "`WITH RECURSIVE` bilan `emp_id = 100` dan boshlab daraxt darajasini (`lvl`) toping, tashqarida esa har bir iyerarxiya qavati (`lvl`) bo'yicha xodimlar soni (`staff_cnt`), o'rtacha maosh (`avg_sal`, 2 kasr) va qavat fondi (`level_payroll`) ni hisoblang (`lvl` ASC).\nManba: `employee`",
    "taskEn": "Use `WITH RECURSIVE` from `emp_id = 100` to assign hierarchy `lvl`, then group by `lvl` returning `staff_cnt`, `avg_sal` (2 dec), and `level_payroll`. Sort by `lvl` ASC.\nTables: `employee`",
    "taskRu": "С помощью `WITH RECURSIVE` от `emp_id = 100` определите уровень `lvl`, а снаружи сгруппируйте по `lvl`: `staff_cnt`, `avg_sal` (2 знака), `level_payroll` (`lvl` ASC).\nТаблицы: `employee`",
    "task": "`WITH RECURSIVE` bilan `emp_id = 100` dan boshlab daraxt darajasini (`lvl`) toping, tashqarida esa har bir iyerarxiya qavati (`lvl`) bo'yicha xodimlar soni (`staff_cnt`), o'rtacha maosh (`avg_sal`, 2 kasr) va qavat fondi (`level_payroll`) ni hisoblang (`lvl` ASC).\nManba: `employee`"
  },
  {
    "id": 89,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #89",
    "titleEn": "Recursive CTEs (Trees & Series) #89",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #89",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE org_path AS (SELECT emp_id, last_name, salary, last_name AS chain_path, 1 AS lvl FROM employee WHERE manager_id IS NULL UNION ALL SELECT e.emp_id, e.last_name, e.salary, o.chain_path || ' -> ' || e.last_name, o.lvl + 1 FROM employee e JOIN org_path o ON e.manager_id = o.emp_id) SELECT emp_id, last_name, lvl, chain_path FROM org_path ORDER BY lvl ASC, emp_id ASC",
    "taskUz": "Hisobot zanjiri (`chain_path`): `WITH RECURSIVE org_path` da CEO dan har bir xodimgacha bo'lgan rahbarlik yo'lini (`o.chain_path || ' -> ' || e.last_name`) va `lvl` ni chiqaring (`emp_id`, `last_name`, `lvl`, `chain_path`). Tartib: `lvl` ASC, `emp_id` ASC.\nManba: `employee`",
    "taskEn": "Build full reporting chains (`chain_path`) with `WITH RECURSIVE`: start at `manager_id IS NULL` (`last_name AS chain_path`, `1 AS lvl`) and concatenate `o.chain_path || ' -> ' || e.last_name`. Sort by `lvl` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Постройте цепочку подчинения `chain_path` через `WITH RECURSIVE` (`o.chain_path || ' -> ' || e.last_name`) начиная с CEO (`lvl` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "Hisobot zanjiri (`chain_path`): `WITH RECURSIVE org_path` da CEO dan har bir xodimgacha bo'lgan rahbarlik yo'lini (`o.chain_path || ' -> ' || e.last_name`) va `lvl` ni chiqaring (`emp_id`, `last_name`, `lvl`, `chain_path`). Tartib: `lvl` ASC, `emp_id` ASC.\nManba: `employee`"
  },
  {
    "id": 90,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #90",
    "titleEn": "Recursive CTEs (Trees & Series) #90",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #90",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE nums AS (SELECT 1 AS n UNION ALL SELECT n + 1 FROM nums WHERE n < 12) SELECT n AS month_num FROM nums ORDER BY month_num ASC",
    "taskUz": "S07 C8 ketma-ketlik generatori: `WITH RECURSIVE nums` yordamida `1` dan `12` gacha barcha oy raqamlarini (`month_num`) rekursiv hosil qiling (`month_num` ASC).\nManba: `employee`",
    "taskEn": "S07 C8 Series generator: use `WITH RECURSIVE nums` (`SELECT 1 AS n UNION ALL SELECT n + 1 FROM nums WHERE n < 12`) to generate months `1..12` as `month_num`. Sort by `month_num` ASC.\nTables: `employee`",
    "taskRu": "S07 C8 Генератор последовательности: с помощью `WITH RECURSIVE nums` сгенерируйте числа от 1 до 12 (`month_num` ASC).\nТаблицы: `employee`",
    "task": "S07 C8 ketma-ketlik generatori: `WITH RECURSIVE nums` yordamida `1` dan `12` gacha barcha oy raqamlarini (`month_num`) rekursiv hosil qiling (`month_num` ASC).\nManba: `employee`"
  },
  {
    "id": 91,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "flight"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #91",
    "titleEn": "Recursive CTEs (Trees & Series) #91",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #91",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE nums(m) AS (SELECT 1 UNION ALL SELECT m + 1 FROM nums WHERE m < 12), flt_2025 AS (SELECT EXTRACT(MONTH FROM scheduled_departure) AS mo, COUNT(*) AS flt_cnt FROM flight WHERE status = 'COMPLETED' AND scheduled_departure >= TIMESTAMP '2025-01-01 00:00:00' AND scheduled_departure < TIMESTAMP '2026-01-01 00:00:00' GROUP BY EXTRACT(MONTH FROM scheduled_departure)) SELECT n.m AS month_no, COALESCE(f.flt_cnt, 0) AS completed_flights FROM nums n LEFT JOIN flt_2025 f ON f.mo = n.m ORDER BY n.m ASC",
    "taskUz": "S07 C8 bo'sh oylar muammosi: `WITH RECURSIVE nums(m)` (`1..12`) bilan 2025-yilgi `'COMPLETED'` reyslar sonini (`completed_flights`, bo'shda `0`) har bir oy uchun `LEFT JOIN` orqali chiqaring (`month_no` ASC).\nManba: `flight`",
    "taskEn": "S07 C8 Calendar gap-filling: generate months `1..12` with `WITH RECURSIVE nums(m)` and `LEFT JOIN` 2025 `'COMPLETED'` flight counts so every month appears (`month_no`, `completed_flights` defaulting to `0`). Sort by `month_no` ASC.\nTables: `flight`",
    "taskRu": "S07 C8 Календарь без пропусков: сгенерируйте месяцы `1..12` через `WITH RECURSIVE nums(m)` и соедините с числом `'COMPLETED'` рейсов 2025 года через `LEFT JOIN` (`month_no` ASC).\nТаблицы: `flight`",
    "task": "S07 C8 bo'sh oylar muammosi: `WITH RECURSIVE nums(m)` (`1..12`) bilan 2025-yilgi `'COMPLETED'` reyslar sonini (`completed_flights`, bo'shda `0`) har bir oy uchun `LEFT JOIN` orqali chiqaring (`month_no` ASC).\nManba: `flight`"
  },
  {
    "id": 92,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "maintenance_event"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #92",
    "titleEn": "Recursive CTEs (Trees & Series) #92",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #92",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE nums(m) AS (SELECT 1 UNION ALL SELECT m + 1 FROM nums WHERE m < 12), ev_2025 AS (SELECT EXTRACT(MONTH FROM event_date) AS mo, COUNT(*) AS ev_cnt, SUM(cost) AS ev_cost FROM maintenance_event GROUP BY EXTRACT(MONTH FROM event_date)) SELECT n.m AS month_no, COALESCE(e.ev_cnt, 0) AS ev_cnt, COALESCE(e.ev_cost, 0) AS ev_cost FROM nums n LEFT JOIN ev_2025 e ON e.mo = n.m ORDER BY n.m ASC",
    "taskUz": "`WITH RECURSIVE nums(m)` (`1..12`) va `maintenance_event` ni `LEFT JOIN` qilib, 2025-yilning barcha 12 oyi bo'yicha texnik xizmat hodisalari soni (`ev_cnt`) va xarajatini (`ev_cost`, bo'shda `0`) chiqaring (`month_no` ASC).\nManba: `maintenance_event`",
    "taskEn": "Generate months `1..12` via `WITH RECURSIVE nums(m)` and `LEFT JOIN` monthly `maintenance_event` counts (`ev_cnt`) and cost (`ev_cost`, `COALESCE(..., 0)`). Sort by `month_no` ASC.\nTables: `maintenance_event`",
    "taskRu": "Сгенерируйте месяцы `1..12` через `WITH RECURSIVE nums(m)` и через `LEFT JOIN` выведите `ev_cnt` и `ev_cost` по таблице `maintenance_event` (`month_no` ASC).\nТаблицы: `maintenance_event`",
    "task": "`WITH RECURSIVE nums(m)` (`1..12`) va `maintenance_event` ni `LEFT JOIN` qilib, 2025-yilning barcha 12 oyi bo'yicha texnik xizmat hodisalari soni (`ev_cnt`) va xarajatini (`ev_cost`, bo'shda `0`) chiqaring (`month_no` ASC).\nManba: `maintenance_event`"
  },
  {
    "id": 93,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #93",
    "titleEn": "Recursive CTEs (Trees & Series) #93",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #93",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE sub_tree AS (SELECT emp_id, last_name, job_title, salary, 1 AS depth FROM employee WHERE emp_id = 110 UNION ALL SELECT e.emp_id, e.last_name, e.job_title, e.salary, st.depth + 1 FROM employee e JOIN sub_tree st ON e.manager_id = st.emp_id) SELECT emp_id, last_name, job_title, salary, depth FROM sub_tree ORDER BY depth ASC, emp_id ASC",
    "taskUz": "Direktor `emp_id = 110` boshchiligidagi barcha bevosita va bilvosita bo'ysunuvchilarni `WITH RECURSIVE sub_tree` orqali topib, `emp_id`, `last_name`, `job_title`, `salary`, `depth` ustunlarini chiqaring (`depth` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Use `WITH RECURSIVE sub_tree` rooted at `emp_id = 110` (`depth = 1`) to traverse all direct and indirect subordinates (`emp_id`, `last_name`, `job_title`, `salary`, `depth`). Sort by `depth` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "С помощью `WITH RECURSIVE sub_tree` от `emp_id = 110` (`depth = 1`) обойдите всех прямых и косвенных подчинённых (`depth` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "Direktor `emp_id = 110` boshchiligidagi barcha bevosita va bilvosita bo'ysunuvchilarni `WITH RECURSIVE sub_tree` orqali topib, `emp_id`, `last_name`, `job_title`, `salary`, `depth` ustunlarini chiqaring (`depth` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 94,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #94",
    "titleEn": "Recursive CTEs (Trees & Series) #94",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #94",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE sub_tree AS (SELECT emp_id, last_name, job_title, salary, 1 AS depth FROM employee WHERE emp_id = 120 UNION ALL SELECT e.emp_id, e.last_name, e.job_title, e.salary, st.depth + 1 FROM employee e JOIN sub_tree st ON e.manager_id = st.emp_id) SELECT emp_id, last_name, job_title, salary, depth FROM sub_tree ORDER BY depth ASC, emp_id ASC",
    "taskUz": "Direktor `emp_id = 120` boshchiligidagi barcha bevosita va bilvosita bo'ysunuvchilarni `WITH RECURSIVE sub_tree` orqali topib, `emp_id`, `last_name`, `job_title`, `salary`, `depth` ustunlarini chiqaring (`depth` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Use `WITH RECURSIVE sub_tree` rooted at `emp_id = 120` (`depth = 1`) to traverse all direct and indirect subordinates (`emp_id`, `last_name`, `job_title`, `salary`, `depth`). Sort by `depth` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "С помощью `WITH RECURSIVE sub_tree` от `emp_id = 120` (`depth = 1`) обойдите всех прямых и косвенных подчинённых (`depth` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "Direktor `emp_id = 120` boshchiligidagi barcha bevosita va bilvosita bo'ysunuvchilarni `WITH RECURSIVE sub_tree` orqali topib, `emp_id`, `last_name`, `job_title`, `salary`, `depth` ustunlarini chiqaring (`depth` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 95,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #95",
    "titleEn": "Recursive CTEs (Trees & Series) #95",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #95",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE sub_tree AS (SELECT emp_id, last_name, job_title, salary, 1 AS depth FROM employee WHERE emp_id = 130 UNION ALL SELECT e.emp_id, e.last_name, e.job_title, e.salary, st.depth + 1 FROM employee e JOIN sub_tree st ON e.manager_id = st.emp_id) SELECT emp_id, last_name, job_title, salary, depth FROM sub_tree ORDER BY depth ASC, emp_id ASC",
    "taskUz": "Direktor `emp_id = 130` boshchiligidagi barcha bevosita va bilvosita bo'ysunuvchilarni `WITH RECURSIVE sub_tree` orqali topib, `emp_id`, `last_name`, `job_title`, `salary`, `depth` ustunlarini chiqaring (`depth` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Use `WITH RECURSIVE sub_tree` rooted at `emp_id = 130` (`depth = 1`) to traverse all direct and indirect subordinates (`emp_id`, `last_name`, `job_title`, `salary`, `depth`). Sort by `depth` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "С помощью `WITH RECURSIVE sub_tree` от `emp_id = 130` (`depth = 1`) обойдите всех прямых и косвенных подчинённых (`depth` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "Direktor `emp_id = 130` boshchiligidagi barcha bevosita va bilvosita bo'ysunuvchilarni `WITH RECURSIVE sub_tree` orqali topib, `emp_id`, `last_name`, `job_title`, `salary`, `depth` ustunlarini chiqaring (`depth` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 96,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #96",
    "titleEn": "Recursive CTEs (Trees & Series) #96",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #96",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE sub_tree AS (SELECT emp_id, last_name, job_title, salary, 1 AS depth FROM employee WHERE emp_id = 140 UNION ALL SELECT e.emp_id, e.last_name, e.job_title, e.salary, st.depth + 1 FROM employee e JOIN sub_tree st ON e.manager_id = st.emp_id) SELECT emp_id, last_name, job_title, salary, depth FROM sub_tree ORDER BY depth ASC, emp_id ASC",
    "taskUz": "Direktor `emp_id = 140` boshchiligidagi barcha bevosita va bilvosita bo'ysunuvchilarni `WITH RECURSIVE sub_tree` orqali topib, `emp_id`, `last_name`, `job_title`, `salary`, `depth` ustunlarini chiqaring (`depth` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Use `WITH RECURSIVE sub_tree` rooted at `emp_id = 140` (`depth = 1`) to traverse all direct and indirect subordinates (`emp_id`, `last_name`, `job_title`, `salary`, `depth`). Sort by `depth` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "С помощью `WITH RECURSIVE sub_tree` от `emp_id = 140` (`depth = 1`) обойдите всех прямых и косвенных подчинённых (`depth` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "Direktor `emp_id = 140` boshchiligidagi barcha bevosita va bilvosita bo'ysunuvchilarni `WITH RECURSIVE sub_tree` orqali topib, `emp_id`, `last_name`, `job_title`, `salary`, `depth` ustunlarini chiqaring (`depth` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 97,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #97",
    "titleEn": "Recursive CTEs (Trees & Series) #97",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #97",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE up_chain AS (SELECT emp_id, last_name, job_title, manager_id, 1 AS hop FROM employee WHERE emp_id = 310 UNION ALL SELECT m.emp_id, m.last_name, m.job_title, m.manager_id, u.hop + 1 FROM employee m JOIN up_chain u ON u.manager_id = m.emp_id) SELECT emp_id, last_name, job_title, hop FROM up_chain ORDER BY hop ASC",
    "taskUz": "Pastdan yuqoriga zanjir: `emp_id = 310` xodimdan boshlab har bir yuqori rahbar orqali CEO gacha ko'tariluvchi `WITH RECURSIVE up_chain` yozing (`emp_id`, `last_name`, `job_title`, `hop`). Tartib: `hop` ASC.\nManba: `employee`",
    "taskEn": "Bottom-up management chain: starting from `emp_id = 310` (`hop = 1`), walk upwards via `JOIN up_chain u ON u.manager_id = m.emp_id` to the CEO (`emp_id`, `last_name`, `job_title`, `hop`). Sort by `hop` ASC.\nTables: `employee`",
    "taskRu": "Цепочка снизу вверх от `emp_id = 310` до CEO через `WITH RECURSIVE up_chain` (`u.manager_id = m.emp_id`; `hop` ASC).\nТаблицы: `employee`",
    "task": "Pastdan yuqoriga zanjir: `emp_id = 310` xodimdan boshlab har bir yuqori rahbar orqali CEO gacha ko'tariluvchi `WITH RECURSIVE up_chain` yozing (`emp_id`, `last_name`, `job_title`, `hop`). Tartib: `hop` ASC.\nManba: `employee`"
  },
  {
    "id": 98,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #98",
    "titleEn": "Recursive CTEs (Trees & Series) #98",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #98",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE up_chain AS (SELECT emp_id, last_name, job_title, manager_id, 1 AS hop FROM employee WHERE emp_id = 313 UNION ALL SELECT m.emp_id, m.last_name, m.job_title, m.manager_id, u.hop + 1 FROM employee m JOIN up_chain u ON u.manager_id = m.emp_id) SELECT emp_id, last_name, job_title, hop FROM up_chain ORDER BY hop ASC",
    "taskUz": "Pastdan yuqoriga zanjir: `emp_id = 313` xodimdan boshlab har bir yuqori rahbar orqali CEO gacha ko'tariluvchi `WITH RECURSIVE up_chain` yozing (`emp_id`, `last_name`, `job_title`, `hop`). Tartib: `hop` ASC.\nManba: `employee`",
    "taskEn": "Bottom-up management chain: starting from `emp_id = 313` (`hop = 1`), walk upwards via `JOIN up_chain u ON u.manager_id = m.emp_id` to the CEO (`emp_id`, `last_name`, `job_title`, `hop`). Sort by `hop` ASC.\nTables: `employee`",
    "taskRu": "Цепочка снизу вверх от `emp_id = 313` до CEO через `WITH RECURSIVE up_chain` (`u.manager_id = m.emp_id`; `hop` ASC).\nТаблицы: `employee`",
    "task": "Pastdan yuqoriga zanjir: `emp_id = 313` xodimdan boshlab har bir yuqori rahbar orqali CEO gacha ko'tariluvchi `WITH RECURSIVE up_chain` yozing (`emp_id`, `last_name`, `job_title`, `hop`). Tartib: `hop` ASC.\nManba: `employee`"
  },
  {
    "id": 99,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #99",
    "titleEn": "Recursive CTEs (Trees & Series) #99",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #99",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE up_chain AS (SELECT emp_id, last_name, job_title, manager_id, 1 AS hop FROM employee WHERE emp_id = 315 UNION ALL SELECT m.emp_id, m.last_name, m.job_title, m.manager_id, u.hop + 1 FROM employee m JOIN up_chain u ON u.manager_id = m.emp_id) SELECT emp_id, last_name, job_title, hop FROM up_chain ORDER BY hop ASC",
    "taskUz": "Pastdan yuqoriga zanjir: `emp_id = 315` xodimdan boshlab har bir yuqori rahbar orqali CEO gacha ko'tariluvchi `WITH RECURSIVE up_chain` yozing (`emp_id`, `last_name`, `job_title`, `hop`). Tartib: `hop` ASC.\nManba: `employee`",
    "taskEn": "Bottom-up management chain: starting from `emp_id = 315` (`hop = 1`), walk upwards via `JOIN up_chain u ON u.manager_id = m.emp_id` to the CEO (`emp_id`, `last_name`, `job_title`, `hop`). Sort by `hop` ASC.\nTables: `employee`",
    "taskRu": "Цепочка снизу вверх от `emp_id = 315` до CEO через `WITH RECURSIVE up_chain` (`u.manager_id = m.emp_id`; `hop` ASC).\nТаблицы: `employee`",
    "task": "Pastdan yuqoriga zanjir: `emp_id = 315` xodimdan boshlab har bir yuqori rahbar orqali CEO gacha ko'tariluvchi `WITH RECURSIVE up_chain` yozing (`emp_id`, `last_name`, `job_title`, `hop`). Tartib: `hop` ASC.\nManba: `employee`"
  },
  {
    "id": 100,
    "sector": 2,
    "difficulty": "Pro",
    "source": "W7 S2 • WITH RECURSIVE Hierarchies",
    "tables": [
      "employee"
    ],
    "title": "WITH RECURSIVE Daraxt va Ketma-ketlik #100",
    "titleEn": "Recursive CTEs (Trees & Series) #100",
    "titleRu": "Рекурсивные CTE (WITH RECURSIVE) #100",
    "hint": "`WITH RECURSIVE r AS (boshlang'ich anchor SELECT UNION ALL rekursiv qadam JOIN r ...)` tuzilmasini yozing.",
    "hintEn": "`WITH RECURSIVE r AS (anchor SELECT UNION ALL recursive SELECT joining r)` repeats until zero new rows match.",
    "hintRu": "`WITH RECURSIVE r AS (начальный SELECT UNION ALL рекурсивный SELECT с JOIN r)` выполняется до пустого шага.",
    "expectedSql": "WITH RECURSIVE up_chain AS (SELECT emp_id, last_name, job_title, manager_id, 1 AS hop FROM employee WHERE emp_id = 317 UNION ALL SELECT m.emp_id, m.last_name, m.job_title, m.manager_id, u.hop + 1 FROM employee m JOIN up_chain u ON u.manager_id = m.emp_id) SELECT emp_id, last_name, job_title, hop FROM up_chain ORDER BY hop ASC",
    "taskUz": "Pastdan yuqoriga zanjir: `emp_id = 317` xodimdan boshlab har bir yuqori rahbar orqali CEO gacha ko'tariluvchi `WITH RECURSIVE up_chain` yozing (`emp_id`, `last_name`, `job_title`, `hop`). Tartib: `hop` ASC.\nManba: `employee`",
    "taskEn": "Bottom-up management chain: starting from `emp_id = 317` (`hop = 1`), walk upwards via `JOIN up_chain u ON u.manager_id = m.emp_id` to the CEO (`emp_id`, `last_name`, `job_title`, `hop`). Sort by `hop` ASC.\nTables: `employee`",
    "taskRu": "Цепочка снизу вверх от `emp_id = 317` до CEO через `WITH RECURSIVE up_chain` (`u.manager_id = m.emp_id`; `hop` ASC).\nТаблицы: `employee`",
    "task": "Pastdan yuqoriga zanjir: `emp_id = 317` xodimdan boshlab har bir yuqori rahbar orqali CEO gacha ko'tariluvchi `WITH RECURSIVE up_chain` yozing (`emp_id`, `last_name`, `job_title`, `hop`). Tartib: `hop` ASC.\nManba: `employee`"
  }
];
