/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 2 (51–100)
 * Trilingual (UZ / RU / EN) • Spoiler-Free Tasks & Explicit Sort Requirements
 */
(function (root) {
  const list = [
  {
    "id": 51,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Uchta Lavozimdagilar",
    "story": "Mock Q2 ga kirish: `OR` zanjiri o'rniga toza `IN` ro'yxatidan foydalanamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `job_title` ('ANALYST', 'CABIN CREW', 'DISPATCHER') lardan biri.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`, `salary`. Shart(lar): `job_title` ('ANALYST', 'CABIN CREW', 'DISPATCHER') lardan biri.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')`.",
    "titleEn": "IN operator: three job roles",
    "titleRu": "IN оператор: три должности",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `job_title`, `salary`. Filter conditions: `job_title` is one of ('ANALYST', 'CABIN CREW', 'DISPATCHER').\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `job_title`, `salary`. Условия отбора: `job_title` входит в ('ANALYST', 'CABIN CREW', 'DISPATCHER').\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')`.",
    "hintRu": "`WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')`.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 52,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Rahbarlar va Uchuvchilardan Tashqari Xodimlar",
    "story": "Operatsion xodimlar ro'yxati uchun `CEO`, `DIRECTOR`, `MANAGER` larni chiqarib tashlaymiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`. Shart(lar): `job_title` ('CEO', 'DIRECTOR', 'MANAGER') lardan biri emas. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT last_name, job_title, salary FROM employee WHERE job_title NOT IN ('CEO', 'DIRECTOR', 'MANAGER') ORDER BY salary DESC",
    "hint": "`NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` ishlating.",
    "tags": [
      "NOT_IN",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT last_name, job_title, salary FROM employee WHERE job_title NOT IN ('CEO', 'DIRECTOR', 'MANAGER') ORDER BY salary DESC"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`. Shart(lar): `job_title` ('CEO', 'DIRECTOR', 'MANAGER') lardan biri emas. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` ishlating.",
    "titleEn": "Rahbarlar and Uchuvchilardan employees",
    "titleRu": "Rahbarlar и Uchuvchilardan кроме сотрудники",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`. Filter conditions: `job_title` is not one of ('CEO', 'DIRECTOR', 'MANAGER'). Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`. Условия отбора: `job_title` не входит в ('CEO', 'DIRECTOR', 'MANAGER'). Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` use.",
    "hintRu": "`NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` использовать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 53,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Familiyasi 'K' Harfi Bilan Boshlanuvchilar",
    "story": "Familiyasining bosh harfi bo'yicha qidiruv (`'K%'`).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `last_name` `'K'` bilan boshlanadigan. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `last_name` `'K'` bilan boshlanadigan. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`LIKE 'K%'` shablonini yozing.",
    "titleEn": "Employees: Filtering & Sorting Report (#53)",
    "titleRu": "Сотрудники: Фильтрация и сортировка данных (#53)",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `job_title`. Filter conditions: `last_name` starts with `'K'`. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `job_title`. Условия отбора: `last_name` начинается с `'K'`. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`LIKE 'K%'` pattern write.",
    "hintRu": "`LIKE 'K%'` шаблон написать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 54,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Katta-Kichik Harf Farqsiz Qidiruv",
    "story": "PostgreSQL da `LIKE` katta-kichik harfga sezgir (case-sensitive). `LOWER()` bilan barqaror qidiramiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `salary`. Shart(lar): `job_title` qiymati 'ENGINEER' ga teng; `last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz).\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `salary`. Shart(lar): `job_title` qiymati 'ENGINEER' ga teng; `last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz).\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`LOWER(last_name) LIKE '%a%'` yozing.",
    "titleEn": "case-insensitively search",
    "titleRu": "без учёта регистра поиск",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `salary`. Filter conditions: `job_title` equals 'ENGINEER'; `last_name` contains `'a'` (case-insensitive).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `salary`. Условия отбора: `job_title` равно 'ENGINEER'; `last_name` содержит `'a'` (без учёта регистра).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`LOWER(last_name) LIKE '%a%'` write.",
    "hintRu": "`LOWER(last_name) LIKE '%a%'` написать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 55,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Aeroportlar: Filtrlash va saralash hisoboti (#55)",
    "story": "PostgreSQL ning maxsus `ILIKE` operatori katta-kichik harfni e'tiborsiz qoldiradi.",
    "taskUz": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `airport_name`, `city`. Shart(lar): `airport_name` tarkibida `'international'` qatnashgan (katta-kichik harf farqsiz).\n\n📋 **Manba Jadval(lar):** `airport`",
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
    "task": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `airport_name`, `city`. Shart(lar): `airport_name` tarkibida `'international'` qatnashgan (katta-kichik harf farqsiz).\n\n📋 **Manba Jadval(lar):** `airport`",
    "explanation": "`WHERE airport_name ILIKE '%international%'`.",
    "titleEn": "Airports: Filtering & Sorting Report (#55)",
    "titleRu": "оператор с поиск (аэропорты)",
    "taskEn": "From `airport`, output: `airport_code`, `airport_name`, `city`. Filter conditions: `airport_name` contains `'international'` (case-insensitive).\n\n📋 **Source Table(s):** `airport`",
    "taskRu": "Из `airport` выведите: `airport_code`, `airport_name`, `city`. Условия отбора: `airport_name` содержит `'international'` (без учёта регистра).\n\n📋 **Исходные таблицы:** `airport`",
    "hintEn": "`WHERE airport_name ILIKE '%international%'`.",
    "hintRu": "`WHERE airport_name ILIKE '%international%'`.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 56,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Ro'yxatga Olish Belgisi Shablon Qidiruvi",
    "story": "Har bir bitta belgi o'rnini `_` (pastki chiziq) egallaydi.",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `registration` `'G-SKB'` dan keyin aynan 1 ta ixtiyoriy belgi bilan keladigan. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`. Shart(lar): `registration` `'G-SKB'` dan keyin aynan 1 ta ixtiyoriy belgi bilan keladigan. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`'G-SKB_'` oxirida bitta ixtiyoriy belgini bildiradi.",
    "titleEn": "list retrieve character pattern Qidiruvi",
    "titleRu": "список получить символ шаблон Qidiruvi",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `home_base`. Filter conditions: `registration` starts with `'G-SKB'` followed by exactly 1 character(s). Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `home_base`. Условия отбора: `registration` начинается с `'G-SKB'` и ещё ровно 1 симв.. Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`'G-SKB_'` at end one ixtiyoriy character bildiradi.",
    "hintRu": "`'G-SKB_'` в конце один ixtiyoriy символ bildiradi.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 57,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mantiqiy Ustuvorlik Tuzog'i: Qavslari",
    "story": "`AND` har doim `OR` dan oldin bajariladi! Agar qavs qo'yilmasa, maosh sharti faqat ikkinchi harfga ta'sir qilib qoladi.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `salary`. Shart(lar): `salary` qiymati 30000 dan katta; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz)). Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `salary`. Shart(lar): `salary` qiymati 30000 dan katta; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz)). Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`OR` shartlarini albatta `(...)` qavslar ichiga oling!",
    "titleEn": "Mantiqiy Ustuvorlik trap: parentheses",
    "titleRu": "Mantiqiy Ustuvorlik ловушка: скобки",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `salary`. Filter conditions: `salary` is greater than 30000; (`last_name` contains `'a'` (case-insensitive) OR `last_name` contains `'d'` (case-insensitive)). Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `salary`. Условия отбора: `salary` больше 30000; (`last_name` содержит `'a'` (без учёта регистра) ИЛИ `last_name` содержит `'d'` (без учёта регистра)). Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`OR` condition albatta `(...)` parentheses into retrieve!",
    "hintRu": "`OR` условие albatta `(...)` скобки внутрь получить!",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 58,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Familiyasi '-ov' yoki '-ova' Bilan Tugaydigan Xodimlar",
    "story": "Familiya oxiridagi qo'shimchalar bo'yicha xodimlarni topamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`. Shart(lar): (`last_name` `'ov'` bilan tugaydigan (katta-kichik harf farqsiz) yoki `last_name` `'ova'` bilan tugaydigan (katta-kichik harf farqsiz)).\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`. Shart(lar): (`last_name` `'ov'` bilan tugaydigan (katta-kichik harf farqsiz) yoki `last_name` `'ova'` bilan tugaydigan (katta-kichik harf farqsiz)).\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Ikkita `LIKE` shartini `OR` bilan yozing.",
    "titleEn": "last name '-ov' or '-ova' with ending employees",
    "titleRu": "фамилия '-ov' или '-ova' с заканчиваться сотрудники",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `base_airport`. Filter conditions: (`last_name` ends with `'ov'` (case-insensitive) OR `last_name` ends with `'ova'` (case-insensitive)).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `base_airport`. Условия отбора: (`last_name` оканчивается на `'ov'` (без учёта регистра) ИЛИ `last_name` оканчивается на `'ova'` (без учёта регистра)).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "two `LIKE` condition `OR` with write.",
    "hintRu": "два `LIKE` условие `OR` с написать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 59,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "(Boeing va Airbus Modellar)",
    "story": "`'A3%'` yoki `'B7%'` turlaridan faqat `200` yoki `300` seriyalarini topamiz.",
    "taskUz": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`. Shart(lar): `manufacturer` ('Airbus', 'Boeing') lardan biri; (`model` `'-200'` bilan tugaydigan yoki `model` `'-300'` bilan tugaydigan). Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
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
    "task": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`. Shart(lar): `manufacturer` ('Airbus', 'Boeing') lardan biri; (`model` `'-200'` bilan tugaydigan yoki `model` `'-300'` bilan tugaydigan). Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "explanation": "`(model LIKE '%-200' OR model LIKE '%-300')` qavslarini unutmang.",
    "titleEn": "IN and together (Boeing and Airbus model)",
    "titleRu": "IN и совместно (Boeing и Airbus модель)",
    "taskEn": "From `aircraft_type`, output: `type_code`, `manufacturer`, `model`. Filter conditions: `manufacturer` is one of ('Airbus', 'Boeing'); (`model` ends with `'-200'` OR `model` ends with `'-300'`). Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "Из `aircraft_type` выведите: `type_code`, `manufacturer`, `model`. Условия отбора: `manufacturer` входит в ('Airbus', 'Boeing'); (`model` оканчивается на `'-200'` ИЛИ `model` оканчивается на `'-300'`). Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type`",
    "hintEn": "`(model LIKE '%-200' OR model LIKE '%-300')` parentheses unutmang.",
    "hintRu": "`(model LIKE '%-200' OR model LIKE '%-300')` скобки unutmang.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 60,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Kichik Harfga O'tkazish",
    "story": "Bazadagi katta harfli `job_title` larni hisobot uchun kichik harfga aylantiramiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title` kichik harflarda (`job_lower`). Shart(lar): `base_airport` qiymati 'TAS' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title` kichik harflarda (`job_lower`). Shart(lar): `base_airport` qiymati 'TAS' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`LOWER(job_title) AS job_lower` ishlating.",
    "titleEn": "lowercase",
    "titleRu": "в нижний регистр",
    "taskEn": "From `employee`, output: `last_name`, `job_title` in lowercase (`job_lower`). Filter conditions: `base_airport` equals 'TAS'. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title` в нижнем регистре (`job_lower`). Условия отбора: `base_airport` равно 'TAS'. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`LOWER(job_title) AS job_lower` use.",
    "hintRu": "`LOWER(job_title) AS job_lower` использовать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 61,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Katta Harfga O'tkazish",
    "story": "Pasport formatida familiyani to'liq bosh harflarda ko'rsatish talab etiladi.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda (`upper_surname`), `first_name`. Shart(lar): `job_title` qiymati 'MANAGER' ga teng. Natijani `upper_surname` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda (`upper_surname`), `first_name`. Shart(lar): `job_title` qiymati 'MANAGER' ga teng. Natijani `upper_surname` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`UPPER(last_name)` funksiyasidan foydalaning.",
    "titleEn": "uppercase",
    "titleRu": "в верхний регистр",
    "taskEn": "From `employee`, output: `last_name` in uppercase (`upper_surname`), `first_name`. Filter conditions: `job_title` equals 'MANAGER'. Sort results by `upper_surname` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре (`upper_surname`), `first_name`. Условия отбора: `job_title` равно 'MANAGER'. Отсортируйте результат по `upper_surname` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`UPPER(last_name)` function use.",
    "hintRu": "`UPPER(last_name)` функция использовать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 62,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Belgilar Soni",
    "story": "Familiyadagi harflar sonini hisoblab, eng uzun familiyalarni topamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `last_name` uzunligi (belgilar soni) (`name_len`). Shart(lar): `job_title` qiymati 'CABIN CREW' ga teng. Natijani `name_len` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `last_name` uzunligi (belgilar soni) (`name_len`). Shart(lar): `job_title` qiymati 'CABIN CREW' ga teng. Natijani `name_len` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`LENGTH(last_name)` va ikki darajali saralash ishlating.",
    "titleEn": "character count",
    "titleRu": "символ количество",
    "taskEn": "From `employee`, output: `last_name`, character length of `last_name` (`name_len`). Filter conditions: `job_title` equals 'CABIN CREW'. Sort results by `name_len` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, длина строки `last_name` (`name_len`). Условия отбора: `job_title` равно 'CABIN CREW'. Отсортируйте результат по `name_len` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`LENGTH(last_name)` and two level sort use.",
    "hintRu": "`LENGTH(last_name)` и два уровень сортировать использовать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 63,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Birinchi Harfni Olish",
    "story": "Bosh harf (initsial) yaratish uchun satr boshidan 1 ta belgi kesib olamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` ning boshidagi 1 ta belgisi (`initial`), `last_name`. Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` ning boshidagi 1 ta belgisi (`initial`), `last_name`. Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`LEFT(first_name, 1)` chapdan 1 ta belgi oladi.",
    "titleEn": "first letter retrieve",
    "titleRu": "первый буква получить",
    "taskEn": "From `employee`, output: first 1 character(s) of `first_name` (`initial`), `last_name`. Filter conditions: `job_title` equals 'CAPTAIN'. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: первые 1 симв. из `first_name` (`initial`), `last_name`. Условия отбора: `job_title` равно 'CAPTAIN'. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`LEFT(first_name, 1)` left 1 ta character retrieve.",
    "hintRu": "`LEFT(first_name, 1)` левый 1 ta символ получить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 64,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Oxirgi Belgilarni Olish",
    "story": "Samolyot registratsiyasining oxirgi 2 ta harfini (`AA`, `AB`, `EB`) ajratib olamiz.",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `registration` ning oxiridagi 2 ta belgisi (`tail_suffix`). Shart(lar): `home_base` qiymati 'MAN' ga teng. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `registration` ning oxiridagi 2 ta belgisi (`tail_suffix`). Shart(lar): `home_base` qiymati 'MAN' ga teng. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`RIGHT(registration, 2)` o'ngdan 2 ta belgi oladi.",
    "titleEn": "last character retrieve",
    "titleRu": "последний символ получить",
    "taskEn": "From `aircraft`, output: `registration`, last 2 character(s) of `registration` (`tail_suffix`). Filter conditions: `home_base` equals 'MAN'. Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, последние 2 симв. из `registration` (`tail_suffix`). Условия отбора: `home_base` равно 'MAN'. Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`RIGHT(registration, 2)` right 2 ta character retrieve.",
    "hintRu": "`RIGHT(registration, 2)` правый 2 ta символ получить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 65,
    "sector": 2,
    "difficulty": "Sektor 2 • Oson",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Matnni Kesish",
    "story": "PostgreSQL da `SUBSTRING(str, 2)` 2-belgidan oxirigacha bo'lgan qismni oladi (1-dan boshlanadi!).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `first_name` ning 2-belgisidan boshlab oxirigacha qismi kichik harflarda (`rest_of_name`). Shart(lar): `job_title` qiymati 'ANALYST' ga teng.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `first_name` ning 2-belgisidan boshlab oxirigacha qismi kichik harflarda (`rest_of_name`). Shart(lar): `job_title` qiymati 'ANALYST' ga teng.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`SUBSTRING(first_name, 2)` 2-harfdan boshlab qolganini kesadi.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#65)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#65)",
    "taskEn": "From `employee`, output: `first_name`, substring of `first_name` starting at character 2 in lowercase (`rest_of_name`). Filter conditions: `job_title` equals 'ANALYST'.\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, подстрока `first_name` с 2-го символа в нижнем регистре (`rest_of_name`). Условия отбора: `job_title` равно 'ANALYST'.\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`SUBSTRING(first_name, 2)` 2-harfdan starting qolganini kesadi.",
    "hintRu": "`SUBSTRING(first_name, 2)` 2-harfdan начинаться qolganini kesadi.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 66,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Aeroportlar: Matn formatlash va qidiruv (#66)",
    "story": "Shaharning nomi va aeroport kodini bitta ustunda `Tashkent (TAS)` shaklida chiqaramiz.",
    "taskUz": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `city` ortidan qavs ichida `airport_code` ni qo'shib birlashtirilgan yozuv (`'city (airport_code)'` ko'rinishida) (`label`). Shart(lar): `country_code` qiymati 'UZ' ga teng. Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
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
    "task": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `city` ortidan qavs ichida `airport_code` ni qo'shib birlashtirilgan yozuv (`'city (airport_code)'` ko'rinishida) (`label`). Shart(lar): `country_code` qiymati 'UZ' ga teng. Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
    "explanation": "`||` operatori orqali matnlarni ulang.",
    "titleEn": "Airports: Text Formatting & Pattern Filtering (#66)",
    "titleRu": "оператор с текст объединение",
    "taskEn": "From `airport`, output: `city` and `airport_code` joined with parentheses (formatted as `'city (airport_code)'`) (`label`). Filter conditions: `country_code` equals 'UZ'. Sort results by `airport_code` (ascending).\n\n📋 **Source Table(s):** `airport`",
    "taskRu": "Из `airport` выведите: `city` и в скобках `airport_code` (в формате `'city (airport_code)'`) (`label`). Условия отбора: `country_code` равно 'UZ'. Отсортируйте результат по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport`",
    "hintEn": "`||` operator using text join.",
    "hintRu": "`||` оператор через текст соединить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 67,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Ism-Familiya",
    "story": "Endi `||` o'rniga `CONCAT()` funksiyasini mashq qilamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`full_name`), `job_title`. Shart(lar): `base_airport` qiymati 'EDI' ga teng. Natijani `full_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`full_name`), `job_title`. Shart(lar): `base_airport` qiymati 'EDI' ga teng. Natijani `full_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`CONCAT(first_name, ' ', last_name)` yozing.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#67)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#67)",
    "taskEn": "From `employee`, output: `first_name` and `last_name` joined with a space (`' '`) between them (`full_name`), `job_title`. Filter conditions: `base_airport` equals 'EDI'. Sort results by `full_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name` и `last_name`, объединённые через пробел (`' '`) (`full_name`), `job_title`. Условия отбора: `base_airport` равно 'EDI'. Отсортируйте результат по `full_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`CONCAT(first_name, ' ', last_name)` write.",
    "hintRu": "`CONCAT(first_name, ' ', last_name)` написать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 68,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Title Case Formatlash: Bosh Harf Kichik Harflar",
    "story": "Mock Q2 ning muhim qismi: `UPPER(LEFT(s, 1)) || LOWER(SUBSTRING(s, 2))` yordamida so'zni chiroyli bosh harf bilan yozamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` (1-harfi katta, qolgani kichik harflarda) (`formatted_first`), `last_name`. Shart(lar): `job_title` qiymati 'DISPATCHER' ga teng.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` (1-harfi katta, qolgani kichik harflarda) (`formatted_first`), `last_name`. Shart(lar): `job_title` qiymati 'DISPATCHER' ga teng.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Birinchi harfni `UPPER(LEFT(..., 1))`, qolganini `LOWER(SUBSTRING(..., 2))` bilan oling.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#68)",
    "titleRu": "Title Case форматирование: начало буква меньше буква",
    "taskEn": "From `employee`, output: `first_name` in Title Case (1st letter uppercase, rest lowercase) (`formatted_first`), `last_name`. Filter conditions: `job_title` equals 'DISPATCHER'.\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name` (1-я буква заглавная, остальные строчные) (`formatted_first`), `last_name`. Условия отбора: `job_title` равно 'DISPATCHER'.\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "first letter `UPPER(LEFT(..., 1))`, qolganini `LOWER(SUBSTRING(..., 2))` with retrieve.",
    "hintRu": "первый буква `UPPER(LEFT(..., 1))`, qolganini `LOWER(SUBSTRING(..., 2))` с получить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 69,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "LASTNAME, Firstname Formatida Xodim Ismi",
    "story": "Rasmiy guvohnomalar uchun familiya katta harfda, vergul-bo'shliq va ism Title Case da chiqishi kerak.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `salary`. Shart(lar): `base_airport` qiymati 'TAS' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `salary`. Shart(lar): `base_airport` qiymati 'TAS' ga teng. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Bo'shliqli ustun nomi (alias) uchun qo'shtirnoq `\"Employee\"` ishlating.",
    "titleEn": "LASTNAME, Firstname in format employees first name",
    "titleRu": "LASTNAME, Firstname в формате сотрудники имя",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `salary`. Filter conditions: `base_airport` equals 'TAS'. Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `salary`. Условия отбора: `base_airport` равно 'TAS'. Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "space columns nomi (alias) for qo'shtirnoq `\"Employee\"` use.",
    "hintRu": "пробел столбцы nomi (псевдоним) для qo'shtirnoq `\"Employee\"` использовать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 70,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Familiyasi Uzunligi 7 Harfdan Ko'p Bo'lganlar",
    "story": "Uzun familiyali xodimlar guvohnoma shriftiga sig'ishini tekshiramiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `last_name` uzunligi (belgilar soni) (`name_len`). Shart(lar): `last_name` uzunligi (belgilar soni) qiymati 7 dan katta. Natijani `name_len` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `last_name` uzunligi (belgilar soni) (`name_len`). Shart(lar): `last_name` uzunligi (belgilar soni) qiymati 7 dan katta. Natijani `name_len` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`WHERE LENGTH(last_name) > 7` deb filtrlang.",
    "titleEn": "last name 7 letter many with matching",
    "titleRu": "фамилия длина 7 буква много с",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, character length of `last_name` (`name_len`). Filter conditions: character length of `last_name` is greater than 7. Sort results by `name_len` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, длина строки `last_name` (`name_len`). Условия отбора: длина строки `last_name` больше 7. Отсортируйте результат по `name_len` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`WHERE LENGTH(last_name) > 7` as filter.",
    "hintRu": "`WHERE LENGTH(last_name) > 7` как фильтровать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 71,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Shahri va Nomi Bir Xil Bo'lmagan Aeroportlar",
    "story": "Ba'zi aeroportlarning nomi shunchaki shahar nomiga teng (masalan, `'Almaty'`), ba'zilari esa kengaytirilgan.",
    "taskUz": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `airport_name`. Shart(lar): `airport_name` qiymati city ga teng emas; `country_code` ('GB', 'US', 'UZ') lardan biri. Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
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
    "task": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `airport_name`. Shart(lar): `airport_name` qiymati city ga teng emas; `country_code` ('GB', 'US', 'UZ') lardan biri. Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
    "explanation": "`WHERE airport_name <> city AND country_code IN ('GB', 'US', 'UZ')`.",
    "titleEn": "Airports: Filtering & Sorting Report (#71)",
    "titleRu": "Аэропорты: Фильтрация и сортировка данных (#71)",
    "taskEn": "From `airport`, output: `airport_code`, `city`, `airport_name`. Filter conditions: `airport_name` is not equal to city; `country_code` is one of ('GB', 'US', 'UZ'). Sort results by `airport_code` (ascending).\n\n📋 **Source Table(s):** `airport`",
    "taskRu": "Из `airport` выведите: `airport_code`, `city`, `airport_name`. Условия отбора: `airport_name` не равно city; `country_code` входит в ('GB', 'US', 'UZ'). Отсортируйте результат по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport`",
    "hintEn": "`WHERE airport_name <> city AND country_code IN ('GB', 'US', 'UZ')`.",
    "hintRu": "`WHERE airport_name <> city AND country_code IN ('GB', 'US', 'UZ')`.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 72,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Kodi 'SK10' Bilan Boshlanib, Oxiri '0' Tugaydigan Parvozlar",
    "story": "Raqami `'0'` bilan tugaydigan barcha `COMPLETED` parvozlarning namunasini ko'ramiz.",
    "taskUz": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`. Shart(lar): `flight_no` `'SK10'` bilan boshlanib, `'0'` bilan tugaydigan; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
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
    "task": "`flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure`. Shart(lar): `flight_no` `'SK10'` bilan boshlanib, `'0'` bilan tugaydigan; `status` qiymati 'COMPLETED' ga teng. Natijani `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight`",
    "explanation": "`'SK10%0'` boshlanishi va oxirini birga tekshiradi.",
    "titleEn": "code 'SK10' with Boshlanib, Oxiri '0' ending flights",
    "titleRu": "код 'SK10' с Boshlanib, Oxiri '0' заканчиваться рейсы",
    "taskEn": "From `flight`, output: `flight_no`, `scheduled_departure`. Filter conditions: `flight_no` starts with `'SK10'` and ends with `'0'`; `status` equals 'COMPLETED'. Sort results by `scheduled_departure` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Из `flight` выведите: `flight_no`, `scheduled_departure`. Условия отбора: `flight_no` начинается с `'SK10'` и оканчивается на `'0'`; `status` равно 'COMPLETED'. Отсортируйте результат по `scheduled_departure` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `flight`",
    "hintEn": "`'SK10%0'` boshlanishi and oxirini together check.",
    "hintRu": "`'SK10%0'` boshlanishi и oxirini вместе проверить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 73,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Ismi Va Familiyasida Bir Xil Harf Qatnashganlar ('e')",
    "story": "Ham `first_name`, ham `last_name` da `'e'` harfi bor xodimlarni topamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `first_name` tarkibida `'e'` qatnashgan (katta-kichik harf farqsiz); `last_name` tarkibida `'e'` qatnashgan (katta-kichik harf farqsiz). Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `first_name` tarkibida `'e'` qatnashgan (katta-kichik harf farqsiz); `last_name` tarkibida `'e'` qatnashgan (katta-kichik harf farqsiz). Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Ikkala ustunga ham `LOWER(...) LIKE '%e%'` qo'llang.",
    "titleEn": "first name and last name a one same letter containing ('e')",
    "titleRu": "мя и фамилия один одинаковый буква содержащий ('e')",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `job_title`. Filter conditions: `first_name` contains `'e'` (case-insensitive); `last_name` contains `'e'` (case-insensitive). Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `job_title`. Условия отбора: `first_name` содержит `'e'` (без учёта регистра); `last_name` содержит `'e'` (без учёта регистра). Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "both columns also `LOWER(...) LIKE '%e%'` apply.",
    "hintRu": "оба столбцы также `LOWER(...) LIKE '%e%'` применить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 74,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Initsial va Familiya: 'E. WHITFIELD'",
    "story": "Samolyot bort jurnali uchun qisqa kapitan imzosi kerak.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` ning boshidagi 1 ta belgisi va `last_name` katta harflarda qiymatlarini o'rtasiga `'. '` qo'yib ketma-ket birlashtirilgan yozuv (`crew_tag`), `base_airport`. Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `crew_tag` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` ning boshidagi 1 ta belgisi va `last_name` katta harflarda qiymatlarini o'rtasiga `'. '` qo'yib ketma-ket birlashtirilgan yozuv (`crew_tag`), `base_airport`. Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Natijani `crew_tag` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`LEFT(first_name, 1) || '. ' || UPPER(last_name)` ko'rinishida ulang.",
    "titleEn": "initials and last name: 'E. WHITFIELD'",
    "titleRu": "нициалы и фамилия: 'E. WHITFIELD'",
    "taskEn": "From `employee`, output: first 1 character(s) of `first_name` and `last_name` in uppercase joined with `'. '` between them (`crew_tag`), `base_airport`. Filter conditions: `job_title` equals 'CAPTAIN'. Sort results by `crew_tag` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: первые 1 симв. из `first_name` и `last_name` в верхнем регистре, объединённые через `'. '` (`crew_tag`), `base_airport`. Условия отбора: `job_title` равно 'CAPTAIN'. Отсортируйте результат по `crew_tag` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`LEFT(first_name, 1) || '. ' || UPPER(last_name)` formatted as join.",
    "hintRu": "`LEFT(first_name, 1) || '. ' || UPPER(last_name)` в виде соединить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 75,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Model Nomining Birinchi 4 ta Belgisi",
    "story": "Samolyot modellarining qisqa prefikslarini (`A320`, `737-`, `787-`) ajratamiz.",
    "taskUz": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `model` ning boshidagi 4 ta belgisi (`model_prefix`), `model` uzunligi (belgilar soni) (`model_len`). Natijani `model_len` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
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
    "task": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `model` ning boshidagi 4 ta belgisi (`model_prefix`), `model` uzunligi (belgilar soni) (`model_len`). Natijani `model_len` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "explanation": "`LEFT(model, 4)` va `LENGTH(model)` ishlating.",
    "titleEn": "Aircraft Types: Text Formatting & Pattern Filtering (#75)",
    "titleRu": "Типы самолётов: Форматирование текста и поиск (#75)",
    "taskEn": "From `aircraft_type`, output: `type_code`, `model`, first 4 character(s) of `model` (`model_prefix`), character length of `model` (`model_len`). Sort results by `model_len` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "Из `aircraft_type` выведите: `type_code`, `model`, первые 4 симв. из `model` (`model_prefix`), длина строки `model` (`model_len`). Отсортируйте результат по `model_len` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type`",
    "hintEn": "`LEFT(model, 4)` and `LENGTH(model)` use.",
    "hintRu": "`LEFT(model, 4)` и `LENGTH(model)` использовать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 76,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Nomzodlar Ro'yxati: Kichik Harfdagi Lavozim va Uzunlik",
    "story": "`job_applicant` jadvalidan 2019-yildan keyingi nomzodlarning formatlangan ismini chiqaramiz.",
    "taskUz": "`job_applicant` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Candidate`), `job_title` kichik harflarda (`job`), `last_name` uzunligi (belgilar soni) (`len`). Shart(lar): `applied_date` qiymati `'2019-01-01'` dan katta yoki teng. Natijani `len` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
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
    "task": "`job_applicant` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Candidate`), `job_title` kichik harflarda (`job`), `last_name` uzunligi (belgilar soni) (`len`). Shart(lar): `applied_date` qiymati `'2019-01-01'` dan katta yoki teng. Natijani `len` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
    "explanation": "`UPPER(last_name) || ', ' || first_name` va `LOWER(job_title)` yozing.",
    "titleEn": "applicants list: smaller letter job roles and",
    "titleRu": "кандидаты список: меньше буква должности и длина",
    "taskEn": "From `job_applicant`, output: `last_name` in uppercase and `first_name` joined with `', '` between them (`Candidate`), `job_title` in lowercase (`job`), character length of `last_name` (`len`). Filter conditions: `applied_date` is greater than or equal to `'2019-01-01'`. Sort results by `len` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `job_applicant`",
    "taskRu": "Из `job_applicant` выведите: `last_name` в верхнем регистре и `first_name`, объединённые через `', '` (`Candidate`), `job_title` в нижнем регистре (`job`), длина строки `last_name` (`len`). Условия отбора: `applied_date` больше или равно `'2019-01-01'`. Отсортируйте результат по `len` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `job_applicant`",
    "hintEn": "`UPPER(last_name) || ', ' || first_name` and `LOWER(job_title)` write.",
    "hintRu": "`UPPER(last_name) || ', ' || first_name` и `LOWER(job_title)` написать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 77,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Ikkita Mintaqa va Aniq Boshlanuvchi Davlatlar",
    "story": "`Asia` yoki `Central Asia` mintaqasida joylashgan, nomi `'K'`, `'U'` yoki `'J'` dan boshlanuvchi davlatlar.",
    "taskUz": "`country` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_code`, `country_name`, `region`. Shart(lar): `region` ('Asia', 'Central Asia') lardan biri; (`country_name` `'K'` bilan boshlanadigan yoki `country_name` `'U'` bilan boshlanadigan yoki `country_name` `'J'` bilan boshlanadigan). Natijani `country_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country`",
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
    "task": "`country` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_code`, `country_name`, `region`. Shart(lar): `region` ('Asia', 'Central Asia') lardan biri; (`country_name` `'K'` bilan boshlanadigan yoki `country_name` `'U'` bilan boshlanadigan yoki `country_name` `'J'` bilan boshlanadigan). Natijani `country_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country`",
    "explanation": "`OR` larni qavsga oling.",
    "titleEn": "two Mintaqa and exact Boshlanuvchi countries",
    "titleRu": "два Mintaqa и точный Boshlanuvchi страны",
    "taskEn": "From `country`, output: `country_code`, `country_name`, `region`. Filter conditions: `region` is one of ('Asia', 'Central Asia'); (`country_name` starts with `'K'` OR `country_name` starts with `'U'` OR `country_name` starts with `'J'`). Sort results by `country_name` (ascending).\n\n📋 **Source Table(s):** `country`",
    "taskRu": "Из `country` выведите: `country_code`, `country_name`, `region`. Условия отбора: `region` входит в ('Asia', 'Central Asia'); (`country_name` начинается с `'K'` ИЛИ `country_name` начинается с `'U'` ИЛИ `country_name` начинается с `'J'`). Отсортируйте результат по `country_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `country`",
    "hintEn": "`OR` parentheses retrieve.",
    "hintRu": "`OR` скобки получить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 78,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Veb va Mobil Kanallar Ref Kodi Formatlash",
    "story": "`WEB` yoki `MOBILE` orqali qilingan `CANCELLED` bronlar tahlil qilinmoqda.",
    "taskUz": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `channel` kichik harflarda (`ch`), `booking_ref` ning boshidagi 3 ta belgisi (`prefix`), `total_amount`. Shart(lar): `channel` ('WEB', 'MOBILE') lardan biri; `status` qiymati 'CANCELLED' ga teng. Natijani `total_amount` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking`",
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
    "task": "`booking` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_ref`, `channel` kichik harflarda (`ch`), `booking_ref` ning boshidagi 3 ta belgisi (`prefix`), `total_amount`. Shart(lar): `channel` ('WEB', 'MOBILE') lardan biri; `status` qiymati 'CANCELLED' ga teng. Natijani `total_amount` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking`",
    "explanation": "`IN ('WEB', 'MOBILE') AND status = 'CANCELLED'`.",
    "titleEn": "Veb and Mobil Kanallar Ref code formatting",
    "titleRu": "Veb и Mobil Kanallar Ref код форматирование",
    "taskEn": "From `booking`, output: `booking_ref`, `channel` in lowercase (`ch`), first 3 character(s) of `booking_ref` (`prefix`), `total_amount`. Filter conditions: `channel` is one of ('WEB', 'MOBILE'); `status` equals 'CANCELLED'. Sort results by `total_amount` (descending).\n\n📋 **Source Table(s):** `booking`",
    "taskRu": "Из `booking` выведите: `booking_ref`, `channel` в нижнем регистре (`ch`), первые 3 симв. из `booking_ref` (`prefix`), `total_amount`. Условия отбора: `channel` входит в ('WEB', 'MOBILE'); `status` равно 'CANCELLED'. Отсортируйте результат по `total_amount` (по убыванию).\n\n📋 **Исходные таблицы:** `booking`",
    "hintEn": "`IN ('WEB', 'MOBILE') AND status = 'CANCELLED'`.",
    "hintRu": "`IN ('WEB', 'MOBILE') AND status = 'CANCELLED'`.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 79,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Email Domenini Tekshirish",
    "story": "Mavjud email manzilli yo'lovchilarning ismlarini formatlaymiz (`LIMIT 20`).",
    "taskUz": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`passenger_name`), `email` kichik harflarda (`email_lower`). Shart(lar): `email` `'@example.com'` bilan tugaydigan; `country_code` ('GB', 'UZ', 'US') lardan biri. Natijani `passenger_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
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
    "task": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`passenger_name`), `email` kichik harflarda (`email_lower`). Shart(lar): `email` `'@example.com'` bilan tugaydigan; `country_code` ('GB', 'UZ', 'US') lardan biri. Natijani `passenger_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "explanation": "`email LIKE '%@example.com' AND country_code IN (...)`.",
    "titleEn": "Passengers: Text Formatting & Pattern Filtering (#79)",
    "titleRu": "Пассажиры: Форматирование текста и поиск (#79)",
    "taskEn": "From `passenger`, output: `last_name` in uppercase and `first_name` joined with `', '` between them (`passenger_name`), `email` in lowercase (`email_lower`). Filter conditions: `email` ends with `'@example.com'`; `country_code` is one of ('GB', 'UZ', 'US'). Sort results by `passenger_id` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `passenger`",
    "taskRu": "Из `passenger` выведите: `last_name` в верхнем регистре и `first_name`, объединённые через `', '` (`passenger_name`), `email` в нижнем регистре (`email_lower`). Условия отбора: `email` оканчивается на `'@example.com'`; `country_code` входит в ('GB', 'UZ', 'US'). Отсортируйте результат по `passenger_id` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `passenger`",
    "hintEn": "`email LIKE '%@example.com' AND country_code IN (...)`.",
    "hintRu": "`email LIKE '%@example.com' AND country_code IN (...)`.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 80,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Bo'shliqsiz Lavozimlar va Bo'shliqli Lavozimlar",
    "story": "Nomi ikki so'zdan iborat (`LIKE '% %'`) lavozimlardagi xodimlar (`FIRST OFFICER`, `CABIN CREW`).",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title` kichik harflarda (`role`), `job_title` uzunligi (belgilar soni) (`role_len`), `salary`. Shart(lar): `job_title` tarkibida `' '` qatnashgan; `salary` qiymati 27000 dan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title` kichik harflarda (`role`), `job_title` uzunligi (belgilar soni) (`role_len`), `salary`. Shart(lar): `job_title` tarkibida `' '` qatnashgan; `salary` qiymati 27000 dan katta. Natijani `salary` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`job_title LIKE '% %'` ikki so'zli lavozimlarni topadi.",
    "titleEn": "space job roles and space job roles",
    "titleRu": "пробел должности и пробел должности",
    "taskEn": "From `employee`, output: `last_name`, `job_title` in lowercase (`role`), character length of `job_title` (`role_len`), `salary`. Filter conditions: `job_title` contains `' '`; `salary` is greater than 27000. Sort results by `salary` (descending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title` в нижнем регистре (`role`), длина строки `job_title` (`role_len`), `salary`. Условия отбора: `job_title` содержит `' '`; `salary` больше 27000. Отсортируйте результат по `salary` (по убыванию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`job_title LIKE '% %'` two so'zli job roles find.",
    "hintRu": "`job_title LIKE '% %'` два so'zli должности найти.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 81,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Registratsiya Seriyasini Ajratish",
    "story": "`G-SKAA` dagi 3-belgidan 2 ta belgi (`SK`) yoki 5-belgidan oxirigacha (`AA`) ni ajratamiz.",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `registration` ning 5-belgisidan boshlab 2 ta belgisi (`unit_code`), `home_base`. Shart(lar): `status` qiymati 'ACTIVE' ga teng; `home_base` ('MAN', 'EDI') lardan biri. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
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
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `registration` ning 5-belgisidan boshlab 2 ta belgisi (`unit_code`), `home_base`. Shart(lar): `status` qiymati 'ACTIVE' ga teng; `home_base` ('MAN', 'EDI') lardan biri. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`SUBSTRING(registration, 5, 2)` 5-o'rindan 2 ta belgi oladi.",
    "titleEn": "Aircraft: Text Formatting & Pattern Filtering (#81)",
    "titleRu": "Самолёты: Форматирование текста и поиск (#81)",
    "taskEn": "From `aircraft`, output: `registration`, 2 character(s) of `registration` starting at position 5 (`unit_code`), `home_base`. Filter conditions: `status` equals 'ACTIVE'; `home_base` is one of ('MAN', 'EDI'). Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, 2 симв. из `registration` начиная с позиции 5 (`unit_code`), `home_base`. Условия отбора: `status` равно 'ACTIVE'; `home_base` входит в ('MAN', 'EDI'). Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`SUBSTRING(registration, 5, 2)` 5-o'rindan 2 ta character retrieve.",
    "hintRu": "`SUBSTRING(registration, 5, 2)` 5-o'rindan 2 ta символ получить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 82,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Airbus Turlari",
    "story": "Airbus samolyotlari katalogi uchun kod va modelni birlashtiramiz.",
    "taskUz": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `manufacturer` katta harflarda va `model` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`full_model`), `model` uzunligi (belgilar soni) (`len`). Shart(lar): `manufacturer` qiymati 'Airbus' ga teng. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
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
    "task": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `manufacturer` katta harflarda va `model` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`full_model`), `model` uzunligi (belgilar soni) (`len`). Shart(lar): `manufacturer` qiymati 'Airbus' ga teng. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "explanation": "`UPPER(manufacturer) || ' ' || model` yozing.",
    "titleEn": "Airbus type",
    "titleRu": "Airbus тип",
    "taskEn": "From `aircraft_type`, output: `manufacturer` in uppercase and `model` joined with a space (`' '`) between them (`full_model`), character length of `model` (`len`). Filter conditions: `manufacturer` equals 'Airbus'. Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "Из `aircraft_type` выведите: `manufacturer` в верхнем регистре и `model`, объединённые через пробел (`' '`) (`full_model`), длина строки `model` (`len`). Условия отбора: `manufacturer` равно 'Airbus'. Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type`",
    "hintEn": "`UPPER(manufacturer) || ' ' || model` write.",
    "hintRu": "`UPPER(manufacturer) || ' ' || model` написать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 83,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Xodim Ismi va Familiyasi Jami Uzunligi",
    "story": "Eng uzun to'liq ismli (ism + familiya) xodimlarni topamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`crew_name`), `first_name` uzunligi (belgilar soni) va `last_name` uzunligi (belgilar soni) yig'indisi (`total_chars`). Shart(lar): `job_title` ('CAPTAIN', 'FIRST OFFICER') lardan biri. Natijani `total_chars` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`crew_name`), `first_name` uzunligi (belgilar soni) va `last_name` uzunligi (belgilar soni) yig'indisi (`total_chars`). Shart(lar): `job_title` ('CAPTAIN', 'FIRST OFFICER') lardan biri. Natijani `total_chars` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`LENGTH(first_name) + LENGTH(last_name)` qo'shing.",
    "titleEn": "employees first name and last name total",
    "titleRu": "сотрудники имя и фамилия итого длина",
    "taskEn": "From `employee`, output: `first_name` and `last_name` joined with a space (`' '`) between them (`crew_name`), sum of character length of `first_name` and character length of `last_name` (`total_chars`). Filter conditions: `job_title` is one of ('CAPTAIN', 'FIRST OFFICER'). Sort results by `total_chars` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name` и `last_name`, объединённые через пробел (`' '`) (`crew_name`), сумма (длина строки `first_name` и длина строки `last_name`) (`total_chars`). Условия отбора: `job_title` входит в ('CAPTAIN', 'FIRST OFFICER'). Отсортируйте результат по `total_chars` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`LENGTH(first_name) + LENGTH(last_name)` add.",
    "hintRu": "`LENGTH(first_name) + LENGTH(last_name)` добавить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 84,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Texnik Xizmat Turidan Qisqa Kod",
    "story": "`C-CHECK`, `B-CHECK`, `AOG` kodlarining bosh qismini va oxirini tahlil qilamiz.",
    "taskUz": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type` ning boshidagi 1 ta belgisi (`check_tier`), `cost`. Shart(lar): `event_type` ('A-CHECK', 'B-CHECK', 'C-CHECK') lardan biri; `cost` qiymati 50000 dan katta. Natijani `cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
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
    "task": "`maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `event_id`, `event_type` ning boshidagi 1 ta belgisi (`check_tier`), `cost`. Shart(lar): `event_type` ('A-CHECK', 'B-CHECK', 'C-CHECK') lardan biri; `cost` qiymati 50000 dan katta. Natijani `cost` bo'yicha kamayish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event`",
    "explanation": "`LEFT(event_type, 1)` birinchi harfini beradi.",
    "titleEn": "technical service type Qisqa code",
    "titleRu": "технический обслуживание тип Qisqa код",
    "taskEn": "From `maintenance_event`, output: `event_id`, first 1 character(s) of `event_type` (`check_tier`), `cost`. Filter conditions: `event_type` is one of ('A-CHECK', 'B-CHECK', 'C-CHECK'); `cost` is greater than 50000. Sort results by `cost` (descending).\n\n📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "Из `maintenance_event` выведите: `event_id`, первые 1 симв. из `event_type` (`check_tier`), `cost`. Условия отбора: `event_type` входит в ('A-CHECK', 'B-CHECK', 'C-CHECK'); `cost` больше 50000. Отсортируйте результат по `cost` (по убыванию).\n\n📋 **Исходные таблицы:** `maintenance_event`",
    "hintEn": "`LEFT(event_type, 1)` first letter give.",
    "hintRu": "`LEFT(event_type, 1)` первый буква дать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 85,
    "sector": 2,
    "difficulty": "Sektor 2 • O'rta",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Aeroport Kodu va Shahar: Bosh Harf Tekshiruvi",
    "story": "Kodi `'L'` yoki `'M'` bilan boshlanib, shahar nomida `'o'` harfi bor aeroportlar.",
    "taskUz": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `country_code`. Shart(lar): (`airport_code` `'L'` bilan boshlanadigan yoki `airport_code` `'M'` bilan boshlanadigan); `city` tarkibida `'o'` qatnashgan (katta-kichik harf farqsiz). Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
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
    "task": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `country_code`. Shart(lar): (`airport_code` `'L'` bilan boshlanadigan yoki `airport_code` `'M'` bilan boshlanadigan); `city` tarkibida `'o'` qatnashgan (katta-kichik harf farqsiz). Natijani `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
    "explanation": "`(airport_code LIKE 'L%' OR airport_code LIKE 'M%')` qavsi majburiy.",
    "titleEn": "Airports: Text Formatting & Pattern Filtering (#85)",
    "titleRu": "аэропорты Kodu и города: начало буква проверка",
    "taskEn": "From `airport`, output: `airport_code`, `city`, `country_code`. Filter conditions: (`airport_code` starts with `'L'` OR `airport_code` starts with `'M'`); `city` contains `'o'` (case-insensitive). Sort results by `airport_code` (ascending).\n\n📋 **Source Table(s):** `airport`",
    "taskRu": "Из `airport` выведите: `airport_code`, `city`, `country_code`. Условия отбора: (`airport_code` начинается с `'L'` ИЛИ `airport_code` начинается с `'M'`); `city` содержит `'o'` (без учёта регистра). Отсортируйте результат по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport`",
    "hintEn": "`(airport_code LIKE 'L%' OR airport_code LIKE 'M%')` parentheses majburiy.",
    "hintRu": "`(airport_code LIKE 'L%' OR airport_code LIKE 'M%')` скобки majburiy.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 86,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #1: ENGINEER va MANAGER Formatlash",
    "story": "Mock Q2 formatining muhandis va menejerlar uchun varianti.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('ENGINEER', 'MANAGER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'k'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 55000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('ENGINEER', 'MANAGER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'k'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 55000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Mock Q2 bilan bir xil struktura: `UPPER(...) || ', ' || UPPER(LEFT(...)) || LOWER(SUBSTRING(...))`.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#86)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#86)",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `job_title` in lowercase (`Job title`), character length of `last_name` (`Name length`), `salary`. Filter conditions: `job_title` is one of ('ENGINEER', 'MANAGER'); (`last_name` contains `'a'` (case-insensitive) OR `last_name` contains `'k'` (case-insensitive)); `salary` is greater than 55000. Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `job_title` в нижнем регистре (`Job title`), длина строки `last_name` (`Name length`), `salary`. Условия отбора: `job_title` входит в ('ENGINEER', 'MANAGER'); (`last_name` содержит `'a'` (без учёта регистра) ИЛИ `last_name` содержит `'k'` (без учёта регистра)); `salary` больше 55000. Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "Mock Q2 with a / one same struktura: `UPPER(...) || ', ' || UPPER(LEFT(...)) || LOWER(SUBSTRING(...))`.",
    "hintRu": "Mock Q2 с один одинаковый struktura: `UPPER(...) || ', ' || UPPER(LEFT(...)) || LOWER(SUBSTRING(...))`.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 87,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #2: CAPTAIN va FIRST OFFICER Formatlash",
    "story": "Uchuvchilar tarkibi uchun familiya uzunligi va maosh filtri.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('CAPTAIN', 'FIRST OFFICER') lardan biri; (`last_name` tarkibida `'o'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'e'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 60000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('CAPTAIN', 'FIRST OFFICER') AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%') AND salary > 60000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%')` yozing.",
    "tags": [
      "MOCK_Q2_DRILL",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('CAPTAIN', 'FIRST OFFICER') AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%') AND salary > 60000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('CAPTAIN', 'FIRST OFFICER') lardan biri; (`last_name` tarkibida `'o'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'e'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 60000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%')` yozing.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#87)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#87)",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `job_title` in lowercase (`Job title`), character length of `last_name` (`Name length`), `salary`. Filter conditions: `job_title` is one of ('CAPTAIN', 'FIRST OFFICER'); (`last_name` contains `'o'` (case-insensitive) OR `last_name` contains `'e'` (case-insensitive)); `salary` is greater than 60000. Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `job_title` в нижнем регистре (`Job title`), длина строки `last_name` (`Name length`), `salary`. Условия отбора: `job_title` входит в ('CAPTAIN', 'FIRST OFFICER'); (`last_name` содержит `'o'` (без учёта регистра) ИЛИ `last_name` содержит `'e'` (без учёта регистра)); `salary` больше 60000. Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%')` write.",
    "hintRu": "`AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%')` написать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 88,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #3: LHR va TAS Baza Xodimlari",
    "story": "LHR va TAS bazalaridagi, maoshi `40000` dan katta va familiyasida `'r'` yoki `'n'` harfi bor xodimlar.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `base_airport` ('LHR', 'TAS') lardan biri; (`last_name` tarkibida `'r'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'n'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 40000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE base_airport IN ('LHR', 'TAS') AND (LOWER(last_name) LIKE '%r%' OR LOWER(last_name) LIKE '%n%') AND salary > 40000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "Barcha 3 ta shartni `AND` bilan bog'lang, `OR` ni qavslang.",
    "tags": [
      "MOCK_Q2_DRILL",
      "BASE_AIRPORT"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE base_airport IN ('LHR', 'TAS') AND (LOWER(last_name) LIKE '%r%' OR LOWER(last_name) LIKE '%n%') AND salary > 40000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `base_airport` ('LHR', 'TAS') lardan biri; (`last_name` tarkibida `'r'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'n'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 40000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Barcha 3 ta shartni `AND` bilan bog'lang, `OR` ni qavslang.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#88)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#88)",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `job_title` in lowercase (`Job title`), character length of `last_name` (`Name length`), `salary`. Filter conditions: `base_airport` is one of ('LHR', 'TAS'); (`last_name` contains `'r'` (case-insensitive) OR `last_name` contains `'n'` (case-insensitive)); `salary` is greater than 40000. Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `job_title` в нижнем регистре (`Job title`), длина строки `last_name` (`Name length`), `salary`. Условия отбора: `base_airport` входит в ('LHR', 'TAS'); (`last_name` содержит `'r'` (без учёта регистра) ИЛИ `last_name` содержит `'n'` (без учёта регистра)); `salary` больше 40000. Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "all 3 ta condition `AND` with join, `OR` qavslang.",
    "hintRu": "все 3 ta условие `AND` с соединить, `OR` qavslang.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 89,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #4: Firstname va LASTNAME Aks Formatda",
    "story": "Ba'zida `Firstname LASTNAME` tartibi so'ralishi mumkin. Matn funksiyalarini teskari tartibda qo'llang.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` (1-harfi katta, qolgani kichik harflarda) va `last_name` katta harflarda qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`Staff Member`), `first_name` uzunligi (belgilar soni) (`first_len`), `salary`. Shart(lar): `job_title` ('DIRECTOR', 'MANAGER') lardan biri; `salary` qiymati 80000 dan katta. Natijani `first_len` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) || ' ' || UPPER(last_name) AS \"Staff Member\", LENGTH(first_name) AS first_len, salary FROM employee WHERE job_title IN ('DIRECTOR', 'MANAGER') AND salary > 80000 ORDER BY first_len DESC, last_name",
    "hint": "Avval Title Case `first_name`, keyin bo'shliq va `UPPER(last_name)`.",
    "tags": [
      "MOCK_Q2_DRILL",
      "FORMAT"
    ],
    "solutions": [
      "SELECT UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) || ' ' || UPPER(last_name) AS \"Staff Member\", LENGTH(first_name) AS first_len, salary FROM employee WHERE job_title IN ('DIRECTOR', 'MANAGER') AND salary > 80000 ORDER BY first_len DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` (1-harfi katta, qolgani kichik harflarda) va `last_name` katta harflarda qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`Staff Member`), `first_name` uzunligi (belgilar soni) (`first_len`), `salary`. Shart(lar): `job_title` ('DIRECTOR', 'MANAGER') lardan biri; `salary` qiymati 80000 dan katta. Natijani `first_len` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Avval Title Case `first_name`, keyin bo'shliq va `UPPER(last_name)`.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#89)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#89)",
    "taskEn": "From `employee`, output: `first_name` in Title Case (1st letter uppercase, rest lowercase) and `last_name` in uppercase joined with a space (`' '`) between them (`Staff Member`), character length of `first_name` (`first_len`), `salary`. Filter conditions: `job_title` is one of ('DIRECTOR', 'MANAGER'); `salary` is greater than 80000. Sort results by `first_len` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name` (1-я буква заглавная, остальные строчные) и `last_name` в верхнем регистре, объединённые через пробел (`' '`) (`Staff Member`), длина строки `first_name` (`first_len`), `salary`. Условия отбора: `job_title` входит в ('DIRECTOR', 'MANAGER'); `salary` больше 80000. Отсортируйте результат по `first_len` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "first Title Case `first_name`, after space and `UPPER(last_name)`.",
    "hintRu": "сначала Title Case `first_name`, после пробел и `UPPER(last_name)`.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 90,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #5: Nomzodlar Mock Q2 Formatida",
    "story": "`job_applicant` jadvalida maosh ustuni yo'q, lekin ism, familiya va lavozim formatlash xuddi shunday.",
    "taskUz": "`job_applicant` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Applicant`), `job_title` kichik harflarda (`Role`), `last_name` uzunligi (belgilar soni) (`Name length`). Shart(lar): `job_title` ('CAPTAIN', 'ENGINEER', 'ANALYST') lardan biri; (`last_name` tarkibida `'l'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'n'` qatnashgan (katta-kichik harf farqsiz)). Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Applicant\", LOWER(job_title) AS \"Role\", LENGTH(last_name) AS \"Name length\" FROM job_applicant WHERE job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST') AND (LOWER(last_name) LIKE '%l%' OR LOWER(last_name) LIKE '%n%') ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`job_applicant` jadvalida Mock Q2 formatini qo'llang.",
    "tags": [
      "MOCK_Q2_DRILL",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Applicant\", LOWER(job_title) AS \"Role\", LENGTH(last_name) AS \"Name length\" FROM job_applicant WHERE job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST') AND (LOWER(last_name) LIKE '%l%' OR LOWER(last_name) LIKE '%n%') ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`job_applicant` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Applicant`), `job_title` kichik harflarda (`Role`), `last_name` uzunligi (belgilar soni) (`Name length`). Shart(lar): `job_title` ('CAPTAIN', 'ENGINEER', 'ANALYST') lardan biri; (`last_name` tarkibida `'l'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'n'` qatnashgan (katta-kichik harf farqsiz)). Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant`",
    "explanation": "`job_applicant` jadvalida Mock Q2 formatini qo'llang.",
    "titleEn": "Job Applicants: Text Formatting & Pattern Filtering (#90)",
    "titleRu": "Соискатели: Форматирование текста и поиск (#90)",
    "taskEn": "From `job_applicant`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Applicant`), `job_title` in lowercase (`Role`), character length of `last_name` (`Name length`). Filter conditions: `job_title` is one of ('CAPTAIN', 'ENGINEER', 'ANALYST'); (`last_name` contains `'l'` (case-insensitive) OR `last_name` contains `'n'` (case-insensitive)). Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `job_applicant`",
    "taskRu": "Из `job_applicant` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Applicant`), `job_title` в нижнем регистре (`Role`), длина строки `last_name` (`Name length`). Условия отбора: `job_title` входит в ('CAPTAIN', 'ENGINEER', 'ANALYST'); (`last_name` содержит `'l'` (без учёта регистра) ИЛИ `last_name` содержит `'n'` (без учёта регистра)). Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `job_applicant`",
    "hintEn": "`job_applicant` table Mock Q2 format apply.",
    "hintRu": "`job_applicant` таблица Mock Q2 формат применить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 91,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #6: Initsial Format: LASTNAME, F.",
    "story": "Qisqa formatdagi katalog uchun familiya katta harfda va ismning faqat 1-harfi nuqta bilan kerak.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda hamda `', '` hamda `first_name` ning boshidagi 1 ta belgisi katta harflarda hamda `'.'` qismlarini shu tartibda ketma-ket qo'shib birlashtirilgan yozuv (`Short Name`), `job_title` kichik harflarda (`Job title`), `salary`. Shart(lar): `job_title` ('ANALYST', 'CABIN CREW', 'DISPATCHER') lardan biri; `salary` qiymati 28000 dan katta yoki teng. Natijani `salary` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.' AS \"Short Name\", LOWER(job_title) AS \"Job title\", salary FROM employee WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER') AND salary >= 28000 ORDER BY salary DESC, last_name",
    "hint": "`UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.'`.",
    "tags": [
      "MOCK_Q2_DRILL",
      "LEFT"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.' AS \"Short Name\", LOWER(job_title) AS \"Job title\", salary FROM employee WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER') AND salary >= 28000 ORDER BY salary DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda hamda `', '` hamda `first_name` ning boshidagi 1 ta belgisi katta harflarda hamda `'.'` qismlarini shu tartibda ketma-ket qo'shib birlashtirilgan yozuv (`Short Name`), `job_title` kichik harflarda (`Job title`), `salary`. Shart(lar): `job_title` ('ANALYST', 'CABIN CREW', 'DISPATCHER') lardan biri; `salary` qiymati 28000 dan katta yoki teng. Natijani `salary` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.'`.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#91)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#91)",
    "taskEn": "From `employee`, output: text joining `last_name` in uppercase followed by `', '` followed by first 1 character(s) of `first_name` in uppercase followed by `'.'` (`Short Name`), `job_title` in lowercase (`Job title`), `salary`. Filter conditions: `job_title` is one of ('ANALYST', 'CABIN CREW', 'DISPATCHER'); `salary` is greater than or equal to 28000. Sort results by `salary` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: строка, соединяющая `last_name` в верхнем регистре, затем `', '`, затем первые 1 симв. из `first_name` в верхнем регистре, затем `'.'` (`Short Name`), `job_title` в нижнем регистре (`Job title`), `salary`. Условия отбора: `job_title` входит в ('ANALYST', 'CABIN CREW', 'DISPATCHER'); `salary` больше или равно 28000. Отсортируйте результат по `salary` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.'`.",
    "hintRu": "`UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.'`.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 92,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #7: Ism Bosh Harfi va Oxirgi Harfi",
    "story": "Xodim ismining birinchi harfi va familiyasining oxirgi 2 harfidan maxsus kod yasaymiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` ning boshidagi 1 ta belgisi katta harflarda hamda katta harflardagi `last_name` ning oxiridagi 2 ta belgisi qiymatlarini ketma-ket (o'zaro) qo'shib birlashtirilgan yozuv (`code_id`), `last_name`, `salary`. Shart(lar): `job_title` ('CABIN CREW', 'DISPATCHER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'e'` qatnashgan (katta-kichik harf farqsiz)). Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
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
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name` ning boshidagi 1 ta belgisi katta harflarda hamda katta harflardagi `last_name` ning oxiridagi 2 ta belgisi qiymatlarini ketma-ket (o'zaro) qo'shib birlashtirilgan yozuv (`code_id`), `last_name`, `salary`. Shart(lar): `job_title` ('CABIN CREW', 'DISPATCHER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'e'` qatnashgan (katta-kichik harf farqsiz)). Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`LEFT(...)` va `RIGHT(UPPER(last_name), 2)` dan foydalaning.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#92)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#92)",
    "taskEn": "From `employee`, output: first 1 character(s) of `first_name` in uppercase concatenated directly with last 2 character(s) of uppercase `last_name` (`code_id`), `last_name`, `salary`. Filter conditions: `job_title` is one of ('CABIN CREW', 'DISPATCHER'); (`last_name` contains `'a'` (case-insensitive) OR `last_name` contains `'e'` (case-insensitive)). Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: первые 1 симв. из `first_name` в верхнем регистре и сразу за ним последние 2 симв. из `last_name` в верхнем регистре (`code_id`), `last_name`, `salary`. Условия отбора: `job_title` входит в ('CABIN CREW', 'DISPATCHER'); (`last_name` содержит `'a'` (без учёта регистра) ИЛИ `last_name` содержит `'e'` (без учёта регистра)). Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`LEFT(...)` and from `RIGHT(UPPER(last_name), 2)` use.",
    "hintRu": "`LEFT(...)` и из `RIGHT(UPPER(last_name), 2)` использовать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 93,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #8: Bitta So'zda Ikkita Shart",
    "story": "Familiyasida `'a'` harfi bor, LEKIN `'e'` harfi YO'Q (`NOT LIKE '%e%'`) bo'lgan xodimlar.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz); `last_name` tarkibida `'e'` qatnashmagan (katta-kichik harf farqsiz); `salary` qiymati 30000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE LOWER(last_name) LIKE '%a%' AND LOWER(last_name) NOT LIKE '%e%' AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`LOWER(last_name) NOT LIKE '%e%'` shartini qo'shing.",
    "tags": [
      "MOCK_Q2_DRILL",
      "NOT_LIKE"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE LOWER(last_name) LIKE '%a%' AND LOWER(last_name) NOT LIKE '%e%' AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz); `last_name` tarkibida `'e'` qatnashmagan (katta-kichik harf farqsiz); `salary` qiymati 30000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`LOWER(last_name) NOT LIKE '%e%'` shartini qo'shing.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#93)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#93)",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `job_title` in lowercase (`Job title`), character length of `last_name` (`Name length`), `salary`. Filter conditions: `last_name` contains `'a'` (case-insensitive); `last_name` does not contain `'e'` (case-insensitive); `salary` is greater than 30000. Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `job_title` в нижнем регистре (`Job title`), длина строки `last_name` (`Name length`), `salary`. Условия отбора: `last_name` содержит `'a'` (без учёта регистра); `last_name` не содержит `'e'` (без учёта регистра); `salary` больше 30000. Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`LOWER(last_name) NOT LIKE '%e%'` condition add.",
    "hintRu": "`LOWER(last_name) NOT LIKE '%e%'` условие добавить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 94,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #9: Aeroportlar Katalogi Formatlash",
    "story": "Mock Q2 dagi string va uzunlik texnikalarini `airport` jadvaliga qo'llaymiz.",
    "taskUz": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code` katta harflarda va `city` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `': '` qo'yib ketma-ket birlashtirilgan yozuv (`Airport`), `airport_name` kichik harflarda (`Full name`), `airport_name` uzunligi (belgilar soni) (`Name length`). Shart(lar): `country_code` ('GB', 'DE', 'ES', 'UZ') lardan biri; (`city` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `city` tarkibida `'o'` qatnashgan (katta-kichik harf farqsiz)). Natijani `airport_name` uzunligi bo'yicha kamayish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
    "expectedSql": "SELECT UPPER(airport_code) || ': ' || UPPER(LEFT(city, 1)) || LOWER(SUBSTRING(city, 2)) AS \"Airport\", LOWER(airport_name) AS \"Full name\", LENGTH(airport_name) AS \"Name length\" FROM airport WHERE country_code IN ('GB', 'DE', 'ES', 'UZ') AND (LOWER(city) LIKE '%a%' OR LOWER(city) LIKE '%o%') ORDER BY LENGTH(airport_name) DESC, airport_code",
    "hint": "Mock Q2 dagi barcha string funksiyalarini `airport` ga tatbiq qiling.",
    "tags": [
      "MOCK_Q2_DRILL",
      "AIRPORT"
    ],
    "solutions": [
      "SELECT UPPER(airport_code) || ': ' || UPPER(LEFT(city, 1)) || LOWER(SUBSTRING(city, 2)) AS \"Airport\", LOWER(airport_name) AS \"Full name\", LENGTH(airport_name) AS \"Name length\" FROM airport WHERE country_code IN ('GB', 'DE', 'ES', 'UZ') AND (LOWER(city) LIKE '%a%' OR LOWER(city) LIKE '%o%') ORDER BY LENGTH(airport_name) DESC, airport_code"
    ],
    "task": "`airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code` katta harflarda va `city` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `': '` qo'yib ketma-ket birlashtirilgan yozuv (`Airport`), `airport_name` kichik harflarda (`Full name`), `airport_name` uzunligi (belgilar soni) (`Name length`). Shart(lar): `country_code` ('GB', 'DE', 'ES', 'UZ') lardan biri; (`city` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `city` tarkibida `'o'` qatnashgan (katta-kichik harf farqsiz)). Natijani `airport_name` uzunligi bo'yicha kamayish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport`",
    "explanation": "Mock Q2 dagi barcha string funksiyalarini `airport` ga tatbiq qiling.",
    "titleEn": "Airports: Text Formatting & Pattern Filtering (#94)",
    "titleRu": "Аэропорты: Форматирование текста и поиск (#94)",
    "taskEn": "From `airport`, output: `airport_code` in uppercase and `city` in Title Case (1st letter uppercase, rest lowercase) joined with `': '` between them (`Airport`), `airport_name` in lowercase (`Full name`), character length of `airport_name` (`Name length`). Filter conditions: `country_code` is one of ('GB', 'DE', 'ES', 'UZ'); (`city` contains `'a'` (case-insensitive) OR `city` contains `'o'` (case-insensitive)). Sort results by character length of `airport_name` (descending), then `airport_code` (ascending).\n\n📋 **Source Table(s):** `airport`",
    "taskRu": "Из `airport` выведите: `airport_code` в верхнем регистре и `city` (1-я буква заглавная, остальные строчные), объединённые через `': '` (`Airport`), `airport_name` в нижнем регистре (`Full name`), длина строки `airport_name` (`Name length`). Условия отбора: `country_code` входит в ('GB', 'DE', 'ES', 'UZ'); (`city` содержит `'a'` (без учёта регистра) ИЛИ `city` содержит `'o'` (без учёта регистра)). Отсортируйте результат по длине `airport_name` (по убыванию), затем по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport`",
    "hintEn": "Mock Q2 in all string function to `airport` applied do / make.",
    "hintRu": "Mock Q2 в все string функция к `airport` применён сделайте.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 95,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #10: Maosh Chegarasi 28,000+ Va 4 ta Lavozim",
    "story": "Mock Q2 oldidan yakuniy mashq: 4 ta lavozim (`ANALYST`, `CABIN CREW`, `DISPATCHER`, `ENGINEER`) va `salary > 28000`.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 28000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 28000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "4 ta lavozim ro'yxati bilan Mock Q2 so'rovini to'liq yozing.",
    "tags": [
      "MOCK_Q2_DRILL",
      "PRECEDENCE"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 28000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 28000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "4 ta lavozim ro'yxati bilan Mock Q2 so'rovini to'liq yozing.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#95)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#95)",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `job_title` in lowercase (`Job title`), character length of `last_name` (`Name length`), `salary`. Filter conditions: `job_title` is one of ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER'); (`last_name` contains `'a'` (case-insensitive) OR `last_name` contains `'d'` (case-insensitive)); `salary` is greater than 28000. Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `job_title` в нижнем регистре (`Job title`), длина строки `last_name` (`Name length`), `salary`. Условия отбора: `job_title` входит в ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER'); (`last_name` содержит `'a'` (без учёта регистра) ИЛИ `last_name` содержит `'d'` (без учёта регистра)); `salary` больше 28000. Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "4 ta job roles list with Mock Q2 query full write.",
    "hintRu": "4 ta должности список с Mock Q2 запрос полный написать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 96,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #11: Alternative Yechim",
    "story": "`||` o'rniga `CONCAT()` funksiyasini ishlatib ham xuddi shu natijani olish mumkin.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('ANALYST','CABIN CREW','DISPATCHER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 25000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT CONCAT(UPPER(last_name), ', ', UPPER(LEFT(first_name, 1)), LOWER(SUBSTRING(first_name, 2))) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 25000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`CONCAT(...)` argumentlarini vergul bilan ajrating.",
    "tags": [
      "MOCK_Q2_DRILL",
      "CONCAT"
    ],
    "solutions": [
      "SELECT CONCAT(UPPER(last_name), ', ', UPPER(LEFT(first_name, 1)), LOWER(SUBSTRING(first_name, 2))) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 25000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('ANALYST','CABIN CREW','DISPATCHER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 25000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`CONCAT(...)` argumentlarini vergul bilan ajrating.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#96)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#96)",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `job_title` in lowercase (`Job title`), character length of `last_name` (`Name length`), `salary`. Filter conditions: `job_title` is one of ('ANALYST','CABIN CREW','DISPATCHER'); (`last_name` contains `'a'` (case-insensitive) OR `last_name` contains `'d'` (case-insensitive)); `salary` is greater than 25000. Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `job_title` в нижнем регистре (`Job title`), длина строки `last_name` (`Name length`), `salary`. Условия отбора: `job_title` входит в ('ANALYST','CABIN CREW','DISPATCHER'); (`last_name` содержит `'a'` (без учёта регистра) ИЛИ `last_name` содержит `'d'` (без учёта регистра)); `salary` больше 25000. Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`CONCAT(...)` argumentlarini vergul with extract.",
    "hintRu": "`CONCAT(...)` argumentlarini vergul с выделить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 97,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #12: Qisqacha Shart",
    "story": "`LOWER(...) LIKE` o'rniga `ILIKE` yozib ko'ring.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('ANALYST','CABIN CREW','DISPATCHER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 30000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (last_name ILIKE '%a%' OR last_name ILIKE '%d%') AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "`last_name ILIKE '%a%' OR last_name ILIKE '%d%'` ishlating.",
    "tags": [
      "MOCK_Q2_DRILL",
      "ILIKE"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (last_name ILIKE '%a%' OR last_name ILIKE '%d%') AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('ANALYST','CABIN CREW','DISPATCHER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 30000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`last_name ILIKE '%a%' OR last_name ILIKE '%d%'` ishlating.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#97)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#97)",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `job_title` in lowercase (`Job title`), character length of `last_name` (`Name length`), `salary`. Filter conditions: `job_title` is one of ('ANALYST','CABIN CREW','DISPATCHER'); (`last_name` contains `'a'` (case-insensitive) OR `last_name` contains `'d'` (case-insensitive)); `salary` is greater than 30000. Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `job_title` в нижнем регистре (`Job title`), длина строки `last_name` (`Name length`), `salary`. Условия отбора: `job_title` входит в ('ANALYST','CABIN CREW','DISPATCHER'); (`last_name` содержит `'a'` (без учёта регистра) ИЛИ `last_name` содержит `'d'` (без учёта регистра)); `salary` больше 30000. Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`last_name ILIKE '%a%' OR last_name ILIKE '%d%'` use.",
    "hintRu": "`last_name ILIKE '%a%' OR last_name ILIKE '%d%'` использовать.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 98,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #13: Qavs Ichidagi 3 ta Harf Tekshiruvi",
    "story": "`'a'`, `'d'` yoki `'s'` harflaridan kamida bittasini o'z ichiga olgan xodimlar.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('CABIN CREW', 'DISPATCHER', 'ANALYST') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'s'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 29000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('CABIN CREW', 'DISPATCHER', 'ANALYST') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%' OR LOWER(last_name) LIKE '%s%') AND salary > 29000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "Barcha 3 ta `OR` shartni bitta umumiy qavsga oling.",
    "tags": [
      "MOCK_Q2_DRILL",
      "OR"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('CABIN CREW', 'DISPATCHER', 'ANALYST') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%' OR LOWER(last_name) LIKE '%s%') AND salary > 29000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('CABIN CREW', 'DISPATCHER', 'ANALYST') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'s'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 29000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Barcha 3 ta `OR` shartni bitta umumiy qavsga oling.",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#98)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#98)",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `job_title` in lowercase (`Job title`), character length of `last_name` (`Name length`), `salary`. Filter conditions: `job_title` is one of ('CABIN CREW', 'DISPATCHER', 'ANALYST'); (`last_name` contains `'a'` (case-insensitive) OR `last_name` contains `'d'` (case-insensitive) OR `last_name` contains `'s'` (case-insensitive)); `salary` is greater than 29000. Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `job_title` в нижнем регистре (`Job title`), длина строки `last_name` (`Name length`), `salary`. Условия отбора: `job_title` входит в ('CABIN CREW', 'DISPATCHER', 'ANALYST'); (`last_name` содержит `'a'` (без учёта регистра) ИЛИ `last_name` содержит `'d'` (без учёта регистра) ИЛИ `last_name` содержит `'s'` (без учёта регистра)); `salary` больше 29000. Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "all 3 ta `OR` condition one overall parentheses retrieve.",
    "hintRu": "все 3 ta `OR` условие один общий скобки получить.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 99,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Tayyorgarlik #14: Yo'lovchilar Ro'yxatini Mock Q2 Formatida Chiqarish",
    "story": "Yo'lovchilar (`passenger`) bazasida ham uzun familiyali va `'a'`/`'k'` harfli mijozlarni formatlaymiz.",
    "taskUz": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Passenger`), `country_code` kichik harflarda (`country`), `last_name` uzunligi (belgilar soni) (`len`). Shart(lar): `country_code` ('GB', 'JP', 'IT') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'k'` qatnashgan (katta-kichik harf farqsiz)). Natijani `len` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Passenger\", LOWER(country_code) AS country, LENGTH(last_name) AS len FROM passenger WHERE country_code IN ('GB', 'JP', 'IT') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%k%') ORDER BY len DESC, last_name LIMIT 15",
    "hint": "Formatlash qoidasini `passenger` jadvaliga tatbiq qiling.",
    "tags": [
      "MOCK_Q2_DRILL",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Passenger\", LOWER(country_code) AS country, LENGTH(last_name) AS len FROM passenger WHERE country_code IN ('GB', 'JP', 'IT') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%k%') ORDER BY len DESC, last_name LIMIT 15"
    ],
    "task": "`passenger` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Passenger`), `country_code` kichik harflarda (`country`), `last_name` uzunligi (belgilar soni) (`len`). Shart(lar): `country_code` ('GB', 'JP', 'IT') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'k'` qatnashgan (katta-kichik harf farqsiz)). Natijani `len` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang. Faqat dastlabki 15 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `passenger`",
    "explanation": "Formatlash qoidasini `passenger` jadvaliga tatbiq qiling.",
    "titleEn": "Passengers: Text Formatting & Pattern Filtering (#99)",
    "titleRu": "Пассажиры: Форматирование текста и поиск (#99)",
    "taskEn": "From `passenger`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Passenger`), `country_code` in lowercase (`country`), character length of `last_name` (`len`). Filter conditions: `country_code` is one of ('GB', 'JP', 'IT'); (`last_name` contains `'a'` (case-insensitive) OR `last_name` contains `'k'` (case-insensitive)). Sort results by `len` (descending), then `last_name` (ascending). Return only the top 15 rows.\n\n📋 **Source Table(s):** `passenger`",
    "taskRu": "Из `passenger` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Passenger`), `country_code` в нижнем регистре (`country`), длина строки `last_name` (`len`). Условия отбора: `country_code` входит в ('GB', 'JP', 'IT'); (`last_name` содержит `'a'` (без учёта регистра) ИЛИ `last_name` содержит `'k'` (без учёта регистра)). Отсортируйте результат по `len` (по убыванию), затем по `last_name` (по возрастанию). Выведите только первые 15 строк.\n\n📋 **Исходные таблицы:** `passenger`",
    "hintEn": "formatting rule `passenger` table applied do / make.",
    "hintRu": "форматирование правило `passenger` таблица применён сделайте.",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  },
  {
    "id": 100,
    "sector": 2,
    "difficulty": "Sektor 2 • Mock Darajasi",
    "source": "Mock Q2 Prep • W4 SQL Strings/Logic",
    "title": "Mock Q2 Yakuniy Boss #15: Rasmiy Mock Q2 Rehearsal",
    "story": "Haqiqiy Mock Q2 ni bekamu-ko'st yozing: `ANALYST`, `CABIN CREW`, `DISPATCHER`, `'a'` yoki `'d'` harfi, `salary > 30000`, `LASTNAME, Firstname`.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('ANALYST','CABIN CREW','DISPATCHER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 30000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name",
    "hint": "Qavslar: `AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')`!",
    "tags": [
      "MOCK_Q2_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(last_name) AS \"Name length\", salary FROM employee WHERE job_title IN ('ANALYST','CABIN CREW','DISPATCHER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%') AND salary > 30000 ORDER BY LENGTH(last_name) DESC, last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `last_name` uzunligi (belgilar soni) (`Name length`), `salary`. Shart(lar): `job_title` ('ANALYST','CABIN CREW','DISPATCHER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'d'` qatnashgan (katta-kichik harf farqsiz)); `salary` qiymati 30000 dan katta. Natijani `last_name` uzunligi bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Qavslar: `AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')`!",
    "titleEn": "Employees: Text Formatting & Pattern Filtering (#100)",
    "titleRu": "Сотрудники: Форматирование текста и поиск (#100)",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `job_title` in lowercase (`Job title`), character length of `last_name` (`Name length`), `salary`. Filter conditions: `job_title` is one of ('ANALYST','CABIN CREW','DISPATCHER'); (`last_name` contains `'a'` (case-insensitive) OR `last_name` contains `'d'` (case-insensitive)); `salary` is greater than 30000. Sort results by character length of `last_name` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `job_title` в нижнем регистре (`Job title`), длина строки `last_name` (`Name length`), `salary`. Условия отбора: `job_title` входит в ('ANALYST','CABIN CREW','DISPATCHER'); (`last_name` содержит `'a'` (без учёта регистра) ИЛИ `last_name` содержит `'d'` (без учёта регистра)); `salary` больше 30000. Отсортируйте результат по длине `last_name` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "parentheses: `AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')`!",
    "hintRu": "скобки: `AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')`!",
    "difficultyEn": "Sector 2 • Easy",
    "difficultyRu": "Сектор 2 • Лёгкий"
  }
];
  root.QUESTIONS_S2 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
