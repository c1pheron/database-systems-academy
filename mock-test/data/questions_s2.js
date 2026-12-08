/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 2 (51–100)
 * Trilingual (UZ / RU / EN)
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
    "explanation": "`WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')`.",
    "titleEn": "IN operator: three job roles",
    "titleRu": "IN оператор: три должности",
    "taskEn": "job roles `'ANALYST'`, `'CABIN CREW'` or `'DISPATCHER'` with / matching employees `first_name`, `last_name`, `job_title`, `salary` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "должности `'ANALYST'`, `'CABIN CREW'` или `'DISPATCHER'` с сотрудники `first_name`, `last_name`, `job_title`, `salary` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` ishlating.",
    "titleEn": "NOT IN: Rahbarlar and Uchuvchilardan except employees",
    "titleRu": "NOT IN: Rahbarlar и Uchuvchilardan кроме сотрудники",
    "taskEn": "`job_title NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` with / matching employees `last_name`, `job_title`, `salary` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title NOT IN ('CEO', 'DIRECTOR', 'MANAGER')` с сотрудники `last_name`, `job_title`, `salary` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`LIKE 'K%'` shablonini yozing.",
    "titleEn": "LIKE: last name 'K' letter with Boshlanuvchilar",
    "titleRu": "LIKE: фамилия 'K' буква с Boshlanuvchilar",
    "taskEn": "`last_name LIKE 'K%'` condition matching employees `first_name`, `last_name`, `job_title` columns `last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`last_name LIKE 'K%'` условие подходящий сотрудники `first_name`, `last_name`, `job_title` столбцы `last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`LOWER(last_name) LIKE '%a%'` yozing.",
    "titleEn": "case-insensitively search: LOWER(last_name) LIKE '%a%'",
    "titleRu": "без учёта регистра поиск: LOWER(last_name) LIKE '%a%'",
    "taskEn": "last name `'a'` letter (greater or smaller) present all `ENGINEER` employees `first_name`, `last_name`, `salary` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "фамилия `'a'` буква (больше или меньше) есть все `ENGINEER` сотрудники `first_name`, `last_name`, `salary` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`WHERE airport_name ILIKE '%international%'`.",
    "titleEn": "ILIKE operator with search (airports)",
    "titleRu": "ILIKE оператор с поиск (аэропорты)",
    "taskEn": "`airport` table nomida `'international'` so'zi containing airports `airport_code`, `airport_name`, `city` columns display. 📋 **Source Table(s):** `airport`",
    "taskRu": "`airport` таблица nomida `'international'` so'zi содержащий аэропорты `airport_code`, `airport_name`, `city` столбцы вывести. 📋 **Исходные таблицы:** `airport`",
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
    "explanation": "`'G-SKB_'` oxirida bitta ixtiyoriy belgini bildiradi.",
    "titleEn": "list retrieve character pattern Qidiruvi (LIKE 'G-SKB_')",
    "titleRu": "список получить символ шаблон Qidiruvi (LIKE 'G-SKB_')",
    "taskEn": "`registration LIKE 'G-SKB_'` condition matching aircraft `registration`, `type_code`, `home_base` columns display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`registration LIKE 'G-SKB_'` условие подходящий самолёты `registration`, `type_code`, `home_base` столбцы вывести. 📋 **Исходные таблицы:** `aircraft`",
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
    "explanation": "`OR` shartlarini albatta `(...)` qavslar ichiga oling!",
    "titleEn": "Mantiqiy Ustuvorlik trap: AND vs OR parentheses",
    "titleRu": "Mantiqiy Ustuvorlik ловушка: AND vs OR скобки",
    "taskEn": "`salary > 30000` with / matching and last name `'a'` or `'d'` letter containing all employees `first_name`, `last_name`, `salary` columns `last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`salary > 30000` с и фамилия `'a'` или `'d'` буква содержащий все сотрудники `first_name`, `last_name`, `salary` столбцы `last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "Ikkita `LIKE` shartini `OR` bilan yozing.",
    "titleEn": "last name '-ov' or '-ova' with ending employees",
    "titleRu": "фамилия '-ov' или '-ova' с заканчиваться сотрудники",
    "taskEn": "`LOWER(last_name) LIKE '%ov' OR LOWER(last_name) LIKE '%ova'` condition matching employees `first_name`, `last_name`, `base_airport` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`LOWER(last_name) LIKE '%ov' OR LOWER(last_name) LIKE '%ova'` условие подходящий сотрудники `first_name`, `last_name`, `base_airport` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`(model LIKE '%-200' OR model LIKE '%-300')` qavslarini unutmang.",
    "titleEn": "IN and LIKE together (Boeing and Airbus model)",
    "titleRu": "IN и LIKE совместно (Boeing и Airbus модель)",
    "taskEn": "from `aircraft_type` `manufacturer IN ('Airbus', 'Boeing')` and `model LIKE '%-200'` or `model LIKE '%-300'` with / matching `type_code`, `manufacturer`, `model` columns display. 📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "из `aircraft_type` `manufacturer IN ('Airbus', 'Boeing')` и `model LIKE '%-200'` или `model LIKE '%-300'` с `type_code`, `manufacturer`, `model` столбцы вывести. 📋 **Исходные таблицы:** `aircraft_type`",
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
    "explanation": "`LOWER(job_title) AS job_lower` ishlating.",
    "titleEn": "lowercase: LOWER(job_title)",
    "titleRu": "в нижний регистр: LOWER(job_title)",
    "taskEn": "`base_airport = 'TAS'` employees `last_name` and `LOWER(job_title) AS job_lower` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport = 'TAS'` сотрудники `last_name` и `LOWER(job_title) AS job_lower` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`UPPER(last_name)` funksiyasidan foydalaning.",
    "titleEn": "uppercase: UPPER(last_name)",
    "titleRu": "в верхний регистр: UPPER(last_name)",
    "taskEn": "`job_title = 'MANAGER'` with / matching `UPPER(last_name) AS upper_surname` and `first_name` columns `upper_surname` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'MANAGER'` с `UPPER(last_name) AS upper_surname` и `first_name` столбцы `upper_surname` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`LENGTH(last_name)` va ikki darajali saralash ishlating.",
    "titleEn": "character count: LENGTH(last_name)",
    "titleRu": "символ количество: LENGTH(last_name)",
    "taskEn": "all `CABIN CREW` employees `last_name`, `LENGTH(last_name) AS name_len` columns `name_len DESC, last_name` by sort display. 📋 **Source Table(s):** `employee`",
    "taskRu": "все `CABIN CREW` сотрудники `last_name`, `LENGTH(last_name) AS name_len` столбцы `name_len DESC, last_name` по сортировать вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`LEFT(first_name, 1)` chapdan 1 ta belgi oladi.",
    "titleEn": "first letter retrieve: LEFT(first_name, 1)",
    "titleRu": "первый буква получить: LEFT(first_name, 1)",
    "taskEn": "`job_title = 'CAPTAIN'` `LEFT(first_name, 1) AS initial`, `last_name` columns `last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'CAPTAIN'` `LEFT(first_name, 1) AS initial`, `last_name` столбцы `last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`RIGHT(registration, 2)` o'ngdan 2 ta belgi oladi.",
    "titleEn": "last character retrieve: RIGHT(registration, 2)",
    "titleRu": "последний символ получить: RIGHT(registration, 2)",
    "taskEn": "`home_base = 'MAN'` aircraft `registration` and `RIGHT(registration, 2) AS tail_suffix` columns display. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`home_base = 'MAN'` самолёты `registration` и `RIGHT(registration, 2) AS tail_suffix` столбцы вывести. 📋 **Исходные таблицы:** `aircraft`",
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
    "explanation": "`SUBSTRING(first_name, 2)` 2-harfdan boshlab qolganini kesadi.",
    "titleEn": "text Kesish: SUBSTRING(first_name, 2)",
    "titleRu": "текст Kesish: SUBSTRING(first_name, 2)",
    "taskEn": "`job_title = 'ANALYST'` employees for `first_name` and `LOWER(SUBSTRING(first_name, 2)) AS rest_of_name` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'ANALYST'` сотрудники для `first_name` и `LOWER(SUBSTRING(first_name, 2)) AS rest_of_name` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`||` operatori orqali matnlarni ulang.",
    "titleEn": "|| operator with text combining",
    "titleRu": "|| оператор с текст объединение",
    "taskEn": "`country_code = 'UZ'` airports for `city || ' (' || airport_code || ')' AS label` column display. 📋 **Source Table(s):** `airport`",
    "taskRu": "`country_code = 'UZ'` аэропорты для `city || ' (' || airport_code || ')' AS label` столбец вывести. 📋 **Исходные таблицы:** `airport`",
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
    "explanation": "`CONCAT(first_name, ' ', last_name)` yozing.",
    "titleEn": "CONCAT() function using Ism-Familiya",
    "titleRu": "CONCAT() функция через Ism-Familiya",
    "taskEn": "`base_airport = 'EDI'` employees for `CONCAT(first_name, ' ', last_name) AS full_name` and `job_title` columns `full_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport = 'EDI'` сотрудники для `CONCAT(first_name, ' ', last_name) AS full_name` и `job_title` столбцы `full_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "Birinchi harfni `UPPER(LEFT(..., 1))`, qolganini `LOWER(SUBSTRING(..., 2))` bilan oling.",
    "titleEn": "Title Case formatting: start / head letter + smaller letter",
    "titleRu": "Title Case форматирование: начало буква + меньше буква",
    "taskEn": "`job_title = 'DISPATCHER'` employees for `UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS formatted_first` and `last_name` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'DISPATCHER'` сотрудники для `UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS formatted_first` и `last_name` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "Bo'shliqli ustun nomi (alias) uchun qo'shtirnoq `\"Employee\"` ishlating.",
    "titleEn": "LASTNAME, Firstname in format employees first name",
    "titleRu": "LASTNAME, Firstname в формате сотрудники имя",
    "taskEn": "`base_airport = 'TAS'` employees for `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"` and `salary` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport = 'TAS'` сотрудники для `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"` и `salary` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`WHERE LENGTH(last_name) > 7` deb filtrlang.",
    "titleEn": "last name length 7 letter many with / matching",
    "titleRu": "фамилия длина 7 буква много с",
    "taskEn": "`LENGTH(last_name) > 7` with / matching employees `first_name`, `last_name`, `LENGTH(last_name) AS name_len` columns `name_len DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`LENGTH(last_name) > 7` с сотрудники `first_name`, `last_name`, `LENGTH(last_name) AS name_len` столбцы `name_len DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`WHERE airport_name <> city AND country_code IN ('GB', 'US', 'UZ')`.",
    "titleEn": "Shahri and Nomi a / one same without airports",
    "titleRu": "Shahri и Nomi один одинаковый без аэропорты",
    "taskEn": "`airport_name <> city` and `country_code IN ('GB', 'US', 'UZ')` with / matching airports `airport_code`, `city`, `airport_name` columns `airport_code` ordered by it. 📋 **Source Table(s):** `airport`",
    "taskRu": "`airport_name <> city` и `country_code IN ('GB', 'US', 'UZ')` с аэропорты `airport_code`, `city`, `airport_name` столбцы `airport_code` и отсортируйте по нему. 📋 **Исходные таблицы:** `airport`",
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
    "explanation": "`'SK10%0'` boshlanishi va oxirini birga tekshiradi.",
    "titleEn": "code 'SK10' with Boshlanib, Oxiri '0' ending flights",
    "titleRu": "код 'SK10' с Boshlanib, Oxiri '0' заканчиваться рейсы",
    "taskEn": "`flight_no LIKE 'SK10%0'` and `status = 'COMPLETED'` with / matching flights `flight_no`, `scheduled_departure` columns `scheduled_departure` by `LIMIT 15` with display. 📋 **Source Table(s):** `flight`",
    "taskRu": "`flight_no LIKE 'SK10%0'` и `status = 'COMPLETED'` с рейсы `flight_no`, `scheduled_departure` столбцы `scheduled_departure` по `LIMIT 15` с вывести. 📋 **Исходные таблицы:** `flight`",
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
    "explanation": "Ikkala ustunga ham `LOWER(...) LIKE '%e%'` qo'llang.",
    "titleEn": "first name and last name a / one same letter containing ('e')",
    "titleRu": "имя и фамилия один одинаковый буква содержащий ('e')",
    "taskEn": "`LOWER(first_name) LIKE '%e%' AND LOWER(last_name) LIKE '%e%'` condition matching employees `first_name`, `last_name`, `job_title` columns `last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`LOWER(first_name) LIKE '%e%' AND LOWER(last_name) LIKE '%e%'` условие подходящий сотрудники `first_name`, `last_name`, `job_title` столбцы `last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`LEFT(first_name, 1) || '. ' || UPPER(last_name)` ko'rinishida ulang.",
    "titleEn": "initials and last name: 'E. WHITFIELD'",
    "titleRu": "инициалы и фамилия: 'E. WHITFIELD'",
    "taskEn": "`job_title = 'CAPTAIN'` for `LEFT(first_name, 1) || '. ' || UPPER(last_name) AS crew_tag` and `base_airport` columns `crew_tag` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title = 'CAPTAIN'` для `LEFT(first_name, 1) || '. ' || UPPER(last_name) AS crew_tag` и `base_airport` столбцы `crew_tag` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`LEFT(model, 4)` va `LENGTH(model)` ishlating.",
    "titleEn": "Model Nomining first 4 ta character (LEFT)",
    "titleRu": "Model Nomining первый 4 ta символ (LEFT)",
    "taskEn": "from `aircraft_type` `type_code`, `model`, `LEFT(model, 4) AS model_prefix`, `LENGTH(model) AS model_len` columns `model_len DESC` display. 📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "из `aircraft_type` `type_code`, `model`, `LEFT(model, 4) AS model_prefix`, `LENGTH(model) AS model_len` столбцы `model_len DESC` вывести. 📋 **Исходные таблицы:** `aircraft_type`",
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
    "explanation": "`UPPER(last_name) || ', ' || first_name` va `LOWER(job_title)` yozing.",
    "titleEn": "applicants list: smaller letter job roles and length",
    "titleRu": "кандидаты список: меньше буква должности и длина",
    "taskEn": "`applied_date >= DATE '2019-01-01'` applicants for `UPPER(last_name) || ', ' || first_name AS \"Candidate\"`, `LOWER(job_title) AS job`, `LENGTH(last_name) AS len` columns `len DESC, last_name` display. 📋 **Source Table(s):** `job_applicant`",
    "taskRu": "`applied_date >= DATE '2019-01-01'` кандидаты для `UPPER(last_name) || ', ' || first_name AS \"Candidate\"`, `LOWER(job_title) AS job`, `LENGTH(last_name) AS len` столбцы `len DESC, last_name` вывести. 📋 **Исходные таблицы:** `job_applicant`",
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
    "explanation": "`OR` larni qavsga oling.",
    "titleEn": "two Mintaqa and exact Boshlanuvchi countries",
    "titleRu": "два Mintaqa и точный Boshlanuvchi страны",
    "taskEn": "`region IN ('Asia', 'Central Asia')` and `(country_name LIKE 'K%' OR country_name LIKE 'U%' OR country_name LIKE 'J%')` countries `country_code`, `country_name`, `region` columns display. 📋 **Source Table(s):** `country`",
    "taskRu": "`region IN ('Asia', 'Central Asia')` и `(country_name LIKE 'K%' OR country_name LIKE 'U%' OR country_name LIKE 'J%')` страны `country_code`, `country_name`, `region` столбцы вывести. 📋 **Исходные таблицы:** `country`",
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
    "explanation": "`IN ('WEB', 'MOBILE') AND status = 'CANCELLED'`.",
    "titleEn": "Veb and Mobil Kanallar + Ref code formatting",
    "titleRu": "Veb и Mobil Kanallar + Ref код форматирование",
    "taskEn": "`channel IN ('WEB', 'MOBILE')` and `status = 'CANCELLED'` bookings for `booking_ref`, `LOWER(channel) AS ch`, `LEFT(booking_ref, 3) AS prefix`, `total_amount` columns `total_amount DESC` display. 📋 **Source Table(s):** `booking`",
    "taskRu": "`channel IN ('WEB', 'MOBILE')` и `status = 'CANCELLED'` бронирования для `booking_ref`, `LOWER(channel) AS ch`, `LEFT(booking_ref, 3) AS prefix`, `total_amount` столбцы `total_amount DESC` вывести. 📋 **Исходные таблицы:** `booking`",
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
    "explanation": "`email LIKE '%@example.com' AND country_code IN (...)`.",
    "titleEn": "Email Domenini check (LIKE '%@example.com')",
    "titleRu": "Email Domenini проверить (LIKE '%@example.com')",
    "taskEn": "`email LIKE '%@example.com'` and `country_code IN ('GB', 'UZ', 'US')` passengers for `UPPER(last_name) || ', ' || first_name AS passenger_name`, `LOWER(email) AS email_lower` columns `passenger_id` by `LIMIT 20` with display. 📋 **Source Table(s):** `passenger`",
    "taskRu": "`email LIKE '%@example.com'` и `country_code IN ('GB', 'UZ', 'US')` пассажиры для `UPPER(last_name) || ', ' || first_name AS passenger_name`, `LOWER(email) AS email_lower` столбцы `passenger_id` по `LIMIT 20` с вывести. 📋 **Исходные таблицы:** `passenger`",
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
    "explanation": "`job_title LIKE '% %'` ikki so'zli lavozimlarni topadi.",
    "titleEn": "space job roles and space job roles",
    "titleRu": "пробел должности и пробел должности",
    "taskEn": "`job_title LIKE '% %'` and `salary > 27000` with / matching employees `last_name`, `LOWER(job_title) AS role`, `LENGTH(job_title) AS role_len`, `salary` columns `salary DESC` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title LIKE '% %'` и `salary > 27000` с сотрудники `last_name`, `LOWER(job_title) AS role`, `LENGTH(job_title) AS role_len`, `salary` столбцы `salary DESC` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`SUBSTRING(registration, 5, 2)` 5-o'rindan 2 ta belgi oladi.",
    "titleEn": "SUBSTRING with registration Seriyasini extract",
    "titleRu": "SUBSTRING с регистрация Seriyasini выделить",
    "taskEn": "`status = 'ACTIVE'` and `home_base IN ('MAN', 'EDI')` aircraft for `registration`, `SUBSTRING(registration, 5, 2) AS unit_code`, `home_base` columns `registration` ordered by it. 📋 **Source Table(s):** `aircraft`",
    "taskRu": "`status = 'ACTIVE'` и `home_base IN ('MAN', 'EDI')` самолёты для `registration`, `SUBSTRING(registration, 5, 2) AS unit_code`, `home_base` столбцы `registration` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft`",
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
    "explanation": "`UPPER(manufacturer) || ' ' || model` yozing.",
    "titleEn": "Airbus type: UPPER + CONCAT",
    "titleRu": "Airbus тип: UPPER + CONCAT",
    "taskEn": "`manufacturer = 'Airbus'` with / matching type for `UPPER(manufacturer) || ' ' || model AS full_model`, `LENGTH(model) AS len` columns `type_code` ordered by it. 📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "`manufacturer = 'Airbus'` с тип для `UPPER(manufacturer) || ' ' || model AS full_model`, `LENGTH(model) AS len` столбцы `type_code` и отсортируйте по нему. 📋 **Исходные таблицы:** `aircraft_type`",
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
    "explanation": "`LENGTH(first_name) + LENGTH(last_name)` qo'shing.",
    "titleEn": "employees first name and last name total length",
    "titleRu": "сотрудники имя и фамилия итого длина",
    "taskEn": "`job_title IN ('CAPTAIN', 'FIRST OFFICER')` employees for `first_name || ' ' || last_name AS crew_name`, `LENGTH(first_name) + LENGTH(last_name) AS total_chars` columns `total_chars DESC, last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('CAPTAIN', 'FIRST OFFICER')` сотрудники для `first_name || ' ' || last_name AS crew_name`, `LENGTH(first_name) + LENGTH(last_name) AS total_chars` столбцы `total_chars DESC, last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`LEFT(event_type, 1)` birinchi harfini beradi.",
    "titleEn": "technical service type Qisqa code (LEFT 3)",
    "titleRu": "технический обслуживание тип Qisqa код (LEFT 3)",
    "taskEn": "`event_type IN ('A-CHECK', 'B-CHECK', 'C-CHECK')` and `cost > 50000` events for `event_id`, `LEFT(event_type, 1) AS check_tier`, `cost` columns `cost DESC` display. 📋 **Source Table(s):** `maintenance_event`",
    "taskRu": "`event_type IN ('A-CHECK', 'B-CHECK', 'C-CHECK')` и `cost > 50000` события для `event_id`, `LEFT(event_type, 1) AS check_tier`, `cost` столбцы `cost DESC` вывести. 📋 **Исходные таблицы:** `maintenance_event`",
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
    "explanation": "`(airport_code LIKE 'L%' OR airport_code LIKE 'M%')` qavsi majburiy.",
    "titleEn": "airports Kodu and cities: start / head letter inspection / check",
    "titleRu": "аэропорты Kodu и города: начало буква проверка",
    "taskEn": "`(airport_code LIKE 'L%' OR airport_code LIKE 'M%')` and `LOWER(city) LIKE '%o%'` airports `airport_code`, `city`, `country_code` columns `airport_code` ordered by it. 📋 **Source Table(s):** `airport`",
    "taskRu": "`(airport_code LIKE 'L%' OR airport_code LIKE 'M%')` и `LOWER(city) LIKE '%o%'` аэропорты `airport_code`, `city`, `country_code` столбцы `airport_code` и отсортируйте по нему. 📋 **Исходные таблицы:** `airport`",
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
    "explanation": "Mock Q2 bilan bir xil struktura: `UPPER(...) || ', ' || UPPER(LEFT(...)) || LOWER(SUBSTRING(...))`.",
    "titleEn": "Mock Q2 Prep #1: ENGINEER and MANAGER formatting",
    "titleRu": "Mock Q2 Подготовка #1: ENGINEER и MANAGER форматирование",
    "taskEn": "`job_title IN ('ENGINEER', 'MANAGER')`, last name `'a'` or `'k'` letter (katta-kichik case-insensitive) containing and `salary > 55000` with / matching employees for: `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` columns `\"Name length\" DESC, last_name` sort display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('ENGINEER', 'MANAGER')`, фамилия `'a'` или `'k'` буква (katta-kichik без различия) содержащий и `salary > 55000` с сотрудники для: `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` столбцы `\"Name length\" DESC, last_name` сортировать вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`AND (LOWER(last_name) LIKE '%o%' OR LOWER(last_name) LIKE '%e%')` yozing.",
    "titleEn": "Mock Q2 Prep #2: CAPTAIN and FIRST OFFICER formatting",
    "titleRu": "Mock Q2 Подготовка #2: CAPTAIN и FIRST OFFICER форматирование",
    "taskEn": "`job_title IN ('CAPTAIN', 'FIRST OFFICER')`, last name `'o'` or `'e'` letter present and `salary > 60000` employees Mock Q2 in format (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `LENGTH(last_name) DESC, last_name` order display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('CAPTAIN', 'FIRST OFFICER')`, фамилия `'o'` или `'e'` буква есть и `salary > 60000` сотрудники Mock Q2 в формате (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `LENGTH(last_name) DESC, last_name` порядок вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "Barcha 3 ta shartni `AND` bilan bog'lang, `OR` ni qavslang.",
    "titleEn": "Mock Q2 Prep #3: LHR and TAS base employees",
    "titleRu": "Mock Q2 Подготовка #3: LHR и TAS база сотрудники",
    "taskEn": "`base_airport IN ('LHR', 'TAS')`, `(LOWER(last_name) LIKE '%r%' OR LOWER(last_name) LIKE '%n%')` and `salary > 40000` with / matching for `\"Employee\"` (`LASTNAME, Firstname`), `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` columns `LENGTH(last_name) DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`base_airport IN ('LHR', 'TAS')`, `(LOWER(last_name) LIKE '%r%' OR LOWER(last_name) LIKE '%n%')` и `salary > 40000` с для `\"Employee\"` (`LASTNAME, Firstname`), `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` столбцы `LENGTH(last_name) DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "Avval Title Case `first_name`, keyin bo'shliq va `UPPER(last_name)`.",
    "titleEn": "Mock Q2 Prep #4: Firstname and LASTNAME Aks in format",
    "titleRu": "Mock Q2 Подготовка #4: Firstname и LASTNAME Aks в формате",
    "taskEn": "`job_title IN ('DIRECTOR', 'MANAGER')` and `salary > 80000` employees for `UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) || ' ' || UPPER(last_name) AS \"Staff Member\"`, `LENGTH(first_name) AS first_len`, `salary` columns `first_len DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('DIRECTOR', 'MANAGER')` и `salary > 80000` сотрудники для `UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) || ' ' || UPPER(last_name) AS \"Staff Member\"`, `LENGTH(first_name) AS first_len`, `salary` столбцы `first_len DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`job_applicant` jadvalida Mock Q2 formatini qo'llang.",
    "titleEn": "Mock Q2 Prep #5: applicants (job_applicant) Mock Q2 in format",
    "titleRu": "Mock Q2 Подготовка #5: кандидаты (job_applicant) Mock Q2 в формате",
    "taskEn": "`job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST')` and `(LOWER(last_name) LIKE '%l%' OR LOWER(last_name) LIKE '%n%')` applicants for `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Applicant\"`, `LOWER(job_title) AS \"Role\"`, `LENGTH(last_name) AS \"Name length\"` columns `LENGTH(last_name) DESC, last_name` display. 📋 **Source Table(s):** `job_applicant`",
    "taskRu": "`job_title IN ('CAPTAIN', 'ENGINEER', 'ANALYST')` и `(LOWER(last_name) LIKE '%l%' OR LOWER(last_name) LIKE '%n%')` кандидаты для `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Applicant\"`, `LOWER(job_title) AS \"Role\"`, `LENGTH(last_name) AS \"Name length\"` столбцы `LENGTH(last_name) DESC, last_name` вывести. 📋 **Исходные таблицы:** `job_applicant`",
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
    "explanation": "`UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.'`.",
    "titleEn": "Mock Q2 Prep #6: initials format: LASTNAME, F.",
    "titleRu": "Mock Q2 Подготовка #6: инициалы формат: LASTNAME, F.",
    "taskEn": "`job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')` and `salary >= 28000` employees for `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.' AS \"Short Name\"`, `LOWER(job_title) AS \"Job title\"`, `salary` columns `salary DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER')` и `salary >= 28000` сотрудники для `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || '.' AS \"Short Name\"`, `LOWER(job_title) AS \"Job title\"`, `salary` столбцы `salary DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`LEFT(...)` va `RIGHT(UPPER(last_name), 2)` dan foydalaning.",
    "titleEn": "Mock Q2 Prep #7: first name start / head letter and last letter (LEFT & RIGHT)",
    "titleRu": "Mock Q2 Подготовка #7: имя начало буква и последний буква (LEFT & RIGHT)",
    "taskEn": "`job_title IN ('CABIN CREW', 'DISPATCHER')` and `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%e%')` employees for `UPPER(LEFT(first_name, 1)) || RIGHT(UPPER(last_name), 2) AS code_id`, `last_name`, `salary` columns `LENGTH(last_name) DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('CABIN CREW', 'DISPATCHER')` и `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%e%')` сотрудники для `UPPER(LEFT(first_name, 1)) || RIGHT(UPPER(last_name), 2) AS code_id`, `last_name`, `salary` столбцы `LENGTH(last_name) DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`LOWER(last_name) NOT LIKE '%e%'` shartini qo'shing.",
    "titleEn": "Mock Q2 Prep #8: one So'zda two condition (NOT LIKE + LIKE)",
    "titleRu": "Mock Q2 Подготовка #8: один So'zda два условие (NOT LIKE + LIKE)",
    "taskEn": "`LOWER(last_name) LIKE '%a%' AND LOWER(last_name) NOT LIKE '%e%' AND salary > 30000` condition matching employees Mock Q2 in format (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `\"Name length\" DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`LOWER(last_name) LIKE '%a%' AND LOWER(last_name) NOT LIKE '%e%' AND salary > 30000` условие подходящий сотрудники Mock Q2 в формате (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `\"Name length\" DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "Mock Q2 dagi barcha string funksiyalarini `airport` ga tatbiq qiling.",
    "titleEn": "Mock Q2 Prep #9: airports catalogue formatting",
    "titleRu": "Mock Q2 Подготовка #9: аэропорты каталог форматирование",
    "taskEn": "`country_code IN ('GB', 'DE', 'ES', 'UZ')` and `(LOWER(city) LIKE '%a%' OR LOWER(city) LIKE '%o%')` airports for `UPPER(airport_code) || ': ' || UPPER(LEFT(city, 1)) || LOWER(SUBSTRING(city, 2)) AS \"Airport\"`, `LOWER(airport_name) AS \"Full name\"`, `LENGTH(airport_name) AS \"Name length\"` columns `LENGTH(airport_name) DESC, airport_code` display. 📋 **Source Table(s):** `airport`",
    "taskRu": "`country_code IN ('GB', 'DE', 'ES', 'UZ')` и `(LOWER(city) LIKE '%a%' OR LOWER(city) LIKE '%o%')` аэропорты для `UPPER(airport_code) || ': ' || UPPER(LEFT(city, 1)) || LOWER(SUBSTRING(city, 2)) AS \"Airport\"`, `LOWER(airport_name) AS \"Full name\"`, `LENGTH(airport_name) AS \"Name length\"` столбцы `LENGTH(airport_name) DESC, airport_code` вывести. 📋 **Исходные таблицы:** `airport`",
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
    "explanation": "4 ta lavozim ro'yxati bilan Mock Q2 so'rovini to'liq yozing.",
    "titleEn": "Mock Q2 Prep #10: salary Chegarasi 28,000+ and 4 ta job roles",
    "titleRu": "Mock Q2 Подготовка #10: зарплата Chegarasi 28,000+ и 4 ta должности",
    "taskEn": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')` and `salary > 28000` for Mock Q2 columns (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `LENGTH(last_name) DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER','ENGINEER')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')` и `salary > 28000` для Mock Q2 столбцы (`\"Employee\"`, `\"Job title\"`, `\"Name length\"`, `salary`) `LENGTH(last_name) DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`CONCAT(...)` argumentlarini vergul bilan ajrating.",
    "titleEn": "Mock Q2 Prep #11: CONCAT() with Alternative Yechim",
    "titleRu": "Mock Q2 Подготовка #11: CONCAT() с Alternative Yechim",
    "taskEn": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')` and `salary > 25000` for `CONCAT(UPPER(last_name), ', ', UPPER(LEFT(first_name, 1)), LOWER(SUBSTRING(first_name, 2))) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')` и `salary > 25000` для `CONCAT(UPPER(last_name), ', ', UPPER(LEFT(first_name, 1)), LOWER(SUBSTRING(first_name, 2))) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` столбцы вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "`last_name ILIKE '%a%' OR last_name ILIKE '%d%'` ishlating.",
    "titleEn": "Mock Q2 Prep #12: ILIKE with Qisqacha condition",
    "titleRu": "Mock Q2 Подготовка #12: ILIKE с Qisqacha условие",
    "taskEn": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, `(last_name ILIKE '%a%' OR last_name ILIKE '%d%')` and `salary > 30000` condition with same Mock Q2 columns `LENGTH(last_name) DESC, last_name` ordered by it. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, `(last_name ILIKE '%a%' OR last_name ILIKE '%d%')` и `salary > 30000` условие с такой же Mock Q2 столбцы `LENGTH(last_name) DESC, last_name` и отсортируйте по нему. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "Barcha 3 ta `OR` shartni bitta umumiy qavsga oling.",
    "titleEn": "Mock Q2 Prep #13: parentheses inside 3 ta letter inspection / check",
    "titleRu": "Mock Q2 Подготовка #13: скобки внутри 3 ta буква проверка",
    "taskEn": "`job_title IN ('CABIN CREW', 'DISPATCHER', 'ANALYST')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%' OR LOWER(last_name) LIKE '%s%')` and `salary > 29000` by Mock Q2 columns display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('CABIN CREW', 'DISPATCHER', 'ANALYST')`, `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%' OR LOWER(last_name) LIKE '%s%')` и `salary > 29000` по Mock Q2 столбцы вывести. 📋 **Исходные таблицы:** `employee`",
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
    "explanation": "Formatlash qoidasini `passenger` jadvaliga tatbiq qiling.",
    "titleEn": "Mock Q2 Prep #14: passengers list Mock Q2 in format display",
    "titleRu": "Mock Q2 Подготовка #14: пассажиры список Mock Q2 в формате вывести",
    "taskEn": "`country_code IN ('GB', 'JP', 'IT')` and `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%k%')` passengers for `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Passenger\"`, `LOWER(country_code) AS country`, `LENGTH(last_name) AS len` columns `len DESC, last_name` with `LIMIT 15` display. 📋 **Source Table(s):** `passenger`",
    "taskRu": "`country_code IN ('GB', 'JP', 'IT')` и `(LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%k%')` пассажиры для `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Passenger\"`, `LOWER(country_code) AS country`, `LENGTH(last_name) AS len` столбцы `len DESC, last_name` с `LIMIT 15` вывести. 📋 **Исходные таблицы:** `passenger`",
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
    "explanation": "Qavslar: `AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%d%')`!",
    "titleEn": "Mock Q2 final Boss #15: official Mock Q2 Rehearsal",
    "titleRu": "Mock Q2 итоговый Boss #15: официальный Mock Q2 Rehearsal",
    "taskEn": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, last name `'a'` or `'d'` (letter registri case-insensitive) present and `salary > 30000` employees for `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` columns `LENGTH(last_name) DESC, last_name` display. 📋 **Source Table(s):** `employee`",
    "taskRu": "`job_title IN ('ANALYST','CABIN CREW','DISPATCHER')`, фамилия `'a'` или `'d'` (буква registri без различия) есть и `salary > 30000` сотрудники для `UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\"`, `LOWER(job_title) AS \"Job title\"`, `LENGTH(last_name) AS \"Name length\"`, `salary` столбцы `LENGTH(last_name) DESC, last_name` вывести. 📋 **Исходные таблицы:** `employee`",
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
