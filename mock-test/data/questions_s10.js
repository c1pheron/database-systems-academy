/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 10 (451–500)
 * Trilingual (UZ / RU / EN) • Spoiler-Free Tasks & Explicit Sort Requirements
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
    "taskUz": "`aircraft` jadvalining (delivery_date) ustun(lar)i bo'yicha `ix_aircraft_delivery` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadvalining (delivery_date) ustun(lar)i bo'yicha `ix_aircraft_delivery` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`CREATE INDEX ix_aircraft_delivery ON aircraft (delivery_date);` yozing.",
    "titleEn": "single columns index create: aircraft(delivery_date)",
    "titleRu": "единичный столбцы индекс создать: aircraft(delivery_date)",
    "taskEn": "Create a single-column index named `ix_aircraft_delivery` on table `aircraft` covering (delivery_date).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Создайте обычный индекс с именем `ix_aircraft_delivery` на таблице `aircraft` по (delivery_date).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`employee` jadvalining (base_airport) ustun(lar)i bo'yicha `ix_employee_base` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "CREATE INDEX ix_employee_base ON employee (base_airport);",
    "hint": "`CREATE INDEX ix_employee_base ON employee (base_airport);`.",
    "tags": [
      "CREATE_INDEX",
      "EMPLOYEE"
    ],
    "solutions": [
      "CREATE INDEX ix_employee_base ON employee (base_airport);"
    ],
    "task": "`employee` jadvalining (base_airport) ustun(lar)i bo'yicha `ix_employee_base` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`CREATE INDEX ix_employee_base ON employee (base_airport);`.",
    "titleEn": "employees base for index: employee(base_airport)",
    "titleRu": "сотрудники база для индекс: employee(base_airport)",
    "taskEn": "Create a single-column index named `ix_employee_base` on table `employee` covering (base_airport).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Создайте обычный индекс с именем `ix_employee_base` на таблице `employee` по (base_airport).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadvalining (hire_date) ustun(lar)i bo'yicha `ix_employee_hire_date` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "CREATE INDEX ix_employee_hire_date ON employee (hire_date);",
    "hint": "`CREATE INDEX ix_employee_hire_date ON employee (hire_date);`.",
    "tags": [
      "CREATE_INDEX",
      "EMPLOYEE"
    ],
    "solutions": [
      "CREATE INDEX ix_employee_hire_date ON employee (hire_date);"
    ],
    "task": "`employee` jadvalining (hire_date) ustun(lar)i bo'yicha `ix_employee_hire_date` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`CREATE INDEX ix_employee_hire_date ON employee (hire_date);`.",
    "titleEn": "employees Yollanish count index: employee(hire_date)",
    "titleRu": "сотрудники Yollanish посчитать индекс: employee(hire_date)",
    "taskEn": "Create a single-column index named `ix_employee_hire_date` on table `employee` covering (hire_date).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Создайте обычный индекс с именем `ix_employee_hire_date` на таблице `employee` по (hire_date).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`passenger` jadvalining (email) ustun(lar)i bo'yicha `ix_passenger_email_uq` nomli unikal (unique) indeks yarating.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);",
    "hint": "`CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);`.",
    "tags": [
      "UNIQUE_INDEX",
      "PASSENGER"
    ],
    "solutions": [
      "CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);"
    ],
    "task": "`passenger` jadvalining (email) ustun(lar)i bo'yicha `ix_passenger_email_uq` nomli unikal (unique) indeks yarating.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "explanation": "`CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);`.",
    "titleEn": "unique index: passenger(email)",
    "titleRu": "уникальный индекс: passenger(email)",
    "taskEn": "Create a unique index named `ix_passenger_email_uq` on table `passenger` covering (email).\n\n📋 **Source Table(s):** `passenger`",
    "taskRu": "Создайте уникальный индекс с именем `ix_passenger_email_uq` на таблице `passenger` по (email).\n\n📋 **Исходные таблицы:** `passenger`",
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
    "taskUz": "`booking` jadvalining (passenger_id) ustun(lar)i bo'yicha `ix_booking_passenger` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `booking`",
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
    "task": "`booking` jadvalining (passenger_id) ustun(lar)i bo'yicha `ix_booking_passenger` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "`CREATE INDEX ix_booking_passenger ON booking (passenger_id);`.",
    "titleEn": "bookings catalogue index: booking(passenger_id)",
    "titleRu": "бронирования каталог индекс: booking(passenger_id)",
    "taskEn": "Create a single-column index named `ix_booking_passenger` on table `booking` covering (passenger_id).\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Создайте обычный индекс с именем `ix_booking_passenger` на таблице `booking` по (passenger_id).\n\n📋 **Исходные таблицы:** `booking`",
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
    "taskUz": "`ticket` jadvalining (flight_id) ustun(lar)i bo'yicha `ix_ticket_flight` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "CREATE INDEX ix_ticket_flight ON ticket (flight_id);",
    "hint": "`CREATE INDEX ix_ticket_flight ON ticket (flight_id);`.",
    "tags": [
      "FK_INDEX",
      "TICKET"
    ],
    "solutions": [
      "CREATE INDEX ix_ticket_flight ON ticket (flight_id);"
    ],
    "task": "`ticket` jadvalining (flight_id) ustun(lar)i bo'yicha `ix_ticket_flight` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`CREATE INDEX ix_ticket_flight ON ticket (flight_id);`.",
    "titleEn": "tickets flights index: ticket(flight_id)",
    "titleRu": "билеты рейсы индекс: ticket(flight_id)",
    "taskEn": "Create a single-column index named `ix_ticket_flight` on table `ticket` covering (flight_id).\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Создайте обычный индекс с именем `ix_ticket_flight` на таблице `ticket` по (flight_id).\n\n📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`ticket` jadvalining (booking_id) ustun(lar)i bo'yicha `ix_ticket_booking` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "CREATE INDEX ix_ticket_booking ON ticket (booking_id);",
    "hint": "`CREATE INDEX ix_ticket_booking ON ticket (booking_id);`.",
    "tags": [
      "FK_INDEX",
      "TICKET"
    ],
    "solutions": [
      "CREATE INDEX ix_ticket_booking ON ticket (booking_id);"
    ],
    "task": "`ticket` jadvalining (booking_id) ustun(lar)i bo'yicha `ix_ticket_booking` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`CREATE INDEX ix_ticket_booking ON ticket (booking_id);`.",
    "titleEn": "tickets bookings index: ticket(booking_id)",
    "titleRu": "билеты бронирования индекс: ticket(booking_id)",
    "taskEn": "Create a single-column index named `ix_ticket_booking` on table `ticket` covering (booking_id).\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Создайте обычный индекс с именем `ix_ticket_booking` на таблице `ticket` по (booking_id).\n\n📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`flight` jadvalining (route_id) ustun(lar)i bo'yicha `ix_flight_route` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_route ON flight (route_id);",
    "hint": "`CREATE INDEX ix_flight_route ON flight (route_id);`.",
    "tags": [
      "FK_INDEX",
      "FLIGHT"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_route ON flight (route_id);"
    ],
    "task": "`flight` jadvalining (route_id) ustun(lar)i bo'yicha `ix_flight_route` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`CREATE INDEX ix_flight_route ON flight (route_id);`.",
    "titleEn": "flights routes index: flight(route_id)",
    "titleRu": "рейсы маршруты индекс: flight(route_id)",
    "taskEn": "Create a single-column index named `ix_flight_route` on table `flight` covering (route_id).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте обычный индекс с именем `ix_flight_route` на таблице `flight` по (route_id).\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`flight` jadvalining (captain_id) ustun(lar)i bo'yicha `ix_flight_captain` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_captain ON flight (captain_id);",
    "hint": "`CREATE INDEX ix_flight_captain ON flight (captain_id);`.",
    "tags": [
      "FK_INDEX",
      "FLIGHT"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_captain ON flight (captain_id);"
    ],
    "task": "`flight` jadvalining (captain_id) ustun(lar)i bo'yicha `ix_flight_captain` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`CREATE INDEX ix_flight_captain ON flight (captain_id);`.",
    "titleEn": "flights captains index: flight(captain_id)",
    "titleRu": "рейсы капитаны индекс: flight(captain_id)",
    "taskEn": "Create a single-column index named `ix_flight_captain` on table `flight` covering (captain_id).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте обычный индекс с именем `ix_flight_captain` на таблице `flight` по (captain_id).\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`maintenance_event` jadvalining (engineer_id) ustun(lar)i bo'yicha `ix_maint_engineer` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);",
    "hint": "`CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);`.",
    "tags": [
      "FK_INDEX",
      "MAINTENANCE"
    ],
    "solutions": [
      "CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);"
    ],
    "task": "`maintenance_event` jadvalining (engineer_id) ustun(lar)i bo'yicha `ix_maint_engineer` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);`.",
    "titleEn": "maintenance engineers index: maintenance_event(engineer_id)",
    "titleRu": "техобслуживание инженеры индекс: maintenance_event(engineer_id)",
    "taskEn": "Create a single-column index named `ix_maint_engineer` on table `maintenance_event` covering (engineer_id).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Создайте обычный индекс с именем `ix_maint_engineer` на таблице `maintenance_event` по (engineer_id).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "title": "Jadval Statistikalarini Yangilash",
    "story": "Mock Q10 qadami: Indeks yaratilgandan so'ng Query Planner to'g'ri qaror qabul qilishi uchun jadval statistikasi yangilanishi shart.",
    "taskUz": "`flight` jadvali uchun PostgreSQL rejalashtiruvchisi statistikasini yangilang.\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "`flight` jadvali uchun PostgreSQL rejalashtiruvchisi statistikasini yangilang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`ANALYZE flight;` buyrug'ini bering.",
    "titleEn": "table statistics new",
    "titleRu": "таблица статистика новый",
    "taskEn": "Update PostgreSQL planner statistics for table `flight`.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Обновите статистику планировщика для таблицы `flight`.\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "Agar mavjud bo'lsa, `ix_flight_status` indeksini bazadan xavfsiz olib tashlang.\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "Agar mavjud bo'lsa, `ix_flight_status` indeksini bazadan xavfsiz olib tashlang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`DROP INDEX IF EXISTS ix_flight_status;`.",
    "titleEn": "Keraksiz index drop / remove (DROP INDEX)",
    "titleRu": "Keraksiz индекс удалить (DROP INDEX)",
    "taskEn": "Safely remove index `ix_flight_status` if it exists in the schema.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Безопасно удалите индекс `ix_flight_status`, если он существует.\n\n📋 **Исходные таблицы:** `flight`",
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
    "title": "Booking jadvali Statistikasini Yangilash",
    "story": "20,000 qatorli `booking` jadvali statistikasini yangilash.",
    "taskUz": "`booking` jadvali uchun PostgreSQL rejalashtiruvchisi statistikasini yangilang.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "ANALYZE booking;",
    "hint": "`ANALYZE booking;`.",
    "tags": [
      "ANALYZE",
      "BOOKING"
    ],
    "solutions": [
      "ANALYZE booking;"
    ],
    "task": "`booking` jadvali uchun PostgreSQL rejalashtiruvchisi statistikasini yangilang.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "`ANALYZE booking;`.",
    "titleEn": "Booking table statistics new",
    "titleRu": "Booking таблица статистика новый",
    "taskEn": "Update PostgreSQL planner statistics for table `booking`.\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Обновите статистику планировщика для таблицы `booking`.\n\n📋 **Исходные таблицы:** `booking`",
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
    "taskUz": "`airport` jadvalining (country_code) ustun(lar)i bo'yicha `ix_airport_country` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "CREATE INDEX ix_airport_country ON airport (country_code);",
    "hint": "`CREATE INDEX ix_airport_country ON airport (country_code);`.",
    "tags": [
      "CREATE_INDEX",
      "AIRPORT"
    ],
    "solutions": [
      "CREATE INDEX ix_airport_country ON airport (country_code);"
    ],
    "task": "`airport` jadvalining (country_code) ustun(lar)i bo'yicha `ix_airport_country` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `airport`",
    "explanation": "`CREATE INDEX ix_airport_country ON airport (country_code);`.",
    "titleEn": "airports countries index: airport(country_code)",
    "titleRu": "аэропорты страны индекс: airport(country_code)",
    "taskEn": "Create a single-column index named `ix_airport_country` on table `airport` covering (country_code).\n\n📋 **Source Table(s):** `airport`",
    "taskRu": "Создайте обычный индекс с именем `ix_airport_country` на таблице `airport` по (country_code).\n\n📋 **Исходные таблицы:** `airport`",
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
    "taskUz": "`route` jadvalining (origin_code, destination_code) ustun(lar)i bo'yicha `ix_route_pair_uq` nomli unikal (unique) indeks yarating.\n\n📋 **Manba Jadval(lar):** `route`",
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
    "task": "`route` jadvalining (origin_code, destination_code) ustun(lar)i bo'yicha `ix_route_pair_uq` nomli unikal (unique) indeks yarating.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`CREATE UNIQUE INDEX ix_route_pair_uq ON route (origin_code, destination_code);`.",
    "titleEn": "unique index: route(origin_code, destination_code)",
    "titleRu": "уникальный индекс: route(origin_code, destination_code)",
    "taskEn": "Create a unique index named `ix_route_pair_uq` on table `route` covering (origin_code, destination_code).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Создайте уникальный индекс с именем `ix_route_pair_uq` на таблице `route` по (origin_code, destination_code).\n\n📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`flight` jadvalining (aircraft_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_aircraft_dep` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "`flight` jadvalining (aircraft_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_aircraft_dep` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "Tenglik ustuni (`aircraft_id`) birinchi, oraliq ustuni (`scheduled_departure`) ikkinchi!",
    "titleEn": "composite index rule: equality columns first (aircraft_id, scheduled_departure)",
    "titleRu": "составной индекс правило: равенство столбцы первый (aircraft_id, scheduled_departure)",
    "taskEn": "Create a composite index named `ix_flight_aircraft_dep` on table `flight` covering (aircraft_id, scheduled_departure).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте составной индекс с именем `ix_flight_aircraft_dep` на таблице `flight` по (aircraft_id, scheduled_departure).\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`flight` jadvalining (route_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_route_dep` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);",
    "hint": "`CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);`.",
    "tags": [
      "COMPOSITE_INDEX",
      "FLIGHT"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);"
    ],
    "task": "`flight` jadvalining (route_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_route_dep` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);`.",
    "titleEn": "composite index: routes and count by (route_id, scheduled_departure)",
    "titleRu": "составной индекс: маршруты и посчитать по (route_id, scheduled_departure)",
    "taskEn": "Create a composite index named `ix_flight_route_dep` on table `flight` covering (route_id, scheduled_departure).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте составной индекс с именем `ix_flight_route_dep` на таблице `flight` по (route_id, scheduled_departure).\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`flight` jadvalining (captain_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_captain_dep` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_captain_dep ON flight (captain_id, scheduled_departure);",
    "hint": "Kapitan (`captain_id` tenglik) birinchi, `scheduled_departure` ikkinchi!",
    "tags": [
      "COMPOSITE_INDEX",
      "CAPTAIN"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_captain_dep ON flight (captain_id, scheduled_departure);"
    ],
    "task": "`flight` jadvalining (captain_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_captain_dep` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "Kapitan (`captain_id` tenglik) birinchi, `scheduled_departure` ikkinchi!",
    "titleEn": "composite index: captains and count by (captain_id, scheduled_departure)",
    "titleRu": "составной индекс: капитаны и посчитать по (captain_id, scheduled_departure)",
    "taskEn": "Create a composite index named `ix_flight_captain_dep` on table `flight` covering (captain_id, scheduled_departure).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте составной индекс с именем `ix_flight_captain_dep` на таблице `flight` по (captain_id, scheduled_departure).\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`maintenance_event` jadvalining (aircraft_id, event_date) ustun(lar)i bo'yicha `ix_maint_aircraft_date` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "CREATE INDEX ix_maint_aircraft_date ON maintenance_event (aircraft_id, event_date);",
    "hint": "`ON maintenance_event (aircraft_id, event_date)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "MAINTENANCE"
    ],
    "solutions": [
      "CREATE INDEX ix_maint_aircraft_date ON maintenance_event (aircraft_id, event_date);"
    ],
    "task": "`maintenance_event` jadvalining (aircraft_id, event_date) ustun(lar)i bo'yicha `ix_maint_aircraft_date` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`ON maintenance_event (aircraft_id, event_date)`.",
    "titleEn": "composite index: aircraft maintenance (aircraft_id, event_date)",
    "titleRu": "составной индекс: самолёты техобслуживание (aircraft_id, event_date)",
    "taskEn": "Create a composite index named `ix_maint_aircraft_date` on table `maintenance_event` covering (aircraft_id, event_date).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Создайте составной индекс с именем `ix_maint_aircraft_date` на таблице `maintenance_event` по (aircraft_id, event_date).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`maintenance_event` jadvalining (event_type, cost) ustun(lar)i bo'yicha `ix_maint_type_cost` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "CREATE INDEX ix_maint_type_cost ON maintenance_event (event_type, cost);",
    "hint": "`event_type = 'AOG'` tenglik bo'lgani uchun 1-o'rinda turadi.",
    "tags": [
      "COMPOSITE_INDEX",
      "EQUALITY_FIRST"
    ],
    "solutions": [
      "CREATE INDEX ix_maint_type_cost ON maintenance_event (event_type, cost);"
    ],
    "task": "`maintenance_event` jadvalining (event_type, cost) ustun(lar)i bo'yicha `ix_maint_type_cost` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`event_type = 'AOG'` tenglik bo'lgani uchun 1-o'rinda turadi.",
    "titleEn": "composite index: maintenance type and price (event_type, cost)",
    "titleRu": "составной индекс: техобслуживание тип и цена (event_type, cost)",
    "taskEn": "Create a composite index named `ix_maint_type_cost` on table `maintenance_event` covering (event_type, cost).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Создайте составной индекс с именем `ix_maint_type_cost` на таблице `maintenance_event` по (event_type, cost).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`employee` jadvalining (job_title, salary) ustun(lar)i bo'yicha `ix_emp_role_sal` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "CREATE INDEX ix_emp_role_sal ON employee (job_title, salary);",
    "hint": "`ON employee (job_title, salary)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "EMPLOYEE"
    ],
    "solutions": [
      "CREATE INDEX ix_emp_role_sal ON employee (job_title, salary);"
    ],
    "task": "`employee` jadvalining (job_title, salary) ustun(lar)i bo'yicha `ix_emp_role_sal` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ON employee (job_title, salary)`.",
    "titleEn": "composite index: employees job roles and salary (job_title, salary)",
    "titleRu": "составной индекс: сотрудники должности и зарплата (job_title, salary)",
    "taskEn": "Create a composite index named `ix_emp_role_sal` on table `employee` covering (job_title, salary).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Создайте составной индекс с именем `ix_emp_role_sal` на таблице `employee` по (job_title, salary).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadvalining (base_airport, job_title) ustun(lar)i bo'yicha `ix_emp_base_role` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "CREATE INDEX ix_emp_base_role ON employee (base_airport, job_title);",
    "hint": "`ON employee (base_airport, job_title)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "EMPLOYEE"
    ],
    "solutions": [
      "CREATE INDEX ix_emp_base_role ON employee (base_airport, job_title);"
    ],
    "task": "`employee` jadvalining (base_airport, job_title) ustun(lar)i bo'yicha `ix_emp_base_role` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ON employee (base_airport, job_title)`.",
    "titleEn": "composite index: base and job roles (base_airport, job_title)",
    "titleRu": "составной индекс: база и должности (base_airport, job_title)",
    "taskEn": "Create a composite index named `ix_emp_base_role` on table `employee` covering (base_airport, job_title).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Создайте составной индекс с именем `ix_emp_base_role` на таблице `employee` по (base_airport, job_title).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`aircraft` jadvalining (home_base, type_code) ustun(lar)i bo'yicha `ix_aircraft_base_type` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadvalining (home_base, type_code) ustun(lar)i bo'yicha `ix_aircraft_base_type` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`ON aircraft (home_base, type_code)`.",
    "titleEn": "composite index: fleet base and type (home_base, type_code)",
    "titleRu": "составной индекс: флот база и тип (home_base, type_code)",
    "taskEn": "Create a composite index named `ix_aircraft_base_type` on table `aircraft` covering (home_base, type_code).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Создайте составной индекс с именем `ix_aircraft_base_type` на таблице `aircraft` по (home_base, type_code).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`booking` jadvalining (channel, booked_at) ustun(lar)i bo'yicha `ix_booking_channel_date` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "CREATE INDEX ix_booking_channel_date ON booking (channel, booked_at);",
    "hint": "`ON booking (channel, booked_at)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "BOOKING"
    ],
    "solutions": [
      "CREATE INDEX ix_booking_channel_date ON booking (channel, booked_at);"
    ],
    "task": "`booking` jadvalining (channel, booked_at) ustun(lar)i bo'yicha `ix_booking_channel_date` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "`ON booking (channel, booked_at)`.",
    "titleEn": "composite index: bookings Kanali and count (channel, booked_at)",
    "titleRu": "составной индекс: бронирования Kanali и посчитать (channel, booked_at)",
    "taskEn": "Create a composite index named `ix_booking_channel_date` on table `booking` covering (channel, booked_at).\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Создайте составной индекс с именем `ix_booking_channel_date` на таблице `booking` по (channel, booked_at).\n\n📋 **Исходные таблицы:** `booking`",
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
    "taskUz": "`ticket` jadvalining (fare_class, price) ustun(lar)i bo'yicha `ix_ticket_class_price` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "CREATE INDEX ix_ticket_class_price ON ticket (fare_class, price);",
    "hint": "`ON ticket (fare_class, price)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "TICKET"
    ],
    "solutions": [
      "CREATE INDEX ix_ticket_class_price ON ticket (fare_class, price);"
    ],
    "task": "`ticket` jadvalining (fare_class, price) ustun(lar)i bo'yicha `ix_ticket_class_price` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`ON ticket (fare_class, price)`.",
    "titleEn": "composite index: tickets class and price (fare_class, price)",
    "titleRu": "составной индекс: билеты класс и цена (fare_class, price)",
    "taskEn": "Create a composite index named `ix_ticket_class_price` on table `ticket` covering (fare_class, price).\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Создайте составной индекс с именем `ix_ticket_class_price` на таблице `ticket` по (fare_class, price).\n\n📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`flight` jadvalining (scheduled_departure) ustun(lar)i bo'yicha `ix_flight_cancelled_dep` nomli qisman (partial) indeks yarating (faqat `status` qiymati 'CANCELLED' ga teng qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "`flight` jadvalining (scheduled_departure) ustun(lar)i bo'yicha `ix_flight_cancelled_dep` nomli qisman (partial) indeks yarating (faqat `status` qiymati 'CANCELLED' ga teng qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`CREATE INDEX ... ON flight (scheduled_departure) WHERE status = 'CANCELLED';`.",
    "titleEn": "partial index (Partial Index): only CANCELLED flights!",
    "titleRu": "частичный индекс (Partial Index): только CANCELLED рейсы!",
    "taskEn": "Create a partial index named `ix_flight_cancelled_dep` on table `flight` covering (scheduled_departure) covering only rows where `status` equals 'CANCELLED'.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте частичный индекс с именем `ix_flight_cancelled_dep` на таблице `flight` по (scheduled_departure) только для строк, где `status` равно 'CANCELLED'.\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`ticket` jadvalining (flight_id) ustun(lar)i bo'yicha `ix_ticket_unchecked` nomli qisman (partial) indeks yarating (faqat `seat_no` qiymati ko'rsatilmagan (bo'sh) qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "CREATE INDEX ix_ticket_unchecked ON ticket (flight_id) WHERE seat_no IS NULL;",
    "hint": "`WHERE seat_no IS NULL`.",
    "tags": [
      "PARTIAL_INDEX",
      "TICKET"
    ],
    "solutions": [
      "CREATE INDEX ix_ticket_unchecked ON ticket (flight_id) WHERE seat_no IS NULL;"
    ],
    "task": "`ticket` jadvalining (flight_id) ustun(lar)i bo'yicha `ix_ticket_unchecked` nomli qisman (partial) indeks yarating (faqat `seat_no` qiymati ko'rsatilmagan (bo'sh) qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`WHERE seat_no IS NULL`.",
    "titleEn": "partial index: only unregistered tickets (seat_no IS NULL)",
    "titleRu": "частичный индекс: только незарегистрированных билеты (seat_no IS NULL)",
    "taskEn": "Create a partial index named `ix_ticket_unchecked` on table `ticket` covering (flight_id) covering only rows where `seat_no` is empty (no value recorded).\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Создайте частичный индекс с именем `ix_ticket_unchecked` на таблице `ticket` по (flight_id) только для строк, где `seat_no` не заполнено (пустое значение).\n\n📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`maintenance_event` jadvalining (event_date) ustun(lar)i bo'yicha `ix_maint_contractor` nomli qisman (partial) indeks yarating (faqat `engineer_id` qiymati ko'rsatilmagan (bo'sh) qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "CREATE INDEX ix_maint_contractor ON maintenance_event (event_date) WHERE engineer_id IS NULL;",
    "hint": "`WHERE engineer_id IS NULL`.",
    "tags": [
      "PARTIAL_INDEX",
      "MAINTENANCE"
    ],
    "solutions": [
      "CREATE INDEX ix_maint_contractor ON maintenance_event (event_date) WHERE engineer_id IS NULL;"
    ],
    "task": "`maintenance_event` jadvalining (event_date) ustun(lar)i bo'yicha `ix_maint_contractor` nomli qisman (partial) indeks yarating (faqat `engineer_id` qiymati ko'rsatilmagan (bo'sh) qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`WHERE engineer_id IS NULL`.",
    "titleEn": "partial index: only contractor maintenance (engineer_id IS NULL)",
    "titleRu": "частичный индекс: только подрядчик техобслуживание (engineer_id IS NULL)",
    "taskEn": "Create a partial index named `ix_maint_contractor` on table `maintenance_event` covering (event_date) covering only rows where `engineer_id` is empty (no value recorded).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Создайте частичный индекс с именем `ix_maint_contractor` на таблице `maintenance_event` по (event_date) только для строк, где `engineer_id` не заполнено (пустое значение).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "title": "Qisman Indeks: Bonus Olmaydigan Xodimlar",
    "story": "Bonus sxemasidan tashqaridagi xodimlar uchun qisman indeks.",
    "taskUz": "`employee` jadvalining (salary) ustun(lar)i bo'yicha `ix_emp_no_bonus` nomli qisman (partial) indeks yarating (faqat `bonus` qiymati ko'rsatilmagan (bo'sh) qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "CREATE INDEX ix_emp_no_bonus ON employee (salary) WHERE bonus IS NULL;",
    "hint": "`WHERE bonus IS NULL`.",
    "tags": [
      "PARTIAL_INDEX",
      "EMPLOYEE"
    ],
    "solutions": [
      "CREATE INDEX ix_emp_no_bonus ON employee (salary) WHERE bonus IS NULL;"
    ],
    "task": "`employee` jadvalining (salary) ustun(lar)i bo'yicha `ix_emp_no_bonus` nomli qisman (partial) indeks yarating (faqat `bonus` qiymati ko'rsatilmagan (bo'sh) qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE bonus IS NULL`.",
    "titleEn": "partial index: Bonus without employees",
    "titleRu": "частичный индекс: Bonus не получающие сотрудники",
    "taskEn": "Create a partial index named `ix_emp_no_bonus` on table `employee` covering (salary) covering only rows where `bonus` is empty (no value recorded).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Создайте частичный индекс с именем `ix_emp_no_bonus` на таблице `employee` по (salary) только для строк, где `bonus` не заполнено (пустое значение).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`aircraft` jadvalining (delivery_date) ustun(lar)i bo'yicha `ix_aircraft_stored` nomli qisman (partial) indeks yarating (faqat `home_base` qiymati ko'rsatilmagan (bo'sh) qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "CREATE INDEX ix_aircraft_stored ON aircraft (delivery_date) WHERE home_base IS NULL;",
    "hint": "`WHERE home_base IS NULL`.",
    "tags": [
      "PARTIAL_INDEX",
      "AIRCRAFT"
    ],
    "solutions": [
      "CREATE INDEX ix_aircraft_stored ON aircraft (delivery_date) WHERE home_base IS NULL;"
    ],
    "task": "`aircraft` jadvalining (delivery_date) ustun(lar)i bo'yicha `ix_aircraft_stored` nomli qisman (partial) indeks yarating (faqat `home_base` qiymati ko'rsatilmagan (bo'sh) qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`WHERE home_base IS NULL`.",
    "titleEn": "partial index: Saqlashdagi aircraft (home_base IS NULL)",
    "titleRu": "частичный индекс: Saqlashdagi самолёты (home_base IS NULL)",
    "taskEn": "Create a partial index named `ix_aircraft_stored` on table `aircraft` covering (delivery_date) covering only rows where `home_base` is empty (no value recorded).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Создайте частичный индекс с именем `ix_aircraft_stored` на таблице `aircraft` по (delivery_date) только для строк, где `home_base` не заполнено (пустое значение).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`passenger` jadvalining (country_code, frequent_flyer_tier) ustun(lar)i bo'yicha `ix_pax_country_tier` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "CREATE INDEX ix_pax_country_tier ON passenger (country_code, frequent_flyer_tier);",
    "hint": "`ON passenger (country_code, frequent_flyer_tier)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "PASSENGER"
    ],
    "solutions": [
      "CREATE INDEX ix_pax_country_tier ON passenger (country_code, frequent_flyer_tier);"
    ],
    "task": "`passenger` jadvalining (country_code, frequent_flyer_tier) ustun(lar)i bo'yicha `ix_pax_country_tier` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "explanation": "`ON passenger (country_code, frequent_flyer_tier)`.",
    "titleEn": "composite index: passengers countries and Loyalty (country_code, frequent_flyer_tier)",
    "titleRu": "составной индекс: пассажиры страны и Loyalty (country_code, frequent_flyer_tier)",
    "taskEn": "Create a composite index named `ix_pax_country_tier` on table `passenger` covering (country_code, frequent_flyer_tier).\n\n📋 **Source Table(s):** `passenger`",
    "taskRu": "Создайте составной индекс с именем `ix_pax_country_tier` на таблице `passenger` по (country_code, frequent_flyer_tier).\n\n📋 **Исходные таблицы:** `passenger`",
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
    "taskUz": "`crew_assignment` jadvalining (emp_id, flight_id) ustun(lar)i bo'yicha `ix_crew_emp_flight` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `crew_assignment`",
    "expectedSql": "CREATE INDEX ix_crew_emp_flight ON crew_assignment (emp_id, flight_id);",
    "hint": "`PK (flight_id, emp_id)` `emp_id` bo'yicha qidirishga yordam bermaydi, shuning uchun `(emp_id, flight_id)` kerak!",
    "tags": [
      "COMPOSITE_INDEX",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "CREATE INDEX ix_crew_emp_flight ON crew_assignment (emp_id, flight_id);"
    ],
    "task": "`crew_assignment` jadvalining (emp_id, flight_id) ustun(lar)i bo'yicha `ix_crew_emp_flight` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `crew_assignment`",
    "explanation": "`PK (flight_id, emp_id)` `emp_id` bo'yicha qidirishga yordam bermaydi, shuning uchun `(emp_id, flight_id)` kerak!",
    "titleEn": "composite index: crew assigned (emp_id, flight_id)",
    "titleRu": "составной индекс: экипаж назначен (emp_id, flight_id)",
    "taskEn": "Create a composite index named `ix_crew_emp_flight` on table `crew_assignment` covering (emp_id, flight_id).\n\n📋 **Source Table(s):** `crew_assignment`",
    "taskRu": "Создайте составной индекс с именем `ix_crew_emp_flight` на таблице `crew_assignment` по (emp_id, flight_id).\n\n📋 **Исходные таблицы:** `crew_assignment`",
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
    "taskUz": "`route` jadvalining (origin_code) ustun(lar)i bo'yicha `ix_route_domestic` nomli qisman (partial) indeks yarating (faqat `is_international` qiymati FALSE ga teng qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "CREATE INDEX ix_route_domestic ON route (origin_code) WHERE is_international = FALSE;",
    "hint": "`WHERE is_international = FALSE`.",
    "tags": [
      "PARTIAL_INDEX",
      "ROUTE"
    ],
    "solutions": [
      "CREATE INDEX ix_route_domestic ON route (origin_code) WHERE is_international = FALSE;"
    ],
    "task": "`route` jadvalining (origin_code) ustun(lar)i bo'yicha `ix_route_domestic` nomli qisman (partial) indeks yarating (faqat `is_international` qiymati FALSE ga teng qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`WHERE is_international = FALSE`.",
    "titleEn": "partial index: only inner routes (is_international = FALSE)",
    "titleRu": "частичный индекс: только внутренний маршруты (is_international = FALSE)",
    "taskEn": "Create a partial index named `ix_route_domestic` on table `route` covering (origin_code) covering only rows where `is_international` equals FALSE.\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Создайте частичный индекс с именем `ix_route_domestic` на таблице `route` по (origin_code) только для строк, где `is_international` равно FALSE.\n\n📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`booking` jadvalining (status, booked_at) ustun(lar)i bo'yicha `ix_booking_status_date` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "CREATE INDEX ix_booking_status_date ON booking (status, booked_at);",
    "hint": "`ON booking (status, booked_at)`.",
    "tags": [
      "COMPOSITE_INDEX",
      "BOOKING"
    ],
    "solutions": [
      "CREATE INDEX ix_booking_status_date ON booking (status, booked_at);"
    ],
    "task": "`booking` jadvalining (status, booked_at) ustun(lar)i bo'yicha `ix_booking_status_date` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "`ON booking (status, booked_at)`.",
    "titleEn": "composite index: bookings Statusi and time (status, booked_at)",
    "titleRu": "составной индекс: бронирования Statusi и время (status, booked_at)",
    "taskEn": "Create a composite index named `ix_booking_status_date` on table `booking` covering (status, booked_at).\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Создайте составной индекс с именем `ix_booking_status_date` на таблице `booking` по (status, booked_at).\n\n📋 **Исходные таблицы:** `booking`",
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
    "taskUz": "`ticket` jadvalining (flight_id) ustun(lar)i bo'yicha `ix_ticket_high_value` nomli qisman (partial) indeks yarating (faqat `price` qiymati 1000 dan katta yoki teng qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "CREATE INDEX ix_ticket_high_value ON ticket (flight_id) WHERE price >= 1000;",
    "hint": "`WHERE price >= 1000`.",
    "tags": [
      "PARTIAL_INDEX",
      "TICKET"
    ],
    "solutions": [
      "CREATE INDEX ix_ticket_high_value ON ticket (flight_id) WHERE price >= 1000;"
    ],
    "task": "`ticket` jadvalining (flight_id) ustun(lar)i bo'yicha `ix_ticket_high_value` nomli qisman (partial) indeks yarating (faqat `price` qiymati 1000 dan katta yoki teng qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`WHERE price >= 1000`.",
    "titleEn": "partial index: 1000+ expensive tickets (price >= 1000)",
    "titleRu": "частичный индекс: 1000+ дорогой билеты (price >= 1000)",
    "taskEn": "Create a partial index named `ix_ticket_high_value` on table `ticket` covering (flight_id) covering only rows where `price` is greater than or equal to 1000.\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Создайте частичный индекс с именем `ix_ticket_high_value` на таблице `ticket` по (flight_id) только для строк, где `price` больше или равно 1000.\n\n📋 **Исходные таблицы:** `ticket`",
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
    "title": "Asosi: Mock Q1 So'rovi Rejasini Ko'rish",
    "story": "Mock Q10 da so'rovni real bajarmasdan rejasini ko'rish uchun `EXPLAIN` ishlatiladi.",
    "taskUz": "`aircraft` jadvalidan `registration`, `delivery_date` ustunlarini (`delivery_date` qiymati `'2018-01-01'` dan katta yoki teng shartida) olish so'rovining taxminiy bajarilish rejasini tekshiring. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadvalidan `registration`, `delivery_date` ustunlarini (`delivery_date` qiymati `'2018-01-01'` dan katta yoki teng shartida) olish so'rovining taxminiy bajarilish rejasini tekshiring. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "So'rov boshiga `EXPLAIN` qo'ying.",
    "titleEn": "basics: Mock Q1 query Rejasini inspect",
    "titleRu": "основы: Mock Q1 запрос Rejasini просмотреть",
    "taskEn": "Inspect the estimated query execution plan for querying `registration`, `delivery_date` from `aircraft` where `delivery_date` is greater than or equal to `'2018-01-01'`. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Проверьте оценочный план выполнения для запроса, выбирающего `registration`, `delivery_date` из `aircraft` при условии `delivery_date` больше или равно `'2018-01-01'`. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "title": "Haqiqiy Bajarilish Vaqti va Qatorlarni Tekshirish",
    "story": "`EXPLAIN ANALYZE` so'rovni haqiqatda ishga tushirib, taxminiy va haqiqiy (`actual rows`) qiymatlarni ko'rsatadi.",
    "taskUz": "`employee` jadvalidan `last_name`, `salary` ustunlarini (`salary` qiymati 75000 dan katta shartida) olish so'rovining haqiqiy bajarilish rejasi va vaqtini tekshiring. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "EXPLAIN ANALYZE SELECT last_name, salary FROM employee WHERE salary > 75000 ORDER BY salary DESC;",
    "hint": "`EXPLAIN ANALYZE SELECT ...`.",
    "tags": [
      "EXPLAIN_ANALYZE",
      "MOCK_Q10"
    ],
    "solutions": [
      "EXPLAIN ANALYZE SELECT last_name, salary FROM employee WHERE salary > 75000 ORDER BY salary DESC;"
    ],
    "task": "`employee` jadvalidan `last_name`, `salary` ustunlarini (`salary` qiymati 75000 dan katta shartida) olish so'rovining haqiqiy bajarilish rejasi va vaqtini tekshiring. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`EXPLAIN ANALYZE SELECT ...`.",
    "titleEn": "actual Bajarilish time and rows check",
    "titleRu": "фактический Bajarilish время и строки проверить",
    "taskEn": "Inspect the actual execution plan and timing for querying `last_name`, `salary` from `employee` where `salary` is greater than 75000. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Проверьте фактический план выполнения и время для запроса, выбирающего `last_name`, `salary` из `employee` при условии `salary` больше 75000. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Xotira Bloklarini (Buffers) O'lchash",
    "story": "Mock Q10 ning eng asosiy vositasi: `BUFFERS` opsiyasi `shared hit` va `read` bloklar sonini (I/O narxini) ko'rsatadi!",
    "taskUz": "`flight` jadvalidan `flight_no`, `scheduled_departure` ustunlarini (`aircraft_id` qiymati 28 ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati DATE '2025-04-11'; dan kichik shartida) olish so'rovining haqiqiy bajarilish rejasi, vaqti va bufer kesh statistikasini tekshiring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "EXPLAIN (ANALYZE, BUFFERS) SELECT flight_no, scheduled_departure FROM flight WHERE aircraft_id = 28 AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11';",
    "hint": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...` sintaksisidan foydalaning.",
    "tags": [
      "EXPLAIN_BUFFERS",
      "MOCK_Q10"
    ],
    "solutions": [
      "EXPLAIN (ANALYZE, BUFFERS) SELECT flight_no, scheduled_departure FROM flight WHERE aircraft_id = 28 AND scheduled_departure >= DATE '2025-04-01' AND scheduled_departure < DATE '2025-04-11';"
    ],
    "task": "`flight` jadvalidan `flight_no`, `scheduled_departure` ustunlarini (`aircraft_id` qiymati 28 ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati DATE '2025-04-11'; dan kichik shartida) olish so'rovining haqiqiy bajarilish rejasi, vaqti va bufer kesh statistikasini tekshiring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...` sintaksisidan foydalaning.",
    "titleEn": "Xotira Bloklarini (Buffers) O'lchash",
    "titleRu": "Xotira Bloklarini (Buffers) O'lchash",
    "taskEn": "Inspect the actual execution plan, runtime, and buffer usage for querying `flight_no`, `scheduled_departure` from `flight` where `aircraft_id` equals 28; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than DATE '2025-04-11';.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Проверьте фактический план выполнения, время и статистику буферов для запроса, выбирающего `flight_no`, `scheduled_departure` из `flight` при условии `aircraft_id` равно 28; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше DATE '2025-04-11';.\n\n📋 **Исходные таблицы:** `flight`",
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
    "title": "Ta'mir Xarajatlari Bo'yicha So'rov Rejasi",
    "story": "`maintenance_event` da `event_type = 'AOG' AND cost > 55000` so'rovini `EXPLAIN (ANALYZE, BUFFERS)` bilan tekshiring.",
    "taskUz": "`maintenance_event` jadvalidan `event_id`, `aircraft_id`, `cost` ustunlarini (`event_type` qiymati 'AOG' ga teng; `cost` qiymati 55000; dan katta shartida) olish so'rovining haqiqiy bajarilish rejasi, vaqti va bufer kesh statistikasini tekshiring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "EXPLAIN (ANALYZE, BUFFERS) SELECT event_id, aircraft_id, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > 55000;",
    "hint": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...`.",
    "tags": [
      "EXPLAIN_BUFFERS",
      "MAINTENANCE"
    ],
    "solutions": [
      "EXPLAIN (ANALYZE, BUFFERS) SELECT event_id, aircraft_id, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > 55000;"
    ],
    "task": "`maintenance_event` jadvalidan `event_id`, `aircraft_id`, `cost` ustunlarini (`event_type` qiymati 'AOG' ga teng; `cost` qiymati 55000; dan katta shartida) olish so'rovining haqiqiy bajarilish rejasi, vaqti va bufer kesh statistikasini tekshiring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...`.",
    "titleEn": "maintenance cost by query Rejasi",
    "titleRu": "техобслуживание расходы по запрос Rejasi",
    "taskEn": "Inspect the actual execution plan, runtime, and buffer usage for querying `event_id`, `aircraft_id`, `cost` from `maintenance_event` where `event_type` equals 'AOG'; `cost` is greater than 55000;.\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Проверьте фактический план выполнения, время и статистику буферов для запроса, выбирающего `event_id`, `aircraft_id`, `cost` из `maintenance_event` при условии `event_type` равно 'AOG'; `cost` больше 55000;.\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "title": "Low-Selectivity Anti-Pattern: on status = 'COMPLETED'",
    "story": "Mock Q10 (d) qismi: 8900 parvozdan 8508 tasi (`96%`) `'COMPLETED'`. Indeks bo'lsa ham Postgres uni ignor qilib `Seq Scan` tanlaydi!",
    "taskUz": "`flight` jadvalidan `flight_no` ustunlarini (`status` qiymati 'COMPLETED'; ga teng shartida) olish so'rovining haqiqiy bajarilish rejasi va vaqtini tekshiring.\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "`flight` jadvalidan `flight_no` ustunlarini (`status` qiymati 'COMPLETED'; ga teng shartida) olish so'rovining haqiqiy bajarilish rejasi va vaqtini tekshiring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';`.",
    "titleEn": "Low-Selectivity Anti-Pattern: on status = 'COMPLETED'",
    "titleRu": "Low-Selectivity Anti-Pattern: on status = 'COMPLETED'",
    "taskEn": "Inspect the actual execution plan and timing for querying `flight_no` from `flight` where `status` equals 'COMPLETED';.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Проверьте фактический план выполнения и время для запроса, выбирающего `flight_no` из `flight` при условии `status` равно 'COMPLETED';.\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`flight` jadvalining (scheduled_departure) ustun(lar)i bo'yicha `ix_flight_dep_date` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);",
    "hint": "`CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);`.",
    "tags": [
      "MOCK_Q10_DRILL",
      "MOCK_Q9_OPT"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);"
    ],
    "task": "`flight` jadvalining (scheduled_departure) ustun(lar)i bo'yicha `ix_flight_dep_date` nomli  indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);`.",
    "titleEn": "Mock Q10 Prep #1: Mock Q9 for composite index",
    "titleRu": "Mock Q10 Подготовка #1: Mock Q9 для составной индекс",
    "taskEn": "Create a single-column index named `ix_flight_dep_date` on table `flight` covering (scheduled_departure).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте обычный индекс с именем `ix_flight_dep_date` на таблице `flight` по (scheduled_departure).\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`flight` jadvalining (scheduled_departure, route_id, aircraft_id) ustun(lar)i bo'yicha `ix_flight_q9_cover` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_q9_cover ON flight (scheduled_departure, route_id, aircraft_id);",
    "hint": "`ON flight (scheduled_departure, route_id, aircraft_id)`.",
    "tags": [
      "MOCK_Q10_DRILL",
      "COVERING"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_q9_cover ON flight (scheduled_departure, route_id, aircraft_id);"
    ],
    "task": "`flight` jadvalining (scheduled_departure, route_id, aircraft_id) ustun(lar)i bo'yicha `ix_flight_q9_cover` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`ON flight (scheduled_departure, route_id, aircraft_id)`.",
    "titleEn": "Mock Q10 Prep #2: Mock Q9 for partial composite index",
    "titleRu": "Mock Q10 Подготовка #2: Mock Q9 для частичный составной индекс",
    "taskEn": "Create a composite index named `ix_flight_q9_cover` on table `flight` covering (scheduled_departure, route_id, aircraft_id).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте составной индекс с именем `ix_flight_q9_cover` на таблице `flight` по (scheduled_departure, route_id, aircraft_id).\n\n📋 **Исходные таблицы:** `flight`",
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
    "title": "Mock Q10 Tayyorgarlik #3: Indeks + Zanjiri",
    "story": "Indeks yaratish va statistikani yangilashni bitta skriptda ketma-ket bajaring (`;` bilan ajratib).",
    "taskUz": "`flight` jadvalida `aircraft_id` va `scheduled_departure` ustunlari bo'yicha `ix_flight_lookup` nomli kompozit indeks yarating, so'ng `flight` jadvalining rejalashtiruvchi statistikasini yangilang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure); ANALYZE flight;",
    "hint": "Ikkita SQL buyrug'ini `;` bilan ajratib yozing.",
    "tags": [
      "MOCK_Q10_DRILL",
      "ANALYZE"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure); ANALYZE flight;"
    ],
    "task": "`flight` jadvalida `aircraft_id` va `scheduled_departure` ustunlari bo'yicha `ix_flight_lookup` nomli kompozit indeks yarating, so'ng `flight` jadvalining rejalashtiruvchi statistikasini yangilang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "Ikkita SQL buyrug'ini `;` bilan ajratib yozing.",
    "titleEn": "Mock Q10 Prep #3: index + chain",
    "titleRu": "Mock Q10 Подготовка #3: индекс + цепочка",
    "taskEn": "On `flight`, create a composite index `ix_flight_lookup` on `aircraft_id` and `scheduled_departure`, then refresh planner table statistics for `flight`.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "На таблице `flight` создайте составной индекс `ix_flight_lookup` по `(aircraft_id, scheduled_departure)`, затем обновите статистику планировщика для `flight`.\n\n📋 **Исходные таблицы:** `flight`",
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
    "title": "Mock Q10 Tayyorgarlik #4: Mock Q4 To'liq So'rovida",
    "story": "Endi to'liq 6-jadvalli Mock Q4 so'rovini `EXPLAIN (ANALYZE, BUFFERS)` bilan tekshiring!",
    "taskUz": "`flight, route, airport, aircraft, aircraft_type, employee` jadvalidan `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, to'liq ism (`ism familiya`) (`captain`), davomiyligi butun daqiqalarda (`block_minutes`) ustunlarini (`registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik shartida) olish so'rovining haqiqiy bajarilish rejasi, vaqti va bufer kesh statistikasini tekshiring. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "Mock Q4 so'rovi boshiga `EXPLAIN (ANALYZE, BUFFERS)` yozing.",
    "tags": [
      "MOCK_Q10_DRILL",
      "EXPLAIN_BUFFERS"
    ],
    "solutions": [
      "EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight, route, airport, aircraft, aircraft_type, employee` jadvalidan `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 35 minutes oldingi vaqt `'HH24:MI'` formatida (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, to'liq ism (`ism familiya`) (`captain`), davomiyligi butun daqiqalarda (`block_minutes`) ustunlarini (`registration` qiymati 'G-SKEB' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik shartida) olish so'rovining haqiqiy bajarilish rejasi, vaqti va bufer kesh statistikasini tekshiring. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "explanation": "Mock Q4 so'rovi boshiga `EXPLAIN (ANALYZE, BUFFERS)` yozing.",
    "titleEn": "Mock Q10 Prep #4: Mock Q4 full query",
    "titleRu": "Mock Q10 Подготовка #4: Mock Q4 полный запрос",
    "taskEn": "Inspect the actual execution plan, runtime, and buffer usage for querying `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 35 minutes formatted as `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, full name (`first_name last_name`) (`captain`), duration in whole minutes (`block_minutes`) from `flight, route, airport, aircraft, aircraft_type, employee` where `registration` equals 'G-SKEB'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "taskRu": "Проверьте фактический план выполнения, время и статистику буферов для запроса, выбирающего `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 35 minutes в формате `'HH24:MI'` (`check_in_closes`), `city` (`origin_city`), `city` (`destination_city`), `model`, полное имя (`Имя Фамилия`) (`captain`), длительность в целых минутах (`block_minutes`) из `flight, route, airport, aircraft, aircraft_type, employee` при условии `registration` равно 'G-SKEB'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, airport, aircraft, aircraft_type, employee`",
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
    "title": "Mock Q10 Tayyorgarlik #5: Mock Q9 To'liq So'rovida",
    "story": "Endi Mock Q9 so'rovining rejasini `EXPLAIN (ANALYZE, BUFFERS)` orqali tahlil qilamiz.",
    "taskUz": "`flight, route, aircraft` jadvalidan `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`) ustunlarini (`status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik shartida) olish so'rovining haqiqiy bajarilish rejasi, vaqti va bufer kesh statistikasini tekshiring. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id",
    "hint": "Mock Q9 boshiga `EXPLAIN (ANALYZE, BUFFERS)` qo'shing.",
    "tags": [
      "MOCK_Q10_DRILL",
      "EXPLAIN_BUFFERS"
    ],
    "solutions": [
      "EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code, a.registration, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_group, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, LEAD(f.scheduled_departure) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS next_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01' ORDER BY r.destination_code, f.scheduled_departure, f.flight_id"
    ],
    "task": "`flight, route, aircraft` jadvalidan `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_group`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida reytingi (teng qiymatlarda bo'sh o'rin bilan) (`delay_rank`), har bir `destination_code` kesimida keyingi qatorning `scheduled_departure` qiymati (`next_departure`) ustunlarini (`status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik shartida) olish so'rovining haqiqiy bajarilish rejasi, vaqti va bufer kesh statistikasini tekshiring. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish, teng bo'lsa `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "explanation": "Mock Q9 boshiga `EXPLAIN (ANALYZE, BUFFERS)` qo'shing.",
    "titleEn": "Mock Q10 Prep #5: Mock Q9 full query",
    "titleRu": "Mock Q10 Подготовка #5: Mock Q9 полный запрос",
    "taskEn": "Inspect the actual execution plan, runtime, and buffer usage for querying `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_group`), row-by-row running total per `destination_code` (`running_delay`), ranking per `destination_code` (with gaps on ties) (`delay_rank`), next row's `scheduled_departure` per `destination_code` (`next_departure`) from `flight, route, aircraft` where `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`. Sort results by `destination_code` (ascending), then `scheduled_departure` (ascending), then `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Проверьте фактический план выполнения, время и статистику буферов для запроса, выбирающего `flight_no`, `scheduled_departure`, `origin_code`, `destination_code`, `registration`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_group`), построчный накопительный итог в группе `destination_code` (`running_delay`), рейтинг в группе `destination_code` (с пропусками при равенстве) (`delay_rank`), следующее значение (`scheduled_departure`) в группе `destination_code` (`next_departure`) из `flight, route, aircraft` при условии `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`. Отсортируйте результат по `destination_code` (по возрастанию), затем по `scheduled_departure` (по возрастанию), затем по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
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
    "taskUz": "`aircraft` jadvalining (registration) ustun(lar)i bo'yicha `ix_aircraft_reg_uq` nomli unikal (unique) indeks yarating.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);",
    "hint": "`CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);`.",
    "tags": [
      "MOCK_Q10_DRILL",
      "UNIQUE_INDEX"
    ],
    "solutions": [
      "CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);"
    ],
    "task": "`aircraft` jadvalining (registration) ustun(lar)i bo'yicha `ix_aircraft_reg_uq` nomli unikal (unique) indeks yarating.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);`.",
    "titleEn": "Mock Q10 Prep #6: registration Qidiruvi for index (aircraft.registration)",
    "titleRu": "Mock Q10 Подготовка #6: регистрация Qidiruvi для индекс (aircraft.registration)",
    "taskEn": "Create a unique index named `ix_aircraft_reg_uq` on table `aircraft` covering (registration).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Создайте уникальный индекс с именем `ix_aircraft_reg_uq` на таблице `aircraft` по (registration).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`flight` jadvalining `status` ustuniga `ix_flight_status` nomli indeks yarating, so'ng jadval statistikasini yangilang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;",
    "hint": "`CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;`.",
    "tags": [
      "MOCK_Q10_DRILL",
      "ANTI_PATTERN"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;"
    ],
    "task": "`flight` jadvalining `status` ustuniga `ix_flight_status` nomli indeks yarating, so'ng jadval statistikasini yangilang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;`.",
    "titleEn": "Mock Q10 Prep #7: Foydalanilmaydigan index create and drop / remove Sikli",
    "titleRu": "Mock Q10 Подготовка #7: Foydalanilmaydigan индекс создать и удалить Sikli",
    "taskEn": "Create a single-column index `ix_flight_status` on `flight(status)`, then refresh statistics for `flight`.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте индекс `ix_flight_status` на `flight(status)`, затем обновите статистику таблицы `flight`.\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`flight` jadvalining (aircraft_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_completed_lookup` nomli qisman (partial) indeks yarating (faqat `status` qiymati 'COMPLETED' ga teng qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_completed_lookup ON flight (aircraft_id, scheduled_departure) WHERE status = 'COMPLETED';",
    "hint": "Kompozit + Partial index birgalikda!",
    "tags": [
      "MOCK_Q10_DRILL",
      "PARTIAL_COMPOSITE"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_completed_lookup ON flight (aircraft_id, scheduled_departure) WHERE status = 'COMPLETED';"
    ],
    "task": "`flight` jadvalining (aircraft_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_completed_lookup` nomli qisman (partial) indeks yarating (faqat `status` qiymati 'COMPLETED' ga teng qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "Kompozit + Partial index birgalikda!",
    "titleEn": "Mock Q10 Prep #8: partial composite index (COMPLETED + aircraft_id + scheduled_departure)",
    "titleRu": "Mock Q10 Подготовка #8: частичный составной индекс (COMPLETED + aircraft_id + scheduled_departure)",
    "taskEn": "Create a partial index named `ix_flight_completed_lookup` on table `flight` covering (aircraft_id, scheduled_departure) covering only rows where `status` equals 'COMPLETED'.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте частичный индекс с именем `ix_flight_completed_lookup` на таблице `flight` по (aircraft_id, scheduled_departure) только для строк, где `status` равно 'COMPLETED'.\n\n📋 **Исходные таблицы:** `flight`",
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
    "title": "Mock Q10 Tayyorgarlik #9: Mock Q4 Uchun To'liq Optimizatsiya + Paketi",
    "story": "Bitta sessiyada: `ix_flight_lookup` yarating, `ANALYZE flight` qiling va Mock Q4 so'rovini `EXPLAIN (ANALYZE, BUFFERS)` bilan tekshiring!",
    "taskUz": "1) `flight` jadvalida (`aircraft_id`, `scheduled_departure`) bo'yicha `ix_flight_lookup` kompozit indeksini yarating, 2) `flight` statistikasini yangilang, 3) `'G-SKEB'` samolyotining `2025-04-01`..`2025-04-10` oralig'idagi `COMPLETED` reyslarini (`flight_no`, `registration`, `scheduled_departure`) olish so'rovining haqiqiy bajarilish rejasi, vaqti va bufer kesh statistikasini tekshiring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure); ANALYZE flight; EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, a.registration, f.scheduled_departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11';",
    "hint": "3 ta SQL buyrug'ini ketma-ket `;` bilan yozing va `Bitmap Index Scan on ix_flight_lookup` ni ko'ring!",
    "tags": [
      "MOCK_Q10_DRILL",
      "BITMAP_SCAN"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure); ANALYZE flight; EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, a.registration, f.scheduled_departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11';"
    ],
    "task": "1) `flight` jadvalida (`aircraft_id`, `scheduled_departure`) bo'yicha `ix_flight_lookup` kompozit indeksini yarating, 2) `flight` statistikasini yangilang, 3) `'G-SKEB'` samolyotining `2025-04-01`..`2025-04-10` oralig'idagi `COMPLETED` reyslarini (`flight_no`, `registration`, `scheduled_departure`) olish so'rovining haqiqiy bajarilish rejasi, vaqti va bufer kesh statistikasini tekshiring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "explanation": "3 ta SQL buyrug'ini ketma-ket `;` bilan yozing va `Bitmap Index Scan on ix_flight_lookup` ni ko'ring!",
    "titleEn": "Mock Q10 Prep #9: Mock Q4 for full Optimizatsiya + Paketi",
    "titleRu": "Mock Q10 Подготовка #9: Mock Q4 для полный Optimizatsiya + Paketi",
    "taskEn": "1) Create composite index `ix_flight_lookup` on `flight` (`aircraft_id`, `scheduled_departure`), 2) update statistics for `flight`, and 3) inspect the actual execution plan with timing and buffer hits for `COMPLETED` flights of `'G-SKEB'` scheduled between `2025-04-01` and `2025-04-10` showing `flight_no`, `registration`, and `scheduled_departure`.\n\n📋 **Source Table(s):** `flight, aircraft`",
    "taskRu": "1) Создайте составной индекс `ix_flight_lookup` на `flight(aircraft_id, scheduled_departure)`, 2) обновите статистику `flight`, 3) проверьте фактический план выполнения (с временем и буферами) для завершённых (`COMPLETED`) рейсов борта `'G-SKEB'` за период `2025-04-01`..`2025-04-10` (`flight_no`, `registration`, `scheduled_departure`).\n\n📋 **Исходные таблицы:** `flight, aircraft`",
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
    "taskUz": "`flight` jadvalining (aircraft_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_lookup` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);",
    "hint": "Tenglik ustuni `aircraft_id` birinchi, sana oralig'i `scheduled_departure` ikkinchi turishi kerak: `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`!",
    "tags": [
      "MOCK_Q10_FINAL",
      "BOSS"
    ],
    "solutions": [
      "CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);"
    ],
    "task": "`flight` jadvalining (aircraft_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_lookup` nomli kompozit indeks yarating.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "Tenglik ustuni `aircraft_id` birinchi, sana oralig'i `scheduled_departure` ikkinchi turishi kerak: `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`!",
    "titleEn": "Mock Q10 final Boss #10: official Mock Q10 composite index create",
    "titleRu": "Mock Q10 итоговый Boss #10: официальный Mock Q10 составной индекс создать",
    "taskEn": "Create a composite index named `ix_flight_lookup` on table `flight` covering (aircraft_id, scheduled_departure).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте составной индекс с именем `ix_flight_lookup` на таблице `flight` по (aircraft_id, scheduled_departure).\n\n📋 **Исходные таблицы:** `flight`",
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
