/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 3 (101–150)
 * Trilingual (UZ / RU / EN)
 */
(function (root) {
  const list = [
  {
    "id": 101,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Bonus Olmaydigan Xodimlar (bonus IS NULL)",
    "story": "Mock Q3 asosi: Bonus sxemasiga kirmagan (`NULL`) xodimlarni topamiz. Eslatma: `bonus = NULL` ishlamaydi!",
    "taskUz": "`bonus IS NULL` bo'lgan xodimlarning `first_name`, `last_name`, `job_title`, `salary` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, job_title, salary FROM employee WHERE bonus IS NULL ORDER BY last_name",
    "hint": "Har doim `bonus IS NULL` ishlating (`= NULL` emas!).",
    "tags": [
      "IS_NULL",
      "3VL",
      "MOCK_Q3"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title, salary FROM employee WHERE bonus IS NULL ORDER BY last_name"
    ],
    "task": "`bonus IS NULL` bo'lgan xodimlarning `first_name`, `last_name`, `job_title`, `salary` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "Har doim `bonus IS NULL` ishlating (`= NULL` emas!).",
    "titleEn": "Bonus without employees (bonus IS NULL)",
    "titleRu": "Bonus не получающие сотрудники (bonus IS NULL)",
    "taskEn": "`bonus IS NULL` with / matching employees `first_name`, `last_name`, `job_title`, `salary` columns `last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`bonus IS NULL` с сотрудники `first_name`, `last_name`, `job_title`, `salary` столбцы `last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "every doim `bonus IS NULL` use (`= NULL` not!).",
    "hintRu": "каждый doim `bonus IS NULL` использовать (`= NULL` не!).",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 102,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Bonus Sxemasida Bo'lib, 0 Olgan Xodimlar (bonus = 0)",
    "story": "`bonus = 0` bu NULL emas — ular dasturda bor, lekin 0.00 olgan!",
    "taskUz": "`bonus = 0` bo'lgan xodimlarning `first_name`, `last_name`, `job_title`, `salary`, `bonus` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, job_title, salary, bonus FROM employee WHERE bonus = 0 ORDER BY last_name",
    "hint": "`WHERE bonus = 0` aynan nol olganlarni topadi.",
    "tags": [
      "ZERO_VS_NULL",
      "WHERE",
      "MOCK_Q3"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title, salary, bonus FROM employee WHERE bonus = 0 ORDER BY last_name"
    ],
    "task": "`bonus = 0` bo'lgan xodimlarning `first_name`, `last_name`, `job_title`, `salary`, `bonus` ustunlarini chiqaring.",
    "explanation": "`WHERE bonus = 0` aynan nol olganlarni topadi.",
    "titleEn": "Bonus schema being, 0 retrieve employees (bonus = 0)",
    "titleRu": "Bonus схема будучи, 0 получить сотрудники (bonus = 0)",
    "taskEn": "`bonus = 0` with / matching employees `first_name`, `last_name`, `job_title`, `salary`, `bonus` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`bonus = 0` с сотрудники `first_name`, `last_name`, `job_title`, `salary`, `bonus` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE bonus = 0` exact zero olganlarni find.",
    "hintRu": "`WHERE bonus = 0` именно ноль olganlarni найти.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 103,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Bonus Sxemasiga Kirgan Barcha Xodimlar (bonus IS NOT NULL)",
    "story": "0.00 olganlarni ham qo'shgan holda, bonus dasturiga a'zo barcha xodimlarni ko'ramiz.",
    "taskUz": "`bonus IS NOT NULL` bo'lgan xodimlarning `last_name`, `job_title`, `salary`, `bonus` ustunlarini `bonus DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, bonus FROM employee WHERE bonus IS NOT NULL ORDER BY bonus DESC, last_name",
    "hint": "`WHERE bonus IS NOT NULL` yozing.",
    "tags": [
      "IS_NOT_NULL",
      "MOCK_Q3"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, bonus FROM employee WHERE bonus IS NOT NULL ORDER BY bonus DESC, last_name"
    ],
    "task": "`bonus IS NOT NULL` bo'lgan xodimlarning `last_name`, `job_title`, `salary`, `bonus` ustunlarini `bonus DESC` chiqaring.",
    "explanation": "`WHERE bonus IS NOT NULL` yozing.",
    "titleEn": "Bonus schema included all employees (bonus IS NOT NULL)",
    "titleRu": "Bonus схема входить все сотрудники (bonus IS NOT NULL)",
    "taskEn": "`bonus IS NOT NULL` with / matching employees `last_name`, `job_title`, `salary`, `bonus` columns `bonus DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`bonus IS NOT NULL` с сотрудники `last_name`, `job_title`, `salary`, `bonus` столбцы `bonus DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE bonus IS NOT NULL` write.",
    "hintRu": "`WHERE bonus IS NOT NULL` написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 104,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Omborxonada Saqlanayotgan Samolyotlar (home_base IS NULL)",
    "story": "`aircraft` jadvalida `STORED` samolyotlarning bazasi `NULL` qilib belgilangan.",
    "taskUz": "`home_base IS NULL` bo'lgan samolyotlarning `registration`, `type_code`, `status`, `delivery_date` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, status, delivery_date FROM aircraft WHERE home_base IS NULL ORDER BY registration",
    "hint": "`WHERE home_base IS NULL`.",
    "tags": [
      "IS_NULL",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, type_code, status, delivery_date FROM aircraft WHERE home_base IS NULL ORDER BY registration"
    ],
    "task": "`home_base IS NULL` bo'lgan samolyotlarning `registration`, `type_code`, `status`, `delivery_date` ustunlarini chiqaring.",
    "explanation": "`WHERE home_base IS NULL`.",
    "titleEn": "Omborxonada Saqlanayotgan aircraft (home_base IS NULL)",
    "titleRu": "Omborxonada Saqlanayotgan самолёты (home_base IS NULL)",
    "taskEn": "`home_base IS NULL` with / matching aircraft `registration`, `type_code`, `status`, `delivery_date` columns display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`home_base IS NULL` с самолёты `registration`, `type_code`, `status`, `delivery_date` столбцы вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`WHERE home_base IS NULL`.",
    "hintRu": "`WHERE home_base IS NULL`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 105,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Rahbari Yo'q Xodim (CEO: manager_id IS NULL)",
    "story": "Tashkiliy ierarxiyaning eng tepasida turuvchi `manager_id IS NULL` shaxsni aniqlang.",
    "taskUz": "`manager_id IS NULL` bo'lgan xodimning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE manager_id IS NULL",
    "hint": "`WHERE manager_id IS NULL`.",
    "tags": [
      "IS_NULL",
      "CEO"
    ],
    "solutions": [
      "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE manager_id IS NULL"
    ],
    "task": "`manager_id IS NULL` bo'lgan xodimning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring.",
    "explanation": "`WHERE manager_id IS NULL`.",
    "titleEn": "Rahbari absent employees (CEO: manager_id IS NULL)",
    "titleRu": "Rahbari нет сотрудники (CEO: manager_id IS NULL)",
    "taskEn": "`manager_id IS NULL` with / matching employees `emp_id`, `first_name`, `last_name`, `job_title`, `salary` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`manager_id IS NULL` с сотрудники `emp_id`, `first_name`, `last_name`, `job_title`, `salary` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE manager_id IS NULL`.",
    "hintRu": "`WHERE manager_id IS NULL`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 106,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Tashqi Pudratchilar Bajargan Ta'mirlar (engineer_id IS NULL)",
    "story": "`maintenance_event` da `engineer_id IS NULL` bo'lsa, ish tashqi pudratchiga berilgan.",
    "taskUz": "`engineer_id IS NULL` va `cost > 30000` bo'lgan ta'mirlash hodisalarining `event_id`, `aircraft_id`, `event_type`, `cost` ustunlarini `cost DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, aircraft_id, event_type, cost FROM maintenance_event WHERE engineer_id IS NULL AND cost > 30000 ORDER BY cost DESC",
    "hint": "`WHERE engineer_id IS NULL AND cost > 30000`.",
    "tags": [
      "IS_NULL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, aircraft_id, event_type, cost FROM maintenance_event WHERE engineer_id IS NULL AND cost > 30000 ORDER BY cost DESC"
    ],
    "task": "`engineer_id IS NULL` va `cost > 30000` bo'lgan ta'mirlash hodisalarining `event_id`, `aircraft_id`, `event_type`, `cost` ustunlarini `cost DESC` chiqaring.",
    "explanation": "`WHERE engineer_id IS NULL AND cost > 30000`.",
    "titleEn": "outer contractor execute maintenance (engineer_id IS NULL)",
    "titleRu": "внешний подрядчик выполнить техобслуживание (engineer_id IS NULL)",
    "taskEn": "`engineer_id IS NULL` and `cost > 30000` with / matching maintenance events `event_id`, `aircraft_id`, `event_type`, `cost` columns `cost DESC` display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`engineer_id IS NULL` и `cost > 30000` с техобслуживание события `event_id`, `aircraft_id`, `event_type`, `cost` столбцы `cost DESC` вывести. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`WHERE engineer_id IS NULL AND cost > 30000`.",
    "hintRu": "`WHERE engineer_id IS NULL AND cost > 30000`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 107,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Ro'yxatdan O'tmagan Chiptalar (seat_no IS NULL)",
    "story": "Chipta sotilgan, lekin o'rindiq (`seat_no`) hali biriktirilmagan chiptalarni topamiz.",
    "taskUz": "`seat_no IS NULL` bo'lgan chiptalarning `ticket_id`, `booking_id`, `flight_id`, `fare_class`, `price` ustunlarini `price DESC` saralab `LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, booking_id, flight_id, fare_class, price FROM ticket WHERE seat_no IS NULL ORDER BY price DESC LIMIT 20",
    "hint": "`WHERE seat_no IS NULL` ishlating.",
    "tags": [
      "IS_NULL",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, booking_id, flight_id, fare_class, price FROM ticket WHERE seat_no IS NULL ORDER BY price DESC LIMIT 20"
    ],
    "task": "`seat_no IS NULL` bo'lgan chiptalarning `ticket_id`, `booking_id`, `flight_id`, `fare_class`, `price` ustunlarini `price DESC` saralab `LIMIT 20` chiqaring.",
    "explanation": "`WHERE seat_no IS NULL` ishlating.",
    "titleEn": "unregistered tickets (seat_no IS NULL)",
    "titleRu": "незарегистрированных билеты (seat_no IS NULL)",
    "taskEn": "`seat_no IS NULL` with / matching tickets `ticket_id`, `booking_id`, `flight_id`, `fare_class`, `price` columns `price DESC` sort `LIMIT 20` display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`seat_no IS NULL` с билеты `ticket_id`, `booking_id`, `flight_id`, `fare_class`, `price` столбцы `price DESC` сортировать `LIMIT 20` вывести. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`WHERE seat_no IS NULL` use.",
    "hintRu": "`WHERE seat_no IS NULL` использовать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 108,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Bagaji Yo'q Chiptalar (baggage_kg IS NULL)",
    "story": "Qo'shimcha yuk sotib olmagan (`baggage_kg IS NULL`) yo'lovchilarning `PREMIUM` chiptalari.",
    "taskUz": "`baggage_kg IS NULL` va `fare_class = 'PREMIUM'` bo'lgan chiptalarning `ticket_id`, `flight_id`, `price`, `checked_in` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, flight_id, price, checked_in FROM ticket WHERE baggage_kg IS NULL AND fare_class = 'PREMIUM' ORDER BY ticket_id",
    "hint": "`WHERE baggage_kg IS NULL AND fare_class = 'PREMIUM'`.",
    "tags": [
      "IS_NULL",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, flight_id, price, checked_in FROM ticket WHERE baggage_kg IS NULL AND fare_class = 'PREMIUM' ORDER BY ticket_id"
    ],
    "task": "`baggage_kg IS NULL` va `fare_class = 'PREMIUM'` bo'lgan chiptalarning `ticket_id`, `flight_id`, `price`, `checked_in` ustunlarini chiqaring.",
    "explanation": "`WHERE baggage_kg IS NULL AND fare_class = 'PREMIUM'`.",
    "titleEn": "baggage absent tickets (baggage_kg IS NULL)",
    "titleRu": "багаж нет билеты (baggage_kg IS NULL)",
    "taskEn": "`baggage_kg IS NULL` and `fare_class = 'PREMIUM'` with / matching tickets `ticket_id`, `flight_id`, `price`, `checked_in` columns display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`baggage_kg IS NULL` и `fare_class = 'PREMIUM'` с билеты `ticket_id`, `flight_id`, `price`, `checked_in` столбцы вывести. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`WHERE baggage_kg IS NULL AND fare_class = 'PREMIUM'`.",
    "hintRu": "`WHERE baggage_kg IS NULL AND fare_class = 'PREMIUM'`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 109,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Amalda Uchmagan Parvozlar (actual_departure IS NULL)",
    "story": "Bekor qilingan yoki hali uchmagan reyslarda `actual_departure` ustuni `NULL` bo'ladi.",
    "taskUz": "`actual_departure IS NULL` bo'lgan parvozlarning `flight_no`, `status`, `scheduled_departure` ustunlarini `scheduled_departure` bo'yicha `LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "SELECT flight_no, status, scheduled_departure FROM flight WHERE actual_departure IS NULL ORDER BY scheduled_departure LIMIT 20",
    "hint": "`WHERE actual_departure IS NULL`.",
    "tags": [
      "IS_NULL",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT flight_no, status, scheduled_departure FROM flight WHERE actual_departure IS NULL ORDER BY scheduled_departure LIMIT 20"
    ],
    "task": "`actual_departure IS NULL` bo'lgan parvozlarning `flight_no`, `status`, `scheduled_departure` ustunlarini `scheduled_departure` bo'yicha `LIMIT 20` chiqaring.",
    "explanation": "`WHERE actual_departure IS NULL`.",
    "titleEn": "Amalda departed flights (actual_departure IS NULL)",
    "titleRu": "Amalda вылетел рейсы (actual_departure IS NULL)",
    "taskEn": "`actual_departure IS NULL` with / matching flights `flight_no`, `status`, `scheduled_departure` columns `scheduled_departure` by `LIMIT 20` display. 📋 **Source Table(s):** `flight`",
    "taskRu": "`actual_departure IS NULL` с рейсы `flight_no`, `status`, `scheduled_departure` столбцы `scheduled_departure` по `LIMIT 20` вывести. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`WHERE actual_departure IS NULL`.",
    "hintRu": "`WHERE actual_departure IS NULL`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 110,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Email va Loyalty Darajasi Bor Yo'lovchilar",
    "story": "Ikkala maydoni ham to'ldirilgan faol mijozlarni ajratamiz.",
    "taskUz": "`email IS NOT NULL AND frequent_flyer_tier IS NOT NULL` shartiga mos yo'lovchilarning `first_name`, `last_name`, `email`, `frequent_flyer_tier` ustunlarini `passenger_id` bo'yicha `LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT first_name, last_name, email, frequent_flyer_tier FROM passenger WHERE email IS NOT NULL AND frequent_flyer_tier IS NOT NULL ORDER BY passenger_id LIMIT 20",
    "hint": "Har ikkala ustun uchun `IS NOT NULL` tekshiring.",
    "tags": [
      "IS_NOT_NULL",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT first_name, last_name, email, frequent_flyer_tier FROM passenger WHERE email IS NOT NULL AND frequent_flyer_tier IS NOT NULL ORDER BY passenger_id LIMIT 20"
    ],
    "task": "`email IS NOT NULL AND frequent_flyer_tier IS NOT NULL` shartiga mos yo'lovchilarning `first_name`, `last_name`, `email`, `frequent_flyer_tier` ustunlarini `passenger_id` bo'yicha `LIMIT 20` chiqaring.",
    "explanation": "Har ikkala ustun uchun `IS NOT NULL` tekshiring.",
    "titleEn": "Email and Loyalty level present passengers",
    "titleRu": "Email и Loyalty уровень есть пассажиры",
    "taskEn": "`email IS NOT NULL AND frequent_flyer_tier IS NOT NULL` condition matching passengers `first_name`, `last_name`, `email`, `frequent_flyer_tier` columns `passenger_id` by `LIMIT 20` display. 📋 **Source Table(s):** `passenger`",
    "taskRu": "`email IS NOT NULL AND frequent_flyer_tier IS NOT NULL` условие подходящий пассажиры `first_name`, `last_name`, `email`, `frequent_flyer_tier` столбцы `passenger_id` по `LIMIT 20` вывести. 📋 **Исходные таблицы:** `passenger`",
    "hintEn": "every both columns for `IS NOT NULL` check.",
    "hintRu": "каждый оба столбцы для `IS NOT NULL` проверить.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 111,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "COALESCE Asosi: Bo'sh Bonusni 0 Qilish",
    "story": "Agar `bonus` `NULL` bo'lsa, `salary + bonus` ham `NULL` bo'lib qoladi! `COALESCE(bonus, 0)` bilan tuzatamiz.",
    "taskUz": "Barcha `MANAGER` xodimlar uchun `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus FROM employee WHERE job_title = 'MANAGER' ORDER BY last_name",
    "hint": "`COALESCE(bonus, 0)` NULL ni 0 ga almashtiradi.",
    "tags": [
      "COALESCE",
      "EMPLOYEE",
      "MOCK_Q3"
    ],
    "solutions": [
      "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus FROM employee WHERE job_title = 'MANAGER' ORDER BY last_name"
    ],
    "task": "Barcha `MANAGER` xodimlar uchun `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "`COALESCE(bonus, 0)` NULL ni 0 ga almashtiradi.",
    "titleEn": "COALESCE basics: empty bonus 0 do / make",
    "titleRu": "COALESCE основы: пустой бонус 0 сделайте",
    "taskEn": "all `MANAGER` employees for `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus` columns `last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "все `MANAGER` сотрудники для `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus` столбцы `last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`COALESCE(bonus, 0)` NULL ni 0 to replace.",
    "hintRu": "`COALESCE(bonus, 0)` NULL ni 0 в заменить.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 112,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "COALESCE Matn Uchun: home_base -> 'STORED'",
    "story": "Bazasi `NULL` bo'lgan samolyotlar uchun `'STORED'` yozuvini chiqaring.",
    "taskUz": "Barcha samolyotlar uchun `registration`, `status`, `COALESCE(home_base, 'STORED') AS base_display` ustunlarini `registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, status, COALESCE(home_base, 'STORED') AS base_display FROM aircraft ORDER BY registration",
    "hint": "`COALESCE(home_base, 'STORED')` yozing.",
    "tags": [
      "COALESCE",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, status, COALESCE(home_base, 'STORED') AS base_display FROM aircraft ORDER BY registration"
    ],
    "task": "Barcha samolyotlar uchun `registration`, `status`, `COALESCE(home_base, 'STORED') AS base_display` ustunlarini `registration` bo'yicha chiqaring.",
    "explanation": "`COALESCE(home_base, 'STORED')` yozing.",
    "titleEn": "COALESCE text for: home_base -> 'STORED'",
    "titleRu": "COALESCE текст для: home_base -> 'STORED'",
    "taskEn": "all aircraft for `registration`, `status`, `COALESCE(home_base, 'STORED') AS base_display` columns `registration` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "все самолёты для `registration`, `status`, `COALESCE(home_base, 'STORED') AS base_display` столбцы `registration` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`COALESCE(home_base, 'STORED')` write.",
    "hintRu": "`COALESCE(home_base, 'STORED')` написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 113,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "COALESCE: Loyalty Darajasi -> 'STANDARD'",
    "story": "Frequent flyer darajasi yo'q (`NULL`) yo'lovchilarni `'STANDARD'` deb ko'rsating.",
    "taskUz": "`country_code = 'UZ'` yo'lovchilar uchun `first_name`, `last_name`, `COALESCE(frequent_flyer_tier, 'STANDARD') AS tier` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT first_name, last_name, COALESCE(frequent_flyer_tier, 'STANDARD') AS tier FROM passenger WHERE country_code = 'UZ' ORDER BY last_name",
    "hint": "`COALESCE(frequent_flyer_tier, 'STANDARD')`.",
    "tags": [
      "COALESCE",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT first_name, last_name, COALESCE(frequent_flyer_tier, 'STANDARD') AS tier FROM passenger WHERE country_code = 'UZ' ORDER BY last_name"
    ],
    "task": "`country_code = 'UZ'` yo'lovchilar uchun `first_name`, `last_name`, `COALESCE(frequent_flyer_tier, 'STANDARD') AS tier` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "`COALESCE(frequent_flyer_tier, 'STANDARD')`.",
    "titleEn": "COALESCE: Loyalty level -> 'STANDARD'",
    "titleRu": "COALESCE: Loyalty уровень -> 'STANDARD'",
    "taskEn": "`country_code = 'UZ'` passengers for `first_name`, `last_name`, `COALESCE(frequent_flyer_tier, 'STANDARD') AS tier` columns `last_name` ordered by it. 📋 **Source Table(s):** `passenger`",
    "taskRu": "`country_code = 'UZ'` пассажиры для `first_name`, `last_name`, `COALESCE(frequent_flyer_tier, 'STANDARD') AS tier` столбцы `last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `passenger`",
    "hintEn": "`COALESCE(frequent_flyer_tier, 'STANDARD')`.",
    "hintRu": "`COALESCE(frequent_flyer_tier, 'STANDARD')`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 114,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "COALESCE: Chipta Bagaj Og'irligi -> 0",
    "story": "Bagaj sotib olmagan yo'lovchilar uchun `baggage_kg` ni `0` bilan almashtiring.",
    "taskUz": "`fare_class = 'ECONOMY'` chiptalari uchun `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg` ustunlarini `ticket_id` bo'yicha `LIMIT 25` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, price, COALESCE(baggage_kg, 0) AS bag_kg FROM ticket WHERE fare_class = 'ECONOMY' ORDER BY ticket_id LIMIT 25",
    "hint": "`COALESCE(baggage_kg, 0) AS bag_kg`.",
    "tags": [
      "COALESCE",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, price, COALESCE(baggage_kg, 0) AS bag_kg FROM ticket WHERE fare_class = 'ECONOMY' ORDER BY ticket_id LIMIT 25"
    ],
    "task": "`fare_class = 'ECONOMY'` chiptalari uchun `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg` ustunlarini `ticket_id` bo'yicha `LIMIT 25` chiqaring.",
    "explanation": "`COALESCE(baggage_kg, 0) AS bag_kg`.",
    "titleEn": "COALESCE: tickets baggage Og'irligi -> 0",
    "titleRu": "COALESCE: билеты багаж Og'irligi -> 0",
    "taskEn": "`fare_class = 'ECONOMY'` tickets for `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg` columns `ticket_id` by `LIMIT 25` display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`fare_class = 'ECONOMY'` билеты для `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg` столбцы `ticket_id` по `LIMIT 25` вывести. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`COALESCE(baggage_kg, 0) AS bag_kg`.",
    "hintRu": "`COALESCE(baggage_kg, 0) AS bag_kg`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 115,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "IS DISTINCT FROM: 3-Qiymatli Mantiq Tuzog'idan Qochish",
    "story": "`bonus <> 0` deb yozsangiz, `NULL` xodimlar tushib qoladi! `IS DISTINCT FROM 0` esa `NULL` ni ham `0` dan farqli deb chiqaradi.",
    "taskUz": "`bonus IS DISTINCT FROM 0` va `salary > 100000` bo'lgan xodimlarning `last_name`, `salary`, `bonus` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, bonus FROM employee WHERE bonus IS DISTINCT FROM 0 AND salary > 100000 ORDER BY salary DESC",
    "hint": "`bonus IS DISTINCT FROM 0` NULL qiymatlarni ham saqlab qoladi!",
    "tags": [
      "IS_DISTINCT_FROM",
      "3VL",
      "W4"
    ],
    "solutions": [
      "SELECT last_name, salary, bonus FROM employee WHERE bonus IS DISTINCT FROM 0 AND salary > 100000 ORDER BY salary DESC"
    ],
    "task": "`bonus IS DISTINCT FROM 0` va `salary > 100000` bo'lgan xodimlarning `last_name`, `salary`, `bonus` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`bonus IS DISTINCT FROM 0` NULL qiymatlarni ham saqlab qoladi!",
    "titleEn": "IS DISTINCT FROM: 3-Qiymatli Mantiq trap avoid",
    "titleRu": "IS DISTINCT FROM: 3-Qiymatli Mantiq ловушка избежать",
    "taskEn": "`bonus IS DISTINCT FROM 0` and `salary > 100000` with / matching employees `last_name`, `salary`, `bonus` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`bonus IS DISTINCT FROM 0` и `salary > 100000` с сотрудники `last_name`, `salary`, `bonus` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`bonus IS DISTINCT FROM 0` NULL value also keep remain!",
    "hintRu": "`bonus IS DISTINCT FROM 0` NULL значение также сохранить остаться!",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 116,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Jami To'lov (salary + COALESCE(bonus, 0) AS total_pay)",
    "story": "Endi maosh va bonus yig'indisini hisoblaymiz, bunda NULL bonus 0 ga aylanadi.",
    "taskUz": "`base_airport = 'LHR'` xodimlar uchun `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay` ustunlarini `total_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay FROM employee WHERE base_airport = 'LHR' ORDER BY total_pay DESC",
    "hint": "`salary + COALESCE(bonus, 0) AS total_pay` yozing.",
    "tags": [
      "COALESCE",
      "TOTAL_PAY",
      "MOCK_Q3"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay FROM employee WHERE base_airport = 'LHR' ORDER BY total_pay DESC"
    ],
    "task": "`base_airport = 'LHR'` xodimlar uchun `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay` ustunlarini `total_pay DESC` chiqaring.",
    "explanation": "`salary + COALESCE(bonus, 0) AS total_pay` yozing.",
    "titleEn": "total total pay (salary + COALESCE(bonus, 0) AS total_pay)",
    "titleRu": "итого выплата (salary + COALESCE(bonus, 0) AS total_pay)",
    "taskEn": "`base_airport = 'LHR'` employees for `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay` columns `total_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport = 'LHR'` сотрудники для `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay` столбцы `total_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`salary + COALESCE(bonus, 0) AS total_pay` write.",
    "hintRu": "`salary + COALESCE(bonus, 0) AS total_pay` написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 117,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Bonus Foizini Hisoblash (100.0 * COALESCE(bonus, 0) / salary)",
    "story": "Diqqat! `100` o'rniga `100.0` ko'paytmasini yozmasangiz, ba'zi SQL tizimlarida butun sonli bo'lish (integer division) bo'lib qoladi!",
    "taskUz": "`job_title = 'CAPTAIN'` larning `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE job_title = 'CAPTAIN' ORDER BY bonus_pct DESC, last_name",
    "hint": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`.",
    "tags": [
      "ROUND",
      "PERCENT",
      "MOCK_Q3"
    ],
    "solutions": [
      "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE job_title = 'CAPTAIN' ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`job_title = 'CAPTAIN'` larning `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`.",
    "titleEn": "Bonus percent calculate (100.0 * COALESCE(bonus, 0) / salary)",
    "titleRu": "Bonus процент вычислить (100.0 * COALESCE(bonus, 0) / salary)",
    "taskEn": "`job_title = 'CAPTAIN'` `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` columns `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'CAPTAIN'` `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` столбцы `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`.",
    "hintRu": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 118,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "NULLIF Bilan Nolga Bo'lish Xatosidan Qochish",
    "story": "`NULLIF(bonus, 0)` agar `bonus = 0` bo'lsa `NULL` qaytaradi, bu nolga bo'lish (`ZeroDivisionError`) ni oldini oladi!",
    "taskUz": "`bonus IS NOT NULL` xodimlari uchun `last_name`, `bonus`, `ROUND(salary / NULLIF(bonus, 0), 2) AS salary_to_bonus_ratio` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, bonus, ROUND(salary / NULLIF(bonus, 0), 2) AS salary_to_bonus_ratio FROM employee WHERE bonus IS NOT NULL ORDER BY last_name",
    "hint": "`NULLIF(bonus, 0)` nol bo'lganda xato o'rniga `NULL` beradi.",
    "tags": [
      "NULLIF",
      "ROUND",
      "W4"
    ],
    "solutions": [
      "SELECT last_name, bonus, ROUND(salary / NULLIF(bonus, 0), 2) AS salary_to_bonus_ratio FROM employee WHERE bonus IS NOT NULL ORDER BY last_name"
    ],
    "task": "`bonus IS NOT NULL` xodimlari uchun `last_name`, `bonus`, `ROUND(salary / NULLIF(bonus, 0), 2) AS salary_to_bonus_ratio` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "`NULLIF(bonus, 0)` nol bo'lganda xato o'rniga `NULL` beradi.",
    "titleEn": "NULLIF with zero Bo'lish Xatosidan avoid",
    "titleRu": "NULLIF с ноль Bo'lish Xatosidan избежать",
    "taskEn": "`bonus IS NOT NULL` employees for `last_name`, `bonus`, `ROUND(salary / NULLIF(bonus, 0), 2) AS salary_to_bonus_ratio` columns `last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`bonus IS NOT NULL` сотрудники для `last_name`, `bonus`, `ROUND(salary / NULLIF(bonus, 0), 2) AS salary_to_bonus_ratio` столбцы `last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`NULLIF(bonus, 0)` zero with / matching xato instead of `NULL` give.",
    "hintRu": "`NULLIF(bonus, 0)` ноль с xato вместо `NULL` дать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 119,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "ORDER BY NULLS LAST (Bonus Bo'yicha Saralash)",
    "story": "Kamayish tartibida saralaganda PostgreSQL odatda `NULL` ni eng boshiga qo'yadi. `NULLS LAST` bilan uni oxiriga tushiramiz.",
    "taskUz": "`job_title = 'DIRECTOR'` va `MANAGER` xodimlarini `bonus DESC NULLS LAST, last_name` tartibida (`last_name`, `job_title`, `bonus`) chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, bonus FROM employee WHERE job_title IN ('DIRECTOR', 'MANAGER') ORDER BY bonus DESC NULLS LAST, last_name",
    "hint": "`ORDER BY bonus DESC NULLS LAST, last_name` yozing.",
    "tags": [
      "NULLS_LAST",
      "ORDER_BY",
      "W4"
    ],
    "solutions": [
      "SELECT last_name, job_title, bonus FROM employee WHERE job_title IN ('DIRECTOR', 'MANAGER') ORDER BY bonus DESC NULLS LAST, last_name"
    ],
    "task": "`job_title = 'DIRECTOR'` va `MANAGER` xodimlarini `bonus DESC NULLS LAST, last_name` tartibida (`last_name`, `job_title`, `bonus`) chiqaring.",
    "explanation": "`ORDER BY bonus DESC NULLS LAST, last_name` yozing.",
    "titleEn": "ORDER BY NULLS LAST (Bonus by sort)",
    "titleRu": "ORDER BY NULLS LAST (Bonus по сортировать)",
    "taskEn": "`job_title = 'DIRECTOR'` and `MANAGER` employees `bonus DESC NULLS LAST, last_name` order (`last_name`, `job_title`, `bonus`) display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'DIRECTOR'` и `MANAGER` сотрудники `bonus DESC NULLS LAST, last_name` порядок (`last_name`, `job_title`, `bonus`) вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ORDER BY bonus DESC NULLS LAST, last_name` write.",
    "hintRu": "`ORDER BY bonus DESC NULLS LAST, last_name` написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 120,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "ORDER BY NULLS FIRST (O'rindiq Raqamisiz Chiptalar Oldinda)",
    "story": "Hali ro'yxatdan o'tmagan (`seat_no IS NULL`) chiptalarni ro'yxat boshida ko'rsating.",
    "taskUz": "`fare_class = 'PREMIUM'` chiptalarini (`ticket_id`, `flight_id`, `seat_no`, `price`) `seat_no ASC NULLS FIRST, ticket_id` bo'yicha `LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, flight_id, seat_no, price FROM ticket WHERE fare_class = 'PREMIUM' ORDER BY seat_no ASC NULLS FIRST, ticket_id LIMIT 20",
    "hint": "`ORDER BY seat_no ASC NULLS FIRST` ishlating.",
    "tags": [
      "NULLS_FIRST",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, flight_id, seat_no, price FROM ticket WHERE fare_class = 'PREMIUM' ORDER BY seat_no ASC NULLS FIRST, ticket_id LIMIT 20"
    ],
    "task": "`fare_class = 'PREMIUM'` chiptalarini (`ticket_id`, `flight_id`, `seat_no`, `price`) `seat_no ASC NULLS FIRST, ticket_id` bo'yicha `LIMIT 20` chiqaring.",
    "explanation": "`ORDER BY seat_no ASC NULLS FIRST` ishlating.",
    "titleEn": "ORDER BY NULLS FIRST (seats Raqamisiz tickets before)",
    "titleRu": "ORDER BY NULLS FIRST (места Raqamisiz билеты до)",
    "taskEn": "`fare_class = 'PREMIUM'` tickets (`ticket_id`, `flight_id`, `seat_no`, `price`) `seat_no ASC NULLS FIRST, ticket_id` by `LIMIT 20` display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`fare_class = 'PREMIUM'` билеты (`ticket_id`, `flight_id`, `seat_no`, `price`) `seat_no ASC NULLS FIRST, ticket_id` по `LIMIT 20` вывести. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`ORDER BY seat_no ASC NULLS FIRST` use.",
    "hintRu": "`ORDER BY seat_no ASC NULLS FIRST` использовать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 121,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Jami To'lovdagi Bonus Ulushi (%)",
    "story": "Bonus xodimning jami daromadining (`salary + COALESCE(bonus, 0)`) necha foizini tashkil qilishini hisoblang.",
    "taskUz": "`salary >= 80000` xodimlari uchun `last_name`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_share_pct` ustunlarini `bonus_share_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_share_pct FROM employee WHERE salary >= 80000 ORDER BY bonus_share_pct DESC, last_name",
    "hint": "Maxrajda `(salary + COALESCE(bonus, 0))` yozing.",
    "tags": [
      "ROUND",
      "COALESCE",
      "PERCENT"
    ],
    "solutions": [
      "SELECT last_name, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_share_pct FROM employee WHERE salary >= 80000 ORDER BY bonus_share_pct DESC, last_name"
    ],
    "task": "`salary >= 80000` xodimlari uchun `last_name`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_share_pct` ustunlarini `bonus_share_pct DESC, last_name` chiqaring.",
    "explanation": "Maxrajda `(salary + COALESCE(bonus, 0))` yozing.",
    "titleEn": "total total pay Bonus Ulushi (%)",
    "titleRu": "итого выплата Bonus Ulushi (%)",
    "taskEn": "`salary >= 80000` employees for `last_name`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_share_pct` columns `bonus_share_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary >= 80000` сотрудники для `last_name`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_share_pct` столбцы `bonus_share_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "Maxrajda `(salary + COALESCE(bonus, 0))` write.",
    "hintRu": "Maxrajda `(salary + COALESCE(bonus, 0))` написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 122,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "CASE WHEN Bilan Bonus Sxemasi Holatini Yorliqlash",
    "story": "`bonus IS NULL` -> `'Not on scheme'`, `bonus = 0` -> `'On scheme ($0)'`, aks holda `'Paid bonus'` deb ajrating.",
    "taskUz": "`salary > 55000` xodimlar uchun `last_name`, `bonus`, `CASE WHEN bonus IS NULL THEN 'Not on scheme' WHEN bonus = 0 THEN 'On scheme ($0)' ELSE 'Paid bonus' END AS bonus_status` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, bonus, CASE WHEN bonus IS NULL THEN 'Not on scheme' WHEN bonus = 0 THEN 'On scheme ($0)' ELSE 'Paid bonus' END AS bonus_status FROM employee WHERE salary > 55000 ORDER BY last_name",
    "hint": "`CASE WHEN bonus IS NULL ... WHEN bonus = 0 ... ELSE ... END` yozing.",
    "tags": [
      "CASE",
      "NULL",
      "ZERO"
    ],
    "solutions": [
      "SELECT last_name, bonus, CASE WHEN bonus IS NULL THEN 'Not on scheme' WHEN bonus = 0 THEN 'On scheme ($0)' ELSE 'Paid bonus' END AS bonus_status FROM employee WHERE salary > 55000 ORDER BY last_name"
    ],
    "task": "`salary > 55000` xodimlar uchun `last_name`, `bonus`, `CASE WHEN bonus IS NULL THEN 'Not on scheme' WHEN bonus = 0 THEN 'On scheme ($0)' ELSE 'Paid bonus' END AS bonus_status` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "`CASE WHEN bonus IS NULL ... WHEN bonus = 0 ... ELSE ... END` yozing.",
    "titleEn": "CASE WHEN with Bonus schema status Yorliqlash",
    "titleRu": "CASE WHEN с Bonus схема статус Yorliqlash",
    "taskEn": "`salary > 55000` employees for `last_name`, `bonus`, `CASE WHEN bonus IS NULL THEN 'Not on scheme' WHEN bonus = 0 THEN 'On scheme ($0)' ELSE 'Paid bonus' END AS bonus_status` columns `last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 55000` сотрудники для `last_name`, `bonus`, `CASE WHEN bonus IS NULL THEN 'Not on scheme' WHEN bonus = 0 THEN 'On scheme ($0)' ELSE 'Paid bonus' END AS bonus_status` столбцы `last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`CASE WHEN bonus IS NULL ... WHEN bonus = 0 ... ELSE ... END` write.",
    "hintRu": "`CASE WHEN bonus IS NULL ... WHEN bonus = 0 ... ELSE ... END` написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 123,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "O'zbekiston vs Birlashgan Qirollik Xodimlari Bonus Foizi",
    "story": "`base_airport IN ('TAS', 'LHR')` va `salary > 60000` xodimlari uchun bonus hisoboti.",
    "taskUz": "`base_airport IN ('TAS', 'LHR') AND salary > 60000` shartida `last_name`, `base_airport`, `COALESCE(bonus, 0) AS bonus`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 2) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, base_airport, COALESCE(bonus, 0) AS bonus, ROUND(100.0 * COALESCE(bonus, 0) / salary, 2) AS bonus_pct FROM employee WHERE base_airport IN ('TAS', 'LHR') AND salary > 60000 ORDER BY bonus_pct DESC, last_name",
    "hint": "2 o'nlik xona uchun `ROUND(..., 2)` ishlating.",
    "tags": [
      "ROUND",
      "COALESCE",
      "TAS",
      "LHR"
    ],
    "solutions": [
      "SELECT last_name, base_airport, COALESCE(bonus, 0) AS bonus, ROUND(100.0 * COALESCE(bonus, 0) / salary, 2) AS bonus_pct FROM employee WHERE base_airport IN ('TAS', 'LHR') AND salary > 60000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`base_airport IN ('TAS', 'LHR') AND salary > 60000` shartida `last_name`, `base_airport`, `COALESCE(bonus, 0) AS bonus`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 2) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "2 o'nlik xona uchun `ROUND(..., 2)` ishlating.",
    "titleEn": "O'zbekiston vs join / combine Qirollik employees Bonus percent",
    "titleRu": "O'zbekiston vs объединить Qirollik сотрудники Bonus процент",
    "taskEn": "`base_airport IN ('TAS', 'LHR') AND salary > 60000` condition `last_name`, `base_airport`, `COALESCE(bonus, 0) AS bonus`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 2) AS bonus_pct` columns `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport IN ('TAS', 'LHR') AND salary > 60000` условие `last_name`, `base_airport`, `COALESCE(bonus, 0) AS bonus`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 2) AS bonus_pct` столбцы `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "2 decimal xona for `ROUND(..., 2)` use.",
    "hintRu": "2 десятичный xona для `ROUND(..., 2)` использовать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 124,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "COALESCE va ROUND: Chipta Yuk Narxi Bahosi",
    "story": "Bagaj `NULL` bo'lsa `0` kg deb olib, har kilogramm uchun taxminiy $15 qo'shimcha qiymat hisoblang.",
    "taskUz": "`fare_class = 'BUSINESS'` chiptalari uchun `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg`, `ROUND(price + COALESCE(baggage_kg, 0) * 15.0, 2) AS estimated_value` ustunlarini `estimated_value DESC` `LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, price, COALESCE(baggage_kg, 0) AS bag_kg, ROUND(price + COALESCE(baggage_kg, 0) * 15.0, 2) AS estimated_value FROM ticket WHERE fare_class = 'BUSINESS' ORDER BY estimated_value DESC LIMIT 15",
    "hint": "`COALESCE(baggage_kg, 0) * 15.0` yozing.",
    "tags": [
      "COALESCE",
      "ROUND",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, price, COALESCE(baggage_kg, 0) AS bag_kg, ROUND(price + COALESCE(baggage_kg, 0) * 15.0, 2) AS estimated_value FROM ticket WHERE fare_class = 'BUSINESS' ORDER BY estimated_value DESC LIMIT 15"
    ],
    "task": "`fare_class = 'BUSINESS'` chiptalari uchun `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg`, `ROUND(price + COALESCE(baggage_kg, 0) * 15.0, 2) AS estimated_value` ustunlarini `estimated_value DESC` `LIMIT 15` chiqaring.",
    "explanation": "`COALESCE(baggage_kg, 0) * 15.0` yozing.",
    "titleEn": "COALESCE and ROUND: tickets cargo price Bahosi",
    "titleRu": "COALESCE и ROUND: билеты груз цена Bahosi",
    "taskEn": "`fare_class = 'BUSINESS'` tickets for `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg`, `ROUND(price + COALESCE(baggage_kg, 0) * 15.0, 2) AS estimated_value` columns `estimated_value DESC` `LIMIT 15` display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`fare_class = 'BUSINESS'` билеты для `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg`, `ROUND(price + COALESCE(baggage_kg, 0) * 15.0, 2) AS estimated_value` столбцы `estimated_value DESC` `LIMIT 15` вывести. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`COALESCE(baggage_kg, 0) * 15.0` write.",
    "hintRu": "`COALESCE(baggage_kg, 0) * 15.0` написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 125,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Home Base IS DISTINCT FROM 'LHR' (STORED ni ham Olish!)",
    "story": "Oddiy `home_base <> 'LHR'` yozilsa, bazasi `NULL` bo'lgan `STORED` samolyotlar tushib qoladi!",
    "taskUz": "`home_base IS DISTINCT FROM 'LHR'` bo'lgan barcha samolyotlarning `registration`, `status`, `COALESCE(home_base, 'NONE') AS base` ustunlarini `registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, status, COALESCE(home_base, 'NONE') AS base FROM aircraft WHERE home_base IS DISTINCT FROM 'LHR' ORDER BY registration",
    "hint": "`WHERE home_base IS DISTINCT FROM 'LHR'` NULL qatorlarni ham o'tkazadi.",
    "tags": [
      "IS_DISTINCT_FROM",
      "COALESCE",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, status, COALESCE(home_base, 'NONE') AS base FROM aircraft WHERE home_base IS DISTINCT FROM 'LHR' ORDER BY registration"
    ],
    "task": "`home_base IS DISTINCT FROM 'LHR'` bo'lgan barcha samolyotlarning `registration`, `status`, `COALESCE(home_base, 'NONE') AS base` ustunlarini `registration` bo'yicha chiqaring.",
    "explanation": "`WHERE home_base IS DISTINCT FROM 'LHR'` NULL qatorlarni ham o'tkazadi.",
    "titleEn": "Home Base IS DISTINCT FROM 'LHR' (STORED ni also retrieve!)",
    "titleRu": "Home Base IS DISTINCT FROM 'LHR' (STORED ni также получить!)",
    "taskEn": "`home_base IS DISTINCT FROM 'LHR'` with / matching all aircraft `registration`, `status`, `COALESCE(home_base, 'NONE') AS base` columns `registration` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`home_base IS DISTINCT FROM 'LHR'` с все самолёты `registration`, `status`, `COALESCE(home_base, 'NONE') AS base` столбцы `registration` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`WHERE home_base IS DISTINCT FROM 'LHR'` NULL rows also convert.",
    "hintRu": "`WHERE home_base IS DISTINCT FROM 'LHR'` NULL строки также перевести.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 126,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Menejeri Mavjud va Bonusi Bo'sh Xodimlar",
    "story": "`manager_id IS NOT NULL` va `bonus IS NULL` bo'lgan xodimlarning `last_name`, `job_title`, `salary` ro'yxati.",
    "taskUz": "`manager_id IS NOT NULL AND bonus IS NULL` shartiga mos xodimlarning `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus_filled` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus_filled FROM employee WHERE manager_id IS NOT NULL AND bonus IS NULL ORDER BY salary DESC",
    "hint": "`manager_id IS NOT NULL AND bonus IS NULL`.",
    "tags": [
      "IS_NULL",
      "COALESCE",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus_filled FROM employee WHERE manager_id IS NOT NULL AND bonus IS NULL ORDER BY salary DESC"
    ],
    "task": "`manager_id IS NOT NULL AND bonus IS NULL` shartiga mos xodimlarning `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus_filled` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`manager_id IS NOT NULL AND bonus IS NULL`.",
    "titleEn": "managers existing and bonus empty employees",
    "titleRu": "менеджеры существующий и бонус пустой сотрудники",
    "taskEn": "`manager_id IS NOT NULL AND bonus IS NULL` condition matching employees `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus_filled` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`manager_id IS NOT NULL AND bonus IS NULL` условие подходящий сотрудники `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus_filled` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`manager_id IS NOT NULL AND bonus IS NULL`.",
    "hintRu": "`manager_id IS NOT NULL AND bonus IS NULL`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 127,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Yo'lovchi Emailini COALESCE Bilan To'ldirish",
    "story": "Emaili kiritilmagan mijozlarga `'no-email@skylink.local'` ko'rsatilsin (`LIMIT 15`).",
    "taskUz": "`country_code = 'GB'` yo'lovchilari uchun `first_name`, `last_name`, `COALESCE(email, 'no-email@skylink.local') AS contact_email` ustunlarini `passenger_id` bo'yicha `LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT first_name, last_name, COALESCE(email, 'no-email@skylink.local') AS contact_email FROM passenger WHERE country_code = 'GB' ORDER BY passenger_id LIMIT 15",
    "hint": "`COALESCE(email, 'no-email@skylink.local')`.",
    "tags": [
      "COALESCE",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT first_name, last_name, COALESCE(email, 'no-email@skylink.local') AS contact_email FROM passenger WHERE country_code = 'GB' ORDER BY passenger_id LIMIT 15"
    ],
    "task": "`country_code = 'GB'` yo'lovchilari uchun `first_name`, `last_name`, `COALESCE(email, 'no-email@skylink.local') AS contact_email` ustunlarini `passenger_id` bo'yicha `LIMIT 15` chiqaring.",
    "explanation": "`COALESCE(email, 'no-email@skylink.local')`.",
    "titleEn": "passengers Emailini COALESCE with To'ldirish",
    "titleRu": "пассажиры Emailini COALESCE с To'ldirish",
    "taskEn": "`country_code = 'GB'` passengers for `first_name`, `last_name`, `COALESCE(email, 'no-email@skylink.local') AS contact_email` columns `passenger_id` by `LIMIT 15` display. 📋 **Source Table(s):** `passenger`",
    "taskRu": "`country_code = 'GB'` пассажиры для `first_name`, `last_name`, `COALESCE(email, 'no-email@skylink.local') AS contact_email` столбцы `passenger_id` по `LIMIT 15` вывести. 📋 **Исходные таблицы:** `passenger`",
    "hintEn": "`COALESCE(email, 'no-email@skylink.local')`.",
    "hintRu": "`COALESCE(email, 'no-email@skylink.local')`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 128,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Kapitansiz Yoki Samolyotsiz Parvozlar (COALESCE)",
    "story": "Rejalashtirilgan reyslarda `aircraft_id` yoki `captain_id` hali tayinlanmagan (`NULL`) bo'lishi mumkin.",
    "taskUz": "`aircraft_id IS NULL OR captain_id IS NULL` bo'lgan parvozlar uchun `flight_no`, `status`, `COALESCE(aircraft_id, 0) AS ac_id`, `COALESCE(captain_id, 0) AS cap_id` ustunlarini `flight_id` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "SELECT flight_no, status, COALESCE(aircraft_id, 0) AS ac_id, COALESCE(captain_id, 0) AS cap_id FROM flight WHERE aircraft_id IS NULL OR captain_id IS NULL ORDER BY flight_id",
    "hint": "`WHERE aircraft_id IS NULL OR captain_id IS NULL`.",
    "tags": [
      "IS_NULL",
      "COALESCE",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT flight_no, status, COALESCE(aircraft_id, 0) AS ac_id, COALESCE(captain_id, 0) AS cap_id FROM flight WHERE aircraft_id IS NULL OR captain_id IS NULL ORDER BY flight_id"
    ],
    "task": "`aircraft_id IS NULL OR captain_id IS NULL` bo'lgan parvozlar uchun `flight_no`, `status`, `COALESCE(aircraft_id, 0) AS ac_id`, `COALESCE(captain_id, 0) AS cap_id` ustunlarini `flight_id` bo'yicha chiqaring.",
    "explanation": "`WHERE aircraft_id IS NULL OR captain_id IS NULL`.",
    "titleEn": "captains or aircraft flights (COALESCE)",
    "titleRu": "капитаны или самолёты рейсы (COALESCE)",
    "taskEn": "`aircraft_id IS NULL OR captain_id IS NULL` with / matching flights for `flight_no`, `status`, `COALESCE(aircraft_id, 0) AS ac_id`, `COALESCE(captain_id, 0) AS cap_id` columns `flight_id` ordered by it. 📋 **Source Table(s):** `flight`",
    "taskRu": "`aircraft_id IS NULL OR captain_id IS NULL` с рейсы для `flight_no`, `status`, `COALESCE(aircraft_id, 0) AS ac_id`, `COALESCE(captain_id, 0) AS cap_id` столбцы `flight_id` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`WHERE aircraft_id IS NULL OR captain_id IS NULL`.",
    "hintRu": "`WHERE aircraft_id IS NULL OR captain_id IS NULL`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 129,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "O'rtacha Maoshga Nisbatan Chetlashish (ROUND %)",
    "story": "`engineer` lar uchun $60,000 bazaviy me'yordan maosh necha foiz farq qilishini hisoblang.",
    "taskUz": "`job_title = 'ENGINEER'` xodimlari uchun `last_name`, `salary`, `ROUND(100.0 * (salary - 60000) / 60000, 1) AS pct_vs_60k` ustunlarini `pct_vs_60k DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, ROUND(100.0 * (salary - 60000) / 60000, 1) AS pct_vs_60k FROM employee WHERE job_title = 'ENGINEER' ORDER BY pct_vs_60k DESC",
    "hint": "`ROUND(100.0 * (salary - 60000) / 60000, 1)`.",
    "tags": [
      "ROUND",
      "PERCENT",
      "ENGINEER"
    ],
    "solutions": [
      "SELECT last_name, salary, ROUND(100.0 * (salary - 60000) / 60000, 1) AS pct_vs_60k FROM employee WHERE job_title = 'ENGINEER' ORDER BY pct_vs_60k DESC"
    ],
    "task": "`job_title = 'ENGINEER'` xodimlari uchun `last_name`, `salary`, `ROUND(100.0 * (salary - 60000) / 60000, 1) AS pct_vs_60k` ustunlarini `pct_vs_60k DESC` chiqaring.",
    "explanation": "`ROUND(100.0 * (salary - 60000) / 60000, 1)`.",
    "titleEn": "average salary Nisbatan Chetlashish (ROUND %)",
    "titleRu": "среднее зарплата Nisbatan Chetlashish (ROUND %)",
    "taskEn": "`job_title = 'ENGINEER'` employees for `last_name`, `salary`, `ROUND(100.0 * (salary - 60000) / 60000, 1) AS pct_vs_60k` columns `pct_vs_60k DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'ENGINEER'` сотрудники для `last_name`, `salary`, `ROUND(100.0 * (salary - 60000) / 60000, 1) AS pct_vs_60k` столбцы `pct_vs_60k DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ROUND(100.0 * (salary - 60000) / 60000, 1)`.",
    "hintRu": "`ROUND(100.0 * (salary - 60000) / 60000, 1)`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 130,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "COALESCE Bilan Pudratchi Ta'mir Xarajatlari (%)",
    "story": "`engineer_id` yo'q bo'lsa `-1` chiqaring va narxni 1000 ga bo'lib ming dollarlarda 1 o'nlikda yaxlitlang.",
    "taskUz": "`event_type = 'B-CHECK'` hodisalari uchun `event_id`, `COALESCE(engineer_id, -1) AS eng_id`, `cost`, `ROUND(cost / 1000.0, 1) AS cost_k` ustunlarini `cost DESC` `LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, COALESCE(engineer_id, -1) AS eng_id, cost, ROUND(cost / 1000.0, 1) AS cost_k FROM maintenance_event WHERE event_type = 'B-CHECK' ORDER BY cost DESC LIMIT 20",
    "hint": "`COALESCE(engineer_id, -1)` va `ROUND(cost / 1000.0, 1)`.",
    "tags": [
      "COALESCE",
      "ROUND",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, COALESCE(engineer_id, -1) AS eng_id, cost, ROUND(cost / 1000.0, 1) AS cost_k FROM maintenance_event WHERE event_type = 'B-CHECK' ORDER BY cost DESC LIMIT 20"
    ],
    "task": "`event_type = 'B-CHECK'` hodisalari uchun `event_id`, `COALESCE(engineer_id, -1) AS eng_id`, `cost`, `ROUND(cost / 1000.0, 1) AS cost_k` ustunlarini `cost DESC` `LIMIT 20` chiqaring.",
    "explanation": "`COALESCE(engineer_id, -1)` va `ROUND(cost / 1000.0, 1)`.",
    "titleEn": "COALESCE with contractor maintenance cost (%)",
    "titleRu": "COALESCE с подрядчик техобслуживание расходы (%)",
    "taskEn": "`event_type = 'B-CHECK'` events for `event_id`, `COALESCE(engineer_id, -1) AS eng_id`, `cost`, `ROUND(cost / 1000.0, 1) AS cost_k` columns `cost DESC` `LIMIT 20` display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`event_type = 'B-CHECK'` события для `event_id`, `COALESCE(engineer_id, -1) AS eng_id`, `cost`, `ROUND(cost / 1000.0, 1) AS cost_k` столбцы `cost DESC` `LIMIT 20` вывести. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`COALESCE(engineer_id, -1)` and `ROUND(cost / 1000.0, 1)`.",
    "hintRu": "`COALESCE(engineer_id, -1)` и `ROUND(cost / 1000.0, 1)`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 131,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Yillik Kompensatsiya To'plami (12 * salary + bonus)",
    "story": "`FIRST OFFICER` lar uchun bonus (NULL=0) qo'shilgan jami paket va bonusning bazaga nisbati.",
    "taskUz": "`job_title = 'FIRST OFFICER'` lar uchun `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE job_title = 'FIRST OFFICER' ORDER BY bonus_pct DESC, last_name",
    "hint": "`COALESCE(bonus, 0)` ni 3 joyda qo'llang.",
    "tags": [
      "COALESCE",
      "ROUND",
      "MOCK_Q3"
    ],
    "solutions": [
      "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE job_title = 'FIRST OFFICER' ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`job_title = 'FIRST OFFICER'` lar uchun `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "`COALESCE(bonus, 0)` ni 3 joyda qo'llang.",
    "titleEn": "annual Kompensatsiya set (12 * salary + bonus)",
    "titleRu": "годовой Kompensatsiya множество (12 * salary + bonus)",
    "taskEn": "`job_title = 'FIRST OFFICER'` for `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` columns `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'FIRST OFFICER'` для `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` столбцы `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`COALESCE(bonus, 0)` 3 joyda apply.",
    "hintRu": "`COALESCE(bonus, 0)` 3 joyda применить.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 132,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Ekonom va Biznes O'rindiqlar Nisbati (ROUND)",
    "story": "Har bir `aircraft_type` da biznes klass o'rindiqlar jami o'rindiqlarning necha foizini egallaydi?",
    "taskUz": "Barcha `aircraft_type` lar uchun `type_code`, `seats_business`, `seats_economy + seats_business AS total_seats`, `ROUND(100.0 * seats_business / (seats_economy + seats_business), 1) AS biz_pct` ustunlarini `biz_pct DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT type_code, seats_business, seats_economy + seats_business AS total_seats, ROUND(100.0 * seats_business / (seats_economy + seats_business), 1) AS biz_pct FROM aircraft_type ORDER BY biz_pct DESC",
    "hint": "`ROUND(100.0 * seats_business / (seats_economy + seats_business), 1)`.",
    "tags": [
      "ROUND",
      "PERCENT",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT type_code, seats_business, seats_economy + seats_business AS total_seats, ROUND(100.0 * seats_business / (seats_economy + seats_business), 1) AS biz_pct FROM aircraft_type ORDER BY biz_pct DESC"
    ],
    "task": "Barcha `aircraft_type` lar uchun `type_code`, `seats_business`, `seats_economy + seats_business AS total_seats`, `ROUND(100.0 * seats_business / (seats_economy + seats_business), 1) AS biz_pct` ustunlarini `biz_pct DESC` chiqaring.",
    "explanation": "`ROUND(100.0 * seats_business / (seats_economy + seats_business), 1)`.",
    "titleEn": "Ekonom and business seats Nisbati (ROUND)",
    "titleRu": "Ekonom и бизнес места Nisbati (ROUND)",
    "taskEn": "all `aircraft_type` for `type_code`, `seats_business`, `seats_economy + seats_business AS total_seats`, `ROUND(100.0 * seats_business / (seats_economy + seats_business), 1) AS biz_pct` columns `biz_pct DESC` display. 📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "все `aircraft_type` для `type_code`, `seats_business`, `seats_economy + seats_business AS total_seats`, `ROUND(100.0 * seats_business / (seats_economy + seats_business), 1) AS biz_pct` столбцы `biz_pct DESC` вывести. 📋 **Исходные таблицы:** `aircraft_type`",
    "hintEn": "`ROUND(100.0 * seats_business / (seats_economy + seats_business), 1)`.",
    "hintRu": "`ROUND(100.0 * seats_business / (seats_economy + seats_business), 1)`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 133,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "NULLIF Bilan 0 Bonusni Yashirish (Hisobot Ko'rinishi)",
    "story": "`0.00` olganlar va `NULL` olganlarni bir xil bo'sh ko'rsatish uchun `NULLIF(bonus, 0)` ishlatiladi.",
    "taskUz": "`job_title IN ('MANAGER', 'FIRST OFFICER')` xodimlari uchun `last_name`, `bonus`, `NULLIF(bonus, 0) AS paid_bonus_only` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, bonus, NULLIF(bonus, 0) AS paid_bonus_only FROM employee WHERE job_title IN ('MANAGER', 'FIRST OFFICER') ORDER BY last_name",
    "hint": "`NULLIF(bonus, 0)` nolni `NULL` ga aylantiradi.",
    "tags": [
      "NULLIF",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT last_name, bonus, NULLIF(bonus, 0) AS paid_bonus_only FROM employee WHERE job_title IN ('MANAGER', 'FIRST OFFICER') ORDER BY last_name"
    ],
    "task": "`job_title IN ('MANAGER', 'FIRST OFFICER')` xodimlari uchun `last_name`, `bonus`, `NULLIF(bonus, 0) AS paid_bonus_only` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "`NULLIF(bonus, 0)` nolni `NULL` ga aylantiradi.",
    "titleEn": "NULLIF with 0 bonus Yashirish (report Ko'rinishi)",
    "titleRu": "NULLIF с 0 бонус Yashirish (отчёт Ko'rinishi)",
    "taskEn": "`job_title IN ('MANAGER', 'FIRST OFFICER')` employees for `last_name`, `bonus`, `NULLIF(bonus, 0) AS paid_bonus_only` columns `last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('MANAGER', 'FIRST OFFICER')` сотрудники для `last_name`, `bonus`, `NULLIF(bonus, 0) AS paid_bonus_only` столбцы `last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`NULLIF(bonus, 0)` zero to `NULL` aylantiradi.",
    "hintRu": "`NULLIF(bonus, 0)` ноль к `NULL` aylantiradi.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 134,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Soliq Chegirilgan Sof To'lov (ROUND * 0.88)",
    "story": "12% soliqdan keyingi sof `net_pay` va bonus foizini hisoblang.",
    "taskUz": "`salary > 90000` xodimlari uchun `last_name`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2) AS net_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `net_pay DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary + COALESCE(bonus, 0) AS total_pay, ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2) AS net_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 90000 ORDER BY net_pay DESC",
    "hint": "`ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2)` yozing.",
    "tags": [
      "ROUND",
      "COALESCE",
      "ARITHMETIC"
    ],
    "solutions": [
      "SELECT last_name, salary + COALESCE(bonus, 0) AS total_pay, ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2) AS net_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 90000 ORDER BY net_pay DESC"
    ],
    "task": "`salary > 90000` xodimlari uchun `last_name`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2) AS net_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `net_pay DESC` chiqaring.",
    "explanation": "`ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2)` yozing.",
    "titleEn": "Soliq Chegirilgan Sof total pay (ROUND * 0.88)",
    "titleRu": "Soliq Chegirilgan Sof выплата (ROUND * 0.88)",
    "taskEn": "`salary > 90000` employees for `last_name`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2) AS net_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` columns `net_pay DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 90000` сотрудники для `last_name`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2) AS net_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` столбцы `net_pay DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2)` write.",
    "hintRu": "`ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2)` написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 135,
    "sector": 3,
    "difficulty": "Sektor 3 • O'rta",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Katta Maosh + Yo'q Bonus Auditorligi",
    "story": "Maoshi $70,000 dan yuqori bo'lib, lekin bonusi `0` yoki `NULL` (`COALESCE(bonus, 0) = 0`) bo'lganlar.",
    "taskUz": "`salary > 70000 AND COALESCE(bonus, 0) = 0` bo'lgan xodimlarning `last_name`, `job_title`, `salary`, `bonus` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, bonus FROM employee WHERE salary > 70000 AND COALESCE(bonus, 0) = 0 ORDER BY salary DESC",
    "hint": "`COALESCE(bonus, 0) = 0` ham NULL ni, ham 0 ni ushlaydi.",
    "tags": [
      "COALESCE",
      "WHERE",
      "NULL_VS_ZERO"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, bonus FROM employee WHERE salary > 70000 AND COALESCE(bonus, 0) = 0 ORDER BY salary DESC"
    ],
    "task": "`salary > 70000 AND COALESCE(bonus, 0) = 0` bo'lgan xodimlarning `last_name`, `job_title`, `salary`, `bonus` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`COALESCE(bonus, 0) = 0` ham NULL ni, ham 0 ni ushlaydi.",
    "titleEn": "greater salary + absent Bonus Auditorligi",
    "titleRu": "больше зарплата + нет Bonus Auditorligi",
    "taskEn": "`salary > 70000 AND COALESCE(bonus, 0) = 0` with / matching employees `last_name`, `job_title`, `salary`, `bonus` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 70000 AND COALESCE(bonus, 0) = 0` с сотрудники `last_name`, `job_title`, `salary`, `bonus` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`COALESCE(bonus, 0) = 0` also NULL ni, also 0 ni ushlaydi.",
    "hintRu": "`COALESCE(bonus, 0) = 0` также NULL ni, также 0 ni ushlaydi.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 136,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #1: Maosh > 50,000 Uchun To'liq Bonus Hisoboti",
    "story": "Mock Q3 modelini `salary > 50000` chegarasi bilan mashq qilamiz.",
    "taskUz": "`salary > 50000` xodimlar uchun `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 50000 ORDER BY bonus_pct DESC, last_name",
    "hint": "Mock Q3 bilan bir xil formulalar, faqat `salary > 50000`.",
    "tags": [
      "MOCK_Q3_DRILL",
      "COALESCE",
      "ROUND"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 50000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`salary > 50000` xodimlar uchun `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "Mock Q3 bilan bir xil formulalar, faqat `salary > 50000`.",
    "titleEn": "Mock Q3 Prep #1: salary > 50,000 for full Bonus report",
    "titleRu": "Mock Q3 Подготовка #1: зарплата > 50,000 для полный Bonus отчёт",
    "taskEn": "`salary > 50000` employees for `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` columns `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 50000` сотрудники для `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` столбцы `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "Mock Q3 with a / one same formulalar, only `salary > 50000`.",
    "hintRu": "Mock Q3 с один одинаковый formulalar, только `salary > 50000`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 137,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #2: Maosh > 60,000 va Bonus > 0",
    "story": "Endi faqat haqiqatan ham musbat (`> 0`) bonus olgan yuqori maoshli xodimlarni tahlil qilamiz.",
    "taskUz": "`salary > 60000 AND COALESCE(bonus, 0) > 0` xodimlarning `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 60000 AND COALESCE(bonus, 0) > 0 ORDER BY bonus_pct DESC, last_name",
    "hint": "`AND COALESCE(bonus, 0) > 0` qo'shing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "COALESCE"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 60000 AND COALESCE(bonus, 0) > 0 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`salary > 60000 AND COALESCE(bonus, 0) > 0` xodimlarning `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "`AND COALESCE(bonus, 0) > 0` qo'shing.",
    "titleEn": "Mock Q3 Prep #2: salary > 60,000 and Bonus > 0",
    "titleRu": "Mock Q3 Подготовка #2: зарплата > 60,000 и Bonus > 0",
    "taskEn": "`salary > 60000 AND COALESCE(bonus, 0) > 0` employees `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` columns `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 60000 AND COALESCE(bonus, 0) > 0` сотрудники `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` столбцы `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`AND COALESCE(bonus, 0) > 0` add.",
    "hintRu": "`AND COALESCE(bonus, 0) > 0` добавить.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 138,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #3: Maosh <= 50,000 Uchun Bonus Foizi",
    "story": "Operatsion xodimlar (`salary <= 50000`) orasida bonus foizi qanday?",
    "taskUz": "`salary <= 50000` xodimlari uchun Mock Q3 ustunlarini (`last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`) `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary <= 50000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`WHERE salary <= 50000`.",
    "tags": [
      "MOCK_Q3_DRILL",
      "COALESCE",
      "ROUND"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary <= 50000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`salary <= 50000` xodimlari uchun Mock Q3 ustunlarini (`last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`) `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "`WHERE salary <= 50000`.",
    "titleEn": "Mock Q3 Prep #3: salary <= 50,000 for Bonus percent",
    "titleRu": "Mock Q3 Подготовка #3: зарплата <= 50,000 для Bonus процент",
    "taskEn": "`salary <= 50000` employees for Mock Q3 columns (`last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`) `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary <= 50000` сотрудники для Mock Q3 столбцы (`last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`) `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE salary <= 50000`.",
    "hintRu": "`WHERE salary <= 50000`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 139,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #4: Ikki O'nlik Xonali Bonus Foizi (ROUND ..., 2)",
    "story": "Moliya bo'limi bu safar 2 o'nlik xonagacha aniqlik talab qildi.",
    "taskUz": "`salary > 75000` xodimlari uchun Mock Q3 ustunlarini chiqaring, faqat `bonus_pct` 2 o'nlikda (`ROUND(..., 2)`) bo'lsin, `bonus_pct DESC, last_name` saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 2) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 2)` yozing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "ROUND"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 2) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`salary > 75000` xodimlari uchun Mock Q3 ustunlarini chiqaring, faqat `bonus_pct` 2 o'nlikda (`ROUND(..., 2)`) bo'lsin, `bonus_pct DESC, last_name` saralang.",
    "explanation": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 2)` yozing.",
    "titleEn": "Mock Q3 Prep #4: two decimal decimal Bonus percent (ROUND ..., 2)",
    "titleRu": "Mock Q3 Подготовка #4: два десятичный значный Bonus процент (ROUND ..., 2)",
    "taskEn": "`salary > 75000` employees for Mock Q3 columns display, only `bonus_pct` 2 decimal (`ROUND(..., 2)`) should be, `bonus_pct DESC, last_name` sort. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 75000` сотрудники для Mock Q3 столбцы вывести, только `bonus_pct` 2 десятичный (`ROUND(..., 2)`) должно быть, `bonus_pct DESC, last_name` сортировать. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 2)` write.",
    "hintRu": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 2)` написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 140,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #5: CEO Dan Tashqari Yuqori Maoshlilar",
    "story": "`CEO` ni istisno qilgan holda `salary > 75000` xodimlarining bonus foizini ko'ramiz.",
    "taskUz": "`salary > 75000 AND job_title <> 'CEO'` xodimlari uchun Mock Q3 ustunlarini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 AND job_title <> 'CEO' ORDER BY bonus_pct DESC, last_name",
    "hint": "`AND job_title <> 'CEO'` qo'shing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "CEO"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 AND job_title <> 'CEO' ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`salary > 75000 AND job_title <> 'CEO'` xodimlari uchun Mock Q3 ustunlarini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "`AND job_title <> 'CEO'` qo'shing.",
    "titleEn": "Mock Q3 Prep #5: CEO from except higher / above Maoshlilar",
    "titleRu": "Mock Q3 Подготовка #5: CEO из кроме выше Maoshlilar",
    "taskEn": "`salary > 75000 AND job_title <> 'CEO'` employees for Mock Q3 columns `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 75000 AND job_title <> 'CEO'` сотрудники для Mock Q3 столбцы `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`AND job_title <> 'CEO'` add.",
    "hintRu": "`AND job_title <> 'CEO'` добавить.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 141,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #6: LHR Xodimlari To'liq Paket Hisoboti",
    "story": "London Heathrow (`LHR`) xodimlari orasida `salary > 40000` bo'lganlar uchun Mock Q3 hisoboti.",
    "taskUz": "`base_airport = 'LHR' AND salary > 40000` uchun Mock Q3 ning barcha 6 ta ustunini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE base_airport = 'LHR' AND salary > 40000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`WHERE base_airport = 'LHR' AND salary > 40000`.",
    "tags": [
      "MOCK_Q3_DRILL",
      "LHR"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE base_airport = 'LHR' AND salary > 40000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`base_airport = 'LHR' AND salary > 40000` uchun Mock Q3 ning barcha 6 ta ustunini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "`WHERE base_airport = 'LHR' AND salary > 40000`.",
    "titleEn": "Mock Q3 Prep #6: LHR employees full Paket report",
    "titleRu": "Mock Q3 Подготовка #6: LHR сотрудники полный Paket отчёт",
    "taskEn": "`base_airport = 'LHR' AND salary > 40000` for Mock Q3 of all 6 ta column `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport = 'LHR' AND salary > 40000` для Mock Q3 все 6 ta столбец `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE base_airport = 'LHR' AND salary > 40000`.",
    "hintRu": "`WHERE base_airport = 'LHR' AND salary > 40000`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 142,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #7: Bonus Sxemasi Yozuvi ('YES'/'NO') Bilan",
    "story": "Mock Q3 ustunlariga qo'shimcha ravishda `CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END AS has_scheme` ustunini qo'shing.",
    "taskUz": "`salary > 75000` uchun `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END AS has_scheme`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END AS has_scheme, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END` qo'shing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "CASE"
    ],
    "solutions": [
      "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END AS has_scheme, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`salary > 75000` uchun `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END AS has_scheme`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "`CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END` qo'shing.",
    "titleEn": "Mock Q3 Prep #7: Bonus schema Yozuvi ('YES'/'NO') with",
    "titleRu": "Mock Q3 Подготовка #7: Bonus схема Yozuvi ('YES'/'NO') с",
    "taskEn": "`salary > 75000` for `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END AS has_scheme`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` columns `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 75000` для `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END AS has_scheme`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` столбцы `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END` add.",
    "hintRu": "`CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END` добавить.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 143,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #8: Bonus Total Pay Ichidagi Foizi",
    "story": "Bu safar foiz `salary` ga emas, balki `total_pay` (`salary + COALESCE(bonus, 0)`) ga nisbatan hisoblanadi.",
    "taskUz": "`salary > 75000` xodimlari uchun `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_of_total_pct` ustunlarini `bonus_of_total_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_of_total_pct FROM employee WHERE salary > 75000 ORDER BY bonus_of_total_pct DESC, last_name",
    "hint": "Bo'luvchiga `(salary + COALESCE(bonus, 0))` yozing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "PERCENT"
    ],
    "solutions": [
      "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_of_total_pct FROM employee WHERE salary > 75000 ORDER BY bonus_of_total_pct DESC, last_name"
    ],
    "task": "`salary > 75000` xodimlari uchun `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_of_total_pct` ustunlarini `bonus_of_total_pct DESC, last_name` chiqaring.",
    "explanation": "Bo'luvchiga `(salary + COALESCE(bonus, 0))` yozing.",
    "titleEn": "Mock Q3 Prep #8: Bonus Total Pay inside percent",
    "titleRu": "Mock Q3 Подготовка #8: Bonus Total Pay внутри процент",
    "taskEn": "`salary > 75000` employees for `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_of_total_pct` columns `bonus_of_total_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 75000` сотрудники для `last_name`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_of_total_pct` столбцы `bonus_of_total_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "Bo'luvchiga `(salary + COALESCE(bonus, 0))` write.",
    "hintRu": "Bo'luvchiga `(salary + COALESCE(bonus, 0))` написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 144,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #9: Total Pay > 100,000 Bo'lganlar",
    "story": "Bazaviy maosh + bonus yig'indisi `$100,000` dan oshgan top menejer va kapitanlar.",
    "taskUz": "`salary + COALESCE(bonus, 0) > 100000` shartiga mos xodimlar uchun Mock Q3 ustunlarini (`last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`) `total_pay DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary + COALESCE(bonus, 0) > 100000 ORDER BY total_pay DESC, last_name",
    "hint": "`WHERE salary + COALESCE(bonus, 0) > 100000`.",
    "tags": [
      "MOCK_Q3_DRILL",
      "WHERE"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary + COALESCE(bonus, 0) > 100000 ORDER BY total_pay DESC, last_name"
    ],
    "task": "`salary + COALESCE(bonus, 0) > 100000` shartiga mos xodimlar uchun Mock Q3 ustunlarini (`last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`) `total_pay DESC, last_name` chiqaring.",
    "explanation": "`WHERE salary + COALESCE(bonus, 0) > 100000`.",
    "titleEn": "Mock Q3 Prep #9: Total Pay > 100,000 with / matching",
    "titleRu": "Mock Q3 Подготовка #9: Total Pay > 100,000 с",
    "taskEn": "`salary + COALESCE(bonus, 0) > 100000` condition matching employees for Mock Q3 columns (`last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`) `total_pay DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary + COALESCE(bonus, 0) > 100000` условие подходящий сотрудники для Mock Q3 столбцы (`last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`) `total_pay DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE salary + COALESCE(bonus, 0) > 100000`.",
    "hintRu": "`WHERE salary + COALESCE(bonus, 0) > 100000`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 145,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #10: Maoshi > 75,000 Bo'lib, Bonus Foizi > 10% Lar",
    "story": "Ham `salary > 75000`, ham bonus foizi `10%` dan katta (`COALESCE(bonus, 0) > salary * 0.10`) xodimlar.",
    "taskUz": "`salary > 75000 AND 100.0 * COALESCE(bonus, 0) / salary > 10` shartiga mos xodimlar uchun Mock Q3 ustunlarini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 AND 100.0 * COALESCE(bonus, 0) / salary > 10 ORDER BY bonus_pct DESC, last_name",
    "hint": "Alias `bonus_pct` ni `WHERE` da ishlatib bo'lmaydi, formulani `WHERE` da takror yozing!",
    "tags": [
      "MOCK_Q3_DRILL",
      "WHERE_TRAP"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 AND 100.0 * COALESCE(bonus, 0) / salary > 10 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`salary > 75000 AND 100.0 * COALESCE(bonus, 0) / salary > 10` shartiga mos xodimlar uchun Mock Q3 ustunlarini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "Alias `bonus_pct` ni `WHERE` da ishlatib bo'lmaydi, formulani `WHERE` da takror yozing!",
    "titleEn": "Mock Q3 Prep #10: salary > 75,000 being, Bonus percent > 10%",
    "titleRu": "Mock Q3 Подготовка #10: зарплата > 75,000 будучи, Bonus процент > 10%",
    "taskEn": "`salary > 75000 AND 100.0 * COALESCE(bonus, 0) / salary > 10` condition matching employees for Mock Q3 columns `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 75000 AND 100.0 * COALESCE(bonus, 0) / salary > 10` условие подходящий сотрудники для Mock Q3 столбцы `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "alias `bonus_pct` in `WHERE` use won't be, formulani in `WHERE` takror write!",
    "hintRu": "псевдоним `bonus_pct` в `WHERE` использовать не будет, formulani в `WHERE` takror написать!",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 146,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #11: MANAGER va CAPTAIN Taqqoslashi",
    "story": "Faqat `MANAGER` va `CAPTAIN` lar orasida `salary > 75000` bo'lganlar uchun bonus foizi.",
    "taskUz": "`job_title IN ('MANAGER', 'CAPTAIN') AND salary > 75000` bo'yicha Mock Q3 ustunlarini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE job_title IN ('MANAGER', 'CAPTAIN') AND salary > 75000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`IN ('MANAGER', 'CAPTAIN')` bilan Mock Q3 shablonini yozing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "IN"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE job_title IN ('MANAGER', 'CAPTAIN') AND salary > 75000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`job_title IN ('MANAGER', 'CAPTAIN') AND salary > 75000` bo'yicha Mock Q3 ustunlarini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "`IN ('MANAGER', 'CAPTAIN')` bilan Mock Q3 shablonini yozing.",
    "titleEn": "Mock Q3 Prep #11: MANAGER and CAPTAIN comparison",
    "titleRu": "Mock Q3 Подготовка #11: MANAGER и CAPTAIN сравнение",
    "taskEn": "`job_title IN ('MANAGER', 'CAPTAIN') AND salary > 75000` by Mock Q3 columns `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('MANAGER', 'CAPTAIN') AND salary > 75000` по Mock Q3 столбцы `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`IN ('MANAGER', 'CAPTAIN')` with Mock Q3 pattern write.",
    "hintRu": "`IN ('MANAGER', 'CAPTAIN')` с Mock Q3 шаблон написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 147,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #12: Chipta va Bagaj Foiz Hisoboti",
    "story": "`COALESCE` + `ROUND` + `total` mantiqini `ticket` jadvalida ham mustahkamlaymiz.",
    "taskUz": "`fare_class = 'BUSINESS'` va `price > 800` chiptalari uchun `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg`, `ROUND(price + COALESCE(baggage_kg, 0) * 10.0, 2) AS total_val`, `ROUND(100.0 * (COALESCE(baggage_kg, 0) * 10.0) / price, 1) AS bag_pct` ustunlarini `bag_pct DESC, ticket_id` `LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, price, COALESCE(baggage_kg, 0) AS bag_kg, ROUND(price + COALESCE(baggage_kg, 0) * 10.0, 2) AS total_val, ROUND(100.0 * (COALESCE(baggage_kg, 0) * 10.0) / price, 1) AS bag_pct FROM ticket WHERE fare_class = 'BUSINESS' AND price > 800 ORDER BY bag_pct DESC, ticket_id LIMIT 15",
    "hint": "Mock Q3 texnikasini `ticket` ga qo'llang.",
    "tags": [
      "MOCK_Q3_DRILL",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, price, COALESCE(baggage_kg, 0) AS bag_kg, ROUND(price + COALESCE(baggage_kg, 0) * 10.0, 2) AS total_val, ROUND(100.0 * (COALESCE(baggage_kg, 0) * 10.0) / price, 1) AS bag_pct FROM ticket WHERE fare_class = 'BUSINESS' AND price > 800 ORDER BY bag_pct DESC, ticket_id LIMIT 15"
    ],
    "task": "`fare_class = 'BUSINESS'` va `price > 800` chiptalari uchun `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg`, `ROUND(price + COALESCE(baggage_kg, 0) * 10.0, 2) AS total_val`, `ROUND(100.0 * (COALESCE(baggage_kg, 0) * 10.0) / price, 1) AS bag_pct` ustunlarini `bag_pct DESC, ticket_id` `LIMIT 15` chiqaring.",
    "explanation": "Mock Q3 texnikasini `ticket` ga qo'llang.",
    "titleEn": "Mock Q3 Prep #12: tickets and baggage percent report",
    "titleRu": "Mock Q3 Подготовка #12: билеты и багаж процент отчёт",
    "taskEn": "`fare_class = 'BUSINESS'` and `price > 800` tickets for `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg`, `ROUND(price + COALESCE(baggage_kg, 0) * 10.0, 2) AS total_val`, `ROUND(100.0 * (COALESCE(baggage_kg, 0) * 10.0) / price, 1) AS bag_pct` columns `bag_pct DESC, ticket_id` `LIMIT 15` display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`fare_class = 'BUSINESS'` и `price > 800` билеты для `ticket_id`, `price`, `COALESCE(baggage_kg, 0) AS bag_kg`, `ROUND(price + COALESCE(baggage_kg, 0) * 10.0, 2) AS total_val`, `ROUND(100.0 * (COALESCE(baggage_kg, 0) * 10.0) / price, 1) AS bag_pct` столбцы `bag_pct DESC, ticket_id` `LIMIT 15` вывести. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "Mock Q3 texnikasini to `ticket` apply.",
    "hintRu": "Mock Q3 texnikasini к `ticket` применить.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 148,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #13: 2014-yildan Oldin Kirgan Xodimlar Bonusi",
    "story": "Faxriy xodimlar (`hire_date < DATE '2014-01-01'`) uchun Mock Q3 ustunlari.",
    "taskUz": "`hire_date < DATE '2014-01-01'` xodimlari uchun Mock Q3 ning 6 ta ustunini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE hire_date < DATE '2014-01-01' ORDER BY bonus_pct DESC, last_name",
    "hint": "`WHERE hire_date < DATE '2014-01-01'`.",
    "tags": [
      "MOCK_Q3_DRILL",
      "DATE"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE hire_date < DATE '2014-01-01' ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`hire_date < DATE '2014-01-01'` xodimlari uchun Mock Q3 ning 6 ta ustunini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "`WHERE hire_date < DATE '2014-01-01'`.",
    "titleEn": "Mock Q3 Prep #13: since 2014 before included employees bonus",
    "titleRu": "Mock Q3 Подготовка #13: с 2014 г. до входить сотрудники бонус",
    "taskEn": "`hire_date < DATE '2014-01-01'` employees for Mock Q3 of 6 ta column `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`hire_date < DATE '2014-01-01'` сотрудники для Mock Q3 6 ta столбец `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE hire_date < DATE '2014-01-01'`.",
    "hintRu": "`WHERE hire_date < DATE '2014-01-01'`.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 149,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Tayyorgarlik #14: Bonus 0 va NULL larni Alohida Ko'rib Chiqish",
    "story": "`salary > 75000` bo'lib, lekin bonusi mavjud bo'lmagan (`bonus IS NULL`) yoki 0 (`bonus = 0`) bo'lgan xodimlar.",
    "taskUz": "`salary > 75000 AND (bonus IS NULL OR bonus = 0)` shartida `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay FROM employee WHERE salary > 75000 AND (bonus IS NULL OR bonus = 0) ORDER BY salary DESC",
    "hint": "`AND (bonus IS NULL OR bonus = 0)` qavslari bilan yozing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "NULL_VS_ZERO"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay FROM employee WHERE salary > 75000 AND (bonus IS NULL OR bonus = 0) ORDER BY salary DESC"
    ],
    "task": "`salary > 75000 AND (bonus IS NULL OR bonus = 0)` shartida `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`AND (bonus IS NULL OR bonus = 0)` qavslari bilan yozing.",
    "titleEn": "Mock Q3 Prep #14: Bonus 0 and NULL separate inspect output",
    "titleRu": "Mock Q3 Подготовка #14: Bonus 0 и NULL отдельно просмотреть выйти",
    "taskEn": "`salary > 75000 AND (bonus IS NULL OR bonus = 0)` condition `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 75000 AND (bonus IS NULL OR bonus = 0)` условие `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`AND (bonus IS NULL OR bonus = 0)` parentheses with write.",
    "hintRu": "`AND (bonus IS NULL OR bonus = 0)` скобки с написать.",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  },
  {
    "id": 150,
    "sector": 3,
    "difficulty": "Sektor 3 • Mock Darajasi",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Mock Q3 Yakuniy Boss #15: Rasmiy Mock Q3 Rehearsal",
    "story": "Mock Q3 ni mukammal bajaring: `salary > 75000` barcha xodimlar, `NULL` bonus `0` ko'rinishida, `total_pay` va 1 o'nlikda `bonus_pct`.",
    "taskUz": "`salary > 75000` xodimlari uchun `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` va `ORDER BY bonus_pct DESC, last_name`!",
    "tags": [
      "MOCK_Q3_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`salary > 75000` xodimlari uchun `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` ustunlarini `bonus_pct DESC, last_name` chiqaring.",
    "explanation": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` va `ORDER BY bonus_pct DESC, last_name`!",
    "titleEn": "Mock Q3 final Boss #15: official Mock Q3 Rehearsal",
    "titleRu": "Mock Q3 итоговый Boss #15: официальный Mock Q3 Rehearsal",
    "taskEn": "`salary > 75000` employees for `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` columns `bonus_pct DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 75000` сотрудники для `last_name`, `job_title`, `salary`, `COALESCE(bonus, 0) AS bonus`, `salary + COALESCE(bonus, 0) AS total_pay`, `ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` столбцы `bonus_pct DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` and `ORDER BY bonus_pct DESC, last_name`!",
    "hintRu": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` и `ORDER BY bonus_pct DESC, last_name`!",
    "difficultyEn": "Sector 3 • Easy",
    "difficultyRu": "Сектор 3 • Лёгкий"
  }
];
  root.QUESTIONS_S3 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
