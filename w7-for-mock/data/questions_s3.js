window.QUESTIONS_S3 = [
  {
    "id": 101,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "employee"
    ],
    "title": "B-Tree va UNIQUE Indekslar #101",
    "titleEn": "Single & UNIQUE B-Tree Indexes #101",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #101",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "CREATE INDEX idx_emp_last_name ON employee(last_name)",
    "taskUz": "`employee` jadvalining `last_name` ustuni bo'yicha qidiruvni tezlashtiruvchi oddiy B-Tree indeks (`idx_emp_last_name`) yarating.\nManba: `employee`",
    "taskEn": "Create a B-Tree index `idx_emp_last_name` on `employee(last_name)` to speed up surname lookups.\nTables: `employee`",
    "taskRu": "Создайте B-Tree индекс `idx_emp_last_name` на `employee(last_name)` для ускорения поиска по фамилии.\nТаблицы: `employee`",
    "task": "`employee` jadvalining `last_name` ustuni bo'yicha qidiruvni tezlashtiruvchi oddiy B-Tree indeks (`idx_emp_last_name`) yarating.\nManba: `employee`"
  },
  {
    "id": 102,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "employee"
    ],
    "title": "B-Tree va UNIQUE Indekslar #102",
    "titleEn": "Single & UNIQUE B-Tree Indexes #102",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #102",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "CREATE INDEX idx_emp_hire_date ON employee(hire_date)",
    "taskUz": "`employee(hire_date)` ustunida xodimlarning ishga kirish sanasi oraliqlarini tezlashtiruvchi B-Tree indeks (`idx_emp_hire_date`) yarating.\nManba: `employee`",
    "taskEn": "Create index `idx_emp_hire_date` on `employee(hire_date)` for hiring date range scans.\nTables: `employee`",
    "taskRu": "Создайте индекс `idx_emp_hire_date` на `employee(hire_date)`.\nТаблицы: `employee`",
    "task": "`employee(hire_date)` ustunida xodimlarning ishga kirish sanasi oraliqlarini tezlashtiruvchi B-Tree indeks (`idx_emp_hire_date`) yarating.\nManba: `employee`"
  },
  {
    "id": 103,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "flight"
    ],
    "title": "B-Tree va UNIQUE Indekslar #103",
    "titleEn": "Single & UNIQUE B-Tree Indexes #103",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #103",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "CREATE INDEX idx_flt_sched_dep ON flight(scheduled_departure)",
    "taskUz": "`flight` jadvalida `scheduled_departure` ustuniga B-Tree indeks (`idx_flt_sched_dep`) yarating.\nManba: `flight`",
    "taskEn": "Create index `idx_flt_sched_dep` on `flight(scheduled_departure)`.\nTables: `flight`",
    "taskRu": "Создайте индекс `idx_flt_sched_dep` на `flight(scheduled_departure)`.\nТаблицы: `flight`",
    "task": "`flight` jadvalida `scheduled_departure` ustuniga B-Tree indeks (`idx_flt_sched_dep`) yarating.\nManba: `flight`"
  },
  {
    "id": 104,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "booking"
    ],
    "title": "B-Tree va UNIQUE Indekslar #104",
    "titleEn": "Single & UNIQUE B-Tree Indexes #104",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #104",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "CREATE INDEX idx_bk_booked_at ON booking(booked_at)",
    "taskUz": "`booking` jadvalida `booked_at` vaqt ustuniga B-Tree indeks (`idx_bk_booked_at`) yarating.\nManba: `booking`",
    "taskEn": "Create index `idx_bk_booked_at` on `booking(booked_at)`.\nTables: `booking`",
    "taskRu": "Создайте индекс `idx_bk_booked_at` на `booking(booked_at)`.\nТаблицы: `booking`",
    "task": "`booking` jadvalida `booked_at` vaqt ustuniga B-Tree indeks (`idx_bk_booked_at`) yarating.\nManba: `booking`"
  },
  {
    "id": 105,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "maintenance_event"
    ],
    "title": "B-Tree va UNIQUE Indekslar #105",
    "titleEn": "Single & UNIQUE B-Tree Indexes #105",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #105",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "CREATE INDEX idx_maint_event_date ON maintenance_event(event_date)",
    "taskUz": "`maintenance_event` jadvalida `event_date` ustuniga B-Tree indeks (`idx_maint_event_date`) yarating.\nManba: `maintenance_event`",
    "taskEn": "Create index `idx_maint_event_date` on `maintenance_event(event_date)`.\nTables: `maintenance_event`",
    "taskRu": "Создайте индекс `idx_maint_event_date` на `maintenance_event(event_date)`.\nТаблицы: `maintenance_event`",
    "task": "`maintenance_event` jadvalida `event_date` ustuniga B-Tree indeks (`idx_maint_event_date`) yarating.\nManba: `maintenance_event`"
  },
  {
    "id": 106,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "ticket"
    ],
    "title": "B-Tree va UNIQUE Indekslar #106",
    "titleEn": "Single & UNIQUE B-Tree Indexes #106",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #106",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "CREATE INDEX idx_tkt_flight_id ON ticket(flight_id)",
    "taskUz": "`ticket` jadvalining tashqi kaliti `flight_id` da JOIN larni tezlashtirish uchun `idx_tkt_flight_id` indeksini yarating (PostgreSQL FK ga avtomatik indeks yaratmaydi!).\nManba: `ticket`",
    "taskEn": "Create index `idx_tkt_flight_id` on foreign key `ticket(flight_id)` to speed up joins (PostgreSQL does not auto-index FKs).\nTables: `ticket`",
    "taskRu": "Создайте индекс `idx_tkt_flight_id` на внешнем ключе `ticket(flight_id)` (PostgreSQL не создаёт индексы на FK автоматически).\nТаблицы: `ticket`",
    "task": "`ticket` jadvalining tashqi kaliti `flight_id` da JOIN larni tezlashtirish uchun `idx_tkt_flight_id` indeksini yarating (PostgreSQL FK ga avtomatik indeks yaratmaydi!).\nManba: `ticket`"
  },
  {
    "id": 107,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "employee"
    ],
    "title": "B-Tree va UNIQUE Indekslar #107",
    "titleEn": "Single & UNIQUE B-Tree Indexes #107",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #107",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "DROP INDEX IF EXISTS idx_emp_last_name",
    "taskUz": "S07 Part B 4d (Ortiqcha indeksni o'chirish): kompozit indeks `(last_name, first_name)` ochilgandan so'ng keraksiz qolgan `idx_emp_last_name` indeksini `DROP INDEX IF EXISTS` bilan o'chiring.\nManba: `employee`",
    "taskEn": "S07 Part B 4d (Drop redundant index): remove `idx_emp_last_name` safely using `DROP INDEX IF EXISTS idx_emp_last_name`.\nTables: `employee`",
    "taskRu": "S07 Part B 4d (Удаление лишнего индекса): удалите устаревший `idx_emp_last_name` командой `DROP INDEX IF EXISTS idx_emp_last_name`.\nТаблицы: `employee`",
    "task": "S07 Part B 4d (Ortiqcha indeksni o'chirish): kompozit indeks `(last_name, first_name)` ochilgandan so'ng keraksiz qolgan `idx_emp_last_name` indeksini `DROP INDEX IF EXISTS` bilan o'chiring.\nManba: `employee`"
  },
  {
    "id": 108,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "aircraft"
    ],
    "title": "B-Tree va UNIQUE Indekslar #108",
    "titleEn": "Single & UNIQUE B-Tree Indexes #108",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #108",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "CREATE UNIQUE INDEX idx_uq_aircraft_reg ON aircraft(registration)",
    "taskUz": "`aircraft` jadvalida har bir bort raqami (`registration`) takrorlanmas bo'lishi hamda tezkor qidirilishi uchun `UNIQUE` indeks (`idx_uq_aircraft_reg`) yarating.\nManba: `aircraft`",
    "taskEn": "Create a `UNIQUE` index `idx_uq_aircraft_reg` on `aircraft(registration)`.\nTables: `aircraft`",
    "taskRu": "Создайте уникальный индекс `idx_uq_aircraft_reg` на `aircraft(registration)`.\nТаблицы: `aircraft`",
    "task": "`aircraft` jadvalida har bir bort raqami (`registration`) takrorlanmas bo'lishi hamda tezkor qidirilishi uchun `UNIQUE` indeks (`idx_uq_aircraft_reg`) yarating.\nManba: `aircraft`"
  },
  {
    "id": 109,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "passenger"
    ],
    "title": "B-Tree va UNIQUE Indekslar #109",
    "titleEn": "Single & UNIQUE B-Tree Indexes #109",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #109",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "CREATE UNIQUE INDEX idx_uq_passenger_email ON passenger(email)",
    "taskUz": "`passenger(email)` ustunida ham takrorlanishni taqiqlovchi, ham qidiruvni tezlashtiruvchi `UNIQUE` indeks (`idx_uq_passenger_email`) yarating.\nManba: `passenger`",
    "taskEn": "Create a `UNIQUE` index `idx_uq_passenger_email` on `passenger(email)`.\nTables: `passenger`",
    "taskRu": "Создайте уникальный индекс `idx_uq_passenger_email` на `passenger(email)`.\nТаблицы: `passenger`",
    "task": "`passenger(email)` ustunida ham takrorlanishni taqiqlovchi, ham qidiruvni tezlashtiruvchi `UNIQUE` indeks (`idx_uq_passenger_email`) yarating.\nManba: `passenger`"
  },
  {
    "id": 110,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "booking"
    ],
    "title": "B-Tree va UNIQUE Indekslar #110",
    "titleEn": "Single & UNIQUE B-Tree Indexes #110",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #110",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "CREATE UNIQUE INDEX idx_uq_booking_ref ON booking(booking_ref)",
    "taskUz": "`booking(booking_ref)` buyurtma kodi unikal bo'lishi uchun `idx_uq_booking_ref` `UNIQUE` indeksini yarating.\nManba: `booking`",
    "taskEn": "Create a `UNIQUE` index `idx_uq_booking_ref` on `booking(booking_ref)`.\nTables: `booking`",
    "taskRu": "Создайте уникальный индекс `idx_uq_booking_ref` на `booking(booking_ref)`.\nТаблицы: `booking`",
    "task": "`booking(booking_ref)` buyurtma kodi unikal bo'lishi uchun `idx_uq_booking_ref` `UNIQUE` indeksini yarating.\nManba: `booking`"
  },
  {
    "id": 111,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "airport"
    ],
    "title": "B-Tree va UNIQUE Indekslar #111",
    "titleEn": "Single & UNIQUE B-Tree Indexes #111",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #111",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "CREATE UNIQUE INDEX idx_uq_airport_code ON airport(airport_code)",
    "taskUz": "`airport(airport_code)` ustunida `UNIQUE` indeks (`idx_uq_airport_code`) yarating.\nManba: `airport`",
    "taskEn": "Create a `UNIQUE` index `idx_uq_airport_code` on `airport(airport_code)`.\nTables: `airport`",
    "taskRu": "Создайте уникальный индекс `idx_uq_airport_code` на `airport(airport_code)`.\nТаблицы: `airport`",
    "task": "`airport(airport_code)` ustunida `UNIQUE` indeks (`idx_uq_airport_code`) yarating.\nManba: `airport`"
  },
  {
    "id": 112,
    "sector": 3,
    "difficulty": "Easy",
    "source": "W7 S3 • Single & UNIQUE Indexes",
    "tables": [
      "flight"
    ],
    "title": "B-Tree va UNIQUE Indekslar #112",
    "titleEn": "Single & UNIQUE B-Tree Indexes #112",
    "titleRu": "Обычные и UNIQUE B-Tree индексы #112",
    "hint": "PostgreSQL tashqi kalitlarga (`FK`) o'zi indeks ochmaydi — JOIN larni tezlashtirish uchun ularga alohida `CREATE INDEX` ochish kerak; unikal maydonlar uchun `CREATE UNIQUE INDEX` ishlating.",
    "hintEn": "PostgreSQL does not auto-index foreign keys; use `CREATE INDEX` on FKs and `CREATE UNIQUE INDEX` for unique attributes.",
    "hintRu": "PostgreSQL не индексирует FK автоматически; используйте `CREATE INDEX` для FK и `CREATE UNIQUE INDEX` для уникальности.",
    "expectedSql": "ANALYZE flight",
    "taskUz": "S07 Part B D10 (Statistika yangilash): katta ma'lumot yuklangandan keyin PostgreSQL rejalashtiruvchisi `pg_stats` tahminlari adashmasligi uchun `flight` jadvalida `ANALYZE` buyrug'ini bajaring.\nManba: `flight`",
    "taskEn": "S07 Part B D10 (Refresh statistics): update optimizer `pg_stats` for `flight` using `ANALYZE flight`.\nTables: `flight`",
    "taskRu": "S07 Part B D10 (Обновление статистики): обновите статистику планировщика для `flight` командой `ANALYZE flight`.\nТаблицы: `flight`",
    "task": "S07 Part B D10 (Statistika yangilash): katta ma'lumot yuklangandan keyin PostgreSQL rejalashtiruvchisi `pg_stats` tahminlari adashmasligi uchun `flight` jadvalida `ANALYZE` buyrug'ini bajaring.\nManba: `flight`"
  },
  {
    "id": 113,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "employee"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #113",
    "titleEn": "Composite Index ESR & Selectivity #113",
    "titleRu": "Составной индекс: ESR и селективность #113",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_emp_base_hire ON employee(base_airport, hire_date)",
    "taskUz": "ESR Qoidasi (`WHERE base_airport = 'LHR' AND hire_date >= '2015-01-01'`): tenglik (`=`) ustunini BIRINCHI, oraliq (`>=`) ustunini IKKINCHI qo'yib `employee` jadvalida kompozit indeks (`idx_emp_base_hire`) yarating.\nManba: `employee`",
    "taskEn": "ESR Rule (`WHERE base_airport = 'LHR' AND hire_date >= '2015-01-01'`): create composite index `idx_emp_base_hire` on `employee` placing the equality column first and range column second.\nTables: `employee`",
    "taskRu": "Правило ESR (`WHERE base_airport = 'LHR' AND hire_date >= '2015-01-01'`): создайте составной индекс `idx_emp_base_hire` (сначала столбец `=`, затем диапазона `>=`).\nТаблицы: `employee`",
    "task": "ESR Qoidasi (`WHERE base_airport = 'LHR' AND hire_date >= '2015-01-01'`): tenglik (`=`) ustunini BIRINCHI, oraliq (`>=`) ustunini IKKINCHI qo'yib `employee` jadvalida kompozit indeks (`idx_emp_base_hire`) yarating.\nManba: `employee`"
  },
  {
    "id": 114,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "employee"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #114",
    "titleEn": "Composite Index ESR & Selectivity #114",
    "titleRu": "Составной индекс: ESR и селективность #114",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_emp_job_sal ON employee(job_title, salary)",
    "taskUz": "`WHERE job_title = 'ENGINEER' AND salary >= 60000` so'rovi uchun ESR qoidasi bo'yicha `employee` da kompozit indeks (`idx_emp_job_sal`) yarating.\nManba: `employee`",
    "taskEn": "For `WHERE job_title = 'ENGINEER' AND salary >= 60000`, create an ESR-ordered composite index `idx_emp_job_sal` on `employee`.\nTables: `employee`",
    "taskRu": "Для `WHERE job_title = 'ENGINEER' AND salary >= 60000` создайте составной индекс `idx_emp_job_sal` по правилу ESR.\nТаблицы: `employee`",
    "task": "`WHERE job_title = 'ENGINEER' AND salary >= 60000` so'rovi uchun ESR qoidasi bo'yicha `employee` da kompozit indeks (`idx_emp_job_sal`) yarating.\nManba: `employee`"
  },
  {
    "id": 115,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "booking"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #115",
    "titleEn": "Composite Index ESR & Selectivity #115",
    "titleRu": "Составной индекс: ESR и селективность #115",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_bk_ch_time ON booking(channel, booked_at)",
    "taskUz": "`WHERE channel = 'WEB' AND booked_at >= '2025-01-01' AND booked_at < '2025-04-01'` so'rovi uchun `booking` da ESR tartibida kompozit indeks (`idx_bk_ch_time`) yarating.\nManba: `booking`",
    "taskEn": "For `WHERE channel = 'WEB' AND booked_at >= '2025-01-01' AND booked_at < '2025-04-01'`, create composite index `idx_bk_ch_time` on `booking` in ESR order.\nTables: `booking`",
    "taskRu": "Для `WHERE channel = 'WEB' AND booked_at >= '2025-01-01' AND booked_at < '2025-04-01'` создайте составной индекс `idx_bk_ch_time` в порядке ESR.\nТаблицы: `booking`",
    "task": "`WHERE channel = 'WEB' AND booked_at >= '2025-01-01' AND booked_at < '2025-04-01'` so'rovi uchun `booking` da ESR tartibida kompozit indeks (`idx_bk_ch_time`) yarating.\nManba: `booking`"
  },
  {
    "id": 116,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "maintenance_event"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #116",
    "titleEn": "Composite Index ESR & Selectivity #116",
    "titleRu": "Составной индекс: ESR и селективность #116",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_maint_type_date ON maintenance_event(event_type, event_date)",
    "taskUz": "`WHERE event_type = 'AOG' AND event_date >= '2025-07-01' AND event_date < '2025-10-01'` so'rovi uchun `maintenance_event` da `idx_maint_type_date` indeksini to'g'ri ustun ketma-ketligida yarating.\nManba: `maintenance_event`",
    "taskEn": "For `WHERE event_type = 'AOG' AND event_date >= '2025-07-01'`, create composite index `idx_maint_type_date` on `maintenance_event` in equality-then-range order.\nTables: `maintenance_event`",
    "taskRu": "Для `WHERE event_type = 'AOG' AND event_date >= '2025-07-01'` создайте составной индекс `idx_maint_type_date` (равенство -> диапазон).\nТаблицы: `maintenance_event`",
    "task": "`WHERE event_type = 'AOG' AND event_date >= '2025-07-01' AND event_date < '2025-10-01'` so'rovi uchun `maintenance_event` da `idx_maint_type_date` indeksini to'g'ri ustun ketma-ketligida yarating.\nManba: `maintenance_event`"
  },
  {
    "id": 117,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "maintenance_event"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #117",
    "titleEn": "Composite Index ESR & Selectivity #117",
    "titleRu": "Составной индекс: ESR и селективность #117",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_maint_ac_date ON maintenance_event(aircraft_id, event_date)",
    "taskUz": "`WHERE aircraft_id = 13 AND event_date >= '2025-01-01' ORDER BY event_date` uchun ham filtr, ham tartiblashni tezlashtiruvchi `idx_maint_ac_date` kompozit indeksini yarating.\nManba: `maintenance_event`",
    "taskEn": "For `WHERE aircraft_id = 13 AND event_date >= '2025-01-01' ORDER BY event_date`, create index `idx_maint_ac_date` on `maintenance_event`.\nTables: `maintenance_event`",
    "taskRu": "Для `WHERE aircraft_id = 13 AND event_date >= '2025-01-01' ORDER BY event_date` создайте индекс `idx_maint_ac_date`.\nТаблицы: `maintenance_event`",
    "task": "`WHERE aircraft_id = 13 AND event_date >= '2025-01-01' ORDER BY event_date` uchun ham filtr, ham tartiblashni tezlashtiruvchi `idx_maint_ac_date` kompozit indeksini yarating.\nManba: `maintenance_event`"
  },
  {
    "id": 118,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "flight"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #118",
    "titleEn": "Composite Index ESR & Selectivity #118",
    "titleRu": "Составной индекс: ESR и селективность #118",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_flt_route_sched ON flight(route_id, scheduled_departure)",
    "taskUz": "`WHERE route_id = 14 AND scheduled_departure >= '2025-10-01' ORDER BY scheduled_departure` so'rovi uchun `flight` da `idx_flt_route_sched` kompozit indeksini yarating.\nManba: `flight`",
    "taskEn": "For `WHERE route_id = 14 AND scheduled_departure >= '2025-10-01' ORDER BY scheduled_departure`, create index `idx_flt_route_sched` on `flight`.\nTables: `flight`",
    "taskRu": "Для `WHERE route_id = 14 AND scheduled_departure >= '2025-10-01' ORDER BY scheduled_departure` создайте индекс `idx_flt_route_sched`.\nТаблицы: `flight`",
    "task": "`WHERE route_id = 14 AND scheduled_departure >= '2025-10-01' ORDER BY scheduled_departure` so'rovi uchun `flight` da `idx_flt_route_sched` kompozit indeksini yarating.\nManba: `flight`"
  },
  {
    "id": 119,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "flight"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #119",
    "titleEn": "Composite Index ESR & Selectivity #119",
    "titleRu": "Составной индекс: ESR и селективность #119",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_flt_ac_sched ON flight(aircraft_id, scheduled_departure)",
    "taskUz": "`WHERE aircraft_id = 5 AND scheduled_departure >= '2025-01-01' ORDER BY scheduled_departure` uchun `flight` da `idx_flt_ac_sched` indeksini yarating.\nManba: `flight`",
    "taskEn": "For `WHERE aircraft_id = 5 AND scheduled_departure >= '2025-01-01' ORDER BY scheduled_departure`, create index `idx_flt_ac_sched` on `flight`.\nTables: `flight`",
    "taskRu": "Для `WHERE aircraft_id = 5 AND scheduled_departure >= '2025-01-01'` создайте индекс `idx_flt_ac_sched` на `flight`.\nТаблицы: `flight`",
    "task": "`WHERE aircraft_id = 5 AND scheduled_departure >= '2025-01-01' ORDER BY scheduled_departure` uchun `flight` da `idx_flt_ac_sched` indeksini yarating.\nManba: `flight`"
  },
  {
    "id": 120,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "flight"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #120",
    "titleEn": "Composite Index ESR & Selectivity #120",
    "titleRu": "Составной индекс: ESR и селективность #120",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_flt_cap_sched ON flight(captain_id, scheduled_departure)",
    "taskUz": "`WHERE captain_id = 313 AND scheduled_departure >= '2025-06-01'` so'rovi uchun `flight` da `idx_flt_cap_sched` kompozit indeksini yarating.\nManba: `flight`",
    "taskEn": "For `WHERE captain_id = 313 AND scheduled_departure >= '2025-06-01'`, create composite index `idx_flt_cap_sched` on `flight`.\nTables: `flight`",
    "taskRu": "Для `WHERE captain_id = 313 AND scheduled_departure >= '2025-06-01'` создайте индекс `idx_flt_cap_sched` на `flight`.\nТаблицы: `flight`",
    "task": "`WHERE captain_id = 313 AND scheduled_departure >= '2025-06-01'` so'rovi uchun `flight` da `idx_flt_cap_sched` kompozit indeksini yarating.\nManba: `flight`"
  },
  {
    "id": 121,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "flight"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #121",
    "titleEn": "Composite Index ESR & Selectivity #121",
    "titleRu": "Составной индекс: ESR и селективность #121",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_flt_sched_status ON flight(scheduled_departure, status)",
    "taskUz": "SELEKTIVLIK TUZOG'I (Mock 1 Q10!): `WHERE status = 'COMPLETED' AND scheduled_departure >= '2025-01-01' AND scheduled_departure < '2025-02-01'` so'rovida `status='COMPLETED'` 96% qatorni oladi! Shu sababli selektiv `scheduled_departure` ni BIRINCHI qo'yib `flight` da `idx_flt_sched_status` yarating.\nManba: `flight`",
    "taskEn": "SELECTIVITY TRAP (Mock 1 Q10!): in `WHERE status = 'COMPLETED' AND scheduled_departure >= '2025-01-01' AND scheduled_departure < '2025-02-01'`, `status='COMPLETED'` matches ~96% of rows (low selectivity). Lead with `scheduled_departure` first: create `idx_flt_sched_status` on `flight`.\nTables: `flight`",
    "taskRu": "ЛОВУШКА СЕЛЕКТИВНОСТИ (Mock 1 Q10!): `status = 'COMPLETED'` покрывает ~96% строк! Поставьте селективный `scheduled_departure` ПЕРВЫМ в индексе `idx_flt_sched_status` на `flight`.\nТаблицы: `flight`",
    "task": "SELEKTIVLIK TUZOG'I (Mock 1 Q10!): `WHERE status = 'COMPLETED' AND scheduled_departure >= '2025-01-01' AND scheduled_departure < '2025-02-01'` so'rovida `status='COMPLETED'` 96% qatorni oladi! Shu sababli selektiv `scheduled_departure` ni BIRINCHI qo'yib `flight` da `idx_flt_sched_status` yarating.\nManba: `flight`"
  },
  {
    "id": 122,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "booking"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #122",
    "titleEn": "Composite Index ESR & Selectivity #122",
    "titleRu": "Составной индекс: ESR и селективность #122",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_bk_amt_status ON booking(total_amount, status)",
    "taskUz": "Selektivlik qoidasi: `booking` da `status = 'CONFIRMED'` ko'pchilik qatorlarga mos keladi, `total_amount >= 2000` esa tor. Shuning uchun `(total_amount, status)` tartibida `idx_bk_amt_status` indeksini yarating.\nManba: `booking`",
    "taskEn": "Selectivity rule: since `status = 'CONFIRMED'` matches most rows while `total_amount >= 2000` is narrow, create `idx_bk_amt_status` on `booking(total_amount, status)`.\nTables: `booking`",
    "taskRu": "Правило селективности: так как `status = 'CONFIRMED'` неселективен, поставьте `total_amount` первым в `idx_bk_amt_status` на `booking(total_amount, status)`.\nТаблицы: `booking`",
    "task": "Selektivlik qoidasi: `booking` da `status = 'CONFIRMED'` ko'pchilik qatorlarga mos keladi, `total_amount >= 2000` esa tor. Shuning uchun `(total_amount, status)` tartibida `idx_bk_amt_status` indeksini yarating.\nManba: `booking`"
  },
  {
    "id": 123,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "ticket"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #123",
    "titleEn": "Composite Index ESR & Selectivity #123",
    "titleRu": "Составной индекс: ESR и селективность #123",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_tkt_class_price ON ticket(fare_class, price)",
    "taskUz": "`WHERE fare_class = 'BUSINESS' AND price >= 1000 ORDER BY price` so'rovi uchun `ticket` da ESR tartibida `idx_tkt_class_price` indeksini yarating.\nManba: `ticket`",
    "taskEn": "For `WHERE fare_class = 'BUSINESS' AND price >= 1000 ORDER BY price`, create composite index `idx_tkt_class_price` on `ticket(fare_class, price)`.\nTables: `ticket`",
    "taskRu": "Для `WHERE fare_class = 'BUSINESS' AND price >= 1000` создайте составной индекс `idx_tkt_class_price` на `ticket(fare_class, price)`.\nТаблицы: `ticket`",
    "task": "`WHERE fare_class = 'BUSINESS' AND price >= 1000 ORDER BY price` so'rovi uchun `ticket` da ESR tartibida `idx_tkt_class_price` indeksini yarating.\nManba: `ticket`"
  },
  {
    "id": 124,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "ticket"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #124",
    "titleEn": "Composite Index ESR & Selectivity #124",
    "titleRu": "Составной индекс: ESR и селективность #124",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_tkt_class_flt ON ticket(fare_class, flight_id)",
    "taskUz": "`WHERE fare_class = 'BUSINESS' AND flight_id > 50` uchun `ticket` da selektiv tenglik ustuni `fare_class` ni birinchi qo'yib `idx_tkt_class_flt` yarating.\nManba: `ticket`",
    "taskEn": "For `WHERE fare_class = 'BUSINESS' AND flight_id > 50`, create composite index `idx_tkt_class_flt` on `ticket(fare_class, flight_id)`.\nTables: `ticket`",
    "taskRu": "Для `WHERE fare_class = 'BUSINESS' AND flight_id > 50` создайте индекс `idx_tkt_class_flt` на `ticket(fare_class, flight_id)`.\nТаблицы: `ticket`",
    "task": "`WHERE fare_class = 'BUSINESS' AND flight_id > 50` uchun `ticket` da selektiv tenglik ustuni `fare_class` ni birinchi qo'yib `idx_tkt_class_flt` yarating.\nManba: `ticket`"
  },
  {
    "id": 125,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "route"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #125",
    "titleEn": "Composite Index ESR & Selectivity #125",
    "titleRu": "Составной индекс: ESR и селективность #125",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_rt_orig_dist ON route(origin_code, distance_km)",
    "taskUz": "`WHERE origin_code = 'LHR' AND distance_km >= 3000 ORDER BY distance_km` uchun `route` da `idx_rt_orig_dist` kompozit indeksini yarating.\nManba: `route`",
    "taskEn": "For `WHERE origin_code = 'LHR' AND distance_km >= 3000 ORDER BY distance_km`, create composite index `idx_rt_orig_dist` on `route(origin_code, distance_km)`.\nTables: `route`",
    "taskRu": "Для `WHERE origin_code = 'LHR' AND distance_km >= 3000` создайте индекс `idx_rt_orig_dist` на `route(origin_code, distance_km)`.\nТаблицы: `route`",
    "task": "`WHERE origin_code = 'LHR' AND distance_km >= 3000 ORDER BY distance_km` uchun `route` da `idx_rt_orig_dist` kompozit indeksini yarating.\nManba: `route`"
  },
  {
    "id": 126,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Composite ESR & Selectivity",
    "tables": [
      "passenger"
    ],
    "title": "Kompozit Indeks: ESR va Selektivlik #126",
    "titleEn": "Composite Index ESR & Selectivity #126",
    "titleRu": "Составной индекс: ESR и селективность #126",
    "hint": "ESR qoidasi: Tenglik (`=`) ustuni -> Tartib (`ORDER BY`) -> Oraliq (`>=`, `<`). Ammo agar tenglik ustuni (`status='COMPLETED'`) qatorlarning ~95% ini olsa, selektiv ustunni birinchi qo'ying!",
    "hintEn": "ESR rule: Equality (`=`) before Sort/Range (`>=`, `<`) — unless the equality value matches ~95% of rows (low selectivity), in which case lead with the selective column!",
    "hintRu": "Правило ESR: `=` перед диапазоном (`>=`, `<`), кроме случаев низкой селективности (например, ~95% строк с `status='COMPLETED'`), где важнее селективный столбец!",
    "expectedSql": "CREATE INDEX idx_pax_cc_tier ON passenger(country_code, frequent_flyer_tier)",
    "taskUz": "`WHERE country_code = 'GB' AND frequent_flyer_tier = 'GOLD'` so'rovi uchun `passenger` da `idx_pax_cc_tier` indeksini `(country_code, frequent_flyer_tier)` tartibida yarating.\nManba: `passenger`",
    "taskEn": "For `WHERE country_code = 'GB' AND frequent_flyer_tier = 'GOLD'`, create index `idx_pax_cc_tier` on `passenger(country_code, frequent_flyer_tier)`.\nTables: `passenger`",
    "taskRu": "Для `WHERE country_code = 'GB' AND frequent_flyer_tier = 'GOLD'` создайте индекс `idx_pax_cc_tier` на `passenger(country_code, frequent_flyer_tier)`.\nТаблицы: `passenger`",
    "task": "`WHERE country_code = 'GB' AND frequent_flyer_tier = 'GOLD'` so'rovi uchun `passenger` da `idx_pax_cc_tier` indeksini `(country_code, frequent_flyer_tier)` tartibida yarating.\nManba: `passenger`"
  },
  {
    "id": 127,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "flight"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #127",
    "titleEn": "Partial & Covering B-Tree Indexes #127",
    "titleRu": "Частичные (Partial) и покрывающие индексы #127",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_flt_route_sched_comp ON flight(route_id, scheduled_departure) WHERE status = 'COMPLETED'",
    "taskUz": "PARTIAL INDEX: `flight` da faqat `status = 'COMPLETED'` qatorlar uchun `(route_id, scheduled_departure)` ustunlarida qisman indeks (`idx_flt_route_sched_comp`) yarating.\nManba: `flight`",
    "taskEn": "Create a partial index `idx_flt_route_sched_comp` on `flight(route_id, scheduled_departure) WHERE status = 'COMPLETED'`.\nTables: `flight`",
    "taskRu": "Создайте частичный индекс `idx_flt_route_sched_comp` на `flight(route_id, scheduled_departure) WHERE status = 'COMPLETED'`.\nТаблицы: `flight`",
    "task": "PARTIAL INDEX: `flight` da faqat `status = 'COMPLETED'` qatorlar uchun `(route_id, scheduled_departure)` ustunlarida qisman indeks (`idx_flt_route_sched_comp`) yarating.\nManba: `flight`"
  },
  {
    "id": 128,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "maintenance_event"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #128",
    "titleEn": "Partial & Covering B-Tree Indexes #128",
    "titleRu": "Частичные (Partial) и покрывающие индексы #128",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_maint_ac_date_eng ON maintenance_event(aircraft_id, event_date) WHERE engineer_id IS NOT NULL",
    "taskUz": "PARTIAL INDEX (Mock 8 Q10!): `maintenance_event` da faqat muhandis tayinlangan (`WHERE engineer_id IS NOT NULL`) qatorlar uchun `(aircraft_id, event_date)` indeksini (`idx_maint_ac_date_eng`) yarating.\nManba: `maintenance_event`",
    "taskEn": "Create partial index `idx_maint_ac_date_eng` on `maintenance_event(aircraft_id, event_date) WHERE engineer_id IS NOT NULL`.\nTables: `maintenance_event`",
    "taskRu": "Создайте частичный индекс `idx_maint_ac_date_eng` на `maintenance_event(aircraft_id, event_date) WHERE engineer_id IS NOT NULL`.\nТаблицы: `maintenance_event`",
    "task": "PARTIAL INDEX (Mock 8 Q10!): `maintenance_event` da faqat muhandis tayinlangan (`WHERE engineer_id IS NOT NULL`) qatorlar uchun `(aircraft_id, event_date)` indeksini (`idx_maint_ac_date_eng`) yarating.\nManba: `maintenance_event`"
  },
  {
    "id": 129,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "employee"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #129",
    "titleEn": "Partial & Covering B-Tree Indexes #129",
    "titleRu": "Частичные (Partial) и покрывающие индексы #129",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_emp_base_hire_nobonus ON employee(base_airport, hire_date) WHERE bonus IS NOT NULL",
    "taskUz": "PARTIAL INDEX: `employee` da faqat bonusi bor (`WHERE bonus IS NOT NULL`) xodimlar uchun `(base_airport, hire_date)` ustunlarida `idx_emp_base_hire_nobonus` yarating.\nManba: `employee`",
    "taskEn": "Create partial index `idx_emp_base_hire_nobonus` on `employee(base_airport, hire_date) WHERE bonus IS NOT NULL`.\nTables: `employee`",
    "taskRu": "Создайте частичный индекс `idx_emp_base_hire_nobonus` на `employee(base_airport, hire_date) WHERE bonus IS NOT NULL`.\nТаблицы: `employee`",
    "task": "PARTIAL INDEX: `employee` da faqat bonusi bor (`WHERE bonus IS NOT NULL`) xodimlar uchun `(base_airport, hire_date)` ustunlarida `idx_emp_base_hire_nobonus` yarating.\nManba: `employee`"
  },
  {
    "id": 130,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "booking"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #130",
    "titleEn": "Partial & Covering B-Tree Indexes #130",
    "titleRu": "Частичные (Partial) и покрывающие индексы #130",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_bk_ch_time_conf ON booking(channel, booked_at) WHERE status = 'CONFIRMED'",
    "taskUz": "PARTIAL INDEX: `booking` da faqat `WHERE status = 'CONFIRMED'` buyurtmalar uchun `(channel, booked_at)` ustunlarida `idx_bk_ch_time_conf` yarating.\nManba: `booking`",
    "taskEn": "Create partial index `idx_bk_ch_time_conf` on `booking(channel, booked_at) WHERE status = 'CONFIRMED'`.\nTables: `booking`",
    "taskRu": "Создайте частичный индекс `idx_bk_ch_time_conf` на `booking(channel, booked_at) WHERE status = 'CONFIRMED'`.\nТаблицы: `booking`",
    "task": "PARTIAL INDEX: `booking` da faqat `WHERE status = 'CONFIRMED'` buyurtmalar uchun `(channel, booked_at)` ustunlarida `idx_bk_ch_time_conf` yarating.\nManba: `booking`"
  },
  {
    "id": 131,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "passenger"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #131",
    "titleEn": "Partial & Covering B-Tree Indexes #131",
    "titleRu": "Частичные (Partial) и покрывающие индексы #131",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_pax_cc_loyalty ON passenger(country_code, last_name) WHERE frequent_flyer_tier IS NOT NULL",
    "taskUz": "PARTIAL INDEX: `passenger` da faqat `WHERE frequent_flyer_tier IS NOT NULL` yo'lovchilar uchun `(country_code, last_name)` da `idx_pax_cc_loyalty` yarating.\nManba: `passenger`",
    "taskEn": "Create partial index `idx_pax_cc_loyalty` on `passenger(country_code, last_name) WHERE frequent_flyer_tier IS NOT NULL`.\nTables: `passenger`",
    "taskRu": "Создайте частичный индекс `idx_pax_cc_loyalty` на `passenger(country_code, last_name) WHERE frequent_flyer_tier IS NOT NULL`.\nТаблицы: `passenger`",
    "task": "PARTIAL INDEX: `passenger` da faqat `WHERE frequent_flyer_tier IS NOT NULL` yo'lovchilar uchun `(country_code, last_name)` da `idx_pax_cc_loyalty` yarating.\nManba: `passenger`"
  },
  {
    "id": 132,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "route"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #132",
    "titleEn": "Partial & Covering B-Tree Indexes #132",
    "titleRu": "Частичные (Partial) и покрывающие индексы #132",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_rt_orig_dist_intl ON route(origin_code, distance_km) WHERE is_international = true",
    "taskUz": "PARTIAL INDEX: `route` da faqat xalqaro yo'nalishlar (`WHERE is_international = true`) uchun `(origin_code, distance_km)` da `idx_rt_orig_dist_intl` yarating.\nManba: `route`",
    "taskEn": "Create partial index `idx_rt_orig_dist_intl` on `route(origin_code, distance_km) WHERE is_international = true`.\nTables: `route`",
    "taskRu": "Создайте частичный индекс `idx_rt_orig_dist_intl` на `route(origin_code, distance_km) WHERE is_international = true`.\nТаблицы: `route`",
    "task": "PARTIAL INDEX: `route` da faqat xalqaro yo'nalishlar (`WHERE is_international = true`) uchun `(origin_code, distance_km)` da `idx_rt_orig_dist_intl` yarating.\nManba: `route`"
  },
  {
    "id": 133,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "ticket"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #133",
    "titleEn": "Partial & Covering B-Tree Indexes #133",
    "titleRu": "Частичные (Partial) и покрывающие индексы #133",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_tkt_flt_cls_chk ON ticket(flight_id, fare_class) WHERE checked_in = true",
    "taskUz": "PARTIAL INDEX: `ticket` da faqat ro'yxatdan o'tgan (`WHERE checked_in = true`) chiptalar uchun `(flight_id, fare_class)` da `idx_tkt_flt_cls_chk` yarating.\nManba: `ticket`",
    "taskEn": "Create partial index `idx_tkt_flt_cls_chk` on `ticket(flight_id, fare_class) WHERE checked_in = true`.\nTables: `ticket`",
    "taskRu": "Создайте частичный индекс `idx_tkt_flt_cls_chk` на `ticket(flight_id, fare_class) WHERE checked_in = true`.\nТаблицы: `ticket`",
    "task": "PARTIAL INDEX: `ticket` da faqat ro'yxatdan o'tgan (`WHERE checked_in = true`) chiptalar uchun `(flight_id, fare_class)` da `idx_tkt_flt_cls_chk` yarating.\nManba: `ticket`"
  },
  {
    "id": 134,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "aircraft"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #134",
    "titleEn": "Partial & Covering B-Tree Indexes #134",
    "titleRu": "Частичные (Partial) и покрывающие индексы #134",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_ac_type_base_act ON aircraft(type_code, home_base) WHERE status = 'ACTIVE'",
    "taskUz": "PARTIAL INDEX: `aircraft` da faqat `WHERE status = 'ACTIVE'` samolyotlar uchun `(type_code, home_base)` da `idx_ac_type_base_act` yarating.\nManba: `aircraft`",
    "taskEn": "Create partial index `idx_ac_type_base_act` on `aircraft(type_code, home_base) WHERE status = 'ACTIVE'`.\nTables: `aircraft`",
    "taskRu": "Создайте частичный индекс `idx_ac_type_base_act` на `aircraft(type_code, home_base) WHERE status = 'ACTIVE'`.\nТаблицы: `aircraft`",
    "task": "PARTIAL INDEX: `aircraft` da faqat `WHERE status = 'ACTIVE'` samolyotlar uchun `(type_code, home_base)` da `idx_ac_type_base_act` yarating.\nManba: `aircraft`"
  },
  {
    "id": 135,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "flight"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #135",
    "titleEn": "Partial & Covering B-Tree Indexes #135",
    "titleRu": "Частичные (Partial) и покрывающие индексы #135",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_flt_sched_ac_comp ON flight(scheduled_departure, aircraft_id) WHERE status = 'COMPLETED'",
    "taskUz": "PARTIAL COVERING INDEX: `flight` da `WHERE status = 'COMPLETED'` qatorlar uchun `(scheduled_departure, aircraft_id)` ustunlarida `idx_flt_sched_ac_comp` yarating.\nManba: `flight`",
    "taskEn": "Create partial covering index `idx_flt_sched_ac_comp` on `flight(scheduled_departure, aircraft_id) WHERE status = 'COMPLETED'`.\nTables: `flight`",
    "taskRu": "Создайте частичный индекс `idx_flt_sched_ac_comp` на `flight(scheduled_departure, aircraft_id) WHERE status = 'COMPLETED'`.\nТаблицы: `flight`",
    "task": "PARTIAL COVERING INDEX: `flight` da `WHERE status = 'COMPLETED'` qatorlar uchun `(scheduled_departure, aircraft_id)` ustunlarida `idx_flt_sched_ac_comp` yarating.\nManba: `flight`"
  },
  {
    "id": 136,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "maintenance_event"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #136",
    "titleEn": "Partial & Covering B-Tree Indexes #136",
    "titleRu": "Частичные (Partial) и покрывающие индексы #136",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_maint_type_cost_aog ON maintenance_event(event_date, cost) WHERE event_type = 'AOG'",
    "taskUz": "PARTIAL INDEX: `maintenance_event` da faqat `WHERE event_type = 'AOG'` favqulodda buzilishlar uchun `(event_date, cost)` da `idx_maint_type_cost_aog` yarating.\nManba: `maintenance_event`",
    "taskEn": "Create partial index `idx_maint_type_cost_aog` on `maintenance_event(event_date, cost) WHERE event_type = 'AOG'`.\nTables: `maintenance_event`",
    "taskRu": "Создайте частичный индекс `idx_maint_type_cost_aog` на `maintenance_event(event_date, cost) WHERE event_type = 'AOG'`.\nТаблицы: `maintenance_event`",
    "task": "PARTIAL INDEX: `maintenance_event` da faqat `WHERE event_type = 'AOG'` favqulodda buzilishlar uchun `(event_date, cost)` da `idx_maint_type_cost_aog` yarating.\nManba: `maintenance_event`"
  },
  {
    "id": 137,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "passenger"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #137",
    "titleEn": "Partial & Covering B-Tree Indexes #137",
    "titleRu": "Частичные (Partial) и покрывающие индексы #137",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_pax_email_lower ON passenger(LOWER(email))",
    "taskUz": "S07 Part B 7b (Expression Index — SARGability): `WHERE LOWER(email) = '...'` so'rovida oddiy indeks ishlamaydi! `passenger` da `LOWER(email)` ifodasi bo'yicha `idx_pax_email_lower` expression indeksini yarating.\nManba: `passenger`",
    "taskEn": "S07 Part B 7b (Expression Index): create functional index `idx_pax_email_lower` on `passenger(LOWER(email))` so case-insensitive lookups avoid a full `Seq Scan`.\nTables: `passenger`",
    "taskRu": "S07 Part B 7b (Функциональный индекс): создайте индекс `idx_pax_email_lower` на `passenger(LOWER(email))`, чтобы избежать `Seq Scan`.\nТаблицы: `passenger`",
    "task": "S07 Part B 7b (Expression Index — SARGability): `WHERE LOWER(email) = '...'` so'rovida oddiy indeks ishlamaydi! `passenger` da `LOWER(email)` ifodasi bo'yicha `idx_pax_email_lower` expression indeksini yarating.\nManba: `passenger`"
  },
  {
    "id": 138,
    "sector": 3,
    "difficulty": "Hard",
    "source": "W7 S3 • Partial & Covering Indexes",
    "tables": [
      "booking"
    ],
    "title": "Partial (WHERE) va Covering Indekslar #138",
    "titleEn": "Partial & Covering B-Tree Indexes #138",
    "titleRu": "Частичные (Partial) и покрывающие индексы #138",
    "hint": "`Partial Index` (`CREATE INDEX ... ON t(col) WHERE shart`) kam sonli muhim qatorlarni kichik hajmda indekslaydi; so'rovda ham aynan o'sha `WHERE` sharti bo'lsagina ishlaydi!",
    "hintEn": "A `Partial Index` (`WHERE predicate`) keeps the index compact and fast, and is used only when queries include a matching `WHERE` condition.",
    "hintRu": "Частичный индекс (`WHERE ...`) экономит место и ускоряет поиск, но используется только если запрос содержит подходящее условие `WHERE`.",
    "expectedSql": "CREATE INDEX idx_bk_date_inc ON booking(booked_at) INCLUDE (channel, total_amount)",
    "taskUz": "S07 Part B D5 (`INCLUDE` Covering Index -> `Index Only Scan`): `booking` da `booked_at` kaliti yoniga `INCLUDE (channel, total_amount)` qo'shib, jadvalni o'qimasdan (`Heap Fetches: 0`) javob beruvchi `idx_bk_date_inc` indeksini yarating.\nManba: `booking`",
    "taskEn": "S07 Part B D5 (Covering Index with `INCLUDE`): create `idx_bk_date_inc` on `booking(booked_at) INCLUDE (channel, total_amount)` to enable an `Index Only Scan`.\nTables: `booking`",
    "taskRu": "S07 Part B D5 (Покрывающий индекс `INCLUDE`): создайте `idx_bk_date_inc` на `booking(booked_at) INCLUDE (channel, total_amount)` для `Index Only Scan`.\nТаблицы: `booking`",
    "task": "S07 Part B D5 (`INCLUDE` Covering Index -> `Index Only Scan`): `booking` da `booked_at` kaliti yoniga `INCLUDE (channel, total_amount)` qo'shib, jadvalni o'qimasdan (`Heap Fetches: 0`) javob beruvchi `idx_bk_date_inc` indeksini yarating.\nManba: `booking`"
  },
  {
    "id": 139,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "employee"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #139",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #139",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #139",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "EXPLAIN SELECT emp_id, last_name, salary FROM employee WHERE base_airport = 'LHR'",
    "taskUz": "Indeks ochishdan OLDIN ijro rejasini baholash uchun `employee` jadvalidagi `base_airport = 'LHR'` (`emp_id`, `last_name`, `salary`) so'rovi oldiga `EXPLAIN` qo'shib rejasini ko'ring.\nManba: `employee`",
    "taskEn": "Run `EXPLAIN` (estimated plan only) on `SELECT emp_id, last_name, salary FROM employee WHERE base_airport = 'LHR'`.\nTables: `employee`",
    "taskRu": "Запустите `EXPLAIN` для запроса `SELECT emp_id, last_name, salary FROM employee WHERE base_airport = 'LHR'`.\nТаблицы: `employee`",
    "task": "Indeks ochishdan OLDIN ijro rejasini baholash uchun `employee` jadvalidagi `base_airport = 'LHR'` (`emp_id`, `last_name`, `salary`) so'rovi oldiga `EXPLAIN` qo'shib rejasini ko'ring.\nManba: `employee`"
  },
  {
    "id": 140,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "flight"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #140",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #140",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #140",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "EXPLAIN (ANALYZE, BUFFERS) SELECT flight_id, flight_no, scheduled_departure FROM flight WHERE status = 'COMPLETED'",
    "taskUz": "Past selektivlik tahlili (`status = 'COMPLETED'`): `flight` da `EXPLAIN (ANALYZE, BUFFERS)` bilan `flight_id`, `flight_no`, `scheduled_departure` so'rovini tekshiring va `Seq Scan` sababini ko'ring.\nManba: `flight`",
    "taskEn": "Inspect low-selectivity `status = 'COMPLETED'` behavior using `EXPLAIN (ANALYZE, BUFFERS) SELECT flight_id, flight_no, scheduled_departure FROM flight WHERE status = 'COMPLETED'`.\nTables: `flight`",
    "taskRu": "Проверьте план для неселективного `status = 'COMPLETED'` через `EXPLAIN (ANALYZE, BUFFERS) SELECT flight_id, flight_no, scheduled_departure FROM flight WHERE status = 'COMPLETED'`.\nТаблицы: `flight`",
    "task": "Past selektivlik tahlili (`status = 'COMPLETED'`): `flight` da `EXPLAIN (ANALYZE, BUFFERS)` bilan `flight_id`, `flight_no`, `scheduled_departure` so'rovini tekshiring va `Seq Scan` sababini ko'ring.\nManba: `flight`"
  },
  {
    "id": 141,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "booking"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #141",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #141",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #141",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "CREATE INDEX idx_bk_p1_ch_time ON booking(channel, booked_at); EXPLAIN (ANALYZE, BUFFERS) SELECT booking_id, booking_ref, booked_at, total_amount FROM booking WHERE channel = 'WEB' AND booked_at >= '2025-01-01' AND booked_at < '2025-04-01' ORDER BY booked_at ASC",
    "taskUz": "2 bosqichli optimizatsiya: avval `booking(channel, booked_at)` ga `idx_bk_p1_ch_time` indeksini yarating, so'ng `channel = 'WEB'` va `2025-01-01..2025-04-01` oralig'idagi buyurtmalar (`booking_id`, `booking_ref`, `booked_at`, `total_amount`, `booked_at` ASC) uchun `EXPLAIN (ANALYZE, BUFFERS)` ni bajaring.\nManba: `booking`",
    "taskEn": "Optimize & verify: create `idx_bk_p1_ch_time` on `booking(channel, booked_at)`, then run `EXPLAIN (ANALYZE, BUFFERS)` for `WEB` bookings in Q1 2025 ordered by `booked_at ASC`.\nTables: `booking`",
    "taskRu": "Оптимизация в 2 шага: создайте `idx_bk_p1_ch_time` на `booking(channel, booked_at)` и запустите `EXPLAIN (ANALYZE, BUFFERS)` для броней `'WEB'` за Q1 2025 (`booked_at` ASC).\nТаблицы: `booking`",
    "task": "2 bosqichli optimizatsiya: avval `booking(channel, booked_at)` ga `idx_bk_p1_ch_time` indeksini yarating, so'ng `channel = 'WEB'` va `2025-01-01..2025-04-01` oralig'idagi buyurtmalar (`booking_id`, `booking_ref`, `booked_at`, `total_amount`, `booked_at` ASC) uchun `EXPLAIN (ANALYZE, BUFFERS)` ni bajaring.\nManba: `booking`"
  },
  {
    "id": 142,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "employee"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #142",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #142",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #142",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "CREATE INDEX idx_emp_p2_base_hire ON employee(base_airport, hire_date); EXPLAIN (ANALYZE, BUFFERS) SELECT emp_id, last_name, hire_date, salary FROM employee WHERE base_airport = 'LHR' AND hire_date >= '2015-01-01' ORDER BY hire_date ASC",
    "taskUz": "2 bosqichli optimizatsiya: `employee(base_airport, hire_date)` indeksini (`idx_emp_p2_base_hire`) yarating va `'LHR'` bazasida `hire_date >= '2015-01-01'` xodimlari (`emp_id`, `last_name`, `hire_date`, `salary`, `hire_date` ASC) rejasini `EXPLAIN (ANALYZE, BUFFERS)` bilan tekshiring.\nManba: `employee`",
    "taskEn": "Create index `idx_emp_p2_base_hire` on `employee(base_airport, hire_date)` and inspect `EXPLAIN (ANALYZE, BUFFERS)` for `'LHR'` staff hired on or after `'2015-01-01'` sorted by `hire_date ASC`.\nTables: `employee`",
    "taskRu": "Создайте индекс `idx_emp_p2_base_hire` на `employee(base_airport, hire_date)` и проверьте план `EXPLAIN (ANALYZE, BUFFERS)` для базы `'LHR'` с `hire_date >= '2015-01-01'`.\nТаблицы: `employee`",
    "task": "2 bosqichli optimizatsiya: `employee(base_airport, hire_date)` indeksini (`idx_emp_p2_base_hire`) yarating va `'LHR'` bazasida `hire_date >= '2015-01-01'` xodimlari (`emp_id`, `last_name`, `hire_date`, `salary`, `hire_date` ASC) rejasini `EXPLAIN (ANALYZE, BUFFERS)` bilan tekshiring.\nManba: `employee`"
  },
  {
    "id": 143,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "maintenance_event"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #143",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #143",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #143",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "CREATE INDEX idx_maint_p3_type_date ON maintenance_event(event_type, event_date); EXPLAIN (ANALYZE, BUFFERS) SELECT event_id, aircraft_id, event_date, cost FROM maintenance_event WHERE event_type = 'AOG' AND event_date >= '2025-07-01' AND event_date < '2025-10-01' ORDER BY event_date ASC",
    "taskUz": "2 bosqichli optimizatsiya: `maintenance_event(event_type, event_date)` indeksini yarating va 2025 Q3 `'AOG'` hodisalari (`event_id`, `aircraft_id`, `event_date`, `cost`, `event_date` ASC) uchun `EXPLAIN (ANALYZE, BUFFERS)` ni bajaring.\nManba: `maintenance_event`",
    "taskEn": "Create `idx_maint_p3_type_date` on `maintenance_event(event_type, event_date)` and run `EXPLAIN (ANALYZE, BUFFERS)` on Q3 2025 `'AOG'` events ordered by `event_date ASC`.\nTables: `maintenance_event`",
    "taskRu": "Создайте индекс `idx_maint_p3_type_date` на `maintenance_event(event_type, event_date)` и выполните `EXPLAIN (ANALYZE, BUFFERS)` для событий `'AOG'` за Q3 2025.\nТаблицы: `maintenance_event`",
    "task": "2 bosqichli optimizatsiya: `maintenance_event(event_type, event_date)` indeksini yarating va 2025 Q3 `'AOG'` hodisalari (`event_id`, `aircraft_id`, `event_date`, `cost`, `event_date` ASC) uchun `EXPLAIN (ANALYZE, BUFFERS)` ni bajaring.\nManba: `maintenance_event`"
  },
  {
    "id": 144,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "flight"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #144",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #144",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #144",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "CREATE INDEX idx_flt_p4_sched_status ON flight(scheduled_departure, status); EXPLAIN (ANALYZE, BUFFERS) SELECT flight_id, flight_no, scheduled_departure FROM flight WHERE status = 'COMPLETED' AND scheduled_departure >= '2025-01-01' AND scheduled_departure < '2025-02-01' ORDER BY scheduled_departure ASC",
    "taskUz": "Mock 1 Q10 namunasi: selektiv `scheduled_departure` ni birinchi qo'yib `flight(scheduled_departure, status)` indeksini yarating va 2025-yil yanvar `'COMPLETED'` reyslari uchun `EXPLAIN (ANALYZE, BUFFERS)` chiqaring.\nManba: `flight`",
    "taskEn": "Mock 1 Q10 pattern: index `flight(scheduled_departure, status)` (selective date first) and run `EXPLAIN (ANALYZE, BUFFERS)` for January 2025 `'COMPLETED'` flights.\nTables: `flight`",
    "taskRu": "Шаблон Mock 1 Q10: создайте индекс `flight(scheduled_departure, status)` и запустите `EXPLAIN (ANALYZE, BUFFERS)` для `'COMPLETED'` рейсов января 2025.\nТаблицы: `flight`",
    "task": "Mock 1 Q10 namunasi: selektiv `scheduled_departure` ni birinchi qo'yib `flight(scheduled_departure, status)` indeksini yarating va 2025-yil yanvar `'COMPLETED'` reyslari uchun `EXPLAIN (ANALYZE, BUFFERS)` chiqaring.\nManba: `flight`"
  },
  {
    "id": 145,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "flight",
      "route"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #145",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #145",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #145",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "CREATE INDEX idx_flt_p5_ac_sched ON flight(aircraft_id, scheduled_departure); EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, f.scheduled_departure, r.origin_code, r.destination_code FROM flight f JOIN route r ON f.route_id = r.route_id WHERE f.aircraft_id = 1 AND f.scheduled_departure >= '2025-01-01' ORDER BY f.scheduled_departure ASC",
    "taskUz": "`flight(aircraft_id, scheduled_departure)` indeksini ochib, `aircraft_id = 1` reyslarini `route` ga JOIN qilgan holda `EXPLAIN (ANALYZE, BUFFERS)` rejasini ko'ring.\nManba: `flight, route`",
    "taskEn": "Create `idx_flt_p5_ac_sched` on `flight(aircraft_id, scheduled_departure)` and run `EXPLAIN (ANALYZE, BUFFERS)` joining `flight` and `route` for `aircraft_id = 1` in 2025.\nTables: `flight, route`",
    "taskRu": "Создайте индекс `idx_flt_p5_ac_sched` на `flight(aircraft_id, scheduled_departure)` и проверьте план `EXPLAIN (ANALYZE, BUFFERS)` для `aircraft_id = 1` с `JOIN route`.\nТаблицы: `flight, route`",
    "task": "`flight(aircraft_id, scheduled_departure)` indeksini ochib, `aircraft_id = 1` reyslarini `route` ga JOIN qilgan holda `EXPLAIN (ANALYZE, BUFFERS)` rejasini ko'ring.\nManba: `flight, route`"
  },
  {
    "id": 146,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "ticket"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #146",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #146",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #146",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "CREATE INDEX idx_tkt_p6_cls_flt ON ticket(fare_class, flight_id); EXPLAIN (ANALYZE, BUFFERS) SELECT ticket_id, flight_id, price FROM ticket WHERE fare_class = 'BUSINESS' AND checked_in = true ORDER BY flight_id ASC",
    "taskUz": "`ticket(fare_class, flight_id)` indeksini yaratib, ro'yxatdan o'tgan `'BUSINESS'` chiptalari (`ticket_id`, `flight_id`, `price`, `flight_id` ASC) bo'yicha `EXPLAIN (ANALYZE, BUFFERS)` ni bajaring.\nManba: `ticket`",
    "taskEn": "Create `idx_tkt_p6_cls_flt` on `ticket(fare_class, flight_id)` and inspect `EXPLAIN (ANALYZE, BUFFERS)` for checked-in `'BUSINESS'` tickets sorted by `flight_id ASC`.\nTables: `ticket`",
    "taskRu": "Создайте индекс `idx_tkt_p6_cls_flt` на `ticket(fare_class, flight_id)` и проверьте `EXPLAIN (ANALYZE, BUFFERS)` для `'BUSINESS'` билетов с `checked_in = true`.\nТаблицы: `ticket`",
    "task": "`ticket(fare_class, flight_id)` indeksini yaratib, ro'yxatdan o'tgan `'BUSINESS'` chiptalari (`ticket_id`, `flight_id`, `price`, `flight_id` ASC) bo'yicha `EXPLAIN (ANALYZE, BUFFERS)` ni bajaring.\nManba: `ticket`"
  },
  {
    "id": 147,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "route"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #147",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #147",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #147",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "CREATE INDEX idx_rt_p7_orig_dist ON route(origin_code, distance_km); EXPLAIN (ANALYZE, BUFFERS) SELECT route_id, origin_code, destination_code, distance_km FROM route WHERE origin_code = 'LHR' AND distance_km >= 3000 ORDER BY distance_km DESC",
    "taskUz": "`route(origin_code, distance_km)` indeksini yaratib, `'LHR'` dan `3000` km dan uzoq yo'nalishlar bo'yicha `EXPLAIN (ANALYZE, BUFFERS)` ni bajaring.\nManba: `route`",
    "taskEn": "Create `idx_rt_p7_orig_dist` on `route(origin_code, distance_km)` and run `EXPLAIN (ANALYZE, BUFFERS)` for `origin_code = 'LHR'` routes `>= 3000` km.\nTables: `route`",
    "taskRu": "Создайте индекс `idx_rt_p7_orig_dist` на `route(origin_code, distance_km)` и выполните `EXPLAIN (ANALYZE, BUFFERS)` для вылетов из `'LHR'` от `3000` км.\nТаблицы: `route`",
    "task": "`route(origin_code, distance_km)` indeksini yaratib, `'LHR'` dan `3000` km dan uzoq yo'nalishlar bo'yicha `EXPLAIN (ANALYZE, BUFFERS)` ni bajaring.\nManba: `route`"
  },
  {
    "id": 148,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "maintenance_event"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #148",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #148",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #148",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "CREATE INDEX idx_maint_p8_partial ON maintenance_event(aircraft_id, event_date) WHERE engineer_id IS NOT NULL; EXPLAIN (ANALYZE, BUFFERS) SELECT event_id, event_date, event_type, cost FROM maintenance_event WHERE engineer_id IS NOT NULL AND aircraft_id = 13 AND event_date >= '2025-01-01' ORDER BY event_date ASC",
    "taskUz": "Partial Index + `EXPLAIN`: `WHERE engineer_id IS NOT NULL` qisman indeksini `(aircraft_id, event_date)` da yarating va aynan shu `WHERE` shartli `aircraft_id = 13` so'rovi ustida `EXPLAIN (ANALYZE, BUFFERS)` ni ishga tushiring.\nManba: `maintenance_event`",
    "taskEn": "Create partial index on `maintenance_event(aircraft_id, event_date) WHERE engineer_id IS NOT NULL` and run `EXPLAIN (ANALYZE, BUFFERS)` with the matching predicate for `aircraft_id = 13`.\nTables: `maintenance_event`",
    "taskRu": "Создайте частичный индекс `WHERE engineer_id IS NOT NULL` на `maintenance_event(aircraft_id, event_date)` и выполните `EXPLAIN (ANALYZE, BUFFERS)` для `aircraft_id = 13`.\nТаблицы: `maintenance_event`",
    "task": "Partial Index + `EXPLAIN`: `WHERE engineer_id IS NOT NULL` qisman indeksini `(aircraft_id, event_date)` da yarating va aynan shu `WHERE` shartli `aircraft_id = 13` so'rovi ustida `EXPLAIN (ANALYZE, BUFFERS)` ni ishga tushiring.\nManba: `maintenance_event`"
  },
  {
    "id": 149,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "flight",
      "aircraft"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #149",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #149",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #149",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "CREATE INDEX idx_flt_p9_cap_sched ON flight(captain_id, scheduled_departure); EXPLAIN (ANALYZE, BUFFERS) SELECT f.flight_no, f.scheduled_departure, a.registration FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE f.captain_id = 313 AND f.scheduled_departure >= '2025-01-01' ORDER BY f.scheduled_departure ASC",
    "taskUz": "`flight(captain_id, scheduled_departure)` indeksini yaratib, `captain_id = 313` ning 2025-yilgi reyslari uchun `aircraft` bilan JOIN rejasini `EXPLAIN (ANALYZE, BUFFERS)` orqali ko'ring.\nManba: `flight, aircraft`",
    "taskEn": "Create `idx_flt_p9_cap_sched` on `flight(captain_id, scheduled_departure)` and inspect `EXPLAIN (ANALYZE, BUFFERS)` for `captain_id = 313` joined with `aircraft`.\nTables: `flight, aircraft`",
    "taskRu": "Создайте индекс `idx_flt_p9_cap_sched` и проверьте план `EXPLAIN (ANALYZE, BUFFERS)` для рейсов капитана `313` с `JOIN aircraft`.\nТаблицы: `flight, aircraft`",
    "task": "`flight(captain_id, scheduled_departure)` indeksini yaratib, `captain_id = 313` ning 2025-yilgi reyslari uchun `aircraft` bilan JOIN rejasini `EXPLAIN (ANALYZE, BUFFERS)` orqali ko'ring.\nManba: `flight, aircraft`"
  },
  {
    "id": 150,
    "sector": 3,
    "difficulty": "Pro",
    "source": "W7 S3 • EXPLAIN (ANALYZE, BUFFERS) Tuning",
    "tables": [
      "passenger",
      "booking"
    ],
    "title": "EXPLAIN (ANALYZE, BUFFERS) va Optimizatsiya #150",
    "titleEn": "EXPLAIN (ANALYZE, BUFFERS) Tuning #150",
    "titleRu": "Тюнинг с EXPLAIN (ANALYZE, BUFFERS) #150",
    "hint": "Nuqta-vergul `;` bilan ketma-ket `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` yozing — `Bitmap Index Scan` ko'rinsin!",
    "hintEn": "Run `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` separated by `;` to switch from `Seq Scan` to index-assisted scan.",
    "hintRu": "Запустите `CREATE INDEX ...; EXPLAIN (ANALYZE, BUFFERS) SELECT ...` через `;`, чтобы увидеть переход от `Seq Scan` к индексному сканированию.",
    "expectedSql": "CREATE INDEX idx_pax_p10_cc ON passenger(country_code, frequent_flyer_tier); EXPLAIN (ANALYZE, BUFFERS) SELECT p.passenger_id, p.last_name, b.booking_ref, b.total_amount FROM passenger p JOIN booking b ON b.passenger_id = p.passenger_id WHERE p.country_code = 'GB' AND p.frequent_flyer_tier = 'GOLD' ORDER BY b.total_amount DESC",
    "taskUz": "`passenger(country_code, frequent_flyer_tier)` indeksini yarating va `'GB'` davlatidagi `'GOLD'` yo'lovchilar buyurtmalari rejasini `EXPLAIN (ANALYZE, BUFFERS)` bilan tahlil qiling.\nManba: `passenger, booking`",
    "taskEn": "Create `idx_pax_p10_cc` on `passenger(country_code, frequent_flyer_tier)` and inspect `EXPLAIN (ANALYZE, BUFFERS)` for `'GB'` `'GOLD'` passengers joined with `booking`.\nTables: `passenger, booking`",
    "taskRu": "Создайте индекс `idx_pax_p10_cc` на `passenger(country_code, frequent_flyer_tier)` и проанализируйте план `EXPLAIN (ANALYZE, BUFFERS)` для `'GOLD'` пассажиров из `'GB'`.\nТаблицы: `passenger, booking`",
    "task": "`passenger(country_code, frequent_flyer_tier)` indeksini yarating va `'GB'` davlatidagi `'GOLD'` yo'lovchilar buyurtmalari rejasini `EXPLAIN (ANALYZE, BUFFERS)` bilan tahlil qiling.\nManba: `passenger, booking`"
  }
];
