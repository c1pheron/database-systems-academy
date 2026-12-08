/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 3 (101–150)
 * Trilingual (UZ / RU / EN) • Spoiler-Free Tasks & Explicit Sort Requirements
 */
(function (root) {
  const list = [
  {
    "id": 101,
    "sector": 3,
    "difficulty": "Sektor 3 • Oson",
    "source": "Mock Q3 Prep • W4–W5 NULL/COALESCE",
    "title": "Bonus Olmaydigan Xodimlar",
    "story": "Mock Q3 asosi: Bonus sxemasiga kirmagan (`NULL`) xodimlarni topamiz. Eslatma: `bonus = NULL` ishlamaydi!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `bonus` qiymati ko'rsatilmagan (bo'sh). Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `bonus` qiymati ko'rsatilmagan (bo'sh). Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Har doim `bonus IS NULL` ishlating (`= NULL` emas!).",
    "titleEn": "Bonus without employees",
    "titleRu": "Bonus не получающие сотрудники",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `job_title`, `salary`. Filter conditions: `bonus` is empty (no value recorded). Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `job_title`, `salary`. Условия отбора: `bonus` не заполнено (пустое значение). Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Bonus Sxemasida Bo'lib, 0 Olgan Xodimlar",
    "story": "`bonus = 0` bu NULL emas — ular dasturda bor, lekin 0.00 olgan!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`, `bonus`. Shart(lar): `bonus` qiymati 0 ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`, `bonus`. Shart(lar): `bonus` qiymati 0 ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE bonus = 0` aynan nol olganlarni topadi.",
    "titleEn": "Bonus schema being, 0 retrieve employees",
    "titleRu": "Bonus схема будучи, 0 получить сотрудники",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `job_title`, `salary`, `bonus`. Filter conditions: `bonus` equals 0. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `job_title`, `salary`, `bonus`. Условия отбора: `bonus` равно 0. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Bonus Sxemasiga Kirgan Barcha Xodimlar",
    "story": "0.00 olganlarni ham qo'shgan holda, bonus dasturiga a'zo barcha xodimlarni ko'ramiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus`. Shart(lar): `bonus` qiymati kiritilgan (bo'sh emas). Natijani `bonus` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, bonus FROM employee WHERE bonus IS NOT NULL ORDER BY bonus DESC, last_name",
    "hint": "`WHERE bonus IS NOT NULL` yozing.",
    "tags": [
      "IS_NOT_NULL",
      "MOCK_Q3"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, bonus FROM employee WHERE bonus IS NOT NULL ORDER BY bonus DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus`. Shart(lar): `bonus` qiymati kiritilgan (bo'sh emas). Natijani `bonus` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE bonus IS NOT NULL` yozing.",
    "titleEn": "Bonus schema included all employees",
    "titleRu": "Bonus схема входить все сотрудники",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus`. Filter conditions: `bonus` is filled in (not empty). Sort results by `bonus` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus`. Условия отбора: `bonus` заполнено (не пустое). Отсортируйте результат по `bonus` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Omborxonada Saqlanayotgan Samolyotlar",
    "story": "`aircraft` jadvalida `STORED` samolyotlarning bazasi `NULL` qilib belgilangan.",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `status`, `delivery_date`. Shart(lar): `home_base` qiymati ko'rsatilmagan (bo'sh). Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, status, delivery_date FROM aircraft WHERE home_base IS NULL ORDER BY registration",
    "hint": "`WHERE home_base IS NULL`.",
    "tags": [
      "IS_NULL",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, type_code, status, delivery_date FROM aircraft WHERE home_base IS NULL ORDER BY registration"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `status`, `delivery_date`. Shart(lar): `home_base` qiymati ko'rsatilmagan (bo'sh). Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`WHERE home_base IS NULL`.",
    "titleEn": "Omborxonada Saqlanayotgan aircraft",
    "titleRu": "Omborxonada Saqlanayotgan самолёты",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `status`, `delivery_date`. Filter conditions: `home_base` is empty (no value recorded). Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `status`, `delivery_date`. Условия отбора: `home_base` не заполнено (пустое значение). Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "title": "Rahbari Yo'q Xodim",
    "story": "Tashkiliy ierarxiyaning eng tepasida turuvchi `manager_id IS NULL` shaxsni aniqlang.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `emp_id`, `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `manager_id` qiymati ko'rsatilmagan (bo'sh).\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE manager_id IS NULL",
    "hint": "`WHERE manager_id IS NULL`.",
    "tags": [
      "IS_NULL",
      "CEO"
    ],
    "solutions": [
      "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE manager_id IS NULL"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `emp_id`, `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `manager_id` qiymati ko'rsatilmagan (bo'sh).\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE manager_id IS NULL`.",
    "titleEn": "Rahbari absent employees",
    "titleRu": "Rahbari нет сотрудники",
    "taskEn": "From `employee`, output: `emp_id`, `first_name`, `last_name`, `job_title`, `salary`. Filter conditions: `manager_id` is empty (no value recorded).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `emp_id`, `first_name`, `last_name`, `job_title`, `salary`. Условия отбора: `manager_id` не заполнено (пустое значение).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Tashqi Pudratchilar Bajargan Ta'mirlar",
    "story": "`maintenance_event` da `engineer_id IS NULL` bo'lsa, ish tashqi pudratchiga berilgan.",
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `aircraft_id`, `event_type`, `cost`. Shart(lar): `engineer_id` qiymati ko'rsatilmagan (bo'sh); `cost` qiymati 30000 dan katta. Natijani `cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, aircraft_id, event_type, cost FROM maintenance_event WHERE engineer_id IS NULL AND cost > 30000 ORDER BY cost DESC",
    "hint": "`WHERE engineer_id IS NULL AND cost > 30000`.",
    "tags": [
      "IS_NULL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, aircraft_id, event_type, cost FROM maintenance_event WHERE engineer_id IS NULL AND cost > 30000 ORDER BY cost DESC"
    ],
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `aircraft_id`, `event_type`, `cost`. Shart(lar): `engineer_id` qiymati ko'rsatilmagan (bo'sh); `cost` qiymati 30000 dan katta. Natijani `cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`WHERE engineer_id IS NULL AND cost > 30000`.",
    "titleEn": "outer contractor execute maintenance",
    "titleRu": "внешний подрядчик выполнить техобслуживание",
    "taskEn": "From `maintenance_event`, output: `event_id`, `aircraft_id`, `event_type`, `cost`. Filter conditions: `engineer_id` is empty (no value recorded); `cost` is greater than 30000. Sort results by `cost` (descending).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `aircraft_id`, `event_type`, `cost`. Условия отбора: `engineer_id` не заполнено (пустое значение); `cost` больше 30000. Отсортируйте результат по `cost` (по убыванию).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "title": "Ro'yxatdan O'tmagan Chiptalar",
    "story": "Chipta sotilgan, lekin o'rindiq (`seat_no`) hali biriktirilmagan chiptalarni topamiz.",
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `booking_id`, `flight_id`, `fare_class`, `price`. Shart(lar): `seat_no` qiymati ko'rsatilmagan (bo'sh). Natijani `price` bo'yicha kamayish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, booking_id, flight_id, fare_class, price FROM ticket WHERE seat_no IS NULL ORDER BY price DESC LIMIT 20",
    "hint": "`WHERE seat_no IS NULL` ishlating.",
    "tags": [
      "IS_NULL",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, booking_id, flight_id, fare_class, price FROM ticket WHERE seat_no IS NULL ORDER BY price DESC LIMIT 20"
    ],
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `booking_id`, `flight_id`, `fare_class`, `price`. Shart(lar): `seat_no` qiymati ko'rsatilmagan (bo'sh). Natijani `price` bo'yicha kamayish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`WHERE seat_no IS NULL` ishlating.",
    "titleEn": "unregistered tickets",
    "titleRu": "незарегистрированных билеты",
    "taskEn": "From `ticket`, output: `ticket_id`, `booking_id`, `flight_id`, `fare_class`, `price`. Filter conditions: `seat_no` is empty (no value recorded). Sort results by `price` (descending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `ticket_id`, `booking_id`, `flight_id`, `fare_class`, `price`. Условия отбора: `seat_no` не заполнено (пустое значение). Отсортируйте результат по `price` (по убыванию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `ticket`",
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
    "title": "Bagaji Yo'q Chiptalar",
    "story": "Qo'shimcha yuk sotib olmagan (`baggage_kg IS NULL`) yo'lovchilarning `PREMIUM` chiptalari.",
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `flight_id`, `price`, `checked_in`. Shart(lar): `baggage_kg` qiymati ko'rsatilmagan (bo'sh); `fare_class` qiymati 'PREMIUM' ga teng. Natijani `ticket_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, flight_id, price, checked_in FROM ticket WHERE baggage_kg IS NULL AND fare_class = 'PREMIUM' ORDER BY ticket_id",
    "hint": "`WHERE baggage_kg IS NULL AND fare_class = 'PREMIUM'`.",
    "tags": [
      "IS_NULL",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, flight_id, price, checked_in FROM ticket WHERE baggage_kg IS NULL AND fare_class = 'PREMIUM' ORDER BY ticket_id"
    ],
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `flight_id`, `price`, `checked_in`. Shart(lar): `baggage_kg` qiymati ko'rsatilmagan (bo'sh); `fare_class` qiymati 'PREMIUM' ga teng. Natijani `ticket_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`WHERE baggage_kg IS NULL AND fare_class = 'PREMIUM'`.",
    "titleEn": "baggage absent tickets",
    "titleRu": "багаж нет билеты",
    "taskEn": "From `ticket`, output: `ticket_id`, `flight_id`, `price`, `checked_in`. Filter conditions: `baggage_kg` is empty (no value recorded); `fare_class` equals 'PREMIUM'. Sort results by `ticket_id` (ascending).\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `ticket_id`, `flight_id`, `price`, `checked_in`. Условия отбора: `baggage_kg` не заполнено (пустое значение); `fare_class` равно 'PREMIUM'. Отсортируйте результат по `ticket_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `ticket`",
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
    "title": "Amalda Uchmagan Parvozlar",
    "story": "Bekor qilingan yoki hali uchmagan reyslarda `actual_departure` ustuni `NULL` bo'ladi.",
    "taskUz": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `status`, `scheduled_departure`. Shart(lar): `actual_departure` qiymati ko'rsatilmagan (bo'sh). Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "SELECT flight_no, status, scheduled_departure FROM flight WHERE actual_departure IS NULL ORDER BY scheduled_departure LIMIT 20",
    "hint": "`WHERE actual_departure IS NULL`.",
    "tags": [
      "IS_NULL",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT flight_no, status, scheduled_departure FROM flight WHERE actual_departure IS NULL ORDER BY scheduled_departure LIMIT 20"
    ],
    "task": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `status`, `scheduled_departure`. Shart(lar): `actual_departure` qiymati ko'rsatilmagan (bo'sh). Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`WHERE actual_departure IS NULL`.",
    "titleEn": "Amalda departed flights",
    "titleRu": "Amalda вылетел рейсы",
    "taskEn": "From `flight`, output: `flight_no`, `status`, `scheduled_departure`. Filter conditions: `actual_departure` is empty (no value recorded). Sort results by `scheduled_departure` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Из `flight` выведите: `flight_no`, `status`, `scheduled_departure`. Условия отбора: `actual_departure` не заполнено (пустое значение). Отсортируйте результат по `scheduled_departure` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `email`, `frequent_flyer_tier`. Shart(lar): `email` qiymati kiritilgan (bo'sh emas); `frequent_flyer_tier` qiymati kiritilgan (bo'sh emas). Natijani `passenger_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT first_name, last_name, email, frequent_flyer_tier FROM passenger WHERE email IS NOT NULL AND frequent_flyer_tier IS NOT NULL ORDER BY passenger_id LIMIT 20",
    "hint": "Har ikkala ustun uchun `IS NOT NULL` tekshiring.",
    "tags": [
      "IS_NOT_NULL",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT first_name, last_name, email, frequent_flyer_tier FROM passenger WHERE email IS NOT NULL AND frequent_flyer_tier IS NOT NULL ORDER BY passenger_id LIMIT 20"
    ],
    "task": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `email`, `frequent_flyer_tier`. Shart(lar): `email` qiymati kiritilgan (bo'sh emas); `frequent_flyer_tier` qiymati kiritilgan (bo'sh emas). Natijani `passenger_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "explanation": "Har ikkala ustun uchun `IS NOT NULL` tekshiring.",
    "titleEn": "Email and Loyalty level present passengers",
    "titleRu": "Email и Loyalty уровень есть пассажиры",
    "taskEn": "From `passenger`, output: `first_name`, `last_name`, `email`, `frequent_flyer_tier`. Filter conditions: `email` is filled in (not empty); `frequent_flyer_tier` is filled in (not empty). Sort results by `passenger_id` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `passenger`",
    "taskRu": "Из `passenger` выведите: `first_name`, `last_name`, `email`, `frequent_flyer_tier`. Условия отбора: `email` заполнено (не пустое); `frequent_flyer_tier` заполнено (не пустое). Отсортируйте результат по `passenger_id` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `passenger`",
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
    "title": "Asosi: Bo'sh Bonusni 0 Qilish",
    "story": "Agar `bonus` `NULL` bo'lsa, `salary + bonus` ham `NULL` bo'lib qoladi! `COALESCE(bonus, 0)` bilan tuzatamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`). Shart(lar): `job_title` qiymati 'MANAGER' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`). Shart(lar): `job_title` qiymati 'MANAGER' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`COALESCE(bonus, 0)` NULL ni 0 ga almashtiradi.",
    "titleEn": "basics: empty bonus 0 do make",
    "titleRu": "основы: пустой бонус 0 сделайте",
    "taskEn": "From `employee`, output: `last_name`, `salary`, `bonus` (using `0` if missing) (`bonus`). Filter conditions: `job_title` equals 'MANAGER'. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `salary`, `bonus` (или `0`, если пусто) (`bonus`). Условия отбора: `job_title` равно 'MANAGER'. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Matn Uchun: home_base 'STORED'",
    "story": "Bazasi `NULL` bo'lgan samolyotlar uchun `'STORED'` yozuvini chiqaring.",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `status`, `home_base` (bo'sh bo'lsa `'STORED'`) (`base_display`). Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, status, COALESCE(home_base, 'STORED') AS base_display FROM aircraft ORDER BY registration",
    "hint": "`COALESCE(home_base, 'STORED')` yozing.",
    "tags": [
      "COALESCE",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, status, COALESCE(home_base, 'STORED') AS base_display FROM aircraft ORDER BY registration"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `status`, `home_base` (bo'sh bo'lsa `'STORED'`) (`base_display`). Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`COALESCE(home_base, 'STORED')` yozing.",
    "titleEn": "text for: home_base 'STORED'",
    "titleRu": "текст для: home_base 'STORED'",
    "taskEn": "From `aircraft`, output: `registration`, `status`, `home_base` (using `'STORED'` if missing) (`base_display`). Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `status`, `home_base` (или `'STORED'`, если пусто) (`base_display`). Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "title": "Loyalty Darajasi 'STANDARD'",
    "story": "Frequent flyer darajasi yo'q (`NULL`) yo'lovchilarni `'STANDARD'` deb ko'rsating.",
    "taskUz": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `frequent_flyer_tier` (bo'sh bo'lsa `'STANDARD'`) (`tier`). Shart(lar): `country_code` qiymati 'UZ' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT first_name, last_name, COALESCE(frequent_flyer_tier, 'STANDARD') AS tier FROM passenger WHERE country_code = 'UZ' ORDER BY last_name",
    "hint": "`COALESCE(frequent_flyer_tier, 'STANDARD')`.",
    "tags": [
      "COALESCE",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT first_name, last_name, COALESCE(frequent_flyer_tier, 'STANDARD') AS tier FROM passenger WHERE country_code = 'UZ' ORDER BY last_name"
    ],
    "task": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `frequent_flyer_tier` (bo'sh bo'lsa `'STANDARD'`) (`tier`). Shart(lar): `country_code` qiymati 'UZ' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "explanation": "`COALESCE(frequent_flyer_tier, 'STANDARD')`.",
    "titleEn": "Loyalty level 'STANDARD'",
    "titleRu": "Loyalty уровень 'STANDARD'",
    "taskEn": "From `passenger`, output: `first_name`, `last_name`, `frequent_flyer_tier` (using `'STANDARD'` if missing) (`tier`). Filter conditions: `country_code` equals 'UZ'. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `passenger`",
    "taskRu": "Из `passenger` выведите: `first_name`, `last_name`, `frequent_flyer_tier` (или `'STANDARD'`, если пусто) (`tier`). Условия отбора: `country_code` равно 'UZ'. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `passenger`",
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
    "title": "Chipta Bagaj Og'irligi 0",
    "story": "Bagaj sotib olmagan yo'lovchilar uchun `baggage_kg` ni `0` bilan almashtiring.",
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `price`, `baggage_kg` (bo'sh bo'lsa `0`) (`bag_kg`). Shart(lar): `fare_class` qiymati 'ECONOMY' ga teng. Natijani `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, price, COALESCE(baggage_kg, 0) AS bag_kg FROM ticket WHERE fare_class = 'ECONOMY' ORDER BY ticket_id LIMIT 25",
    "hint": "`COALESCE(baggage_kg, 0) AS bag_kg`.",
    "tags": [
      "COALESCE",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, price, COALESCE(baggage_kg, 0) AS bag_kg FROM ticket WHERE fare_class = 'ECONOMY' ORDER BY ticket_id LIMIT 25"
    ],
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `price`, `baggage_kg` (bo'sh bo'lsa `0`) (`bag_kg`). Shart(lar): `fare_class` qiymati 'ECONOMY' ga teng. Natijani `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 25 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`COALESCE(baggage_kg, 0) AS bag_kg`.",
    "titleEn": "tickets baggage Og'irligi 0",
    "titleRu": "билеты багаж Og'irligi 0",
    "taskEn": "From `ticket`, output: `ticket_id`, `price`, `baggage_kg` (using `0` if missing) (`bag_kg`). Filter conditions: `fare_class` equals 'ECONOMY'. Sort results by `ticket_id` (ascending). Return only the top 25 rows.\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `ticket_id`, `price`, `baggage_kg` (или `0`, если пусто) (`bag_kg`). Условия отбора: `fare_class` равно 'ECONOMY'. Отсортируйте результат по `ticket_id` (по возрастанию). Выведите только первые 25 строк.\n\n📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus`. Shart(lar): `bonus` qiymati 0 dan farqli (qiymati bo'sh qatorlar ham chiqishi shart!); `salary` qiymati 100000 dan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus`. Shart(lar): `bonus` qiymati 0 dan farqli (qiymati bo'sh qatorlar ham chiqishi shart!); `salary` qiymati 100000 dan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`bonus IS DISTINCT FROM 0` NULL qiymatlarni ham saqlab qoladi!",
    "titleEn": "IS DISTINCT FROM: 3-Qiymatli Mantiq trap avoid",
    "titleRu": "IS DISTINCT FROM: 3-Qiymatli Mantiq ловушка избежать",
    "taskEn": "From `employee`, output: `last_name`, `salary`, `bonus`. Filter conditions: `bonus` differs from 0 (empty values must also be included); `salary` is greater than 100000. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `salary`, `bonus`. Условия отбора: `bonus` отличается от 0 (включая пустые значения); `salary` больше 100000. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Jami To'lov",
    "story": "Endi maosh va bonus yig'indisini hisoblaymiz, bunda NULL bonus 0 ga aylanadi.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`). Shart(lar): `base_airport` qiymati 'LHR' ga teng. Natijani `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`). Shart(lar): `base_airport` qiymati 'LHR' ga teng. Natijani `total_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`salary + COALESCE(bonus, 0) AS total_pay` yozing.",
    "titleEn": "total total pay",
    "titleRu": "итого выплата",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`). Filter conditions: `base_airport` equals 'LHR'. Sort results by `total_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`). Условия отбора: `base_airport` равно 'LHR'. Отсортируйте результат по `total_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Bonus Foizini Hisoblash",
    "story": "Diqqat! `100` o'rniga `100.0` ko'paytmasini yozmasangiz, ba'zi SQL tizimlarida butun sonli bo'lish (integer division) bo'lib qoladi!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct`.",
    "titleEn": "Bonus percent calculate",
    "titleRu": "Bonus процент вычислить",
    "taskEn": "From `employee`, output: `last_name`, `salary`, `bonus` (using `0` if missing) (`bonus`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `job_title` equals 'CAPTAIN'. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `job_title` равно 'CAPTAIN'. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Bilan Nolga Bo'lish Xatosidan Qochish",
    "story": "`NULLIF(bonus, 0)` agar `bonus = 0` bo'lsa `NULL` qaytaradi, bu nolga bo'lish (`ZeroDivisionError`) ni oldini oladi!",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `bonus`, `salary` ni agar `bonus` qiymati `0` ga teng bo'lsa bo'sh (NULL), aks holda `bonus` ga bo'lish natijasi (2 o'nlik xonagacha yaxlitlab) (`salary_to_bonus_ratio`). Shart(lar): `bonus` qiymati kiritilgan (bo'sh emas). Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `bonus`, `salary` ni agar `bonus` qiymati `0` ga teng bo'lsa bo'sh (NULL), aks holda `bonus` ga bo'lish natijasi (2 o'nlik xonagacha yaxlitlab) (`salary_to_bonus_ratio`). Shart(lar): `bonus` qiymati kiritilgan (bo'sh emas). Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`NULLIF(bonus, 0)` nol bo'lganda xato o'rniga `NULL` beradi.",
    "titleEn": "with zero Bo'lish Xatosidan avoid",
    "titleRu": "с ноль Bo'lish Xatosidan избежать",
    "taskEn": "From `employee`, output: `last_name`, `bonus`, `salary` divided by `bonus` (returning NULL if equal to `0`) (rounded to 2 decimals) (`salary_to_bonus_ratio`). Filter conditions: `bonus` is filled in (not empty). Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `bonus`, `salary`, делённое на `bonus` (или NULL, если равно `0`) (округлено до 2 знака) (`salary_to_bonus_ratio`). Условия отбора: `bonus` заполнено (не пустое). Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "ORDER BY NULLS LAST",
    "story": "Kamayish tartibida saralaganda PostgreSQL odatda `NULL` ni eng boshiga qo'yadi. `NULLS LAST` bilan uni oxiriga tushiramiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `bonus`. Shart(lar): `job_title` ('DIRECTOR', 'MANAGER') lardan biri. Natijani `bonus DESC NULLS LAST` bo'yicha o'sish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `bonus`. Shart(lar): `job_title` ('DIRECTOR', 'MANAGER') lardan biri. Natijani `bonus DESC NULLS LAST` bo'yicha o'sish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ORDER BY bonus DESC NULLS LAST, last_name` yozing.",
    "titleEn": "ORDER BY NULLS LAST",
    "titleRu": "ORDER BY NULLS LAST",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `bonus`. Filter conditions: `job_title` is one of ('DIRECTOR', 'MANAGER'). Sort results by `bonus DESC NULLS LAST` (ascending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `bonus`. Условия отбора: `job_title` входит в ('DIRECTOR', 'MANAGER'). Отсортируйте результат по `bonus DESC NULLS LAST` (по возрастанию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `flight_id`, `seat_no`, `price`. Shart(lar): `fare_class` qiymati 'PREMIUM' ga teng. Natijani `seat_no ASC NULLS FIRST` bo'yicha o'sish, teng bo'lsa `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, flight_id, seat_no, price FROM ticket WHERE fare_class = 'PREMIUM' ORDER BY seat_no ASC NULLS FIRST, ticket_id LIMIT 20",
    "hint": "`ORDER BY seat_no ASC NULLS FIRST` ishlating.",
    "tags": [
      "NULLS_FIRST",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, flight_id, seat_no, price FROM ticket WHERE fare_class = 'PREMIUM' ORDER BY seat_no ASC NULLS FIRST, ticket_id LIMIT 20"
    ],
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `flight_id`, `seat_no`, `price`. Shart(lar): `fare_class` qiymati 'PREMIUM' ga teng. Natijani `seat_no ASC NULLS FIRST` bo'yicha o'sish, teng bo'lsa `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`ORDER BY seat_no ASC NULLS FIRST` ishlating.",
    "titleEn": "ORDER BY NULLS FIRST (seats Raqamisiz tickets before)",
    "titleRu": "ORDER BY NULLS FIRST (места Raqamisiz билеты до)",
    "taskEn": "From `ticket`, output: `ticket_id`, `flight_id`, `seat_no`, `price`. Filter conditions: `fare_class` equals 'PREMIUM'. Sort results by `seat_no ASC NULLS FIRST` (ascending), then `ticket_id` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `ticket_id`, `flight_id`, `seat_no`, `price`. Условия отбора: `fare_class` равно 'PREMIUM'. Отсортируйте результат по `seat_no ASC NULLS FIRST` (по возрастанию), затем по `ticket_id` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_share_pct`). Shart(lar): `salary` qiymati 80000 dan katta yoki teng. Natijani `bonus_share_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_share_pct`). Shart(lar): `salary` qiymati 80000 dan katta yoki teng. Natijani `bonus_share_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Maxrajda `(salary + COALESCE(bonus, 0))` yozing.",
    "titleEn": "total total pay Bonus Ulushi (%)",
    "titleRu": "итого выплата Bonus Ulushi (%)",
    "taskEn": "From `employee`, output: `last_name`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by sum of `salary` and `bonus` (using `0` if missing), multiplied by `100` (rounded to 1 decimal) (`bonus_share_pct`). Filter conditions: `salary` is greater than or equal to 80000. Sort results by `bonus_share_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на сумма (`salary` и `bonus` (или `0`, если пусто)) и умноженное на `100` (округлено до 1 знака) (`bonus_share_pct`). Условия отбора: `salary` больше или равно 80000. Отсортируйте результат по `bonus_share_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `bonus`, agar `bonus` qiymati ko'rsatilmagan (bo'sh) bo'lsa `'Not on scheme'`; agar `bonus` qiymati 0 ga teng bo'lsa `'On scheme ($0)'`; aks holda `'Paid bonus'` (`bonus_status`). Shart(lar): `salary` qiymati 55000 dan katta. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `bonus`, agar `bonus` qiymati ko'rsatilmagan (bo'sh) bo'lsa `'Not on scheme'`; agar `bonus` qiymati 0 ga teng bo'lsa `'On scheme ($0)'`; aks holda `'Paid bonus'` (`bonus_status`). Shart(lar): `salary` qiymati 55000 dan katta. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`CASE WHEN bonus IS NULL ... WHEN bonus = 0 ... ELSE ... END` yozing.",
    "titleEn": "Employees: Missing Values & Conditional Logic (#122)",
    "titleRu": "Сотрудники: Пустые значения и условия (#122)",
    "taskEn": "From `employee`, output: `last_name`, `bonus`, if `bonus` is empty (no value recorded) then `'Not on scheme'`; if `bonus` equals 0 then `'On scheme ($0)'`; otherwise `'Paid bonus'` (`bonus_status`). Filter conditions: `salary` is greater than 55000. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `bonus`, если `bonus` не заполнено (пустое значение), то `'Not on scheme'`; если `bonus` равно 0, то `'On scheme ($0)'`; иначе `'Paid bonus'` (`bonus_status`). Условия отбора: `salary` больше 55000. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "O'zbekiston Birlashgan Qirollik Xodimlari Bonus Foizi",
    "story": "`base_airport IN ('TAS', 'LHR')` va `salary > 60000` xodimlari uchun bonus hisoboti.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `base_airport`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (2 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `base_airport` ('TAS', 'LHR') lardan biri; `salary` qiymati 60000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `base_airport`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (2 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `base_airport` ('TAS', 'LHR') lardan biri; `salary` qiymati 60000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "2 o'nlik xona uchun `ROUND(..., 2)` ishlating.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#123)",
    "titleRu": "O'zbekiston объединить Qirollik сотрудники Bonus процент",
    "taskEn": "From `employee`, output: `last_name`, `base_airport`, `bonus` (using `0` if missing) (`bonus`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 2 decimals) (`bonus_pct`). Filter conditions: `base_airport` is one of ('TAS', 'LHR'); `salary` is greater than 60000. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `base_airport`, `bonus` (или `0`, если пусто) (`bonus`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 2 знака) (`bonus_pct`). Условия отбора: `base_airport` входит в ('TAS', 'LHR'); `salary` больше 60000. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Chipta Yuk Narxi Bahosi",
    "story": "Bagaj `NULL` bo'lsa `0` kg deb olib, har kilogramm uchun taxminiy $15 qo'shimcha qiymat hisoblang.",
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `price`, `baggage_kg` (bo'sh bo'lsa `0`) (`bag_kg`), `price` va `baggage_kg` (bo'sh bo'lsa `0`) ning `15.0` ga ko'paytmasi yig'indisi (2 o'nlik xonagacha yaxlitlab) (`estimated_value`). Shart(lar): `fare_class` qiymati 'BUSINESS' ga teng. Natijani `estimated_value` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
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
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `price`, `baggage_kg` (bo'sh bo'lsa `0`) (`bag_kg`), `price` va `baggage_kg` (bo'sh bo'lsa `0`) ning `15.0` ga ko'paytmasi yig'indisi (2 o'nlik xonagacha yaxlitlab) (`estimated_value`). Shart(lar): `fare_class` qiymati 'BUSINESS' ga teng. Natijani `estimated_value` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`COALESCE(baggage_kg, 0) * 15.0` yozing.",
    "titleEn": "Tickets: Ratio & Rounding Metrics (#124)",
    "titleRu": "Билеты: Расчёты и процентные метрики (#124)",
    "taskEn": "From `ticket`, output: `ticket_id`, `price`, `baggage_kg` (using `0` if missing) (`bag_kg`), sum of `price` and `baggage_kg` (using `0` if missing) multiplied by `15.0` (rounded to 2 decimals) (`estimated_value`). Filter conditions: `fare_class` equals 'BUSINESS'. Sort results by `estimated_value` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `ticket_id`, `price`, `baggage_kg` (или `0`, если пусто) (`bag_kg`), сумма (`price` и `baggage_kg` (или `0`, если пусто), умноженное на `15.0`) (округлено до 2 знака) (`estimated_value`). Условия отбора: `fare_class` равно 'BUSINESS'. Отсортируйте результат по `estimated_value` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `status`, `home_base` (bo'sh bo'lsa `'NONE'`) (`base`). Shart(lar): `home_base` qiymati 'LHR' dan farqli (qiymati bo'sh qatorlar ham chiqishi shart!). Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `status`, `home_base` (bo'sh bo'lsa `'NONE'`) (`base`). Shart(lar): `home_base` qiymati 'LHR' dan farqli (qiymati bo'sh qatorlar ham chiqishi shart!). Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`WHERE home_base IS DISTINCT FROM 'LHR'` NULL qatorlarni ham o'tkazadi.",
    "titleEn": "Home Base IS DISTINCT FROM 'LHR' (STORED ni also retrieve!)",
    "titleRu": "Home Base IS DISTINCT FROM 'LHR' (STORED ni также получить!)",
    "taskEn": "From `aircraft`, output: `registration`, `status`, `home_base` (using `'NONE'` if missing) (`base`). Filter conditions: `home_base` differs from 'LHR' (empty values must also be included). Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `status`, `home_base` (или `'NONE'`, если пусто) (`base`). Условия отбора: `home_base` отличается от 'LHR' (включая пустые значения). Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus_filled`). Shart(lar): `manager_id` qiymati kiritilgan (bo'sh emas); `bonus` qiymati ko'rsatilmagan (bo'sh). Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus_filled`). Shart(lar): `manager_id` qiymati kiritilgan (bo'sh emas); `bonus` qiymati ko'rsatilmagan (bo'sh). Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`manager_id IS NOT NULL AND bonus IS NULL`.",
    "titleEn": "managers existing and bonus empty employees",
    "titleRu": "менеджеры существующий и бонус пустой сотрудники",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus_filled`). Filter conditions: `manager_id` is filled in (not empty); `bonus` is empty (no value recorded). Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus_filled`). Условия отбора: `manager_id` заполнено (не пустое); `bonus` не заполнено (пустое значение). Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Yo'lovchi Emailini Bilan To'ldirish",
    "story": "Emaili kiritilmagan mijozlarga `'no-email@skylink.local'` ko'rsatilsin (`LIMIT 15`).",
    "taskUz": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `email` (bo'sh bo'lsa `'no-email@skylink.local'`) (`contact_email`). Shart(lar): `country_code` qiymati 'GB' ga teng. Natijani `passenger_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT first_name, last_name, COALESCE(email, 'no-email@skylink.local') AS contact_email FROM passenger WHERE country_code = 'GB' ORDER BY passenger_id LIMIT 15",
    "hint": "`COALESCE(email, 'no-email@skylink.local')`.",
    "tags": [
      "COALESCE",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT first_name, last_name, COALESCE(email, 'no-email@skylink.local') AS contact_email FROM passenger WHERE country_code = 'GB' ORDER BY passenger_id LIMIT 15"
    ],
    "task": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `email` (bo'sh bo'lsa `'no-email@skylink.local'`) (`contact_email`). Shart(lar): `country_code` qiymati 'GB' ga teng. Natijani `passenger_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "explanation": "`COALESCE(email, 'no-email@skylink.local')`.",
    "titleEn": "passengers Emailini with To'ldirish",
    "titleRu": "пассажиры Emailini с To'ldirish",
    "taskEn": "From `passenger`, output: `first_name`, `last_name`, `email` (using `'no-email@skylink.local'` if missing) (`contact_email`). Filter conditions: `country_code` equals 'GB'. Sort results by `passenger_id` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `passenger`",
    "taskRu": "Из `passenger` выведите: `first_name`, `last_name`, `email` (или `'no-email@skylink.local'`, если пусто) (`contact_email`). Условия отбора: `country_code` равно 'GB'. Отсортируйте результат по `passenger_id` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `passenger`",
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
    "title": "Kapitansiz Yoki Samolyotsiz Parvozlar",
    "story": "Rejalashtirilgan reyslarda `aircraft_id` yoki `captain_id` hali tayinlanmagan (`NULL`) bo'lishi mumkin.",
    "taskUz": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `status`, `aircraft_id` (bo'sh bo'lsa `0`) (`ac_id`), `captain_id` (bo'sh bo'lsa `0`) (`cap_id`). Shart(lar): (`aircraft_id` qiymati ko'rsatilmagan (bo'sh) yoki `captain_id` qiymati ko'rsatilmagan (bo'sh)). Natijani `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `status`, `aircraft_id` (bo'sh bo'lsa `0`) (`ac_id`), `captain_id` (bo'sh bo'lsa `0`) (`cap_id`). Shart(lar): (`aircraft_id` qiymati ko'rsatilmagan (bo'sh) yoki `captain_id` qiymati ko'rsatilmagan (bo'sh)). Natijani `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`WHERE aircraft_id IS NULL OR captain_id IS NULL`.",
    "titleEn": "captains or aircraft flights",
    "titleRu": "капитаны или самолёты рейсы",
    "taskEn": "From `flight`, output: `flight_no`, `status`, `aircraft_id` (using `0` if missing) (`ac_id`), `captain_id` (using `0` if missing) (`cap_id`). Filter conditions: (`aircraft_id` is empty (no value recorded) OR `captain_id` is empty (no value recorded)). Sort results by `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Из `flight` выведите: `flight_no`, `status`, `aircraft_id` (или `0`, если пусто) (`ac_id`), `captain_id` (или `0`, если пусто) (`cap_id`). Условия отбора: (`aircraft_id` не заполнено (пустое значение) ИЛИ `captain_id` не заполнено (пустое значение)). Отсортируйте результат по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight`",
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
    "title": "O'rtacha Maoshga Nisbatan Chetlashish",
    "story": "`engineer` lar uchun $60,000 bazaviy me'yordan maosh necha foiz farq qilishini hisoblang.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `salary` dan `60000` ayirmasi ni `60000` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_vs_60k`). Shart(lar): `job_title` qiymati 'ENGINEER' ga teng. Natijani `pct_vs_60k` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `salary` dan `60000` ayirmasi ni `60000` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_vs_60k`). Shart(lar): `job_title` qiymati 'ENGINEER' ga teng. Natijani `pct_vs_60k` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ROUND(100.0 * (salary - 60000) / 60000, 1)`.",
    "titleEn": "average salary Nisbatan Chetlashish",
    "titleRu": "среднее зарплата Nisbatan Chetlashish",
    "taskEn": "From `employee`, output: `last_name`, `salary`, `salary` minus `60000` divided by `60000`, multiplied by `100` (rounded to 1 decimal) (`pct_vs_60k`). Filter conditions: `job_title` equals 'ENGINEER'. Sort results by `pct_vs_60k` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `salary`, `salary` минус `60000`, делённое на `60000` и умноженное на `100` (округлено до 1 знака) (`pct_vs_60k`). Условия отбора: `job_title` равно 'ENGINEER'. Отсортируйте результат по `pct_vs_60k` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Bilan Pudratchi Ta'mir Xarajatlari (%)",
    "story": "`engineer_id` yo'q bo'lsa `-1` chiqaring va narxni 1000 ga bo'lib ming dollarlarda 1 o'nlikda yaxlitlang.",
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `engineer_id` (bo'sh bo'lsa `-1`) (`eng_id`), `cost`, `cost` ni `1000.0` ga bo'lish natijasi (1 o'nlik xonagacha yaxlitlab) (`cost_k`). Shart(lar): `event_type` qiymati 'B-CHECK' ga teng. Natijani `cost` bo'yicha kamayish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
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
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `engineer_id` (bo'sh bo'lsa `-1`) (`eng_id`), `cost`, `cost` ni `1000.0` ga bo'lish natijasi (1 o'nlik xonagacha yaxlitlab) (`cost_k`). Shart(lar): `event_type` qiymati 'B-CHECK' ga teng. Natijani `cost` bo'yicha kamayish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`COALESCE(engineer_id, -1)` va `ROUND(cost / 1000.0, 1)`.",
    "titleEn": "with contractor maintenance cost (%)",
    "titleRu": "с подрядчик техобслуживание расходы (%)",
    "taskEn": "From `maintenance_event`, output: `event_id`, `engineer_id` (using `-1` if missing) (`eng_id`), `cost`, `cost` divided by `1000.0` (rounded to 1 decimal) (`cost_k`). Filter conditions: `event_type` equals 'B-CHECK'. Sort results by `cost` (descending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `engineer_id` (или `-1`, если пусто) (`eng_id`), `cost`, `cost`, делённое на `1000.0` (округлено до 1 знака) (`cost_k`). Условия отбора: `event_type` равно 'B-CHECK'. Отсортируйте результат по `cost` (по убыванию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "title": "Yillik Kompensatsiya To'plami",
    "story": "`FIRST OFFICER` lar uchun bonus (NULL=0) qo'shilgan jami paket va bonusning bazaga nisbati.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `job_title` qiymati 'FIRST OFFICER' ga teng. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `job_title` qiymati 'FIRST OFFICER' ga teng. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`COALESCE(bonus, 0)` ni 3 joyda qo'llang.",
    "titleEn": "annual Kompensatsiya set",
    "titleRu": "годовой Kompensatsiya множество",
    "taskEn": "From `employee`, output: `last_name`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `job_title` equals 'FIRST OFFICER'. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `job_title` равно 'FIRST OFFICER'. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Ekonom va Biznes O'rindiqlar Nisbati",
    "story": "Har bir `aircraft_type` da biznes klass o'rindiqlar jami o'rindiqlarning necha foizini egallaydi?",
    "taskUz": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `seats_business`, `seats_economy` va `seats_business` yig'indisi (`total_seats`), `seats_business` ni `seats_economy` va `seats_business` yig'indisi ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`biz_pct`). Natijani `biz_pct` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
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
    "task": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `seats_business`, `seats_economy` va `seats_business` yig'indisi (`total_seats`), `seats_business` ni `seats_economy` va `seats_business` yig'indisi ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`biz_pct`). Natijani `biz_pct` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "explanation": "`ROUND(100.0 * seats_business / (seats_economy + seats_business), 1)`.",
    "titleEn": "Ekonom and business seats Nisbati",
    "titleRu": "Ekonom и бизнес места Nisbati",
    "taskEn": "From `aircraft_type`, output: `type_code`, `seats_business`, sum of `seats_economy` and `seats_business` (`total_seats`), `seats_business` divided by sum of `seats_economy` and `seats_business`, multiplied by `100` (rounded to 1 decimal) (`biz_pct`). Sort results by `biz_pct` (descending).\n\n📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "Из `aircraft_type` выведите: `type_code`, `seats_business`, сумма (`seats_economy` и `seats_business`) (`total_seats`), `seats_business`, делённое на сумма (`seats_economy` и `seats_business`) и умноженное на `100` (округлено до 1 знака) (`biz_pct`). Отсортируйте результат по `biz_pct` (по убыванию).\n\n📋 **Исходные таблицы:** `aircraft_type`",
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
    "title": "Bilan 0 Bonusni Yashirish (Hisobot Ko'rinishi)",
    "story": "`0.00` olganlar va `NULL` olganlarni bir xil bo'sh ko'rsatish uchun `NULLIF(bonus, 0)` ishlatiladi.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `bonus`, agar `bonus` qiymati `0` ga teng bo'lsa bo'sh (NULL), aks holda `bonus` (`paid_bonus_only`). Shart(lar): `job_title` ('MANAGER', 'FIRST OFFICER') lardan biri. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, bonus, NULLIF(bonus, 0) AS paid_bonus_only FROM employee WHERE job_title IN ('MANAGER', 'FIRST OFFICER') ORDER BY last_name",
    "hint": "`NULLIF(bonus, 0)` nolni `NULL` ga aylantiradi.",
    "tags": [
      "NULLIF",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT last_name, bonus, NULLIF(bonus, 0) AS paid_bonus_only FROM employee WHERE job_title IN ('MANAGER', 'FIRST OFFICER') ORDER BY last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `bonus`, agar `bonus` qiymati `0` ga teng bo'lsa bo'sh (NULL), aks holda `bonus` (`paid_bonus_only`). Shart(lar): `job_title` ('MANAGER', 'FIRST OFFICER') lardan biri. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`NULLIF(bonus, 0)` nolni `NULL` ga aylantiradi.",
    "titleEn": "with 0 bonus Yashirish (report Ko'rinishi)",
    "titleRu": "с 0 бонус Yashirish (отчёт Ko'rinishi)",
    "taskEn": "From `employee`, output: `last_name`, `bonus`, `bonus` (returning NULL if equal to `0`) (`paid_bonus_only`). Filter conditions: `job_title` is one of ('MANAGER', 'FIRST OFFICER'). Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `bonus`, `bonus` (или NULL, если равно `0`) (`paid_bonus_only`). Условия отбора: `job_title` входит в ('MANAGER', 'FIRST OFFICER'). Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Soliq Chegirilgan Sof To'lov",
    "story": "12% soliqdan keyingi sof `net_pay` va bonus foizini hisoblang.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi ning `0.88` ga ko'paytmasi (2 o'nlik xonagacha yaxlitlab) (`net_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 90000 dan katta. Natijani `net_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi ning `0.88` ga ko'paytmasi (2 o'nlik xonagacha yaxlitlab) (`net_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 90000 dan katta. Natijani `net_pay` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2)` yozing.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#134)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#134)",
    "taskEn": "From `employee`, output: `last_name`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), sum of `salary` and `bonus` (using `0` if missing) multiplied by `0.88` (rounded to 2 decimals) (`net_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `salary` is greater than 90000. Sort results by `net_pay` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), сумма (`salary` и `bonus` (или `0`, если пусто)), умноженное на `0.88` (округлено до 2 знака) (`net_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `salary` больше 90000. Отсортируйте результат по `net_pay` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Katta Maosh Yo'q Bonus Auditorligi",
    "story": "Maoshi $70,000 dan yuqori bo'lib, lekin bonusi `0` yoki `NULL` (`COALESCE(bonus, 0) = 0`) bo'lganlar.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus`. Shart(lar): `salary` qiymati 70000 dan katta; `bonus` (bo'sh bo'lsa `0`) qiymati 0 ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus`. Shart(lar): `salary` qiymati 70000 dan katta; `bonus` (bo'sh bo'lsa `0`) qiymati 0 ga teng. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`COALESCE(bonus, 0) = 0` ham NULL ni, ham 0 ni ushlaydi.",
    "titleEn": "greater salary absent Bonus Auditorligi",
    "titleRu": "больше зарплата нет Bonus Auditorligi",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus`. Filter conditions: `salary` is greater than 70000; `bonus` (using `0` if missing) equals 0. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus`. Условия отбора: `salary` больше 70000; `bonus` (или `0`, если пусто) равно 0. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q3 Tayyorgarlik #1: Maosh 50,000 Uchun To'liq Bonus Hisoboti",
    "story": "Mock Q3 modelini `salary > 50000` chegarasi bilan mashq qilamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 50000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 50000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Mock Q3 bilan bir xil formulalar, faqat `salary > 50000`.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#136)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#136)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `salary` is greater than 50000. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `salary` больше 50000. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q3 Tayyorgarlik #2: Maosh 60,000 va Bonus 0",
    "story": "Endi faqat haqiqatan ham musbat (`> 0`) bonus olgan yuqori maoshli xodimlarni tahlil qilamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 60000 dan katta; `bonus` (bo'sh bo'lsa `0`) qiymati 0 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 60000 AND COALESCE(bonus, 0) > 0 ORDER BY bonus_pct DESC, last_name",
    "hint": "`AND COALESCE(bonus, 0) > 0` qo'shing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "COALESCE"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 60000 AND COALESCE(bonus, 0) > 0 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 60000 dan katta; `bonus` (bo'sh bo'lsa `0`) qiymati 0 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`AND COALESCE(bonus, 0) > 0` qo'shing.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#137)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#137)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `salary` is greater than 60000; `bonus` (using `0` if missing) is greater than 0. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `salary` больше 60000; `bonus` (или `0`, если пусто) больше 0. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q3 Tayyorgarlik #3: Maosh 50,000 Uchun Bonus Foizi",
    "story": "Operatsion xodimlar (`salary <= 50000`) orasida bonus foizi qanday?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 50000 dan kichik yoki teng. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 50000 dan kichik yoki teng. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE salary <= 50000`.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#138)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#138)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `salary` is less than or equal to 50000. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `salary` меньше или равно 50000. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q3 Tayyorgarlik #4: Ikki O'nlik Xonali Bonus Foizi",
    "story": "Moliya bo'limi bu safar 2 o'nlik xonagacha aniqlik talab qildi.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (2 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 75000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 2) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 2)` yozing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "ROUND"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 2) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (2 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 75000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 2)` yozing.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#139)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#139)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 2 decimals) (`bonus_pct`). Filter conditions: `salary` is greater than 75000. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 2 знака) (`bonus_pct`). Условия отбора: `salary` больше 75000. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 75000 dan katta; `job_title` qiymati 'CEO' ga teng emas. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 AND job_title <> 'CEO' ORDER BY bonus_pct DESC, last_name",
    "hint": "`AND job_title <> 'CEO'` qo'shing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "CEO"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 AND job_title <> 'CEO' ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 75000 dan katta; `job_title` qiymati 'CEO' ga teng emas. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`AND job_title <> 'CEO'` qo'shing.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#140)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#140)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `salary` is greater than 75000; `job_title` is not equal to 'CEO'. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `salary` больше 75000; `job_title` не равно 'CEO'. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `base_airport` qiymati 'LHR' ga teng; `salary` qiymati 40000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE base_airport = 'LHR' AND salary > 40000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`WHERE base_airport = 'LHR' AND salary > 40000`.",
    "tags": [
      "MOCK_Q3_DRILL",
      "LHR"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE base_airport = 'LHR' AND salary > 40000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `base_airport` qiymati 'LHR' ga teng; `salary` qiymati 40000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE base_airport = 'LHR' AND salary > 40000`.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#141)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#141)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `base_airport` equals 'LHR'; `salary` is greater than 40000. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `base_airport` равно 'LHR'; `salary` больше 40000. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q3 Tayyorgarlik #7: Bonus Sxemasi Yozuvi Bilan",
    "story": "Mock Q3 ustunlariga qo'shimcha ravishda `CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END AS has_scheme` ustunini qo'shing.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), agar `bonus` qiymati ko'rsatilmagan (bo'sh) bo'lsa `'NO'`; aks holda `'YES'` (`has_scheme`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 75000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END AS has_scheme, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END` qo'shing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "CASE"
    ],
    "solutions": [
      "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END AS has_scheme, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), agar `bonus` qiymati ko'rsatilmagan (bo'sh) bo'lsa `'NO'`; aks holda `'YES'` (`has_scheme`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 75000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`CASE WHEN bonus IS NULL THEN 'NO' ELSE 'YES' END` qo'shing.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#142)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#142)",
    "taskEn": "From `employee`, output: `last_name`, `salary`, `bonus` (using `0` if missing) (`bonus`), if `bonus` is empty (no value recorded) then `'NO'`; otherwise `'YES'` (`has_scheme`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `salary` is greater than 75000. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), если `bonus` не заполнено (пустое значение), то `'NO'`; иначе `'YES'` (`has_scheme`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `salary` больше 75000. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_of_total_pct`). Shart(lar): `salary` qiymati 75000 dan katta. Natijani `bonus_of_total_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_of_total_pct FROM employee WHERE salary > 75000 ORDER BY bonus_of_total_pct DESC, last_name",
    "hint": "Bo'luvchiga `(salary + COALESCE(bonus, 0))` yozing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "PERCENT"
    ],
    "solutions": [
      "SELECT last_name, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 1) AS bonus_of_total_pct FROM employee WHERE salary > 75000 ORDER BY bonus_of_total_pct DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_of_total_pct`). Shart(lar): `salary` qiymati 75000 dan katta. Natijani `bonus_of_total_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Bo'luvchiga `(salary + COALESCE(bonus, 0))` yozing.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#143)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#143)",
    "taskEn": "From `employee`, output: `last_name`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by sum of `salary` and `bonus` (using `0` if missing), multiplied by `100` (rounded to 1 decimal) (`bonus_of_total_pct`). Filter conditions: `salary` is greater than 75000. Sort results by `bonus_of_total_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на сумма (`salary` и `bonus` (или `0`, если пусто)) и умноженное на `100` (округлено до 1 знака) (`bonus_of_total_pct`). Условия отбора: `salary` больше 75000. Отсортируйте результат по `bonus_of_total_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q3 Tayyorgarlik #9: Total Pay 100,000 Bo'lganlar",
    "story": "Bazaviy maosh + bonus yig'indisi `$100,000` dan oshgan top menejer va kapitanlar.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi qiymati 100000 dan katta. Natijani `total_pay` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary + COALESCE(bonus, 0) > 100000 ORDER BY total_pay DESC, last_name",
    "hint": "`WHERE salary + COALESCE(bonus, 0) > 100000`.",
    "tags": [
      "MOCK_Q3_DRILL",
      "WHERE"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary + COALESCE(bonus, 0) > 100000 ORDER BY total_pay DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi qiymati 100000 dan katta. Natijani `total_pay` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE salary + COALESCE(bonus, 0) > 100000`.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#144)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#144)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: sum of `salary` and `bonus` (using `0` if missing) is greater than 100000. Sort results by `total_pay` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: сумма (`salary` и `bonus` (или `0`, если пусто)) больше 100000. Отсортируйте результат по `total_pay` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mock Q3 Tayyorgarlik #10: Maoshi 75,000 Bo'lib, Bonus Foizi 10% Lar",
    "story": "Ham `salary > 75000`, ham bonus foizi `10%` dan katta (`COALESCE(bonus, 0) > salary * 0.10`) xodimlar.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 75000 dan katta; `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat qiymati 10 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 AND 100.0 * COALESCE(bonus, 0) / salary > 10 ORDER BY bonus_pct DESC, last_name",
    "hint": "Alias `bonus_pct` ni `WHERE` da ishlatib bo'lmaydi, formulani `WHERE` da takror yozing!",
    "tags": [
      "MOCK_Q3_DRILL",
      "WHERE_TRAP"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 AND 100.0 * COALESCE(bonus, 0) / salary > 10 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 75000 dan katta; `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat qiymati 10 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Alias `bonus_pct` ni `WHERE` da ishlatib bo'lmaydi, formulani `WHERE` da takror yozing!",
    "titleEn": "Employees: Ratio & Rounding Metrics (#145)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#145)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `salary` is greater than 75000; `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` is greater than 10. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `salary` больше 75000; `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` больше 10. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `job_title` ('MANAGER', 'CAPTAIN') lardan biri; `salary` qiymati 75000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE job_title IN ('MANAGER', 'CAPTAIN') AND salary > 75000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`IN ('MANAGER', 'CAPTAIN')` bilan Mock Q3 shablonini yozing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "IN"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE job_title IN ('MANAGER', 'CAPTAIN') AND salary > 75000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `job_title` ('MANAGER', 'CAPTAIN') lardan biri; `salary` qiymati 75000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`IN ('MANAGER', 'CAPTAIN')` bilan Mock Q3 shablonini yozing.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#146)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#146)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `job_title` is one of ('MANAGER', 'CAPTAIN'); `salary` is greater than 75000. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `job_title` входит в ('MANAGER', 'CAPTAIN'); `salary` больше 75000. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `price`, `baggage_kg` (bo'sh bo'lsa `0`) (`bag_kg`), `price` va `baggage_kg` (bo'sh bo'lsa `0`) ning `10.0` ga ko'paytmasi yig'indisi (2 o'nlik xonagacha yaxlitlab) (`total_val`), `baggage_kg` (bo'sh bo'lsa `0`) ning `10.0` ga ko'paytmasi ni `price` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bag_pct`). Shart(lar): `fare_class` qiymati 'BUSINESS' ga teng; `price` qiymati 800 dan katta. Natijani `bag_pct` bo'yicha kamayish, teng bo'lsa `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, price, COALESCE(baggage_kg, 0) AS bag_kg, ROUND(price + COALESCE(baggage_kg, 0) * 10.0, 2) AS total_val, ROUND(100.0 * (COALESCE(baggage_kg, 0) * 10.0) / price, 1) AS bag_pct FROM ticket WHERE fare_class = 'BUSINESS' AND price > 800 ORDER BY bag_pct DESC, ticket_id LIMIT 15",
    "hint": "Mock Q3 texnikasini `ticket` ga qo'llang.",
    "tags": [
      "MOCK_Q3_DRILL",
      "TICKET"
    ],
    "solutions": [
      "SELECT ticket_id, price, COALESCE(baggage_kg, 0) AS bag_kg, ROUND(price + COALESCE(baggage_kg, 0) * 10.0, 2) AS total_val, ROUND(100.0 * (COALESCE(baggage_kg, 0) * 10.0) / price, 1) AS bag_pct FROM ticket WHERE fare_class = 'BUSINESS' AND price > 800 ORDER BY bag_pct DESC, ticket_id LIMIT 15"
    ],
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `price`, `baggage_kg` (bo'sh bo'lsa `0`) (`bag_kg`), `price` va `baggage_kg` (bo'sh bo'lsa `0`) ning `10.0` ga ko'paytmasi yig'indisi (2 o'nlik xonagacha yaxlitlab) (`total_val`), `baggage_kg` (bo'sh bo'lsa `0`) ning `10.0` ga ko'paytmasi ni `price` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bag_pct`). Shart(lar): `fare_class` qiymati 'BUSINESS' ga teng; `price` qiymati 800 dan katta. Natijani `bag_pct` bo'yicha kamayish, teng bo'lsa `ticket_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "Mock Q3 texnikasini `ticket` ga qo'llang.",
    "titleEn": "Tickets: Ratio & Rounding Metrics (#147)",
    "titleRu": "Билеты: Расчёты и процентные метрики (#147)",
    "taskEn": "From `ticket`, output: `ticket_id`, `price`, `baggage_kg` (using `0` if missing) (`bag_kg`), sum of `price` and `baggage_kg` (using `0` if missing) multiplied by `10.0` (rounded to 2 decimals) (`total_val`), `baggage_kg` (using `0` if missing) multiplied by `10.0` divided by `price`, multiplied by `100` (rounded to 1 decimal) (`bag_pct`). Filter conditions: `fare_class` equals 'BUSINESS'; `price` is greater than 800. Sort results by `bag_pct` (descending), then `ticket_id` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `ticket_id`, `price`, `baggage_kg` (или `0`, если пусто) (`bag_kg`), сумма (`price` и `baggage_kg` (или `0`, если пусто), умноженное на `10.0`) (округлено до 2 знака) (`total_val`), `baggage_kg` (или `0`, если пусто), умноженное на `10.0`, делённое на `price` и умноженное на `100` (округлено до 1 знака) (`bag_pct`). Условия отбора: `fare_class` равно 'BUSINESS'; `price` больше 800. Отсортируйте результат по `bag_pct` (по убыванию), затем по `ticket_id` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `hire_date` qiymati `'2014-01-01'` dan kichik. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE hire_date < DATE '2014-01-01' ORDER BY bonus_pct DESC, last_name",
    "hint": "`WHERE hire_date < DATE '2014-01-01'`.",
    "tags": [
      "MOCK_Q3_DRILL",
      "DATE"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE hire_date < DATE '2014-01-01' ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `hire_date` qiymati `'2014-01-01'` dan kichik. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE hire_date < DATE '2014-01-01'`.",
    "titleEn": "Employees: Ratio & Rounding Metrics (#148)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#148)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `hire_date` is less than `'2014-01-01'`. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `hire_date` меньше `'2014-01-01'`. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`). Shart(lar): `salary` qiymati 75000 dan katta; (`bonus` qiymati ko'rsatilmagan (bo'sh) yoki `bonus` qiymati 0 ga teng). Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay FROM employee WHERE salary > 75000 AND (bonus IS NULL OR bonus = 0) ORDER BY salary DESC",
    "hint": "`AND (bonus IS NULL OR bonus = 0)` qavslari bilan yozing.",
    "tags": [
      "MOCK_Q3_DRILL",
      "NULL_VS_ZERO"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay FROM employee WHERE salary > 75000 AND (bonus IS NULL OR bonus = 0) ORDER BY salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`). Shart(lar): `salary` qiymati 75000 dan katta; (`bonus` qiymati ko'rsatilmagan (bo'sh) yoki `bonus` qiymati 0 ga teng). Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`AND (bonus IS NULL OR bonus = 0)` qavslari bilan yozing.",
    "titleEn": "Employees: Missing Values & Conditional Logic (#149)",
    "titleRu": "Сотрудники: Пустые значения и условия (#149)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`). Filter conditions: `salary` is greater than 75000; (`bonus` is empty (no value recorded) OR `bonus` equals 0). Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`). Условия отбора: `salary` больше 75000; (`bonus` не заполнено (пустое значение) ИЛИ `bonus` равно 0). Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 75000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name",
    "hint": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` va `ORDER BY bonus_pct DESC, last_name`!",
    "tags": [
      "MOCK_Q3_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct FROM employee WHERE salary > 75000 ORDER BY bonus_pct DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`bonus_pct`). Shart(lar): `salary` qiymati 75000 dan katta. Natijani `bonus_pct` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`ROUND(100.0 * COALESCE(bonus, 0) / salary, 1) AS bonus_pct` va `ORDER BY bonus_pct DESC, last_name`!",
    "titleEn": "Employees: Ratio & Rounding Metrics (#150)",
    "titleRu": "Сотрудники: Расчёты и процентные метрики (#150)",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), `bonus` (using `0` if missing) divided by `salary`, multiplied by `100` (rounded to 1 decimal) (`bonus_pct`). Filter conditions: `salary` is greater than 75000. Sort results by `bonus_pct` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), `bonus` (или `0`, если пусто), делённое на `salary` и умноженное на `100` (округлено до 1 знака) (`bonus_pct`). Условия отбора: `salary` больше 75000. Отсортируйте результат по `bonus_pct` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
