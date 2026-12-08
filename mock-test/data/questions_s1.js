/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 1 (1–50)
 * Trilingual (UZ / RU / EN)
 */
(function (root) {
  const list = [
  {
    "id": 1,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Barcha Samolyotlar Ro'yxati (Registration & Status)",
    "story": "SkyLink flot menejeri barcha mavjud samolyotlarning ro'yxatga olish raqami va joriy holatini ko'rmoqchi.",
    "taskUz": "`aircraft` jadvalidan har bir samolyotning `registration`, `type_code` va `status` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, status FROM aircraft",
    "hint": "`SELECT registration, type_code, status FROM aircraft` buyrug'ini yozing.",
    "tags": [
      "SELECT",
      "AIRCRAFT",
      "W4"
    ],
    "solutions": [
      "SELECT registration, type_code, status FROM aircraft"
    ],
    "task": "`aircraft` jadvalidan har bir samolyotning `registration`, `type_code` va `status` ustunlarini chiqaring.",
    "explanation": "`SELECT registration, type_code, status FROM aircraft` buyrug'ini yozing.",
    "titleEn": "all aircraft list (Registration & Status)",
    "titleRu": "все самолёты список (Registration & Status)",
    "taskEn": "`aircraft` table each aircraft `registration`, `type_code` and `status` columns display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`aircraft` таблица для каждого самолёты `registration`, `type_code` и `status` столбцы вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`SELECT registration, type_code, status FROM aircraft` command write.",
    "hintRu": "`SELECT registration, type_code, status FROM aircraft` команда написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 2,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Faol (ACTIVE) Holatdagi Samolyotlar",
    "story": "Jadvalda `STORED` va `MAINTENANCE` samolyotlar ham bor. Faqat parvozga tayyor samolyotlar kerak.",
    "taskUz": "`status = 'ACTIVE'` bo'lgan samolyotlarning `registration`, `type_code`, `home_base` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, home_base FROM aircraft WHERE status = 'ACTIVE'",
    "hint": "`WHERE status = 'ACTIVE'` shartidan foydalaning.",
    "tags": [
      "WHERE",
      "FILTER",
      "W4"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base FROM aircraft WHERE status = 'ACTIVE'"
    ],
    "task": "`status = 'ACTIVE'` bo'lgan samolyotlarning `registration`, `type_code`, `home_base` ustunlarini chiqaring.",
    "explanation": "`WHERE status = 'ACTIVE'` shartidan foydalaning.",
    "titleEn": "active (ACTIVE) status aircraft",
    "titleRu": "активный (ACTIVE) статус самолёты",
    "taskEn": "`status = 'ACTIVE'` with / matching aircraft `registration`, `type_code`, `home_base` columns display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`status = 'ACTIVE'` с самолёты `registration`, `type_code`, `home_base` столбцы вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`WHERE status = 'ACTIVE'` condition use.",
    "hintRu": "`WHERE status = 'ACTIVE'` условие использовать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 3,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Toshkent (TAS) Bazasidagi Samolyotlar",
    "story": "Toshkent xalqaro aeroportiga biriktirilgan samolyotlar auditi boshlandi.",
    "taskUz": "`home_base = 'TAS'` bo'lgan barcha samolyotlarning `registration`, `type_code` va `delivery_date` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date FROM aircraft WHERE home_base = 'TAS'",
    "hint": "`WHERE home_base = 'TAS'` deb filtrlang.",
    "tags": [
      "WHERE",
      "TAS",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date FROM aircraft WHERE home_base = 'TAS'"
    ],
    "task": "`home_base = 'TAS'` bo'lgan barcha samolyotlarning `registration`, `type_code` va `delivery_date` ustunlarini chiqaring.",
    "explanation": "`WHERE home_base = 'TAS'` deb filtrlang.",
    "titleEn": "Tashkent (TAS) base aircraft",
    "titleRu": "Ташкент (TAS) база самолёты",
    "taskEn": "`home_base = 'TAS'` with / matching all aircraft `registration`, `type_code` and `delivery_date` columns display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`home_base = 'TAS'` с все самолёты `registration`, `type_code` и `delivery_date` столбцы вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`WHERE home_base = 'TAS'` as filter.",
    "hintRu": "`WHERE home_base = 'TAS'` как фильтровать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 4,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "2018-yildan Keyin Yetkazilgan Samolyotlar",
    "story": "Yangi avlod flotini tahlil qilish uchun 2018-yil 1-yanvar va undan keyin olingan samolyotlar ajratilmoqda.",
    "taskUz": "`delivery_date >= DATE '2018-01-01'` bo'lgan samolyotlarning `registration`, `type_code` va `delivery_date` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date FROM aircraft WHERE delivery_date >= DATE '2018-01-01'",
    "hint": "PostgreSQL da sana solishtirish uchun `DATE '2018-01-01'` formatidan foydalaning.",
    "tags": [
      "DATE",
      "WHERE",
      "MOCK_Q1"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date FROM aircraft WHERE delivery_date >= DATE '2018-01-01'"
    ],
    "task": "`delivery_date >= DATE '2018-01-01'` bo'lgan samolyotlarning `registration`, `type_code` va `delivery_date` ustunlarini chiqaring.",
    "explanation": "PostgreSQL da sana solishtirish uchun `DATE '2018-01-01'` formatidan foydalaning.",
    "titleEn": "since 2018 after delivered aircraft",
    "titleRu": "с 2018 г. после доставлен самолёты",
    "taskEn": "`delivery_date >= DATE '2018-01-01'` with / matching aircraft `registration`, `type_code` and `delivery_date` columns display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`delivery_date >= DATE '2018-01-01'` с самолёты `registration`, `type_code` и `delivery_date` столбцы вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "PostgreSQL in count compare for `DATE '2018-01-01'` format use.",
    "hintRu": "PostgreSQL в посчитать сравнить для `DATE '2018-01-01'` формат использовать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 5,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Samolyotlarni Yetkazilgan Sana Bo'yicha Saralash",
    "story": "Flot tarixini eng eski samolyotdan eng yangisigacha tartiblab ko'rish lozim.",
    "taskUz": "Barcha samolyotlarning `registration`, `type_code`, `delivery_date` ustunlarini `delivery_date` bo'yicha o'sish tartibida (`ASC`) chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date FROM aircraft ORDER BY delivery_date ASC",
    "hint": "`ORDER BY delivery_date` (yoki `ORDER BY delivery_date ASC`) yozing.",
    "tags": [
      "ORDER_BY",
      "ASC",
      "W4"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date FROM aircraft ORDER BY delivery_date ASC"
    ],
    "task": "Barcha samolyotlarning `registration`, `type_code`, `delivery_date` ustunlarini `delivery_date` bo'yicha o'sish tartibida (`ASC`) chiqaring.",
    "explanation": "`ORDER BY delivery_date` (yoki `ORDER BY delivery_date ASC`) yozing.",
    "titleEn": "aircraft delivered count by sort",
    "titleRu": "самолёты доставлен посчитать по сортировать",
    "taskEn": "all aircraft `registration`, `type_code`, `delivery_date` columns `delivery_date` by ascending order (`ASC`) display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "все самолёты `registration`, `type_code`, `delivery_date` столбцы `delivery_date` по по возрастанию порядок (`ASC`) вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`ORDER BY delivery_date` (or `ORDER BY delivery_date ASC`) write.",
    "hintRu": "`ORDER BY delivery_date` (или `ORDER BY delivery_date ASC`) написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 6,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Eng Yangi 5 ta Samolyot (DESC + LIMIT)",
    "story": "Rahbariyat flotga qo'shilgan eng oxirgi 5 ta samolyotni ko'rib chiqmoqchi.",
    "taskUz": "Eng so'nggi yetkazib berilgan 5 ta samolyotning `registration`, `type_code`, `delivery_date` ma'lumotlarini kamayish tartibida chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date FROM aircraft ORDER BY delivery_date DESC LIMIT 5",
    "hint": "`ORDER BY delivery_date DESC LIMIT 5` ishlating.",
    "tags": [
      "ORDER_BY",
      "LIMIT",
      "W4"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date FROM aircraft ORDER BY delivery_date DESC LIMIT 5"
    ],
    "task": "Eng so'nggi yetkazib berilgan 5 ta samolyotning `registration`, `type_code`, `delivery_date` ma'lumotlarini kamayish tartibida chiqaring.",
    "explanation": "`ORDER BY delivery_date DESC LIMIT 5` ishlating.",
    "titleEn": "most new 5 ta aircraft (DESC + LIMIT)",
    "titleRu": "самый новый 5 ta самолёты (DESC + LIMIT)",
    "taskEn": "most so'nggi delivered give 5 ta aircraft `registration`, `type_code`, `delivery_date` ma'lumotlarini descending order display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "самый so'nggi доставлен дать 5 ta самолёты `registration`, `type_code`, `delivery_date` ma'lumotlarini по убыванию порядок вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`ORDER BY delivery_date DESC LIMIT 5` use.",
    "hintRu": "`ORDER BY delivery_date DESC LIMIT 5` использовать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 7,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Takrorlanmas Baza Aeroportlari (DISTINCT)",
    "story": "Samolyotlar joylashgan barcha unikal baza aeroportlari kodlari kerak.",
    "taskUz": "`aircraft` jadvalidan takrorlanmas `home_base` kodlarini alifbo tartibida chiqaring (NULL bo'lmaganlarini).\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT DISTINCT home_base FROM aircraft WHERE home_base IS NOT NULL ORDER BY home_base",
    "hint": "`SELECT DISTINCT home_base` va `WHERE home_base IS NOT NULL` qo'llang.",
    "tags": [
      "DISTINCT",
      "ORDER_BY",
      "W4"
    ],
    "solutions": [
      "SELECT DISTINCT home_base FROM aircraft WHERE home_base IS NOT NULL ORDER BY home_base"
    ],
    "task": "`aircraft` jadvalidan takrorlanmas `home_base` kodlarini alifbo tartibida chiqaring (NULL bo'lmaganlarini).",
    "explanation": "`SELECT DISTINCT home_base` va `WHERE home_base IS NOT NULL` qo'llang.",
    "titleEn": "distinct base airports (DISTINCT)",
    "titleRu": "уникальный база аэропорты (DISTINCT)",
    "taskEn": "`aircraft` table distinct `home_base` code alphabetically display (NULL without). 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`aircraft` таблица уникальный `home_base` код по алфавиту вывести (NULL без). 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`SELECT DISTINCT home_base` and `WHERE home_base IS NOT NULL` apply.",
    "hintRu": "`SELECT DISTINCT home_base` и `WHERE home_base IS NOT NULL` применить.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 8,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Uzoq Masofali Samolyot Turlari (range_km > 10000)",
    "story": "Transkontinental reyslar uchun uchish masofasi 10,000 km dan katta modellar kerak.",
    "taskUz": "`aircraft_type` jadvalidan `range_km > 10000` bo'lgan turlarning `type_code`, `manufacturer`, `model`, `range_km` ustunlarini `range_km DESC` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT type_code, manufacturer, model, range_km FROM aircraft_type WHERE range_km > 10000 ORDER BY range_km DESC",
    "hint": "`WHERE range_km > 10000 ORDER BY range_km DESC` yozing.",
    "tags": [
      "WHERE",
      "ORDER_BY",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT type_code, manufacturer, model, range_km FROM aircraft_type WHERE range_km > 10000 ORDER BY range_km DESC"
    ],
    "task": "`aircraft_type` jadvalidan `range_km > 10000` bo'lgan turlarning `type_code`, `manufacturer`, `model`, `range_km` ustunlarini `range_km DESC` saralab chiqaring.",
    "explanation": "`WHERE range_km > 10000 ORDER BY range_km DESC` yozing.",
    "titleEn": "far / long distance aircraft type (range_km > 10000)",
    "titleRu": "длинный дистанция самолёты тип (range_km > 10000)",
    "taskEn": "`aircraft_type` table `range_km > 10000` with / matching type `type_code`, `manufacturer`, `model`, `range_km` columns `range_km DESC` sort display. 📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "`aircraft_type` таблица `range_km > 10000` с тип `type_code`, `manufacturer`, `model`, `range_km` столбцы `range_km DESC` сортировать вывести. 📋 **Исходные таблицы:** `aircraft_type`",
    "hintEn": "`WHERE range_km > 10000 ORDER BY range_km DESC` write.",
    "hintRu": "`WHERE range_km > 10000 ORDER BY range_km DESC` написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 9,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "1940-yildan Oldin Ochilgan Qadimiy Aeroportlar",
    "story": "Aviatsiya tarixini o'rganish bo'limi 1940-yilgacha ochilgan aeroportlarni qidirmoqda.",
    "taskUz": "`airport` jadvalidan `opened_year < 1940` bo'lgan aeroportlarning `airport_code`, `airport_name`, `city`, `opened_year` ustunlarini `opened_year` bo'yicha saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT airport_code, airport_name, city, opened_year FROM airport WHERE opened_year < 1940 ORDER BY opened_year",
    "hint": "`WHERE opened_year < 1940 ORDER BY opened_year`.",
    "tags": [
      "WHERE",
      "AIRPORT",
      "W4"
    ],
    "solutions": [
      "SELECT airport_code, airport_name, city, opened_year FROM airport WHERE opened_year < 1940 ORDER BY opened_year"
    ],
    "task": "`airport` jadvalidan `opened_year < 1940` bo'lgan aeroportlarning `airport_code`, `airport_name`, `city`, `opened_year` ustunlarini `opened_year` bo'yicha saralab chiqaring.",
    "explanation": "`WHERE opened_year < 1940 ORDER BY opened_year`.",
    "titleEn": "since 1940 before Ochilgan Qadimiy airports",
    "titleRu": "с 1940 г. до Ochilgan Qadimiy аэропорты",
    "taskEn": "`airport` table `opened_year < 1940` with / matching airports `airport_code`, `airport_name`, `city`, `opened_year` columns `opened_year` by sort display. 📋 **Source Table(s):** `airport`",
    "taskRu": "`airport` таблица `opened_year < 1940` с аэропорты `airport_code`, `airport_name`, `city`, `opened_year` столбцы `opened_year` по сортировать вывести. 📋 **Исходные таблицы:** `airport`",
    "hintEn": "`WHERE opened_year < 1940 ORDER BY opened_year`.",
    "hintRu": "`WHERE opened_year < 1940 ORDER BY opened_year`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 10,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Ichki Yo'nalishlar Ro'yxati (is_international = FALSE)",
    "story": "SkyLink ning faqat mahalliy (ichki) marshrutlari tahlil qilinmoqda.",
    "taskUz": "`route` jadvalidan `is_international = FALSE` bo'lgan yo'nalishlarning `route_id`, `origin_code`, `destination_code`, `distance_km` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT route_id, origin_code, destination_code, distance_km FROM route WHERE is_international = FALSE",
    "hint": "Boolean ustun uchun `is_international = FALSE` yozing.",
    "tags": [
      "BOOLEAN",
      "ROUTE",
      "W4"
    ],
    "solutions": [
      "SELECT route_id, origin_code, destination_code, distance_km FROM route WHERE is_international = FALSE"
    ],
    "task": "`route` jadvalidan `is_international = FALSE` bo'lgan yo'nalishlarning `route_id`, `origin_code`, `destination_code`, `distance_km` ustunlarini chiqaring.",
    "explanation": "Boolean ustun uchun `is_international = FALSE` yozing.",
    "titleEn": "inner routes list (is_international = FALSE)",
    "titleRu": "внутренний маршруты список (is_international = FALSE)",
    "taskEn": "`route` table `is_international = FALSE` with / matching routes `route_id`, `origin_code`, `destination_code`, `distance_km` columns display. 📋 **Source Table(s):** `route`",
    "taskRu": "`route` таблица `is_international = FALSE` с маршруты `route_id`, `origin_code`, `destination_code`, `distance_km` столбцы вывести. 📋 **Исходные таблицы:** `route`",
    "hintEn": "Boolean columns for `is_international = FALSE` write.",
    "hintRu": "Boolean столбцы для `is_international = FALSE` написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 11,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "2015–2019 Yillarda Yetkazilgan Samolyotlar (BETWEEN)",
    "story": "2015-yil 1-yanvardan 2019-yil 31-dekabrgacha olingan samolyotlar inventarizatsiyasi.",
    "taskUz": "`delivery_date BETWEEN DATE '2015-01-01' AND DATE '2019-12-31'` sharti bilan `registration`, `type_code`, `delivery_date` ustunlarini `delivery_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date FROM aircraft WHERE delivery_date BETWEEN DATE '2015-01-01' AND DATE '2019-12-31' ORDER BY delivery_date",
    "hint": "`BETWEEN DATE '2015-01-01' AND DATE '2019-12-31'` ishlating.",
    "tags": [
      "BETWEEN",
      "DATE",
      "W4"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date FROM aircraft WHERE delivery_date BETWEEN DATE '2015-01-01' AND DATE '2019-12-31' ORDER BY delivery_date"
    ],
    "task": "`delivery_date BETWEEN DATE '2015-01-01' AND DATE '2019-12-31'` sharti bilan `registration`, `type_code`, `delivery_date` ustunlarini `delivery_date` bo'yicha chiqaring.",
    "explanation": "`BETWEEN DATE '2015-01-01' AND DATE '2019-12-31'` ishlating.",
    "titleEn": "2015–2019 year delivered aircraft (BETWEEN)",
    "titleRu": "2015–2019 год доставлен самолёты (BETWEEN)",
    "taskEn": "`delivery_date BETWEEN DATE '2015-01-01' AND DATE '2019-12-31'` condition with `registration`, `type_code`, `delivery_date` columns `delivery_date` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`delivery_date BETWEEN DATE '2015-01-01' AND DATE '2019-12-31'` условие с `registration`, `type_code`, `delivery_date` столбцы `delivery_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`BETWEEN DATE '2015-01-01' AND DATE '2019-12-31'` use.",
    "hintRu": "`BETWEEN DATE '2015-01-01' AND DATE '2019-12-31'` использовать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 12,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Boeing Samolyot Turlari va Jami O'rindiqlar",
    "story": "Boeing ishlab chiqaruvchisi modellarining ekonom va biznes o'rindiqlar yig'indisini hisoblaymiz.",
    "taskUz": "`manufacturer = 'Boeing'` bo'lgan har bir `aircraft_type` uchun `type_code`, `model` va `total_seats` (`seats_economy + seats_business`) ustunlarini `total_seats DESC` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT type_code, model, seats_economy + seats_business AS total_seats FROM aircraft_type WHERE manufacturer = 'Boeing' ORDER BY total_seats DESC",
    "hint": "`seats_economy + seats_business AS total_seats` hisoblangan ustun yarating.",
    "tags": [
      "ARITHMETIC",
      "AS",
      "W4"
    ],
    "solutions": [
      "SELECT type_code, model, seats_economy + seats_business AS total_seats FROM aircraft_type WHERE manufacturer = 'Boeing' ORDER BY total_seats DESC"
    ],
    "task": "`manufacturer = 'Boeing'` bo'lgan har bir `aircraft_type` uchun `type_code`, `model` va `total_seats` (`seats_economy + seats_business`) ustunlarini `total_seats DESC` saralab chiqaring.",
    "explanation": "`seats_economy + seats_business AS total_seats` hisoblangan ustun yarating.",
    "titleEn": "Boeing aircraft type and total seats",
    "titleRu": "Boeing самолёты тип и итого места",
    "taskEn": "`manufacturer = 'Boeing'` with / matching each `aircraft_type` for `type_code`, `model` and `total_seats` (`seats_economy + seats_business`) columns `total_seats DESC` sort display. 📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "`manufacturer = 'Boeing'` с для каждого `aircraft_type` для `type_code`, `model` и `total_seats` (`seats_economy + seats_business`) столбцы `total_seats DESC` сортировать вывести. 📋 **Исходные таблицы:** `aircraft_type`",
    "hintEn": "`seats_economy + seats_business AS total_seats` hisoblangan columns create.",
    "hintRu": "`seats_economy + seats_business AS total_seats` hisoblangan столбцы создать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 13,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "London Heathrow (LHR) dan Boshlanadigan Uzoq Reyslar",
    "story": "LHR bazasidan 6,000 km dan uzoqqa uchadigan yo'nalishlar tahlili.",
    "taskUz": "`route` jadvalidan `origin_code = 'LHR'` va `distance_km > 6000` shartiga mos `destination_code`, `distance_km`, `base_fare` ustunlarini `distance_km DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT destination_code, distance_km, base_fare FROM route WHERE origin_code = 'LHR' AND distance_km > 6000 ORDER BY distance_km DESC",
    "hint": "Ikkita shartni `AND` bilan bog'lang.",
    "tags": [
      "AND",
      "ROUTE",
      "W4"
    ],
    "solutions": [
      "SELECT destination_code, distance_km, base_fare FROM route WHERE origin_code = 'LHR' AND distance_km > 6000 ORDER BY distance_km DESC"
    ],
    "task": "`route` jadvalidan `origin_code = 'LHR'` va `distance_km > 6000` shartiga mos `destination_code`, `distance_km`, `base_fare` ustunlarini `distance_km DESC` chiqaring.",
    "explanation": "Ikkita shartni `AND` bilan bog'lang.",
    "titleEn": "London Heathrow (LHR) from Boshlanadigan far / long flights",
    "titleRu": "London Heathrow (LHR) из Boshlanadigan длинный рейсы",
    "taskEn": "`route` table `origin_code = 'LHR'` and `distance_km > 6000` condition matching `destination_code`, `distance_km`, `base_fare` columns `distance_km DESC` display. 📋 **Source Table(s):** `route`",
    "taskRu": "`route` таблица `origin_code = 'LHR'` и `distance_km > 6000` условие подходящий `destination_code`, `distance_km`, `base_fare` столбцы `distance_km DESC` вывести. 📋 **Исходные таблицы:** `route`",
    "hintEn": "two condition `AND` with join.",
    "hintRu": "два условие `AND` с соединить.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 14,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Qimmat AOG Texnik Xizmat Hodisalari",
    "story": "Samolyot yerga tushib qolishi (AOG) bilan bog'liq $55,000 dan qimmat ta'mirlashlar tekshirilmoqda.",
    "taskUz": "`maintenance_event` dan `event_type = 'AOG'` va `cost > 55000` bo'lgan qatorlarning `event_id`, `aircraft_id`, `event_date`, `cost` ustunlarini `cost DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, aircraft_id, event_date, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > 55000 ORDER BY cost DESC",
    "hint": "`WHERE event_type = 'AOG' AND cost > 55000` yozing.",
    "tags": [
      "MAINTENANCE",
      "WHERE",
      "W4"
    ],
    "solutions": [
      "SELECT event_id, aircraft_id, event_date, cost FROM maintenance_event WHERE event_type = 'AOG' AND cost > 55000 ORDER BY cost DESC"
    ],
    "task": "`maintenance_event` dan `event_type = 'AOG'` va `cost > 55000` bo'lgan qatorlarning `event_id`, `aircraft_id`, `event_date`, `cost` ustunlarini `cost DESC` chiqaring.",
    "explanation": "`WHERE event_type = 'AOG' AND cost > 55000` yozing.",
    "titleEn": "expensive AOG technical service events",
    "titleRu": "дорогой AOG технический обслуживание события",
    "taskEn": "from `maintenance_event` `event_type = 'AOG'` and `cost > 55000` with / matching rows `event_id`, `aircraft_id`, `event_date`, `cost` columns `cost DESC` display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "из `maintenance_event` `event_type = 'AOG'` и `cost > 55000` с строки `event_id`, `aircraft_id`, `event_date`, `cost` столбцы `cost DESC` вывести. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`WHERE event_type = 'AOG' AND cost > 55000` write.",
    "hintRu": "`WHERE event_type = 'AOG' AND cost > 55000` написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 15,
    "sector": 1,
    "difficulty": "Sektor 1 • Oson",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Yevropa Mintaqasidagi Davlatlar",
    "story": "SkyLink xizmat ko'rsatadigan Yevropa davlatlari alifbo tartibida kerak.",
    "taskUz": "`country` jadvalidan `region = 'Europe'` bo'lgan davlatlarning `country_code` va `country_name` ustunlarini `country_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `country`",
    "expectedSql": "SELECT country_code, country_name FROM country WHERE region = 'Europe' ORDER BY country_name",
    "hint": "`WHERE region = 'Europe' ORDER BY country_name`.",
    "tags": [
      "COUNTRY",
      "ORDER_BY",
      "W4"
    ],
    "solutions": [
      "SELECT country_code, country_name FROM country WHERE region = 'Europe' ORDER BY country_name"
    ],
    "task": "`country` jadvalidan `region = 'Europe'` bo'lgan davlatlarning `country_code` va `country_name` ustunlarini `country_name` bo'yicha chiqaring.",
    "explanation": "`WHERE region = 'Europe' ORDER BY country_name`.",
    "titleEn": "Europe Mintaqasidagi countries",
    "titleRu": "Европа Mintaqasidagi страны",
    "taskEn": "`country` table `region = 'Europe'` with / matching countries `country_code` and `country_name` columns `country_name` ordered by it. 📋 **Source Table(s):** `country`",
    "taskRu": "`country` таблица `region = 'Europe'` с страны `country_code` и `country_name` столбцы `country_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `country`",
    "hintEn": "`WHERE region = 'Europe' ORDER BY country_name`.",
    "hintRu": "`WHERE region = 'Europe' ORDER BY country_name`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 16,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Samolyot Yetkazilgan Yilni Ajratib Olish (EXTRACT YEAR)",
    "story": "Har bir samolyotning yetkazib berilgan sanasidan faqat yilini ajratish talab etiladi.",
    "taskUz": "`aircraft` jadvalidan `registration`, `delivery_date` va `EXTRACT(YEAR FROM delivery_date) AS delivery_year` ustunlarini `delivery_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year FROM aircraft ORDER BY delivery_date",
    "hint": "`EXTRACT(YEAR FROM delivery_date) AS delivery_year` funksiyasini ishlating.",
    "tags": [
      "EXTRACT",
      "YEAR",
      "MOCK_Q1"
    ],
    "solutions": [
      "SELECT registration, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year FROM aircraft ORDER BY delivery_date"
    ],
    "task": "`aircraft` jadvalidan `registration`, `delivery_date` va `EXTRACT(YEAR FROM delivery_date) AS delivery_year` ustunlarini `delivery_date` bo'yicha chiqaring.",
    "explanation": "`EXTRACT(YEAR FROM delivery_date) AS delivery_year` funksiyasini ishlating.",
    "titleEn": "aircraft delivered year extracting (EXTRACT YEAR)",
    "titleRu": "самолёты доставлен год извлечение (EXTRACT YEAR)",
    "taskEn": "`aircraft` table `registration`, `delivery_date` and `EXTRACT(YEAR FROM delivery_date) AS delivery_year` columns `delivery_date` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`aircraft` таблица `registration`, `delivery_date` и `EXTRACT(YEAR FROM delivery_date) AS delivery_year` столбцы `delivery_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`EXTRACT(YEAR FROM delivery_date) AS delivery_year` function use.",
    "hintRu": "`EXTRACT(YEAR FROM delivery_date) AS delivery_year` функция использовать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 17,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "2020-yildan Keyin Olingan Faol Samolyotlar Yili va Oyi",
    "story": "Yangi davr samolyotlarining oylik kelish grafigini tuzamiz.",
    "taskUz": "2020-yil 1-yanvar va undan keyin olingan samolyotlar uchun `registration`, `EXTRACT(YEAR FROM delivery_date) AS del_year` va `EXTRACT(MONTH FROM delivery_date) AS del_month` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, EXTRACT(YEAR FROM delivery_date) AS del_year, EXTRACT(MONTH FROM delivery_date) AS del_month FROM aircraft WHERE delivery_date >= DATE '2020-01-01' ORDER BY delivery_date",
    "hint": "Yil va oy uchun alohida `EXTRACT(YEAR FROM ...)` va `EXTRACT(MONTH FROM ...)` yozing.",
    "tags": [
      "EXTRACT",
      "MONTH",
      "DATE"
    ],
    "solutions": [
      "SELECT registration, EXTRACT(YEAR FROM delivery_date) AS del_year, EXTRACT(MONTH FROM delivery_date) AS del_month FROM aircraft WHERE delivery_date >= DATE '2020-01-01' ORDER BY delivery_date"
    ],
    "task": "2020-yil 1-yanvar va undan keyin olingan samolyotlar uchun `registration`, `EXTRACT(YEAR FROM delivery_date) AS del_year` va `EXTRACT(MONTH FROM delivery_date) AS del_month` ustunlarini chiqaring.",
    "explanation": "Yil va oy uchun alohida `EXTRACT(YEAR FROM ...)` va `EXTRACT(MONTH FROM ...)` yozing.",
    "titleEn": "since 2020 after Olingan active aircraft year and month",
    "titleRu": "с 2020 г. после Olingan активный самолёты год и месяц",
    "taskEn": "2020 Jan 1 and than it after olingan aircraft for `registration`, `EXTRACT(YEAR FROM delivery_date) AS del_year` and `EXTRACT(MONTH FROM delivery_date) AS del_month` columns display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "2020 г. 1 янв. и чем он после olingan самолёты для `registration`, `EXTRACT(YEAR FROM delivery_date) AS del_year` и `EXTRACT(MONTH FROM delivery_date) AS del_month` столбцы вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "year and month for separate `EXTRACT(YEAR FROM ...)` and `EXTRACT(MONTH FROM ...)` write.",
    "hintRu": "год и месяц для отдельно `EXTRACT(YEAR FROM ...)` и `EXTRACT(MONTH FROM ...)` написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 18,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Aynan 2018-yilda Yetkazilgan Samolyotlar",
    "story": "2018-yilgi xaridlar bo'yicha hisobot tayyorlanmoqda.",
    "taskUz": "`EXTRACT(YEAR FROM delivery_date) = 2018` shartiga mos samolyotlarning `registration`, `type_code`, `home_base`, `delivery_date` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, home_base, delivery_date FROM aircraft WHERE EXTRACT(YEAR FROM delivery_date) = 2018 ORDER BY delivery_date",
    "hint": "`WHERE EXTRACT(YEAR FROM delivery_date) = 2018` deb filtrlang.",
    "tags": [
      "EXTRACT",
      "WHERE",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base, delivery_date FROM aircraft WHERE EXTRACT(YEAR FROM delivery_date) = 2018 ORDER BY delivery_date"
    ],
    "task": "`EXTRACT(YEAR FROM delivery_date) = 2018` shartiga mos samolyotlarning `registration`, `type_code`, `home_base`, `delivery_date` ustunlarini chiqaring.",
    "explanation": "`WHERE EXTRACT(YEAR FROM delivery_date) = 2018` deb filtrlang.",
    "titleEn": "exact since 2018 delivered aircraft",
    "titleRu": "именно с 2018 г. доставлен самолёты",
    "taskEn": "`EXTRACT(YEAR FROM delivery_date) = 2018` condition matching aircraft `registration`, `type_code`, `home_base`, `delivery_date` columns display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`EXTRACT(YEAR FROM delivery_date) = 2018` условие подходящий самолёты `registration`, `type_code`, `home_base`, `delivery_date` столбцы вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`WHERE EXTRACT(YEAR FROM delivery_date) = 2018` as filter.",
    "hintRu": "`WHERE EXTRACT(YEAR FROM delivery_date) = 2018` как фильтровать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 19,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Xodimlarning Ishga Kirgan Yili (employee)",
    "story": "HR bo'limi xodimlarning yollanish yillarini jadvalga tushirmoqda.",
    "taskUz": "Barcha `CAPTAIN` xodimlarning `first_name`, `last_name`, `hire_date` va `EXTRACT(YEAR FROM hire_date) AS hire_year` ustunlarini `hire_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, hire_date, EXTRACT(YEAR FROM hire_date) AS hire_year FROM employee WHERE job_title = 'CAPTAIN' ORDER BY hire_date",
    "hint": "`WHERE job_title = 'CAPTAIN'` va `EXTRACT(YEAR FROM hire_date)`.",
    "tags": [
      "EXTRACT",
      "EMPLOYEE",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT first_name, last_name, hire_date, EXTRACT(YEAR FROM hire_date) AS hire_year FROM employee WHERE job_title = 'CAPTAIN' ORDER BY hire_date"
    ],
    "task": "Barcha `CAPTAIN` xodimlarning `first_name`, `last_name`, `hire_date` va `EXTRACT(YEAR FROM hire_date) AS hire_year` ustunlarini `hire_date` bo'yicha chiqaring.",
    "explanation": "`WHERE job_title = 'CAPTAIN'` va `EXTRACT(YEAR FROM hire_date)`.",
    "titleEn": "employees to work included year (employee)",
    "titleRu": "сотрудники на работу входить год (employee)",
    "taskEn": "all `CAPTAIN` employees `first_name`, `last_name`, `hire_date` and `EXTRACT(YEAR FROM hire_date) AS hire_year` columns `hire_date` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "все `CAPTAIN` сотрудники `first_name`, `last_name`, `hire_date` и `EXTRACT(YEAR FROM hire_date) AS hire_year` столбцы `hire_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE job_title = 'CAPTAIN'` and `EXTRACT(YEAR FROM hire_date)`.",
    "hintRu": "`WHERE job_title = 'CAPTAIN'` и `EXTRACT(YEAR FROM hire_date)`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 20,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mart Oyida Bajarilgan Texnik Xizmatlar (EXTRACT MONTH)",
    "story": "Bahorning birinchi oyida qaysi samolyotlarga xizmat ko'rsatilgan?",
    "taskUz": "`maintenance_event` jadvalidan `EXTRACT(MONTH FROM event_date) = 3` bo'lgan hodisalarning `event_id`, `aircraft_id`, `event_type`, `event_date` ustunlarini `event_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, aircraft_id, event_type, event_date FROM maintenance_event WHERE EXTRACT(MONTH FROM event_date) = 3 ORDER BY event_date",
    "hint": "`EXTRACT(MONTH FROM event_date) = 3` shartini bering.",
    "tags": [
      "EXTRACT",
      "MONTH",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, aircraft_id, event_type, event_date FROM maintenance_event WHERE EXTRACT(MONTH FROM event_date) = 3 ORDER BY event_date"
    ],
    "task": "`maintenance_event` jadvalidan `EXTRACT(MONTH FROM event_date) = 3` bo'lgan hodisalarning `event_id`, `aircraft_id`, `event_type`, `event_date` ustunlarini `event_date` bo'yicha chiqaring.",
    "explanation": "`EXTRACT(MONTH FROM event_date) = 3` shartini bering.",
    "titleEn": "March month execute technical service (EXTRACT MONTH)",
    "titleRu": "март месяц выполнить технический обслуживание (EXTRACT MONTH)",
    "taskEn": "`maintenance_event` table `EXTRACT(MONTH FROM event_date) = 3` with / matching events `event_id`, `aircraft_id`, `event_type`, `event_date` columns `event_date` ordered by it. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`maintenance_event` таблица `EXTRACT(MONTH FROM event_date) = 3` с события `event_id`, `aircraft_id`, `event_type`, `event_date` столбцы `event_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`EXTRACT(MONTH FROM event_date) = 3` condition give.",
    "hintRu": "`EXTRACT(MONTH FROM event_date) = 3` условие дать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 21,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Samolyot Xizmat Kunlari (DATE '2026-01-01' - delivery_date)",
    "story": "Mock Q1 ning yuragi: PostgreSQL da ikki sana ayirmasi to'g'ridan-to'g'ri kunlar sonini (integer) beradi!",
    "taskUz": "Har bir `LHR` samolyoti uchun `registration`, `delivery_date` va 2026-yil 1-yanvar holatiga xizmat kunlari soni `DATE '2026-01-01' - delivery_date AS days_in_service` ustunini `days_in_service DESC` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, delivery_date, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE home_base = 'LHR' ORDER BY days_in_service DESC",
    "hint": "`DATE '2026-01-01' - delivery_date AS days_in_service` ko'rinishida ayiring.",
    "tags": [
      "DATE_MATH",
      "MOCK_Q1",
      "LHR"
    ],
    "solutions": [
      "SELECT registration, delivery_date, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE home_base = 'LHR' ORDER BY days_in_service DESC"
    ],
    "task": "Har bir `LHR` samolyoti uchun `registration`, `delivery_date` va 2026-yil 1-yanvar holatiga xizmat kunlari soni `DATE '2026-01-01' - delivery_date AS days_in_service` ustunini `days_in_service DESC` saralab chiqaring.",
    "explanation": "`DATE '2026-01-01' - delivery_date AS days_in_service` ko'rinishida ayiring.",
    "titleEn": "aircraft days in service (DATE '2026-01-01' - delivery_date)",
    "titleRu": "самолёты дни в эксплуатации (DATE '2026-01-01' - delivery_date)",
    "taskEn": "each `LHR` aircraft for `registration`, `delivery_date` and 2026 Jan 1 status days in service count `DATE '2026-01-01' - delivery_date AS days_in_service` column `days_in_service DESC` sort display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "для каждого `LHR` самолёты для `registration`, `delivery_date` и 2026 г. 1 янв. статус дни в эксплуатации количество `DATE '2026-01-01' - delivery_date AS days_in_service` столбец `days_in_service DESC` сортировать вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`DATE '2026-01-01' - delivery_date AS days_in_service` formatted as ayiring.",
    "hintRu": "`DATE '2026-01-01' - delivery_date AS days_in_service` в виде ayiring.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 22,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Xodimlarning Staj Kunlari (DATE '2026-01-01' - hire_date)",
    "story": "Rahbar lavozimdagi (`DIRECTOR` va `CEO`) xodimlarning kompaniyada necha kun ishlaganini hisoblaymiz.",
    "taskUz": "`job_title IN ('CEO', 'DIRECTOR')` bo'lgan xodimlarning `first_name`, `last_name`, `hire_date` va `DATE '2026-01-01' - hire_date AS days_employed` ustunlarini `days_employed DESC` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, hire_date, DATE '2026-01-01' - hire_date AS days_employed FROM employee WHERE job_title IN ('CEO', 'DIRECTOR') ORDER BY days_employed DESC",
    "hint": "`DATE '2026-01-01' - hire_date` sanadan sanani ayirish orqali kunlar sonini beradi.",
    "tags": [
      "DATE_MATH",
      "EMPLOYEE",
      "IN"
    ],
    "solutions": [
      "SELECT first_name, last_name, hire_date, DATE '2026-01-01' - hire_date AS days_employed FROM employee WHERE job_title IN ('CEO', 'DIRECTOR') ORDER BY days_employed DESC"
    ],
    "task": "`job_title IN ('CEO', 'DIRECTOR')` bo'lgan xodimlarning `first_name`, `last_name`, `hire_date` va `DATE '2026-01-01' - hire_date AS days_employed` ustunlarini `days_employed DESC` saralab chiqaring.",
    "explanation": "`DATE '2026-01-01' - hire_date` sanadan sanani ayirish orqali kunlar sonini beradi.",
    "titleEn": "employees tenure days (DATE '2026-01-01' - hire_date)",
    "titleRu": "сотрудники стаж дни (DATE '2026-01-01' - hire_date)",
    "taskEn": "`job_title IN ('CEO', 'DIRECTOR')` with / matching employees `first_name`, `last_name`, `hire_date` and `DATE '2026-01-01' - hire_date AS days_employed` columns `days_employed DESC` sort display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('CEO', 'DIRECTOR')` с сотрудники `first_name`, `last_name`, `hire_date` и `DATE '2026-01-01' - hire_date AS days_employed` столбцы `days_employed DESC` сортировать вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`DATE '2026-01-01' - hire_date` count count subtraction using days count give.",
    "hintRu": "`DATE '2026-01-01' - hire_date` посчитать посчитать вычитание через дни количество дать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 23,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "A350 va B788 Floti Xizmat Muddati (Yil + Kunlar)",
    "story": "Zamonaviy keng fyuzelyajli `A359` va `B788` samolyotlarining yili va xizmat kunlari hisoboti.",
    "taskUz": "`type_code IN ('A359', 'B788')` samolyotlar uchun `registration`, `type_code`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE type_code IN ('A359', 'B788') ORDER BY delivery_date",
    "hint": "Mock Q1 formulalarini `WHERE type_code IN ('A359', 'B788')` bilan birlashtiring.",
    "tags": [
      "EXTRACT",
      "DATE_MATH",
      "MOCK_Q1"
    ],
    "solutions": [
      "SELECT registration, type_code, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE type_code IN ('A359', 'B788') ORDER BY delivery_date"
    ],
    "task": "`type_code IN ('A359', 'B788')` samolyotlar uchun `registration`, `type_code`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.",
    "explanation": "Mock Q1 formulalarini `WHERE type_code IN ('A359', 'B788')` bilan birlashtiring.",
    "titleEn": "A350 and B788 fleet service period (year + days)",
    "titleRu": "A350 и B788 флот обслуживание срок (год + дни)",
    "taskEn": "`type_code IN ('A359', 'B788')` aircraft for `registration`, `type_code`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` columns `delivery_date` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`type_code IN ('A359', 'B788')` самолёты для `registration`, `type_code`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` столбцы `delivery_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "Mock Q1 formulalarini `WHERE type_code IN ('A359', 'B788')` with birlashtiring.",
    "hintRu": "Mock Q1 formulalarini `WHERE type_code IN ('A359', 'B788')` с birlashtiring.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 24,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Aeroportlar Yoshi (2026 - opened_year)",
    "story": "Markaziy Osiyo (`KZ`, `UZ`) va Britaniya (`GB`) aeroportlarining yoshini aniqlaymiz.",
    "taskUz": "`country_code IN ('UZ', 'KZ', 'GB')` aeroportlari uchun `airport_code`, `city`, `opened_year`, va `2026 - opened_year AS airport_age` ustunlarini `airport_age DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT airport_code, city, opened_year, 2026 - opened_year AS airport_age FROM airport WHERE country_code IN ('UZ', 'KZ', 'GB') ORDER BY airport_age DESC",
    "hint": "`2026 - opened_year AS airport_age` yozing.",
    "tags": [
      "ARITHMETIC",
      "AIRPORT",
      "ORDER_BY"
    ],
    "solutions": [
      "SELECT airport_code, city, opened_year, 2026 - opened_year AS airport_age FROM airport WHERE country_code IN ('UZ', 'KZ', 'GB') ORDER BY airport_age DESC"
    ],
    "task": "`country_code IN ('UZ', 'KZ', 'GB')` aeroportlari uchun `airport_code`, `city`, `opened_year`, va `2026 - opened_year AS airport_age` ustunlarini `airport_age DESC` chiqaring.",
    "explanation": "`2026 - opened_year AS airport_age` yozing.",
    "titleEn": "airports age (2026 - opened_year)",
    "titleRu": "аэропорты возраст (2026 - opened_year)",
    "taskEn": "`country_code IN ('UZ', 'KZ', 'GB')` airports for `airport_code`, `city`, `opened_year`, and `2026 - opened_year AS airport_age` columns `airport_age DESC` display. 📋 **Source Table(s):** `airport`",
    "taskRu": "`country_code IN ('UZ', 'KZ', 'GB')` аэропорты для `airport_code`, `city`, `opened_year`, и `2026 - opened_year AS airport_age` столбцы `airport_age DESC` вывести. 📋 **Исходные таблицы:** `airport`",
    "hintEn": "`2026 - opened_year AS airport_age` write.",
    "hintRu": "`2026 - opened_year AS airport_age` написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 25,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "2025-yil Yanvar Oyi Boshidagi Parvozlar (Half-open Date Range)",
    "story": "Vaqt (`timestamp`) ustunlarini filtrlashda `>= DATE '2025-01-01' AND < DATE '2025-01-05'` usuli eng toza va xatosiz usuldir.",
    "taskUz": "2025-yil 1–4 yanvar kunlari rejalashtirilgan parvozlarning `flight_no`, `scheduled_departure`, `status` ustunlarini `scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "SELECT flight_no, scheduled_departure, status FROM flight WHERE scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-01-05' ORDER BY scheduled_departure",
    "hint": "`>= DATE '2025-01-01' AND scheduled_departure < DATE '2025-01-05'` shartini yozing.",
    "tags": [
      "TIMESTAMP",
      "RANGE",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT flight_no, scheduled_departure, status FROM flight WHERE scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-01-05' ORDER BY scheduled_departure"
    ],
    "task": "2025-yil 1–4 yanvar kunlari rejalashtirilgan parvozlarning `flight_no`, `scheduled_departure`, `status` ustunlarini `scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`>= DATE '2025-01-01' AND scheduled_departure < DATE '2025-01-05'` shartini yozing.",
    "titleEn": "2025 January month Boshidagi flights (Half-open Date Range)",
    "titleRu": "2025 г. январь месяц Boshidagi рейсы (Half-open Date Range)",
    "taskEn": "2025 1–4 January days scheduled flights `flight_no`, `scheduled_departure`, `status` columns `scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight`",
    "taskRu": "2025 г. 1–4 январь дни запланированных рейсы `flight_no`, `scheduled_departure`, `status` столбцы `scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`>= DATE '2025-01-01' AND scheduled_departure < DATE '2025-01-05'` condition write.",
    "hintRu": "`>= DATE '2025-01-01' AND scheduled_departure < DATE '2025-01-05'` условие написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 26,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Nomzodlar Ariza Topshirgan Yil va Kun (job_applicant)",
    "story": "HR bo'limi 2020-yildan keyin ariza topshirgan nomzodlarning aniq sanasini tekshirmoqda.",
    "taskUz": "`applied_date >= DATE '2020-01-01'` nomzodlar uchun `first_name`, `last_name`, `job_title`, `EXTRACT(YEAR FROM applied_date) AS app_year`, `EXTRACT(DAY FROM applied_date) AS app_day` ustunlarini `applied_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
    "expectedSql": "SELECT first_name, last_name, job_title, EXTRACT(YEAR FROM applied_date) AS app_year, EXTRACT(DAY FROM applied_date) AS app_day FROM job_applicant WHERE applied_date >= DATE '2020-01-01' ORDER BY applied_date",
    "hint": "`EXTRACT(YEAR FROM applied_date)` va `EXTRACT(DAY FROM applied_date)` ishlating.",
    "tags": [
      "EXTRACT",
      "APPLICANT",
      "DATE"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title, EXTRACT(YEAR FROM applied_date) AS app_year, EXTRACT(DAY FROM applied_date) AS app_day FROM job_applicant WHERE applied_date >= DATE '2020-01-01' ORDER BY applied_date"
    ],
    "task": "`applied_date >= DATE '2020-01-01'` nomzodlar uchun `first_name`, `last_name`, `job_title`, `EXTRACT(YEAR FROM applied_date) AS app_year`, `EXTRACT(DAY FROM applied_date) AS app_day` ustunlarini `applied_date` bo'yicha chiqaring.",
    "explanation": "`EXTRACT(YEAR FROM applied_date)` va `EXTRACT(DAY FROM applied_date)` ishlating.",
    "titleEn": "applicants application Topshirgan year and days (job_applicant)",
    "titleRu": "кандидаты заявка Topshirgan год и дни (job_applicant)",
    "taskEn": "`applied_date >= DATE '2020-01-01'` applicants for `first_name`, `last_name`, `job_title`, `EXTRACT(YEAR FROM applied_date) AS app_year`, `EXTRACT(DAY FROM applied_date) AS app_day` columns `applied_date` ordered by it. 📋 **Source Table(s):** `job_applicant`",
    "taskRu": "`applied_date >= DATE '2020-01-01'` кандидаты для `first_name`, `last_name`, `job_title`, `EXTRACT(YEAR FROM applied_date) AS app_year`, `EXTRACT(DAY FROM applied_date) AS app_day` столбцы `applied_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `job_applicant`",
    "hintEn": "`EXTRACT(YEAR FROM applied_date)` and `EXTRACT(DAY FROM applied_date)` use.",
    "hintRu": "`EXTRACT(YEAR FROM applied_date)` и `EXTRACT(DAY FROM applied_date)` использовать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 27,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Masofa Bo'yicha Har Kilometr Narxi (base_fare / distance_km)",
    "story": "Yo'nalishlarning rentabelligini baholash uchun har 100 km narxini hisoblaymiz.",
    "taskUz": "`origin_code = 'TAS'` bo'lgan yo'nalishlar uchun `destination_code`, `distance_km`, `base_fare`, va `ROUND(100.0 * base_fare / distance_km, 2) AS fare_per_100km` ustunlarini `fare_per_100km DESC` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT destination_code, distance_km, base_fare, ROUND(100.0 * base_fare / distance_km, 2) AS fare_per_100km FROM route WHERE origin_code = 'TAS' ORDER BY fare_per_100km DESC",
    "hint": "`ROUND(100.0 * base_fare / distance_km, 2)` yozing.",
    "tags": [
      "ROUND",
      "ROUTE",
      "TAS"
    ],
    "solutions": [
      "SELECT destination_code, distance_km, base_fare, ROUND(100.0 * base_fare / distance_km, 2) AS fare_per_100km FROM route WHERE origin_code = 'TAS' ORDER BY fare_per_100km DESC"
    ],
    "task": "`origin_code = 'TAS'` bo'lgan yo'nalishlar uchun `destination_code`, `distance_km`, `base_fare`, va `ROUND(100.0 * base_fare / distance_km, 2) AS fare_per_100km` ustunlarini `fare_per_100km DESC` saralab chiqaring.",
    "explanation": "`ROUND(100.0 * base_fare / distance_km, 2)` yozing.",
    "titleEn": "distance by every Kilometr price (base_fare / distance_km)",
    "titleRu": "дистанция по каждый Kilometr цена (base_fare / distance_km)",
    "taskEn": "`origin_code = 'TAS'` with / matching routes for `destination_code`, `distance_km`, `base_fare`, and `ROUND(100.0 * base_fare / distance_km, 2) AS fare_per_100km` columns `fare_per_100km DESC` sort display. 📋 **Source Table(s):** `route`",
    "taskRu": "`origin_code = 'TAS'` с маршруты для `destination_code`, `distance_km`, `base_fare`, и `ROUND(100.0 * base_fare / distance_km, 2) AS fare_per_100km` столбцы `fare_per_100km DESC` сортировать вывести. 📋 **Исходные таблицы:** `route`",
    "hintEn": "`ROUND(100.0 * base_fare / distance_km, 2)` write.",
    "hintRu": "`ROUND(100.0 * base_fare / distance_km, 2)` написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 28,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "2025-yil Oxirigacha Texnik Xizmatdan O'tgan Kunlar",
    "story": "2025-yil iyun oyidan keyingi texnik xizmat hodisalari uchun yil oxirigacha (`2025-12-31`) qolgan kunlar soni kerak.",
    "taskUz": "`event_date >= DATE '2025-06-01'` hodisalari uchun `event_id`, `event_type`, `event_date`, `DATE '2025-12-31' - event_date AS days_before_yearend` ustunlarini `event_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, event_type, event_date, DATE '2025-12-31' - event_date AS days_before_yearend FROM maintenance_event WHERE event_date >= DATE '2025-06-01' ORDER BY event_date",
    "hint": "`DATE '2025-12-31' - event_date` orqali kunlar ayirmasini toping.",
    "tags": [
      "DATE_MATH",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, event_type, event_date, DATE '2025-12-31' - event_date AS days_before_yearend FROM maintenance_event WHERE event_date >= DATE '2025-06-01' ORDER BY event_date"
    ],
    "task": "`event_date >= DATE '2025-06-01'` hodisalari uchun `event_id`, `event_type`, `event_date`, `DATE '2025-12-31' - event_date AS days_before_yearend` ustunlarini `event_date` bo'yicha chiqaring.",
    "explanation": "`DATE '2025-12-31' - event_date` orqali kunlar ayirmasini toping.",
    "titleEn": "2025 Oxirigacha technical service passed days",
    "titleRu": "2025 г. Oxirigacha технический обслуживание пройти дни",
    "taskEn": "`event_date >= DATE '2025-06-01'` events for `event_id`, `event_type`, `event_date`, `DATE '2025-12-31' - event_date AS days_before_yearend` columns `event_date` ordered by it. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`event_date >= DATE '2025-06-01'` события для `event_id`, `event_type`, `event_date`, `DATE '2025-12-31' - event_date AS days_before_yearend` столбцы `event_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`DATE '2025-12-31' - event_date` using days spread find.",
    "hintRu": "`DATE '2025-12-31' - event_date` через дни разница найти.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 29,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "2016-yilgacha Yollangan Va Tajribali Xodimlar",
    "story": "Kompaniyada 2016-yil 1-yanvardan oldin ish boshlagan muhandis va uchuvchilar ro'yxati.",
    "taskUz": "`hire_date < DATE '2016-01-01'` va `salary >= 70000` bo'lgan xodimlarning `first_name`, `last_name`, `job_title`, `hire_date`, `EXTRACT(YEAR FROM hire_date) AS hire_year` ustunlarini `hire_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, job_title, hire_date, EXTRACT(YEAR FROM hire_date) AS hire_year FROM employee WHERE hire_date < DATE '2016-01-01' AND salary >= 70000 ORDER BY hire_date",
    "hint": "`WHERE hire_date < DATE '2016-01-01' AND salary >= 70000`.",
    "tags": [
      "DATE",
      "EXTRACT",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title, hire_date, EXTRACT(YEAR FROM hire_date) AS hire_year FROM employee WHERE hire_date < DATE '2016-01-01' AND salary >= 70000 ORDER BY hire_date"
    ],
    "task": "`hire_date < DATE '2016-01-01'` va `salary >= 70000` bo'lgan xodimlarning `first_name`, `last_name`, `job_title`, `hire_date`, `EXTRACT(YEAR FROM hire_date) AS hire_year` ustunlarini `hire_date` bo'yicha chiqaring.",
    "explanation": "`WHERE hire_date < DATE '2016-01-01' AND salary >= 70000`.",
    "titleEn": "2016 Yollangan and Tajribali employees",
    "titleRu": "2016 г. Yollangan и Tajribali сотрудники",
    "taskEn": "`hire_date < DATE '2016-01-01'` and `salary >= 70000` with / matching employees `first_name`, `last_name`, `job_title`, `hire_date`, `EXTRACT(YEAR FROM hire_date) AS hire_year` columns `hire_date` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`hire_date < DATE '2016-01-01'` и `salary >= 70000` с сотрудники `first_name`, `last_name`, `job_title`, `hire_date`, `EXTRACT(YEAR FROM hire_date) AS hire_year` столбцы `hire_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE hire_date < DATE '2016-01-01' AND salary >= 70000`.",
    "hintRu": "`WHERE hire_date < DATE '2016-01-01' AND salary >= 70000`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 30,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Bekor Qilingan (CANCELLED) Parvozlar va Oyi",
    "story": "Bekor qilingan reyslar qaysi yil va oyda sodir bo'lganini tahlil qilamiz.",
    "taskUz": "`status = 'CANCELLED'` bo'lgan parvozlarning `flight_no`, `scheduled_departure`, `EXTRACT(MONTH FROM scheduled_departure) AS dep_month` ustunlarini `scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "SELECT flight_no, scheduled_departure, EXTRACT(MONTH FROM scheduled_departure) AS dep_month FROM flight WHERE status = 'CANCELLED' ORDER BY scheduled_departure",
    "hint": "`WHERE status = 'CANCELLED'` va `EXTRACT(MONTH FROM scheduled_departure)`.",
    "tags": [
      "EXTRACT",
      "CANCELLED",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT flight_no, scheduled_departure, EXTRACT(MONTH FROM scheduled_departure) AS dep_month FROM flight WHERE status = 'CANCELLED' ORDER BY scheduled_departure"
    ],
    "task": "`status = 'CANCELLED'` bo'lgan parvozlarning `flight_no`, `scheduled_departure`, `EXTRACT(MONTH FROM scheduled_departure) AS dep_month` ustunlarini `scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`WHERE status = 'CANCELLED'` va `EXTRACT(MONTH FROM scheduled_departure)`.",
    "titleEn": "cancelled (CANCELLED) flights and month",
    "titleRu": "отменённых (CANCELLED) рейсы и месяц",
    "taskEn": "`status = 'CANCELLED'` with / matching flights `flight_no`, `scheduled_departure`, `EXTRACT(MONTH FROM scheduled_departure) AS dep_month` columns `scheduled_departure` ordered by it. 📋 **Source Table(s):** `flight`",
    "taskRu": "`status = 'CANCELLED'` с рейсы `flight_no`, `scheduled_departure`, `EXTRACT(MONTH FROM scheduled_departure) AS dep_month` столбцы `scheduled_departure` и отсортируйте по нему. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "`WHERE status = 'CANCELLED'` and `EXTRACT(MONTH FROM scheduled_departure)`.",
    "hintRu": "`WHERE status = 'CANCELLED'` и `EXTRACT(MONTH FROM scheduled_departure)`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 31,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Janubiy/Shimoliy Yarim Shar Aeroportlari (latitude < 30)",
    "story": "Ekvatorga yaqin (`latitude < 30`) joylashgan aeroportlar ro'yxatini tuzamiz.",
    "taskUz": "`airport` jadvalidan `latitude < 30` bo'lgan aeroportlarning `airport_code`, `city`, `country_code`, `latitude` ustunlarini `latitude ASC` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT airport_code, city, country_code, latitude FROM airport WHERE latitude < 30 ORDER BY latitude ASC",
    "hint": "`WHERE latitude < 30 ORDER BY latitude ASC`.",
    "tags": [
      "NUMERIC",
      "AIRPORT",
      "WHERE"
    ],
    "solutions": [
      "SELECT airport_code, city, country_code, latitude FROM airport WHERE latitude < 30 ORDER BY latitude ASC"
    ],
    "task": "`airport` jadvalidan `latitude < 30` bo'lgan aeroportlarning `airport_code`, `city`, `country_code`, `latitude` ustunlarini `latitude ASC` saralab chiqaring.",
    "explanation": "`WHERE latitude < 30 ORDER BY latitude ASC`.",
    "titleEn": "Janubiy/Shimoliy half Shar airports (latitude < 30)",
    "titleRu": "Janubiy/Shimoliy половина Shar аэропорты (latitude < 30)",
    "taskEn": "`airport` table `latitude < 30` with / matching airports `airport_code`, `city`, `country_code`, `latitude` columns `latitude ASC` sort display. 📋 **Source Table(s):** `airport`",
    "taskRu": "`airport` таблица `latitude < 30` с аэропорты `airport_code`, `city`, `country_code`, `latitude` столбцы `latitude ASC` сортировать вывести. 📋 **Исходные таблицы:** `airport`",
    "hintEn": "`WHERE latitude < 30 ORDER BY latitude ASC`.",
    "hintRu": "`WHERE latitude < 30 ORDER BY latitude ASC`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 32,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Biznes Klass Qimmat Chiptalari (> 1000)",
    "story": "Eng daromadli `BUSINESS` chiptalari tahlil qilinmoqda.",
    "taskUz": "`ticket` jadvalidan `fare_class = 'BUSINESS'` va `price > 1000` bo'lgan chiptalarning `ticket_id`, `flight_id`, `price`, `baggage_kg` ustunlarini `price DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "expectedSql": "SELECT ticket_id, flight_id, price, baggage_kg FROM ticket WHERE fare_class = 'BUSINESS' AND price > 1000 ORDER BY price DESC",
    "hint": "`WHERE fare_class = 'BUSINESS' AND price > 1000 ORDER BY price DESC`.",
    "tags": [
      "TICKET",
      "WHERE",
      "ORDER_BY"
    ],
    "solutions": [
      "SELECT ticket_id, flight_id, price, baggage_kg FROM ticket WHERE fare_class = 'BUSINESS' AND price > 1000 ORDER BY price DESC"
    ],
    "task": "`ticket` jadvalidan `fare_class = 'BUSINESS'` va `price > 1000` bo'lgan chiptalarning `ticket_id`, `flight_id`, `price`, `baggage_kg` ustunlarini `price DESC` chiqaring.",
    "explanation": "`WHERE fare_class = 'BUSINESS' AND price > 1000 ORDER BY price DESC`.",
    "titleEn": "business class expensive tickets (> 1000)",
    "titleRu": "бизнес класс дорогой билеты (> 1000)",
    "taskEn": "`ticket` table `fare_class = 'BUSINESS'` and `price > 1000` with / matching tickets `ticket_id`, `flight_id`, `price`, `baggage_kg` columns `price DESC` display. 📋 **Source Table(s):** `ticket`",
    "taskRu": "`ticket` таблица `fare_class = 'BUSINESS'` и `price > 1000` с билеты `ticket_id`, `flight_id`, `price`, `baggage_kg` столбцы `price DESC` вывести. 📋 **Исходные таблицы:** `ticket`",
    "hintEn": "`WHERE fare_class = 'BUSINESS' AND price > 1000 ORDER BY price DESC`.",
    "hintRu": "`WHERE fare_class = 'BUSINESS' AND price > 1000 ORDER BY price DESC`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 33,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Katta Chegirmasiz Asosiy Narxi $500+ Yo'nalishlar",
    "story": "Uzoq va qimmat yo'nalishlarning 10% qo'shilgan narxini prognoz qilamiz.",
    "taskUz": "`base_fare >= 500` yo'nalishlar uchun `origin_code`, `destination_code`, `base_fare`, `ROUND(base_fare * 1.10, 2) AS projected_fare` ustunlarini `projected_fare DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT origin_code, destination_code, base_fare, ROUND(base_fare * 1.10, 2) AS projected_fare FROM route WHERE base_fare >= 500 ORDER BY projected_fare DESC",
    "hint": "`ROUND(base_fare * 1.10, 2) AS projected_fare` ishlating.",
    "tags": [
      "ROUND",
      "ARITHMETIC",
      "ROUTE"
    ],
    "solutions": [
      "SELECT origin_code, destination_code, base_fare, ROUND(base_fare * 1.10, 2) AS projected_fare FROM route WHERE base_fare >= 500 ORDER BY projected_fare DESC"
    ],
    "task": "`base_fare >= 500` yo'nalishlar uchun `origin_code`, `destination_code`, `base_fare`, `ROUND(base_fare * 1.10, 2) AS projected_fare` ustunlarini `projected_fare DESC` chiqaring.",
    "explanation": "`ROUND(base_fare * 1.10, 2) AS projected_fare` ishlating.",
    "titleEn": "greater Chegirmasiz main price $500+ routes",
    "titleRu": "больше Chegirmasiz основной цена $500+ маршруты",
    "taskEn": "`base_fare >= 500` routes for `origin_code`, `destination_code`, `base_fare`, `ROUND(base_fare * 1.10, 2) AS projected_fare` columns `projected_fare DESC` display. 📋 **Source Table(s):** `route`",
    "taskRu": "`base_fare >= 500` маршруты для `origin_code`, `destination_code`, `base_fare`, `ROUND(base_fare * 1.10, 2) AS projected_fare` столбцы `projected_fare DESC` вывести. 📋 **Исходные таблицы:** `route`",
    "hintEn": "`ROUND(base_fare * 1.10, 2) AS projected_fare` use.",
    "hintRu": "`ROUND(base_fare * 1.10, 2) AS projected_fare` использовать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 34,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Maosh Darajalari Oralig'i Kengligi (salary_band)",
    "story": "Har bir `salary_band` dagi minimal va maksimal maosh farqini hisoblang.",
    "taskUz": "`salary_band` jadvalidan `band_name`, `low_salary`, `high_salary` va `high_salary - low_salary AS band_width` ustunlarini `band_id` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `salary_band`",
    "expectedSql": "SELECT band_name, low_salary, high_salary, high_salary - low_salary AS band_width FROM salary_band ORDER BY band_id",
    "hint": "`high_salary - low_salary AS band_width` yozing.",
    "tags": [
      "SALARY_BAND",
      "ARITHMETIC"
    ],
    "solutions": [
      "SELECT band_name, low_salary, high_salary, high_salary - low_salary AS band_width FROM salary_band ORDER BY band_id"
    ],
    "task": "`salary_band` jadvalidan `band_name`, `low_salary`, `high_salary` va `high_salary - low_salary AS band_width` ustunlarini `band_id` bo'yicha chiqaring.",
    "explanation": "`high_salary - low_salary AS band_width` yozing.",
    "titleEn": "salary level range Kengligi (salary_band)",
    "titleRu": "зарплата уровень диапазон Kengligi (salary_band)",
    "taskEn": "`salary_band` table `band_name`, `low_salary`, `high_salary` and `high_salary - low_salary AS band_width` columns `band_id` ordered by it. 📋 **Source Table(s):** `salary_band`",
    "taskRu": "`salary_band` таблица `band_name`, `low_salary`, `high_salary` и `high_salary - low_salary AS band_width` столбцы `band_id` и отсортируйте по нему. 📋 **Исходные таблицы:** `salary_band`",
    "hintEn": "`high_salary - low_salary AS band_width` write.",
    "hintRu": "`high_salary - low_salary AS band_width` написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 35,
    "sector": 1,
    "difficulty": "Sektor 1 • O'rta",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "2024-yil Dekabrda Qilingan Bronlar (booking)",
    "story": "Yangi yil mavsumi arafasidagi (2024-yil dekabr) bronlar ro'yxati.",
    "taskUz": "`booked_at >= DATE '2024-12-01' AND booked_at < DATE '2025-01-01'` bo'lgan bronlarning `booking_ref`, `channel`, `booked_at`, `total_amount` ustunlarini `booked_at` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT booking_ref, channel, booked_at, total_amount FROM booking WHERE booked_at >= DATE '2024-12-01' AND booked_at < DATE '2025-01-01' ORDER BY booked_at",
    "hint": "Dekabr oyi uchun `>= DATE '2024-12-01'` va `< DATE '2025-01-01'` oralig'ini bering.",
    "tags": [
      "DATE_RANGE",
      "BOOKING"
    ],
    "solutions": [
      "SELECT booking_ref, channel, booked_at, total_amount FROM booking WHERE booked_at >= DATE '2024-12-01' AND booked_at < DATE '2025-01-01' ORDER BY booked_at"
    ],
    "task": "`booked_at >= DATE '2024-12-01' AND booked_at < DATE '2025-01-01'` bo'lgan bronlarning `booking_ref`, `channel`, `booked_at`, `total_amount` ustunlarini `booked_at` bo'yicha chiqaring.",
    "explanation": "Dekabr oyi uchun `>= DATE '2024-12-01'` va `< DATE '2025-01-01'` oralig'ini bering.",
    "titleEn": "2024 December Qilingan bookings (booking)",
    "titleRu": "2024 г. декабрь Qilingan бронирования (booking)",
    "taskEn": "`booked_at >= DATE '2024-12-01' AND booked_at < DATE '2025-01-01'` with / matching bookings `booking_ref`, `channel`, `booked_at`, `total_amount` columns `booked_at` ordered by it. 📋 **Source Table(s):** `booking`",
    "taskRu": "`booked_at >= DATE '2024-12-01' AND booked_at < DATE '2025-01-01'` с бронирования `booking_ref`, `channel`, `booked_at`, `total_amount` столбцы `booked_at` и отсортируйте по нему. 📋 **Исходные таблицы:** `booking`",
    "hintEn": "December month for `>= DATE '2024-12-01'` and `< DATE '2025-01-01'` range give.",
    "hintRu": "декабрь месяц для `>= DATE '2024-12-01'` и `< DATE '2025-01-01'` диапазон дать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 36,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Yo'lovchilar Tug'ilgan Yili va Yoshi (2026 - EXTRACT YEAR)",
    "story": "2000-yildan keyin tug'ilgan yosh yo'lovchilarning tug'ilgan yili va 2026-yildagi yoshini hisoblang.",
    "taskUz": "`date_of_birth >= DATE '2000-01-01'` yo'lovchilar uchun `first_name`, `last_name`, `EXTRACT(YEAR FROM date_of_birth) AS birth_year`, `2026 - EXTRACT(YEAR FROM date_of_birth) AS approx_age` ustunlarini `date_of_birth DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT first_name, last_name, EXTRACT(YEAR FROM date_of_birth) AS birth_year, 2026 - EXTRACT(YEAR FROM date_of_birth) AS approx_age FROM passenger WHERE date_of_birth >= DATE '2000-01-01' ORDER BY date_of_birth DESC LIMIT 15",
    "hint": "`EXTRACT(YEAR FROM date_of_birth)` orqali yilni ajrating.",
    "tags": [
      "EXTRACT",
      "PASSENGER",
      "DATE"
    ],
    "solutions": [
      "SELECT first_name, last_name, EXTRACT(YEAR FROM date_of_birth) AS birth_year, 2026 - EXTRACT(YEAR FROM date_of_birth) AS approx_age FROM passenger WHERE date_of_birth >= DATE '2000-01-01' ORDER BY date_of_birth DESC LIMIT 15"
    ],
    "task": "`date_of_birth >= DATE '2000-01-01'` yo'lovchilar uchun `first_name`, `last_name`, `EXTRACT(YEAR FROM date_of_birth) AS birth_year`, `2026 - EXTRACT(YEAR FROM date_of_birth) AS approx_age` ustunlarini `date_of_birth DESC LIMIT 15` chiqaring.",
    "explanation": "`EXTRACT(YEAR FROM date_of_birth)` orqali yilni ajrating.",
    "titleEn": "passengers born year and age (2026 - EXTRACT YEAR)",
    "titleRu": "пассажиры рожден год и возраст (2026 - EXTRACT YEAR)",
    "taskEn": "`date_of_birth >= DATE '2000-01-01'` passengers for `first_name`, `last_name`, `EXTRACT(YEAR FROM date_of_birth) AS birth_year`, `2026 - EXTRACT(YEAR FROM date_of_birth) AS approx_age` columns `date_of_birth DESC LIMIT 15` display. 📋 **Source Table(s):** `passenger`",
    "taskRu": "`date_of_birth >= DATE '2000-01-01'` пассажиры для `first_name`, `last_name`, `EXTRACT(YEAR FROM date_of_birth) AS birth_year`, `2026 - EXTRACT(YEAR FROM date_of_birth) AS approx_age` столбцы `date_of_birth DESC LIMIT 15` вывести. 📋 **Исходные таблицы:** `passenger`",
    "hintEn": "`EXTRACT(YEAR FROM date_of_birth)` using year extract.",
    "hintRu": "`EXTRACT(YEAR FROM date_of_birth)` через год выделить.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 37,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "2025-yil 1-Chorakda (Q1) Rejalashtirilgan Parvozlar",
    "story": "1-chorak (`2025-01-01` dan `2025-04-01` gacha) reyslari bo'yicha vaqt filtri.",
    "taskUz": "`scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-04-01'` bo'lgan parvozlarning `flight_no`, `EXTRACT(MONTH FROM scheduled_departure) AS dep_month`, `status` ustunlarini `scheduled_departure LIMIT 20` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "SELECT flight_no, EXTRACT(MONTH FROM scheduled_departure) AS dep_month, status FROM flight WHERE scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-04-01' ORDER BY scheduled_departure LIMIT 20",
    "hint": "1-chorak `< DATE '2025-04-01'` bilan yakunlanadi.",
    "tags": [
      "EXTRACT",
      "DATE_RANGE",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT flight_no, EXTRACT(MONTH FROM scheduled_departure) AS dep_month, status FROM flight WHERE scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-04-01' ORDER BY scheduled_departure LIMIT 20"
    ],
    "task": "`scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-04-01'` bo'lgan parvozlarning `flight_no`, `EXTRACT(MONTH FROM scheduled_departure) AS dep_month`, `status` ustunlarini `scheduled_departure LIMIT 20` chiqaring.",
    "explanation": "1-chorak `< DATE '2025-04-01'` bilan yakunlanadi.",
    "titleEn": "2025 1-Chorakda (Q1) scheduled flights",
    "titleRu": "2025 г. 1-Chorakda (Q1) запланированных рейсы",
    "taskEn": "`scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-04-01'` with / matching flights `flight_no`, `EXTRACT(MONTH FROM scheduled_departure) AS dep_month`, `status` columns `scheduled_departure LIMIT 20` display. 📋 **Source Table(s):** `flight`",
    "taskRu": "`scheduled_departure >= DATE '2025-01-01' AND scheduled_departure < DATE '2025-04-01'` с рейсы `flight_no`, `EXTRACT(MONTH FROM scheduled_departure) AS dep_month`, `status` столбцы `scheduled_departure LIMIT 20` вывести. 📋 **Исходные таблицы:** `flight`",
    "hintEn": "1-chorak `< DATE '2025-04-01'` with yakunlanadi.",
    "hintRu": "1-chorak `< DATE '2025-04-01'` с yakunlanadi.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 38,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "2010–2013 Yillarda Olingan Samolyotlar Xizmat Muddati",
    "story": "Flotdagi eng tajribali samolyotlar (2010–2013) ning xizmat kunlari hisoblanmoqda.",
    "taskUz": "`delivery_date >= DATE '2010-01-01' AND delivery_date < DATE '2014-01-01'` samolyotlarning `registration`, `type_code`, `delivery_date`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2010-01-01' AND delivery_date < DATE '2014-01-01' ORDER BY delivery_date",
    "hint": "`DATE '2026-01-01' - delivery_date` yozing.",
    "tags": [
      "DATE_MATH",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2010-01-01' AND delivery_date < DATE '2014-01-01' ORDER BY delivery_date"
    ],
    "task": "`delivery_date >= DATE '2010-01-01' AND delivery_date < DATE '2014-01-01'` samolyotlarning `registration`, `type_code`, `delivery_date`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.",
    "explanation": "`DATE '2026-01-01' - delivery_date` yozing.",
    "titleEn": "2010–2013 year Olingan aircraft service period",
    "titleRu": "2010–2013 год Olingan самолёты обслуживание срок",
    "taskEn": "`delivery_date >= DATE '2010-01-01' AND delivery_date < DATE '2014-01-01'` aircraft `registration`, `type_code`, `delivery_date`, `DATE '2026-01-01' - delivery_date AS days_in_service` columns `delivery_date` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`delivery_date >= DATE '2010-01-01' AND delivery_date < DATE '2014-01-01'` самолёты `registration`, `type_code`, `delivery_date`, `DATE '2026-01-01' - delivery_date AS days_in_service` столбцы `delivery_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`DATE '2026-01-01' - delivery_date` write.",
    "hintRu": "`DATE '2026-01-01' - delivery_date` написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 39,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Dubay (DXB) Hub Yo'nalishlari Masofa Tartibida",
    "story": "DXB aeroportidan uchadigan 3,000–6,000 km oralig'idagi yo'nalishlar ro'yxati.",
    "taskUz": "`origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000` yo'nalishlarning `destination_code`, `distance_km`, `base_fare` ustunlarini `distance_km ASC` chiqaring.\n\n📋 **Manba Jadval(lar):** `route`",
    "expectedSql": "SELECT destination_code, distance_km, base_fare FROM route WHERE origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000 ORDER BY distance_km ASC",
    "hint": "`WHERE origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000`.",
    "tags": [
      "BETWEEN",
      "ROUTE",
      "DXB"
    ],
    "solutions": [
      "SELECT destination_code, distance_km, base_fare FROM route WHERE origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000 ORDER BY distance_km ASC"
    ],
    "task": "`origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000` yo'nalishlarning `destination_code`, `distance_km`, `base_fare` ustunlarini `distance_km ASC` chiqaring.",
    "explanation": "`WHERE origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000`.",
    "titleEn": "Dubay (DXB) hub routes distance order",
    "titleRu": "Dubay (DXB) хаб маршруты дистанция порядок",
    "taskEn": "`origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000` routes `destination_code`, `distance_km`, `base_fare` columns `distance_km ASC` display. 📋 **Source Table(s):** `route`",
    "taskRu": "`origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000` маршруты `destination_code`, `distance_km`, `base_fare` столбцы `distance_km ASC` вывести. 📋 **Исходные таблицы:** `route`",
    "hintEn": "`WHERE origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000`.",
    "hintRu": "`WHERE origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 40,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Xodimlarning Kun va Oy Bo'yicha Tug'ilgan Kuni / Yollanish Kuni",
    "story": "Aprel oyida (`MONTH = 4`) yollangan barcha xodimlar va ularning staj kunlari.",
    "taskUz": "`EXTRACT(MONTH FROM hire_date) = 4` bo'lgan xodimlarning `first_name`, `last_name`, `hire_date`, `DATE '2026-01-01' - hire_date AS days_employed` ustunlarini `hire_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, hire_date, DATE '2026-01-01' - hire_date AS days_employed FROM employee WHERE EXTRACT(MONTH FROM hire_date) = 4 ORDER BY hire_date",
    "hint": "`EXTRACT(MONTH FROM hire_date) = 4`.",
    "tags": [
      "EXTRACT",
      "DATE_MATH",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT first_name, last_name, hire_date, DATE '2026-01-01' - hire_date AS days_employed FROM employee WHERE EXTRACT(MONTH FROM hire_date) = 4 ORDER BY hire_date"
    ],
    "task": "`EXTRACT(MONTH FROM hire_date) = 4` bo'lgan xodimlarning `first_name`, `last_name`, `hire_date`, `DATE '2026-01-01' - hire_date AS days_employed` ustunlarini `hire_date` bo'yicha chiqaring.",
    "explanation": "`EXTRACT(MONTH FROM hire_date) = 4`.",
    "titleEn": "employees days and month by born days / Yollanish days",
    "titleRu": "сотрудники дни и месяц по рожден дни / Yollanish дни",
    "taskEn": "`EXTRACT(MONTH FROM hire_date) = 4` with / matching employees `first_name`, `last_name`, `hire_date`, `DATE '2026-01-01' - hire_date AS days_employed` columns `hire_date` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`EXTRACT(MONTH FROM hire_date) = 4` с сотрудники `first_name`, `last_name`, `hire_date`, `DATE '2026-01-01' - hire_date AS days_employed` столбцы `hire_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`EXTRACT(MONTH FROM hire_date) = 4`.",
    "hintRu": "`EXTRACT(MONTH FROM hire_date) = 4`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 41,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mock Q1 Tayyorgarlik #1: 2015+ Samolyotlar (Yil + Kun)",
    "story": "2015-yil 1-yanvardan keyin yetkazilgan samolyotlar uchun to'liq xizmat muddati hisoboti.",
    "taskUz": "`delivery_date >= DATE '2015-01-01'` bo'lgan har bir samolyot uchun `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year` va `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date ASC` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2015-01-01' ORDER BY delivery_date",
    "hint": "Mock Q1 strukturasidan foydalaning, faqat chegara `2015-01-01`.",
    "tags": [
      "MOCK_Q1_DRILL",
      "EXTRACT",
      "DATE"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2015-01-01' ORDER BY delivery_date"
    ],
    "task": "`delivery_date >= DATE '2015-01-01'` bo'lgan har bir samolyot uchun `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year` va `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date ASC` chiqaring.",
    "explanation": "Mock Q1 strukturasidan foydalaning, faqat chegara `2015-01-01`.",
    "titleEn": "Mock Q1 Prep #1: 2015+ aircraft (year + days)",
    "titleRu": "Mock Q1 Подготовка #1: 2015+ самолёты (год + дни)",
    "taskEn": "`delivery_date >= DATE '2015-01-01'` with / matching each aircraft for `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year` and `DATE '2026-01-01' - delivery_date AS days_in_service` columns `delivery_date ASC` display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`delivery_date >= DATE '2015-01-01'` с для каждого самолёты для `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year` и `DATE '2026-01-01' - delivery_date AS days_in_service` столбцы `delivery_date ASC` вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "Mock Q1 strukturasidan use, only chegara `2015-01-01`.",
    "hintRu": "Mock Q1 strukturasidan использовать, только chegara `2015-01-01`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 42,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mock Q1 Tayyorgarlik #2: 2019+ Samolyotlar (ACTIVE only)",
    "story": "2019-yil va undan keyin olingan faqat `ACTIVE` samolyotlarning xizmat kunlarini chiqaring.",
    "taskUz": "`delivery_date >= DATE '2019-01-01'` va `status = 'ACTIVE'` shartiga mos samolyotlarning `registration`, `home_base`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, home_base, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2019-01-01' AND status = 'ACTIVE' ORDER BY delivery_date",
    "hint": "Sana sharti yoniga `AND status = 'ACTIVE'` qo'shing.",
    "tags": [
      "MOCK_Q1_DRILL",
      "ACTIVE"
    ],
    "solutions": [
      "SELECT registration, home_base, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2019-01-01' AND status = 'ACTIVE' ORDER BY delivery_date"
    ],
    "task": "`delivery_date >= DATE '2019-01-01'` va `status = 'ACTIVE'` shartiga mos samolyotlarning `registration`, `home_base`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.",
    "explanation": "Sana sharti yoniga `AND status = 'ACTIVE'` qo'shing.",
    "titleEn": "Mock Q1 Prep #2: 2019+ aircraft (ACTIVE only)",
    "titleRu": "Mock Q1 Подготовка #2: 2019+ самолёты (ACTIVE only)",
    "taskEn": "`delivery_date >= DATE '2019-01-01'` and `status = 'ACTIVE'` condition matching aircraft `registration`, `home_base`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` columns `delivery_date` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`delivery_date >= DATE '2019-01-01'` и `status = 'ACTIVE'` условие подходящий самолёты `registration`, `home_base`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` столбцы `delivery_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "count condition yoniga `AND status = 'ACTIVE'` add.",
    "hintRu": "посчитать условие yoniga `AND status = 'ACTIVE'` добавить.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 43,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mock Q1 Tayyorgarlik #3: 2020-01-01 Holatiga Xizmat Kunlari",
    "story": "Pandemiya boshlanishi (2020-01-01) holatiga 2015-yilgacha olingan eski samolyotlar necha kun xizmat qilgan edi?",
    "taskUz": "`delivery_date < DATE '2015-01-01'` bo'lgan samolyotlar uchun `registration`, `type_code`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2020-01-01' - delivery_date AS days_by_2020` ustunlarini `days_by_2020 DESC` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2020-01-01' - delivery_date AS days_by_2020 FROM aircraft WHERE delivery_date < DATE '2015-01-01' ORDER BY days_by_2020 DESC",
    "hint": "`DATE '2020-01-01' - delivery_date` ayirmasini oling.",
    "tags": [
      "MOCK_Q1_DRILL",
      "DATE_MATH"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2020-01-01' - delivery_date AS days_by_2020 FROM aircraft WHERE delivery_date < DATE '2015-01-01' ORDER BY days_by_2020 DESC"
    ],
    "task": "`delivery_date < DATE '2015-01-01'` bo'lgan samolyotlar uchun `registration`, `type_code`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2020-01-01' - delivery_date AS days_by_2020` ustunlarini `days_by_2020 DESC` saralab chiqaring.",
    "explanation": "`DATE '2020-01-01' - delivery_date` ayirmasini oling.",
    "titleEn": "Mock Q1 Prep #3: 2020-01-01 status days in service",
    "titleRu": "Mock Q1 Подготовка #3: 2020-01-01 статус дни в эксплуатации",
    "taskEn": "`delivery_date < DATE '2015-01-01'` with / matching aircraft for `registration`, `type_code`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2020-01-01' - delivery_date AS days_by_2020` columns `days_by_2020 DESC` sort display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`delivery_date < DATE '2015-01-01'` с самолёты для `registration`, `type_code`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2020-01-01' - delivery_date AS days_by_2020` столбцы `days_by_2020 DESC` сортировать вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`DATE '2020-01-01' - delivery_date` spread retrieve.",
    "hintRu": "`DATE '2020-01-01' - delivery_date` разница получить.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 44,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mock Q1 Tayyorgarlik #4: Xodimlar Staj Kunlari va Yili (2018+)",
    "story": "2018-yil va undan keyin yollangan barcha xodimlar uchun Mock Q1 uslubidagi hisobot.",
    "taskUz": "`hire_date >= DATE '2018-01-01'` xodimlarning `first_name`, `last_name`, `job_title`, `base_airport`, `hire_date`, `EXTRACT(YEAR FROM hire_date) AS hire_year`, `DATE '2026-01-01' - hire_date AS days_in_service` ustunlarini `hire_date ASC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, job_title, base_airport, hire_date, EXTRACT(YEAR FROM hire_date) AS hire_year, DATE '2026-01-01' - hire_date AS days_in_service FROM employee WHERE hire_date >= DATE '2018-01-01' ORDER BY hire_date ASC",
    "hint": "`employee` jadvalida `EXTRACT(YEAR FROM hire_date)` va `DATE '2026-01-01' - hire_date` ishlating.",
    "tags": [
      "MOCK_Q1_DRILL",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title, base_airport, hire_date, EXTRACT(YEAR FROM hire_date) AS hire_year, DATE '2026-01-01' - hire_date AS days_in_service FROM employee WHERE hire_date >= DATE '2018-01-01' ORDER BY hire_date ASC"
    ],
    "task": "`hire_date >= DATE '2018-01-01'` xodimlarning `first_name`, `last_name`, `job_title`, `base_airport`, `hire_date`, `EXTRACT(YEAR FROM hire_date) AS hire_year`, `DATE '2026-01-01' - hire_date AS days_in_service` ustunlarini `hire_date ASC` chiqaring.",
    "explanation": "`employee` jadvalida `EXTRACT(YEAR FROM hire_date)` va `DATE '2026-01-01' - hire_date` ishlating.",
    "titleEn": "Mock Q1 Prep #4: employees tenure days and year (2018+)",
    "titleRu": "Mock Q1 Подготовка #4: сотрудники стаж дни и год (2018+)",
    "taskEn": "`hire_date >= DATE '2018-01-01'` employees `first_name`, `last_name`, `job_title`, `base_airport`, `hire_date`, `EXTRACT(YEAR FROM hire_date) AS hire_year`, `DATE '2026-01-01' - hire_date AS days_in_service` columns `hire_date ASC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`hire_date >= DATE '2018-01-01'` сотрудники `first_name`, `last_name`, `job_title`, `base_airport`, `hire_date`, `EXTRACT(YEAR FROM hire_date) AS hire_year`, `DATE '2026-01-01' - hire_date AS days_in_service` столбцы `hire_date ASC` вывести. 📋 **Исходные таблицы:** `employee`",
    "hintEn": "`employee` table `EXTRACT(YEAR FROM hire_date)` and `DATE '2026-01-01' - hire_date` use.",
    "hintRu": "`employee` таблица `EXTRACT(YEAR FROM hire_date)` и `DATE '2026-01-01' - hire_date` использовать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 45,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mock Q1 Tayyorgarlik #5: Taxminiy Xizmat Yillari (ROUND / 365.25)",
    "story": "2018+ samolyotlarning xizmat muddatini kunlarda va yaxlitlangan yillarda (`ROUND((DATE '2026-01-01' - delivery_date) / 365.25, 1)`) ko'rsating.",
    "taskUz": "`delivery_date >= DATE '2018-01-01'` samolyotlar uchun `registration`, `delivery_date`, `DATE '2026-01-01' - delivery_date AS days_in_service`, `ROUND((DATE '2026-01-01' - delivery_date) / 365.25, 1) AS years_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, delivery_date, DATE '2026-01-01' - delivery_date AS days_in_service, ROUND((DATE '2026-01-01' - delivery_date) / 365.25, 1) AS years_in_service FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date",
    "hint": "Kunlar sonini `365.25` ga bo'lib `ROUND(..., 1)` bilan yaxlitlang.",
    "tags": [
      "MOCK_Q1_DRILL",
      "ROUND"
    ],
    "solutions": [
      "SELECT registration, delivery_date, DATE '2026-01-01' - delivery_date AS days_in_service, ROUND((DATE '2026-01-01' - delivery_date) / 365.25, 1) AS years_in_service FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date"
    ],
    "task": "`delivery_date >= DATE '2018-01-01'` samolyotlar uchun `registration`, `delivery_date`, `DATE '2026-01-01' - delivery_date AS days_in_service`, `ROUND((DATE '2026-01-01' - delivery_date) / 365.25, 1) AS years_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.",
    "explanation": "Kunlar sonini `365.25` ga bo'lib `ROUND(..., 1)` bilan yaxlitlang.",
    "titleEn": "Mock Q1 Prep #5: Taxminiy service year (ROUND / 365.25)",
    "titleRu": "Mock Q1 Подготовка #5: Taxminiy обслуживание год (ROUND / 365.25)",
    "taskEn": "`delivery_date >= DATE '2018-01-01'` aircraft for `registration`, `delivery_date`, `DATE '2026-01-01' - delivery_date AS days_in_service`, `ROUND((DATE '2026-01-01' - delivery_date) / 365.25, 1) AS years_in_service` columns `delivery_date` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`delivery_date >= DATE '2018-01-01'` самолёты для `registration`, `delivery_date`, `DATE '2026-01-01' - delivery_date AS days_in_service`, `ROUND((DATE '2026-01-01' - delivery_date) / 365.25, 1) AS years_in_service` столбцы `delivery_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "days count to `365.25` being `ROUND(..., 1)` with yaxlitlang.",
    "hintRu": "дни количество к `365.25` будучи `ROUND(..., 1)` с yaxlitlang.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 46,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mock Q1 Tayyorgarlik #6: LHR va LGW Bazasidagi Samolyotlar",
    "story": "Londonning ikkita aeroporti (`LHR` yoki `LGW`) ga biriktirilgan samolyotlar yili va xizmat kunlari.",
    "taskUz": "`home_base IN ('LHR', 'LGW')` va `delivery_date >= DATE '2016-01-01'` samolyotlarning `registration`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `home_base, delivery_date` bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE home_base IN ('LHR', 'LGW') AND delivery_date >= DATE '2016-01-01' ORDER BY home_base, delivery_date",
    "hint": "Ko'p darajali saralash: `ORDER BY home_base, delivery_date`.",
    "tags": [
      "MOCK_Q1_DRILL",
      "IN",
      "ORDER_BY"
    ],
    "solutions": [
      "SELECT registration, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE home_base IN ('LHR', 'LGW') AND delivery_date >= DATE '2016-01-01' ORDER BY home_base, delivery_date"
    ],
    "task": "`home_base IN ('LHR', 'LGW')` va `delivery_date >= DATE '2016-01-01'` samolyotlarning `registration`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `home_base, delivery_date` bo'yicha saralang.",
    "explanation": "Ko'p darajali saralash: `ORDER BY home_base, delivery_date`.",
    "titleEn": "Mock Q1 Prep #6: LHR and LGW base aircraft",
    "titleRu": "Mock Q1 Подготовка #6: LHR и LGW база самолёты",
    "taskEn": "`home_base IN ('LHR', 'LGW')` and `delivery_date >= DATE '2016-01-01'` aircraft `registration`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` columns `home_base, delivery_date` by sort. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`home_base IN ('LHR', 'LGW')` и `delivery_date >= DATE '2016-01-01'` самолёты `registration`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` столбцы `home_base, delivery_date` по сортировать. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "many level sort: `ORDER BY home_base, delivery_date`.",
    "hintRu": "много уровень сортировать: `ORDER BY home_base, delivery_date`.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 47,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mock Q1 Tayyorgarlik #7: STORED va MAINTENANCE Samolyotlar",
    "story": "Hozir faol parvozda bo'lmagan (`status <> 'ACTIVE'`) samolyotlar qancha vaqtdan beri flotda?",
    "taskUz": "`status <> 'ACTIVE'` samolyotlarning `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE status <> 'ACTIVE' ORDER BY delivery_date",
    "hint": "`WHERE status <> 'ACTIVE'` (yoki `!= 'ACTIVE'`) ishlating.",
    "tags": [
      "MOCK_Q1_DRILL",
      "NOT_EQUAL"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE status <> 'ACTIVE' ORDER BY delivery_date"
    ],
    "task": "`status <> 'ACTIVE'` samolyotlarning `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.",
    "explanation": "`WHERE status <> 'ACTIVE'` (yoki `!= 'ACTIVE'`) ishlating.",
    "titleEn": "Mock Q1 Prep #7: STORED and MAINTENANCE aircraft",
    "titleRu": "Mock Q1 Подготовка #7: STORED и MAINTENANCE самолёты",
    "taskEn": "`status <> 'ACTIVE'` aircraft `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` columns `delivery_date` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`status <> 'ACTIVE'` самолёты `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year`, `DATE '2026-01-01' - delivery_date AS days_in_service` столбцы `delivery_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`WHERE status <> 'ACTIVE'` (or `!= 'ACTIVE'`) use.",
    "hintRu": "`WHERE status <> 'ACTIVE'` (или `!= 'ACTIVE'`) использовать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 48,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mock Q1 Tayyorgarlik #8: Yoz Oylarida Yetkazilgan Samolyotlar",
    "story": "Iyun, iyul yoki avgust oylarida (`MONTH IN (6, 7, 8)`) yetkazilgan samolyotlarni tekshiramiz.",
    "taskUz": "`EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8)` bo'lgan samolyotlarning `registration`, `delivery_date`, `EXTRACT(MONTH FROM delivery_date) AS del_month`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, delivery_date, EXTRACT(MONTH FROM delivery_date) AS del_month, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8) ORDER BY delivery_date",
    "hint": "`EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8)` shartini yozing.",
    "tags": [
      "MOCK_Q1_DRILL",
      "EXTRACT",
      "IN"
    ],
    "solutions": [
      "SELECT registration, delivery_date, EXTRACT(MONTH FROM delivery_date) AS del_month, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8) ORDER BY delivery_date"
    ],
    "task": "`EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8)` bo'lgan samolyotlarning `registration`, `delivery_date`, `EXTRACT(MONTH FROM delivery_date) AS del_month`, `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` bo'yicha chiqaring.",
    "explanation": "`EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8)` shartini yozing.",
    "titleEn": "Mock Q1 Prep #8: write month delivered aircraft",
    "titleRu": "Mock Q1 Подготовка #8: написать месяц доставлен самолёты",
    "taskEn": "`EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8)` with / matching aircraft `registration`, `delivery_date`, `EXTRACT(MONTH FROM delivery_date) AS del_month`, `DATE '2026-01-01' - delivery_date AS days_in_service` columns `delivery_date` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8)` с самолёты `registration`, `delivery_date`, `EXTRACT(MONTH FROM delivery_date) AS del_month`, `DATE '2026-01-01' - delivery_date AS days_in_service` столбцы `delivery_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8)` condition write.",
    "hintRu": "`EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8)` условие написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 49,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mock Q1 Tayyorgarlik #9: Yillik Rejali C-CHECK Hodisalari va Kunlar",
    "story": "2025-yil avgust oyidan keyin bajarilgan `C-CHECK` hodisalari uchun yil, oy va `2026-01-01` gacha o'tgan kunlar.",
    "taskUz": "`event_type = 'C-CHECK'` va `event_date >= DATE '2025-08-01'` bo'lgan hodisalarning `event_id`, `aircraft_id`, `event_date`, `EXTRACT(YEAR FROM event_date) AS ev_year`, `DATE '2026-01-01' - event_date AS days_since_check` ustunlarini `event_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, aircraft_id, event_date, EXTRACT(YEAR FROM event_date) AS ev_year, DATE '2026-01-01' - event_date AS days_since_check FROM maintenance_event WHERE event_type = 'C-CHECK' AND event_date >= DATE '2025-08-01' ORDER BY event_date",
    "hint": "`maintenance_event` da `event_type = 'C-CHECK'` va sana ayirmasini yozing.",
    "tags": [
      "MOCK_Q1_DRILL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, aircraft_id, event_date, EXTRACT(YEAR FROM event_date) AS ev_year, DATE '2026-01-01' - event_date AS days_since_check FROM maintenance_event WHERE event_type = 'C-CHECK' AND event_date >= DATE '2025-08-01' ORDER BY event_date"
    ],
    "task": "`event_type = 'C-CHECK'` va `event_date >= DATE '2025-08-01'` bo'lgan hodisalarning `event_id`, `aircraft_id`, `event_date`, `EXTRACT(YEAR FROM event_date) AS ev_year`, `DATE '2026-01-01' - event_date AS days_since_check` ustunlarini `event_date` bo'yicha chiqaring.",
    "explanation": "`maintenance_event` da `event_type = 'C-CHECK'` va sana ayirmasini yozing.",
    "titleEn": "Mock Q1 Prep #9: annual Rejali C-CHECK events and days",
    "titleRu": "Mock Q1 Подготовка #9: годовой Rejali C-CHECK события и дни",
    "taskEn": "`event_type = 'C-CHECK'` and `event_date >= DATE '2025-08-01'` with / matching events `event_id`, `aircraft_id`, `event_date`, `EXTRACT(YEAR FROM event_date) AS ev_year`, `DATE '2026-01-01' - event_date AS days_since_check` columns `event_date` ordered by it. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`event_type = 'C-CHECK'` и `event_date >= DATE '2025-08-01'` с события `event_id`, `aircraft_id`, `event_date`, `EXTRACT(YEAR FROM event_date) AS ev_year`, `DATE '2026-01-01' - event_date AS days_since_check` столбцы `event_date` и отсортируйте по нему. 📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "in `maintenance_event` `event_type = 'C-CHECK'` and count spread write.",
    "hintRu": "в `maintenance_event` `event_type = 'C-CHECK'` и посчитать разница написать.",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  },
  {
    "id": 50,
    "sector": 1,
    "difficulty": "Sektor 1 • Mock Darajasi",
    "source": "Mock Q1 Prep • W4 SQL Select/Date",
    "title": "Mock Q1 Yakuniy Boss #10: Rasmiy Mock Q1 Rehearsal",
    "story": "Endi haqiqiy Mock Q1 ni 100% mustaqil yozish navbati! 2018-yil 1-yanvar yoki undan keyin yetkazib berilgan har bir samolyot uchun to'liq hisobot.",
    "taskUz": "`delivery_date >= DATE '2018-01-01'` bo'lgan har bir samolyot uchun `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year` va `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` o'sish tartibida chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date",
    "hint": "Mock Q1 ning barcha 7 ta ustuni va `WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date`!",
    "tags": [
      "MOCK_Q1_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date"
    ],
    "task": "`delivery_date >= DATE '2018-01-01'` bo'lgan har bir samolyot uchun `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year` va `DATE '2026-01-01' - delivery_date AS days_in_service` ustunlarini `delivery_date` o'sish tartibida chiqaring.",
    "explanation": "Mock Q1 ning barcha 7 ta ustuni va `WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date`!",
    "titleEn": "Mock Q1 final Boss #10: official Mock Q1 Rehearsal",
    "titleRu": "Mock Q1 итоговый Boss #10: официальный Mock Q1 Rehearsal",
    "taskEn": "`delivery_date >= DATE '2018-01-01'` with / matching each aircraft for `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year` and `DATE '2026-01-01' - delivery_date AS days_in_service` columns `delivery_date` ascending order display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`delivery_date >= DATE '2018-01-01'` с для каждого самолёты для `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `EXTRACT(YEAR FROM delivery_date) AS delivery_year` и `DATE '2026-01-01' - delivery_date AS days_in_service` столбцы `delivery_date` по возрастанию порядок вывести. 📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "Mock Q1 of all 7 ta columns and `WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date`!",
    "hintRu": "Mock Q1 все 7 ta столбцы и `WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date`!",
    "difficultyEn": "Sector 1 • Easy",
    "difficultyRu": "Сектор 1 • Лёгкий"
  }
];
  root.QUESTIONS_S1 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
