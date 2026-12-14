window.QUESTIONS_S1 = [
  {
    "id": 1,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W7 S1 • OVER() & PARTITION BY",
    "tables": [
      "employee"
    ],
    "title": "OVER() Oyna Agregatlari #1",
    "titleEn": "Window Aggregates (OVER) #1",
    "titleRu": "Оконные агрегаты (OVER) #1",
    "hint": "`GROUP BY` qatorlarni siqib qo'yadi; `SUM(...) OVER (PARTITION BY ...)` esa har bir asl qatorni saqlab yoniga guruh agregatini chiqaradi.",
    "hintEn": "Unlike `GROUP BY`, `OVER (PARTITION BY ...)` keeps every detail row and appends the group aggregate column.",
    "hintRu": "В отличие от `GROUP BY`, `OVER (PARTITION BY ...)` сохраняет каждую строку и добавляет расчёт по группе.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, salary, ROUND(AVG(salary) OVER (), 2) AS company_avg, ROUND(AVG(salary) OVER (PARTITION BY base_airport), 2) AS base_avg FROM employee ORDER BY base_airport ASC, salary DESC, emp_id ASC",
    "taskUz": "`employee` jadvalidan har bir xodim uchun `emp_id`, `last_name`, `base_airport`, `salary`, kompaniya o'rtacha maoshini (`company_avg`, 2 kasr) va o'z bazaviy aeroporti o'rtacha maoshini (`base_avg`, 2 kasr) `OVER` bilan chiqaring (`base_airport` ASC, `salary` DESC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "From `employee`, display `emp_id`, `last_name`, `base_airport`, `salary`, overall company average `company_avg` (2 dec), and per-base average `base_avg` (2 dec) using window functions. Sort by `base_airport` ASC, `salary` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Из `employee` выведите `emp_id`, `last_name`, `base_airport`, `salary`, среднюю по компании `company_avg` (2 знака) и среднюю по базе `base_avg` (2 знака) с помощью `OVER`. Сортировка: `base_airport` ASC, `salary` DESC, `emp_id` ASC.\nТаблицы: `employee`",
    "task": "`employee` jadvalidan har bir xodim uchun `emp_id`, `last_name`, `base_airport`, `salary`, kompaniya o'rtacha maoshini (`company_avg`, 2 kasr) va o'z bazaviy aeroporti o'rtacha maoshini (`base_avg`, 2 kasr) `OVER` bilan chiqaring (`base_airport` ASC, `salary` DESC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 2,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W7 S1 • OVER() & PARTITION BY",
    "tables": [
      "employee"
    ],
    "title": "OVER() Oyna Agregatlari #2",
    "titleEn": "Window Aggregates (OVER) #2",
    "titleRu": "Оконные агрегаты (OVER) #2",
    "hint": "`GROUP BY` qatorlarni siqib qo'yadi; `SUM(...) OVER (PARTITION BY ...)` esa har bir asl qatorni saqlab yoniga guruh agregatini chiqaradi.",
    "hintEn": "Unlike `GROUP BY`, `OVER (PARTITION BY ...)` keeps every detail row and appends the group aggregate column.",
    "hintRu": "В отличие от `GROUP BY`, `OVER (PARTITION BY ...)` сохраняет каждую строку и добавляет расчёт по группе.",
    "expectedSql": "SELECT emp_id, last_name, job_title, salary, COUNT(*) OVER (PARTITION BY job_title) AS role_cnt, MAX(salary) OVER (PARTITION BY job_title) AS role_max FROM employee ORDER BY job_title ASC, salary DESC, emp_id ASC",
    "taskUz": "`employee` dan har bir xodim yonida o'z lavozimidagi xodimlar sonini (`role_cnt`) va eng yuqori maoshni (`role_max`) `PARTITION BY job_title` bilan chiqaring (`emp_id`, `last_name`, `job_title`, `salary`, `role_cnt`, `role_max`). Tartib: `job_title` ASC, `salary` DESC, `emp_id` ASC.\nManba: `employee`",
    "taskEn": "Show each employee alongside the headcount (`role_cnt`) and maximum salary (`role_max`) for their `job_title` using `PARTITION BY job_title` (`emp_id`, `last_name`, `job_title`, `salary`, `role_cnt`, `role_max`). Sort by `job_title` ASC, `salary` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Выведите для каждого сотрудника число коллег в его должности (`role_cnt`) и максимум зарплаты (`role_max`) через `PARTITION BY job_title` (`job_title` ASC, `salary` DESC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "`employee` dan har bir xodim yonida o'z lavozimidagi xodimlar sonini (`role_cnt`) va eng yuqori maoshni (`role_max`) `PARTITION BY job_title` bilan chiqaring (`emp_id`, `last_name`, `job_title`, `salary`, `role_cnt`, `role_max`). Tartib: `job_title` ASC, `salary` DESC, `emp_id` ASC.\nManba: `employee`"
  },
  {
    "id": 3,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W7 S1 • OVER() & PARTITION BY",
    "tables": [
      "employee"
    ],
    "title": "OVER() Oyna Agregatlari #3",
    "titleEn": "Window Aggregates (OVER) #3",
    "titleRu": "Оконные агрегаты (OVER) #3",
    "hint": "`GROUP BY` qatorlarni siqib qo'yadi; `SUM(...) OVER (PARTITION BY ...)` esa har bir asl qatorni saqlab yoniga guruh agregatini chiqaradi.",
    "hintEn": "Unlike `GROUP BY`, `OVER (PARTITION BY ...)` keeps every detail row and appends the group aggregate column.",
    "hintRu": "В отличие от `GROUP BY`, `OVER (PARTITION BY ...)` сохраняет каждую строку и добавляет расчёт по группе.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, salary, SUM(salary) OVER (PARTITION BY base_airport) AS base_payroll, ROUND(100.0 * salary / SUM(salary) OVER (PARTITION BY base_airport), 2) AS payroll_pct FROM employee ORDER BY base_airport ASC, payroll_pct DESC, emp_id ASC",
    "taskUz": "Har bir xodim uchun o'z `base_airport` bazasi umumiy maosh fondini (`base_payroll`) va uning shu fonddagi foiz ulushini (`payroll_pct`, 2 kasr) `OVER (PARTITION BY base_airport)` bilan hisoblang (`emp_id`, `last_name`, `base_airport`, `salary`, `base_payroll`, `payroll_pct`). Tartib: `base_airport` ASC, `payroll_pct` DESC, `emp_id` ASC.\nManba: `employee`",
    "taskEn": "For each employee, compute their base payroll total (`base_payroll`) and percentage share (`payroll_pct`, 2 decimals) within `base_airport` using window `SUM`. Sort by `base_airport` ASC, `payroll_pct` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Вычислите общий фонд зарплаты базы (`base_payroll`) и процентную долю сотрудника (`payroll_pct`, 2 знака) через `SUM() OVER (PARTITION BY base_airport)`. Сортировка: `base_airport` ASC, `payroll_pct` DESC, `emp_id` ASC.\nТаблицы: `employee`",
    "task": "Har bir xodim uchun o'z `base_airport` bazasi umumiy maosh fondini (`base_payroll`) va uning shu fonddagi foiz ulushini (`payroll_pct`, 2 kasr) `OVER (PARTITION BY base_airport)` bilan hisoblang (`emp_id`, `last_name`, `base_airport`, `salary`, `base_payroll`, `payroll_pct`). Tartib: `base_airport` ASC, `payroll_pct` DESC, `emp_id` ASC.\nManba: `employee`"
  },
  {
    "id": 4,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W7 S1 • OVER() & PARTITION BY",
    "tables": [
      "route"
    ],
    "title": "OVER() Oyna Agregatlari #4",
    "titleEn": "Window Aggregates (OVER) #4",
    "titleRu": "Оконные агрегаты (OVER) #4",
    "hint": "`GROUP BY` qatorlarni siqib qo'yadi; `SUM(...) OVER (PARTITION BY ...)` esa har bir asl qatorni saqlab yoniga guruh agregatini chiqaradi.",
    "hintEn": "Unlike `GROUP BY`, `OVER (PARTITION BY ...)` keeps every detail row and appends the group aggregate column.",
    "hintRu": "В отличие от `GROUP BY`, `OVER (PARTITION BY ...)` сохраняет каждую строку и добавляет расчёт по группе.",
    "expectedSql": "SELECT route_id, origin_code, destination_code, distance_km, ROUND(AVG(distance_km) OVER (PARTITION BY origin_code), 1) AS origin_avg_km, distance_km - ROUND(AVG(distance_km) OVER (PARTITION BY origin_code), 1) AS diff_from_avg FROM route ORDER BY origin_code ASC, distance_km DESC, route_id ASC",
    "taskUz": "`route` jadvalidan har bir yo'nalish uchun `route_id`, `origin_code`, `destination_code`, `distance_km`, shu `origin_code` dan chiquvchi yo'nalishlar o'rtacha masofasini (`origin_avg_km`, 1 kasr) va o'rtachadan farqini (`diff_from_avg`) chiqaring (`origin_code` ASC, `distance_km` DESC, `route_id` ASC).\nManba: `route`",
    "taskEn": "From `route`, show `route_id`, `origin_code`, `destination_code`, `distance_km`, per-origin average `origin_avg_km` (1 dec), and difference `diff_from_avg` (`distance_km - origin_avg_km`). Sort by `origin_code` ASC, `distance_km` DESC, `route_id` ASC.\nTables: `route`",
    "taskRu": "Для каждого маршрута (`route`) выведите `origin_avg_km` (1 знак) и отклонение от среднего по аэропорту вылета `diff_from_avg` (`origin_code` ASC, `distance_km` DESC, `route_id` ASC).\nТаблицы: `route`",
    "task": "`route` jadvalidan har bir yo'nalish uchun `route_id`, `origin_code`, `destination_code`, `distance_km`, shu `origin_code` dan chiquvchi yo'nalishlar o'rtacha masofasini (`origin_avg_km`, 1 kasr) va o'rtachadan farqini (`diff_from_avg`) chiqaring (`origin_code` ASC, `distance_km` DESC, `route_id` ASC).\nManba: `route`"
  },
  {
    "id": 5,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W7 S1 • OVER() & PARTITION BY",
    "tables": [
      "booking"
    ],
    "title": "OVER() Oyna Agregatlari #5",
    "titleEn": "Window Aggregates (OVER) #5",
    "titleRu": "Оконные агрегаты (OVER) #5",
    "hint": "`GROUP BY` qatorlarni siqib qo'yadi; `SUM(...) OVER (PARTITION BY ...)` esa har bir asl qatorni saqlab yoniga guruh agregatini chiqaradi.",
    "hintEn": "Unlike `GROUP BY`, `OVER (PARTITION BY ...)` keeps every detail row and appends the group aggregate column.",
    "hintRu": "В отличие от `GROUP BY`, `OVER (PARTITION BY ...)` сохраняет каждую строку и добавляет расчёт по группе.",
    "expectedSql": "SELECT booking_id, booking_ref, channel, total_amount, SUM(total_amount) OVER () AS total_all_rev, ROUND(100.0 * total_amount / SUM(total_amount) OVER (), 2) AS rev_share_pct FROM booking WHERE status = 'CONFIRMED' ORDER BY rev_share_pct DESC, booking_id ASC",
    "taskUz": "`'CONFIRMED'` buyurtmalar uchun `booking_id`, `booking_ref`, `channel`, `total_amount`, barcha tasdiqlangan buyurtmalar jami summasini (`total_all_rev`) va har bir buyurtmaning foiz ulushini (`rev_share_pct`, 2 kasr) `OVER ()` bilan chiqaring (`rev_share_pct` DESC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "For `'CONFIRMED'` bookings, return `booking_id`, `booking_ref`, `channel`, `total_amount`, overall confirmed total `total_all_rev`, and each booking's share `rev_share_pct` (2 dec) using `OVER ()`. Sort by `rev_share_pct` DESC, `booking_id` ASC.\nTables: `booking`",
    "taskRu": "Для `'CONFIRMED'` броней выведите общую сумму `total_all_rev` и долю каждой брони `rev_share_pct` (2 знака) через `OVER ()` (`rev_share_pct` DESC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "`'CONFIRMED'` buyurtmalar uchun `booking_id`, `booking_ref`, `channel`, `total_amount`, barcha tasdiqlangan buyurtmalar jami summasini (`total_all_rev`) va har bir buyurtmaning foiz ulushini (`rev_share_pct`, 2 kasr) `OVER ()` bilan chiqaring (`rev_share_pct` DESC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 6,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W7 S1 • OVER() & PARTITION BY",
    "tables": [
      "ticket"
    ],
    "title": "OVER() Oyna Agregatlari #6",
    "titleEn": "Window Aggregates (OVER) #6",
    "titleRu": "Оконные агрегаты (OVER) #6",
    "hint": "`GROUP BY` qatorlarni siqib qo'yadi; `SUM(...) OVER (PARTITION BY ...)` esa har bir asl qatorni saqlab yoniga guruh agregatini chiqaradi.",
    "hintEn": "Unlike `GROUP BY`, `OVER (PARTITION BY ...)` keeps every detail row and appends the group aggregate column.",
    "hintRu": "В отличие от `GROUP BY`, `OVER (PARTITION BY ...)` сохраняет каждую строку и добавляет расчёт по группе.",
    "expectedSql": "SELECT ticket_id, fare_class, price, ROUND(AVG(price) OVER (PARTITION BY fare_class), 2) AS class_avg, MIN(price) OVER (PARTITION BY fare_class) AS class_min, MAX(price) OVER (PARTITION BY fare_class) AS class_max FROM ticket ORDER BY fare_class ASC, price DESC, ticket_id ASC",
    "taskUz": "`ticket` dan har bir chipta yonida o'z `fare_class` klassidagi o'rtacha (`class_avg`, 2 kasr), minimal (`class_min`) va maksimal (`class_max`) narxni chiqaring (`ticket_id`, `fare_class`, `price`, `class_avg`, `class_min`, `class_max`). Tartib: `fare_class` ASC, `price` DESC, `ticket_id` ASC.\nManba: `ticket`",
    "taskEn": "For every ticket, display `ticket_id`, `fare_class`, `price`, plus its `fare_class` average (`class_avg`, 2 dec), minimum (`class_min`), and maximum (`class_max`) via window functions. Sort by `fare_class` ASC, `price` DESC, `ticket_id` ASC.\nTables: `ticket`",
    "taskRu": "Для каждого билета выведите `class_avg` (2 знака), `class_min` и `class_max` в его классе `fare_class` через оконные функции (`fare_class` ASC, `price` DESC, `ticket_id` ASC).\nТаблицы: `ticket`",
    "task": "`ticket` dan har bir chipta yonida o'z `fare_class` klassidagi o'rtacha (`class_avg`, 2 kasr), minimal (`class_min`) va maksimal (`class_max`) narxni chiqaring (`ticket_id`, `fare_class`, `price`, `class_avg`, `class_min`, `class_max`). Tartib: `fare_class` ASC, `price` DESC, `ticket_id` ASC.\nManba: `ticket`"
  },
  {
    "id": 7,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W7 S1 • OVER() & PARTITION BY",
    "tables": [
      "maintenance_event"
    ],
    "title": "OVER() Oyna Agregatlari #7",
    "titleEn": "Window Aggregates (OVER) #7",
    "titleRu": "Оконные агрегаты (OVER) #7",
    "hint": "`GROUP BY` qatorlarni siqib qo'yadi; `SUM(...) OVER (PARTITION BY ...)` esa har bir asl qatorni saqlab yoniga guruh agregatini chiqaradi.",
    "hintEn": "Unlike `GROUP BY`, `OVER (PARTITION BY ...)` keeps every detail row and appends the group aggregate column.",
    "hintRu": "В отличие от `GROUP BY`, `OVER (PARTITION BY ...)` сохраняет каждую строку и добавляет расчёт по группе.",
    "expectedSql": "SELECT event_id, aircraft_id, event_type, cost, COUNT(*) OVER (PARTITION BY event_type) AS type_cnt, SUM(cost) OVER (PARTITION BY event_type) AS type_cost_sum FROM maintenance_event ORDER BY event_type ASC, cost DESC, event_id ASC",
    "taskUz": "`maintenance_event` dan har bir hodisa yonida shu `event_type` dagi hodisalar sonini (`type_cnt`) va jami xarajatini (`type_cost_sum`) `OVER (PARTITION BY event_type)` bilan chiqaring (`event_id`, `aircraft_id`, `event_type`, `cost`, `type_cnt`, `type_cost_sum`). Tartib: `event_type` ASC, `cost` DESC, `event_id` ASC.\nManba: `maintenance_event`",
    "taskEn": "Show each `maintenance_event` with total count (`type_cnt`) and sum (`type_cost_sum`) per `event_type` (`event_id`, `aircraft_id`, `event_type`, `cost`, `type_cnt`, `type_cost_sum`). Sort by `event_type` ASC, `cost` DESC, `event_id` ASC.\nTables: `maintenance_event`",
    "taskRu": "Выведите каждое событие техобслуживания вместе с `type_cnt` и `type_cost_sum` по своему `event_type` (`event_type` ASC, `cost` DESC, `event_id` ASC).\nТаблицы: `maintenance_event`",
    "task": "`maintenance_event` dan har bir hodisa yonida shu `event_type` dagi hodisalar sonini (`type_cnt`) va jami xarajatini (`type_cost_sum`) `OVER (PARTITION BY event_type)` bilan chiqaring (`event_id`, `aircraft_id`, `event_type`, `cost`, `type_cnt`, `type_cost_sum`). Tartib: `event_type` ASC, `cost` DESC, `event_id` ASC.\nManba: `maintenance_event`"
  },
  {
    "id": 8,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W7 S1 • OVER() & PARTITION BY",
    "tables": [
      "aircraft_type"
    ],
    "title": "OVER() Oyna Agregatlari #8",
    "titleEn": "Window Aggregates (OVER) #8",
    "titleRu": "Оконные агрегаты (OVER) #8",
    "hint": "`GROUP BY` qatorlarni siqib qo'yadi; `SUM(...) OVER (PARTITION BY ...)` esa har bir asl qatorni saqlab yoniga guruh agregatini chiqaradi.",
    "hintEn": "Unlike `GROUP BY`, `OVER (PARTITION BY ...)` keeps every detail row and appends the group aggregate column.",
    "hintRu": "В отличие от `GROUP BY`, `OVER (PARTITION BY ...)` сохраняет каждую строку и добавляет расчёт по группе.",
    "expectedSql": "SELECT type_code, manufacturer, model, seats_economy, SUM(seats_economy) OVER (PARTITION BY manufacturer) AS mfr_econ_seats, ROUND(100.0 * seats_economy / SUM(seats_economy) OVER (PARTITION BY manufacturer), 1) AS mfr_seat_pct FROM aircraft_type ORDER BY manufacturer ASC, seats_economy DESC, type_code ASC",
    "taskUz": "`aircraft_type` dan har bir model uchun o'z ishlab chiqaruvchisidagi jami ekonom o'rindiqlar sonini (`mfr_econ_seats`) va model ulushini (`mfr_seat_pct`, 1 kasr) chiqaring (`type_code`, `manufacturer`, `model`, `seats_economy`, `mfr_econ_seats`, `mfr_seat_pct`). Tartib: `manufacturer` ASC, `seats_economy` DESC, `type_code` ASC.\nManba: `aircraft_type`",
    "taskEn": "From `aircraft_type`, compute `mfr_econ_seats` (total economy seats per `manufacturer`) and `mfr_seat_pct` (1 dec) alongside `type_code`, `manufacturer`, `model`, `seats_economy`. Sort by `manufacturer` ASC, `seats_economy` DESC, `type_code` ASC.\nTables: `aircraft_type`",
    "taskRu": "В `aircraft_type` для каждой модели вычислите `mfr_econ_seats` по производителю и процентную долю `mfr_seat_pct` (1 знак; `manufacturer` ASC, `seats_economy` DESC, `type_code` ASC).\nТаблицы: `aircraft_type`",
    "task": "`aircraft_type` dan har bir model uchun o'z ishlab chiqaruvchisidagi jami ekonom o'rindiqlar sonini (`mfr_econ_seats`) va model ulushini (`mfr_seat_pct`, 1 kasr) chiqaring (`type_code`, `manufacturer`, `model`, `seats_economy`, `mfr_econ_seats`, `mfr_seat_pct`). Tartib: `manufacturer` ASC, `seats_economy` DESC, `type_code` ASC.\nManba: `aircraft_type`"
  },
  {
    "id": 9,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W7 S1 • OVER() & PARTITION BY",
    "tables": [
      "aircraft",
      "aircraft_type"
    ],
    "title": "OVER() Oyna Agregatlari #9",
    "titleEn": "Window Aggregates (OVER) #9",
    "titleRu": "Оконные агрегаты (OVER) #9",
    "hint": "`GROUP BY` qatorlarni siqib qo'yadi; `SUM(...) OVER (PARTITION BY ...)` esa har bir asl qatorni saqlab yoniga guruh agregatini chiqaradi.",
    "hintEn": "Unlike `GROUP BY`, `OVER (PARTITION BY ...)` keeps every detail row and appends the group aggregate column.",
    "hintRu": "В отличие от `GROUP BY`, `OVER (PARTITION BY ...)` сохраняет каждую строку и добавляет расчёт по группе.",
    "expectedSql": "SELECT a.aircraft_id, a.registration, a.home_base, t.manufacturer, COUNT(*) OVER (PARTITION BY a.home_base) AS base_fleet_cnt FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.home_base IS NOT NULL ORDER BY base_fleet_cnt DESC, a.home_base ASC, a.aircraft_id ASC",
    "taskUz": "`aircraft` va `aircraft_type` ni bog'lab (`home_base IS NOT NULL`), har bir samolyot (`aircraft_id`, `registration`, `home_base`, `manufacturer`) yonida o'sha bazadagi samolyotlar sonini (`base_fleet_cnt`) chiqaring (`base_fleet_cnt` DESC, `home_base` ASC, `aircraft_id` ASC).\nManba: `aircraft, aircraft_type`",
    "taskEn": "Join `aircraft` and `aircraft_type` (where `home_base IS NOT NULL`) returning `aircraft_id`, `registration`, `home_base`, `manufacturer`, and `base_fleet_cnt` (`COUNT(*) OVER (PARTITION BY a.home_base)`). Sort by `base_fleet_cnt` DESC, `home_base` ASC, `aircraft_id` ASC.\nTables: `aircraft, aircraft_type`",
    "taskRu": "Соедините `aircraft` и `aircraft_type` (где `home_base IS NOT NULL`) и выведите число бортов базы `base_fleet_cnt` через оконный `COUNT(*)` (`base_fleet_cnt` DESC, `home_base` ASC, `aircraft_id` ASC).\nТаблицы: `aircraft, aircraft_type`",
    "task": "`aircraft` va `aircraft_type` ni bog'lab (`home_base IS NOT NULL`), har bir samolyot (`aircraft_id`, `registration`, `home_base`, `manufacturer`) yonida o'sha bazadagi samolyotlar sonini (`base_fleet_cnt`) chiqaring (`base_fleet_cnt` DESC, `home_base` ASC, `aircraft_id` ASC).\nManba: `aircraft, aircraft_type`"
  },
  {
    "id": 10,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W7 S1 • OVER() & PARTITION BY",
    "tables": [
      "passenger",
      "booking"
    ],
    "title": "OVER() Oyna Agregatlari #10",
    "titleEn": "Window Aggregates (OVER) #10",
    "titleRu": "Оконные агрегаты (OVER) #10",
    "hint": "`GROUP BY` qatorlarni siqib qo'yadi; `SUM(...) OVER (PARTITION BY ...)` esa har bir asl qatorni saqlab yoniga guruh agregatini chiqaradi.",
    "hintEn": "Unlike `GROUP BY`, `OVER (PARTITION BY ...)` keeps every detail row and appends the group aggregate column.",
    "hintRu": "В отличие от `GROUP BY`, `OVER (PARTITION BY ...)` сохраняет каждую строку и добавляет расчёт по группе.",
    "expectedSql": "SELECT p.passenger_id, p.last_name, p.country_code, b.booking_id, b.total_amount, SUM(b.total_amount) OVER (PARTITION BY p.country_code) AS country_rev, COUNT(*) OVER (PARTITION BY p.passenger_id) AS pax_orders FROM passenger p JOIN booking b ON b.passenger_id = p.passenger_id ORDER BY country_rev DESC, p.passenger_id ASC, b.booking_id ASC",
    "taskUz": "`passenger` va `booking` ni bog'lab, har bir buyurtma qatorida o'sha yo'lovchi davlatining jami tushumini (`country_rev`) hamda shu yo'lovchining jami buyurtmalari sonini (`pax_orders`) bitta so'rovda chiqaring (`country_rev` DESC, `passenger_id` ASC, `booking_id` ASC).\nManba: `passenger, booking`",
    "taskEn": "Join `passenger` and `booking` to compute two different partitions in one query: `country_rev` (`SUM(b.total_amount)` per `p.country_code`) and `pax_orders` (`COUNT(*)` per `p.passenger_id`). Sort by `country_rev` DESC, `passenger_id` ASC, `booking_id` ASC.\nTables: `passenger, booking`",
    "taskRu": "Соедините `passenger` и `booking` и посчитайте два разных окна в одном запросе: `country_rev` по `p.country_code` и `pax_orders` по `p.passenger_id` (`country_rev` DESC, `passenger_id` ASC, `booking_id` ASC).\nТаблицы: `passenger, booking`",
    "task": "`passenger` va `booking` ni bog'lab, har bir buyurtma qatorida o'sha yo'lovchi davlatining jami tushumini (`country_rev`) hamda shu yo'lovchining jami buyurtmalari sonini (`pax_orders`) bitta so'rovda chiqaring (`country_rev` DESC, `passenger_id` ASC, `booking_id` ASC).\nManba: `passenger, booking`"
  },
  {
    "id": 11,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • Running Totals & ROWS Frame",
    "tables": [
      "employee"
    ],
    "title": "Running Total va ROWS Frame #11",
    "titleEn": "Cumulative Sum & ROWS Frame #11",
    "titleRu": "Накопительный итог и ROWS #11",
    "hint": "Doimiy `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` va unikal tie-breaker (masalan `emp_id`/`booking_id`) yozing — aks holda default `RANGE` bir xil qiymatlarni bittada qo'shib yuboradi!",
    "hintEn": "Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` with a unique tie-breaker so ties advance row by row rather than all at once under default `RANGE`.",
    "hintRu": "Указывайте `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` и уникальный идентификатор, иначе режим `RANGE` суммирует совпадения разом.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, salary, SUM(salary) OVER (ORDER BY emp_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total_all, SUM(salary) OVER (PARTITION BY base_airport ORDER BY emp_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total_base FROM employee ORDER BY base_airport ASC, emp_id ASC",
    "taskUz": "`employee` dan `emp_id`, `last_name`, `base_airport`, `salary` hamda 2 ta jamlama ustunni chiqaring: kompaniya bo'ylab `emp_id` tartibida (`running_total_all`) va har bir `base_airport` ichida qayta 0 dan boshlanuvchi (`running_total_base`) yig'indilar (`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`). Tartib: `base_airport` ASC, `emp_id` ASC.\nManba: `employee`",
    "taskEn": "From `employee`, display `emp_id`, `last_name`, `base_airport`, `salary`, plus two `ROWS`-framed cumulative sums: company-wide `running_total_all` (ordered by `emp_id`) and per-base `running_total_base` (`PARTITION BY base_airport ORDER BY emp_id`). Sort by `base_airport` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "В `employee` выведите две накопительные суммы с фреймом `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`: общую `running_total_all` и по каждой базе `running_total_base` (`base_airport` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "`employee` dan `emp_id`, `last_name`, `base_airport`, `salary` hamda 2 ta jamlama ustunni chiqaring: kompaniya bo'ylab `emp_id` tartibida (`running_total_all`) va har bir `base_airport` ichida qayta 0 dan boshlanuvchi (`running_total_base`) yig'indilar (`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`). Tartib: `base_airport` ASC, `emp_id` ASC.\nManba: `employee`"
  },
  {
    "id": 12,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • Running Totals & ROWS Frame",
    "tables": [
      "employee"
    ],
    "title": "Running Total va ROWS Frame #12",
    "titleEn": "Cumulative Sum & ROWS Frame #12",
    "titleRu": "Накопительный итог и ROWS #12",
    "hint": "Doimiy `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` va unikal tie-breaker (masalan `emp_id`/`booking_id`) yozing — aks holda default `RANGE` bir xil qiymatlarni bittada qo'shib yuboradi!",
    "hintEn": "Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` with a unique tie-breaker so ties advance row by row rather than all at once under default `RANGE`.",
    "hintRu": "Указывайте `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` и уникальный идентификатор, иначе режим `RANGE` суммирует совпадения разом.",
    "expectedSql": "SELECT emp_id, last_name, hire_date, salary, SUM(salary) OVER (ORDER BY hire_date ASC, emp_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cum_payroll FROM employee ORDER BY hire_date ASC, emp_id ASC",
    "taskUz": "`employee` ni `hire_date`, `emp_id` bo'yicha tartiblab, ishga kirish sanasi bo'yicha yig'ilib boruvchi jami maosh fondini (`cum_payroll`, aniq `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` bilan) chiqaring (`emp_id`, `last_name`, `hire_date`, `salary`, `cum_payroll`).\nManba: `employee`",
    "taskEn": "Order `employee` by `hire_date ASC, emp_id ASC` and compute cumulative payroll `cum_payroll` using an explicit `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` frame.\nTables: `employee`",
    "taskRu": "Упорядочив `employee` по `hire_date ASC, emp_id ASC`, вычислите накопительный фонд `cum_payroll` через `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`.\nТаблицы: `employee`",
    "task": "`employee` ni `hire_date`, `emp_id` bo'yicha tartiblab, ishga kirish sanasi bo'yicha yig'ilib boruvchi jami maosh fondini (`cum_payroll`, aniq `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` bilan) chiqaring (`emp_id`, `last_name`, `hire_date`, `salary`, `cum_payroll`).\nManba: `employee`"
  },
  {
    "id": 13,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • Running Totals & ROWS Frame",
    "tables": [
      "booking"
    ],
    "title": "Running Total va ROWS Frame #13",
    "titleEn": "Cumulative Sum & ROWS Frame #13",
    "titleRu": "Накопительный итог и ROWS #13",
    "hint": "Doimiy `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` va unikal tie-breaker (masalan `emp_id`/`booking_id`) yozing — aks holda default `RANGE` bir xil qiymatlarni bittada qo'shib yuboradi!",
    "hintEn": "Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` with a unique tie-breaker so ties advance row by row rather than all at once under default `RANGE`.",
    "hintRu": "Указывайте `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` и уникальный идентификатор, иначе режим `RANGE` суммирует совпадения разом.",
    "expectedSql": "SELECT booking_id, booking_ref, booked_at, channel, total_amount, SUM(total_amount) OVER (PARTITION BY channel ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS channel_running_rev FROM booking WHERE status = 'CONFIRMED' ORDER BY channel ASC, booked_at ASC, booking_id ASC",
    "taskUz": "`'CONFIRMED'` buyurtmalar uchun har bir savdo kanali (`channel`) ichida `booked_at, booking_id` tartibida yig'ilib boruvchi tushumni (`channel_running_rev`, `ROWS` frame bilan) chiqaring (`booking_id`, `booking_ref`, `booked_at`, `channel`, `total_amount`, `channel_running_rev`). Tartib: `channel` ASC, `booked_at` ASC, `booking_id` ASC.\nManba: `booking`",
    "taskEn": "For `'CONFIRMED'` bookings, compute cumulative revenue `channel_running_rev` per `channel` ordered by `booked_at ASC, booking_id ASC` with explicit `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. Sort by `channel` ASC, `booked_at` ASC, `booking_id` ASC.\nTables: `booking`",
    "taskRu": "Для `'CONFIRMED'` броней вычислите накопительную выручку `channel_running_rev` по каждому `channel` (`ORDER BY booked_at, booking_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`). Сортировка: `channel` ASC, `booked_at` ASC, `booking_id` ASC.\nТаблицы: `booking`",
    "task": "`'CONFIRMED'` buyurtmalar uchun har bir savdo kanali (`channel`) ichida `booked_at, booking_id` tartibida yig'ilib boruvchi tushumni (`channel_running_rev`, `ROWS` frame bilan) chiqaring (`booking_id`, `booking_ref`, `booked_at`, `channel`, `total_amount`, `channel_running_rev`). Tartib: `channel` ASC, `booked_at` ASC, `booking_id` ASC.\nManba: `booking`"
  },
  {
    "id": 14,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • Running Totals & ROWS Frame",
    "tables": [
      "maintenance_event"
    ],
    "title": "Running Total va ROWS Frame #14",
    "titleEn": "Cumulative Sum & ROWS Frame #14",
    "titleRu": "Накопительный итог и ROWS #14",
    "hint": "Doimiy `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` va unikal tie-breaker (masalan `emp_id`/`booking_id`) yozing — aks holda default `RANGE` bir xil qiymatlarni bittada qo'shib yuboradi!",
    "hintEn": "Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` with a unique tie-breaker so ties advance row by row rather than all at once under default `RANGE`.",
    "hintRu": "Указывайте `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` и уникальный идентификатор, иначе режим `RANGE` суммирует совпадения разом.",
    "expectedSql": "SELECT event_id, aircraft_id, event_date, cost, SUM(cost) OVER (PARTITION BY aircraft_id ORDER BY event_date ASC, event_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS ac_cum_cost, COUNT(*) OVER (PARTITION BY aircraft_id ORDER BY event_date ASC, event_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS ac_event_seq FROM maintenance_event ORDER BY aircraft_id ASC, event_date ASC, event_id ASC",
    "taskUz": "Har bir samolyot (`aircraft_id`) bo'yicha sana tartibida (`event_date, event_id`) jami yig'ilgan texnik xizmat xarajatini (`ac_cum_cost`) va hodisa tartib raqamini (`ac_event_seq`) `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` bilan chiqaring (`aircraft_id` ASC, `event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`",
    "taskEn": "Per `aircraft_id`, compute cumulative maintenance cost (`ac_cum_cost`) and event counter (`ac_event_seq`) ordered by `event_date ASC, event_id ASC` with `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. Sort by `aircraft_id` ASC, `event_date` ASC, `event_id` ASC.\nTables: `maintenance_event`",
    "taskRu": "Для каждого `aircraft_id` вычислите накопительные затраты `ac_cum_cost` и счётчик `ac_event_seq` по `event_date, event_id` с фреймом `ROWS` (`aircraft_id` ASC, `event_date` ASC, `event_id` ASC).\nТаблицы: `maintenance_event`",
    "task": "Har bir samolyot (`aircraft_id`) bo'yicha sana tartibida (`event_date, event_id`) jami yig'ilgan texnik xizmat xarajatini (`ac_cum_cost`) va hodisa tartib raqamini (`ac_event_seq`) `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` bilan chiqaring (`aircraft_id` ASC, `event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`"
  },
  {
    "id": 15,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • Running Totals & ROWS Frame",
    "tables": [
      "booking"
    ],
    "title": "Running Total va ROWS Frame #15",
    "titleEn": "Cumulative Sum & ROWS Frame #15",
    "titleRu": "Накопительный итог и ROWS #15",
    "hint": "Doimiy `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` va unikal tie-breaker (masalan `emp_id`/`booking_id`) yozing — aks holda default `RANGE` bir xil qiymatlarni bittada qo'shib yuboradi!",
    "hintEn": "Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` with a unique tie-breaker so ties advance row by row rather than all at once under default `RANGE`.",
    "hintRu": "Указывайте `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` и уникальный идентификатор, иначе режим `RANGE` суммирует совпадения разом.",
    "expectedSql": "SELECT booking_id, booked_at, total_amount, SUM(total_amount) OVER (ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS run_rev, ROUND(100.0 * SUM(total_amount) OVER (ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) / SUM(total_amount) OVER (), 1) AS cum_pct FROM booking WHERE channel = 'WEB' ORDER BY booked_at ASC, booking_id ASC",
    "taskUz": "Faqat `'WEB'` kanali buyurtmalari uchun `booked_at, booking_id` tartibida yig'ilib boruvchi daromad (`run_rev`, `ROWS` bilan) va umumiy `'WEB'` tushumiga nisbatan yig'ma foizni (`cum_pct`, 1 kasr) chiqaring (`booked_at` ASC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "For `'WEB'` bookings, compute cumulative revenue `run_rev` (`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) and cumulative % share `cum_pct` (1 dec) ordered by `booked_at ASC, booking_id ASC`.\nTables: `booking`",
    "taskRu": "Для броней канала `'WEB'` вычислите накопительную выручку `run_rev` (через `ROWS`) и накопительный процент `cum_pct` (1 знак; `booked_at` ASC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "Faqat `'WEB'` kanali buyurtmalari uchun `booked_at, booking_id` tartibida yig'ilib boruvchi daromad (`run_rev`, `ROWS` bilan) va umumiy `'WEB'` tushumiga nisbatan yig'ma foizni (`cum_pct`, 1 kasr) chiqaring (`booked_at` ASC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 16,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • Running Totals & ROWS Frame",
    "tables": [
      "booking"
    ],
    "title": "Running Total va ROWS Frame #16",
    "titleEn": "Cumulative Sum & ROWS Frame #16",
    "titleRu": "Накопительный итог и ROWS #16",
    "hint": "Doimiy `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` va unikal tie-breaker (masalan `emp_id`/`booking_id`) yozing — aks holda default `RANGE` bir xil qiymatlarni bittada qo'shib yuboradi!",
    "hintEn": "Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` with a unique tie-breaker so ties advance row by row rather than all at once under default `RANGE`.",
    "hintRu": "Указывайте `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` и уникальный идентификатор, иначе режим `RANGE` суммирует совпадения разом.",
    "expectedSql": "SELECT booking_id, booked_at, total_amount, SUM(total_amount) OVER (ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS run_rev, ROUND(100.0 * SUM(total_amount) OVER (ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) / SUM(total_amount) OVER (), 1) AS cum_pct FROM booking WHERE channel = 'MOBILE' ORDER BY booked_at ASC, booking_id ASC",
    "taskUz": "Faqat `'MOBILE'` kanali buyurtmalari uchun `booked_at, booking_id` tartibida yig'ilib boruvchi daromad (`run_rev`, `ROWS` bilan) va umumiy `'MOBILE'` tushumiga nisbatan yig'ma foizni (`cum_pct`, 1 kasr) chiqaring (`booked_at` ASC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "For `'MOBILE'` bookings, compute cumulative revenue `run_rev` (`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) and cumulative % share `cum_pct` (1 dec) ordered by `booked_at ASC, booking_id ASC`.\nTables: `booking`",
    "taskRu": "Для броней канала `'MOBILE'` вычислите накопительную выручку `run_rev` (через `ROWS`) и накопительный процент `cum_pct` (1 знак; `booked_at` ASC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "Faqat `'MOBILE'` kanali buyurtmalari uchun `booked_at, booking_id` tartibida yig'ilib boruvchi daromad (`run_rev`, `ROWS` bilan) va umumiy `'MOBILE'` tushumiga nisbatan yig'ma foizni (`cum_pct`, 1 kasr) chiqaring (`booked_at` ASC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 17,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • Running Totals & ROWS Frame",
    "tables": [
      "booking"
    ],
    "title": "Running Total va ROWS Frame #17",
    "titleEn": "Cumulative Sum & ROWS Frame #17",
    "titleRu": "Накопительный итог и ROWS #17",
    "hint": "Doimiy `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` va unikal tie-breaker (masalan `emp_id`/`booking_id`) yozing — aks holda default `RANGE` bir xil qiymatlarni bittada qo'shib yuboradi!",
    "hintEn": "Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` with a unique tie-breaker so ties advance row by row rather than all at once under default `RANGE`.",
    "hintRu": "Указывайте `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` и уникальный идентификатор, иначе режим `RANGE` суммирует совпадения разом.",
    "expectedSql": "SELECT booking_id, booked_at, total_amount, SUM(total_amount) OVER (ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS run_rev, ROUND(100.0 * SUM(total_amount) OVER (ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) / SUM(total_amount) OVER (), 1) AS cum_pct FROM booking WHERE channel = 'PHONE' ORDER BY booked_at ASC, booking_id ASC",
    "taskUz": "Faqat `'PHONE'` kanali buyurtmalari uchun `booked_at, booking_id` tartibida yig'ilib boruvchi daromad (`run_rev`, `ROWS` bilan) va umumiy `'PHONE'` tushumiga nisbatan yig'ma foizni (`cum_pct`, 1 kasr) chiqaring (`booked_at` ASC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "For `'PHONE'` bookings, compute cumulative revenue `run_rev` (`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) and cumulative % share `cum_pct` (1 dec) ordered by `booked_at ASC, booking_id ASC`.\nTables: `booking`",
    "taskRu": "Для броней канала `'PHONE'` вычислите накопительную выручку `run_rev` (через `ROWS`) и накопительный процент `cum_pct` (1 знак; `booked_at` ASC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "Faqat `'PHONE'` kanali buyurtmalari uchun `booked_at, booking_id` tartibida yig'ilib boruvchi daromad (`run_rev`, `ROWS` bilan) va umumiy `'PHONE'` tushumiga nisbatan yig'ma foizni (`cum_pct`, 1 kasr) chiqaring (`booked_at` ASC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 18,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • Running Totals & ROWS Frame",
    "tables": [
      "booking"
    ],
    "title": "Running Total va ROWS Frame #18",
    "titleEn": "Cumulative Sum & ROWS Frame #18",
    "titleRu": "Накопительный итог и ROWS #18",
    "hint": "Doimiy `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` va unikal tie-breaker (masalan `emp_id`/`booking_id`) yozing — aks holda default `RANGE` bir xil qiymatlarni bittada qo'shib yuboradi!",
    "hintEn": "Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` with a unique tie-breaker so ties advance row by row rather than all at once under default `RANGE`.",
    "hintRu": "Указывайте `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` и уникальный идентификатор, иначе режим `RANGE` суммирует совпадения разом.",
    "expectedSql": "SELECT booking_id, booked_at, total_amount, SUM(total_amount) OVER (ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS run_rev, ROUND(100.0 * SUM(total_amount) OVER (ORDER BY booked_at ASC, booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) / SUM(total_amount) OVER (), 1) AS cum_pct FROM booking WHERE channel = 'AGENT' ORDER BY booked_at ASC, booking_id ASC",
    "taskUz": "Faqat `'AGENT'` kanali buyurtmalari uchun `booked_at, booking_id` tartibida yig'ilib boruvchi daromad (`run_rev`, `ROWS` bilan) va umumiy `'AGENT'` tushumiga nisbatan yig'ma foizni (`cum_pct`, 1 kasr) chiqaring (`booked_at` ASC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "For `'AGENT'` bookings, compute cumulative revenue `run_rev` (`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) and cumulative % share `cum_pct` (1 dec) ordered by `booked_at ASC, booking_id ASC`.\nTables: `booking`",
    "taskRu": "Для броней канала `'AGENT'` вычислите накопительную выручку `run_rev` (через `ROWS`) и накопительный процент `cum_pct` (1 знак; `booked_at` ASC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "Faqat `'AGENT'` kanali buyurtmalari uchun `booked_at, booking_id` tartibida yig'ilib boruvchi daromad (`run_rev`, `ROWS` bilan) va umumiy `'AGENT'` tushumiga nisbatan yig'ma foizni (`cum_pct`, 1 kasr) chiqaring (`booked_at` ASC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 19,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • Running Totals & ROWS Frame",
    "tables": [
      "ticket"
    ],
    "title": "Running Total va ROWS Frame #19",
    "titleEn": "Cumulative Sum & ROWS Frame #19",
    "titleRu": "Накопительный итог и ROWS #19",
    "hint": "Doimiy `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` va unikal tie-breaker (masalan `emp_id`/`booking_id`) yozing — aks holda default `RANGE` bir xil qiymatlarni bittada qo'shib yuboradi!",
    "hintEn": "Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` with a unique tie-breaker so ties advance row by row rather than all at once under default `RANGE`.",
    "hintRu": "Указывайте `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` и уникальный идентификатор, иначе режим `RANGE` суммирует совпадения разом.",
    "expectedSql": "SELECT ticket_id, flight_id, price, SUM(price) OVER (PARTITION BY flight_id ORDER BY ticket_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS flt_cum_sales FROM ticket WHERE fare_class = 'ECONOMY' ORDER BY flight_id ASC, ticket_id ASC",
    "taskUz": "Faqat `'ECONOMY'` klassidagi chiptalar uchun har bir reys (`flight_id`) ichida `ticket_id` bo'yicha yig'ilib boruvchi savdo summasini (`flt_cum_sales`, `ROWS` frame bilan) chiqaring (`flight_id` ASC, `ticket_id` ASC).\nManba: `ticket`",
    "taskEn": "For `'ECONOMY'` tickets, compute per-flight cumulative ticket revenue `flt_cum_sales` ordered by `ticket_id ASC` with `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. Sort by `flight_id` ASC, `ticket_id` ASC.\nTables: `ticket`",
    "taskRu": "Для билетов класса `'ECONOMY'` вычислите накопительную сумму по рейсу `flt_cum_sales` через `ROWS` (`flight_id` ASC, `ticket_id` ASC).\nТаблицы: `ticket`",
    "task": "Faqat `'ECONOMY'` klassidagi chiptalar uchun har bir reys (`flight_id`) ichida `ticket_id` bo'yicha yig'ilib boruvchi savdo summasini (`flt_cum_sales`, `ROWS` frame bilan) chiqaring (`flight_id` ASC, `ticket_id` ASC).\nManba: `ticket`"
  },
  {
    "id": 20,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • Running Totals & ROWS Frame",
    "tables": [
      "ticket"
    ],
    "title": "Running Total va ROWS Frame #20",
    "titleEn": "Cumulative Sum & ROWS Frame #20",
    "titleRu": "Накопительный итог и ROWS #20",
    "hint": "Doimiy `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` va unikal tie-breaker (masalan `emp_id`/`booking_id`) yozing — aks holda default `RANGE` bir xil qiymatlarni bittada qo'shib yuboradi!",
    "hintEn": "Always write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` with a unique tie-breaker so ties advance row by row rather than all at once under default `RANGE`.",
    "hintRu": "Указывайте `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` и уникальный идентификатор, иначе режим `RANGE` суммирует совпадения разом.",
    "expectedSql": "SELECT ticket_id, flight_id, price, SUM(price) OVER (PARTITION BY flight_id ORDER BY ticket_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS flt_cum_sales FROM ticket WHERE fare_class = 'BUSINESS' ORDER BY flight_id ASC, ticket_id ASC",
    "taskUz": "Faqat `'BUSINESS'` klassidagi chiptalar uchun har bir reys (`flight_id`) ichida `ticket_id` bo'yicha yig'ilib boruvchi savdo summasini (`flt_cum_sales`, `ROWS` frame bilan) chiqaring (`flight_id` ASC, `ticket_id` ASC).\nManba: `ticket`",
    "taskEn": "For `'BUSINESS'` tickets, compute per-flight cumulative ticket revenue `flt_cum_sales` ordered by `ticket_id ASC` with `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. Sort by `flight_id` ASC, `ticket_id` ASC.\nTables: `ticket`",
    "taskRu": "Для билетов класса `'BUSINESS'` вычислите накопительную сумму по рейсу `flt_cum_sales` через `ROWS` (`flight_id` ASC, `ticket_id` ASC).\nТаблицы: `ticket`",
    "task": "Faqat `'BUSINESS'` klassidagi chiptalar uchun har bir reys (`flight_id`) ichida `ticket_id` bo'yicha yig'ilib boruvchi savdo summasini (`flt_cum_sales`, `ROWS` frame bilan) chiqaring (`flight_id` ASC, `ticket_id` ASC).\nManba: `ticket`"
  },
  {
    "id": 21,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "employee"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #21",
    "titleEn": "Ranking Functions Comparison #21",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #21",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT emp_id, last_name, job_title, salary, ROW_NUMBER() OVER (ORDER BY salary DESC, emp_id ASC) AS row_num, RANK() OVER (ORDER BY salary DESC) AS sal_rank, DENSE_RANK() OVER (ORDER BY salary DESC) AS sal_dense_rank FROM employee ORDER BY salary DESC, emp_id ASC",
    "taskUz": "`employee` da maosh bo'yicha kamayish tartibida `ROW_NUMBER()` (`row_num`, tie-break `emp_id` ASC), `RANK()` (`sal_rank`) va `DENSE_RANK()` (`sal_dense_rank`) ni yonma-yon chiqaring (`salary` DESC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Compare `ROW_NUMBER()` (`row_num`, tie-broken by `emp_id` ASC), `RANK()` (`sal_rank`), and `DENSE_RANK()` (`sal_dense_rank`) ordered by `salary DESC` in `employee`. Sort by `salary` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Сравните `ROW_NUMBER()` (`row_num`), `RANK()` (`sal_rank`) и `DENSE_RANK()` (`sal_dense_rank`) по убыванию зарплаты в `employee` (`salary` DESC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "`employee` da maosh bo'yicha kamayish tartibida `ROW_NUMBER()` (`row_num`, tie-break `emp_id` ASC), `RANK()` (`sal_rank`) va `DENSE_RANK()` (`sal_dense_rank`) ni yonma-yon chiqaring (`salary` DESC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 22,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "employee"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #22",
    "titleEn": "Ranking Functions Comparison #22",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #22",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, salary, ROW_NUMBER() OVER (PARTITION BY base_airport ORDER BY salary DESC, emp_id ASC) AS rn, RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC) AS rnk, DENSE_RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC) AS drnk FROM employee ORDER BY base_airport ASC, salary DESC, emp_id ASC",
    "taskUz": "Har bir `base_airport` bo'limi ichida xodimlarni maosh bo'yicha 3 xil usul bilan reytinglang: `rn` (`ROW_NUMBER`), `rnk` (`RANK`) va `drnk` (`DENSE_RANK`). Tartib: `base_airport` ASC, `salary` DESC, `emp_id` ASC.\nManba: `employee`",
    "taskEn": "Within each `base_airport`, rank employees by `salary DESC` using `ROW_NUMBER()` (`rn`), `RANK()` (`rnk`), and `DENSE_RANK()` (`drnk`). Sort by `base_airport` ASC, `salary` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Внутри каждого `base_airport` проранжируйте сотрудников по убыванию зарплаты через `ROW_NUMBER()` (`rn`), `RANK()` (`rnk`) и `DENSE_RANK()` (`drnk`) (`base_airport` ASC, `salary` DESC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "Har bir `base_airport` bo'limi ichida xodimlarni maosh bo'yicha 3 xil usul bilan reytinglang: `rn` (`ROW_NUMBER`), `rnk` (`RANK`) va `drnk` (`DENSE_RANK`). Tartib: `base_airport` ASC, `salary` DESC, `emp_id` ASC.\nManba: `employee`"
  },
  {
    "id": 23,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "employee"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #23",
    "titleEn": "Ranking Functions Comparison #23",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #23",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, hire_date, ROW_NUMBER() OVER (PARTITION BY base_airport ORDER BY hire_date ASC, emp_id ASC) AS seniority_no FROM employee ORDER BY base_airport ASC, seniority_no ASC",
    "taskUz": "Har bir bazada eng oldin ishga kirganidan boshlab (`hire_date ASC, emp_id ASC`) `ROW_NUMBER()` yordamida staj tartib raqamini (`seniority_no`) chiqaring (`emp_id`, `last_name`, `base_airport`, `hire_date`, `seniority_no`). Tartib: `base_airport` ASC, `seniority_no` ASC.\nManba: `employee`",
    "taskEn": "Number employees by hiring seniority (`hire_date ASC, emp_id ASC`) within each `base_airport` as `seniority_no` (`ROW_NUMBER`). Sort by `base_airport` ASC, `seniority_no` ASC.\nTables: `employee`",
    "taskRu": "Пронумеруйте сотрудников по дате найма (`hire_date ASC, emp_id ASC`) внутри каждого `base_airport` как `seniority_no` (`base_airport` ASC, `seniority_no` ASC).\nТаблицы: `employee`",
    "task": "Har bir bazada eng oldin ishga kirganidan boshlab (`hire_date ASC, emp_id ASC`) `ROW_NUMBER()` yordamida staj tartib raqamini (`seniority_no`) chiqaring (`emp_id`, `last_name`, `base_airport`, `hire_date`, `seniority_no`). Tartib: `base_airport` ASC, `seniority_no` ASC.\nManba: `employee`"
  },
  {
    "id": 24,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "route"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #24",
    "titleEn": "Ranking Functions Comparison #24",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #24",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT route_id, origin_code, destination_code, distance_km, DENSE_RANK() OVER (PARTITION BY origin_code ORDER BY distance_km DESC) AS dist_dense_rank FROM route ORDER BY origin_code ASC, dist_dense_rank ASC, route_id ASC",
    "taskUz": "Har bir `origin_code` dan chiquvchi yo'nalishlarni masofasi (`distance_km DESC`) bo'yicha oraliqsiz `DENSE_RANK()` (`dist_dense_rank`) bilan baholang (`origin_code` ASC, `dist_dense_rank` ASC, `route_id` ASC).\nManba: `route`",
    "taskEn": "Rank routes per `origin_code` by `distance_km DESC` without gaps using `DENSE_RANK()` (`dist_dense_rank`). Sort by `origin_code` ASC, `dist_dense_rank` ASC, `route_id` ASC.\nTables: `route`",
    "taskRu": "Присвойте маршрутам ранг без пропусков `DENSE_RANK()` (`dist_dense_rank`) по `distance_km DESC` внутри `origin_code` (`origin_code` ASC, `dist_dense_rank` ASC, `route_id` ASC).\nТаблицы: `route`",
    "task": "Har bir `origin_code` dan chiquvchi yo'nalishlarni masofasi (`distance_km DESC`) bo'yicha oraliqsiz `DENSE_RANK()` (`dist_dense_rank`) bilan baholang (`origin_code` ASC, `dist_dense_rank` ASC, `route_id` ASC).\nManba: `route`"
  },
  {
    "id": 25,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "aircraft_type"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #25",
    "titleEn": "Ranking Functions Comparison #25",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #25",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT type_code, manufacturer, model, range_km, RANK() OVER (PARTITION BY manufacturer ORDER BY range_km DESC) AS range_rank, DENSE_RANK() OVER (ORDER BY range_km DESC) AS global_dense_rank FROM aircraft_type ORDER BY manufacturer ASC, range_rank ASC, type_code ASC",
    "taskUz": "`aircraft_type` da har bir model uchun o'z ishlab chiqaruvchisi ichidagi uchish masofasi o'rnini (`range_rank` via `RANK()`) va umumiy flotdagi o'rnini (`global_dense_rank` via `DENSE_RANK()`) chiqaring (`manufacturer` ASC, `range_rank` ASC, `type_code` ASC).\nManba: `aircraft_type`",
    "taskEn": "In `aircraft_type`, compute each model's `manufacturer` rank (`range_rank` via `RANK()`) and fleet-wide rank (`global_dense_rank` via `DENSE_RANK()`) by `range_km DESC`. Sort by `manufacturer` ASC, `range_rank` ASC, `type_code` ASC.\nTables: `aircraft_type`",
    "taskRu": "В `aircraft_type` вычислите `range_rank` (`RANK()` по производителю) и общий `global_dense_rank` (`DENSE_RANK()`) по `range_km DESC` (`manufacturer` ASC, `range_rank` ASC, `type_code` ASC).\nТаблицы: `aircraft_type`",
    "task": "`aircraft_type` da har bir model uchun o'z ishlab chiqaruvchisi ichidagi uchish masofasi o'rnini (`range_rank` via `RANK()`) va umumiy flotdagi o'rnini (`global_dense_rank` via `DENSE_RANK()`) chiqaring (`manufacturer` ASC, `range_rank` ASC, `type_code` ASC).\nManba: `aircraft_type`"
  },
  {
    "id": 26,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "ticket"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #26",
    "titleEn": "Ranking Functions Comparison #26",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #26",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT ticket_id, fare_class, price, RANK() OVER (PARTITION BY fare_class ORDER BY price DESC) AS class_price_rank, ROW_NUMBER() OVER (PARTITION BY fare_class ORDER BY price DESC, ticket_id ASC) AS class_row_no FROM ticket ORDER BY fare_class ASC, class_row_no ASC",
    "taskUz": "Har bir `fare_class` ichida chiptalarni narx (`price DESC`) bo'yicha `RANK()` (`class_price_rank`) va `ROW_NUMBER()` (`class_row_no`, tie-break `ticket_id`) bilan reytinglang (`fare_class` ASC, `class_row_no` ASC).\nManba: `ticket`",
    "taskEn": "Inside each `fare_class`, compute both `RANK()` (`class_price_rank`) and `ROW_NUMBER()` (`class_row_no`, tie-break `ticket_id`) ordered by `price DESC`. Sort by `fare_class` ASC, `class_row_no` ASC.\nTables: `ticket`",
    "taskRu": "Внутри каждого `fare_class` посчитайте `RANK()` (`class_price_rank`) и `ROW_NUMBER()` (`class_row_no`) по убыванию цены (`fare_class` ASC, `class_row_no` ASC).\nТаблицы: `ticket`",
    "task": "Har bir `fare_class` ichida chiptalarni narx (`price DESC`) bo'yicha `RANK()` (`class_price_rank`) va `ROW_NUMBER()` (`class_row_no`, tie-break `ticket_id`) bilan reytinglang (`fare_class` ASC, `class_row_no` ASC).\nManba: `ticket`"
  },
  {
    "id": 27,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "booking"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #27",
    "titleEn": "Ranking Functions Comparison #27",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #27",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT booking_id, booking_ref, channel, total_amount, DENSE_RANK() OVER (PARTITION BY channel ORDER BY total_amount DESC) AS spend_drank FROM booking WHERE status = 'CONFIRMED' ORDER BY channel ASC, spend_drank ASC, booking_id ASC",
    "taskUz": "`'CONFIRMED'` buyurtmalarni har bir `channel` ichida `total_amount DESC` bo'yicha `DENSE_RANK()` (`spend_drank`) bilan tartiblang (`channel` ASC, `spend_drank` ASC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "For `'CONFIRMED'` bookings, compute gapless `DENSE_RANK()` (`spend_drank`) by `total_amount DESC` within each `channel`. Sort by `channel` ASC, `spend_drank` ASC, `booking_id` ASC.\nTables: `booking`",
    "taskRu": "Для `'CONFIRMED'` броней присвойте ранг без пропусков `DENSE_RANK()` (`spend_drank`) по `total_amount DESC` в каждом `channel` (`channel` ASC, `spend_drank` ASC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "`'CONFIRMED'` buyurtmalarni har bir `channel` ichida `total_amount DESC` bo'yicha `DENSE_RANK()` (`spend_drank`) bilan tartiblang (`channel` ASC, `spend_drank` ASC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 28,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "maintenance_event"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #28",
    "titleEn": "Ranking Functions Comparison #28",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #28",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT event_id, event_type, cost, RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS cost_rank_gaps, DENSE_RANK() OVER (PARTITION BY event_type ORDER BY cost DESC) AS cost_rank_nogaps FROM maintenance_event ORDER BY event_type ASC, cost DESC, event_id ASC",
    "taskUz": "`maintenance_event` da har bir `event_type` ichida narx (`cost DESC`) bo'yicha bo'shliqli `RANK()` (`cost_rank_gaps`) va bo'shliqsiz `DENSE_RANK()` (`cost_rank_nogaps`) ni chiqaring (`event_type` ASC, `cost` DESC, `event_id` ASC).\nManba: `maintenance_event`",
    "taskEn": "In `maintenance_event`, compare `RANK()` (`cost_rank_gaps`) vs `DENSE_RANK()` (`cost_rank_nogaps`) ordered by `cost DESC` within each `event_type`. Sort by `event_type` ASC, `cost` DESC, `event_id` ASC.\nTables: `maintenance_event`",
    "taskRu": "В `maintenance_event` сравните `RANK()` (`cost_rank_gaps`) и `DENSE_RANK()` (`cost_rank_nogaps`) по `cost DESC` в каждом `event_type` (`event_type` ASC, `cost` DESC, `event_id` ASC).\nТаблицы: `maintenance_event`",
    "task": "`maintenance_event` da har bir `event_type` ichida narx (`cost DESC`) bo'yicha bo'shliqli `RANK()` (`cost_rank_gaps`) va bo'shliqsiz `DENSE_RANK()` (`cost_rank_nogaps`) ni chiqaring (`event_type` ASC, `cost` DESC, `event_id` ASC).\nManba: `maintenance_event`"
  },
  {
    "id": 29,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "passenger"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #29",
    "titleEn": "Ranking Functions Comparison #29",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #29",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT passenger_id, last_name, country_code, date_of_birth, ROW_NUMBER() OVER (PARTITION BY country_code ORDER BY date_of_birth ASC, passenger_id ASC) AS age_order FROM passenger ORDER BY country_code ASC, age_order ASC",
    "taskUz": "Har bir davlat (`country_code`) ichida yo'lovchilarni eng kattasidan boshlab (`date_of_birth ASC, passenger_id ASC`) `ROW_NUMBER()` (`age_order`) bilan raqamlang (`country_code` ASC, `age_order` ASC).\nManba: `passenger`",
    "taskEn": "Number passengers from oldest to youngest (`date_of_birth ASC, passenger_id ASC`) within each `country_code` using `ROW_NUMBER()` (`age_order`). Sort by `country_code` ASC, `age_order` ASC.\nTables: `passenger`",
    "taskRu": "Пронумеруйте пассажиров от старшего к младшему (`date_of_birth ASC, passenger_id ASC`) в каждом `country_code` как `age_order` (`country_code` ASC, `age_order` ASC).\nТаблицы: `passenger`",
    "task": "Har bir davlat (`country_code`) ichida yo'lovchilarni eng kattasidan boshlab (`date_of_birth ASC, passenger_id ASC`) `ROW_NUMBER()` (`age_order`) bilan raqamlang (`country_code` ASC, `age_order` ASC).\nManba: `passenger`"
  },
  {
    "id": 30,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "airport"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #30",
    "titleEn": "Ranking Functions Comparison #30",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #30",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT airport_code, airport_name, country_code, opened_year, RANK() OVER (PARTITION BY country_code ORDER BY opened_year ASC) AS oldest_rank FROM airport ORDER BY country_code ASC, oldest_rank ASC, airport_code ASC",
    "taskUz": "Har bir davlat (`country_code`) aeroportlarini ochilish yili (`opened_year ASC`) bo'yicha `RANK()` (`oldest_rank`) bilan tartiblang (`country_code` ASC, `oldest_rank` ASC, `airport_code` ASC).\nManba: `airport`",
    "taskEn": "Rank airports within each `country_code` by `opened_year ASC` using `RANK()` (`oldest_rank`). Sort by `country_code` ASC, `oldest_rank` ASC, `airport_code` ASC.\nTables: `airport`",
    "taskRu": "Проранжируйте аэропорты по `opened_year ASC` в каждой стране с помощью `RANK()` (`oldest_rank`; `country_code` ASC, `oldest_rank` ASC, `airport_code` ASC).\nТаблицы: `airport`",
    "task": "Har bir davlat (`country_code`) aeroportlarini ochilish yili (`opened_year ASC`) bo'yicha `RANK()` (`oldest_rank`) bilan tartiblang (`country_code` ASC, `oldest_rank` ASC, `airport_code` ASC).\nManba: `airport`"
  },
  {
    "id": 31,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "passenger",
      "booking"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #31",
    "titleEn": "Ranking Functions Comparison #31",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #31",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT p.passenger_id, p.last_name, p.country_code, COUNT(b.booking_id) AS bk_cnt, DENSE_RANK() OVER (PARTITION BY p.country_code ORDER BY COUNT(b.booking_id) DESC) AS activity_rank FROM passenger p JOIN booking b ON b.passenger_id = p.passenger_id GROUP BY p.passenger_id, p.last_name, p.country_code ORDER BY p.country_code ASC, activity_rank ASC, p.passenger_id ASC",
    "taskUz": "`GROUP BY` va oyna funksiyasi birga: har bir yo'lovchining buyurtmalar sonini (`bk_cnt`) hisoblab, o'z davlati ichida `DENSE_RANK() OVER (PARTITION BY p.country_code ORDER BY COUNT(b.booking_id) DESC)` bilan reytinglang (`activity_rank`). Tartib: `country_code` ASC, `activity_rank` ASC, `passenger_id` ASC.\nManba: `passenger, booking`",
    "taskEn": "Combine `GROUP BY` and window ranking: count bookings per passenger (`bk_cnt`) and rank within `p.country_code` using `DENSE_RANK() OVER (PARTITION BY p.country_code ORDER BY COUNT(b.booking_id) DESC)` as `activity_rank`. Sort by `country_code` ASC, `activity_rank` ASC, `passenger_id` ASC.\nTables: `passenger, booking`",
    "taskRu": "Совместите `GROUP BY` и окно: посчитайте брони пассажира (`bk_cnt`) и задайте `activity_rank` через `DENSE_RANK() OVER (PARTITION BY p.country_code ORDER BY COUNT(b.booking_id) DESC)` (`country_code` ASC, `activity_rank` ASC, `passenger_id` ASC).\nТаблицы: `passenger, booking`",
    "task": "`GROUP BY` va oyna funksiyasi birga: har bir yo'lovchining buyurtmalar sonini (`bk_cnt`) hisoblab, o'z davlati ichida `DENSE_RANK() OVER (PARTITION BY p.country_code ORDER BY COUNT(b.booking_id) DESC)` bilan reytinglang (`activity_rank`). Tartib: `country_code` ASC, `activity_rank` ASC, `passenger_id` ASC.\nManba: `passenger, booking`"
  },
  {
    "id": 32,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W7 S1 • ROW_NUMBER vs RANK vs DENSE_RANK",
    "tables": [
      "aircraft",
      "flight"
    ],
    "title": "Reytinglash: ROW_NUMBER / RANK / DENSE_RANK #32",
    "titleEn": "Ranking Functions Comparison #32",
    "titleRu": "Ранжирование: ROW_NUMBER / RANK / DENSE_RANK #32",
    "hint": "Teng qiymatlar (tie) uchun: `RANK()` keyingi raqamni sakrab o'tadi (`1,1,3`), `DENSE_RANK()` uzluksiz (`1,1,2`), `ROW_NUMBER()` doim noyob (`1,2,3`).",
    "hintEn": "On ties: `RANK()` skips (`1,1,3`), `DENSE_RANK()` has no gaps (`1,1,2`), and `ROW_NUMBER()` assigns unique positions (`1,2,3`).",
    "hintRu": "При равенстве: `RANK()` оставляет пропуски (`1,1,3`), `DENSE_RANK()` не пропускает (`1,1,2`), `ROW_NUMBER()` даёт уникальные номера.",
    "expectedSql": "SELECT a.aircraft_id, a.registration, a.type_code, COUNT(f.flight_id) AS flt_cnt, RANK() OVER (PARTITION BY a.type_code ORDER BY COUNT(f.flight_id) DESC) AS util_rank FROM aircraft a JOIN flight f ON f.aircraft_id = a.aircraft_id WHERE f.status = 'COMPLETED' GROUP BY a.aircraft_id, a.registration, a.type_code ORDER BY a.type_code ASC, util_rank ASC, a.aircraft_id ASC",
    "taskUz": "Har bir samolyotning `'COMPLETED'` reyslari sonini (`flt_cnt`) `GROUP BY` bilan hisoblang va o'z modeli (`type_code`) ichida `RANK()` (`util_rank`) bilan tartiblang (`type_code` ASC, `util_rank` ASC, `aircraft_id` ASC).\nManba: `aircraft, flight`",
    "taskEn": "Count `'COMPLETED'` flights per aircraft (`flt_cnt`) and rank each aircraft within `a.type_code` using `RANK() OVER (PARTITION BY a.type_code ORDER BY COUNT(f.flight_id) DESC)` (`util_rank`). Sort by `type_code` ASC, `util_rank` ASC, `aircraft_id` ASC.\nTables: `aircraft, flight`",
    "taskRu": "Посчитайте завершённые рейсы на самолёт (`flt_cnt`) и присвойте ранг `util_rank` внутри `type_code` через `RANK()` (`type_code` ASC, `util_rank` ASC, `aircraft_id` ASC).\nТаблицы: `aircraft, flight`",
    "task": "Har bir samolyotning `'COMPLETED'` reyslari sonini (`flt_cnt`) `GROUP BY` bilan hisoblang va o'z modeli (`type_code`) ichida `RANK()` (`util_rank`) bilan tartiblang (`type_code` ASC, `util_rank` ASC, `aircraft_id` ASC).\nManba: `aircraft, flight`"
  },
  {
    "id": 33,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W7 S1 • NTILE, PERCENT_RANK & LAST_VALUE",
    "tables": [
      "employee"
    ],
    "title": "NTILE, PERCENT_RANK & FIRST/LAST_VALUE #33",
    "titleEn": "NTILE, PERCENT_RANK & Boundary Values #33",
    "titleRu": "NTILE, PERCENT_RANK и FIRST/LAST_VALUE #33",
    "hint": "`LAST_VALUE(...)` default ramka (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) bilan oxirgi qatorni emas, joriy qatorni qaytaradi! Haqiqiy oxirini olish uchun `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` qo'shing.",
    "hintEn": "`LAST_VALUE()` defaults to ending at `CURRENT ROW`; append `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` to inspect the partition's true final row.",
    "hintRu": "`LAST_VALUE()` по умолчанию заканчивается на текущей строке; добавьте `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`.",
    "expectedSql": "SELECT emp_id, last_name, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_comp, NTILE(3) OVER (ORDER BY salary + COALESCE(bonus, 0) DESC, emp_id ASC) AS pay_tier FROM employee ORDER BY total_comp DESC, emp_id ASC",
    "taskUz": "S07 6-masala uslubida: barcha xodimlarni jami daromad (`salary + COALESCE(bonus, 0)` AS `total_comp`) bo'yicha `NTILE(3)` orqali `3` ta teng guruhga (`pay_tier`) bo'ling (`emp_id`, `last_name`, `salary`, `bonus`, `total_comp`, `pay_tier`). Tartib: `total_comp` DESC, `emp_id` ASC.\nManba: `employee`",
    "taskEn": "Following S07 Task 6, split all employees into 3 tiers (`pay_tier`) using `NTILE(3)` ordered by total compensation `salary + COALESCE(bonus, 0) DESC, emp_id ASC` (`total_comp`). Sort by `total_comp` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "По аналогии с S07 Task 6 разделите сотрудников на 3 группы (`pay_tier`) через `NTILE(3)` по общему доходу `salary + COALESCE(bonus, 0) DESC` (`total_comp` DESC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "S07 6-masala uslubida: barcha xodimlarni jami daromad (`salary + COALESCE(bonus, 0)` AS `total_comp`) bo'yicha `NTILE(3)` orqali `3` ta teng guruhga (`pay_tier`) bo'ling (`emp_id`, `last_name`, `salary`, `bonus`, `total_comp`, `pay_tier`). Tartib: `total_comp` DESC, `emp_id` ASC.\nManba: `employee`"
  },
  {
    "id": 34,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W7 S1 • NTILE, PERCENT_RANK & LAST_VALUE",
    "tables": [
      "booking"
    ],
    "title": "NTILE, PERCENT_RANK & FIRST/LAST_VALUE #34",
    "titleEn": "NTILE, PERCENT_RANK & Boundary Values #34",
    "titleRu": "NTILE, PERCENT_RANK и FIRST/LAST_VALUE #34",
    "hint": "`LAST_VALUE(...)` default ramka (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) bilan oxirgi qatorni emas, joriy qatorni qaytaradi! Haqiqiy oxirini olish uchun `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` qo'shing.",
    "hintEn": "`LAST_VALUE()` defaults to ending at `CURRENT ROW`; append `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` to inspect the partition's true final row.",
    "hintRu": "`LAST_VALUE()` по умолчанию заканчивается на текущей строке; добавьте `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`.",
    "expectedSql": "SELECT booking_id, booking_ref, total_amount, NTILE(4) OVER (ORDER BY total_amount ASC, booking_id ASC) AS spend_quartile FROM booking WHERE status = 'CONFIRMED' ORDER BY total_amount ASC, booking_id ASC",
    "taskUz": "`'CONFIRMED'` buyurtmalarni `total_amount` bo'yicha `4` ta kvartilga (`spend_quartile` via `NTILE(4)`) ajrating (`booking_id`, `booking_ref`, `total_amount`, `spend_quartile`). Tartib: `total_amount` ASC, `booking_id` ASC.\nManba: `booking`",
    "taskEn": "Bucket `'CONFIRMED'` bookings into 4 quartiles (`spend_quartile` using `NTILE(4)`) ordered by `total_amount ASC, booking_id ASC`.\nTables: `booking`",
    "taskRu": "Разбейте `'CONFIRMED'` брони на 4 квартиля (`spend_quartile` через `NTILE(4)`) по `total_amount ASC, booking_id ASC`.\nТаблицы: `booking`",
    "task": "`'CONFIRMED'` buyurtmalarni `total_amount` bo'yicha `4` ta kvartilga (`spend_quartile` via `NTILE(4)`) ajrating (`booking_id`, `booking_ref`, `total_amount`, `spend_quartile`). Tartib: `total_amount` ASC, `booking_id` ASC.\nManba: `booking`"
  },
  {
    "id": 35,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W7 S1 • NTILE, PERCENT_RANK & LAST_VALUE",
    "tables": [
      "employee"
    ],
    "title": "NTILE, PERCENT_RANK & FIRST/LAST_VALUE #35",
    "titleEn": "NTILE, PERCENT_RANK & Boundary Values #35",
    "titleRu": "NTILE, PERCENT_RANK и FIRST/LAST_VALUE #35",
    "hint": "`LAST_VALUE(...)` default ramka (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) bilan oxirgi qatorni emas, joriy qatorni qaytaradi! Haqiqiy oxirini olish uchun `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` qo'shing.",
    "hintEn": "`LAST_VALUE()` defaults to ending at `CURRENT ROW`; append `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` to inspect the partition's true final row.",
    "hintRu": "`LAST_VALUE()` по умолчанию заканчивается на текущей строке; добавьте `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, salary, ROUND(PERCENT_RANK() OVER (PARTITION BY base_airport ORDER BY salary ASC) * 100, 1) AS sal_pct_rank, ROUND(CUME_DIST() OVER (PARTITION BY base_airport ORDER BY salary ASC) * 100, 1) AS sal_cume_dist FROM employee ORDER BY base_airport ASC, sal_pct_rank DESC, emp_id ASC",
    "taskUz": "S07 H4 (`PERCENT_RANK` vs `CUME_DIST`): har bir `base_airport` ichida maoshning nisbiy foiz o'rnini (`sal_pct_rank` = `ROUND(PERCENT_RANK() * 100, 1)`) hamda yig'ma taqsimot ulushini (`sal_cume_dist` = `ROUND(CUME_DIST() * 100, 1)`) chiqaring (`base_airport` ASC, `sal_pct_rank` DESC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "S07 H4 (`PERCENT_RANK` vs `CUME_DIST`): within each `base_airport` ordered by `salary ASC`, compute `sal_pct_rank` (`ROUND(PERCENT_RANK() * 100, 1)`) alongside `sal_cume_dist` (`ROUND(CUME_DIST() * 100, 1)`). Sort by `base_airport` ASC, `sal_pct_rank` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "S07 H4 (`PERCENT_RANK` и `CUME_DIST`): внутри `base_airport` по `salary ASC` вычислите `sal_pct_rank` и `sal_cume_dist` (умноженные на 100, 1 знак; `base_airport` ASC, `sal_pct_rank` DESC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "S07 H4 (`PERCENT_RANK` vs `CUME_DIST`): har bir `base_airport` ichida maoshning nisbiy foiz o'rnini (`sal_pct_rank` = `ROUND(PERCENT_RANK() * 100, 1)`) hamda yig'ma taqsimot ulushini (`sal_cume_dist` = `ROUND(CUME_DIST() * 100, 1)`) chiqaring (`base_airport` ASC, `sal_pct_rank` DESC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 36,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W7 S1 • NTILE, PERCENT_RANK & LAST_VALUE",
    "tables": [
      "employee"
    ],
    "title": "NTILE, PERCENT_RANK & FIRST/LAST_VALUE #36",
    "titleEn": "NTILE, PERCENT_RANK & Boundary Values #36",
    "titleRu": "NTILE, PERCENT_RANK и FIRST/LAST_VALUE #36",
    "hint": "`LAST_VALUE(...)` default ramka (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) bilan oxirgi qatorni emas, joriy qatorni qaytaradi! Haqiqiy oxirini olish uchun `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` qo'shing.",
    "hintEn": "`LAST_VALUE()` defaults to ending at `CURRENT ROW`; append `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` to inspect the partition's true final row.",
    "hintRu": "`LAST_VALUE()` по умолчанию заканчивается на текущей строке; добавьте `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`.",
    "expectedSql": "SELECT emp_id, last_name, job_title, hire_date, salary, FIRST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY hire_date ASC, emp_id ASC) AS oldest_hire_sal, LAST_VALUE(salary) OVER (PARTITION BY job_title ORDER BY hire_date ASC, emp_id ASC RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING) AS newest_hire_sal FROM employee ORDER BY job_title ASC, hire_date ASC, emp_id ASC",
    "taskUz": "S07 4-masala (`LAST_VALUE` tuzog'i!): har bir `job_title` ichida eng eski xodim maoshini (`oldest_hire_sal` via `FIRST_VALUE`) va eng yangi xodim maoshini (`newest_hire_sal` via `LAST_VALUE` — to'g'ri `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` ramkasi bilan!) chiqaring (`job_title` ASC, `hire_date` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "S07 Task 4 (`LAST_VALUE` frame trap): within each `job_title`, display the earliest hire's salary (`oldest_hire_sal` via `FIRST_VALUE`) and the most recent hire's salary (`newest_hire_sal` via `LAST_VALUE` with `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`). Sort by `job_title` ASC, `hire_date` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "S07 Task 4 (ловушка `LAST_VALUE`): внутри `job_title` выведите зарплату самого старого сотрудника (`oldest_hire_sal` через `FIRST_VALUE`) и самого нового (`newest_hire_sal` через `LAST_VALUE` с `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`). Сортировка: `job_title` ASC, `hire_date` ASC, `emp_id` ASC.\nТаблицы: `employee`",
    "task": "S07 4-masala (`LAST_VALUE` tuzog'i!): har bir `job_title` ichida eng eski xodim maoshini (`oldest_hire_sal` via `FIRST_VALUE`) va eng yangi xodim maoshini (`newest_hire_sal` via `LAST_VALUE` — to'g'ri `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` ramkasi bilan!) chiqaring (`job_title` ASC, `hire_date` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 37,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W7 S1 • NTILE, PERCENT_RANK & LAST_VALUE",
    "tables": [
      "employee"
    ],
    "title": "NTILE, PERCENT_RANK & FIRST/LAST_VALUE #37",
    "titleEn": "NTILE, PERCENT_RANK & Boundary Values #37",
    "titleRu": "NTILE, PERCENT_RANK и FIRST/LAST_VALUE #37",
    "hint": "`LAST_VALUE(...)` default ramka (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) bilan oxirgi qatorni emas, joriy qatorni qaytaradi! Haqiqiy oxirini olish uchun `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` qo'shing.",
    "hintEn": "`LAST_VALUE()` defaults to ending at `CURRENT ROW`; append `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` to inspect the partition's true final row.",
    "hintRu": "`LAST_VALUE()` по умолчанию заканчивается на текущей строке; добавьте `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, hire_date, salary, LAST_VALUE(salary) OVER (PARTITION BY base_airport ORDER BY hire_date ASC, emp_id ASC) AS default_frame_val, LAST_VALUE(salary) OVER (PARTITION BY base_airport ORDER BY hire_date ASC, emp_id ASC RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING) AS full_partition_last FROM employee ORDER BY base_airport ASC, hire_date ASC, emp_id ASC",
    "taskUz": "`LAST_VALUE` default vs to'liq ramka farqini ko'ring: `default_frame_val` (ramkasiz `LAST_VALUE`) va `full_partition_last` (`RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` bilan) ustunlarini `base_airport` bo'yicha chiqaring (`base_airport` ASC, `hire_date` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Compare `LAST_VALUE` default framing (`default_frame_val`) against `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` (`full_partition_last`) partitioned by `base_airport` ordered by `hire_date ASC, emp_id ASC`. Sort by `base_airport` ASC, `hire_date` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Сравните `LAST_VALUE` без рамки (`default_frame_val`) и с `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` (`full_partition_last`) по `base_airport` (`base_airport` ASC, `hire_date` ASC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "`LAST_VALUE` default vs to'liq ramka farqini ko'ring: `default_frame_val` (ramkasiz `LAST_VALUE`) va `full_partition_last` (`RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` bilan) ustunlarini `base_airport` bo'yicha chiqaring (`base_airport` ASC, `hire_date` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 38,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W7 S1 • NTILE, PERCENT_RANK & LAST_VALUE",
    "tables": [
      "employee"
    ],
    "title": "NTILE, PERCENT_RANK & FIRST/LAST_VALUE #38",
    "titleEn": "NTILE, PERCENT_RANK & Boundary Values #38",
    "titleRu": "NTILE, PERCENT_RANK и FIRST/LAST_VALUE #38",
    "hint": "`LAST_VALUE(...)` default ramka (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) bilan oxirgi qatorni emas, joriy qatorni qaytaradi! Haqiqiy oxirini olish uchun `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` qo'shing.",
    "hintEn": "`LAST_VALUE()` defaults to ending at `CURRENT ROW`; append `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` to inspect the partition's true final row.",
    "hintRu": "`LAST_VALUE()` по умолчанию заканчивается на текущей строке; добавьте `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, salary, FIRST_VALUE(last_name) OVER (PARTITION BY base_airport ORDER BY salary DESC, emp_id ASC) AS top_earner_at_base, FIRST_VALUE(salary) OVER (PARTITION BY base_airport ORDER BY salary DESC, emp_id ASC) - salary AS gap_to_top FROM employee ORDER BY base_airport ASC, salary DESC, emp_id ASC",
    "taskUz": "Har bir `base_airport` dagi eng ko'p maosh oluvchi xodim familiyasini (`top_earner_at_base` via `FIRST_VALUE`) hamda har bir xodimning o'sha maksimal maoshdan farqini (`gap_to_top`) hisoblang (`base_airport` ASC, `salary` DESC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "For each `base_airport`, show the highest-paid colleague's `last_name` (`top_earner_at_base` via `FIRST_VALUE`) and each employee's gap below that top salary (`gap_to_top`). Sort by `base_airport` ASC, `salary` DESC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Для каждого `base_airport` выведите фамилию самого высокооплачиваемого (`top_earner_at_base` через `FIRST_VALUE`) и разницу до него (`gap_to_top`; `base_airport` ASC, `salary` DESC, `emp_id` ASC).\nТаблицы: `employee`",
    "task": "Har bir `base_airport` dagi eng ko'p maosh oluvchi xodim familiyasini (`top_earner_at_base` via `FIRST_VALUE`) hamda har bir xodimning o'sha maksimal maoshdan farqini (`gap_to_top`) hisoblang (`base_airport` ASC, `salary` DESC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 39,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W7 S1 • NTILE, PERCENT_RANK & LAST_VALUE",
    "tables": [
      "route"
    ],
    "title": "NTILE, PERCENT_RANK & FIRST/LAST_VALUE #39",
    "titleEn": "NTILE, PERCENT_RANK & Boundary Values #39",
    "titleRu": "NTILE, PERCENT_RANK и FIRST/LAST_VALUE #39",
    "hint": "`LAST_VALUE(...)` default ramka (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) bilan oxirgi qatorni emas, joriy qatorni qaytaradi! Haqiqiy oxirini olish uchun `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` qo'shing.",
    "hintEn": "`LAST_VALUE()` defaults to ending at `CURRENT ROW`; append `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` to inspect the partition's true final row.",
    "hintRu": "`LAST_VALUE()` по умолчанию заканчивается на текущей строке; добавьте `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`.",
    "expectedSql": "SELECT route_id, origin_code, destination_code, base_fare, FIRST_VALUE(base_fare) OVER (PARTITION BY is_international ORDER BY base_fare ASC, route_id ASC) AS min_cat_fare, LAST_VALUE(base_fare) OVER (PARTITION BY is_international ORDER BY base_fare ASC, route_id ASC RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING) AS max_cat_fare FROM route ORDER BY is_international DESC, base_fare ASC, route_id ASC",
    "taskUz": "`route` da `is_international` guruhi ichida eng arzon tarifni (`min_cat_fare` via `FIRST_VALUE`) va eng qimmat tarifni (`max_cat_fare` via `LAST_VALUE` + `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`) chiqaring (`is_international` DESC, `base_fare` ASC, `route_id` ASC).\nManba: `route`",
    "taskEn": "In `route`, partitioned by `is_international` ordered by `base_fare ASC, route_id ASC`, display `min_cat_fare` (`FIRST_VALUE`) and `max_cat_fare` (`LAST_VALUE` with `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`). Sort by `is_international` DESC, `base_fare` ASC, `route_id` ASC.\nTables: `route`",
    "taskRu": "В `route` по группам `is_international` выведите минимальный тариф (`min_cat_fare` через `FIRST_VALUE`) и максимальный (`max_cat_fare` через `LAST_VALUE` с `UNBOUNDED FOLLOWING`). Сортировка: `is_international` DESC, `base_fare` ASC, `route_id` ASC.\nТаблицы: `route`",
    "task": "`route` da `is_international` guruhi ichida eng arzon tarifni (`min_cat_fare` via `FIRST_VALUE`) va eng qimmat tarifni (`max_cat_fare` via `LAST_VALUE` + `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`) chiqaring (`is_international` DESC, `base_fare` ASC, `route_id` ASC).\nManba: `route`"
  },
  {
    "id": 40,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W7 S1 • NTILE, PERCENT_RANK & LAST_VALUE",
    "tables": [
      "ticket"
    ],
    "title": "NTILE, PERCENT_RANK & FIRST/LAST_VALUE #40",
    "titleEn": "NTILE, PERCENT_RANK & Boundary Values #40",
    "titleRu": "NTILE, PERCENT_RANK и FIRST/LAST_VALUE #40",
    "hint": "`LAST_VALUE(...)` default ramka (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) bilan oxirgi qatorni emas, joriy qatorni qaytaradi! Haqiqiy oxirini olish uchun `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` qo'shing.",
    "hintEn": "`LAST_VALUE()` defaults to ending at `CURRENT ROW`; append `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` to inspect the partition's true final row.",
    "hintRu": "`LAST_VALUE()` по умолчанию заканчивается на текущей строке; добавьте `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`.",
    "expectedSql": "SELECT ticket_id, fare_class, price, NTILE(5) OVER (PARTITION BY fare_class ORDER BY price DESC, ticket_id ASC) AS quintile_in_class FROM ticket ORDER BY fare_class ASC, price DESC, ticket_id ASC",
    "taskUz": "Har bir `fare_class` ichida chiptalarni narx bo'yicha `5` ta teng kvintilga (`quintile_in_class` via `NTILE(5)`) bo'ling (`fare_class` ASC, `price` DESC, `ticket_id` ASC).\nManba: `ticket`",
    "taskEn": "Split tickets inside each `fare_class` into 5 price buckets (`quintile_in_class` using `NTILE(5)`) ordered by `price DESC, ticket_id ASC`. Sort by `fare_class` ASC, `price` DESC, `ticket_id` ASC.\nTables: `ticket`",
    "taskRu": "Внутри каждого `fare_class` разделите билеты на 5 ценовых групп (`quintile_in_class` через `NTILE(5)`) (`fare_class` ASC, `price` DESC, `ticket_id` ASC).\nТаблицы: `ticket`",
    "task": "Har bir `fare_class` ichida chiptalarni narx bo'yicha `5` ta teng kvintilga (`quintile_in_class` via `NTILE(5)`) bo'ling (`fare_class` ASC, `price` DESC, `ticket_id` ASC).\nManba: `ticket`"
  },
  {
    "id": 41,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W7 S1 • NTILE, PERCENT_RANK & LAST_VALUE",
    "tables": [
      "maintenance_event"
    ],
    "title": "NTILE, PERCENT_RANK & FIRST/LAST_VALUE #41",
    "titleEn": "NTILE, PERCENT_RANK & Boundary Values #41",
    "titleRu": "NTILE, PERCENT_RANK и FIRST/LAST_VALUE #41",
    "hint": "`LAST_VALUE(...)` default ramka (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) bilan oxirgi qatorni emas, joriy qatorni qaytaradi! Haqiqiy oxirini olish uchun `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` qo'shing.",
    "hintEn": "`LAST_VALUE()` defaults to ending at `CURRENT ROW`; append `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` to inspect the partition's true final row.",
    "hintRu": "`LAST_VALUE()` по умолчанию заканчивается на текущей строке; добавьте `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`.",
    "expectedSql": "SELECT event_id, event_type, cost, ROUND(PERCENT_RANK() OVER (PARTITION BY event_type ORDER BY cost ASC) * 100, 1) AS cost_pct, FIRST_VALUE(event_id) OVER (PARTITION BY event_type ORDER BY cost DESC, event_id ASC) AS priciest_event_id FROM maintenance_event ORDER BY event_type ASC, cost DESC, event_id ASC",
    "taskUz": "Har bir `event_type` ichida narxning foiz o'rnini (`cost_pct` = `ROUND(PERCENT_RANK() * 100, 1)`) va eng qimmat hodisa ID sini (`priciest_event_id` via `FIRST_VALUE`) chiqaring (`event_type` ASC, `cost` DESC, `event_id` ASC).\nManba: `maintenance_event`",
    "taskEn": "Within each `event_type`, show cost percentile `cost_pct` (`ROUND(PERCENT_RANK() * 100, 1)`) and the costliest event ID `priciest_event_id` (`FIRST_VALUE`). Sort by `event_type` ASC, `cost` DESC, `event_id` ASC.\nTables: `maintenance_event`",
    "taskRu": "Для каждого `event_type` выведите `cost_pct` (`ROUND(PERCENT_RANK() * 100, 1)`) и ID самого дорогого события `priciest_event_id` через `FIRST_VALUE` (`event_type` ASC, `cost` DESC, `event_id` ASC).\nТаблицы: `maintenance_event`",
    "task": "Har bir `event_type` ichida narxning foiz o'rnini (`cost_pct` = `ROUND(PERCENT_RANK() * 100, 1)`) va eng qimmat hodisa ID sini (`priciest_event_id` via `FIRST_VALUE`) chiqaring (`event_type` ASC, `cost` DESC, `event_id` ASC).\nManba: `maintenance_event`"
  },
  {
    "id": 42,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W7 S1 • NTILE, PERCENT_RANK & LAST_VALUE",
    "tables": [
      "route"
    ],
    "title": "NTILE, PERCENT_RANK & FIRST/LAST_VALUE #42",
    "titleEn": "NTILE, PERCENT_RANK & Boundary Values #42",
    "titleRu": "NTILE, PERCENT_RANK и FIRST/LAST_VALUE #42",
    "hint": "`LAST_VALUE(...)` default ramka (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) bilan oxirgi qatorni emas, joriy qatorni qaytaradi! Haqiqiy oxirini olish uchun `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` qo'shing.",
    "hintEn": "`LAST_VALUE()` defaults to ending at `CURRENT ROW`; append `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING` to inspect the partition's true final row.",
    "hintRu": "`LAST_VALUE()` по умолчанию заканчивается на текущей строке; добавьте `RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`.",
    "expectedSql": "SELECT route_id, origin_code, destination_code, distance_km, NTILE(3) OVER (ORDER BY distance_km ASC, route_id ASC) AS distance_bucket, ROUND(PERCENT_RANK() OVER (ORDER BY distance_km ASC) * 100, 1) AS dist_pct FROM route ORDER BY distance_km ASC, route_id ASC",
    "taskUz": "`route` dagi barcha yo'nalishlarni `distance_km` bo'yicha `3` ta segmentga (`distance_bucket` via `NTILE(3)`) va foiz reytingiga (`dist_pct`, 1 kasr) ajrating (`distance_km` ASC, `route_id` ASC).\nManba: `route`",
    "taskEn": "Classify all routes into 3 distance bands (`distance_bucket` via `NTILE(3)`) and compute `dist_pct` (`ROUND(PERCENT_RANK() * 100, 1)`). Sort by `distance_km` ASC, `route_id` ASC.\nTables: `route`",
    "taskRu": "Разбейте маршруты на 3 группы по дальности (`distance_bucket` через `NTILE(3)`) и вычислите `dist_pct` (`ROUND(PERCENT_RANK() * 100, 1)`; `distance_km` ASC, `route_id` ASC).\nТаблицы: `route`",
    "task": "`route` dagi barcha yo'nalishlarni `distance_km` bo'yicha `3` ta segmentga (`distance_bucket` via `NTILE(3)`) va foiz reytingiga (`dist_pct`, 1 kasr) ajrating (`distance_km` ASC, `route_id` ASC).\nManba: `route`"
  },
  {
    "id": 43,
    "sector": 1,
    "difficulty": "Pro",
    "source": "W7 S1 • Multi-Window Dashboards",
    "tables": [
      "employee"
    ],
    "title": "Ko'p Oynali Analitik Hisobot #43",
    "titleEn": "Multi-Window Analytics Report #43",
    "titleRu": "Многооконный аналитический отчёт #43",
    "hint": "Bitta `SELECT` ichida har xil `PARTITION BY` va `ORDER BY` ga ega bir nechta `OVER (...)` oynalarini bemalol ishlatishingiz mumkin.",
    "hintEn": "A single `SELECT` can combine multiple `OVER (...)` clauses with completely different `PARTITION BY` and `ORDER BY` specs.",
    "hintRu": "В одном `SELECT` можно комбинировать несколько разных окон `OVER (...)` со своими `PARTITION BY` и `ORDER BY`.",
    "expectedSql": "SELECT emp_id, last_name, base_airport, hire_date, salary, COUNT(*) OVER (PARTITION BY base_airport) AS base_cnt, SUM(salary) OVER (PARTITION BY base_airport ORDER BY hire_date ASC, emp_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_base_sal, DENSE_RANK() OVER (PARTITION BY base_airport ORDER BY salary DESC) AS sal_rank, FIRST_VALUE(last_name) OVER (PARTITION BY base_airport ORDER BY hire_date ASC, emp_id ASC) AS earliest_colleague FROM employee ORDER BY base_airport ASC, hire_date ASC, emp_id ASC",
    "taskUz": "`employee` bo'yicha ko'p oynali hisobot: har bir `base_airport` da jami xodimlar (`base_cnt`), `hire_date, emp_id` tartibida yig'ma maosh (`running_base_sal`, `ROWS`), maosh o'rni (`sal_rank` via `DENSE_RANK`) va bazaga eng birinchi kirgan hamkasb (`earliest_colleague` via `FIRST_VALUE`) ni chiqaring (`base_airport` ASC, `hire_date` ASC, `emp_id` ASC).\nManba: `employee`",
    "taskEn": "Build a multi-window `employee` report per `base_airport`: `base_cnt`, `ROWS`-framed cumulative `running_base_sal` (by `hire_date, emp_id`), `DENSE_RANK` `sal_rank` (by `salary DESC`), and `FIRST_VALUE(last_name)` `earliest_colleague`. Sort by `base_airport` ASC, `hire_date` ASC, `emp_id` ASC.\nTables: `employee`",
    "taskRu": "Многооконный отчёт по `employee` для каждого `base_airport`: `base_cnt`, накопительная сумма `running_base_sal` (через `ROWS`), `sal_rank` (`DENSE_RANK`) и `earliest_colleague` (`FIRST_VALUE`). Сортировка: `base_airport` ASC, `hire_date` ASC, `emp_id` ASC.\nТаблицы: `employee`",
    "task": "`employee` bo'yicha ko'p oynali hisobot: har bir `base_airport` da jami xodimlar (`base_cnt`), `hire_date, emp_id` tartibida yig'ma maosh (`running_base_sal`, `ROWS`), maosh o'rni (`sal_rank` via `DENSE_RANK`) va bazaga eng birinchi kirgan hamkasb (`earliest_colleague` via `FIRST_VALUE`) ni chiqaring (`base_airport` ASC, `hire_date` ASC, `emp_id` ASC).\nManba: `employee`"
  },
  {
    "id": 44,
    "sector": 1,
    "difficulty": "Pro",
    "source": "W7 S1 • Multi-Window Dashboards",
    "tables": [
      "booking"
    ],
    "title": "Ko'p Oynali Analitik Hisobot #44",
    "titleEn": "Multi-Window Analytics Report #44",
    "titleRu": "Многооконный аналитический отчёт #44",
    "hint": "Bitta `SELECT` ichida har xil `PARTITION BY` va `ORDER BY` ga ega bir nechta `OVER (...)` oynalarini bemalol ishlatishingiz mumkin.",
    "hintEn": "A single `SELECT` can combine multiple `OVER (...)` clauses with completely different `PARTITION BY` and `ORDER BY` specs.",
    "hintRu": "В одном `SELECT` можно комбинировать несколько разных окон `OVER (...)` со своими `PARTITION BY` и `ORDER BY`.",
    "expectedSql": "SELECT b.booking_id, b.booking_ref, b.channel, b.booked_at, b.total_amount, COUNT(*) OVER (PARTITION BY b.channel) AS ch_cnt, SUM(b.total_amount) OVER (PARTITION BY b.channel ORDER BY b.booked_at ASC, b.booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS ch_cum_rev, RANK() OVER (PARTITION BY b.channel ORDER BY b.total_amount DESC) AS ch_amt_rank FROM booking b WHERE b.status = 'CONFIRMED' ORDER BY b.channel ASC, b.booked_at ASC, b.booking_id ASC",
    "taskUz": "`'CONFIRMED'` buyurtmalar uchun har bir `channel` kesimida: `ch_cnt`, `booked_at, booking_id` bo'yicha yig'ma tushum (`ch_cum_rev`, `ROWS`) va `total_amount DESC` bo'yicha `RANK()` (`ch_amt_rank`) ustunlarini chiqaring (`channel` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `booking`",
    "taskEn": "For `'CONFIRMED'` bookings per `channel`, show `ch_cnt`, cumulative `ch_cum_rev` (`ROWS` ordered by `booked_at, booking_id`), and `RANK()` `ch_amt_rank` (ordered by `total_amount DESC`). Sort by `channel` ASC, `booked_at` ASC, `booking_id` ASC.\nTables: `booking`",
    "taskRu": "Для `'CONFIRMED'` броней по каждому `channel` выведите `ch_cnt`, накопительную выручку `ch_cum_rev` (`ROWS`) и `ch_amt_rank` (`RANK()` по убыванию суммы; `channel` ASC, `booked_at` ASC, `booking_id` ASC).\nТаблицы: `booking`",
    "task": "`'CONFIRMED'` buyurtmalar uchun har bir `channel` kesimida: `ch_cnt`, `booked_at, booking_id` bo'yicha yig'ma tushum (`ch_cum_rev`, `ROWS`) va `total_amount DESC` bo'yicha `RANK()` (`ch_amt_rank`) ustunlarini chiqaring (`channel` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `booking`"
  },
  {
    "id": 45,
    "sector": 1,
    "difficulty": "Pro",
    "source": "W7 S1 • Multi-Window Dashboards",
    "tables": [
      "maintenance_event"
    ],
    "title": "Ko'p Oynali Analitik Hisobot #45",
    "titleEn": "Multi-Window Analytics Report #45",
    "titleRu": "Многооконный аналитический отчёт #45",
    "hint": "Bitta `SELECT` ichida har xil `PARTITION BY` va `ORDER BY` ga ega bir nechta `OVER (...)` oynalarini bemalol ishlatishingiz mumkin.",
    "hintEn": "A single `SELECT` can combine multiple `OVER (...)` clauses with completely different `PARTITION BY` and `ORDER BY` specs.",
    "hintRu": "В одном `SELECT` можно комбинировать несколько разных окон `OVER (...)` со своими `PARTITION BY` и `ORDER BY`.",
    "expectedSql": "SELECT m.event_id, m.aircraft_id, m.event_type, m.event_date, m.cost, COUNT(*) OVER (PARTITION BY m.event_type) AS type_cnt, SUM(m.cost) OVER (PARTITION BY m.event_type ORDER BY m.event_date ASC, m.event_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_cost, DENSE_RANK() OVER (PARTITION BY m.event_type ORDER BY m.cost DESC) AS cost_drank, FIRST_VALUE(m.cost) OVER (PARTITION BY m.event_type ORDER BY m.cost DESC, m.event_id ASC) AS max_type_cost FROM maintenance_event m ORDER BY m.event_type ASC, m.event_date ASC, m.event_id ASC",
    "taskUz": "`maintenance_event` da har bir `event_type` bo'yicha: `type_cnt`, sana bo'yicha yig'ma xarajat (`running_cost`, `ROWS`), `DENSE_RANK()` (`cost_drank`) va maksimal narx (`max_type_cost` via `FIRST_VALUE`) ni chiqaring (`event_type` ASC, `event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`",
    "taskEn": "In `maintenance_event` partitioned by `event_type`, return `type_cnt`, `ROWS` cumulative `running_cost` (by `event_date, event_id`), `DENSE_RANK` `cost_drank`, and `max_type_cost` (`FIRST_VALUE`). Sort by `event_type` ASC, `event_date` ASC, `event_id` ASC.\nTables: `maintenance_event`",
    "taskRu": "В `maintenance_event` по `event_type` выведите `type_cnt`, накопительный `running_cost` (`ROWS`), `cost_drank` (`DENSE_RANK`) и `max_type_cost` (`FIRST_VALUE`; `event_type` ASC, `event_date` ASC, `event_id` ASC).\nТаблицы: `maintenance_event`",
    "task": "`maintenance_event` da har bir `event_type` bo'yicha: `type_cnt`, sana bo'yicha yig'ma xarajat (`running_cost`, `ROWS`), `DENSE_RANK()` (`cost_drank`) va maksimal narx (`max_type_cost` via `FIRST_VALUE`) ni chiqaring (`event_type` ASC, `event_date` ASC, `event_id` ASC).\nManba: `maintenance_event`"
  },
  {
    "id": 46,
    "sector": 1,
    "difficulty": "Pro",
    "source": "W7 S1 • Multi-Window Dashboards",
    "tables": [
      "passenger",
      "booking"
    ],
    "title": "Ko'p Oynali Analitik Hisobot #46",
    "titleEn": "Multi-Window Analytics Report #46",
    "titleRu": "Многооконный аналитический отчёт #46",
    "hint": "Bitta `SELECT` ichida har xil `PARTITION BY` va `ORDER BY` ga ega bir nechta `OVER (...)` oynalarini bemalol ishlatishingiz mumkin.",
    "hintEn": "A single `SELECT` can combine multiple `OVER (...)` clauses with completely different `PARTITION BY` and `ORDER BY` specs.",
    "hintRu": "В одном `SELECT` можно комбинировать несколько разных окон `OVER (...)` со своими `PARTITION BY` и `ORDER BY`.",
    "expectedSql": "SELECT p.passenger_id, p.last_name, b.booking_id, b.booked_at, b.total_amount, COUNT(*) OVER (PARTITION BY p.passenger_id) AS pax_bk_cnt, SUM(b.total_amount) OVER (PARTITION BY p.passenger_id ORDER BY b.booked_at ASC, b.booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS pax_cum_spent, RANK() OVER (ORDER BY b.total_amount DESC) AS country_amt_rank FROM passenger p JOIN booking b ON b.passenger_id = p.passenger_id WHERE p.country_code = 'GB' ORDER BY p.passenger_id ASC, b.booked_at ASC, b.booking_id ASC",
    "taskUz": "`'GB'` davlati yo'lovchilari buyurtmalari uchun: har bir yo'lovchining buyurtmalar soni (`pax_bk_cnt`), vaqt bo'yicha yig'ma xarajati (`pax_cum_spent`, `ROWS`) va shu davlatdagi umumiy `RANK()` o'rnini (`country_amt_rank`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `passenger, booking`",
    "taskEn": "For bookings by `'GB'` passengers, compute per-passenger `pax_bk_cnt`, `ROWS` cumulative spend `pax_cum_spent`, and overall `'GB'` spend rank `country_amt_rank` (`RANK()`). Sort by `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC.\nTables: `passenger, booking`",
    "taskRu": "Для броней пассажиров из `'GB'` выведите число броней пассажира `pax_bk_cnt`, его накопительные траты `pax_cum_spent` (`ROWS`) и ранг по сумме `country_amt_rank` (`RANK()`; `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nТаблицы: `passenger, booking`",
    "task": "`'GB'` davlati yo'lovchilari buyurtmalari uchun: har bir yo'lovchining buyurtmalar soni (`pax_bk_cnt`), vaqt bo'yicha yig'ma xarajati (`pax_cum_spent`, `ROWS`) va shu davlatdagi umumiy `RANK()` o'rnini (`country_amt_rank`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `passenger, booking`"
  },
  {
    "id": 47,
    "sector": 1,
    "difficulty": "Pro",
    "source": "W7 S1 • Multi-Window Dashboards",
    "tables": [
      "passenger",
      "booking"
    ],
    "title": "Ko'p Oynali Analitik Hisobot #47",
    "titleEn": "Multi-Window Analytics Report #47",
    "titleRu": "Многооконный аналитический отчёт #47",
    "hint": "Bitta `SELECT` ichida har xil `PARTITION BY` va `ORDER BY` ga ega bir nechta `OVER (...)` oynalarini bemalol ishlatishingiz mumkin.",
    "hintEn": "A single `SELECT` can combine multiple `OVER (...)` clauses with completely different `PARTITION BY` and `ORDER BY` specs.",
    "hintRu": "В одном `SELECT` можно комбинировать несколько разных окон `OVER (...)` со своими `PARTITION BY` и `ORDER BY`.",
    "expectedSql": "SELECT p.passenger_id, p.last_name, b.booking_id, b.booked_at, b.total_amount, COUNT(*) OVER (PARTITION BY p.passenger_id) AS pax_bk_cnt, SUM(b.total_amount) OVER (PARTITION BY p.passenger_id ORDER BY b.booked_at ASC, b.booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS pax_cum_spent, RANK() OVER (ORDER BY b.total_amount DESC) AS country_amt_rank FROM passenger p JOIN booking b ON b.passenger_id = p.passenger_id WHERE p.country_code = 'AE' ORDER BY p.passenger_id ASC, b.booked_at ASC, b.booking_id ASC",
    "taskUz": "`'AE'` davlati yo'lovchilari buyurtmalari uchun: har bir yo'lovchining buyurtmalar soni (`pax_bk_cnt`), vaqt bo'yicha yig'ma xarajati (`pax_cum_spent`, `ROWS`) va shu davlatdagi umumiy `RANK()` o'rnini (`country_amt_rank`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `passenger, booking`",
    "taskEn": "For bookings by `'AE'` passengers, compute per-passenger `pax_bk_cnt`, `ROWS` cumulative spend `pax_cum_spent`, and overall `'AE'` spend rank `country_amt_rank` (`RANK()`). Sort by `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC.\nTables: `passenger, booking`",
    "taskRu": "Для броней пассажиров из `'AE'` выведите число броней пассажира `pax_bk_cnt`, его накопительные траты `pax_cum_spent` (`ROWS`) и ранг по сумме `country_amt_rank` (`RANK()`; `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nТаблицы: `passenger, booking`",
    "task": "`'AE'` davlati yo'lovchilari buyurtmalari uchun: har bir yo'lovchining buyurtmalar soni (`pax_bk_cnt`), vaqt bo'yicha yig'ma xarajati (`pax_cum_spent`, `ROWS`) va shu davlatdagi umumiy `RANK()` o'rnini (`country_amt_rank`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `passenger, booking`"
  },
  {
    "id": 48,
    "sector": 1,
    "difficulty": "Pro",
    "source": "W7 S1 • Multi-Window Dashboards",
    "tables": [
      "passenger",
      "booking"
    ],
    "title": "Ko'p Oynali Analitik Hisobot #48",
    "titleEn": "Multi-Window Analytics Report #48",
    "titleRu": "Многооконный аналитический отчёт #48",
    "hint": "Bitta `SELECT` ichida har xil `PARTITION BY` va `ORDER BY` ga ega bir nechta `OVER (...)` oynalarini bemalol ishlatishingiz mumkin.",
    "hintEn": "A single `SELECT` can combine multiple `OVER (...)` clauses with completely different `PARTITION BY` and `ORDER BY` specs.",
    "hintRu": "В одном `SELECT` можно комбинировать несколько разных окон `OVER (...)` со своими `PARTITION BY` и `ORDER BY`.",
    "expectedSql": "SELECT p.passenger_id, p.last_name, b.booking_id, b.booked_at, b.total_amount, COUNT(*) OVER (PARTITION BY p.passenger_id) AS pax_bk_cnt, SUM(b.total_amount) OVER (PARTITION BY p.passenger_id ORDER BY b.booked_at ASC, b.booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS pax_cum_spent, RANK() OVER (ORDER BY b.total_amount DESC) AS country_amt_rank FROM passenger p JOIN booking b ON b.passenger_id = p.passenger_id WHERE p.country_code = 'UZ' ORDER BY p.passenger_id ASC, b.booked_at ASC, b.booking_id ASC",
    "taskUz": "`'UZ'` davlati yo'lovchilari buyurtmalari uchun: har bir yo'lovchining buyurtmalar soni (`pax_bk_cnt`), vaqt bo'yicha yig'ma xarajati (`pax_cum_spent`, `ROWS`) va shu davlatdagi umumiy `RANK()` o'rnini (`country_amt_rank`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `passenger, booking`",
    "taskEn": "For bookings by `'UZ'` passengers, compute per-passenger `pax_bk_cnt`, `ROWS` cumulative spend `pax_cum_spent`, and overall `'UZ'` spend rank `country_amt_rank` (`RANK()`). Sort by `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC.\nTables: `passenger, booking`",
    "taskRu": "Для броней пассажиров из `'UZ'` выведите число броней пассажира `pax_bk_cnt`, его накопительные траты `pax_cum_spent` (`ROWS`) и ранг по сумме `country_amt_rank` (`RANK()`; `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nТаблицы: `passenger, booking`",
    "task": "`'UZ'` davlati yo'lovchilari buyurtmalari uchun: har bir yo'lovchining buyurtmalar soni (`pax_bk_cnt`), vaqt bo'yicha yig'ma xarajati (`pax_cum_spent`, `ROWS`) va shu davlatdagi umumiy `RANK()` o'rnini (`country_amt_rank`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `passenger, booking`"
  },
  {
    "id": 49,
    "sector": 1,
    "difficulty": "Pro",
    "source": "W7 S1 • Multi-Window Dashboards",
    "tables": [
      "passenger",
      "booking"
    ],
    "title": "Ko'p Oynali Analitik Hisobot #49",
    "titleEn": "Multi-Window Analytics Report #49",
    "titleRu": "Многооконный аналитический отчёт #49",
    "hint": "Bitta `SELECT` ichida har xil `PARTITION BY` va `ORDER BY` ga ega bir nechta `OVER (...)` oynalarini bemalol ishlatishingiz mumkin.",
    "hintEn": "A single `SELECT` can combine multiple `OVER (...)` clauses with completely different `PARTITION BY` and `ORDER BY` specs.",
    "hintRu": "В одном `SELECT` можно комбинировать несколько разных окон `OVER (...)` со своими `PARTITION BY` и `ORDER BY`.",
    "expectedSql": "SELECT p.passenger_id, p.last_name, b.booking_id, b.booked_at, b.total_amount, COUNT(*) OVER (PARTITION BY p.passenger_id) AS pax_bk_cnt, SUM(b.total_amount) OVER (PARTITION BY p.passenger_id ORDER BY b.booked_at ASC, b.booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS pax_cum_spent, RANK() OVER (ORDER BY b.total_amount DESC) AS country_amt_rank FROM passenger p JOIN booking b ON b.passenger_id = p.passenger_id WHERE p.country_code = 'US' ORDER BY p.passenger_id ASC, b.booked_at ASC, b.booking_id ASC",
    "taskUz": "`'US'` davlati yo'lovchilari buyurtmalari uchun: har bir yo'lovchining buyurtmalar soni (`pax_bk_cnt`), vaqt bo'yicha yig'ma xarajati (`pax_cum_spent`, `ROWS`) va shu davlatdagi umumiy `RANK()` o'rnini (`country_amt_rank`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `passenger, booking`",
    "taskEn": "For bookings by `'US'` passengers, compute per-passenger `pax_bk_cnt`, `ROWS` cumulative spend `pax_cum_spent`, and overall `'US'` spend rank `country_amt_rank` (`RANK()`). Sort by `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC.\nTables: `passenger, booking`",
    "taskRu": "Для броней пассажиров из `'US'` выведите число броней пассажира `pax_bk_cnt`, его накопительные траты `pax_cum_spent` (`ROWS`) и ранг по сумме `country_amt_rank` (`RANK()`; `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nТаблицы: `passenger, booking`",
    "task": "`'US'` davlati yo'lovchilari buyurtmalari uchun: har bir yo'lovchining buyurtmalar soni (`pax_bk_cnt`), vaqt bo'yicha yig'ma xarajati (`pax_cum_spent`, `ROWS`) va shu davlatdagi umumiy `RANK()` o'rnini (`country_amt_rank`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `passenger, booking`"
  },
  {
    "id": 50,
    "sector": 1,
    "difficulty": "Pro",
    "source": "W7 S1 • Multi-Window Dashboards",
    "tables": [
      "passenger",
      "booking"
    ],
    "title": "Ko'p Oynali Analitik Hisobot #50",
    "titleEn": "Multi-Window Analytics Report #50",
    "titleRu": "Многооконный аналитический отчёт #50",
    "hint": "Bitta `SELECT` ichida har xil `PARTITION BY` va `ORDER BY` ga ega bir nechta `OVER (...)` oynalarini bemalol ishlatishingiz mumkin.",
    "hintEn": "A single `SELECT` can combine multiple `OVER (...)` clauses with completely different `PARTITION BY` and `ORDER BY` specs.",
    "hintRu": "В одном `SELECT` можно комбинировать несколько разных окон `OVER (...)` со своими `PARTITION BY` и `ORDER BY`.",
    "expectedSql": "SELECT p.passenger_id, p.last_name, b.booking_id, b.booked_at, b.total_amount, COUNT(*) OVER (PARTITION BY p.passenger_id) AS pax_bk_cnt, SUM(b.total_amount) OVER (PARTITION BY p.passenger_id ORDER BY b.booked_at ASC, b.booking_id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS pax_cum_spent, RANK() OVER (ORDER BY b.total_amount DESC) AS country_amt_rank FROM passenger p JOIN booking b ON b.passenger_id = p.passenger_id WHERE p.country_code = 'DE' ORDER BY p.passenger_id ASC, b.booked_at ASC, b.booking_id ASC",
    "taskUz": "`'DE'` davlati yo'lovchilari buyurtmalari uchun: har bir yo'lovchining buyurtmalar soni (`pax_bk_cnt`), vaqt bo'yicha yig'ma xarajati (`pax_cum_spent`, `ROWS`) va shu davlatdagi umumiy `RANK()` o'rnini (`country_amt_rank`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `passenger, booking`",
    "taskEn": "For bookings by `'DE'` passengers, compute per-passenger `pax_bk_cnt`, `ROWS` cumulative spend `pax_cum_spent`, and overall `'DE'` spend rank `country_amt_rank` (`RANK()`). Sort by `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC.\nTables: `passenger, booking`",
    "taskRu": "Для броней пассажиров из `'DE'` выведите число броней пассажира `pax_bk_cnt`, его накопительные траты `pax_cum_spent` (`ROWS`) и ранг по сумме `country_amt_rank` (`RANK()`; `passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nТаблицы: `passenger, booking`",
    "task": "`'DE'` davlati yo'lovchilari buyurtmalari uchun: har bir yo'lovchining buyurtmalar soni (`pax_bk_cnt`), vaqt bo'yicha yig'ma xarajati (`pax_cum_spent`, `ROWS`) va shu davlatdagi umumiy `RANK()` o'rnini (`country_amt_rank`) chiqaring (`passenger_id` ASC, `booked_at` ASC, `booking_id` ASC).\nManba: `passenger, booking`"
  }
];
