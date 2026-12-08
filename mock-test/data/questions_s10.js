/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 10 (451–500)
 * Trilingual (UZ / RU / EN)
 */
(function (root) {
  const list = [
  {
    "id": 451,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Yagona Ustunli Indeks Yaratish: aircraft(delivery_date)",
    "story": "Mock Q10 asosi (W5/W6 Optimizatsiya): Mock Q1 so'rovini tezlashtirish uchun `aircraft` jadvalining `delivery_date` ustuniga B-Tree indeks qo'shamiz.",
    "taskUz": "`aircraft` jadvalining `delivery_date` ustuniga `ix_aircraft_delivery` nomli indeks yarating (`CREATE INDEX ...`).\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "CREATE INDEX ix_aircraft_delivery ON aircraft (delivery_date);",
    "hint": "`CREATE INDEX ix_aircraft_delivery ON aircraft (delivery_date);` yozing.",
    "tags": [
      "CREATE_INDEX",
      "W5",
      "MOCK_Q10"
    ],
    "solutions": [
      "CREATE INDEX ix_aircraft_delivery ON aircraft (delivery_date);"
    ],
    "task": "`aircraft` jadvalining `delivery_date` ustuniga `ix_aircraft_delivery` nomli indeks yarating (`CREATE INDEX ...`).",
    "explanation": "`CREATE INDEX ix_aircraft_delivery ON aircraft (delivery_date);` yozing.",
    "titleEn": "single columns index create: aircraft(delivery_date)",
    "titleRu": "единичный столбцы индекс создать: aircraft(delivery_date)",
    "taskEn": "`aircraft` table `delivery_date` on column `ix_aircraft_delivery` create an index named (`CREATE INDEX ...`). 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`aircraft` таблица `delivery_date` на столбец `ix_aircraft_delivery` создайте индекс с именем (`CREATE INDEX ...`). 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`CREATE INDEX ix_aircraft_delivery ON aircraft (delivery_date);` write.",
    "hintRu": "`CREATE INDEX ix_aircraft_delivery ON aircraft (delivery_date);` написать.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 452,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Xodimlar Bazasi Uchun Indeks: employee(base_airport)",
    "story": "Xodimlarni baza aeroporti bo'yicha tezkor filtrlash uchun indeks yaratamiz.",
    "taskUz": "`employee` jadvalining `base_airport` ustuniga `ix_employee_base` nomli indeks yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "CREATE INDEX ix_employee_base ON employee (base_airport);",
    "hint": "`CREATE INDEX ix_employee_base ON employee (base_airport);`.",
    "tags": [
      "CREATE_INDEX",
      "EMPLOYEE"
    ],
    "solutions": [
      "CREATE INDEX ix_employee_base ON employee (base_airport);"
    ],
    "task": "`employee` jadvalining `base_airport` ustuniga `ix_employee_base` nomli indeks yarating.",
    "explanation": "`CREATE INDEX ix_employee_base ON employee (base_airport);`.",
    "titleEn": "employees base for index: employee(base_airport)",
    "titleRu": "сотрудники база для индекс: employee(base_airport)",
    "taskEn": "`employee` table `base_airport` on column `ix_employee_base` create an index named. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee` таблица `base_airport` на столбец `ix_employee_base` создайте индекс с именем. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`CREATE INDEX ix_employee_base ON employee (base_airport);`.",
    "hintRu": "`CREATE INDEX ix_employee_base ON employee (base_airport);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 453,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Xodimlar Yollanish Sanasi Indeksi: employee(hire_date)",
    "story": "Mock Q6 va Q7 dagi sana qidiruvlarini tezlashtirish uchun `hire_date` ga indeks tuzing.",
    "taskUz": "`employee` jadvalining `hire_date` ustuniga `ix_employee_hire_date` nomli indeks yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "CREATE INDEX ix_employee_hire_date ON employee (hire_date);",
    "hint": "`CREATE INDEX ix_employee_hire_date ON employee (hire_date);`.",
    "tags": [
      "CREATE_INDEX",
      "EMPLOYEE"
    ],
    "solutions": [
      "CREATE INDEX ix_employee_hire_date ON employee (hire_date);"
    ],
    "task": "`employee` jadvalining `hire_date` ustuniga `ix_employee_hire_date` nomli indeks yarating.",
    "explanation": "`CREATE INDEX ix_employee_hire_date ON employee (hire_date);`.",
    "titleEn": "employees Yollanish count index: employee(hire_date)",
    "titleRu": "сотрудники Yollanish посчитать индекс: employee(hire_date)",
    "taskEn": "`employee` table `hire_date` on column `ix_employee_hire_date` create an index named. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee` таблица `hire_date` на столбец `ix_employee_hire_date` создайте индекс с именем. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`CREATE INDEX ix_employee_hire_date ON employee (hire_date);`.",
    "hintRu": "`CREATE INDEX ix_employee_hire_date ON employee (hire_date);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 454,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Unikal Indeks: passenger(email)",
    "story": "Bir xil email manzili ikki marta kiritilmasligi va qidiruv tez bo'lishi uchun `UNIQUE INDEX` qo'llaniladi.",
    "taskUz": "`passenger` jadvalining `email` ustuniga `ix_passenger_email_uq` nomli `UNIQUE` indeks yarating.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);",
    "hint": "`CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);`.",
    "tags": [
      "UNIQUE_INDEX",
      "PASSENGER"
    ],
    "solutions": [
      "CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);"
    ],
    "task": "`passenger` jadvalining `email` ustuniga `ix_passenger_email_uq` nomli `UNIQUE` indeks yarating.",
    "explanation": "`CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);`.",
    "titleEn": "unique index: passenger(email)",
    "titleRu": "уникальный индекс: passenger(email)",
    "taskEn": "`passenger` table `email` on column `ix_passenger_email_uq` named `UNIQUE` index create. 📋 **Source Table(s):** `passenger`",
    "taskRu": "`passenger` таблица `email` на столбец `ix_passenger_email_uq` с именем `UNIQUE` индекс создать. 📋 **Исходные таблицы:** `passenger`",
    "hintEn": "`CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);`.",
    "hintRu": "`CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 455,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Bron Katalogi Indeksi: booking(passenger_id)",
    "story": "Tashqi kalit (`FK`) ustunlariga indeks qo'yish JOIN larni keskin tezlashtiradi! PostgreSQL FK ga avtomatik indeks yaratmaydi.",
    "taskUz": "`booking` jadvalining `passenger_id` ustuniga `ix_booking_passenger` nomli indeks yarating.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "CREATE INDEX ix_booking_passenger ON booking (passenger_id);",
    "hint": "`CREATE INDEX ix_booking_passenger ON booking (passenger_id);`.",
    "tags": [
      "FK_INDEX",
      "BOOKING",
      "W5"
    ],
    "solutions": [
      "CREATE INDEX ix_booking_passenger ON booking (passenger_id);"
    ],
    "task": "`booking` jadvalining `passenger_id` ustuniga `ix_booking_passenger` nomli indeks yarating.",
    "explanation": "`CREATE INDEX ix_booking_passenger ON booking (passenger_id);`.",
    "titleEn": "bookings catalogue index: booking(passenger_id)",
    "titleRu": "бронирования каталог индекс: booking(passenger_id)",
    "taskEn": "`booking` table `passenger_id` on column `ix_booking_passenger` create an index named. 📋 **Source Table(s):** `booking`",
    "taskRu": "`booking` таблица `passenger_id` на столбец `ix_booking_passenger` создайте индекс с именем. 📋 **Исходные таблицы:** `booking`",
    "hintEn": "`CREATE INDEX ix_booking_passenger ON booking (passenger_id);`.",
    "hintRu": "`CREATE INDEX ix_booking_passenger ON booking (passenger_id);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 456,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Chipta Parvoz Indeksi: ticket(flight_id)",
    "story": "39,941 qatorli `ticket` jadvalida `flight_id` bo'yicha JOIN qilish uchun FK indeksi.",
    "taskUz": "`ticket` jadvalining `flight_id` ustuniga `ix_ticket_flight` nomli indeks yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "CREATE INDEX ix_ticket_flight ON ticket (flight_id);",
    "hint": "`CREATE INDEX ix_ticket_flight ON ticket (flight_id);`.",
    "tags": [
      "FK_INDEX",
      "TICKET"
    ],
    "solutions": [
      "CREATE INDEX ix_ticket_flight ON ticket (flight_id);"
    ],
    "task": "`ticket` jadvalining `flight_id` ustuniga `ix_ticket_flight` nomli indeks yarating.",
    "explanation": "`CREATE INDEX ix_ticket_flight ON ticket (flight_id);`.",
    "titleEn": "tickets flights index: ticket(flight_id)",
    "titleRu": "билеты рейсы индекс: ticket(flight_id)",
    "taskEn": "`ticket` table `flight_id` on column `ix_ticket_flight` create an index named. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`ticket` таблица `flight_id` на столбец `ix_ticket_flight` создайте индекс с именем. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`CREATE INDEX ix_ticket_flight ON ticket (flight_id);`.",
    "hintRu": "`CREATE INDEX ix_ticket_flight ON ticket (flight_id);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 457,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Chipta Bron Indeksi: ticket(booking_id)",
    "story": "`ticket` jadvalini `booking` ga ulash uchun `booking_id` indeksi.",
    "taskUz": "`ticket` jadvalining `booking_id` ustuniga `ix_ticket_booking` nomli indeks yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "CREATE INDEX ix_ticket_booking ON ticket (booking_id);",
    "hint": "`CREATE INDEX ix_ticket_booking ON ticket (booking_id);`.",
    "tags": [
      "FK_INDEX",
      "TICKET"
    ],
    "solutions": [
      "CREATE INDEX ix_ticket_booking ON ticket (booking_id);"
    ],
    "task": "`ticket` jadvalining `booking_id` ustuniga `ix_ticket_booking` nomli indeks yarating.",
    "explanation": "`CREATE INDEX ix_ticket_booking ON ticket (booking_id);`.",
    "titleEn": "tickets bookings index: ticket(booking_id)",
    "titleRu": "билеты бронирования индекс: ticket(booking_id)",
    "taskEn": "`ticket` table `booking_id` on column `ix_ticket_booking` create an index named. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`ticket` таблица `booking_id` на столбец `ix_ticket_booking` создайте индекс с именем. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`CREATE INDEX ix_ticket_booking ON ticket (booking_id);`.",
    "hintRu": "`CREATE INDEX ix_ticket_booking ON ticket (booking_id);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 458,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Parvoz Yo'nalish Indeksi: flight(route_id)",
    "story": "Mock Q4 va Q9 dagi `JOIN route r ON r.route_id = f.route_id` ni qo'llab-quvvatlovchi indeks.",
    "taskUz": "`flight` jadvalining `route_id` ustuniga `ix_flight_route` nomli indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_route ON flight (route_id);",
    "hint": "`CREATE INDEX ix_flight_route ON flight (route_id);`.",
    "tags": [
      "FK_INDEX",
      "FLIGHT"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_route ON flight (route_id);"
    ],
    "task": "`flight` jadvalining `route_id` ustuniga `ix_flight_route` nomli indeks yarating.",
    "explanation": "`CREATE INDEX ix_flight_route ON flight (route_id);`.",
    "titleEn": "flights routes index: flight(route_id)",
    "titleRu": "рейсы маршруты индекс: flight(route_id)",
    "taskEn": "`flight` table `route_id` on column `ix_flight_route` create an index named. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `route_id` на столбец `ix_flight_route` создайте индекс с именем. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`CREATE INDEX ix_flight_route ON flight (route_id);`.",
    "hintRu": "`CREATE INDEX ix_flight_route ON flight (route_id);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 459,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Parvoz Kapitan Indeksi: flight(captain_id)",
    "story": "`flight` jadvalini `employee` (captain) bilan bog'lash uchun indeks.",
    "taskUz": "`flight` jadvalining `captain_id` ustuniga `ix_flight_captain` nomli indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_captain ON flight (captain_id);",
    "hint": "`CREATE INDEX ix_flight_captain ON flight (captain_id);`.",
    "tags": [
      "FK_INDEX",
      "FLIGHT"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_captain ON flight (captain_id);"
    ],
    "task": "`flight` jadvalining `captain_id` ustuniga `ix_flight_captain` nomli indeks yarating.",
    "explanation": "`CREATE INDEX ix_flight_captain ON flight (captain_id);`.",
    "titleEn": "flights captains index: flight(captain_id)",
    "titleRu": "рейсы капитаны индекс: flight(captain_id)",
    "taskEn": "`flight` table `captain_id` on column `ix_flight_captain` create an index named. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `captain_id` на столбец `ix_flight_captain` создайте индекс с именем. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`CREATE INDEX ix_flight_captain ON flight (captain_id);`.",
    "hintRu": "`CREATE INDEX ix_flight_captain ON flight (captain_id);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 460,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Ta'mir Muhandisi Indeksi: maintenance_event(engineer_id)",
    "story": "`maintenance_event` jadvalida muhandis bo'yicha qidiruvlar uchun indeks.",
    "taskUz": "`maintenance_event` jadvalining `engineer_id` ustuniga `ix_maint_engineer` nomli indeks yarating.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);",
    "hint": "`CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);`.",
    "tags": [
      "FK_INDEX",
      "MAINTENANCE"
    ],
    "solutions": [
      "CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);"
    ],
    "task": "`maintenance_event` jadvalining `engineer_id` ustuniga `ix_maint_engineer` nomli indeks yarating.",
    "explanation": "`CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);`.",
    "titleEn": "maintenance engineers index: maintenance_event(engineer_id)",
    "titleRu": "техобслуживание инженеры индекс: maintenance_event(engineer_id)",
    "taskEn": "`maintenance_event` table `engineer_id` on column `ix_maint_engineer` create an index named. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`maintenance_event` таблица `engineer_id` на столбец `ix_maint_engineer` создайте индекс с именем. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);`.",
    "hintRu": "`CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 461,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Jadval Statistikalarini Yangilash (ANALYZE flight)",
    "story": "Mock Q10 qadami: Indeks yaratilgandan so'ng Query Planner to'g'ri qaror qabul qilishi uchun jadval statistikasi yangilanishi shart.",
    "taskUz": "`flight` jadvali uchun statistikani yangilovchi `ANALYZE` buyrug'ini yozing.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "ANALYZE flight;",
    "hint": "`ANALYZE flight;` buyrug'ini bering.",
    "tags": [
      "ANALYZE",
      "PLANNER",
      "MOCK_Q10"
    ],
    "solutions": [
      "ANALYZE flight;"
    ],
    "task": "`flight` jadvali uchun statistikani yangilovchi `ANALYZE` buyrug'ini yozing.",
    "explanation": "`ANALYZE flight;` buyrug'ini bering.",
    "titleEn": "table statistics new (ANALYZE flight)",
    "titleRu": "таблица статистика новый (ANALYZE flight)",
    "taskEn": "`flight` table for statistics yangilovchi `ANALYZE` command write. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица для статистика yangilovchi `ANALYZE` команда написать. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`ANALYZE flight;` command give.",
    "hintRu": "`ANALYZE flight;` команда дать.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 462,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Keraksiz Indeksni O'chirish (DROP INDEX)",
    "story": "Low-selectivity indeks (masalan `ix_flight_status`) yozish (INSERT/UPDATE) tezligini sekinlashtiradi va foydasiz. Uni o'chiramiz.",
    "taskUz": "`ix_flight_status` indeksini o'chirish buyrug'ini yozing (`DROP INDEX IF EXISTS ...`).\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "DROP INDEX IF EXISTS ix_flight_status;",
    "hint": "`DROP INDEX IF EXISTS ix_flight_status;`.",
    "tags": [
      "DROP_INDEX",
      "CLEANUP",
      "MOCK_Q10"
    ],
    "solutions": [
      "DROP INDEX IF EXISTS ix_flight_status;"
    ],
    "task": "`ix_flight_status` indeksini o'chirish buyrug'ini yozing (`DROP INDEX IF EXISTS ...`).",
    "explanation": "`DROP INDEX IF EXISTS ix_flight_status;`.",
    "titleEn": "Keraksiz index drop / remove (DROP INDEX)",
    "titleRu": "Keraksiz индекс удалить (DROP INDEX)",
    "taskEn": "`ix_flight_status` index drop / remove command write (`DROP INDEX IF EXISTS ...`). 📋 **Source Table(s):** `flight`",
    "taskRu": "`ix_flight_status` индекс удалить команда написать (`DROP INDEX IF EXISTS ...`). 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`DROP INDEX IF EXISTS ix_flight_status;`.",
    "hintRu": "`DROP INDEX IF EXISTS ix_flight_status;`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 463,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Booking jadvali Statistikasini Yangilash (ANALYZE booking)",
    "story": "20,000 qatorli `booking` jadvali statistikasini yangilash.",
    "taskUz": "`booking` jadvalini `ANALYZE` qiling.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "ANALYZE booking;",
    "hint": "`ANALYZE booking;`.",
    "tags": [
      "ANALYZE",
      "BOOKING"
    ],
    "solutions": [
      "ANALYZE booking;"
    ],
    "task": "`booking` jadvalini `ANALYZE` qiling.",
    "explanation": "`ANALYZE booking;`.",
    "titleEn": "Booking table statistics new (ANALYZE booking)",
    "titleRu": "Booking таблица статистика новый (ANALYZE booking)",
    "taskEn": "`booking` table `ANALYZE` do / make. 📋 **Source Table(s):** `booking`",
    "taskRu": "`booking` таблица `ANALYZE` сделайте. 📋 **Исходные таблицы:** `booking`",
    "hintEn": "`ANALYZE booking;`.",
    "hintRu": "`ANALYZE booking;`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 464,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Aeroport Mamlakat Indeksi: airport(country_code)",
    "story": "Yuridik va geografik `JOIN` lar uchun `airport(country_code)` indeksi.",
    "taskUz": "`airport` jadvalining `country_code` ustuniga `ix_airport_country` nomli indeks yarating.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "CREATE INDEX ix_airport_country ON airport (country_code);",
    "hint": "`CREATE INDEX ix_airport_country ON airport (country_code);`.",
    "tags": [
      "CREATE_INDEX",
      "AIRPORT"
    ],
    "solutions": [
      "CREATE INDEX ix_airport_country ON airport (country_code);"
    ],
    "task": "`airport` jadvalining `country_code` ustuniga `ix_airport_country` nomli indeks yarating.",
    "explanation": "`CREATE INDEX ix_airport_country ON airport (country_code);`.",
    "titleEn": "airports countries index: airport(country_code)",
    "titleRu": "аэропорты страны индекс: airport(country_code)",
    "taskEn": "`airport` table `country_code` on column `ix_airport_country` create an index named. 📋 **Source Table(s):** `airport`",
    "taskRu": "`airport` таблица `country_code` на столбец `ix_airport_country` создайте индекс с именем. 📋 **Исходные таблицы:** `airport`",
    "hintEn": "`CREATE INDEX ix_airport_country ON airport (country_code);`.",
    "hintRu": "`CREATE INDEX ix_airport_country ON airport (country_code);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 465,
    "sector": 10,
    "difficulty": "Sektor 10 • Oson",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Unikal Indeks: route(origin_code, destination_code)",
    "story": "Bir xil boshlanish va tugash nuqtasiga ega ikkita yo'nalish bo'lmasligi uchun kompozit unikal indeks.",
    "taskUz": "`route` jadvalida `(origin_code, destination_code)` ustunlari bo'yicha `ix_route_pair_uq` nomli `UNIQUE` indeks yarating.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "CREATE UNIQUE INDEX ix_route_pair_uq ON route (origin_code, destination_code);",
    "hint": "`CREATE UNIQUE INDEX ix_route_pair_uq ON route (origin_code, destination_code);`.",
    "tags": [
      "UNIQUE_INDEX",
      "COMPOSITE",
      "ROUTE"
    ],
    "solutions": [
      "CREATE UNIQUE INDEX ix_route_pair_uq ON route (origin_code, destination_code);"
    ],
    "task": "`route` jadvalida `(origin_code, destination_code)` ustunlari bo'yicha `ix_route_pair_uq` nomli `UNIQUE` indeks yarating.",
    "explanation": "`CREATE UNIQUE INDEX ix_route_pair_uq ON route (origin_code, destination_code);`.",
    "titleEn": "unique index: route(origin_code, destination_code)",
    "titleRu": "уникальный индекс: route(origin_code, destination_code)",
    "taskEn": "`route` table `(origin_code, destination_code)` columns by `ix_route_pair_uq` named `UNIQUE` index create. 📋 **Source Table(s):** `route`",
    "taskRu": "`route` таблица `(origin_code, destination_code)` столбцы по `ix_route_pair_uq` с именем `UNIQUE` индекс создать. 📋 **Исходные таблицы:** `route`",
    "hintEn": "`CREATE UNIQUE INDEX ix_route_pair_uq ON route (origin_code, destination_code);`.",
    "hintRu": "`CREATE UNIQUE INDEX ix_route_pair_uq ON route (origin_code, destination_code);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 466,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks Qoidasi: Tenglik Ustuni Birinchi (aircraft_id, scheduled_departure)",
    "story": "Mock Q4 da `a.aircraft_id = ?` (tenglik) VA `f.scheduled_departure >= ... AND < ...` (oraliq) bor. Kompozit indeksda tenglik ustuni BIRINCHI turishi shart!",
    "taskUz": "`flight` jadvalida `(aircraft_id, scheduled_departure)` tartibida `ix_flight_aircraft_dep` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_aircraft_dep ON flight (aircraft_id, scheduled_departure);",
    "hint": "Tenglik ustuni (`aircraft_id`) birinchi, oraliq ustuni (`scheduled_departure`) ikkinchi!",
    "tags": [
      "COMPOSITE_INDEX",
      "EQUALITY_FIRST",
      "MOCK_Q10"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_aircraft_dep ON flight (aircraft_id, scheduled_departure);"
    ],
    "task": "`flight` jadvalida `(aircraft_id, scheduled_departure)` tartibida `ix_flight_aircraft_dep` nomli kompozit indeks yarating.",
    "explanation": "Tenglik ustuni (`aircraft_id`) birinchi, oraliq ustuni (`scheduled_departure`) ikkinchi!",
    "titleEn": "composite index rule: equality columns first (aircraft_id, scheduled_departure)",
    "titleRu": "составной индекс правило: равенство столбцы первый (aircraft_id, scheduled_departure)",
    "taskEn": "`flight` table `(aircraft_id, scheduled_departure)` order `ix_flight_aircraft_dep` create a composite index named. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `(aircraft_id, scheduled_departure)` порядок `ix_flight_aircraft_dep` создайте составной индекс с именем. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "equality columns (`aircraft_id`) first, range columns (`scheduled_departure`) second!",
    "hintRu": "равенство столбцы (`aircraft_id`) первый, диапазон столбцы (`scheduled_departure`) второй!",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 467,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Yo'nalish va Sana Bo'yicha (route_id, scheduled_departure)",
    "story": "Ma'lum bir yo'nalishda ma'lum vaqt oralig'idagi reyslarni qidirish uchun kompozit indeks.",
    "taskUz": "`flight` jadvalida `(route_id, scheduled_departure)` ustunlari bo'yicha `ix_flight_route_dep` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);",
    "hint": "`CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);`.",
    "tags": [
      "COMPOSITE_INDEX",
      "FLIGHT"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);"
    ],
    "task": "`flight` jadvalida `(route_id, scheduled_departure)` ustunlari bo'yicha `ix_flight_route_dep` indeksini yarating.",
    "explanation": "`CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);`.",
    "titleEn": "composite index: routes and count by (route_id, scheduled_departure)",
    "titleRu": "составной индекс: маршруты и посчитать по (route_id, scheduled_departure)",
    "taskEn": "`flight` table `(route_id, scheduled_departure)` columns by `ix_flight_route_dep` index create. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `(route_id, scheduled_departure)` столбцы по `ix_flight_route_dep` индекс создать. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);`.",
    "hintRu": "`CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 468,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Kapitan va Sana Bo'yicha (captain_id, scheduled_departure)",
    "story": "Kapitanning oylik uchish jadvalini tezkor chiqarish uchun indeks.",
    "taskUz": "`flight` jadvalida `(captain_id, scheduled_departure)` ustunlari bo'yicha `ix_flight_captain_dep` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_captain_dep ON flight (captain_id, scheduled_departure);",
    "hint": "Kapitan (`captain_id` tenglik) birinchi, `scheduled_departure` ikkinchi!",
    "tags": [
      "COMPOSITE_INDEX",
      "CAPTAIN"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_captain_dep ON flight (captain_id, scheduled_departure);"
    ],
    "task": "`flight` jadvalida `(captain_id, scheduled_departure)` ustunlari bo'yicha `ix_flight_captain_dep` indeksini yarating.",
    "explanation": "Kapitan (`captain_id` tenglik) birinchi, `scheduled_departure` ikkinchi!",
    "titleEn": "composite index: captains and count by (captain_id, scheduled_departure)",
    "titleRu": "составной индекс: капитаны и посчитать по (captain_id, scheduled_departure)",
    "taskEn": "`flight` table `(captain_id, scheduled_departure)` columns by `ix_flight_captain_dep` index create. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `(captain_id, scheduled_departure)` столбцы по `ix_flight_captain_dep` индекс создать. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "captains (`captain_id` equality) first, `scheduled_departure` second!",
    "hintRu": "капитаны (`captain_id` равенство) первый, `scheduled_departure` второй!",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 469,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Samolyot Ta'mirlari (aircraft_id, event_date)",
    "story": "Samolyotning ma'lum davrdagi texnik xizmat tarixini ko'rish uchun indeks.",
    "taskUz": "`maintenance_event` jadvalida `(aircraft_id, event_date)` bo'yicha `ix_maint_aircraft_date` kompozit indeksini yarating.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "CREATE INDEX ix_maint_aircraft_date ON maintenance_event (aircraft_id, event_date);",
    "hint": "`ON maintenance_event (aircraft_id, event_date)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "MAINTENANCE"
    ],
    "solutions": [
      "CREATE INDEX ix_maint_aircraft_date ON maintenance_event (aircraft_id, event_date);"
    ],
    "task": "`maintenance_event` jadvalida `(aircraft_id, event_date)` bo'yicha `ix_maint_aircraft_date` kompozit indeksini yarating.",
    "explanation": "`ON maintenance_event (aircraft_id, event_date)`.",
    "titleEn": "composite index: aircraft maintenance (aircraft_id, event_date)",
    "titleRu": "составной индекс: самолёты техобслуживание (aircraft_id, event_date)",
    "taskEn": "`maintenance_event` table `(aircraft_id, event_date)` by `ix_maint_aircraft_date` composite index create. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`maintenance_event` таблица `(aircraft_id, event_date)` по `ix_maint_aircraft_date` составной индекс создать. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`ON maintenance_event (aircraft_id, event_date)`.",
    "hintRu": "`ON maintenance_event (aircraft_id, event_date)`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 470,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Ta'mir Turi va Narxi (event_type, cost)",
    "story": "`WHERE event_type = 'AOG' AND cost > 55000` so'rovini tezlashtirish uchun qaysi ustun birinchi turadi?",
    "taskUz": "`maintenance_event` jadvalida `(event_type, cost)` tartibida `ix_maint_type_cost` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "CREATE INDEX ix_maint_type_cost ON maintenance_event (event_type, cost);",
    "hint": "`event_type = 'AOG'` tenglik bo'lgani uchun 1-o'rinda turadi.",
    "tags": [
      "COMPOSITE_INDEX",
      "EQUALITY_FIRST"
    ],
    "solutions": [
      "CREATE INDEX ix_maint_type_cost ON maintenance_event (event_type, cost);"
    ],
    "task": "`maintenance_event` jadvalida `(event_type, cost)` tartibida `ix_maint_type_cost` indeksini yarating.",
    "explanation": "`event_type = 'AOG'` tenglik bo'lgani uchun 1-o'rinda turadi.",
    "titleEn": "composite index: maintenance type and price (event_type, cost)",
    "titleRu": "составной индекс: техобслуживание тип и цена (event_type, cost)",
    "taskEn": "`maintenance_event` table `(event_type, cost)` order `ix_maint_type_cost` index create. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`maintenance_event` таблица `(event_type, cost)` порядок `ix_maint_type_cost` индекс создать. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`event_type = 'AOG'` equality with / matching for 1-o'rinda type.",
    "hintRu": "`event_type = 'AOG'` равенство с для 1-o'rinda тип.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 471,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Xodim Lavozimi va Maoshi (job_title, salary)",
    "story": "Mock Q2 dagi `job_title IN (...) AND salary > 30000` ni tezlashtirish uchun indeks.",
    "taskUz": "`employee` jadvalida `(job_title, salary)` bo'yicha `ix_emp_role_sal` kompozit indeksini yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "CREATE INDEX ix_emp_role_sal ON employee (job_title, salary);",
    "hint": "`ON employee (job_title, salary)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "EMPLOYEE"
    ],
    "solutions": [
      "CREATE INDEX ix_emp_role_sal ON employee (job_title, salary);"
    ],
    "task": "`employee` jadvalida `(job_title, salary)` bo'yicha `ix_emp_role_sal` kompozit indeksini yarating.",
    "explanation": "`ON employee (job_title, salary)`.",
    "titleEn": "composite index: employees job roles and salary (job_title, salary)",
    "titleRu": "составной индекс: сотрудники должности и зарплата (job_title, salary)",
    "taskEn": "`employee` table `(job_title, salary)` by `ix_emp_role_sal` composite index create. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee` таблица `(job_title, salary)` по `ix_emp_role_sal` составной индекс создать. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ON employee (job_title, salary)`.",
    "hintRu": "`ON employee (job_title, salary)`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 472,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Baza va Lavozim (base_airport, job_title)",
    "story": "Xuddi shu bazadagi ma'lum bir lavozimlarni qidirish uchun indeks.",
    "taskUz": "`employee` jadvalida `(base_airport, job_title)` ustunlarida `ix_emp_base_role` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "CREATE INDEX ix_emp_base_role ON employee (base_airport, job_title);",
    "hint": "`ON employee (base_airport, job_title)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "EMPLOYEE"
    ],
    "solutions": [
      "CREATE INDEX ix_emp_base_role ON employee (base_airport, job_title);"
    ],
    "task": "`employee` jadvalida `(base_airport, job_title)` ustunlarida `ix_emp_base_role` indeksini yarating.",
    "explanation": "`ON employee (base_airport, job_title)`.",
    "titleEn": "composite index: base and job roles (base_airport, job_title)",
    "titleRu": "составной индекс: база и должности (base_airport, job_title)",
    "taskEn": "`employee` table `(base_airport, job_title)` on columns `ix_emp_base_role` index create. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee` таблица `(base_airport, job_title)` по столбцам `ix_emp_base_role` индекс создать. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ON employee (base_airport, job_title)`.",
    "hintRu": "`ON employee (base_airport, job_title)`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 473,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Flot Bazasi va Turi (home_base, type_code)",
    "story": "Mock Q5 (`home_base = 'LHR'` va `type_code`) va Mock Q8 (`LHR` vs `MAN`) so'rovlarini qo'llab-quvvatlovchi indeks!",
    "taskUz": "`aircraft` jadvalida `(home_base, type_code)` bo'yicha `ix_aircraft_base_type` kompozit indeksini yarating.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "CREATE INDEX ix_aircraft_base_type ON aircraft (home_base, type_code);",
    "hint": "`ON aircraft (home_base, type_code)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "MOCK_Q5",
      "MOCK_Q8"
    ],
    "solutions": [
      "CREATE INDEX ix_aircraft_base_type ON aircraft (home_base, type_code);"
    ],
    "task": "`aircraft` jadvalida `(home_base, type_code)` bo'yicha `ix_aircraft_base_type` kompozit indeksini yarating.",
    "explanation": "`ON aircraft (home_base, type_code)`.",
    "titleEn": "composite index: fleet base and type (home_base, type_code)",
    "titleRu": "составной индекс: флот база и тип (home_base, type_code)",
    "taskEn": "`aircraft` table `(home_base, type_code)` by `ix_aircraft_base_type` composite index create. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`aircraft` таблица `(home_base, type_code)` по `ix_aircraft_base_type` составной индекс создать. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`ON aircraft (home_base, type_code)`.",
    "hintRu": "`ON aircraft (home_base, type_code)`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 474,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Bron Kanali va Sana (channel, booked_at)",
    "story": "`WHERE channel = 'WEB' AND booked_at >= DATE '2024-12-01'` kabi hisobotlarni tezlashtirish.",
    "taskUz": "`booking` jadvalida `(channel, booked_at)` ustunlari bo'yicha `ix_booking_channel_date` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "CREATE INDEX ix_booking_channel_date ON booking (channel, booked_at);",
    "hint": "`ON booking (channel, booked_at)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "BOOKING"
    ],
    "solutions": [
      "CREATE INDEX ix_booking_channel_date ON booking (channel, booked_at);"
    ],
    "task": "`booking` jadvalida `(channel, booked_at)` ustunlari bo'yicha `ix_booking_channel_date` indeksini yarating.",
    "explanation": "`ON booking (channel, booked_at)`.",
    "titleEn": "composite index: bookings Kanali and count (channel, booked_at)",
    "titleRu": "составной индекс: бронирования Kanali и посчитать (channel, booked_at)",
    "taskEn": "`booking` table `(channel, booked_at)` columns by `ix_booking_channel_date` index create. 📋 **Source Table(s):** `booking`",
    "taskRu": "`booking` таблица `(channel, booked_at)` столбцы по `ix_booking_channel_date` индекс создать. 📋 **Исходные таблицы:** `booking`",
    "hintEn": "`ON booking (channel, booked_at)`.",
    "hintRu": "`ON booking (channel, booked_at)`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 475,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Chipta Klassi va Narxi (fare_class, price)",
    "story": "`WHERE fare_class = 'BUSINESS' AND price > 1000` so'rovi uchun B-Tree kompozit indeks.",
    "taskUz": "`ticket` jadvalida `(fare_class, price)` bo'yicha `ix_ticket_class_price` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "CREATE INDEX ix_ticket_class_price ON ticket (fare_class, price);",
    "hint": "`ON ticket (fare_class, price)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "TICKET"
    ],
    "solutions": [
      "CREATE INDEX ix_ticket_class_price ON ticket (fare_class, price);"
    ],
    "task": "`ticket` jadvalida `(fare_class, price)` bo'yicha `ix_ticket_class_price` indeksini yarating.",
    "explanation": "`ON ticket (fare_class, price)`.",
    "titleEn": "composite index: tickets class and price (fare_class, price)",
    "titleRu": "составной индекс: билеты класс и цена (fare_class, price)",
    "taskEn": "`ticket` table `(fare_class, price)` by `ix_ticket_class_price` index create. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`ticket` таблица `(fare_class, price)` по `ix_ticket_class_price` индекс создать. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`ON ticket (fare_class, price)`.",
    "hintRu": "`ON ticket (fare_class, price)`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 476,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Qisman Indeks (Partial Index): Faqat CANCELLED Parvozlar!",
    "story": "Mock Q10 siri: `flight` da `'COMPLETED'` (96%) ni indekslamaslik kerak, lekin `'CANCELLED'` atigi 2%! Uni `WHERE status = 'CANCELLED'` bilan qisman indekslash juda samarali.",
    "taskUz": "`flight` jadvalining `scheduled_departure` ustuniga faqat `WHERE status = 'CANCELLED'` sharti bilan `ix_flight_cancelled_dep` qisman indeksini yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_cancelled_dep ON flight (scheduled_departure) WHERE status = 'CANCELLED';",
    "hint": "`CREATE INDEX ... ON flight (scheduled_departure) WHERE status = 'CANCELLED';`.",
    "tags": [
      "PARTIAL_INDEX",
      "SELECTIVITY",
      "MOCK_Q10"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_cancelled_dep ON flight (scheduled_departure) WHERE status = 'CANCELLED';"
    ],
    "task": "`flight` jadvalining `scheduled_departure` ustuniga faqat `WHERE status = 'CANCELLED'` sharti bilan `ix_flight_cancelled_dep` qisman indeksini yarating.",
    "explanation": "`CREATE INDEX ... ON flight (scheduled_departure) WHERE status = 'CANCELLED';`.",
    "titleEn": "partial index (Partial Index): only CANCELLED flights!",
    "titleRu": "частичный индекс (Partial Index): только CANCELLED рейсы!",
    "taskEn": "`flight` table `scheduled_departure` on column only `WHERE status = 'CANCELLED'` condition with `ix_flight_cancelled_dep` partial index create. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `scheduled_departure` на столбец только `WHERE status = 'CANCELLED'` условие с `ix_flight_cancelled_dep` частичный индекс создать. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`CREATE INDEX ... ON flight (scheduled_departure) WHERE status = 'CANCELLED';`.",
    "hintRu": "`CREATE INDEX ... ON flight (scheduled_departure) WHERE status = 'CANCELLED';`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 477,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Qisman Indeks: Faqat Ro'yxatdan O'tmagan Chiptalar (seat_no IS NULL)",
    "story": "Check-in dan o'tmagan chiptalarni tezkor topish uchun kichik va tezkor qisman indeks.",
    "taskUz": "`ticket` jadvalining `flight_id` ustuniga `WHERE seat_no IS NULL` sharti bilan `ix_ticket_unchecked` qisman indeksini yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "CREATE INDEX ix_ticket_unchecked ON ticket (flight_id) WHERE seat_no IS NULL;",
    "hint": "`WHERE seat_no IS NULL`.",
    "tags": [
      "PARTIAL_INDEX",
      "TICKET"
    ],
    "solutions": [
      "CREATE INDEX ix_ticket_unchecked ON ticket (flight_id) WHERE seat_no IS NULL;"
    ],
    "task": "`ticket` jadvalining `flight_id` ustuniga `WHERE seat_no IS NULL` sharti bilan `ix_ticket_unchecked` qisman indeksini yarating.",
    "explanation": "`WHERE seat_no IS NULL`.",
    "titleEn": "partial index: only unregistered tickets (seat_no IS NULL)",
    "titleRu": "частичный индекс: только незарегистрированных билеты (seat_no IS NULL)",
    "taskEn": "`ticket` table `flight_id` on column `WHERE seat_no IS NULL` condition with `ix_ticket_unchecked` partial index create. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`ticket` таблица `flight_id` на столбец `WHERE seat_no IS NULL` условие с `ix_ticket_unchecked` частичный индекс создать. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`WHERE seat_no IS NULL`.",
    "hintRu": "`WHERE seat_no IS NULL`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 478,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Qisman Indeks: Faqat Pudratchi Ta'mirlar (engineer_id IS NULL)",
    "story": "Tashqi pudratchilar bajargan ishlarni alohida indekslaymiz.",
    "taskUz": "`maintenance_event` jadvalining `event_date` ustuniga `WHERE engineer_id IS NULL` sharti bilan `ix_maint_contractor` qisman indeksini yarating.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "CREATE INDEX ix_maint_contractor ON maintenance_event (event_date) WHERE engineer_id IS NULL;",
    "hint": "`WHERE engineer_id IS NULL`.",
    "tags": [
      "PARTIAL_INDEX",
      "MAINTENANCE"
    ],
    "solutions": [
      "CREATE INDEX ix_maint_contractor ON maintenance_event (event_date) WHERE engineer_id IS NULL;"
    ],
    "task": "`maintenance_event` jadvalining `event_date` ustuniga `WHERE engineer_id IS NULL` sharti bilan `ix_maint_contractor` qisman indeksini yarating.",
    "explanation": "`WHERE engineer_id IS NULL`.",
    "titleEn": "partial index: only contractor maintenance (engineer_id IS NULL)",
    "titleRu": "частичный индекс: только подрядчик техобслуживание (engineer_id IS NULL)",
    "taskEn": "`maintenance_event` table `event_date` on column `WHERE engineer_id IS NULL` condition with `ix_maint_contractor` partial index create. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`maintenance_event` таблица `event_date` на столбец `WHERE engineer_id IS NULL` условие с `ix_maint_contractor` частичный индекс создать. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`WHERE engineer_id IS NULL`.",
    "hintRu": "`WHERE engineer_id IS NULL`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 479,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Qisman Indeks: Bonus Olmaydigan Xodimlar (bonus IS NULL)",
    "story": "Bonus sxemasidan tashqaridagi xodimlar uchun qisman indeks.",
    "taskUz": "`employee` jadvalining `salary` ustuniga `WHERE bonus IS NULL` sharti bilan `ix_emp_no_bonus` qisman indeksini yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "CREATE INDEX ix_emp_no_bonus ON employee (salary) WHERE bonus IS NULL;",
    "hint": "`WHERE bonus IS NULL`.",
    "tags": [
      "PARTIAL_INDEX",
      "EMPLOYEE"
    ],
    "solutions": [
      "CREATE INDEX ix_emp_no_bonus ON employee (salary) WHERE bonus IS NULL;"
    ],
    "task": "`employee` jadvalining `salary` ustuniga `WHERE bonus IS NULL` sharti bilan `ix_emp_no_bonus` qisman indeksini yarating.",
    "explanation": "`WHERE bonus IS NULL`.",
    "titleEn": "partial index: Bonus without employees (bonus IS NULL)",
    "titleRu": "частичный индекс: Bonus не получающие сотрудники (bonus IS NULL)",
    "taskEn": "`employee` table `salary` on column `WHERE bonus IS NULL` condition with `ix_emp_no_bonus` partial index create. 📋 **Source Table(s):** `employee`",
    "taskRu": "`employee` таблица `salary` на столбец `WHERE bonus IS NULL` условие с `ix_emp_no_bonus` частичный индекс создать. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE bonus IS NULL`.",
    "hintRu": "`WHERE bonus IS NULL`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 480,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Qisman Indeks: Saqlashdagi Samolyotlar (home_base IS NULL)",
    "story": "`STORED` holatdagi samolyotlarni kuzatish uchun `WHERE home_base IS NULL` qisman indeksi.",
    "taskUz": "`aircraft` jadvalining `delivery_date` ustuniga `WHERE home_base IS NULL` sharti bilan `ix_aircraft_stored` qisman indeksini yarating.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "CREATE INDEX ix_aircraft_stored ON aircraft (delivery_date) WHERE home_base IS NULL;",
    "hint": "`WHERE home_base IS NULL`.",
    "tags": [
      "PARTIAL_INDEX",
      "AIRCRAFT"
    ],
    "solutions": [
      "CREATE INDEX ix_aircraft_stored ON aircraft (delivery_date) WHERE home_base IS NULL;"
    ],
    "task": "`aircraft` jadvalining `delivery_date` ustuniga `WHERE home_base IS NULL` sharti bilan `ix_aircraft_stored` qisman indeksini yarating.",
    "explanation": "`WHERE home_base IS NULL`.",
    "titleEn": "partial index: Saqlashdagi aircraft (home_base IS NULL)",
    "titleRu": "частичный индекс: Saqlashdagi самолёты (home_base IS NULL)",
    "taskEn": "`aircraft` table `delivery_date` on column `WHERE home_base IS NULL` condition with `ix_aircraft_stored` partial index create. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`aircraft` таблица `delivery_date` на столбец `WHERE home_base IS NULL` условие с `ix_aircraft_stored` частичный индекс создать. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`WHERE home_base IS NULL`.",
    "hintRu": "`WHERE home_base IS NULL`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 481,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Yo'lovchi Mamlakati va Loyalty (country_code, frequent_flyer_tier)",
    "story": "Mamlakat va sodiqlik darajasi bo'yicha marketing segmentatsiyasi indeksi.",
    "taskUz": "`passenger` jadvalida `(country_code, frequent_flyer_tier)` ustunlari bo'yicha `ix_pax_country_tier` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "CREATE INDEX ix_pax_country_tier ON passenger (country_code, frequent_flyer_tier);",
    "hint": "`ON passenger (country_code, frequent_flyer_tier)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "PASSENGER"
    ],
    "solutions": [
      "CREATE INDEX ix_pax_country_tier ON passenger (country_code, frequent_flyer_tier);"
    ],
    "task": "`passenger` jadvalida `(country_code, frequent_flyer_tier)` ustunlari bo'yicha `ix_pax_country_tier` indeksini yarating.",
    "explanation": "`ON passenger (country_code, frequent_flyer_tier)`.",
    "titleEn": "composite index: passengers countries and Loyalty (country_code, frequent_flyer_tier)",
    "titleRu": "составной индекс: пассажиры страны и Loyalty (country_code, frequent_flyer_tier)",
    "taskEn": "`passenger` table `(country_code, frequent_flyer_tier)` columns by `ix_pax_country_tier` index create. 📋 **Source Table(s):** `passenger`",
    "taskRu": "`passenger` таблица `(country_code, frequent_flyer_tier)` столбцы по `ix_pax_country_tier` индекс создать. 📋 **Исходные таблицы:** `passenger`",
    "hintEn": "`ON passenger (country_code, frequent_flyer_tier)`.",
    "hintRu": "`ON passenger (country_code, frequent_flyer_tier)`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 482,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Ekipaj Tayinlash (emp_id, flight_id)",
    "story": "Xodim qaysi reyslarda uchganini topish uchun (`PRIMARY KEY (flight_id, emp_id)` ning teskari tartibi kerak!).",
    "taskUz": "`crew_assignment` jadvalida `(emp_id, flight_id)` tartibida `ix_crew_emp_flight` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `crew_assignment`",
    "expectedSql": "CREATE INDEX ix_crew_emp_flight ON crew_assignment (emp_id, flight_id);",
    "hint": "`PK (flight_id, emp_id)` `emp_id` bo'yicha qidirishga yordam bermaydi, shuning uchun `(emp_id, flight_id)` kerak!",
    "tags": [
      "COMPOSITE_INDEX",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "CREATE INDEX ix_crew_emp_flight ON crew_assignment (emp_id, flight_id);"
    ],
    "task": "`crew_assignment` jadvalida `(emp_id, flight_id)` tartibida `ix_crew_emp_flight` indeksini yarating.",
    "explanation": "`PK (flight_id, emp_id)` `emp_id` bo'yicha qidirishga yordam bermaydi, shuning uchun `(emp_id, flight_id)` kerak!",
    "titleEn": "composite index: crew assigned (emp_id, flight_id)",
    "titleRu": "составной индекс: экипаж назначен (emp_id, flight_id)",
    "taskEn": "`crew_assignment` table `(emp_id, flight_id)` order `ix_crew_emp_flight` index create. 📋 **Source Table(s):** `crew_assignment`",
    "taskRu": "`crew_assignment` таблица `(emp_id, flight_id)` порядок `ix_crew_emp_flight` индекс создать. 📋 **Исходные таблицы:** `crew_assignment`",
    "hintEn": "`PK (flight_id, emp_id)` `emp_id` by qidirishga help / via bermaydi, this / same for `(emp_id, flight_id)` kerak!",
    "hintRu": "`PK (flight_id, emp_id)` `emp_id` по qidirishga с помощью bermaydi, тот же для `(emp_id, flight_id)` kerak!",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 483,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Qisman Indeks: Faqat Ichki Yo'nalishlar (is_international = FALSE)",
    "story": "`route` da ichki yo'nalishlar juda kam; ularni alohida qisman indeks bilan ajrating.",
    "taskUz": "`route` jadvalining `origin_code` ustuniga `WHERE is_international = FALSE` sharti bilan `ix_route_domestic` qisman indeksini yarating.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "CREATE INDEX ix_route_domestic ON route (origin_code) WHERE is_international = FALSE;",
    "hint": "`WHERE is_international = FALSE`.",
    "tags": [
      "PARTIAL_INDEX",
      "ROUTE"
    ],
    "solutions": [
      "CREATE INDEX ix_route_domestic ON route (origin_code) WHERE is_international = FALSE;"
    ],
    "task": "`route` jadvalining `origin_code` ustuniga `WHERE is_international = FALSE` sharti bilan `ix_route_domestic` qisman indeksini yarating.",
    "explanation": "`WHERE is_international = FALSE`.",
    "titleEn": "partial index: only inner routes (is_international = FALSE)",
    "titleRu": "частичный индекс: только внутренний маршруты (is_international = FALSE)",
    "taskEn": "`route` table `origin_code` on column `WHERE is_international = FALSE` condition with `ix_route_domestic` partial index create. 📋 **Source Table(s):** `route`",
    "taskRu": "`route` таблица `origin_code` на столбец `WHERE is_international = FALSE` условие с `ix_route_domestic` частичный индекс создать. 📋 **Исходные таблицы:** `route`",
    "hintEn": "`WHERE is_international = FALSE`.",
    "hintRu": "`WHERE is_international = FALSE`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 484,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Kompozit Indeks: Bron Statusi va Vaqti (status, booked_at)",
    "story": "Bekor qilingan bronlarni sana bo'yicha saralash uchun indeks.",
    "taskUz": "`booking` jadvalida `(status, booked_at)` ustunlari bo'yicha `ix_booking_status_date` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "CREATE INDEX ix_booking_status_date ON booking (status, booked_at);",
    "hint": "`ON booking (status, booked_at)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "BOOKING"
    ],
    "solutions": [
      "CREATE INDEX ix_booking_status_date ON booking (status, booked_at);"
    ],
    "task": "`booking` jadvalida `(status, booked_at)` ustunlari bo'yicha `ix_booking_status_date` indeksini yarating.",
    "explanation": "`ON booking (status, booked_at)`.",
    "titleEn": "composite index: bookings Statusi and time (status, booked_at)",
    "titleRu": "составной индекс: бронирования Statusi и время (status, booked_at)",
    "taskEn": "`booking` table `(status, booked_at)` columns by `ix_booking_status_date` index create. 📋 **Source Table(s):** `booking`",
    "taskRu": "`booking` таблица `(status, booked_at)` столбцы по `ix_booking_status_date` индекс создать. 📋 **Исходные таблицы:** `booking`",
    "hintEn": "`ON booking (status, booked_at)`.",
    "hintRu": "`ON booking (status, booked_at)`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 485,
    "sector": 10,
    "difficulty": "Sektor 10 • O'rta",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Qisman Indeks: 1000+ Qimmat Chiptalar (price >= 1000)",
    "story": "Faqat qimmat chiptalarni (`WHERE price >= 1000`) tez qidirish uchun qisman indeks.",
    "taskUz": "`ticket` jadvalining `flight_id` ustuniga `WHERE price >= 1000` sharti bilan `ix_ticket_high_value` qisman indeksini yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "CREATE INDEX ix_ticket_high_value ON ticket (flight_id) WHERE price >= 1000;",
    "hint": "`WHERE price >= 1000`.",
    "tags": [
      "PARTIAL_INDEX",
      "TICKET"
    ],
    "solutions": [
      "CREATE INDEX ix_ticket_high_value ON ticket (flight_id) WHERE price >= 1000;"
    ],
    "task": "`ticket` jadvalining `flight_id` ustuniga `WHERE price >= 1000` sharti bilan `ix_ticket_high_value` qisman indeksini yarating.",
    "explanation": "`WHERE price >= 1000`.",
    "titleEn": "partial index: 1000+ expensive tickets (price >= 1000)",
    "titleRu": "частичный индекс: 1000+ дорогой билеты (price >= 1000)",
    "taskEn": "`ticket` table `flight_id` on column `WHERE price >= 1000` condition with `ix_ticket_high_value` partial index create. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`ticket` таблица `flight_id` на столбец `WHERE price >= 1000` условие с `ix_ticket_high_value` частичный индекс создать. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`WHERE price >= 1000`.",
    "hintRu": "`WHERE price >= 1000`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 486,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "EXPLAIN Asosi: Mock Q1 So'rovi Rejasini Ko'rish",
    "story": "Mock Q10 da so'rovni real bajarmasdan rejasini ko'rish uchun `EXPLAIN` ishlatiladi.",
    "taskUz": "`EXPLAIN SELECT registration, delivery_date FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date;` buyrug'ini bajaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "EXPLAIN SELECT registration, delivery_date FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date;",
    "hint": "So'rov boshiga `EXPLAIN` qo'ying.",
    "tags": [
      "EXPLAIN",
      "QUERY_PLAN",
      "MOCK_Q10"
    ],
    "solutions": [
      "EXPLAIN SELECT registration, delivery_date FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date;"
    ],
    "task": "`EXPLAIN SELECT registration, delivery_date FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date;` buyrug'ini bajaring.",
    "explanation": "So'rov boshiga `EXPLAIN` qo'ying.",
    "titleEn": "EXPLAIN basics: Mock Q1 query Rejasini inspect",
    "titleRu": "EXPLAIN основы: Mock Q1 запрос Rejasini просмотреть",
    "taskEn": "`EXPLAIN SELECT registration, delivery_date FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date;` command execute. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`EXPLAIN SELECT registration, delivery_date FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date;` команда выполнить. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "query start / head `EXPLAIN` place / put.",
    "hintRu": "запрос начало `EXPLAIN` поставьте.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 487,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "EXPLAIN ANALYZE: Haqiqiy Bajarilish Vaqti va Qatorlarni Tekshirish",
    "story": "`EXPLAIN ANALYZE` so'rovni haqiqatda ishga tushirib, taxminiy va haqiqiy (`actual rows`) qiymatlarni ko'rsatadi.",
    "taskUz": "`EXPLAIN ANALYZE SELECT last_name, salary FROM employee WHERE salary > 75000 ORDER BY salary DESC;` buyrug'ini yozing.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "EXPLAIN ANALYZE SELECT last_name, salary FROM employee WHERE salary > 75000 ORDER BY salary DESC;",
    "hint": "`EXPLAIN ANALYZE SELECT ...`.",
    "tags": [
      "EXPLAIN_ANALYZE",
      "MOCK_Q10"
    ],
    "solutions": [
      "EXPLAIN ANALYZE SELECT last_name, salary FROM employee WHERE salary > 75000 ORDER BY salary DESC;"
    ],
    "task": "`EXPLAIN ANALYZE SELECT last_name, salary FROM employee WHERE salary > 75000 ORDER BY salary DESC;` buyrug'ini yozing.",
    "explanation": "`EXPLAIN ANALYZE SELECT ...`.",
    "titleEn": "EXPLAIN ANALYZE: actual Bajarilish time and rows check",
    "titleRu": "EXPLAIN ANALYZE: фактический Bajarilish время и строки проверить",
    "taskEn": "`EXPLAIN ANALYZE SELECT last_name, salary FROM employee WHERE salary > 75000 ORDER BY salary DESC;` command write. 📋 **Source Table(s):** `employee`",
    "taskRu": "`EXPLAIN ANALYZE SELECT last_name, salary FROM employee WHERE salary > 75000 ORDER BY salary DESC;` команда написать. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`EXPLAIN ANALYZE SELECT ...`.",
    "hintRu": "`EXPLAIN ANALYZE SELECT ...`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 488,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "EXPLAIN (ANALYZE, BUFFERS): Xotira Bloklarini (Buffers) O'lchash",
    "story": "Mock Q10 ning eng asosiy vositasi: `BUFFERS` opsiyasi `shared hit` va `read` bloklar sonini (I/O narxini) ko'rsatadi!",
    "taskUz": "`EXPLAIN (ANALYZE, BUFFERS) SELECT flight_no, scheduled_departure FROM flight WHERE aircraft_id = 28 AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11';` buyrug'ini bajaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "EXPLAIN (ANALYZE, BUFFERS) SELECT flight_no, scheduled_departure FROM flight WHERE aircraft_id = 28 AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11';",
    "hint": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...` sintaksisidan foydalaning.",
    "tags": [
      "EXPLAIN_BUFFERS",
      "MOCK_Q10"
    ],
    "solutions": [
      "EXPLAIN (ANALYZE, BUFFERS) SELECT flight_no, scheduled_departure FROM flight WHERE aircraft_id = 28 AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11';"
    ],
    "task": "`EXPLAIN (ANALYZE, BUFFERS) SELECT flight_no, scheduled_departure FROM flight WHERE aircraft_id = 28 AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11';` buyrug'ini bajaring.",
    "explanation": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...` sintaksisidan foydalaning.",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS): Xotira Bloklarini (Buffers) O'lchash",
    "titleRu": "EXPLAIN (ANALYZE, BUFFERS): Xotira Bloklarini (Buffers) O'lchash",
    "taskEn": "`EXPLAIN (ANALYZE, BUFFERS) SELECT flight_no, scheduled_departure FROM flight WHERE aircraft_id = 28 AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11';` command execute. 📋 **Source Table(s):** `flight`",
    "taskRu": "`EXPLAIN (ANALYZE, BUFFERS) SELECT flight_no, scheduled_departure FROM flight WHERE aircraft_id = 28 AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11';` команда выполнить. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...` sintaksisidan use.",
    "hintRu": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...` sintaksisidan использовать.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 489,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "EXPLAIN: Ta'mir Xarajatlari Bo'yicha So'rov Rejasi",
    "story": "`maintenance_event` da `event_type = 'AOG' AND cost > 55000` so'rovini `EXPLAIN (ANALYZE, BUFFERS)` bilan tekshiring.",
    "taskUz": "`EXPLAIN (ANALYZE, BUFFERS) SELECT event_id, aircraft_id, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > 55000;` buyrug'ini bajaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "EXPLAIN (ANALYZE, BUFFERS) SELECT event_id, aircraft_id, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > 55000;",
    "hint": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...`.",
    "tags": [
      "EXPLAIN_BUFFERS",
      "MAINTENANCE"
    ],
    "solutions": [
      "EXPLAIN (ANALYZE, BUFFERS) SELECT event_id, aircraft_id, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > 55000;"
    ],
    "task": "`EXPLAIN (ANALYZE, BUFFERS) SELECT event_id, aircraft_id, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > 55000;` buyrug'ini bajaring.",
    "explanation": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...`.",
    "titleEn": "EXPLAIN: maintenance cost by query Rejasi",
    "titleRu": "EXPLAIN: техобслуживание расходы по запрос Rejasi",
    "taskEn": "`EXPLAIN (ANALYZE, BUFFERS) SELECT event_id, aircraft_id, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > 55000;` command execute. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`EXPLAIN (ANALYZE, BUFFERS) SELECT event_id, aircraft_id, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > 55000;` команда выполнить. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...`.",
    "hintRu": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 490,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Low-Selectivity Anti-Pattern: EXPLAIN (ANALYZE) on status = 'COMPLETED'",
    "story": "Mock Q10 (d) qismi: 8900 parvozdan 8508 tasi (`96%`) `'COMPLETED'`. Indeks bo'lsa ham Postgres uni ignor qilib `Seq Scan` tanlaydi!",
    "taskUz": "`EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';` buyrug'ini bajarib, Planner izohini ko'ring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';",
    "hint": "`EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';`.",
    "tags": [
      "LOW_SELECTIVITY",
      "SEQ_SCAN",
      "MOCK_Q10"
    ],
    "solutions": [
      "EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';"
    ],
    "task": "`EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';` buyrug'ini bajarib, Planner izohini ko'ring.",
    "explanation": "`EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';`.",
    "titleEn": "Low-Selectivity Anti-Pattern: EXPLAIN (ANALYZE) on status = 'COMPLETED'",
    "titleRu": "Low-Selectivity Anti-Pattern: EXPLAIN (ANALYZE) on status = 'COMPLETED'",
    "taskEn": "`EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';` command execute, Planner izohini inspect. 📋 **Source Table(s):** `flight`",
    "taskRu": "`EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';` команда выполнить, Planner izohini просмотреть. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';`.",
    "hintRu": "`EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 491,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Mock Q10 Tayyorgarlik #1: Mock Q9 Uchun Kompozit Indeks",
    "story": "Mock Q9 Yanvar 2025 COMPLETED parvozlarni tanlaydi. `scheduled_departure` ga indeks yaratib, sana oralig'ini tezlashtiring.",
    "taskUz": "`flight` jadvalining `(scheduled_departure)` ustuniga `ix_flight_dep_date` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);",
    "hint": "`CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);`.",
    "tags": [
      "MOCK_Q10_DRILL",
      "MOCK_Q9_OPT"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);"
    ],
    "task": "`flight` jadvalining `(scheduled_departure)` ustuniga `ix_flight_dep_date` indeksini yarating.",
    "explanation": "`CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);`.",
    "titleEn": "Mock Q10 Prep #1: Mock Q9 for composite index",
    "titleRu": "Mock Q10 Подготовка #1: Mock Q9 для составной индекс",
    "taskEn": "`flight` table `(scheduled_departure)` on column `ix_flight_dep_date` index create. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `(scheduled_departure)` на столбец `ix_flight_dep_date` индекс создать. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);`.",
    "hintRu": "`CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 492,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Mock Q10 Tayyorgarlik #2: Mock Q9 Uchun Qisman Kompozit Indeks",
    "story": "Mock Q9 faqat `status = 'COMPLETED'` va yanvar 2025 oralig'ini oladi — `(scheduled_departure, route_id, aircraft_id)` ustunlarida indeks yarating.",
    "taskUz": "`flight` jadvalida `(scheduled_departure, route_id, aircraft_id)` ustunlari bo'yicha `ix_flight_q9_cover` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_q9_cover ON flight (scheduled_departure, route_id, aircraft_id);",
    "hint": "`ON flight (scheduled_departure, route_id, aircraft_id)`.",
    "tags": [
      "MOCK_Q10_DRILL",
      "COVERING"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_q9_cover ON flight (scheduled_departure, route_id, aircraft_id);"
    ],
    "task": "`flight` jadvalida `(scheduled_departure, route_id, aircraft_id)` ustunlari bo'yicha `ix_flight_q9_cover` indeksini yarating.",
    "explanation": "`ON flight (scheduled_departure, route_id, aircraft_id)`.",
    "titleEn": "Mock Q10 Prep #2: Mock Q9 for partial composite index",
    "titleRu": "Mock Q10 Подготовка #2: Mock Q9 для частичный составной индекс",
    "taskEn": "`flight` table `(scheduled_departure, route_id, aircraft_id)` columns by `ix_flight_q9_cover` index create. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `(scheduled_departure, route_id, aircraft_id)` столбцы по `ix_flight_q9_cover` индекс создать. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`ON flight (scheduled_departure, route_id, aircraft_id)`.",
    "hintRu": "`ON flight (scheduled_departure, route_id, aircraft_id)`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 493,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Mock Q10 Tayyorgarlik #3: Indeks + ANALYZE Zanjiri",
    "story": "Indeks yaratish va statistikani yangilashni bitta skriptda ketma-ket bajaring (`;` bilan ajratib).",
    "taskUz": "`flight` jadvalida `(aircraft_id, scheduled_departure)` ustunlarida `ix_flight_lookup` indeksini yarating va darhol `ANALYZE flight;` buyrug'ini qo'shing.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure); ANALYZE flight;",
    "hint": "Ikkita SQL buyrug'ini `;` bilan ajratib yozing.",
    "tags": [
      "MOCK_Q10_DRILL",
      "ANALYZE"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure); ANALYZE flight;"
    ],
    "task": "`flight` jadvalida `(aircraft_id, scheduled_departure)` ustunlarida `ix_flight_lookup` indeksini yarating va darhol `ANALYZE flight;` buyrug'ini qo'shing.",
    "explanation": "Ikkita SQL buyrug'ini `;` bilan ajratib yozing.",
    "titleEn": "Mock Q10 Prep #3: index + ANALYZE chain",
    "titleRu": "Mock Q10 Подготовка #3: индекс + ANALYZE цепочка",
    "taskEn": "`flight` table `(aircraft_id, scheduled_departure)` on columns `ix_flight_lookup` index create and darhol `ANALYZE flight;` command add. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `(aircraft_id, scheduled_departure)` по столбцам `ix_flight_lookup` индекс создать и darhol `ANALYZE flight;` команда добавить. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "two SQL command `;` with extract write.",
    "hintRu": "два SQL команда `;` с выделить написать.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 494,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Mock Q10 Tayyorgarlik #4: Mock Q4 To'liq So'rovida EXPLAIN (ANALYZE, BUFFERS)",
    "story": "Endi to'liq 6-jadvalli Mock Q4 so'rovini `EXPLAIN (ANALYZE, BUFFERS)` bilan tekshiring!",
    "taskUz": "Mock Q4 so'rovi oldiga `EXPLAIN (ANALYZE, BUFFERS)` qo'yib, bajarilish rejasini oling.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "Mock Q4 so'rovi boshiga `EXPLAIN (ANALYZE, BUFFERS)` yozing.",
    "tags": [
      "MOCK_Q10_DRILL",
      "EXPLAIN_BUFFERS"
    ],
    "solutions": [
      "EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "Mock Q4 so'rovi oldiga `EXPLAIN (ANALYZE, BUFFERS)` qo'yib, bajarilish rejasini oling.",
    "explanation": "Mock Q4 so'rovi boshiga `EXPLAIN (ANALYZE, BUFFERS)` yozing.",
    "titleEn": "Mock Q10 Prep #4: Mock Q4 full query EXPLAIN (ANALYZE, BUFFERS)",
    "titleRu": "Mock Q10 Подготовка #4: Mock Q4 полный запрос EXPLAIN (ANALYZE, BUFFERS)",
    "taskEn": "Mock Q4 query oldiga `EXPLAIN (ANALYZE, BUFFERS)` place / put, bajarilish rejasini retrieve. 📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Mock Q4 запрос oldiga `EXPLAIN (ANALYZE, BUFFERS)` поставьте, bajarilish rejasini получить. 📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
    "hintEn": "Mock Q4 query start / head `EXPLAIN (ANALYZE, BUFFERS)` write.",
    "hintRu": "Mock Q4 запрос начало `EXPLAIN (ANALYZE, BUFFERS)` написать.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 495,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Mock Q10 Tayyorgarlik #5: Mock Q9 To'liq So'rovida EXPLAIN (ANALYZE, BUFFERS)",
    "story": "Endi Mock Q9 so'rovining rejasini `EXPLAIN (ANALYZE, BUFFERS)` orqali tahlil qilamiz.",
    "taskUz": "Mock Q9 so'rovini `EXPLAIN (ANALYZE, BUFFERS)` bilan ishga tushiring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "Mock Q9 boshiga `EXPLAIN (ANALYZE, BUFFERS)` qo'shing.",
    "tags": [
      "MOCK_Q10_DRILL",
      "EXPLAIN_BUFFERS"
    ],
    "solutions": [
      "EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "Mock Q9 so'rovini `EXPLAIN (ANALYZE, BUFFERS)` bilan ishga tushiring.",
    "explanation": "Mock Q9 boshiga `EXPLAIN (ANALYZE, BUFFERS)` qo'shing.",
    "titleEn": "Mock Q10 Prep #5: Mock Q9 full query EXPLAIN (ANALYZE, BUFFERS)",
    "titleRu": "Mock Q10 Подготовка #5: Mock Q9 полный запрос EXPLAIN (ANALYZE, BUFFERS)",
    "taskEn": "Mock Q9 query `EXPLAIN (ANALYZE, BUFFERS)` with to work tushiring. 📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Mock Q9 запрос `EXPLAIN (ANALYZE, BUFFERS)` с на работу tushiring. 📋 **Исходные таблицы:** `flight, route, aircraft`",
    "hintEn": "Mock Q9 start / head `EXPLAIN (ANALYZE, BUFFERS)` add.",
    "hintRu": "Mock Q9 начало `EXPLAIN (ANALYZE, BUFFERS)` добавить.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 496,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Mock Q10 Tayyorgarlik #6: Registratsiya Qidiruvi Uchun Indeks (aircraft.registration)",
    "story": "Mock Q4 da `WHERE a.registration = 'G-SKEB'` sharti bor; garchi `uq_aircraft_1` mavjud bo'lsa-da, nomli qidiruv indeksini yozib mashq qiling.",
    "taskUz": "`aircraft` jadvalining `registration` ustuniga `ix_aircraft_reg_uq` nomli `UNIQUE` indeks yarating.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);",
    "hint": "`CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);`.",
    "tags": [
      "MOCK_Q10_DRILL",
      "UNIQUE_INDEX"
    ],
    "solutions": [
      "CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);"
    ],
    "task": "`aircraft` jadvalining `registration` ustuniga `ix_aircraft_reg_uq` nomli `UNIQUE` indeks yarating.",
    "explanation": "`CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);`.",
    "titleEn": "Mock Q10 Prep #6: registration Qidiruvi for index (aircraft.registration)",
    "titleRu": "Mock Q10 Подготовка #6: регистрация Qidiruvi для индекс (aircraft.registration)",
    "taskEn": "`aircraft` table `registration` on column `ix_aircraft_reg_uq` named `UNIQUE` index create. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`aircraft` таблица `registration` на столбец `ix_aircraft_reg_uq` с именем `UNIQUE` индекс создать. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);`.",
    "hintRu": "`CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 497,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Mock Q10 Tayyorgarlik #7: Foydalanilmaydigan Indeks Yaratish va O'chirish Sikli",
    "story": "Status ustunida foydasiz indeks yaratib ko'ramiz (`ix_flight_status`) — Planner uni ignor qilishini eslang!",
    "taskUz": "`flight` jadvalining `status` ustuniga `ix_flight_status` nomli indeks yarating (`ANALYZE flight` bilan).\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;",
    "hint": "`CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;`.",
    "tags": [
      "MOCK_Q10_DRILL",
      "ANTI_PATTERN"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;"
    ],
    "task": "`flight` jadvalining `status` ustuniga `ix_flight_status` nomli indeks yarating (`ANALYZE flight` bilan).",
    "explanation": "`CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;`.",
    "titleEn": "Mock Q10 Prep #7: Foydalanilmaydigan index create and drop / remove Sikli",
    "titleRu": "Mock Q10 Подготовка #7: Foydalanilmaydigan индекс создать и удалить Sikli",
    "taskEn": "`flight` table `status` on column `ix_flight_status` create an index named (`ANALYZE flight` with). 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `status` на столбец `ix_flight_status` создайте индекс с именем (`ANALYZE flight` с). 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;`.",
    "hintRu": "`CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;`.",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 498,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Mock Q10 Tayyorgarlik #8: Qisman Kompozit Indeks (COMPLETED + aircraft_id + scheduled_departure)",
    "story": "Mock Q4 dagi barcha 3 shartni (`aircraft_id`, `scheduled_departure` VA `status = 'COMPLETED'`) bitta qisman kompozit indeksga birlashtiring!",
    "taskUz": "`flight` jadvalida `(aircraft_id, scheduled_departure)` ustunlariga `WHERE status = 'COMPLETED'` sharti bilan `ix_flight_completed_lookup` indeksini yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_completed_lookup ON flight (aircraft_id, scheduled_departure) WHERE status = 'COMPLETED';",
    "hint": "Kompozit + Partial index birgalikda!",
    "tags": [
      "MOCK_Q10_DRILL",
      "PARTIAL_COMPOSITE"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_completed_lookup ON flight (aircraft_id, scheduled_departure) WHERE status = 'COMPLETED';"
    ],
    "task": "`flight` jadvalida `(aircraft_id, scheduled_departure)` ustunlariga `WHERE status = 'COMPLETED'` sharti bilan `ix_flight_completed_lookup` indeksini yarating.",
    "explanation": "Kompozit + Partial index birgalikda!",
    "titleEn": "Mock Q10 Prep #8: partial composite index (COMPLETED + aircraft_id + scheduled_departure)",
    "titleRu": "Mock Q10 Подготовка #8: частичный составной индекс (COMPLETED + aircraft_id + scheduled_departure)",
    "taskEn": "`flight` table `(aircraft_id, scheduled_departure)` columnsga `WHERE status = 'COMPLETED'` condition with `ix_flight_completed_lookup` index create. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `(aircraft_id, scheduled_departure)` столбцыga `WHERE status = 'COMPLETED'` условие с `ix_flight_completed_lookup` индекс создать. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "composite + Partial index together!",
    "hintRu": "составной + Partial index совместно!",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 499,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Mock Q10 Tayyorgarlik #9: Mock Q4 Uchun To'liq Optimizatsiya + EXPLAIN Paketi",
    "story": "Bitta sessiyada: `ix_flight_lookup` yarating, `ANALYZE flight` qiling va Mock Q4 so'rovini `EXPLAIN (ANALYZE, BUFFERS)` bilan tekshiring!",
    "taskUz": "Avval `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`, keyin `ANALYZE flight;`, va oxirida `EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, a.registration, f.scheduled_departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11';` buyruqlarini bajaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure); ANALYZE flight; EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, a.registration, f.scheduled_departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11';",
    "hint": "3 ta SQL buyrug'ini ketma-ket `;` bilan yozing va `Bitmap Index Scan on ix_flight_lookup` ni ko'ring!",
    "tags": [
      "MOCK_Q10_DRILL",
      "BITMAP_SCAN"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure); ANALYZE flight; EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, a.registration, f.scheduled_departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11';"
    ],
    "task": "Avval `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`, keyin `ANALYZE flight;`, va oxirida `EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, a.registration, f.scheduled_departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11';` buyruqlarini bajaring.",
    "explanation": "3 ta SQL buyrug'ini ketma-ket `;` bilan yozing va `Bitmap Index Scan on ix_flight_lookup` ni ko'ring!",
    "titleEn": "Mock Q10 Prep #9: Mock Q4 for full Optimizatsiya + EXPLAIN Paketi",
    "titleRu": "Mock Q10 Подготовка #9: Mock Q4 для полный Optimizatsiya + EXPLAIN Paketi",
    "taskEn": "first `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`, after `ANALYZE flight;`, and at end `EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, a.registration, f.scheduled_departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11';` command execute. 📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "сначала `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`, после `ANALYZE flight;`, и в конце `EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, a.registration, f.scheduled_departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11';` команда выполнить. 📋 **Исходные таблицы:** `flight, aircraft`",
    "hintEn": "3 ta SQL command ketma-ket `;` with write and `Bitmap Index Scan on ix_flight_lookup` inspect!",
    "hintRu": "3 ta SQL команда ketma-ket `;` с написать и `Bitmap Index Scan on ix_flight_lookup` просмотреть!",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  },
  {
    "id": 500,
    "sector": 10,
    "difficulty": "Sektor 10 • Mock Darajasi",
    "source": "Mock Q10 Prep • W5–W8 Indexes & EXPLAIN",
    "title": "Mock Q10 Yakuniy Boss #10: Rasmiy Mock Q10 Kompozit Indeks Yaratish",
    "story": "Haqiqiy 14 ballik Mock Q10 ning asosiy SQL yechimi! `flight` jadvalini Mock Q4 uchun optimallashtiruvchi kompozit indeks yarating (`aircraft_id` birinchi, `scheduled_departure` ikkinchi).",
    "taskUz": "`flight` jadvalida `(aircraft_id, scheduled_departure)` ustunlari bo'yicha `ix_flight_lookup` nomli kompozit indeks yarating (`CREATE INDEX ...`).\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);",
    "hint": "Tenglik ustuni `aircraft_id` birinchi, sana oralig'i `scheduled_departure` ikkinchi turishi kerak: `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`!",
    "tags": [
      "MOCK_Q10_FINAL",
      "BOSS"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);"
    ],
    "task": "`flight` jadvalida `(aircraft_id, scheduled_departure)` ustunlari bo'yicha `ix_flight_lookup` nomli kompozit indeks yarating (`CREATE INDEX ...`).",
    "explanation": "Tenglik ustuni `aircraft_id` birinchi, sana oralig'i `scheduled_departure` ikkinchi turishi kerak: `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`!",
    "titleEn": "Mock Q10 final Boss #10: official Mock Q10 composite index create",
    "titleRu": "Mock Q10 итоговый Boss #10: официальный Mock Q10 составной индекс создать",
    "taskEn": "`flight` table `(aircraft_id, scheduled_departure)` columns by `ix_flight_lookup` create a composite index named (`CREATE INDEX ...`). 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight` таблица `(aircraft_id, scheduled_departure)` столбцы по `ix_flight_lookup` создайте составной индекс с именем (`CREATE INDEX ...`). 📋 **Исходные таблицы:** `flight`",
    "hintEn": "equality columns `aircraft_id` first, count range `scheduled_departure` second must be kerak: `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`!",
    "hintRu": "равенство столбцы `aircraft_id` первый, посчитать диапазон `scheduled_departure` второй должно находиться kerak: `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`!",
    "difficultyEn": "Sector 10 • Hard",
    "difficultyRu": "Сектор 10 • Сложный"
  }
];
  root.QUESTIONS_S10 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
