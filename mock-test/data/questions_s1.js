/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 1 (1–50)
 * Trilingual (UZ / RU / EN) • Spoiler-Free Tasks & Explicit Sort Requirements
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `status`.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `status`.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`SELECT registration, type_code, status FROM aircraft` buyrug'ini yozing.",
    "titleEn": "all aircraft list (Registration & Status)",
    "titleRu": "все самолёты список (Registration & Status)",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `status`.\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `status`.\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `status` qiymati 'ACTIVE' ga teng.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `status` qiymati 'ACTIVE' ga teng.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`WHERE status = 'ACTIVE'` shartidan foydalaning.",
    "titleEn": "active (ACTIVE) status aircraft",
    "titleRu": "активный (ACTIVE) статус самолёты",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `home_base`. Filter conditions: `status` equals 'ACTIVE'.\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `home_base`. Условия отбора: `status` равно 'ACTIVE'.\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Shart(lar): `home_base` qiymati 'TAS' ga teng.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Shart(lar): `home_base` qiymati 'TAS' ga teng.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`WHERE home_base = 'TAS'` deb filtrlang.",
    "titleEn": "Tashkent (TAS) base aircraft",
    "titleRu": "Ташкент (TAS) база самолёты",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `delivery_date`. Filter conditions: `home_base` equals 'TAS'.\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `delivery_date`. Условия отбора: `home_base` равно 'TAS'.\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Shart(lar): `delivery_date` qiymati `'2018-01-01'` dan katta yoki teng.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Shart(lar): `delivery_date` qiymati `'2018-01-01'` dan katta yoki teng.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "PostgreSQL da sana solishtirish uchun `DATE '2018-01-01'` formatidan foydalaning.",
    "titleEn": "since 2018 after delivered aircraft",
    "titleRu": "с 2018 г. после доставлен самолёты",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `delivery_date`. Filter conditions: `delivery_date` is greater than or equal to `'2018-01-01'`.\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `delivery_date`. Условия отбора: `delivery_date` больше или равно `'2018-01-01'`.\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`ORDER BY delivery_date` (yoki `ORDER BY delivery_date ASC`) yozing.",
    "titleEn": "aircraft delivered count by sort",
    "titleRu": "самолёты доставлен посчитать по сортировать",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `delivery_date`. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `delivery_date`. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Natijani `delivery_date` bo'yicha kamayish tartibida saralang. Faqat dastlabki 5 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Natijani `delivery_date` bo'yicha kamayish tartibida saralang. Faqat dastlabki 5 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`ORDER BY delivery_date DESC LIMIT 5` ishlating.",
    "titleEn": "most new 5 ta aircraft (DESC + LIMIT)",
    "titleRu": "самый новый 5 ta самолёты (DESC + LIMIT)",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `delivery_date`. Sort results by `delivery_date` (descending). Return only the top 5 rows.\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `delivery_date`. Отсортируйте результат по `delivery_date` (по убыванию). Выведите только первые 5 строк.\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan takrorlanmas (dublikatsiz) quyidagi ustunlarni chiqaring: `home_base`. Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Natijani `home_base` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan takrorlanmas (dublikatsiz) quyidagi ustunlarni chiqaring: `home_base`. Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Natijani `home_base` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`SELECT DISTINCT home_base` va `WHERE home_base IS NOT NULL` qo'llang.",
    "titleEn": "distinct base airports (DISTINCT)",
    "titleRu": "уникальный база аэропорты (DISTINCT)",
    "taskEn": "From `aircraft`, output distinct (without duplicates): `home_base`. Filter conditions: `home_base` is filled in (not empty). Sort results by `home_base` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите уникальные (без дубликатов): `home_base`. Условия отбора: `home_base` заполнено (не пустое). Отсортируйте результат по `home_base` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `range_km`. Shart(lar): `range_km` qiymati 10000 dan katta. Natijani `range_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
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
    "task": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `range_km`. Shart(lar): `range_km` qiymati 10000 dan katta. Natijani `range_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "explanation": "`WHERE range_km > 10000 ORDER BY range_km DESC` yozing.",
    "titleEn": "far / long distance aircraft type (range_km > 10000)",
    "titleRu": "длинный дистанция самолёты тип (range_km > 10000)",
    "taskEn": "From `aircraft_type`, output: `type_code`, `manufacturer`, `model`, `range_km`. Filter conditions: `range_km` is greater than 10000. Sort results by `range_km` (descending).\n\n📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "Из `aircraft_type` выведите: `type_code`, `manufacturer`, `model`, `range_km`. Условия отбора: `range_km` больше 10000. Отсортируйте результат по `range_km` (по убыванию).\n\n📋 **Исходные таблицы:** `aircraft_type`",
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
    "taskUz": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `airport_name`, `city`, `opened_year`. Shart(lar): `opened_year` qiymati 1940 dan kichik. Natijani `opened_year` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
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
    "task": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `airport_name`, `city`, `opened_year`. Shart(lar): `opened_year` qiymati 1940 dan kichik. Natijani `opened_year` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
    "explanation": "`WHERE opened_year < 1940 ORDER BY opened_year`.",
    "titleEn": "since 1940 before Ochilgan Qadimiy airports",
    "titleRu": "с 1940 г. до Ochilgan Qadimiy аэропорты",
    "taskEn": "From `airport`, output: `airport_code`, `airport_name`, `city`, `opened_year`. Filter conditions: `opened_year` is less than 1940. Sort results by `opened_year` (ascending).\n\n📋 **Source Table(s):** `airport`",
    "taskRu": "Из `airport` выведите: `airport_code`, `airport_name`, `city`, `opened_year`. Условия отбора: `opened_year` меньше 1940. Отсортируйте результат по `opened_year` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport`",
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
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `route_id`, `origin_code`, `destination_code`, `distance_km`. Shart(lar): `is_international` qiymati FALSE ga teng.\n\n📋 **Manba Jadval(lar):** `route`",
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
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `route_id`, `origin_code`, `destination_code`, `distance_km`. Shart(lar): `is_international` qiymati FALSE ga teng.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "Boolean ustun uchun `is_international = FALSE` yozing.",
    "titleEn": "inner routes list (is_international = FALSE)",
    "titleRu": "внутренний маршруты список (is_international = FALSE)",
    "taskEn": "From `route`, output: `route_id`, `origin_code`, `destination_code`, `distance_km`. Filter conditions: `is_international` equals FALSE.\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `route_id`, `origin_code`, `destination_code`, `distance_km`. Условия отбора: `is_international` равно FALSE.\n\n📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Shart(lar): `delivery_date` qiymati '2015-01-01' dan '2019-12-31' gacha. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`. Shart(lar): `delivery_date` qiymati '2015-01-01' dan '2019-12-31' gacha. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`BETWEEN DATE '2015-01-01' AND DATE '2019-12-31'` ishlating.",
    "titleEn": "2015–2019 year delivered aircraft (BETWEEN)",
    "titleRu": "2015–2019 год доставлен самолёты (BETWEEN)",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `delivery_date`. Filter conditions: `delivery_date` is from '2015-01-01' to '2019-12-31' inclusive. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `delivery_date`. Условия отбора: `delivery_date` в диапазоне от '2015-01-01' до '2019-12-31' включительно. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `seats_economy` va `seats_business` yig'indisi (`total_seats`). Shart(lar): `manufacturer` qiymati 'Boeing' ga teng. Natijani `total_seats` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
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
    "task": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `seats_economy` va `seats_business` yig'indisi (`total_seats`). Shart(lar): `manufacturer` qiymati 'Boeing' ga teng. Natijani `total_seats` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "explanation": "`seats_economy + seats_business AS total_seats` hisoblangan ustun yarating.",
    "titleEn": "Boeing aircraft type and total seats",
    "titleRu": "Boeing самолёты тип и итого места",
    "taskEn": "From `aircraft_type`, output: `type_code`, `model`, sum of `seats_economy` and `seats_business` (`total_seats`). Filter conditions: `manufacturer` equals 'Boeing'. Sort results by `total_seats` (descending).\n\n📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "Из `aircraft_type` выведите: `type_code`, `model`, сумма `seats_economy` и `seats_business` (`total_seats`). Условия отбора: `manufacturer` равно 'Boeing'. Отсортируйте результат по `total_seats` (по убыванию).\n\n📋 **Исходные таблицы:** `aircraft_type`",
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
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `destination_code`, `distance_km`, `base_fare`. Shart(lar): `origin_code` qiymati 'LHR' ga teng; `distance_km` qiymati 6000 dan katta. Natijani `distance_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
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
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `destination_code`, `distance_km`, `base_fare`. Shart(lar): `origin_code` qiymati 'LHR' ga teng; `distance_km` qiymati 6000 dan katta. Natijani `distance_km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "Ikkita shartni `AND` bilan bog'lang.",
    "titleEn": "London Heathrow (LHR) from Boshlanadigan far / long flights",
    "titleRu": "London Heathrow (LHR) из Boshlanadigan длинный рейсы",
    "taskEn": "From `route`, output: `destination_code`, `distance_km`, `base_fare`. Filter conditions: `origin_code` equals 'LHR'; `distance_km` is greater than 6000. Sort results by `distance_km` (descending).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `destination_code`, `distance_km`, `base_fare`. Условия отбора: `origin_code` равно 'LHR'; `distance_km` больше 6000. Отсортируйте результат по `distance_km` (по убыванию).\n\n📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `aircraft_id`, `event_date`, `cost`. Shart(lar): `event_type` qiymati 'AOG' ga teng; `cost` qiymati 55000 dan katta. Natijani `cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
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
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `aircraft_id`, `event_date`, `cost`. Shart(lar): `event_type` qiymati 'AOG' ga teng; `cost` qiymati 55000 dan katta. Natijani `cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`WHERE event_type = 'AOG' AND cost > 55000` yozing.",
    "titleEn": "expensive AOG technical service events",
    "titleRu": "дорогой AOG технический обслуживание события",
    "taskEn": "From `maintenance_event`, output: `event_id`, `aircraft_id`, `event_date`, `cost`. Filter conditions: `event_type` equals 'AOG'; `cost` is greater than 55000. Sort results by `cost` (descending).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `aircraft_id`, `event_date`, `cost`. Условия отбора: `event_type` равно 'AOG'; `cost` больше 55000. Отсортируйте результат по `cost` (по убыванию).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`country` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_code`, `country_name`. Shart(lar): `region` qiymati 'Europe' ga teng. Natijani `country_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country`",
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
    "task": "`country` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_code`, `country_name`. Shart(lar): `region` qiymati 'Europe' ga teng. Natijani `country_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country`",
    "explanation": "`WHERE region = 'Europe' ORDER BY country_name`.",
    "titleEn": "Europe Mintaqasidagi countries",
    "titleRu": "Европа Mintaqasidagi страны",
    "taskEn": "From `country`, output: `country_code`, `country_name`. Filter conditions: `region` equals 'Europe'. Sort results by `country_name` (ascending).\n\n📋 **Source Table(s):** `country`",
    "taskRu": "Из `country` выведите: `country_code`, `country_name`. Условия отбора: `region` равно 'Europe'. Отсортируйте результат по `country_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `country`",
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
    "title": "Samolyot Yetkazilgan Yilni Ajratib Olish ( YEAR)",
    "story": "Har bir samolyotning yetkazib berilgan sanasidan faqat yilini ajratish talab etiladi.",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`). Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`). Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`EXTRACT(YEAR FROM delivery_date) AS delivery_year` funksiyasini ishlating.",
    "titleEn": "aircraft delivered year extracting ( YEAR)",
    "titleRu": "самолёты доставлен год извлечение ( YEAR)",
    "taskEn": "From `aircraft`, output: `registration`, `delivery_date`, year of `delivery_date` (`delivery_year`). Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `delivery_date`, год из `delivery_date` (`delivery_year`). Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date` dan yil qismi (`del_year`), `delivery_date` dan oy raqami (`del_month`). Shart(lar): `delivery_date` qiymati `'2020-01-01'` dan katta yoki teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date` dan yil qismi (`del_year`), `delivery_date` dan oy raqami (`del_month`). Shart(lar): `delivery_date` qiymati `'2020-01-01'` dan katta yoki teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Yil va oy uchun alohida `EXTRACT(YEAR FROM ...)` va `EXTRACT(MONTH FROM ...)` yozing.",
    "titleEn": "since 2020 after Olingan active aircraft year and month",
    "titleRu": "с 2020 г. после Olingan активный самолёты год и месяц",
    "taskEn": "From `aircraft`, output: `registration`, year of `delivery_date` (`del_year`), month number of `delivery_date` (`del_month`). Filter conditions: `delivery_date` is greater than or equal to `'2020-01-01'`. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, год из `delivery_date` (`del_year`), номер месяца из `delivery_date` (`del_month`). Условия отбора: `delivery_date` больше или равно `'2020-01-01'`. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`, `delivery_date`. Shart(lar): `delivery_date` yili `2018` ga teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`, `delivery_date`. Shart(lar): `delivery_date` yili `2018` ga teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`WHERE EXTRACT(YEAR FROM delivery_date) = 2018` deb filtrlang.",
    "titleEn": "exact since 2018 delivered aircraft",
    "titleRu": "именно с 2018 г. доставлен самолёты",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `home_base`, `delivery_date`. Filter conditions: year of `delivery_date` equals 2018. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `home_base`, `delivery_date`. Условия отбора: год `delivery_date` равен 2018. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date`, `hire_date` dan yil qismi (`hire_year`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `hire_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date`, `hire_date` dan yil qismi (`hire_year`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `hire_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE job_title = 'CAPTAIN'` va `EXTRACT(YEAR FROM hire_date)`.",
    "titleEn": "employees to work included year (employee)",
    "titleRu": "сотрудники на работу входить год (employee)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `hire_date`, year of `hire_date` (`hire_year`). Filter conditions: `job_title` equals 'CAPTAIN'. Sort results by `hire_date` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `hire_date`, год из `hire_date` (`hire_year`). Условия отбора: `job_title` равно 'CAPTAIN'. Отсортируйте результат по `hire_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "title": "Mart Oyida Bajarilgan Texnik Xizmatlar ( MONTH)",
    "story": "Bahorning birinchi oyida qaysi samolyotlarga xizmat ko'rsatilgan?",
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `aircraft_id`, `event_type`, `event_date`. Shart(lar): `event_date` oyi `3` ga teng. Natijani `event_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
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
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `aircraft_id`, `event_type`, `event_date`. Shart(lar): `event_date` oyi `3` ga teng. Natijani `event_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`EXTRACT(MONTH FROM event_date) = 3` shartini bering.",
    "titleEn": "March month execute technical service ( MONTH)",
    "titleRu": "март месяц выполнить технический обслуживание ( MONTH)",
    "taskEn": "From `maintenance_event`, output: `event_id`, `aircraft_id`, `event_type`, `event_date`. Filter conditions: month of `event_date` equals 3. Sort results by `event_date` (ascending).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `aircraft_id`, `event_type`, `event_date`. Условия отбора: месяц `event_date` равен 3. Отсортируйте результат по `event_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date`, `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Natijani `days_in_service` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date`, `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Natijani `days_in_service` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`DATE '2026-01-01' - delivery_date AS days_in_service` ko'rinishida ayiring.",
    "titleEn": "aircraft days in service (DATE '2026-01-01' - delivery_date)",
    "titleRu": "самолёты дни в эксплуатации (DATE '2026-01-01' - delivery_date)",
    "taskEn": "From `aircraft`, output: `registration`, `delivery_date`, days from `delivery_date` up to `2026-01-01` (`days_in_service`). Filter conditions: `home_base` equals 'LHR'. Sort results by `days_in_service` (descending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `delivery_date`, количество дней от `delivery_date` до `2026-01-01` (`days_in_service`). Условия отбора: `home_base` равно 'LHR'. Отсортируйте результат по `days_in_service` (по убыванию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date`, `hire_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_employed`). Shart(lar): `job_title` ('CEO', 'DIRECTOR') lardan biri. Natijani `days_employed` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date`, `hire_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_employed`). Shart(lar): `job_title` ('CEO', 'DIRECTOR') lardan biri. Natijani `days_employed` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`DATE '2026-01-01' - hire_date` sanadan sanani ayirish orqali kunlar sonini beradi.",
    "titleEn": "employees tenure days (DATE '2026-01-01' - hire_date)",
    "titleRu": "сотрудники стаж дни (DATE '2026-01-01' - hire_date)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `hire_date`, days from `hire_date` up to `2026-01-01` (`days_employed`). Filter conditions: `job_title` is one of ('CEO', 'DIRECTOR'). Sort results by `days_employed` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `hire_date`, количество дней от `hire_date` до `2026-01-01` (`days_employed`). Условия отбора: `job_title` входит в ('CEO', 'DIRECTOR'). Отсортируйте результат по `days_employed` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `type_code` ('A359', 'B788') lardan biri. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `type_code` ('A359', 'B788') lardan biri. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Mock Q1 formulalarini `WHERE type_code IN ('A359', 'B788')` bilan birlashtiring.",
    "titleEn": "A350 and B788 fleet service period (year + days)",
    "titleRu": "A350 и B788 флот обслуживание срок (год + дни)",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, year of `delivery_date` (`delivery_year`), days from `delivery_date` up to `2026-01-01` (`days_in_service`). Filter conditions: `type_code` is one of ('A359', 'B788'). Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, год из `delivery_date` (`delivery_year`), количество дней от `delivery_date` до `2026-01-01` (`days_in_service`). Условия отбора: `type_code` входит в ('A359', 'B788'). Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `opened_year`, 2026 dan `opened_year` ayirmasi (`airport_age`). Shart(lar): `country_code` ('UZ', 'KZ', 'GB') lardan biri. Natijani `airport_age` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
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
    "task": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `opened_year`, 2026 dan `opened_year` ayirmasi (`airport_age`). Shart(lar): `country_code` ('UZ', 'KZ', 'GB') lardan biri. Natijani `airport_age` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
    "explanation": "`2026 - opened_year AS airport_age` yozing.",
    "titleEn": "airports age (2026 - opened_year)",
    "titleRu": "аэропорты возраст (2026 - opened_year)",
    "taskEn": "From `airport`, output: `airport_code`, `city`, `opened_year`, 2026 minus `opened_year` (`airport_age`). Filter conditions: `country_code` is one of ('UZ', 'KZ', 'GB'). Sort results by `airport_age` (descending).\n\n📋 **Source Table(s):** `airport`",
    "taskRu": "Из `airport` выведите: `airport_code`, `city`, `opened_year`, разница 2026 и `opened_year` (`airport_age`). Условия отбора: `country_code` входит в ('UZ', 'KZ', 'GB'). Отсортируйте результат по `airport_age` (по убыванию).\n\n📋 **Исходные таблицы:** `airport`",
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
    "taskUz": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `status`. Shart(lar): `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-01-05'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `status`. Shart(lar): `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-01-05'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`>= DATE '2025-01-01' AND scheduled_departure < DATE '2025-01-05'` shartini yozing.",
    "titleEn": "2025 January month Boshidagi flights (Half-open Date Range)",
    "titleRu": "2025 г. январь месяц Boshidagi рейсы (Half-open Date Range)",
    "taskEn": "From `flight`, output: `flight_no`, `scheduled_departure`, `status`. Filter conditions: `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-01-05'`. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Из `flight` выведите: `flight_no`, `scheduled_departure`, `status`. Условия отбора: `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-01-05'`. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`job_applicant` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `applied_date` dan yil qismi (`app_year`), `applied_date` dan kun raqami (`app_day`). Shart(lar): `applied_date` qiymati `'2020-01-01'` dan katta yoki teng. Natijani `applied_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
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
    "task": "`job_applicant` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `applied_date` dan yil qismi (`app_year`), `applied_date` dan kun raqami (`app_day`). Shart(lar): `applied_date` qiymati `'2020-01-01'` dan katta yoki teng. Natijani `applied_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
    "explanation": "`EXTRACT(YEAR FROM applied_date)` va `EXTRACT(DAY FROM applied_date)` ishlating.",
    "titleEn": "applicants application Topshirgan year and days (job_applicant)",
    "titleRu": "кандидаты заявка Topshirgan год и дни (job_applicant)",
    "taskEn": "From `job_applicant`, output: `first_name`, `last_name`, `job_title`, year of `applied_date` (`app_year`), day of `applied_date` (`app_day`). Filter conditions: `applied_date` is greater than or equal to `'2020-01-01'`. Sort results by `applied_date` (ascending).\n\n📋 **Source Table(s):** `job_applicant`",
    "taskRu": "Из `job_applicant` выведите: `first_name`, `last_name`, `job_title`, год из `applied_date` (`app_year`), день из `applied_date` (`app_day`). Условия отбора: `applied_date` больше или равно `'2020-01-01'`. Отсортируйте результат по `applied_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `job_applicant`",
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
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `destination_code`, `distance_km`, `base_fare`, foiz ulushi (2 o'nlik xonagacha yaxlitlab) (`fare_per_100km`). Shart(lar): `origin_code` qiymati 'TAS' ga teng. Natijani `fare_per_100km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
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
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `destination_code`, `distance_km`, `base_fare`, foiz ulushi (2 o'nlik xonagacha yaxlitlab) (`fare_per_100km`). Shart(lar): `origin_code` qiymati 'TAS' ga teng. Natijani `fare_per_100km` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`ROUND(100.0 * base_fare / distance_km, 2)` yozing.",
    "titleEn": "distance by every Kilometr price (base_fare / distance_km)",
    "titleRu": "дистанция по каждый Kilometr цена (base_fare / distance_km)",
    "taskEn": "From `route`, output: `destination_code`, `distance_km`, `base_fare`, percentage (rounded to 2 decimals) (`fare_per_100km`). Filter conditions: `origin_code` equals 'TAS'. Sort results by `fare_per_100km` (descending).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `destination_code`, `distance_km`, `base_fare`, процент (округлено до 2 знака) (`fare_per_100km`). Условия отбора: `origin_code` равно 'TAS'. Отсортируйте результат по `fare_per_100km` (по убыванию).\n\n📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `event_date`, `event_date` dan `2025-12-31` sanasigacha o'tgan kunlar soni (`days_before_yearend`). Shart(lar): `event_date` qiymati `'2025-06-01'` dan katta yoki teng. Natijani `event_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, event_type, event_date, DATE '2025-12-31' - event_date AS days_before_yearend FROM maintenance_event WHERE event_date >= DATE '2025-06-01' ORDER BY event_date",
    "hint": "`DATE '2025-12-31' - event_date` orqali kunlar ayirmasini toping.",
    "tags": [
      "DATE_MATH",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, event_type, event_date, DATE '2025-12-31' - event_date AS days_before_yearend FROM maintenance_event WHERE event_date >= DATE '2025-06-01' ORDER BY event_date"
    ],
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type`, `event_date`, `event_date` dan `2025-12-31` sanasigacha o'tgan kunlar soni (`days_before_yearend`). Shart(lar): `event_date` qiymati `'2025-06-01'` dan katta yoki teng. Natijani `event_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`DATE '2025-12-31' - event_date` orqali kunlar ayirmasini toping.",
    "titleEn": "2025 Oxirigacha technical service passed days",
    "titleRu": "2025 г. Oxirigacha технический обслуживание пройти дни",
    "taskEn": "From `maintenance_event`, output: `event_id`, `event_type`, `event_date`, days from `event_date` up to `2025-12-31` (`days_before_yearend`). Filter conditions: `event_date` is greater than or equal to `'2025-06-01'`. Sort results by `event_date` (ascending).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `event_type`, `event_date`, количество дней от `event_date` до `2025-12-31` (`days_before_yearend`). Условия отбора: `event_date` больше или равно `'2025-06-01'`. Отсортируйте результат по `event_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `hire_date`, `hire_date` dan yil qismi (`hire_year`). Shart(lar): `hire_date` qiymati `'2016-01-01'` dan kichik; `salary` qiymati 70000 dan katta yoki teng. Natijani `hire_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `hire_date`, `hire_date` dan yil qismi (`hire_year`). Shart(lar): `hire_date` qiymati `'2016-01-01'` dan kichik; `salary` qiymati 70000 dan katta yoki teng. Natijani `hire_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE hire_date < DATE '2016-01-01' AND salary >= 70000`.",
    "titleEn": "2016 Yollangan and Tajribali employees",
    "titleRu": "2016 г. Yollangan и Tajribali сотрудники",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `job_title`, `hire_date`, year of `hire_date` (`hire_year`). Filter conditions: `hire_date` is less than `'2016-01-01'`; `salary` is greater than or equal to 70000. Sort results by `hire_date` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `job_title`, `hire_date`, год из `hire_date` (`hire_year`). Условия отбора: `hire_date` меньше `'2016-01-01'`; `salary` больше или равно 70000. Отсортируйте результат по `hire_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `scheduled_departure` dan oy raqami (`dep_month`). Shart(lar): `status` qiymati 'CANCELLED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`, `scheduled_departure` dan oy raqami (`dep_month`). Shart(lar): `status` qiymati 'CANCELLED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`WHERE status = 'CANCELLED'` va `EXTRACT(MONTH FROM scheduled_departure)`.",
    "titleEn": "cancelled (CANCELLED) flights and month",
    "titleRu": "отменённых (CANCELLED) рейсы и месяц",
    "taskEn": "From `flight`, output: `flight_no`, `scheduled_departure`, month number of `scheduled_departure` (`dep_month`). Filter conditions: `status` equals 'CANCELLED'. Sort results by `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Из `flight` выведите: `flight_no`, `scheduled_departure`, номер месяца из `scheduled_departure` (`dep_month`). Условия отбора: `status` равно 'CANCELLED'. Отсортируйте результат по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `country_code`, `latitude`. Shart(lar): `latitude` qiymati 30 dan kichik. Natijani `latitude` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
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
    "task": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `country_code`, `latitude`. Shart(lar): `latitude` qiymati 30 dan kichik. Natijani `latitude` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
    "explanation": "`WHERE latitude < 30 ORDER BY latitude ASC`.",
    "titleEn": "Janubiy/Shimoliy half Shar airports (latitude < 30)",
    "titleRu": "Janubiy/Shimoliy половина Shar аэропорты (latitude < 30)",
    "taskEn": "From `airport`, output: `airport_code`, `city`, `country_code`, `latitude`. Filter conditions: `latitude` is less than 30. Sort results by `latitude` (ascending).\n\n📋 **Source Table(s):** `airport`",
    "taskRu": "Из `airport` выведите: `airport_code`, `city`, `country_code`, `latitude`. Условия отбора: `latitude` меньше 30. Отсортируйте результат по `latitude` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport`",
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
    "taskUz": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `flight_id`, `price`, `baggage_kg`. Shart(lar): `fare_class` qiymati 'BUSINESS' ga teng; `price` qiymati 1000 dan katta. Natijani `price` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `ticket`",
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
    "task": "`ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `ticket_id`, `flight_id`, `price`, `baggage_kg`. Shart(lar): `fare_class` qiymati 'BUSINESS' ga teng; `price` qiymati 1000 dan katta. Natijani `price` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `ticket`",
    "explanation": "`WHERE fare_class = 'BUSINESS' AND price > 1000 ORDER BY price DESC`.",
    "titleEn": "business class expensive tickets (> 1000)",
    "titleRu": "бизнес класс дорогой билеты (> 1000)",
    "taskEn": "From `ticket`, output: `ticket_id`, `flight_id`, `price`, `baggage_kg`. Filter conditions: `fare_class` equals 'BUSINESS'; `price` is greater than 1000. Sort results by `price` (descending).\n\n📋 **Source Table(s):** `ticket`",
    "taskRu": "Из `ticket` выведите: `ticket_id`, `flight_id`, `price`, `baggage_kg`. Условия отбора: `fare_class` равно 'BUSINESS'; `price` больше 1000. Отсортируйте результат по `price` (по убыванию).\n\n📋 **Исходные таблицы:** `ticket`",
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
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, `destination_code`, `base_fare`, `base_fare` ni 1.10 ga ko'paytmasi (2 xonagacha yaxlitlab) (`projected_fare`). Shart(lar): `base_fare` qiymati 500 dan katta yoki teng. Natijani `projected_fare` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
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
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `origin_code`, `destination_code`, `base_fare`, `base_fare` ni 1.10 ga ko'paytmasi (2 xonagacha yaxlitlab) (`projected_fare`). Shart(lar): `base_fare` qiymati 500 dan katta yoki teng. Natijani `projected_fare` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`ROUND(base_fare * 1.10, 2) AS projected_fare` ishlating.",
    "titleEn": "greater Chegirmasiz main price $500+ routes",
    "titleRu": "больше Chegirmasiz основной цена $500+ маршруты",
    "taskEn": "From `route`, output: `origin_code`, `destination_code`, `base_fare`, `base_fare` multiplied by 1.10 (rounded to 2 decimals) (`projected_fare`). Filter conditions: `base_fare` is greater than or equal to 500. Sort results by `projected_fare` (descending).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `origin_code`, `destination_code`, `base_fare`, `base_fare`, умноженный на 1.10 (округлено до 2 знака) (`projected_fare`). Условия отбора: `base_fare` больше или равно 500. Отсортируйте результат по `projected_fare` (по убыванию).\n\n📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`salary_band` jadval(lar)idan quyidagi ustunlarni chiqaring: `band_name`, `low_salary`, `high_salary`, `high_salary` dan `low_salary` ayirmasi (`band_width`). Natijani `band_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `salary_band`",
    "expectedSql": "SELECT band_name, low_salary, high_salary, high_salary - low_salary AS band_width FROM salary_band ORDER BY band_id",
    "hint": "`high_salary - low_salary AS band_width` yozing.",
    "tags": [
      "SALARY_BAND",
      "ARITHMETIC"
    ],
    "solutions": [
      "SELECT band_name, low_salary, high_salary, high_salary - low_salary AS band_width FROM salary_band ORDER BY band_id"
    ],
    "task": "`salary_band` jadval(lar)idan quyidagi ustunlarni chiqaring: `band_name`, `low_salary`, `high_salary`, `high_salary` dan `low_salary` ayirmasi (`band_width`). Natijani `band_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `salary_band`",
    "explanation": "`high_salary - low_salary AS band_width` yozing.",
    "titleEn": "salary level range Kengligi (salary_band)",
    "titleRu": "зарплата уровень диапазон Kengligi (salary_band)",
    "taskEn": "From `salary_band`, output: `band_name`, `low_salary`, `high_salary`, `high_salary` minus `low_salary` (`band_width`). Sort results by `band_id` (ascending).\n\n📋 **Source Table(s):** `salary_band`",
    "taskRu": "Из `salary_band` выведите: `band_name`, `low_salary`, `high_salary`, разница `high_salary` и `low_salary` (`band_width`). Отсортируйте результат по `band_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `salary_band`",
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
    "taskUz": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `channel`, `booked_at`, `total_amount`. Shart(lar): `booked_at` qiymati `'2024-12-01'` dan katta yoki teng; `booked_at` qiymati `'2025-01-01'` dan kichik. Natijani `booked_at` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT booking_ref, channel, booked_at, total_amount FROM booking WHERE booked_at >= DATE '2024-12-01' AND booked_at < DATE '2025-01-01' ORDER BY booked_at",
    "hint": "Dekabr oyi uchun `>= DATE '2024-12-01'` va `< DATE '2025-01-01'` oralig'ini bering.",
    "tags": [
      "DATE_RANGE",
      "BOOKING"
    ],
    "solutions": [
      "SELECT booking_ref, channel, booked_at, total_amount FROM booking WHERE booked_at >= DATE '2024-12-01' AND booked_at < DATE '2025-01-01' ORDER BY booked_at"
    ],
    "task": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `channel`, `booked_at`, `total_amount`. Shart(lar): `booked_at` qiymati `'2024-12-01'` dan katta yoki teng; `booked_at` qiymati `'2025-01-01'` dan kichik. Natijani `booked_at` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "Dekabr oyi uchun `>= DATE '2024-12-01'` va `< DATE '2025-01-01'` oralig'ini bering.",
    "titleEn": "2024 December Qilingan bookings (booking)",
    "titleRu": "2024 г. декабрь Qilingan бронирования (booking)",
    "taskEn": "From `booking`, output: `booking_ref`, `channel`, `booked_at`, `total_amount`. Filter conditions: `booked_at` is greater than or equal to `'2024-12-01'`; `booked_at` is less than `'2025-01-01'`. Sort results by `booked_at` (ascending).\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Из `booking` выведите: `booking_ref`, `channel`, `booked_at`, `total_amount`. Условия отбора: `booked_at` больше или равно `'2024-12-01'`; `booked_at` меньше `'2025-01-01'`. Отсортируйте результат по `booked_at` (по возрастанию).\n\n📋 **Исходные таблицы:** `booking`",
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
    "title": "Yo'lovchilar Tug'ilgan Yili va Yoshi (2026 - YEAR)",
    "story": "2000-yildan keyin tug'ilgan yosh yo'lovchilarning tug'ilgan yili va 2026-yildagi yoshini hisoblang.",
    "taskUz": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `date_of_birth` dan yil qismi (`birth_year`), `date_of_birth` dan 2026-yilgacha bo'lgan yillar farqi (`approx_age`). Shart(lar): `date_of_birth` qiymati `'2000-01-01'` dan katta yoki teng. Natijani `date_of_birth` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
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
    "task": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `date_of_birth` dan yil qismi (`birth_year`), `date_of_birth` dan 2026-yilgacha bo'lgan yillar farqi (`approx_age`). Shart(lar): `date_of_birth` qiymati `'2000-01-01'` dan katta yoki teng. Natijani `date_of_birth` bo'yicha kamayish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "explanation": "`EXTRACT(YEAR FROM date_of_birth)` orqali yilni ajrating.",
    "titleEn": "passengers born year and age (2026 - YEAR)",
    "titleRu": "пассажиры рожден год и возраст (2026 - YEAR)",
    "taskEn": "From `passenger`, output: `first_name`, `last_name`, year of `date_of_birth` (`birth_year`), approximate years up to 2026 (from `date_of_birth`) (`approx_age`). Filter conditions: `date_of_birth` is greater than or equal to `'2000-01-01'`. Sort results by `date_of_birth` (descending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `passenger`",
    "taskRu": "Из `passenger` выведите: `first_name`, `last_name`, год из `date_of_birth` (`birth_year`), число лет к 2026 году (по `date_of_birth`) (`approx_age`). Условия отбора: `date_of_birth` больше или равно `'2000-01-01'`. Отсортируйте результат по `date_of_birth` (по убыванию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `passenger`",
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
    "taskUz": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` dan oy raqami (`dep_month`), `status`. Shart(lar): `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-01'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` dan oy raqami (`dep_month`), `status`. Shart(lar): `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-01'` dan kichik. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "1-chorak `< DATE '2025-04-01'` bilan yakunlanadi.",
    "titleEn": "2025 1-Chorakda (Q1) scheduled flights",
    "titleRu": "2025 г. 1-Chorakda (Q1) запланированных рейсы",
    "taskEn": "From `flight`, output: `flight_no`, month number of `scheduled_departure` (`dep_month`), `status`. Filter conditions: `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-04-01'`. Sort results by `scheduled_departure` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Из `flight` выведите: `flight_no`, номер месяца из `scheduled_departure` (`dep_month`), `status`. Условия отбора: `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-04-01'`. Отсортируйте результат по `scheduled_departure` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `flight`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`, `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `delivery_date` qiymati `'2010-01-01'` dan katta yoki teng; `delivery_date` qiymati `'2014-01-01'` dan kichik. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2010-01-01' AND delivery_date < DATE '2014-01-01' ORDER BY delivery_date",
    "hint": "`DATE '2026-01-01' - delivery_date` yozing.",
    "tags": [
      "DATE_MATH",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2010-01-01' AND delivery_date < DATE '2014-01-01' ORDER BY delivery_date"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`, `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `delivery_date` qiymati `'2010-01-01'` dan katta yoki teng; `delivery_date` qiymati `'2014-01-01'` dan kichik. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`DATE '2026-01-01' - delivery_date` yozing.",
    "titleEn": "2010–2013 year Olingan aircraft service period",
    "titleRu": "2010–2013 год Olingan самолёты обслуживание срок",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `delivery_date`, days from `delivery_date` up to `2026-01-01` (`days_in_service`). Filter conditions: `delivery_date` is greater than or equal to `'2010-01-01'`; `delivery_date` is less than `'2014-01-01'`. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `delivery_date`, количество дней от `delivery_date` до `2026-01-01` (`days_in_service`). Условия отбора: `delivery_date` больше или равно `'2010-01-01'`; `delivery_date` меньше `'2014-01-01'`. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `destination_code`, `distance_km`, `base_fare`. Shart(lar): `origin_code` qiymati 'DXB' ga teng; `distance_km` qiymati 3000 dan 6000 gacha. Natijani `distance_km` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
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
    "task": "`route` jadval(lar)idan quyidagi ustunlarni chiqaring: `destination_code`, `distance_km`, `base_fare`. Shart(lar): `origin_code` qiymati 'DXB' ga teng; `distance_km` qiymati 3000 dan 6000 gacha. Natijani `distance_km` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `route`",
    "explanation": "`WHERE origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000`.",
    "titleEn": "Dubay (DXB) hub routes distance order",
    "titleRu": "Dubay (DXB) хаб маршруты дистанция порядок",
    "taskEn": "From `route`, output: `destination_code`, `distance_km`, `base_fare`. Filter conditions: `origin_code` equals 'DXB'; `distance_km` is from 3000 to 6000 inclusive. Sort results by `distance_km` (ascending).\n\n📋 **Source Table(s):** `route`",
    "taskRu": "Из `route` выведите: `destination_code`, `distance_km`, `base_fare`. Условия отбора: `origin_code` равно 'DXB'; `distance_km` в диапазоне от 3000 до 6000 включительно. Отсортируйте результат по `distance_km` (по возрастанию).\n\n📋 **Исходные таблицы:** `route`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date`, `hire_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_employed`). Shart(lar): `hire_date` oyi `4` ga teng. Natijani `hire_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `hire_date`, `hire_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_employed`). Shart(lar): `hire_date` oyi `4` ga teng. Natijani `hire_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`EXTRACT(MONTH FROM hire_date) = 4`.",
    "titleEn": "employees days and month by born days / Yollanish days",
    "titleRu": "сотрудники дни и месяц по рожден дни / Yollanish дни",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `hire_date`, days from `hire_date` up to `2026-01-01` (`days_employed`). Filter conditions: month of `hire_date` equals 4. Sort results by `hire_date` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `hire_date`, количество дней от `hire_date` до `2026-01-01` (`days_employed`). Условия отбора: месяц `hire_date` равен 4. Отсортируйте результат по `hire_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `delivery_date` qiymati `'2015-01-01'` dan katta yoki teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `delivery_date` qiymati `'2015-01-01'` dan katta yoki teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Mock Q1 strukturasidan foydalaning, faqat chegara `2015-01-01`.",
    "titleEn": "Mock Q1 Prep #1: 2015+ aircraft (year + days)",
    "titleRu": "Mock Q1 Подготовка #1: 2015+ самолёты (год + дни)",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, year of `delivery_date` (`delivery_year`), days from `delivery_date` up to `2026-01-01` (`days_in_service`). Filter conditions: `delivery_date` is greater than or equal to `'2015-01-01'`. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, год из `delivery_date` (`delivery_year`), количество дней от `delivery_date` до `2026-01-01` (`days_in_service`). Условия отбора: `delivery_date` больше или равно `'2015-01-01'`. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `home_base`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `delivery_date` qiymati `'2019-01-01'` dan katta yoki teng; `status` qiymati 'ACTIVE' ga teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, home_base, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2019-01-01' AND status = 'ACTIVE' ORDER BY delivery_date",
    "hint": "Sana sharti yoniga `AND status = 'ACTIVE'` qo'shing.",
    "tags": [
      "MOCK_Q1_DRILL",
      "ACTIVE"
    ],
    "solutions": [
      "SELECT registration, home_base, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2019-01-01' AND status = 'ACTIVE' ORDER BY delivery_date"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `home_base`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `delivery_date` qiymati `'2019-01-01'` dan katta yoki teng; `status` qiymati 'ACTIVE' ga teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Sana sharti yoniga `AND status = 'ACTIVE'` qo'shing.",
    "titleEn": "Mock Q1 Prep #2: 2019+ aircraft (ACTIVE only)",
    "titleRu": "Mock Q1 Подготовка #2: 2019+ самолёты (ACTIVE only)",
    "taskEn": "From `aircraft`, output: `registration`, `home_base`, `delivery_date`, year of `delivery_date` (`delivery_year`), days from `delivery_date` up to `2026-01-01` (`days_in_service`). Filter conditions: `delivery_date` is greater than or equal to `'2019-01-01'`; `status` equals 'ACTIVE'. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `home_base`, `delivery_date`, год из `delivery_date` (`delivery_year`), количество дней от `delivery_date` до `2026-01-01` (`days_in_service`). Условия отбора: `delivery_date` больше или равно `'2019-01-01'`; `status` равно 'ACTIVE'. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2020-01-01` sanasigacha o'tgan kunlar soni (`days_by_2020`). Shart(lar): `delivery_date` qiymati `'2015-01-01'` dan kichik. Natijani `days_by_2020` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2020-01-01' - delivery_date AS days_by_2020 FROM aircraft WHERE delivery_date < DATE '2015-01-01' ORDER BY days_by_2020 DESC",
    "hint": "`DATE '2020-01-01' - delivery_date` ayirmasini oling.",
    "tags": [
      "MOCK_Q1_DRILL",
      "DATE_MATH"
    ],
    "solutions": [
      "SELECT registration, type_code, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2020-01-01' - delivery_date AS days_by_2020 FROM aircraft WHERE delivery_date < DATE '2015-01-01' ORDER BY days_by_2020 DESC"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2020-01-01` sanasigacha o'tgan kunlar soni (`days_by_2020`). Shart(lar): `delivery_date` qiymati `'2015-01-01'` dan kichik. Natijani `days_by_2020` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`DATE '2020-01-01' - delivery_date` ayirmasini oling.",
    "titleEn": "Mock Q1 Prep #3: 2020-01-01 status days in service",
    "titleRu": "Mock Q1 Подготовка #3: 2020-01-01 статус дни в эксплуатации",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `delivery_date`, year of `delivery_date` (`delivery_year`), days from `delivery_date` up to `2020-01-01` (`days_by_2020`). Filter conditions: `delivery_date` is less than `'2015-01-01'`. Sort results by `days_by_2020` (descending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `delivery_date`, год из `delivery_date` (`delivery_year`), количество дней от `delivery_date` до `2020-01-01` (`days_by_2020`). Условия отбора: `delivery_date` меньше `'2015-01-01'`. Отсортируйте результат по `days_by_2020` (по убыванию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `base_airport`, `hire_date`, `hire_date` dan yil qismi (`hire_year`), `hire_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `hire_date` qiymati `'2018-01-01'` dan katta yoki teng. Natijani `hire_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, job_title, base_airport, hire_date, EXTRACT(YEAR FROM hire_date) AS hire_year, DATE '2026-01-01' - hire_date AS days_in_service FROM employee WHERE hire_date >= DATE '2018-01-01' ORDER BY hire_date ASC",
    "hint": "`employee` jadvalida `EXTRACT(YEAR FROM hire_date)` va `DATE '2026-01-01' - hire_date` ishlating.",
    "tags": [
      "MOCK_Q1_DRILL",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title, base_airport, hire_date, EXTRACT(YEAR FROM hire_date) AS hire_year, DATE '2026-01-01' - hire_date AS days_in_service FROM employee WHERE hire_date >= DATE '2018-01-01' ORDER BY hire_date ASC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `base_airport`, `hire_date`, `hire_date` dan yil qismi (`hire_year`), `hire_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `hire_date` qiymati `'2018-01-01'` dan katta yoki teng. Natijani `hire_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`employee` jadvalida `EXTRACT(YEAR FROM hire_date)` va `DATE '2026-01-01' - hire_date` ishlating.",
    "titleEn": "Mock Q1 Prep #4: employees tenure days and year (2018+)",
    "titleRu": "Mock Q1 Подготовка #4: сотрудники стаж дни и год (2018+)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `job_title`, `base_airport`, `hire_date`, year of `hire_date` (`hire_year`), days from `hire_date` up to `2026-01-01` (`days_in_service`). Filter conditions: `hire_date` is greater than or equal to `'2018-01-01'`. Sort results by `hire_date` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `job_title`, `base_airport`, `hire_date`, год из `hire_date` (`hire_year`), количество дней от `hire_date` до `2026-01-01` (`days_in_service`). Условия отбора: `hire_date` больше или равно `'2018-01-01'`. Отсортируйте результат по `hire_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date`, `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`), hisoblangan qiymat (1 xonagacha yaxlitlab) (`years_in_service`). Shart(lar): `delivery_date` qiymati `'2018-01-01'` dan katta yoki teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, delivery_date, DATE '2026-01-01' - delivery_date AS days_in_service, ROUND((DATE '2026-01-01' - delivery_date) / 365.25, 1) AS years_in_service FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date",
    "hint": "Kunlar sonini `365.25` ga bo'lib `ROUND(..., 1)` bilan yaxlitlang.",
    "tags": [
      "MOCK_Q1_DRILL",
      "ROUND"
    ],
    "solutions": [
      "SELECT registration, delivery_date, DATE '2026-01-01' - delivery_date AS days_in_service, ROUND((DATE '2026-01-01' - delivery_date) / 365.25, 1) AS years_in_service FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date`, `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`), hisoblangan qiymat (1 xonagacha yaxlitlab) (`years_in_service`). Shart(lar): `delivery_date` qiymati `'2018-01-01'` dan katta yoki teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Kunlar sonini `365.25` ga bo'lib `ROUND(..., 1)` bilan yaxlitlang.",
    "titleEn": "Mock Q1 Prep #5: Taxminiy service year (ROUND / 365.25)",
    "titleRu": "Mock Q1 Подготовка #5: Taxminiy обслуживание год (ROUND / 365.25)",
    "taskEn": "From `aircraft`, output: `registration`, `delivery_date`, days from `delivery_date` up to `2026-01-01` (`days_in_service`), computed value (rounded to 1 decimal) (`years_in_service`). Filter conditions: `delivery_date` is greater than or equal to `'2018-01-01'`. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `delivery_date`, количество дней от `delivery_date` до `2026-01-01` (`days_in_service`), вычисляемое значение (округлено до 1 знака) (`years_in_service`). Условия отбора: `delivery_date` больше или равно `'2018-01-01'`. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `home_base`, `status`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `home_base` ('LHR', 'LGW') lardan biri; `delivery_date` qiymati `'2016-01-01'` dan katta yoki teng. Natijani `home_base` bo'yicha o'sish, teng bo'lsa `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `home_base`, `status`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `home_base` ('LHR', 'LGW') lardan biri; `delivery_date` qiymati `'2016-01-01'` dan katta yoki teng. Natijani `home_base` bo'yicha o'sish, teng bo'lsa `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Ko'p darajali saralash: `ORDER BY home_base, delivery_date`.",
    "titleEn": "Mock Q1 Prep #6: LHR and LGW base aircraft",
    "titleRu": "Mock Q1 Подготовка #6: LHR и LGW база самолёты",
    "taskEn": "From `aircraft`, output: `registration`, `home_base`, `status`, `delivery_date`, year of `delivery_date` (`delivery_year`), days from `delivery_date` up to `2026-01-01` (`days_in_service`). Filter conditions: `home_base` is one of ('LHR', 'LGW'); `delivery_date` is greater than or equal to `'2016-01-01'`. Sort results by `home_base` (ascending), then `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `home_base`, `status`, `delivery_date`, год из `delivery_date` (`delivery_year`), количество дней от `delivery_date` до `2026-01-01` (`days_in_service`). Условия отбора: `home_base` входит в ('LHR', 'LGW'); `delivery_date` больше или равно `'2016-01-01'`. Отсортируйте результат по `home_base` (по возрастанию), затем по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `status` qiymati 'ACTIVE' ga teng emas. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE status <> 'ACTIVE' ORDER BY delivery_date",
    "hint": "`WHERE status <> 'ACTIVE'` (yoki `!= 'ACTIVE'`) ishlating.",
    "tags": [
      "MOCK_Q1_DRILL",
      "NOT_EQUAL"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE status <> 'ACTIVE' ORDER BY delivery_date"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `status` qiymati 'ACTIVE' ga teng emas. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`WHERE status <> 'ACTIVE'` (yoki `!= 'ACTIVE'`) ishlating.",
    "titleEn": "Mock Q1 Prep #7: STORED and MAINTENANCE aircraft",
    "titleRu": "Mock Q1 Подготовка #7: STORED и MAINTENANCE самолёты",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, year of `delivery_date` (`delivery_year`), days from `delivery_date` up to `2026-01-01` (`days_in_service`). Filter conditions: `status` is not equal to 'ACTIVE'. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, год из `delivery_date` (`delivery_year`), количество дней от `delivery_date` до `2026-01-01` (`days_in_service`). Условия отбора: `status` не равно 'ACTIVE'. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date`, `delivery_date` dan oy raqami (`del_month`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `delivery_date` oyi (6, 7, 8) lardan biri bo'lgan. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `delivery_date`, `delivery_date` dan oy raqami (`del_month`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `delivery_date` oyi (6, 7, 8) lardan biri bo'lgan. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8)` shartini yozing.",
    "titleEn": "Mock Q1 Prep #8: write month delivered aircraft",
    "titleRu": "Mock Q1 Подготовка #8: написать месяц доставлен самолёты",
    "taskEn": "From `aircraft`, output: `registration`, `delivery_date`, month number of `delivery_date` (`del_month`), days from `delivery_date` up to `2026-01-01` (`days_in_service`). Filter conditions: month of `delivery_date` is one of (6, 7, 8). Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `delivery_date`, номер месяца из `delivery_date` (`del_month`), количество дней от `delivery_date` до `2026-01-01` (`days_in_service`). Условия отбора: месяц `delivery_date` входит в (6, 7, 8). Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `aircraft_id`, `event_date`, `event_date` dan yil qismi (`ev_year`), `event_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_since_check`). Shart(lar): `event_type` qiymati 'C-CHECK' ga teng; `event_date` qiymati `'2025-08-01'` dan katta yoki teng. Natijani `event_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, aircraft_id, event_date, EXTRACT(YEAR FROM event_date) AS ev_year, DATE '2026-01-01' - event_date AS days_since_check FROM maintenance_event WHERE event_type = 'C-CHECK' AND event_date >= DATE '2025-08-01' ORDER BY event_date",
    "hint": "`maintenance_event` da `event_type = 'C-CHECK'` va sana ayirmasini yozing.",
    "tags": [
      "MOCK_Q1_DRILL",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, aircraft_id, event_date, EXTRACT(YEAR FROM event_date) AS ev_year, DATE '2026-01-01' - event_date AS days_since_check FROM maintenance_event WHERE event_type = 'C-CHECK' AND event_date >= DATE '2025-08-01' ORDER BY event_date"
    ],
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `aircraft_id`, `event_date`, `event_date` dan yil qismi (`ev_year`), `event_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_since_check`). Shart(lar): `event_type` qiymati 'C-CHECK' ga teng; `event_date` qiymati `'2025-08-01'` dan katta yoki teng. Natijani `event_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`maintenance_event` da `event_type = 'C-CHECK'` va sana ayirmasini yozing.",
    "titleEn": "Mock Q1 Prep #9: annual Rejali C-CHECK events and days",
    "titleRu": "Mock Q1 Подготовка #9: годовой Rejali C-CHECK события и дни",
    "taskEn": "From `maintenance_event`, output: `event_id`, `aircraft_id`, `event_date`, year of `event_date` (`ev_year`), days from `event_date` up to `2026-01-01` (`days_since_check`). Filter conditions: `event_type` equals 'C-CHECK'; `event_date` is greater than or equal to `'2025-08-01'`. Sort results by `event_date` (ascending).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, `aircraft_id`, `event_date`, год из `event_date` (`ev_year`), количество дней от `event_date` до `2026-01-01` (`days_since_check`). Условия отбора: `event_type` равно 'C-CHECK'; `event_date` больше или равно `'2025-08-01'`. Отсортируйте результат по `event_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `maintenance_event`",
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
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `delivery_date` qiymati `'2018-01-01'` dan katta yoki teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date",
    "hint": "Mock Q1 ning barcha 7 ta ustuni va `WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date`!",
    "tags": [
      "MOCK_Q1_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service FROM aircraft WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `2026-01-01` sanasigacha o'tgan kunlar soni (`days_in_service`). Shart(lar): `delivery_date` qiymati `'2018-01-01'` dan katta yoki teng. Natijani `delivery_date` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "Mock Q1 ning barcha 7 ta ustuni va `WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date`!",
    "titleEn": "Mock Q1 final Boss #10: official Mock Q1 Rehearsal",
    "titleRu": "Mock Q1 итоговый Boss #10: официальный Mock Q1 Rehearsal",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, year of `delivery_date` (`delivery_year`), days from `delivery_date` up to `2026-01-01` (`days_in_service`). Filter conditions: `delivery_date` is greater than or equal to `'2018-01-01'`. Sort results by `delivery_date` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, год из `delivery_date` (`delivery_year`), количество дней от `delivery_date` до `2026-01-01` (`days_in_service`). Условия отбора: `delivery_date` больше или равно `'2018-01-01'`. Отсортируйте результат по `delivery_date` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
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
