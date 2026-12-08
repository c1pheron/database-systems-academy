/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 1 (1–50)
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
    "explanation": "`SELECT registration, type_code, status FROM aircraft` buyrug'ini yozing."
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
    "explanation": "`WHERE status = 'ACTIVE'` shartidan foydalaning."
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
    "explanation": "`WHERE home_base = 'TAS'` deb filtrlang."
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
    "explanation": "PostgreSQL da sana solishtirish uchun `DATE '2018-01-01'` formatidan foydalaning."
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
    "explanation": "`ORDER BY delivery_date` (yoki `ORDER BY delivery_date ASC`) yozing."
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
    "explanation": "`ORDER BY delivery_date DESC LIMIT 5` ishlating."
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
    "explanation": "`SELECT DISTINCT home_base` va `WHERE home_base IS NOT NULL` qo'llang."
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
    "explanation": "`WHERE range_km > 10000 ORDER BY range_km DESC` yozing."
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
    "explanation": "`WHERE opened_year < 1940 ORDER BY opened_year`."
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
    "explanation": "Boolean ustun uchun `is_international = FALSE` yozing."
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
    "explanation": "`BETWEEN DATE '2015-01-01' AND DATE '2019-12-31'` ishlating."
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
    "explanation": "`seats_economy + seats_business AS total_seats` hisoblangan ustun yarating."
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
    "explanation": "Ikkita shartni `AND` bilan bog'lang."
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
    "explanation": "`WHERE event_type = 'AOG' AND cost > 55000` yozing."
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
    "explanation": "`WHERE region = 'Europe' ORDER BY country_name`."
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
    "explanation": "`EXTRACT(YEAR FROM delivery_date) AS delivery_year` funksiyasini ishlating."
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
    "explanation": "Yil va oy uchun alohida `EXTRACT(YEAR FROM ...)` va `EXTRACT(MONTH FROM ...)` yozing."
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
    "explanation": "`WHERE EXTRACT(YEAR FROM delivery_date) = 2018` deb filtrlang."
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
    "explanation": "`WHERE job_title = 'CAPTAIN'` va `EXTRACT(YEAR FROM hire_date)`."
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
    "explanation": "`EXTRACT(MONTH FROM event_date) = 3` shartini bering."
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
    "explanation": "`DATE '2026-01-01' - delivery_date AS days_in_service` ko'rinishida ayiring."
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
    "explanation": "`DATE '2026-01-01' - hire_date` sanadan sanani ayirish orqali kunlar sonini beradi."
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
    "explanation": "Mock Q1 formulalarini `WHERE type_code IN ('A359', 'B788')` bilan birlashtiring."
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
    "explanation": "`2026 - opened_year AS airport_age` yozing."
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
    "explanation": "`>= DATE '2025-01-01' AND scheduled_departure < DATE '2025-01-05'` shartini yozing."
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
    "explanation": "`EXTRACT(YEAR FROM applied_date)` va `EXTRACT(DAY FROM applied_date)` ishlating."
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
    "explanation": "`ROUND(100.0 * base_fare / distance_km, 2)` yozing."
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
    "explanation": "`DATE '2025-12-31' - event_date` orqali kunlar ayirmasini toping."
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
    "explanation": "`WHERE hire_date < DATE '2016-01-01' AND salary >= 70000`."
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
    "explanation": "`WHERE status = 'CANCELLED'` va `EXTRACT(MONTH FROM scheduled_departure)`."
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
    "explanation": "`WHERE latitude < 30 ORDER BY latitude ASC`."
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
    "explanation": "`WHERE fare_class = 'BUSINESS' AND price > 1000 ORDER BY price DESC`."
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
    "explanation": "`ROUND(base_fare * 1.10, 2) AS projected_fare` ishlating."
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
    "explanation": "`high_salary - low_salary AS band_width` yozing."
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
    "explanation": "Dekabr oyi uchun `>= DATE '2024-12-01'` va `< DATE '2025-01-01'` oralig'ini bering."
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
    "explanation": "`EXTRACT(YEAR FROM date_of_birth)` orqali yilni ajrating."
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
    "explanation": "1-chorak `< DATE '2025-04-01'` bilan yakunlanadi."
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
    "explanation": "`DATE '2026-01-01' - delivery_date` yozing."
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
    "explanation": "`WHERE origin_code = 'DXB' AND distance_km BETWEEN 3000 AND 6000`."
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
    "explanation": "`EXTRACT(MONTH FROM hire_date) = 4`."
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
    "explanation": "Mock Q1 strukturasidan foydalaning, faqat chegara `2015-01-01`."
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
    "explanation": "Sana sharti yoniga `AND status = 'ACTIVE'` qo'shing."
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
    "explanation": "`DATE '2020-01-01' - delivery_date` ayirmasini oling."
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
    "explanation": "`employee` jadvalida `EXTRACT(YEAR FROM hire_date)` va `DATE '2026-01-01' - hire_date` ishlating."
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
    "explanation": "Kunlar sonini `365.25` ga bo'lib `ROUND(..., 1)` bilan yaxlitlang."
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
    "explanation": "Ko'p darajali saralash: `ORDER BY home_base, delivery_date`."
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
    "explanation": "`WHERE status <> 'ACTIVE'` (yoki `!= 'ACTIVE'`) ishlating."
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
    "explanation": "`EXTRACT(MONTH FROM delivery_date) IN (6, 7, 8)` shartini yozing."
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
    "explanation": "`maintenance_event` da `event_type = 'C-CHECK'` va sana ayirmasini yozing."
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
    "explanation": "Mock Q1 ning barcha 7 ta ustuni va `WHERE delivery_date >= DATE '2018-01-01' ORDER BY delivery_date`!"
  }
];
  root.QUESTIONS_S1 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
