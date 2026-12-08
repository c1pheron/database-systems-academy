/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 2 (51–100)
 */
(function (root) {
  const list = [
  {
    "id": 51,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "IN Operatori: Uchta Lavozimdagilar",
    "story": "Mock Q2 ga kirish: `OR` zanjiri o'rniga toza `IN` ro'yxatidan foydalanamiz.",
    "taskUz": "Lavozimi `'ANALYST'`, `'CABIN CREW'` yoki `'DISPATCHER'` bo'lgan xodimlarning `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, job_title, salary FROM employee WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')",
    "hint": "`WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')`.",
    "tags": [
      "IN",
      "EMPLOYEE",
      "MOCK_Q2"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title, salary FROM employee WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')"
    ],
    "task": "Lavozimi `'ANALYST'`, `'CABIN CREW'` yoki `'DISPATCHER'` bo'lgan xodimlarning `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring.",
    "explanation": "`WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')`."
  },
  {
    "id": 52,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "NOT IN: Rahbarlar va Uchuvchilardan Tashqari Xodimlar",
    "story": "Operatsion xodimlar ro'yxati uchun `CEO`, `DIRECTOR`, `MANAGER` larni chiqarib tashlaymiz.",
    "taskUz": "`job_title NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` bo'lgan xodimlarning `last_name`, `job_title`, `salary` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary FROM employee WHERE job_title NOT IN ('CEO', 'DIRECTOR', 'MANAGER') ORDER BY salary DESC",
    "hint": "`NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` ishlating.",
    "tags": [
      "NOT_IN",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary FROM employee WHERE job_title NOT IN ('CEO', 'DIRECTOR', 'MANAGER') ORDER BY salary DESC"
    ],
    "task": "`job_title NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` bo'lgan xodimlarning `last_name`, `job_title`, `salary` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` ishlating."
  },
  {
    "id": 53,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "LIKE: Familiyasi 'K' Harfi Bilan Boshlanuvchilar",
    "story": "Familiyasining bosh harfi bo'yicha qidiruv (`'K%'`).",
    "taskUz": "`last_name LIKE 'K%'` shartiga mos xodimlarning `first_name`, `last_name`, `job_title` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, job_title FROM employee WHERE last_name LIKE 'K%' ORDER BY last_name",
    "hint": "`LIKE 'K%'` shablonini yozing.",
    "tags": [
      "LIKE",
      "PATTERN",
      "W4"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title FROM employee WHERE last_name LIKE 'K%' ORDER BY last_name"
    ],
    "task": "`last_name LIKE 'K%'` shartiga mos xodimlarning `first_name`, `last_name`, `job_title` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "`LIKE 'K%'` shablonini yozing."
  },
  {
    "id": 54,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Katta-Kichik Harf Farqsiz Qidiruv: LOWER(last_name) LIKE '%a%'",
    "story": "PostgreSQL da `LIKE` katta-kichik harfga sezgir (case-sensitive). `LOWER()` bilan barqaror qidiramiz.",
    "taskUz": "Familiyasida `'a'` harfi (katta yoki kichik) bor barcha `ENGINEER` xodimlarning `first_name`, `last_name`, `salary` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, salary FROM employee WHERE job_title = 'ENGINEER' AND LOWER(last_name) LIKE '%a%'",
    "hint": "`LOWER(last_name) LIKE '%a%'` yozing.",
    "tags": [
      "LOWER",
      "LIKE",
      "MOCK_Q2"
    ],
    "solutions": [
      "SELECT first_name, last_name, salary FROM employee WHERE job_title = 'ENGINEER' AND LOWER(last_name) LIKE '%a%'"
    ],
    "task": "Familiyasida `'a'` harfi (katta yoki kichik) bor barcha `ENGINEER` xodimlarning `first_name`, `last_name`, `salary` ustunlarini chiqaring.",
    "explanation": "`LOWER(last_name) LIKE '%a%'` yozing."
  },
  {
    "id": 55,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "ILIKE Operatori Bilan Qidiruv (Aeroportlar)",
    "story": "PostgreSQL ning maxsus `ILIKE` operatori katta-kichik harfni e'tiborsiz qoldiradi.",
    "taskUz": "`airport` jadvalidan nomida `'international'` so'zi qatnashgan aeroportlarning `airport_code`, `airport_name`, `city` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT airport_code, airport_name, city FROM airport WHERE airport_name ILIKE '%international%'",
    "hint": "`WHERE airport_name ILIKE '%international%'`.",
    "tags": [
      "ILIKE",
      "AIRPORT",
      "W4"
    ],
    "solutions": [
      "SELECT airport_code, airport_name, city FROM airport WHERE airport_name ILIKE '%international%'"
    ],
    "task": "`airport` jadvalidan nomida `'international'` so'zi qatnashgan aeroportlarning `airport_code`, `airport_name`, `city` ustunlarini chiqaring.",
    "explanation": "`WHERE airport_name ILIKE '%international%'`."
  },
  {
    "id": 56,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Ro'yxatga Olish Belgisi Shablon Qidiruvi (LIKE 'G-SKB_')",
    "story": "Har bir bitta belgi o'rnini `_` (pastki chiziq) egallaydi.",
    "taskUz": "`registration LIKE 'G-SKB_'` shartiga mos samolyotlarning `registration`, `type_code`, `home_base` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, type_code, home_base FROM aircraft WHERE registration LIKE 'G-SKB_' ORDER BY registration",
    "hint": "`'G-SKB_'` oxirida bitta ixtiyoriy belgini bildiradi.",
    "tags": [
      "LIKE",
      "UNDERSCORE",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, type_code, home_base FROM aircraft WHERE registration LIKE 'G-SKB_' ORDER BY registration"
    ],
    "task": "`registration LIKE 'G-SKB_'` shartiga mos samolyotlarning `registration`, `type_code`, `home_base` ustunlarini chiqaring.",
    "explanation": "`'G-SKB_'` oxirida bitta ixtiyoriy belgini bildiradi."
  },
  {
    "id": 57,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mantiqiy Ustuvorlik Tuzog'i: AND vs OR Qavslari",
    "story": "`AND` har doim `OR` dan oldin bajariladi! Agar qavs qo'yilmasa, maosh sharti faqat ikkinchi harfga ta'sir qilib qoladi.",
    "taskUz": "`salary > 30000` bo'lgan va familiyasida `'a'` YOKI `'d'` harfi qatnashgan barcha xodimlarning `first_name`, `last_name`, `salary` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, salary FROM employee WHERE salary > 30000 AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') ORDER BY last_name",
    "hint": "`OR` shartlarini albatta `(...)` qavslar ichiga oling!",
    "tags": [
      "PRECEDENCE",
      "AND_OR",
      "MOCK_Q2"
    ],
    "solutions": [
      "SELECT first_name, last_name, salary FROM employee WHERE salary > 30000 AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') ORDER BY last_name"
    ],
    "task": "`salary > 30000` bo'lgan va familiyasida `'a'` YOKI `'d'` harfi qatnashgan barcha xodimlarning `first_name`, `last_name`, `salary` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "`OR` shartlarini albatta `(...)` qavslar ichiga oling!"
  },
  {
    "id": 58,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Familiyasi '-ov' yoki '-ova' Bilan Tugaydigan Xodimlar",
    "story": "Familiya oxiridagi qo'shimchalar bo'yicha xodimlarni topamiz.",
    "taskUz": "`LOWER(last_name) LIKE '%ov' OR LOWER(last_name) LIKE '%ova'` shartiga mos xodimlarning `first_name`, `last_name`, `base_airport` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, base_airport FROM employee WHERE LOWER(last_name) LIKE '%ov' OR LOWER(last_name) LIKE '%ova'",
    "hint": "Ikkita `LIKE` shartini `OR` bilan yozing.",
    "tags": [
      "LIKE",
      "OR",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT first_name, last_name, base_airport FROM employee WHERE LOWER(last_name) LIKE '%ov' OR LOWER(last_name) LIKE '%ova'"
    ],
    "task": "`LOWER(last_name) LIKE '%ov' OR LOWER(last_name) LIKE '%ova'` shartiga mos xodimlarning `first_name`, `last_name`, `base_airport` ustunlarini chiqaring.",
    "explanation": "Ikkita `LIKE` shartini `OR` bilan yozing."
  },
  {
    "id": 59,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "IN va LIKE Birgalikda (Boeing va Airbus Modellar)",
    "story": "`'A3%'` yoki `'B7%'` turlaridan faqat `200` yoki `300` seriyalarini topamiz.",
    "taskUz": "`aircraft_type` dan `manufacturer IN ('Airbus', 'Boeing')` va `model LIKE '%-200'` yoki `model LIKE '%-300'` bo'lganlarning `type_code`, `manufacturer`, `model` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT type_code, manufacturer, model FROM aircraft_type WHERE manufacturer IN ('Airbus', 'Boeing') AND (model LIKE '%-200' OR model LIKE '%-300') ORDER BY type_code",
    "hint": "`(model LIKE '%-200' OR model LIKE '%-300')` qavslarini unutmang.",
    "tags": [
      "IN",
      "LIKE",
      "PRECEDENCE"
    ],
    "solutions": [
      "SELECT type_code, manufacturer, model FROM aircraft_type WHERE manufacturer IN ('Airbus', 'Boeing') AND (model LIKE '%-200' OR model LIKE '%-300') ORDER BY type_code"
    ],
    "task": "`aircraft_type` dan `manufacturer IN ('Airbus', 'Boeing')` va `model LIKE '%-200'` yoki `model LIKE '%-300'` bo'lganlarning `type_code`, `manufacturer`, `model` ustunlarini chiqaring.",
    "explanation": "`(model LIKE '%-200' OR model LIKE '%-300')` qavslarini unutmang."
  },
  {
    "id": 60,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Kichik Harfga O'tkazish: LOWER(job_title)",
    "story": "Bazadagi katta harfli `job_title` larni hisobot uchun kichik harfga aylantiramiz.",
    "taskUz": "`base_airport = 'TAS'` xodimlarining `last_name` va `LOWER(job_title) AS job_lower` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, LOWER(job_title) AS job_lower FROM employee WHERE base_airport = 'TAS' ORDER BY last_name",
    "hint": "`LOWER(job_title) AS job_lower` ishlating.",
    "tags": [
      "LOWER",
      "STRING",
      "W4"
    ],
    "solutions": [
      "SELECT last_name, LOWER(job_title) AS job_lower FROM employee WHERE base_airport = 'TAS' ORDER BY last_name"
    ],
    "task": "`base_airport = 'TAS'` xodimlarining `last_name` va `LOWER(job_title) AS job_lower` ustunlarini chiqaring.",
    "explanation": "`LOWER(job_title) AS job_lower` ishlating."
  },
  {
    "id": 61,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Katta Harfga O'tkazish: UPPER(last_name)",
    "story": "Pasport formatida familiyani to'liq bosh harflarda ko'rsatish talab etiladi.",
    "taskUz": "`job_title = 'MANAGER'` bo'lganlarning `UPPER(last_name) AS upper_surname` va `first_name` ustunlarini `upper_surname` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) AS upper_surname, first_name FROM employee WHERE job_title = 'MANAGER' ORDER BY upper_surname",
    "hint": "`UPPER(last_name)` funksiyasidan foydalaning.",
    "tags": [
      "UPPER",
      "STRING",
      "W4"
    ],
    "solutions": [
      "SELECT UPPER(last_name) AS upper_surname, first_name FROM employee WHERE job_title = 'MANAGER' ORDER BY upper_surname"
    ],
    "task": "`job_title = 'MANAGER'` bo'lganlarning `UPPER(last_name) AS upper_surname` va `first_name` ustunlarini `upper_surname` bo'yicha chiqaring.",
    "explanation": "`UPPER(last_name)` funksiyasidan foydalaning."
  },
  {
    "id": 62,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Belgilar Soni: LENGTH(last_name)",
    "story": "Familiyadagi harflar sonini hisoblab, eng uzun familiyalarni topamiz.",
    "taskUz": "Barcha `CABIN CREW` xodimlarining `last_name`, `LENGTH(last_name) AS name_len` ustunlarini `name_len DESC, last_name` bo'yicha saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, LENGTH(last_name) AS name_len FROM employee WHERE job_title = 'CABIN CREW' ORDER BY name_len DESC, last_name",
    "hint": "`LENGTH(last_name)` va ikki darajali saralash ishlating.",
    "tags": [
      "LENGTH",
      "ORDER_BY",
      "MOCK_Q2"
    ],
    "solutions": [
      "SELECT last_name, LENGTH(last_name) AS name_len FROM employee WHERE job_title = 'CABIN CREW' ORDER BY name_len DESC, last_name"
    ],
    "task": "Barcha `CABIN CREW` xodimlarining `last_name`, `LENGTH(last_name) AS name_len` ustunlarini `name_len DESC, last_name` bo'yicha saralab chiqaring.",
    "explanation": "`LENGTH(last_name)` va ikki darajali saralash ishlating."
  },
  {
    "id": 63,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Birinchi Harfni Olish: LEFT(first_name, 1)",
    "story": "Bosh harf (initsial) yaratish uchun satr boshidan 1 ta belgi kesib olamiz.",
    "taskUz": "`job_title = 'CAPTAIN'` larning `LEFT(first_name, 1) AS initial`, `last_name` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT LEFT(first_name, 1) AS initial, last_name FROM employee WHERE job_title = 'CAPTAIN' ORDER BY last_name",
    "hint": "`LEFT(first_name, 1)` chapdan 1 ta belgi oladi.",
    "tags": [
      "LEFT",
      "STRING",
      "W4"
    ],
    "solutions": [
      "SELECT LEFT(first_name, 1) AS initial, last_name FROM employee WHERE job_title = 'CAPTAIN' ORDER BY last_name"
    ],
    "task": "`job_title = 'CAPTAIN'` larning `LEFT(first_name, 1) AS initial`, `last_name` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "`LEFT(first_name, 1)` chapdan 1 ta belgi oladi."
  },
  {
    "id": 64,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Oxirgi Belgilarni Olish: RIGHT(registration, 2)",
    "story": "Samolyot registratsiyasining oxirgi 2 ta harfini (`AA`, `AB`, `EB`) ajratib olamiz.",
    "taskUz": "`home_base = 'MAN'` samolyotlarining `registration` va `RIGHT(registration, 2) AS tail_suffix` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, RIGHT(registration, 2) AS tail_suffix FROM aircraft WHERE home_base = 'MAN' ORDER BY registration",
    "hint": "`RIGHT(registration, 2)` o'ngdan 2 ta belgi oladi.",
    "tags": [
      "RIGHT",
      "STRING",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, RIGHT(registration, 2) AS tail_suffix FROM aircraft WHERE home_base = 'MAN' ORDER BY registration"
    ],
    "task": "`home_base = 'MAN'` samolyotlarining `registration` va `RIGHT(registration, 2) AS tail_suffix` ustunlarini chiqaring.",
    "explanation": "`RIGHT(registration, 2)` o'ngdan 2 ta belgi oladi."
  },
  {
    "id": 65,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Matnni Kesish: SUBSTRING(first_name, 2)",
    "story": "PostgreSQL da `SUBSTRING(str, 2)` 2-belgidan oxirigacha bo'lgan qismni oladi (1-dan boshlanadi!).",
    "taskUz": "`job_title = 'ANALYST'` xodimlar uchun `first_name` va `LOWER(SUBSTRING(first_name, 2)) AS rest_of_name` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, LOWER(SUBSTRING(first_name, 2)) AS rest_of_name FROM employee WHERE job_title = 'ANALYST'",
    "hint": "`SUBSTRING(first_name, 2)` 2-harfdan boshlab qolganini kesadi.",
    "tags": [
      "SUBSTRING",
      "STRING",
      "MOCK_Q2"
    ],
    "solutions": [
      "SELECT first_name, LOWER(SUBSTRING(first_name, 2)) AS rest_of_name FROM employee WHERE job_title = 'ANALYST'"
    ],
    "task": "`job_title = 'ANALYST'` xodimlar uchun `first_name` va `LOWER(SUBSTRING(first_name, 2)) AS rest_of_name` ustunlarini chiqaring.",
    "explanation": "`SUBSTRING(first_name, 2)` 2-harfdan boshlab qolganini kesadi."
  },
  {
    "id": 66,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "|| Operatori Bilan Matn Birlashtirish",
    "story": "Shaharning nomi va aeroport kodini bitta ustunda `Tashkent (TAS)` shaklida chiqaramiz.",
    "taskUz": "`country_code = 'UZ'` aeroportlari uchun `city || ' (' || airport_code || ')' AS label` ustunini chiqaring.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT city || ' (' || airport_code || ')' AS label FROM airport WHERE country_code = 'UZ' ORDER BY airport_code",
    "hint": "`||` operatori orqali matnlarni ulang.",
    "tags": [
      "CONCAT_OP",
      "STRING",
      "W4"
    ],
    "solutions": [
      "SELECT city || ' (' || airport_code || ')' AS label FROM airport WHERE country_code = 'UZ' ORDER BY airport_code"
    ],
    "task": "`country_code = 'UZ'` aeroportlari uchun `city || ' (' || airport_code || ')' AS label` ustunini chiqaring.",
    "explanation": "`||` operatori orqali matnlarni ulang."
  },
  {
    "id": 67,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "CONCAT() Funksiyasi Orqali Ism-Familiya",
    "story": "Endi `||` o'rniga `CONCAT()` funksiyasini mashq qilamiz.",
    "taskUz": "`base_airport = 'EDI'` xodimlari uchun `CONCAT(first_name, ' ', last_name) AS full_name` va `job_title` ustunlarini `full_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT CONCAT(first_name, ' ', last_name) AS full_name, job_title FROM employee WHERE base_airport = 'EDI' ORDER BY full_name",
    "hint": "`CONCAT(first_name, ' ', last_name)` yozing.",
    "tags": [
      "CONCAT",
      "STRING",
      "W4"
    ],
    "solutions": [
      "SELECT CONCAT(first_name, ' ', last_name) AS full_name, job_title FROM employee WHERE base_airport = 'EDI' ORDER BY full_name"
    ],
    "task": "`base_airport = 'EDI'` xodimlari uchun `CONCAT(first_name, ' ', last_name) AS full_name` va `job_title` ustunlarini `full_name` bo'yicha chiqaring.",
    "explanation": "`CONCAT(first_name, ' ', last_name)` yozing."
  },
  {
    "id": 68,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Title Case Formatlash: Bosh Harf + Kichik Harflar",
    "story": "Mock Q2 ning muhim qismi: `UPPER(LEFT(s, 1)) || LOWER(SUBSTRING(s, 2))` yordamida so'zni chiroyli bosh harf bilan yozamiz.",
    "taskUz": "`job_title = 'DISPATCHER'` xodimlari uchun `UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS formatted_first` va `last_name` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS formatted_first, last_name FROM employee WHERE job_title = 'DISPATCHER'",
    "hint": "Birinchi harfni `UPPER(LEFT(..., 1))`, qolganini `LOWER(SUBSTRING(..., 2))` bilan oling.",
    "tags": [
      "TITLE_CASE",
      "LEFT",
      "SUBSTRING",
      "MOCK_Q2"
    ],
    "solutions": [
      "SELECT UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS formatted_first, last_name FROM employee WHERE job_title = 'DISPATCHER'"
    ],
    "task": "`job_title = 'DISPATCHER'` xodimlari uchun `UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS formatted_first` va `last_name` ustunlarini chiqaring.",
    "explanation": "Birinchi harfni `UPPER(LEFT(..., 1))`, qolganini `LOWER(SUBSTRING(..., 2))` bilan oling."
  },
  {
    "id": 69,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "LASTNAME, Firstname Formatida Xodim Ismi",
    "story": "Rasmiy guvohnomalar uchun familiya katta harfda, vergul-bo'shliq va ism Title Case da chiqishi kerak.",
    "taskUz": "`base_airport = 'TAS'` xodimlari uchun `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"` va `salary` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", salary FROM employee WHERE base_airport = 'TAS' ORDER BY last_name",
    "hint": "Bo'shliqli ustun nomi (alias) uchun qo'shtirnoq `\"Employee\"` ishlating.",
    "tags": [
      "FORMAT",
      "QUOTED_ALIAS",
      "MOCK_Q2"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", salary FROM employee WHERE base_airport = 'TAS' ORDER BY last_name"
    ],
    "task": "`base_airport = 'TAS'` xodimlari uchun `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"` va `salary` ustunlarini chiqaring.",
    "explanation": "Bo'shliqli ustun nomi (alias) uchun qo'shtirnoq `\"Employee\"` ishlating."
  },
  {
    "id": 70,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Familiyasi Uzunligi 7 Harfdan Ko'p Bo'lganlar",
    "story": "Uzun familiyali xodimlar guvohnoma shriftiga sig'ishini tekshiramiz.",
    "taskUz": "`LENGTH(last_name) > 7` bo'lgan xodimlarning `first_name`, `last_name`, `LENGTH(last_name) AS name_len` ustunlarini `name_len DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, LENGTH(last_name) AS name_len FROM employee WHERE LENGTH(last_name) > 7 ORDER BY name_len DESC, last_name",
    "hint": "`WHERE LENGTH(last_name) > 7` deb filtrlang.",
    "tags": [
      "LENGTH",
      "WHERE",
      "ORDER_BY"
    ],
    "solutions": [
      "SELECT first_name, last_name, LENGTH(last_name) AS name_len FROM employee WHERE LENGTH(last_name) > 7 ORDER BY name_len DESC, last_name"
    ],
    "task": "`LENGTH(last_name) > 7` bo'lgan xodimlarning `first_name`, `last_name`, `LENGTH(last_name) AS name_len` ustunlarini `name_len DESC, last_name` chiqaring.",
    "explanation": "`WHERE LENGTH(last_name) > 7` deb filtrlang."
  },
  {
    "id": 71,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Shahri va Nomi Bir Xil Bo'lmagan Aeroportlar",
    "story": "Ba'zi aeroportlarning nomi shunchaki shahar nomiga teng (masalan, `'Almaty'`), ba'zilari esa kengaytirilgan.",
    "taskUz": "`airport_name <> city` va `country_code IN ('GB', 'US', 'UZ')` bo'lgan aeroportlarning `airport_code`, `city`, `airport_name` ustunlarini `airport_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT airport_code, city, airport_name FROM airport WHERE airport_name <> city AND country_code IN ('GB', 'US', 'UZ') ORDER BY airport_code",
    "hint": "`WHERE airport_name <> city AND country_code IN ('GB', 'US', 'UZ')`.",
    "tags": [
      "STRING_CMP",
      "IN",
      "AIRPORT"
    ],
    "solutions": [
      "SELECT airport_code, city, airport_name FROM airport WHERE airport_name <> city AND country_code IN ('GB', 'US', 'UZ') ORDER BY airport_code"
    ],
    "task": "`airport_name <> city` va `country_code IN ('GB', 'US', 'UZ')` bo'lgan aeroportlarning `airport_code`, `city`, `airport_name` ustunlarini `airport_code` bo'yicha chiqaring.",
    "explanation": "`WHERE airport_name <> city AND country_code IN ('GB', 'US', 'UZ')`."
  },
  {
    "id": 72,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Kodi 'SK10' Bilan Boshlanib, Oxiri '0' Tugaydigan Parvozlar",
    "story": "Raqami `'0'` bilan tugaydigan barcha `COMPLETED` parvozlarning namunasini ko'ramiz.",
    "taskUz": "`flight_no LIKE 'SK10%0'` va `status = 'COMPLETED'` bo'lgan parvozlarning `flight_no`, `scheduled_departure` ustunlarini `scheduled_departure` bo'yicha `LIMIT 15` bilan chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "expectedSql": "SELECT flight_no, scheduled_departure FROM flight WHERE flight_no LIKE 'SK10%0' AND status = 'COMPLETED' ORDER BY scheduled_departure LIMIT 15",
    "hint": "`'SK10%0'` boshlanishi va oxirini birga tekshiradi.",
    "tags": [
      "LIKE",
      "FLIGHT",
      "LIMIT"
    ],
    "solutions": [
      "SELECT flight_no, scheduled_departure FROM flight WHERE flight_no LIKE 'SK10%0' AND status = 'COMPLETED' ORDER BY scheduled_departure LIMIT 15"
    ],
    "task": "`flight_no LIKE 'SK10%0'` va `status = 'COMPLETED'` bo'lgan parvozlarning `flight_no`, `scheduled_departure` ustunlarini `scheduled_departure` bo'yicha `LIMIT 15` bilan chiqaring.",
    "explanation": "`'SK10%0'` boshlanishi va oxirini birga tekshiradi."
  },
  {
    "id": 73,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Ismi Va Familiyasida Bir Xil Harf Qatnashganlar ('e')",
    "story": "Ham `first_name`, ham `last_name` da `'e'` harfi bor xodimlarni topamiz.",
    "taskUz": "`LOWER(first_name) LIKE '%e%' AND LOWER(last_name) LIKE '%e%'` shartiga mos xodimlarning `first_name`, `last_name`, `job_title` ustunlarini `last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name, last_name, job_title FROM employee WHERE LOWER(first_name) LIKE '%e%' AND LOWER(last_name) LIKE '%e%' ORDER BY last_name",
    "hint": "Ikkala ustunga ham `LOWER(...) LIKE '%e%'` qo'llang.",
    "tags": [
      "LOWER",
      "LIKE",
      "AND"
    ],
    "solutions": [
      "SELECT first_name, last_name, job_title FROM employee WHERE LOWER(first_name) LIKE '%e%' AND LOWER(last_name) LIKE '%e%' ORDER BY last_name"
    ],
    "task": "`LOWER(first_name) LIKE '%e%' AND LOWER(last_name) LIKE '%e%'` shartiga mos xodimlarning `first_name`, `last_name`, `job_title` ustunlarini `last_name` bo'yicha chiqaring.",
    "explanation": "Ikkala ustunga ham `LOWER(...) LIKE '%e%'` qo'llang."
  },
  {
    "id": 74,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Initsial va Familiya: 'E. WHITFIELD'",
    "story": "Samolyot bort jurnali uchun qisqa kapitan imzosi kerak.",
    "taskUz": "`job_title = 'CAPTAIN'` lar uchun `LEFT(first_name, 1) || '. ' || UPPER(last_name) AS crew_tag` va `base_airport` ustunlarini `crew_tag` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT LEFT(first_name, 1) || '. ' || UPPER(last_name) AS crew_tag, base_airport FROM employee WHERE job_title = 'CAPTAIN' ORDER BY crew_tag",
    "hint": "`LEFT(first_name, 1) || '. ' || UPPER(last_name)` ko'rinishida ulang.",
    "tags": [
      "LEFT",
      "UPPER",
      "CONCAT_OP"
    ],
    "solutions": [
      "SELECT LEFT(first_name, 1) || '. ' || UPPER(last_name) AS crew_tag, base_airport FROM employee WHERE job_title = 'CAPTAIN' ORDER BY crew_tag"
    ],
    "task": "`job_title = 'CAPTAIN'` lar uchun `LEFT(first_name, 1) || '. ' || UPPER(last_name) AS crew_tag` va `base_airport` ustunlarini `crew_tag` bo'yicha chiqaring.",
    "explanation": "`LEFT(first_name, 1) || '. ' || UPPER(last_name)` ko'rinishida ulang."
  },
  {
    "id": 75,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Model Nomining Birinchi 4 ta Belgisi (LEFT)",
    "story": "Samolyot modellarining qisqa prefikslarini (`A320`, `737-`, `787-`) ajratamiz.",
    "taskUz": "`aircraft_type` dan `type_code`, `model`, `LEFT(model, 4) AS model_prefix`, `LENGTH(model) AS model_len` ustunlarini `model_len DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT type_code, model, LEFT(model, 4) AS model_prefix, LENGTH(model) AS model_len FROM aircraft_type ORDER BY model_len DESC, type_code",
    "hint": "`LEFT(model, 4)` va `LENGTH(model)` ishlating.",
    "tags": [
      "LEFT",
      "LENGTH",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT type_code, model, LEFT(model, 4) AS model_prefix, LENGTH(model) AS model_len FROM aircraft_type ORDER BY model_len DESC, type_code"
    ],
    "task": "`aircraft_type` dan `type_code`, `model`, `LEFT(model, 4) AS model_prefix`, `LENGTH(model) AS model_len` ustunlarini `model_len DESC` chiqaring.",
    "explanation": "`LEFT(model, 4)` va `LENGTH(model)` ishlating."
  },
  {
    "id": 76,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Nomzodlar Ro'yxati: Kichik Harfdagi Lavozim va Uzunlik",
    "story": "`job_applicant` jadvalidan 2019-yildan keyingi nomzodlarning formatlangan ismini chiqaramiz.",
    "taskUz": "`applied_date >= DATE '2019-01-01'` nomzodlar uchun `UPPER(last_name) || ', ' || first_name AS \"Candidate\"`, `LOWER(job_title) AS job`, `LENGTH(last_name) AS len` ustunlarini `len DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || first_name AS \"Candidate\", LOWER(job_title) AS job, LENGTH(last_name) AS len FROM job_applicant WHERE applied_date >= DATE '2019-01-01' ORDER BY len DESC, last_name",
    "hint": "`UPPER(last_name) || ', ' || first_name` va `LOWER(job_title)` yozing.",
    "tags": [
      "FORMAT",
      "APPLICANT",
      "LENGTH"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || first_name AS \"Candidate\", LOWER(job_title) AS job, LENGTH(last_name) AS len FROM job_applicant WHERE applied_date >= DATE '2019-01-01' ORDER BY len DESC, last_name"
    ],
    "task": "`applied_date >= DATE '2019-01-01'` nomzodlar uchun `UPPER(last_name) || ', ' || first_name AS \"Candidate\"`, `LOWER(job_title) AS job`, `LENGTH(last_name) AS len` ustunlarini `len DESC, last_name` chiqaring.",
    "explanation": "`UPPER(last_name) || ', ' || first_name` va `LOWER(job_title)` yozing."
  },
  {
    "id": 77,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Ikkita Mintaqa va Aniq Boshlanuvchi Davlatlar",
    "story": "`Asia` yoki `Central Asia` mintaqasida joylashgan, nomi `'K'`, `'U'` yoki `'J'` dan boshlanuvchi davlatlar.",
    "taskUz": "`region IN ('Asia', 'Central Asia')` va `(country_name LIKE 'K%' OR country_name LIKE 'U%' OR country_name LIKE 'J%')` davlatlarning `country_code`, `country_name`, `region` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `country`",
    "expectedSql": "SELECT country_code, country_name, region FROM country WHERE region IN ('Asia', 'Central Asia') AND (country_name LIKE 'K%' OR country_name LIKE 'U%' OR country_name LIKE 'J%') ORDER BY country_name",
    "hint": "`OR` larni qavsga oling.",
    "tags": [
      "IN",
      "OR",
      "PRECEDENCE"
    ],
    "solutions": [
      "SELECT country_code, country_name, region FROM country WHERE region IN ('Asia', 'Central Asia') AND (country_name LIKE 'K%' OR country_name LIKE 'U%' OR country_name LIKE 'J%') ORDER BY country_name"
    ],
    "task": "`region IN ('Asia', 'Central Asia')` va `(country_name LIKE 'K%' OR country_name LIKE 'U%' OR country_name LIKE 'J%')` davlatlarning `country_code`, `country_name`, `region` ustunlarini chiqaring.",
    "explanation": "`OR` larni qavsga oling."
  },
  {
    "id": 78,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Veb va Mobil Kanallar + Ref Kodi Formatlash",
    "story": "`WEB` yoki `MOBILE` orqali qilingan `CANCELLED` bronlar tahlil qilinmoqda.",
    "taskUz": "`channel IN ('WEB', 'MOBILE')` va `status = 'CANCELLED'` bronlar uchun `booking_ref`, `LOWER(channel) AS ch`, `LEFT(booking_ref, 3) AS prefix`, `total_amount` ustunlarini `total_amount DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking`",
    "expectedSql": "SELECT booking_ref, LOWER(channel) AS ch, LEFT(booking_ref, 3) AS prefix, total_amount FROM booking WHERE channel IN ('WEB', 'MOBILE') AND status = 'CANCELLED' ORDER BY total_amount DESC",
    "hint": "`IN ('WEB', 'MOBILE') AND status = 'CANCELLED'`.",
    "tags": [
      "IN",
      "LEFT",
      "BOOKING"
    ],
    "solutions": [
      "SELECT booking_ref, LOWER(channel) AS ch, LEFT(booking_ref, 3) AS prefix, total_amount FROM booking WHERE channel IN ('WEB', 'MOBILE') AND status = 'CANCELLED' ORDER BY total_amount DESC"
    ],
    "task": "`channel IN ('WEB', 'MOBILE')` va `status = 'CANCELLED'` bronlar uchun `booking_ref`, `LOWER(channel) AS ch`, `LEFT(booking_ref, 3) AS prefix`, `total_amount` ustunlarini `total_amount DESC` chiqaring.",
    "explanation": "`IN ('WEB', 'MOBILE') AND status = 'CANCELLED'`."
  },
  {
    "id": 79,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Email Domenini Tekshirish (LIKE '%@example.com')",
    "story": "Mavjud email manzilli yo'lovchilarning ismlarini formatlaymiz (`LIMIT 20`).",
    "taskUz": "`email LIKE '%@example.com'` va `country_code IN ('GB', 'UZ', 'US')` yo'lovchilar uchun `UPPER(last_name) || ', ' || first_name AS passenger_name`, `LOWER(email) AS email_lower` ustunlarini `passenger_id` bo'yicha `LIMIT 20` bilan chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || first_name AS passenger_name, LOWER(email) AS email_lower FROM passenger WHERE email LIKE '%@example.com' AND country_code IN ('GB', 'UZ', 'US') ORDER BY passenger_id LIMIT 20",
    "hint": "`email LIKE '%@example.com' AND country_code IN (...)`.",
    "tags": [
      "LIKE",
      "PASSENGER",
      "LIMIT"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || first_name AS passenger_name, LOWER(email) AS email_lower FROM passenger WHERE email LIKE '%@example.com' AND country_code IN ('GB', 'UZ', 'US') ORDER BY passenger_id LIMIT 20"
    ],
    "task": "`email LIKE '%@example.com'` va `country_code IN ('GB', 'UZ', 'US')` yo'lovchilar uchun `UPPER(last_name) || ', ' || first_name AS passenger_name`, `LOWER(email) AS email_lower` ustunlarini `passenger_id` bo'yicha `LIMIT 20` bilan chiqaring.",
    "explanation": "`email LIKE '%@example.com' AND country_code IN (...)`."
  },
  {
    "id": 80,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Bo'shliqsiz Lavozimlar va Bo'shliqli Lavozimlar",
    "story": "Nomi ikki so'zdan iborat (`LIKE '% %'`) lavozimlardagi xodimlar (`FIRST OFFICER`, `CABIN CREW`).",
    "taskUz": "`job_title LIKE '% %'` va `salary > 27000` bo'lgan xodimlarning `last_name`, `LOWER(job_title) AS role`, `LENGTH(job_title) AS role_len`, `salary` ustunlarini `salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, LOWER(job_title) AS role, LENGTH(job_title) AS role_len, salary FROM employee WHERE job_title LIKE '% %' AND salary > 27000 ORDER BY salary DESC",
    "hint": "`job_title LIKE '% %'` ikki so'zli lavozimlarni topadi.",
    "tags": [
      "LIKE",
      "LENGTH",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT last_name, LOWER(job_title) AS role, LENGTH(job_title) AS role_len, salary FROM employee WHERE job_title LIKE '% %' AND salary > 27000 ORDER BY salary DESC"
    ],
    "task": "`job_title LIKE '% %'` va `salary > 27000` bo'lgan xodimlarning `last_name`, `LOWER(job_title) AS role`, `LENGTH(job_title) AS role_len`, `salary` ustunlarini `salary DESC` chiqaring.",
    "explanation": "`job_title LIKE '% %'` ikki so'zli lavozimlarni topadi."
  },
  {
    "id": 81,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "SUBSTRING Bilan Registratsiya Seriyasini Ajratish",
    "story": "`G-SKAA` dagi 3-belgidan 2 ta belgi (`SK`) yoki 5-belgidan oxirigacha (`AA`) ni ajratamiz.",
    "taskUz": "`status = 'ACTIVE'` va `home_base IN ('MAN', 'EDI')` samolyotlar uchun `registration`, `SUBSTRING(registration, 5, 2) AS unit_code`, `home_base` ustunlarini `registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT registration, SUBSTRING(registration, 5, 2) AS unit_code, home_base FROM aircraft WHERE status = 'ACTIVE' AND home_base IN ('MAN', 'EDI') ORDER BY registration",
    "hint": "`SUBSTRING(registration, 5, 2)` 5-o'rindan 2 ta belgi oladi.",
    "tags": [
      "SUBSTRING",
      "IN",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT registration, SUBSTRING(registration, 5, 2) AS unit_code, home_base FROM aircraft WHERE status = 'ACTIVE' AND home_base IN ('MAN', 'EDI') ORDER BY registration"
    ],
    "task": "`status = 'ACTIVE'` va `home_base IN ('MAN', 'EDI')` samolyotlar uchun `registration`, `SUBSTRING(registration, 5, 2) AS unit_code`, `home_base` ustunlarini `registration` bo'yicha chiqaring.",
    "explanation": "`SUBSTRING(registration, 5, 2)` 5-o'rindan 2 ta belgi oladi."
  },
  {
    "id": 82,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Airbus Turlari: UPPER + CONCAT",
    "story": "Airbus samolyotlari katalogi uchun kod va modelni birlashtiramiz.",
    "taskUz": "`manufacturer = 'Airbus'` bo'lgan turlar uchun `UPPER(manufacturer) || ' ' || model AS full_model`, `LENGTH(model) AS len` ustunlarini `type_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT UPPER(manufacturer) || ' ' || model AS full_model, LENGTH(model) AS len FROM aircraft_type WHERE manufacturer = 'Airbus' ORDER BY type_code",
    "hint": "`UPPER(manufacturer) || ' ' || model` yozing.",
    "tags": [
      "UPPER",
      "CONCAT_OP",
      "LENGTH"
    ],
    "solutions": [
      "SELECT UPPER(manufacturer) || ' ' || model AS full_model, LENGTH(model) AS len FROM aircraft_type WHERE manufacturer = 'Airbus' ORDER BY type_code"
    ],
    "task": "`manufacturer = 'Airbus'` bo'lgan turlar uchun `UPPER(manufacturer) || ' ' || model AS full_model`, `LENGTH(model) AS len` ustunlarini `type_code` bo'yicha chiqaring.",
    "explanation": "`UPPER(manufacturer) || ' ' || model` yozing."
  },
  {
    "id": 83,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Xodim Ismi va Familiyasi Jami Uzunligi",
    "story": "Eng uzun to'liq ismli (ism + familiya) xodimlarni topamiz.",
    "taskUz": "`job_title IN ('CAPTAIN', 'FIRST OFFICER')` xodimlar uchun `first_name || ' ' || last_name AS crew_name`, `LENGTH(first_name) + LENGTH(last_name) AS total_chars` ustunlarini `total_chars DESC, last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT first_name || ' ' || last_name AS crew_name, LENGTH(first_name) + LENGTH(last_name) AS total_chars FROM employee WHERE job_title IN ('CAPTAIN', 'FIRST OFFICER') ORDER BY total_chars DESC, last_name",
    "hint": "`LENGTH(first_name) + LENGTH(last_name)` qo'shing.",
    "tags": [
      "LENGTH",
      "IN",
      "ORDER_BY"
    ],
    "solutions": [
      "SELECT first_name || ' ' || last_name AS crew_name, LENGTH(first_name) + LENGTH(last_name) AS total_chars FROM employee WHERE job_title IN ('CAPTAIN', 'FIRST OFFICER') ORDER BY total_chars DESC, last_name"
    ],
    "task": "`job_title IN ('CAPTAIN', 'FIRST OFFICER')` xodimlar uchun `first_name || ' ' || last_name AS crew_name`, `LENGTH(first_name) + LENGTH(last_name) AS total_chars` ustunlarini `total_chars DESC, last_name` bo'yicha chiqaring.",
    "explanation": "`LENGTH(first_name) + LENGTH(last_name)` qo'shing."
  },
  {
    "id": 84,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Texnik Xizmat Turidan Qisqa Kod (LEFT 3)",
    "story": "`C-CHECK`, `B-CHECK`, `AOG` kodlarining bosh qismini va oxirini tahlil qilamiz.",
    "taskUz": "`event_type IN ('A-CHECK', 'B-CHECK', 'C-CHECK')` va `cost > 50000` hodisalar uchun `event_id`, `LEFT(event_type, 1) AS check_tier`, `cost` ustunlarini `cost DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "expectedSql": "SELECT event_id, LEFT(event_type, 1) AS check_tier, cost FROM maintenance_event WHERE event_type IN ('A-CHECK', 'B-CHECK', 'C-CHECK') AND cost > 50000 ORDER BY cost DESC",
    "hint": "`LEFT(event_type, 1)` birinchi harfini beradi.",
    "tags": [
      "LEFT",
      "IN",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT event_id, LEFT(event_type, 1) AS check_tier, cost FROM maintenance_event WHERE event_type IN ('A-CHECK', 'B-CHECK', 'C-CHECK') AND cost > 50000 ORDER BY cost DESC"
    ],
    "task": "`event_type IN ('A-CHECK', 'B-CHECK', 'C-CHECK')` va `cost > 50000` hodisalar uchun `event_id`, `LEFT(event_type, 1) AS check_tier`, `cost` ustunlarini `cost DESC` chiqaring.",
    "explanation": "`LEFT(event_type, 1)` birinchi harfini beradi."
  },
  {
    "id": 85,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Aeroport Kodu va Shahar: Bosh Harf Tekshiruvi",
    "story": "Kodi `'L'` yoki `'M'` bilan boshlanib, shahar nomida `'o'` harfi bor aeroportlar.",
    "taskUz": "`(airport_code LIKE 'L%' OR airport_code LIKE 'M%')` va `LOWER(city) LIKE '%o%'` aeroportlarning `airport_code`, `city`, `country_code` ustunlarini `airport_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT airport_code, city, country_code FROM airport WHERE (airport_code LIKE 'L%' OR airport_code LIKE 'M%') AND LOWER(city) LIKE '%o%' ORDER BY airport_code",
    "hint": "`(airport_code LIKE 'L%' OR airport_code LIKE 'M%')` qavsi majburiy.",
    "tags": [
      "PRECEDENCE",
      "LIKE",
      "LOWER"
    ],
    "solutions": [
      "SELECT airport_code, city, country_code FROM airport WHERE (airport_code LIKE 'L%' OR airport_code LIKE 'M%') AND LOWER(city) LIKE '%o%' ORDER BY airport_code"
    ],
    "task": "`(airport_code LIKE 'L%' OR airport_code LIKE 'M%')` va `LOWER(city) LIKE '%o%'` aeroportlarning `airport_code`, `city`, `country_code` ustunlarini `airport_code` bo'yicha chiqaring.",
    "explanation": "`(airport_code LIKE 'L%' OR airport_code LIKE 'M%')` qavsi majburiy."
  },
  {
    "id": 86,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #1: ENGINEER va MANAGER Formatlash",
    "story": "Mock Q2 formatining muhandis va menejerlar uchun varianti.",
    "taskUz": "`job_title IN ('ENGINEER', 'MANAGER')`, familiyasida `'a'` yoki `'k'` harfi (katta-kichik farqsiz) qatnashgan va `salary > 55000` bo'lgan xodimlar uchun: `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` ustunlarini `\"Name length\" DESC, last_name` saralab chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ENGINEER', 'MANAGER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%k%') AND salary > 55000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "Mock Q2 bilan bir xil struktura: `UPPER(...) || ', ' || UPPER(LEFT(...)) || LOWER(SUBSTRING(...))`.",
    "tags": [
      "MOCK_Q2_DRILL",
      "FORMAT",
      "PRECEDENCE"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ENGINEER', 'MANAGER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%k%') AND salary > 55000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`job_title IN ('ENGINEER', 'MANAGER')`, familiyasida `'a'` yoki `'k'` harfi (katta-kichik farqsiz) qatnashgan va `salary > 55000` bo'lgan xodimlar uchun: `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` ustunlarini `\"Name length\" DESC, last_name` saralab chiqaring.",
    "explanation": "Mock Q2 bilan bir xil struktura: `UPPER(...) || ', ' || UPPER(LEFT(...)) || LOWER(SUBSTRING(...))`."
  },
  {
    "id": 87,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #2: CAPTAIN va FIRST OFFICER Formatlash",
    "story": "Uchuvchilar tarkibi uchun familiya uzunligi va maosh filtri.",
    "taskUz": "`job_title IN ('CAPTAIN', 'FIRST OFFICER')`, familiyasida `'o'` yoki `'e'` harfi bor va `salary > 60000` xodimlarni Mock Q2 formatida (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `LENGTH(last_name) DESC, last_name` tartibida chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('CAPTAIN', 'FIRST OFFICER') AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%') AND salary > 60000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%')` yozing.",
    "tags": [
      "MOCK_Q2_DRILL",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('CAPTAIN', 'FIRST OFFICER') AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%') AND salary > 60000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`job_title IN ('CAPTAIN', 'FIRST OFFICER')`, familiyasida `'o'` yoki `'e'` harfi bor va `salary > 60000` xodimlarni Mock Q2 formatida (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `LENGTH(last_name) DESC, last_name` tartibida chiqaring.",
    "explanation": "`AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%')` yozing."
  },
  {
    "id": 88,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #3: LHR va TAS Baza Xodimlari",
    "story": "LHR va TAS bazalaridagi, maoshi `40000` dan katta va familiyasida `'r'` yoki `'n'` harfi bor xodimlar.",
    "taskUz": "`base_airport IN ('LHR', 'TAS')`, `(LOWER(last_name) LIKE '%r%' OR LOWER(last_name) LIKE '%n%')` va `salary > 40000` bo'lganlar uchun `\"Employee\"` (`LASTNAME, Firstname`), `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` ustunlarini `LENGTH(last_name) DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE base_airport IN ('LHR', 'TAS') AND (LOWER(last_name) LIKE '%r%' OR LOWER(last_name) LIKE '%n%') AND salary > 40000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "Barcha 3 ta shartni `AND` bilan bog'lang, `OR` ni qavslang.",
    "tags": [
      "MOCK_Q2_DRILL",
      "BASE_AIRPORT"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE base_airport IN ('LHR', 'TAS') AND (LOWER(last_name) LIKE '%r%' OR LOWER(last_name) LIKE '%n%') AND salary > 40000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`base_airport IN ('LHR', 'TAS')`, `(LOWER(last_name) LIKE '%r%' OR LOWER(last_name) LIKE '%n%')` va `salary > 40000` bo'lganlar uchun `\"Employee\"` (`LASTNAME, Firstname`), `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` ustunlarini `LENGTH(last_name) DESC, last_name` chiqaring.",
    "explanation": "Barcha 3 ta shartni `AND` bilan bog'lang, `OR` ni qavslang."
  },
  {
    "id": 89,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #4: Firstname va LASTNAME Aks Formatda",
    "story": "Ba'zida `Firstname LASTNAME` tartibi so'ralishi mumkin. Matn funksiyalarini teskari tartibda qo'llang.",
    "taskUz": "`job_title IN ('DIRECTOR', 'MANAGER')` va `salary > 80000` xodimlar uchun `UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) || ' ' || UPPER(last_name) AS \"Staff Member\"`, `LENGTH(first_name) AS first_len`, `salary` ustunlarini `first_len DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) || ' ' || UPPER(last_name) AS \"Staff Member\", LENGTH(first_name) AS first_len, salary FROM employee WHERE job_title IN ('DIRECTOR', 'MANAGER') AND salary > 80000 ORDER BY first_len DESC, last_name",
    "hint": "Avval Title Case `first_name`, keyin bo'shliq va `UPPER(last_name)`.",
    "tags": [
      "MOCK_Q2_DRILL",
      "FORMAT"
    ],
    "solutions": [
      "SELECT UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) || ' ' || UPPER(last_name) AS \"Staff Member\", LENGTH(first_name) AS first_len, salary FROM employee WHERE job_title IN ('DIRECTOR', 'MANAGER') AND salary > 80000 ORDER BY first_len DESC, last_name"
    ],
    "task": "`job_title IN ('DIRECTOR', 'MANAGER')` va `salary > 80000` xodimlar uchun `UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) || ' ' || UPPER(last_name) AS \"Staff Member\"`, `LENGTH(first_name) AS first_len`, `salary` ustunlarini `first_len DESC, last_name` chiqaring.",
    "explanation": "Avval Title Case `first_name`, keyin bo'shliq va `UPPER(last_name)`."
  },
  {
    "id": 90,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #5: Nomzodlar (job_applicant) Mock Q2 Formatida",
    "story": "`job_applicant` jadvalida maosh ustuni yo'q, lekin ism, familiya va lavozim formatlash xuddi shunday.",
    "taskUz": "`job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST')` va `(LOWER(last_name) LIKE '%l%' OR LOWER(last_name) LIKE '%n%')` nomzodlar uchun `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Applicant\"`, `LOWER(job_title) AS \"Role\"`, `LENGTH(last_name) AS \"Name length\"` ustunlarini `LENGTH(last_name) DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Applicant\", LOWER(job_title) AS \"Role\", LENGTH(last_name) AS \"Name length\" FROM job_applicant WHERE job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST') AND (LOWER(last_name) LIKE '%l%' OR LOWER(last_name) LIKE '%n%') ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`job_applicant` jadvalida Mock Q2 formatini qo'llang.",
    "tags": [
      "MOCK_Q2_DRILL",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Applicant\", LOWER(job_title) AS \"Role\", LENGTH(last_name) AS \"Name length\" FROM job_applicant WHERE job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST') AND (LOWER(last_name) LIKE '%l%' OR LOWER(last_name) LIKE '%n%') ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST')` va `(LOWER(last_name) LIKE '%l%' OR LOWER(last_name) LIKE '%n%')` nomzodlar uchun `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Applicant\"`, `LOWER(job_title) AS \"Role\"`, `LENGTH(last_name) AS \"Name length\"` ustunlarini `LENGTH(last_name) DESC, last_name` chiqaring.",
    "explanation": "`job_applicant` jadvalida Mock Q2 formatini qo'llang."
  },
  {
    "id": 91,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #6: Initsial Format: LASTNAME, F.",
    "story": "Qisqa formatdagi katalog uchun familiya katta harfda va ismning faqat 1-harfi nuqta bilan kerak.",
    "taskUz": "`job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')` va `salary >= 28000` xodimlar uchun `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.' AS \"Short Name\"`, `LOWER(job_title) AS \"Job title\"`, `salary` ustunlarini `salary DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.' AS \"Short Name\", LOWER(job_title) AS \"Job title\", salary FROM employee WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER') AND salary >= 28000 ORDER BY salary DESC, last_name",
    "hint": "`UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.'`.",
    "tags": [
      "MOCK_Q2_DRILL",
      "LEFT"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.' AS \"Short Name\", LOWER(job_title) AS \"Job title\", salary FROM employee WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER') AND salary >= 28000 ORDER BY salary DESC, last_name"
    ],
    "task": "`job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')` va `salary >= 28000` xodimlar uchun `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.' AS \"Short Name\"`, `LOWER(job_title) AS \"Job title\"`, `salary` ustunlarini `salary DESC, last_name` chiqaring.",
    "explanation": "`UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.'`."
  },
  {
    "id": 92,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #7: Ism Bosh Harfi va Oxirgi Harfi (LEFT & RIGHT)",
    "story": "Xodim ismining birinchi harfi va familiyasining oxirgi 2 harfidan maxsus kod yasaymiz.",
    "taskUz": "`job_title IN ('CABIN CREW', 'DISPATCHER')` va `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%e%')` xodimlar uchun `UPPER(LEFT(first_name, 1)) || RIGHT(UPPER(last_name), 2) AS code_id`, `last_name`, `salary` ustunlarini `LENGTH(last_name) DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(LEFT(first_name, 1)) || RIGHT(UPPER(last_name), 2) AS code_id, last_name, salary FROM employee WHERE job_title IN ('CABIN CREW', 'DISPATCHER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%e%') ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`LEFT(...)` va `RIGHT(UPPER(last_name), 2)` dan foydalaning.",
    "tags": [
      "MOCK_Q2_DRILL",
      "LEFT",
      "RIGHT"
    ],
    "solutions": [
      "SELECT UPPER(LEFT(first_name, 1)) || RIGHT(UPPER(last_name), 2) AS code_id, last_name, salary FROM employee WHERE job_title IN ('CABIN CREW', 'DISPATCHER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%e%') ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`job_title IN ('CABIN CREW', 'DISPATCHER')` va `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%e%')` xodimlar uchun `UPPER(LEFT(first_name, 1)) || RIGHT(UPPER(last_name), 2) AS code_id`, `last_name`, `salary` ustunlarini `LENGTH(last_name) DESC, last_name` chiqaring.",
    "explanation": "`LEFT(...)` va `RIGHT(UPPER(last_name), 2)` dan foydalaning."
  },
  {
    "id": 93,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #8: Bitta So'zda Ikkita Shart (NOT LIKE + LIKE)",
    "story": "Familiyasida `'a'` harfi bor, LEKIN `'e'` harfi YO'Q (`NOT LIKE '%e%'`) bo'lgan xodimlar.",
    "taskUz": "`LOWER(last_name) LIKE '%a%' AND LOWER(last_name) NOT LIKE '%e%' AND salary > 30000` shartiga mos xodimlarni Mock Q2 formatida (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `\"Name length\" DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE LOWER(last_name) LIKE '%a%' AND LOWER(last_name) NOT LIKE '%e%' AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`LOWER(last_name) NOT LIKE '%e%'` shartini qo'shing.",
    "tags": [
      "MOCK_Q2_DRILL",
      "NOT_LIKE"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE LOWER(last_name) LIKE '%a%' AND LOWER(last_name) NOT LIKE '%e%' AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`LOWER(last_name) LIKE '%a%' AND LOWER(last_name) NOT LIKE '%e%' AND salary > 30000` shartiga mos xodimlarni Mock Q2 formatida (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `\"Name length\" DESC, last_name` chiqaring.",
    "explanation": "`LOWER(last_name) NOT LIKE '%e%'` shartini qo'shing."
  },
  {
    "id": 94,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #9: Aeroportlar Katalogi Formatlash",
    "story": "Mock Q2 dagi string va uzunlik texnikalarini `airport` jadvaliga qo'llaymiz.",
    "taskUz": "`country_code IN ('GB', 'DE', 'ES', 'UZ')` va `(LOWER(city) LIKE '%a%' OR LOWER(city) LIKE '%o%')` aeroportlar uchun `UPPER(airport_code) || ': ' || UPPER(LEFT(city, 1)) || LOWER(SUBSTRING(city, 2)) AS \"Airport\"`, `LOWER(airport_name) AS \"Full name\"`, `LENGTH(airport_name) AS \"Name length\"` ustunlarini `LENGTH(airport_name) DESC, airport_code` chiqaring.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT UPPER(airport_code) || ': ' || UPPER(LEFT(city, 1)) || LOWER(SUBSTRING(city, 2)) AS \"Airport\", LOWER(airport_name) AS \"Full name\", LENGTH(airport_name) AS \"Name length\" FROM airport WHERE country_code IN ('GB', 'DE', 'ES', 'UZ') AND (LOWER(city) LIKE '%a%' OR LOWER(city) LIKE '%o%') ORDER BY LENGTH(airport_name) DESC, airport_code",
    "hint": "Mock Q2 dagi barcha string funksiyalarini `airport` ga tatbiq qiling.",
    "tags": [
      "MOCK_Q2_DRILL",
      "AIRPORT"
    ],
    "solutions": [
      "SELECT UPPER(airport_code) || ': ' || UPPER(LEFT(city, 1)) || LOWER(SUBSTRING(city, 2)) AS \"Airport\", LOWER(airport_name) AS \"Full name\", LENGTH(airport_name) AS \"Name length\" FROM airport WHERE country_code IN ('GB', 'DE', 'ES', 'UZ') AND (LOWER(city) LIKE '%a%' OR LOWER(city) LIKE '%o%') ORDER BY LENGTH(airport_name) DESC, airport_code"
    ],
    "task": "`country_code IN ('GB', 'DE', 'ES', 'UZ')` va `(LOWER(city) LIKE '%a%' OR LOWER(city) LIKE '%o%')` aeroportlar uchun `UPPER(airport_code) || ': ' || UPPER(LEFT(city, 1)) || LOWER(SUBSTRING(city, 2)) AS \"Airport\"`, `LOWER(airport_name) AS \"Full name\"`, `LENGTH(airport_name) AS \"Name length\"` ustunlarini `LENGTH(airport_name) DESC, airport_code` chiqaring.",
    "explanation": "Mock Q2 dagi barcha string funksiyalarini `airport` ga tatbiq qiling."
  },
  {
    "id": 95,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #10: Maosh Chegarasi 28,000+ Va 4 ta Lavozim",
    "story": "Mock Q2 oldidan yakuniy mashq: 4 ta lavozim (`ANALYST`, `CABIN CREW`, `DISPATCHER`, `ENGINEER`) va `salary > 28000`.",
    "taskUz": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')` va `salary > 28000` uchun Mock Q2 ustunlarini (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `LENGTH(last_name) DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 28000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "4 ta lavozim ro'yxati bilan Mock Q2 so'rovini to'liq yozing.",
    "tags": [
      "MOCK_Q2_DRILL",
      "PRECEDENCE"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 28000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')` va `salary > 28000` uchun Mock Q2 ustunlarini (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `LENGTH(last_name) DESC, last_name` chiqaring.",
    "explanation": "4 ta lavozim ro'yxati bilan Mock Q2 so'rovini to'liq yozing."
  },
  {
    "id": 96,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #11: CONCAT() Bilan Alternative Yechim",
    "story": "`||` o'rniga `CONCAT()` funksiyasini ishlatib ham xuddi shu natijani olish mumkin.",
    "taskUz": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')` va `salary > 25000` uchun `CONCAT(UPPER(last_name), ', ', UPPER(LEFT(first_name, 1)), LOWER(SUBSTRING(first_name, 2))) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT CONCAT(UPPER(last_name), ', ', UPPER(LEFT(first_name, 1)), LOWER(SUBSTRING(first_name, 2))) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 25000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`CONCAT(...)` argumentlarini vergul bilan ajrating.",
    "tags": [
      "MOCK_Q2_DRILL",
      "CONCAT"
    ],
    "solutions": [
      "SELECT CONCAT(UPPER(last_name), ', ', UPPER(LEFT(first_name, 1)), LOWER(SUBSTRING(first_name, 2))) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 25000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')` va `salary > 25000` uchun `CONCAT(UPPER(last_name), ', ', UPPER(LEFT(first_name, 1)), LOWER(SUBSTRING(first_name, 2))) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` ustunlarini chiqaring.",
    "explanation": "`CONCAT(...)` argumentlarini vergul bilan ajrating."
  },
  {
    "id": 97,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #12: ILIKE Bilan Qisqacha Shart",
    "story": "`LOWER(...) LIKE` o'rniga `ILIKE` yozib ko'ring.",
    "taskUz": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, `(last_name ILIKE '%a%' OR last_name ILIKE '%d%')` va `salary > 30000` shartlari bilan xuddi Mock Q2 ustunlarini `LENGTH(last_name) DESC, last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (last_name ILIKE '%a%' OR last_name ILIKE '%d%') AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`last_name ILIKE '%a%' OR last_name ILIKE '%d%'` ishlating.",
    "tags": [
      "MOCK_Q2_DRILL",
      "ILIKE"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (last_name ILIKE '%a%' OR last_name ILIKE '%d%') AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, `(last_name ILIKE '%a%' OR last_name ILIKE '%d%')` va `salary > 30000` shartlari bilan xuddi Mock Q2 ustunlarini `LENGTH(last_name) DESC, last_name` bo'yicha chiqaring.",
    "explanation": "`last_name ILIKE '%a%' OR last_name ILIKE '%d%'` ishlating."
  },
  {
    "id": 98,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #13: Qavs Ichidagi 3 ta Harf Tekshiruvi",
    "story": "`'a'`, `'d'` yoki `'s'` harflaridan kamida bittasini o'z ichiga olgan xodimlar.",
    "taskUz": "`job_title IN ('CABIN CREW', 'DISPATCHER', 'ANALYST')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%' OR LOWER(last_name) LIKE '%s%')` va `salary > 29000` bo'yicha Mock Q2 ustunlarini chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('CABIN CREW', 'DISPATCHER', 'ANALYST') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%' OR LOWER(last_name) LIKE '%s%') AND salary > 29000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "Barcha 3 ta `OR` shartni bitta umumiy qavsga oling.",
    "tags": [
      "MOCK_Q2_DRILL",
      "OR"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('CABIN CREW', 'DISPATCHER', 'ANALYST') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%' OR LOWER(last_name) LIKE '%s%') AND salary > 29000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`job_title IN ('CABIN CREW', 'DISPATCHER', 'ANALYST')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%' OR LOWER(last_name) LIKE '%s%')` va `salary > 29000` bo'yicha Mock Q2 ustunlarini chiqaring.",
    "explanation": "Barcha 3 ta `OR` shartni bitta umumiy qavsga oling."
  },
  {
    "id": 99,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #14: Yo'lovchilar Ro'yxatini Mock Q2 Formatida Chiqarish",
    "story": "Yo'lovchilar (`passenger`) bazasida ham uzun familiyali va `'a'`/`'k'` harfli mijozlarni formatlaymiz.",
    "taskUz": "`country_code IN ('GB', 'JP', 'IT')` va `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%k%')` yo'lovchilar uchun `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Passenger\"`, `LOWER(country_code) AS country`, `LENGTH(last_name) AS len` ustunlarini `len DESC, last_name` bilan `LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Passenger\", LOWER(country_code) AS country, LENGTH(last_name) AS len FROM passenger WHERE country_code IN ('GB', 'JP', 'IT') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%k%') ORDER BY len DESC, last_name LIMIT 15",
    "hint": "Formatlash qoidasini `passenger` jadvaliga tatbiq qiling.",
    "tags": [
      "MOCK_Q2_DRILL",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Passenger\", LOWER(country_code) AS country, LENGTH(last_name) AS len FROM passenger WHERE country_code IN ('GB', 'JP', 'IT') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%k%') ORDER BY len DESC, last_name LIMIT 15"
    ],
    "task": "`country_code IN ('GB', 'JP', 'IT')` va `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%k%')` yo'lovchilar uchun `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Passenger\"`, `LOWER(country_code) AS country`, `LENGTH(last_name) AS len` ustunlarini `len DESC, last_name` bilan `LIMIT 15` chiqaring.",
    "explanation": "Formatlash qoidasini `passenger` jadvaliga tatbiq qiling."
  },
  {
    "id": 100,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Yakuniy Boss #15: Rasmiy Mock Q2 Rehearsal",
    "story": "Haqiqiy Mock Q2 ni bekamu-ko'st yozing: `ANALYST`, `CABIN CREW`, `DISPATCHER`, `'a'` yoki `'d'` harfi, `salary > 30000`, `LASTNAME, Firstname`.",
    "taskUz": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, familiyasida `'a'` yoki `'d'` (harf registri farqsiz) bor va `salary > 30000` xodimlar uchun `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` ustunlarini `LENGTH(last_name) DESC, last_name` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "Qavslar: `AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')`!",
    "tags": [
      "MOCK_Q2_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, familiyasida `'a'` yoki `'d'` (harf registri farqsiz) bor va `salary > 30000` xodimlar uchun `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` ustunlarini `LENGTH(last_name) DESC, last_name` chiqaring.",
    "explanation": "Qavslar: `AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')`!"
  }
];
  root.QUESTIONS_S2 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
