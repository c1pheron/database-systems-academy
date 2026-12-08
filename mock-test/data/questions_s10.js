/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 10 (451–500)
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
    "explanation": "`CREATE INDEX ix_aircraft_delivery ON aircraft (delivery_date);` yozing."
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
    "explanation": "`CREATE INDEX ix_employee_base ON employee (base_airport);`."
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
    "explanation": "`CREATE INDEX ix_employee_hire_date ON employee (hire_date);`."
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
    "explanation": "`CREATE UNIQUE INDEX ix_passenger_email_uq ON passenger (email);`."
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
    "explanation": "`CREATE INDEX ix_booking_passenger ON booking (passenger_id);`."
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
    "explanation": "`CREATE INDEX ix_ticket_flight ON ticket (flight_id);`."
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
    "explanation": "`CREATE INDEX ix_ticket_booking ON ticket (booking_id);`."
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
    "explanation": "`CREATE INDEX ix_flight_route ON flight (route_id);`."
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
    "explanation": "`CREATE INDEX ix_flight_captain ON flight (captain_id);`."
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
    "explanation": "`CREATE INDEX ix_maint_engineer ON maintenance_event (engineer_id);`."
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
    "explanation": "`ANALYZE flight;` buyrug'ini bering."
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
    "explanation": "`DROP INDEX IF EXISTS ix_flight_status;`."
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
    "explanation": "`ANALYZE booking;`."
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
    "explanation": "`CREATE INDEX ix_airport_country ON airport (country_code);`."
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
    "explanation": "`CREATE UNIQUE INDEX ix_route_pair_uq ON route (origin_code, destination_code);`."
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
    "explanation": "Tenglik ustuni (`aircraft_id`) birinchi, oraliq ustuni (`scheduled_departure`) ikkinchi!"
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
    "explanation": "`CREATE INDEX ix_flight_route_dep ON flight (route_id, scheduled_departure);`."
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
    "explanation": "Kapitan (`captain_id` tenglik) birinchi, `scheduled_departure` ikkinchi!"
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
    "explanation": "`ON maintenance_event (aircraft_id, event_date)`."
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
    "explanation": "`event_type = 'AOG'` tenglik bo'lgani uchun 1-o'rinda turadi."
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
    "explanation": "`ON employee (job_title, salary)`."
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
    "explanation": "`ON employee (base_airport, job_title)`."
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
    "explanation": "`ON aircraft (home_base, type_code)`."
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
    "explanation": "`ON booking (channel, booked_at)`."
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
    "explanation": "`ON ticket (fare_class, price)`."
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
    "explanation": "`CREATE INDEX ... ON flight (scheduled_departure) WHERE status = 'CANCELLED';`."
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
    "explanation": "`WHERE seat_no IS NULL`."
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
    "explanation": "`WHERE engineer_id IS NULL`."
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
    "explanation": "`WHERE bonus IS NULL`."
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
    "explanation": "`WHERE home_base IS NULL`."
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
    "explanation": "`ON passenger (country_code, frequent_flyer_tier)`."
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
    "explanation": "`PK (flight_id, emp_id)` `emp_id` bo'yicha qidirishga yordam bermaydi, shuning uchun `(emp_id, flight_id)` kerak!"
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
    "explanation": "`WHERE is_international = FALSE`."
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
    "explanation": "`ON booking (status, booked_at)`."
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
    "explanation": "`WHERE price >= 1000`."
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
    "explanation": "So'rov boshiga `EXPLAIN` qo'ying."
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
    "explanation": "`EXPLAIN ANALYZE SELECT ...`."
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
    "explanation": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...` sintaksisidan foydalaning."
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
    "explanation": "`EXPLAIN (ANALYZE, BUFFERS) SELECT ...`."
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
    "explanation": "`EXPLAIN (ANALYZE) SELECT flight_no FROM flight WHERE status = 'COMPLETED';`."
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
    "explanation": "`CREATE INDEX ix_flight_dep_date ON flight (scheduled_departure);`."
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
    "explanation": "`ON flight (scheduled_departure, route_id, aircraft_id)`."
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
    "explanation": "Ikkita SQL buyrug'ini `;` bilan ajratib yozing."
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
    "explanation": "Mock Q4 so'rovi boshiga `EXPLAIN (ANALYZE, BUFFERS)` yozing."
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
    "explanation": "Mock Q9 boshiga `EXPLAIN (ANALYZE, BUFFERS)` qo'shing."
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
    "explanation": "`CREATE UNIQUE INDEX ix_aircraft_reg_uq ON aircraft (registration);`."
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
    "explanation": "`CREATE INDEX ix_flight_status ON flight (status); ANALYZE flight;`."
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
    "explanation": "Kompozit + Partial index birgalikda!"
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
    "explanation": "3 ta SQL buyrug'ini ketma-ket `;` bilan yozing va `Bitmap Index Scan on ix_flight_lookup` ni ko'ring!"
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
    "explanation": "Tenglik ustuni `aircraft_id` birinchi, sana oralig'i `scheduled_departure` ikkinchi turishi kerak: `CREATE INDEX ix_flight_lookup ON flight (aircraft_id, scheduled_departure);`!"
  }
];
  root.QUESTIONS_S10 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
