/**
 * WIUT 5BUIS009C — MOCK TEST 2.0 (HARD EDITION) METADATA & 10 OFFICIAL MOCK QUESTIONS
 */
(function (root) {
  var db = root.SKYLINK_DB || root.COMPANY_DB;
  if (db) {
    db.sectors = [
  {
    "id": 1,
    "mockRef": "Mock 2.0 Q1",
    "name": "SEKTOR 1: MOCK 2.0 Q1 — Murakkab Sana, Chorak & Ko'p Shartli Filtrlash",
    "nameEn": "SECTOR 1: MOCK 2.0 Q1 — Compound Dates, Quarters & Multi-Condition Filtering",
    "nameRu": "СЕКТОР 1: MOCK 2.0 Q1 — Сложные даты, кварталы и многоуровневая фильтрация",
    "subtitle": "Qiyin Q1 Darajasi (6 ball) • Murakkab sana oralig'i, chorak va ko'p ustunli saralash (1–50)",
    "subtitleEn": "Hard Q1 Level (6 Marks) • Compound date math, quarters & multi-key sorting (1–50)",
    "subtitleRu": "Сложный уровень Q1 (6 баллов) • Даты, кварталы и сложная сортировка (1–50)"
  },
  {
    "id": 2,
    "mockRef": "Mock 2.0 Q2",
    "name": "SEKTOR 2: MOCK 2.0 Q2 — Murakkab Matn Zanjirlari, NOT LIKE & Uzunlik",
    "nameEn": "SECTOR 2: MOCK 2.0 Q2 — Complex String Chains, Exclusions & Length Math",
    "nameRu": "СЕКТОР 2: MOCK 2.0 Q2 — Сложные строковые формулы, NOT LIKE и длина",
    "subtitle": "Qiyin Q2 Darajasi (8 ball) • Qavslar ustuvorligi, istisno shablonlar va formatlash (51–100)",
    "subtitleEn": "Hard Q2 Level (8 Marks) • Boolean precedence, negative patterns & formatting (51–100)",
    "subtitleRu": "Сложный уровень Q2 (8 баллов) • Приоритет условий, исключения и формат текста (51–100)"
  },
  {
    "id": 3,
    "mockRef": "Mock 2.0 Q3",
    "name": "SEKTOR 3: MOCK 2.0 Q3 — NULLIF, IS DISTINCT FROM, CASE & Ko'p Foizlar",
    "nameEn": "SECTOR 3: MOCK 2.0 Q3 — NULLIF, IS DISTINCT FROM, CASE & Multi-Ratio Logic",
    "nameRu": "СЕКТОР 3: MOCK 2.0 Q3 — NULLIF, IS DISTINCT FROM, CASE и проценты",
    "subtitle": "Qiyin Q3 Darajasi (8 ball) • Nolga bo'lish himoyasi, ko'p shoxli CASE va nisbatlar (101–150)",
    "subtitleEn": "Hard Q3 Level (8 Marks) • Zero-division guards, branched CASE & ratios (101–150)",
    "subtitleRu": "Сложный уровень Q3 (8 баллов) • Защита NULLIF, ветвление CASE и доли (101–150)"
  },
  {
    "id": 4,
    "mockRef": "Mock 2.0 Q4",
    "name": "SEKTOR 4: MOCK 2.0 Q4 — 6–8 Jadvalli JOIN, Non-Equi Band & Self-JOIN",
    "nameEn": "SECTOR 4: MOCK 2.0 Q4 — 6–8 Table JOIN Chains, Range Joins & Self-JOIN",
    "nameRu": "СЕКТОР 4: MOCK 2.0 Q4 — Цепочки из 6–8 JOIN, диапазоны и Self-JOIN",
    "subtitle": "Qiyin Q4 Darajasi (12 ball) • Chuqur bog'lanishlar, INTERVAL farqlari va self-JOIN (151–200)",
    "subtitleEn": "Hard Q4 Level (12 Marks) • Deep joins, timestamp deltas & self-joins (151–200)",
    "subtitleRu": "Сложный уровень Q4 (12 баллов) • Глубокие соединения, интервалы и self-JOIN (151–200)"
  },
  {
    "id": 5,
    "mockRef": "Mock 2.0 Q5",
    "name": "SEKTOR 5: MOCK 2.0 Q5 — Double LEFT JOIN, Anti-Join & Ko'p Filtrli ON",
    "nameEn": "SECTOR 5: MOCK 2.0 Q5 — Multi LEFT JOIN, Anti-Joins & Complex ON Filters",
    "nameRu": "СЕКТОР 5: MOCK 2.0 Q5 — Двойной LEFT JOIN, Anti-Join и фильтры в ON",
    "subtitle": "Qiyin Q5 Darajasi (8 ball) • Bir nechta tashqi jadval, COUNT(DISTINCT) va STRING_AGG (201–250)",
    "subtitleEn": "Hard Q5 Level (8 Marks) • Chained outer joins, COUNT(DISTINCT) & STRING_AGG (201–250)",
    "subtitleRu": "Сложный уровень Q5 (8 баллов) • Внешние связи, COUNT(DISTINCT) и STRING_AGG (201–250)"
  },
  {
    "id": 6,
    "mockRef": "Mock 2.0 Q6",
    "name": "SEKTOR 6: MOCK 2.0 Q6 — Ko'p O'lchamli GROUP BY, Conditional SUM & HAVING",
    "nameEn": "SECTOR 6: MOCK 2.0 Q6 — Multi-Column GROUP BY, Conditional Aggregates & HAVING",
    "nameRu": "СЕКТОР 6: MOCK 2.0 Q6 — Многомерный GROUP BY, условные суммы и HAVING",
    "subtitle": "Qiyin Q6 Darajasi (12 ball) • Foizli HAVING shartlari va shartli agregatlar (251–300)",
    "subtitleEn": "Hard Q6 Level (12 Marks) • Ratio HAVING filters & conditional aggregates (251–300)",
    "subtitleRu": "Сложный уровень Q6 (12 баллов) • Условия HAVING по долям и условный подсчёт (251–300)"
  },
  {
    "id": 7,
    "mockRef": "Mock 2.0 Q7",
    "name": "SEKTOR 7: MOCK 2.0 Q7 — Ikki Karra Korrelyatsiyali Subquery & NOT EXISTS",
    "nameEn": "SECTOR 7: MOCK 2.0 Q7 — Multi-Correlated Subqueries, ALL/ANY & NOT EXISTS",
    "nameRu": "СЕКТОР 7: MOCK 2.0 Q7 — Двойные подзапросы, ALL/ANY и NOT EXISTS",
    "subtitle": "Qiyin Q7 Darajasi (12 ball) • Murakkab korrelyatsiyali taqqoslashlar va anti-subso'rovlar (301–350)",
    "subtitleEn": "Hard Q7 Level (12 Marks) • Multi-cohort comparisons & correlated anti-checks (301–350)",
    "subtitleRu": "Сложный уровень Q7 (12 баллов) • Сравнение с группами и NOT EXISTS (301–350)"
  },
  {
    "id": 8,
    "mockRef": "Mock 2.0 Q8",
    "name": "SEKTOR 8: MOCK 2.0 Q8 — CTE Bilan 3-Tarmoqli To'plamlar & Simmetrik Farq",
    "nameEn": "SECTOR 8: MOCK 2.0 Q8 — CTE Multi-Set Pipelines & Symmetric Differences",
    "nameRu": "СЕКТОР 8: MOCK 2.0 Q8 — CTE, каскады множеств и симметрическая разность",
    "subtitle": "Qiyin Q8 Darajasi (8 ball) • Qavslangan INTERSECT/EXCEPT/UNION va CTE birlashtirish (351–400)",
    "subtitleEn": "Hard Q8 Level (8 Marks) • Nested set pipelines, symmetric diffs & CTEs (351–400)",
    "subtitleRu": "Сложный уровень Q8 (8 баллов) • Вложенные множества, разности и CTE (351–400)"
  },
  {
    "id": 9,
    "mockRef": "Mock 2.0 Q9",
    "name": "SEKTOR 9: MOCK 2.0 Q9 — Top-N Guruh Oyna Tahlili, LAG/LEAD & Foiz Ulush",
    "nameEn": "SECTOR 9: MOCK 2.0 Q9 — Top-N Window Filtering, LAG/LEAD Deltas & Share %",
    "nameRu": "СЕКТОР 9: MOCK 2.0 Q9 — Top-N через окна, дельты LAG/LEAD и доли %",
    "subtitle": "Qiyin Q9 Darajasi (12 ball) • Guruh ichida Top-K, ketma-ket farqlar va ulushlar (401–450)",
    "subtitleEn": "Hard Q9 Level (12 Marks) • Per-partition Top-K, deltas & running shares (401–450)",
    "subtitleRu": "Сложный уровень Q9 (12 баллов) • Top-N в группах, сдвиги и накопленные доли (401–450)"
  },
  {
    "id": 10,
    "mockRef": "Mock 2.0 Q10",
    "name": "SEKTOR 10: MOCK 2.0 Q10 — Qisman Kompozit Indekslar & Murakkab EXPLAIN",
    "nameEn": "SECTOR 10: MOCK 2.0 Q10 — Partial Composite Indexes & Complex EXPLAIN Plans",
    "nameRu": "СЕКТОР 10: MOCK 2.0 Q10 — Частичные составные индексы и EXPLAIN BUFFERS",
    "subtitle": "Qiyin Q10 Darajasi (14 ball) • Selektivlik tuzoqlari, indeks tartibi va bufer tahlili (451–500)",
    "subtitleEn": "Hard Q10 Level (14 Marks) • Selectivity traps, index column order & buffers (451–500)",
    "subtitleRu": "Сложный уровень Q10 (14 баллов) • Селективность индексов и план BUFFERS (451–500)"
  }
];
    db.officialMockQuestions = [
  {
    "id": 1,
    "marks": 6,
    "tables": [
      "aircraft"
    ],
    "title": "Mock 2.0 Q1: Faol Samolyotlar, Ko'p Shartli Sana va Xizmat Yillari",
    "titleEn": "Mock 2.0 Q1: Active Long-Range Fleet Age & Multi-Filter Report",
    "titleRu": "Mock 2.0 Q1: Срок службы активных бортов и сложный фильтр дат",
    "hint": "`delivery_date` dan yil oling, kun farqini `365.25` ga bo'lib 1 o'nlikda yaxlitlang va `home_base` bo'sh emasligini tekshiring.",
    "hintEn": "Extract year from `delivery_date`, divide days up to `2026-01-01` by `365.25` (1 decimal), and verify `home_base` is not empty.",
    "hintRu": "Извлеките год из `delivery_date`, разделите число дней до `2026-01-01` на `365.25` (1 знак) и исключите пустые `home_base`.",
    "expectedSql": "SELECT registration, type_code, home_base, status, delivery_date, EXTRACT(YEAR FROM delivery_date) AS delivery_year, DATE '2026-01-01' - delivery_date AS days_in_service, ROUND((DATE '2026-01-01' - delivery_date) / 365.25, 1) AS years_in_service FROM aircraft WHERE status = 'ACTIVE' AND home_base IN ('LHR', 'MAN', 'TAS') AND delivery_date BETWEEN DATE '2014-01-01' AND DATE '2021-12-31' ORDER BY delivery_date DESC, registration ASC",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `'2026-01-01'` sanasigacha o'tgan kunlar soni (`days_in_service`), `delivery_date` dan `'2026-01-01'` sanasigacha o'tgan kunlar soni ni `365.25` ga bo'lib hisoblangan yillar (1 o'nlik xonagacha yaxlitlab) (`years_in_service`). Shart(lar): `status` qiymati `'ACTIVE'` ga teng; `home_base` ('LHR', 'MAN', 'TAS') lardan biri; `delivery_date` qiymati '2014-01-01' dan '2021-12-31' gacha. Natijani `delivery_date` bo'yicha kamayish, teng bo'lsa `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "taskEn": "From `aircraft`, output: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, year of `delivery_date` (`delivery_year`), days from `delivery_date` up to `'2026-01-01'` (`days_in_service`), days from `delivery_date` up to `'2026-01-01'` divided by `365.25` (years) (rounded to 1 decimal) (`years_in_service`). Filter conditions: `status` equals `'ACTIVE'`; `home_base` is one of ('LHR', 'MAN', 'TAS'); `delivery_date` is from '2014-01-01' to '2021-12-31' inclusive. Sort results by `delivery_date` (descending), then `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, год из `delivery_date` (`delivery_year`), количество дней от `delivery_date` до `'2026-01-01'` (`days_in_service`), количество дней от `delivery_date` до `'2026-01-01'`, делённое на `365.25` (годы) (округлено до 1 знака) (`years_in_service`). Условия отбора: `status` равно `'ACTIVE'`; `home_base` входит в ('LHR', 'MAN', 'TAS'); `delivery_date` в диапазоне от '2014-01-01' до '2021-12-31' включительно. Отсортируйте результат по `delivery_date` (по убыванию), затем по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `type_code`, `home_base`, `status`, `delivery_date`, `delivery_date` dan yil qismi (`delivery_year`), `delivery_date` dan `'2026-01-01'` sanasigacha o'tgan kunlar soni (`days_in_service`), `delivery_date` dan `'2026-01-01'` sanasigacha o'tgan kunlar soni ni `365.25` ga bo'lib hisoblangan yillar (1 o'nlik xonagacha yaxlitlab) (`years_in_service`). Shart(lar): `status` qiymati `'ACTIVE'` ga teng; `home_base` ('LHR', 'MAN', 'TAS') lardan biri; `delivery_date` qiymati '2014-01-01' dan '2021-12-31' gacha. Natijani `delivery_date` bo'yicha kamayish, teng bo'lsa `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`"
  },
  {
    "id": 2,
    "marks": 8,
    "tables": [
      "employee"
    ],
    "title": "Mock 2.0 Q2: Murakkab Shart Ustuvorligi, To'liq Matn Formatlash va Uzunlik",
    "titleEn": "Mock 2.0 Q2: Complex Boolean Precedence, Case Formatting & Name Lengths",
    "titleRu": "Mock 2.0 Q2: Приоритет условий, форматирование и сумма длин имени",
    "hint": "Ikkita harf shartini alohida qavsga oling (`OR` ichida `AND`), `NOT LIKE` bilan istisno qo'ying va ikkala ism uzunligini qo'shing.",
    "hintEn": "Wrap nested `OR` letter conditions inside parentheses, exclude `'ov'` endings, and sum first + last name lengths.",
    "hintRu": "Возьмите условия с `OR` в скобки, исключите фамилии на `'ov'` и сложите длины имени и фамилии.",
    "expectedSql": "SELECT UPPER(last_name) || ', ' || UPPER(LEFT(first_name, 1)) || LOWER(SUBSTRING(first_name, 2)) AS \"Employee\", LOWER(job_title) AS \"Job title\", LENGTH(first_name) + LENGTH(last_name) AS total_chars, salary FROM employee WHERE job_title IN ('ANALYST', 'CABIN CREW', 'DISPATCHER', 'ENGINEER') AND (LOWER(last_name) LIKE '%a%' OR LOWER(last_name) LIKE '%o%') AND LOWER(last_name) NOT LIKE '%ov' AND salary BETWEEN 26000 AND 70000 ORDER BY total_chars DESC, last_name ASC",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `first_name` uzunligi (belgilar soni) va `last_name` uzunligi (belgilar soni) yig'indisi (`total_chars`), `salary`. Shart(lar): `job_title` ('ANALYST', 'CABIN CREW', 'DISPATCHER', 'ENGINEER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'o'` qatnashgan (katta-kichik harf farqsiz)); `last_name` `'ov'` bilan tugamaydigan (katta-kichik harf farqsiz); `salary` qiymati 26000 dan 70000 gacha. Natijani `total_chars` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "taskEn": "From `employee`, output: `last_name` in uppercase and `first_name` in Title Case (1st letter uppercase, rest lowercase) joined with `', '` between them (`Employee`), `job_title` in lowercase (`Job title`), sum of character length of `first_name` and character length of `last_name` (`total_chars`), `salary`. Filter conditions: `job_title` is one of ('ANALYST', 'CABIN CREW', 'DISPATCHER', 'ENGINEER'); (`last_name` contains `'a'` (case-insensitive) OR `last_name` contains `'o'` (case-insensitive)); `last_name` does not end with `'ov'` (case-insensitive); `salary` is from 26000 to 70000 inclusive. Sort results by `total_chars` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name` в верхнем регистре и `first_name` (1-я буква заглавная, остальные строчные), объединённые через `', '` (`Employee`), `job_title` в нижнем регистре (`Job title`), сумма (длина строки `first_name` и длина строки `last_name`) (`total_chars`), `salary`. Условия отбора: `job_title` входит в ('ANALYST', 'CABIN CREW', 'DISPATCHER', 'ENGINEER'); (`last_name` содержит `'a'` (без учёта регистра) ИЛИ `last_name` содержит `'o'` (без учёта регистра)); `last_name` не оканчивается на `'ov'` (без учёта регистра); `salary` в диапазоне от 26000 до 70000 включительно. Отсортируйте результат по `total_chars` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name` katta harflarda va `first_name` (1-harfi katta, qolgani kichik harflarda) qiymatlarini o'rtasiga `', '` qo'yib ketma-ket birlashtirilgan yozuv (`Employee`), `job_title` kichik harflarda (`Job title`), `first_name` uzunligi (belgilar soni) va `last_name` uzunligi (belgilar soni) yig'indisi (`total_chars`), `salary`. Shart(lar): `job_title` ('ANALYST', 'CABIN CREW', 'DISPATCHER', 'ENGINEER') lardan biri; (`last_name` tarkibida `'a'` qatnashgan (katta-kichik harf farqsiz) yoki `last_name` tarkibida `'o'` qatnashgan (katta-kichik harf farqsiz)); `last_name` `'ov'` bilan tugamaydigan (katta-kichik harf farqsiz); `salary` qiymati 26000 dan 70000 gacha. Natijani `total_chars` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`"
  },
  {
    "id": 3,
    "marks": 8,
    "tables": [
      "employee"
    ],
    "title": "Mock 2.0 Q3: Bo'sh Bonus Mantiqi, Sof To'lov, Bonus Ulushi va CASE Toifasi",
    "titleEn": "Mock 2.0 Q3: Missing Bonus Logic, Net Pay, Share Percentage & Scheme Tiers",
    "titleRu": "Mock 2.0 Q3: Обработка пустого бонуса, чистый доход, доля и классификация CASE",
    "hint": "`COALESCE(bonus, 0)` yordamida jami to'lov, 12% chegirilgan sof to'lov va bonusning jami to'lovdagi foiz ulushini hisoblang.",
    "hintEn": "Use `COALESCE(bonus, 0)` for total compensation, net pay after 12% deduction (`* 0.88`), bonus share of total pay, and explicit scheme classification.",
    "hintRu": "Используйте `COALESCE(bonus, 0)` для расчёта дохода, суммы после вычета 12% (`* 0.88`), доли бонуса в общем доходе и метки `CASE`.",
    "expectedSql": "SELECT last_name, job_title, salary, COALESCE(bonus, 0) AS bonus, salary + COALESCE(bonus, 0) AS total_pay, ROUND((salary + COALESCE(bonus, 0)) * 0.88, 2) AS net_pay, ROUND(100.0 * COALESCE(bonus, 0) / (salary + COALESCE(bonus, 0)), 2) AS bonus_of_total_pct, CASE WHEN bonus IS NULL THEN 'Not on scheme' WHEN bonus = 0 THEN 'Zero bonus' ELSE 'Paid bonus' END AS scheme_tier FROM employee WHERE job_title <> 'CEO' AND salary >= 50000 ORDER BY bonus_of_total_pct DESC, total_pay DESC, last_name ASC",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi ning `0.88` ga ko'paytmasi (2 o'nlik xonagacha yaxlitlab) (`net_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi ga bo'lib `100` ga ko'paytirilgan qiymat (2 o'nlik xonagacha yaxlitlab) (`bonus_of_total_pct`), agar `bonus` qiymati ko'rsatilmagan (bo'sh) bo'lsa `'Not on scheme'`; agar `bonus` qiymati 0 ga teng bo'lsa `'Zero bonus'`; aks holda `'Paid bonus'` (`scheme_tier`). Shart(lar): `job_title` qiymati `'CEO'` ga teng emas; `salary` qiymati 50000 dan katta yoki teng. Natijani `bonus_of_total_pct` bo'yicha kamayish, teng bo'lsa `total_pay` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "taskEn": "From `employee`, output: `last_name`, `job_title`, `salary`, `bonus` (using `0` if missing) (`bonus`), sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), sum of `salary` and `bonus` (using `0` if missing) multiplied by `0.88` (rounded to 2 decimals) (`net_pay`), `bonus` (using `0` if missing) divided by sum of `salary` and `bonus` (using `0` if missing), multiplied by `100` (rounded to 2 decimals) (`bonus_of_total_pct`), if `bonus` is empty (no value recorded) then `'Not on scheme'`; if `bonus` equals 0 then `'Zero bonus'`; otherwise `'Paid bonus'` (`scheme_tier`). Filter conditions: `job_title` is not equal to `'CEO'`; `salary` is greater than or equal to 50000. Sort results by `bonus_of_total_pct` (descending), then `total_pay` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, `job_title`, `salary`, `bonus` (или `0`, если пусто) (`bonus`), сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), сумма (`salary` и `bonus` (или `0`, если пусто)), умноженное на `0.88` (округлено до 2 знака) (`net_pay`), `bonus` (или `0`, если пусто), делённое на сумма (`salary` и `bonus` (или `0`, если пусто)) и умноженное на `100` (округлено до 2 знака) (`bonus_of_total_pct`), если `bonus` не заполнено (пустое значение), то `'Not on scheme'`; если `bonus` равно 0, то `'Zero bonus'`; иначе `'Paid bonus'` (`scheme_tier`). Условия отбора: `job_title` не равно `'CEO'`; `salary` больше или равно 50000. Отсортируйте результат по `bonus_of_total_pct` (по убыванию), затем по `total_pay` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `job_title`, `salary`, `bonus` (bo'sh bo'lsa `0`) (`bonus`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi ning `0.88` ga ko'paytmasi (2 o'nlik xonagacha yaxlitlab) (`net_pay`), `bonus` (bo'sh bo'lsa `0`) ni `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi ga bo'lib `100` ga ko'paytirilgan qiymat (2 o'nlik xonagacha yaxlitlab) (`bonus_of_total_pct`), agar `bonus` qiymati ko'rsatilmagan (bo'sh) bo'lsa `'Not on scheme'`; agar `bonus` qiymati 0 ga teng bo'lsa `'Zero bonus'`; aks holda `'Paid bonus'` (`scheme_tier`). Shart(lar): `job_title` qiymati `'CEO'` ga teng emas; `salary` qiymati 50000 dan katta yoki teng. Natijani `bonus_of_total_pct` bo'yicha kamayish, teng bo'lsa `total_pay` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`"
  },
  {
    "id": 4,
    "marks": 12,
    "tables": [
      "flight",
      "route",
      "airport",
      "country",
      "aircraft",
      "aircraft_type",
      "employee"
    ],
    "title": "Mock 2.0 Q4: 8-Jadvalli Kechikish, Davomiylik va Davlatlar Hisoboti",
    "titleEn": "Mock 2.0 Q4: 8-Table International Schedule, Delay & Country Analytics",
    "titleRu": "Mock 2.0 Q4: Отчёт по 8 таблицам: страны, сдвиг времени и задержка вылета",
    "hint": "`airport` va `country` jadvallarini ikki martadan (`origin` va `destination` uchun) bog'lang, xalqaro reyslarni filtrlang.",
    "hintEn": "Alias `airport` and `country` twice (for origin and destination), filter international flights, and compute both scheduled block minutes and departure delay.",
    "hintRu": "Подключите `airport` и `country` дважды (для вылета и прилёта), выберите международные рейсы и рассчитайте длительность и задержку.",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '45 minutes', 'HH24:MI') AS boarding_opens, o.city || ' (' || oc.country_code || ')' AS origin_hub, d.city || ' (' || dc.country_code || ')' AS dest_hub, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN country oc ON oc.country_code = o.country_code JOIN airport d ON d.airport_code = r.destination_code JOIN country dc ON dc.country_code = d.country_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' AND ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) > 15 ORDER BY delay_minutes DESC, f.scheduled_departure ASC LIMIT 20",
    "taskUz": "`flight, route, airport, country, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 45 minutes oldingi vaqt `'HH24:MI'` formatida (`boarding_opens`), `city` ortidan qavs ichida `country_code` ni qo'shib birlashtirilgan yozuv (`'city (country_code)'` ko'rinishida) (`origin_hub`), `city` ortidan qavs ichida `country_code` ni qo'shib birlashtirilgan yozuv (`'city (country_code)'` ko'rinishida) (`dest_hub`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`), uchish kechikishi butun daqiqalarda (`delay_minutes`). Shart(lar): `is_international` qiymati `TRUE` ga teng; `status` qiymati `'COMPLETED'` ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik; uchish kechikishi butun daqiqalarda qiymati 15 dan katta. Natijani `delay_minutes` bo'yicha kamayish, teng bo'lsa `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, country, aircraft, aircraft_type, employee`",
    "taskEn": "From `flight, route, airport, country, aircraft, aircraft_type, employee`, output: `flight_no`, `scheduled_departure` formatted as `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` minus 45 minutes formatted as `'HH24:MI'` (`boarding_opens`), `city` and `country_code` joined with parentheses (formatted as `'city (country_code)'`) (`origin_hub`), `city` and `country_code` joined with parentheses (formatted as `'city (country_code)'`) (`dest_hub`), `model`, `first_name` and `last_name` joined with a space (`' '`) between them (`captain`), duration in whole minutes (`block_minutes`), departure delay in whole minutes (`delay_minutes`). Filter conditions: `is_international` equals `TRUE`; `status` equals `'COMPLETED'`; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`; departure delay in whole minutes is greater than 15. Sort results by `delay_minutes` (descending), then `scheduled_departure` (ascending). Return only the top 20 rows.\n\n📋 **Source Table(s):** `flight, route, airport, country, aircraft, aircraft_type, employee`",
    "taskRu": "Из `flight, route, airport, country, aircraft, aircraft_type, employee` выведите: `flight_no`, `scheduled_departure` в формате `'DD/MM/YYYY HH24:MI'` (`departure`), `scheduled_departure` минус 45 minutes в формате `'HH24:MI'` (`boarding_opens`), `city` и в скобках `country_code` (в формате `'city (country_code)'`) (`origin_hub`), `city` и в скобках `country_code` (в формате `'city (country_code)'`) (`dest_hub`), `model`, `first_name` и `last_name`, объединённые через пробел (`' '`) (`captain`), длительность в целых минутах (`block_minutes`), задержка вылета в целых минутах (`delay_minutes`). Условия отбора: `is_international` равно `TRUE`; `status` равно `'COMPLETED'`; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`; задержка вылета в целых минутах больше 15. Отсортируйте результат по `delay_minutes` (по убыванию), затем по `scheduled_departure` (по возрастанию). Выведите только первые 20 строк.\n\n📋 **Исходные таблицы:** `flight, route, airport, country, aircraft, aircraft_type, employee`",
    "task": "`flight, route, airport, country, aircraft, aircraft_type, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `scheduled_departure` `'DD/MM/YYYY HH24:MI'` formatida (`departure`), `scheduled_departure` dan 45 minutes oldingi vaqt `'HH24:MI'` formatida (`boarding_opens`), `city` ortidan qavs ichida `country_code` ni qo'shib birlashtirilgan yozuv (`'city (country_code)'` ko'rinishida) (`origin_hub`), `city` ortidan qavs ichida `country_code` ni qo'shib birlashtirilgan yozuv (`'city (country_code)'` ko'rinishida) (`dest_hub`), `model`, `first_name` va `last_name` qiymatlarini o'rtasiga bo'shliq (`' '`) qo'yib ketma-ket birlashtirilgan yozuv (`captain`), davomiyligi butun daqiqalarda (`block_minutes`), uchish kechikishi butun daqiqalarda (`delay_minutes`). Shart(lar): `is_international` qiymati `TRUE` ga teng; `status` qiymati `'COMPLETED'` ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik; uchish kechikishi butun daqiqalarda qiymati 15 dan katta. Natijani `delay_minutes` bo'yicha kamayish, teng bo'lsa `scheduled_departure` bo'yicha o'sish tartibida saralang. Faqat dastlabki 20 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, country, aircraft, aircraft_type, employee`"
  },
  {
    "id": 5,
    "marks": 8,
    "tables": [
      "aircraft_type",
      "aircraft"
    ],
    "title": "Mock 2.0 Q5: Barcha Samolyot Turlari, Faol Flot va Bazali Ro'yxatlar",
    "titleEn": "Mock 2.0 Q5: Complete Fleet Coverage, Active Counts & LHR/MAN Registrations",
    "titleRu": "Mock 2.0 Q5: Все типы самолётов, активные борты в LHR/MAN и STRING_AGG",
    "hint": "Ikkala shart (`home_base IN ('LHR','MAN')` va `status = 'ACTIVE'`) albatta `LEFT JOIN ... ON` ichida turishi shart, aks holda 0 li turlar tushib ketadi.",
    "hintEn": "Keep both `home_base IN ('LHR', 'MAN')` and `status = 'ACTIVE'` inside the `LEFT JOIN ... ON` clause so aircraft types with zero matches stay with `0` and `''`.",
    "hintRu": "Оба фильтра (`home_base IN ('LHR', 'MAN')` и `status = 'ACTIVE'`) должны находиться в `LEFT JOIN ... ON`, чтобы не потерять типы с нулём бортов.",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS active_hub_fleet, COUNT(DISTINCT a.home_base) AS hub_count, COALESCE(STRING_AGG(a.registration || ' (' || a.home_base || ')', ', ' ORDER BY a.registration), '') AS fleet_list FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base IN ('LHR', 'MAN') AND a.status = 'ACTIVE' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY active_hub_fleet DESC, t.type_code ASC",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`active_hub_fleet`), takrorlanmas `home_base` soni (`hub_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa `''`) (`fleet_list`). Shart(lar): `home_base` ('LHR', 'MAN') lardan biri; `status` qiymati `'ACTIVE'` ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `active_hub_fleet` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`active_hub_fleet`), distinct count of `home_base` (`hub_count`), alphabetical comma-separated list (or `''` if none) (`fleet_list`). Filter conditions: `home_base` is one of ('LHR', 'MAN'); `status` equals `'ACTIVE'`. Group rows by `type_code`, `manufacturer`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `active_hub_fleet` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`active_hub_fleet`), число уникальных `home_base` (`hub_count`), список через запятую по алфавиту (или `''`) (`fleet_list`). Условия отбора: `home_base` входит в ('LHR', 'MAN'); `status` равно `'ACTIVE'`. Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `active_hub_fleet` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`active_hub_fleet`), takrorlanmas `home_base` soni (`hub_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa `''`) (`fleet_list`). Shart(lar): `home_base` ('LHR', 'MAN') lardan biri; `status` qiymati `'ACTIVE'` ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `active_hub_fleet` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`"
  },
  {
    "id": 6,
    "marks": 12,
    "tables": [
      "employee"
    ],
    "title": "Mock 2.0 Q6: Baza va Lavozim Kesimida Guruhlash, Bonus Foizi va HAVING",
    "titleEn": "Mock 2.0 Q6: Multi-Column Workforce Grouping, Bonus Share & Ratio HAVING",
    "titleRu": "Mock 2.0 Q6: Группировка по базам, условный подсчёт бонусов и HAVING по проценту",
    "hint": "Shartli yig'indi (`SUM(CASE WHEN ...)`) yordamida bonusi to'langanlar ulushini hisoblang va faqat xodim soni kamida 4 hamda o'rtacha to'lovi 50,000 dan yuqori bazalarni qoldiring.",
    "hintEn": "Compute paid-bonus staff percentage via `SUM(CASE WHEN bonus > 0 THEN 1 ELSE 0 END)`, grouping by `base_airport` with multiple `HAVING` filters.",
    "hintRu": "Вычислите процент сотрудников с бонусом > 0 через `SUM(CASE WHEN ...)` и примените несколько условий `HAVING`.",
    "expectedSql": "SELECT base_airport, COUNT(*) AS staff, COUNT(bonus) AS on_scheme, SUM(CASE WHEN COALESCE(bonus, 0) > 0 THEN 1 ELSE 0 END) AS paid_bonus_staff, ROUND(100.0 * SUM(CASE WHEN COALESCE(bonus, 0) > 0 THEN 1 ELSE 0 END) / COUNT(*), 1) AS paid_pct, ROUND(AVG(salary + COALESCE(bonus, 0)), 2) AS avg_total_comp, MAX(salary + COALESCE(bonus, 0)) - MIN(salary + COALESCE(bonus, 0)) AS comp_spread FROM employee WHERE job_title <> 'CEO' GROUP BY base_airport HAVING COUNT(*) >= 4 AND AVG(salary + COALESCE(bonus, 0)) > 45000 ORDER BY avg_total_comp DESC, base_airport ASC",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_scheme`), `bonus` (bo'sh bo'lsa `0`) qiymati 0 dan katta shartiga mos qatorlar soni (`paid_bonus_staff`), `bonus` (bo'sh bo'lsa `0`) qiymati 0 dan katta shartiga mos qatorlar soni ni jami yozuvlar soni ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`paid_pct`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_total_comp`), eng katta (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) dan eng kichik (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) ayirmasi (`comp_spread`). Shart(lar): `job_title` qiymati `'CEO'` ga teng emas. Qatorlarni `base_airport` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 4 dan katta yoki teng; o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_total_comp` bo'yicha kamayish, teng bo'lsa `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "taskEn": "From `employee`, output: `base_airport`, total row count (`staff`), count of non-NULL `bonus` (`on_scheme`), count of rows where `bonus` (using `0` if missing) is greater than 0 (`paid_bonus_staff`), count of rows where `bonus` (using `0` if missing) is greater than 0 divided by total row count, multiplied by `100` (rounded to 1 decimal) (`paid_pct`), average sum of `salary` and `bonus` (using `0` if missing) (rounded to 2 decimals) (`avg_total_comp`), maximum (sum of `salary` and `bonus` (using `0` if missing)) minus minimum (sum of `salary` and `bonus` (using `0` if missing)) (`comp_spread`). Filter conditions: `job_title` is not equal to `'CEO'`. Group rows by `base_airport`. Keep only groups where total row count is greater than or equal to 4; average (sum of `salary` and `bonus` (using `0` if missing)) is greater than 45000. Sort results by `avg_total_comp` (descending), then `base_airport` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, общее число строк (`staff`), число непустых `bonus` (`on_scheme`), число строк, где `bonus` (или `0`, если пусто) больше 0 (`paid_bonus_staff`), число строк, где `bonus` (или `0`, если пусто) больше 0, делённое на общее число строк и умноженное на `100` (округлено до 1 знака) (`paid_pct`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) (округлено до 2 знака) (`avg_total_comp`), максимальное (сумма (`salary` и `bonus` (или `0`, если пусто))) минус минимальное (сумма (`salary` и `bonus` (или `0`, если пусто))) (`comp_spread`). Условия отбора: `job_title` не равно `'CEO'`. Сгруппируйте строки по `base_airport`. Оставьте только группы, где общее число строк больше или равно 4; среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) больше 45000. Отсортируйте результат по `avg_total_comp` (по убыванию), затем по `base_airport` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`staff`), `bonus` bo'sh bo'lmaganlar soni (`on_scheme`), `bonus` (bo'sh bo'lsa `0`) qiymati 0 dan katta shartiga mos qatorlar soni (`paid_bonus_staff`), `bonus` (bo'sh bo'lsa `0`) qiymati 0 dan katta shartiga mos qatorlar soni ni jami yozuvlar soni ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`paid_pct`), `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'rtachasi (2 o'nlik xonagacha yaxlitlab) (`avg_total_comp`), eng katta (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) dan eng kichik (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) ayirmasi (`comp_spread`). Shart(lar): `job_title` qiymati `'CEO'` ga teng emas. Qatorlarni `base_airport` bo'yicha guruhlang. Faqat jami yozuvlar soni qiymati 4 dan katta yoki teng; o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) qiymati 45000 dan katta bo'lgan guruhlarni qoldiring. Natijani `avg_total_comp` bo'yicha kamayish, teng bo'lsa `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`"
  },
  {
    "id": 7,
    "marks": 12,
    "tables": [
      "employee"
    ],
    "title": "Mock 2.0 Q7: Baza O'rtachasidan 15% Yuqori To'lov (CEO Qoidasi Bilan)",
    "titleEn": "Mock 2.0 Q7: Staff Exceeding Same-Base Average Pay by Over 15% (CEO Trap)",
    "titleRu": "Mock 2.0 Q7: Доход более чем на 15% выше среднего по базе (ловушка с CEO)",
    "hint": "Tashqi so'rovda `CEO` va `DIRECTOR` chiqarilmasin, lekin guruh o'rtachasi hisobida butun baza xodimlari (`CEO` bilan birga) qatnashsin!",
    "hintEn": "Exclude `'CEO'` and `'DIRECTOR'` in the outer query only, while allowing inner correlated subqueries to compute each `base_airport`'s true average across all staff!",
    "hintRu": "Исключите `'CEO'` и `'DIRECTOR'` только во внешнем фильтре, сохраняя всех сотрудников при расчёте среднего по `base_airport`!",
    "expectedSql": "SELECT x.first_name, x.last_name, x.base_airport, x.job_title, x.total_pay, x.avg_in_base, ROUND(100.0 * (x.total_pay - x.avg_in_base) / x.avg_in_base, 1) AS pct_above_avg FROM (SELECT e.first_name, e.last_name, e.base_airport, e.job_title, e.salary + COALESCE(e.bonus, 0) AS total_pay, (SELECT ROUND(AVG(e2.salary + COALESCE(e2.bonus, 0)), 2) FROM employee e2 WHERE e2.base_airport = e.base_airport) AS avg_in_base FROM employee e WHERE e.job_title NOT IN ('CEO', 'DIRECTOR') AND e.salary + COALESCE(e.bonus, 0) > (SELECT AVG(e3.salary + COALESCE(e3.bonus, 0)) FROM employee e3 WHERE e3.base_airport = e.base_airport)) x WHERE 100.0 * (x.total_pay - x.avg_in_base) / x.avg_in_base > 15 ORDER BY x.base_airport ASC, pct_above_avg DESC, x.last_name ASC",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_base`), `total_pay` dan `avg_in_base` ayirmasi ni `avg_in_base` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` ('CEO', 'DIRECTOR') lardan biri emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!); `total_pay` dan `avg_in_base` ayirmasi ni `avg_in_base` ga bo'lib `100` ga ko'paytirilgan qiymat qiymati 15 dan katta. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `pct_above_avg` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "taskEn": "From `employee`, output: `first_name`, `last_name`, `base_airport`, `job_title`, sum of `salary` and `bonus` (using `0` if missing) (`total_pay`), same-group average of sum of `salary` and `bonus` (using `0` if missing) (`avg_in_base`), `total_pay` minus `avg_in_base` divided by `avg_in_base`, multiplied by `100` (rounded to 1 decimal) (`pct_above_avg`). Filter conditions: `job_title` is not one of ('CEO', 'DIRECTOR'); sum of `salary` and `bonus` (using `0` if missing) is greater than its own group average; (CEO excluded from output, but included in the group average!); `total_pay` minus `avg_in_base` divided by `avg_in_base`, multiplied by `100` is greater than 15. Sort results by `base_airport` (ascending), then `pct_above_avg` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `first_name`, `last_name`, `base_airport`, `job_title`, сумма (`salary` и `bonus` (или `0`, если пусто)) (`total_pay`), среднее (сумма (`salary` и `bonus` (или `0`, если пусто))) по своей группе (`avg_in_base`), `total_pay` минус `avg_in_base`, делённое на `avg_in_base` и умноженное на `100` (округлено до 1 знака) (`pct_above_avg`). Условия отбора: `job_title` не входит в ('CEO', 'DIRECTOR'); сумма (`salary` и `bonus` (или `0`, если пусто)) больше среднего по своей группе; (CEO исключён из вывода, но учитывается в среднем по группе!); `total_pay` минус `avg_in_base`, делённое на `avg_in_base` и умноженное на `100` больше 15. Отсортируйте результат по `base_airport` (по возрастанию), затем по `pct_above_avg` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `base_airport`, `job_title`, `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi (`total_pay`), o'z guruhi bo'yicha o'rtacha (`salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi) (`avg_in_base`), `total_pay` dan `avg_in_base` ayirmasi ni `avg_in_base` ga bo'lib `100` ga ko'paytirilgan qiymat (1 o'nlik xonagacha yaxlitlab) (`pct_above_avg`). Shart(lar): `job_title` ('CEO', 'DIRECTOR') lardan biri emas; `salary` va `bonus` (bo'sh bo'lsa `0`) yig'indisi o'z guruhi o'rtachasidan katta; (yakuniy ro'yxatda CEO chiqarilmasin, lekin guruh o'rtachasini hisoblashga CEO kirishi shart!); `total_pay` dan `avg_in_base` ayirmasi ni `avg_in_base` ga bo'lib `100` ga ko'paytirilgan qiymat qiymati 15 dan katta. Natijani `base_airport` bo'yicha o'sish, teng bo'lsa `pct_above_avg` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`"
  },
  {
    "id": 8,
    "marks": 8,
    "tables": [
      "aircraft",
      "aircraft_type"
    ],
    "title": "Mock 2.0 Q8: 3-Tarmoqli To'plamlar (LHR vs MAN vs Umumiy Flot) + O'rindiqlar",
    "titleEn": "Mock 2.0 Q8: 3-Way Set Operations (Both Hubs, LHR Only, MAN Only) + Capacity",
    "titleRu": "Mock 2.0 Q8: Трёхветочное сравнение баз LHR и MAN + вместимость типов",
    "hint": "`INTERSECT` va ikki tomonlama `EXCEPT` natijalarini `aircraft_type` bilan JOIN qilib `UNION ALL` orqali birlashtiring.",
    "hintEn": "Combine `(LHR INTERSECT MAN)`, `(LHR EXCEPT MAN)`, and `(MAN EXCEPT LHR)` joined with `aircraft_type` to show total seat capacity per type.",
    "hintRu": "Объедините через `UNION ALL` пересечение `(LHR INTERSECT MAN)` и обе разности (`LHR EXCEPT MAN`, `MAN EXCEPT LHR`) с таблицей `aircraft_type`.",
    "expectedSql": "SELECT t.type_code, t.type_code || ' (' || t.model || ')' AS type_label, t.seats_economy + t.seats_business AS total_seats, 'BOTH BASES' AS basing FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE' INTERSECT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE') b JOIN aircraft_type t ON t.type_code = b.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', t.seats_economy + t.seats_business, 'LHR ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE') l JOIN aircraft_type t ON t.type_code = l.type_code UNION ALL SELECT t.type_code, t.type_code || ' (' || t.model || ')', t.seats_economy + t.seats_business, 'MAN ONLY' FROM (SELECT type_code FROM aircraft WHERE home_base = 'MAN' AND status = 'ACTIVE' EXCEPT SELECT type_code FROM aircraft WHERE home_base = 'LHR' AND status = 'ACTIVE') m JOIN aircraft_type t ON t.type_code = m.type_code ORDER BY basing ASC, total_seats DESC, type_code ASC",
    "taskUz": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'LHR ONLY', 'MAN ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), `seats_economy` va `seats_business` yig'indisi (`total_seats`), toifa yorlig'i (`basing`). Qo'shimcha shart(lar): `status` qiymati `'ACTIVE'` ga teng. Natijani `basing` bo'yicha o'sish, teng bo'lsa `total_seats` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "taskEn": "Using set operations comparing 'LHR' vs 'MAN' with category labels ('BOTH BASES', 'LHR ONLY', 'MAN ONLY'), combine items common to both sets and items unique to the first set into one result. Output columns: `type_code`, `type_code` and `model` joined with parentheses (formatted as `'type_code (model)'`) (`type_label`), sum of `seats_economy` and `seats_business` (`total_seats`), branch label (`basing`). Extra filter(s): `status` equals `'ACTIVE'`. Sort results by `basing` (ascending), then `total_seats` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft, aircraft_type`",
    "taskRu": "С помощью операций над множествами сравнивая 'LHR' и 'MAN' с метками ('BOTH BASES', 'LHR ONLY', 'MAN ONLY'), объедините в один результат общие элементы двух наборов и элементы, имеющиеся только в первом наборе. Выведите столбцы: `type_code`, `type_code` и в скобках `model` (в формате `'type_code (model)'`) (`type_label`), сумма (`seats_economy` и `seats_business`) (`total_seats`), метка ветки (`basing`). Доп. условия: `status` равно `'ACTIVE'`. Отсортируйте результат по `basing` (по возрастанию), затем по `total_seats` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type`",
    "task": "To'plam amallari yordamida ('LHR' va 'MAN' kesimida) ('BOTH BASES', 'LHR ONLY', 'MAN ONLY' teglari bilan) ikkala to'plamda ham uchraydigan hamda faqat birinchisida bor (ikkinchisida yo'q) qiymatlarni birlashtiring. Chiqish ustunlari: `type_code`, `type_code` ortidan qavs ichida `model` ni qo'shib birlashtirilgan yozuv (`'type_code (model)'` ko'rinishida) (`type_label`), `seats_economy` va `seats_business` yig'indisi (`total_seats`), toifa yorlig'i (`basing`). Qo'shimcha shart(lar): `status` qiymati `'ACTIVE'` ga teng. Natijani `basing` bo'yicha o'sish, teng bo'lsa `total_seats` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`"
  },
  {
    "id": 9,
    "marks": 12,
    "tables": [
      "flight",
      "route",
      "aircraft"
    ],
    "title": "Mock 2.0 Q9: Top-2 Eng Kechikkan Reyslar, Ketma-Ket Yig'indi va Delta Tahlili",
    "titleEn": "Mock 2.0 Q9: Per-Destination Top-2 Delays, Running Share & LAG Delta Analytics",
    "titleRu": "Mock 2.0 Q9: Топ-2 задержек по направлениям, накопительный итог и дельта LAG",
    "hint": "Avval oyna funksiyalarini ichki so'rovda hisoblang, so'ng tashqi so'rovda faqat eng yuqori 2 o'rin (`delay_rank <= 2`) larni qoldiring.",
    "hintEn": "Compute window functions (`DENSE_RANK`, running sum, `LAG`, group share) in a derived table first, then filter the outer query for ranks <= 2.",
    "hintRu": "Сначала вычислите оконные функции в подзапросе, затем во внешнем запросе оставьте строки с рангом <= 2.",
    "expectedSql": "SELECT destination_code, flight_no, registration, scheduled_departure, delay_minutes, flights_in_dest, running_delay, delay_rank, delay_vs_prev FROM (SELECT r.destination_code, f.flight_no, a.registration, f.scheduled_departure, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_minutes, COUNT(*) OVER (PARTITION BY r.destination_code) AS flights_in_dest, SUM(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id ROWS UNBOUNDED PRECEDING) AS running_delay, DENSE_RANK() OVER (PARTITION BY r.destination_code ORDER BY (f.actual_departure - f.scheduled_departure) DESC) AS delay_rank, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) - LAG(ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60)) OVER (PARTITION BY r.destination_code ORDER BY f.scheduled_departure, f.flight_id) AS delay_vs_prev FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE r.origin_code IN ('LHR', 'TAS') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-02-01') w WHERE w.delay_rank <= 2 ORDER BY destination_code ASC, delay_rank ASC, scheduled_departure ASC",
    "taskUz": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `destination_code`, `flight_no`, `registration`, `scheduled_departure`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_dest`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida zich reytingi (bo'sh o'rinsiz) (`delay_rank`), uchish kechikishi butun daqiqalarda dan har bir `destination_code` kesimida oldingi qatorning uchish kechikishi butun daqiqalarda qiymati ayirmasi (`delay_vs_prev`). Shart(lar): `origin_code` ('LHR', 'TAS') lardan biri; `status` qiymati `'COMPLETED'` ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik; `delay_rank` qiymati 2 dan kichik yoki teng. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `delay_rank` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "taskEn": "From `flight, route, aircraft`, output: `destination_code`, `flight_no`, `registration`, `scheduled_departure`, departure delay in whole minutes (`delay_minutes`), row count per `destination_code` (`flights_in_dest`), row-by-row running total per `destination_code` (`running_delay`), dense ranking per `destination_code` (no gaps) (`delay_rank`), departure delay in whole minutes minus previous row's departure delay in whole minutes per `destination_code` (`delay_vs_prev`). Filter conditions: `origin_code` is one of ('LHR', 'TAS'); `status` equals `'COMPLETED'`; `scheduled_departure` is greater than or equal to `'2025-01-01'`; `scheduled_departure` is less than `'2025-02-01'`; `delay_rank` is less than or equal to 2. Sort results by `destination_code` (ascending), then `delay_rank` (ascending), then `scheduled_departure` (ascending).\n\n📋 **Source Table(s):** `flight, route, aircraft`",
    "taskRu": "Из `flight, route, aircraft` выведите: `destination_code`, `flight_no`, `registration`, `scheduled_departure`, задержка вылета в целых минутах (`delay_minutes`), количество строк в группе `destination_code` (`flights_in_dest`), построчный накопительный итог в группе `destination_code` (`running_delay`), плотный рейтинг в группе `destination_code` (без пропусков) (`delay_rank`), задержка вылета в целых минутах минус предыдущее значение (задержка вылета в целых минутах) в группе `destination_code` (`delay_vs_prev`). Условия отбора: `origin_code` входит в ('LHR', 'TAS'); `status` равно `'COMPLETED'`; `scheduled_departure` больше или равно `'2025-01-01'`; `scheduled_departure` меньше `'2025-02-01'`; `delay_rank` меньше или равно 2. Отсортируйте результат по `destination_code` (по возрастанию), затем по `delay_rank` (по возрастанию), затем по `scheduled_departure` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, route, aircraft`",
    "task": "`flight, route, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `destination_code`, `flight_no`, `registration`, `scheduled_departure`, uchish kechikishi butun daqiqalarda (`delay_minutes`), har bir `destination_code` kesimida jami qatorlar soni (`flights_in_dest`), har bir `destination_code` kesimida ketma-ket satrma-satr yig'indi (`running_delay`), har bir `destination_code` kesimida zich reytingi (bo'sh o'rinsiz) (`delay_rank`), uchish kechikishi butun daqiqalarda dan har bir `destination_code` kesimida oldingi qatorning uchish kechikishi butun daqiqalarda qiymati ayirmasi (`delay_vs_prev`). Shart(lar): `origin_code` ('LHR', 'TAS') lardan biri; `status` qiymati `'COMPLETED'` ga teng; `scheduled_departure` qiymati `'2025-01-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-02-01'` dan kichik; `delay_rank` qiymati 2 dan kichik yoki teng. Natijani `destination_code` bo'yicha o'sish, teng bo'lsa `delay_rank` bo'yicha o'sish, teng bo'lsa `scheduled_departure` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`"
  },
  {
    "id": 10,
    "marks": 14,
    "tables": [
      "flight",
      "aircraft"
    ],
    "title": "Mock 2.0 Q10: Qisman Kompozit Indeks Dizayni (COMPLETED + Samolyot + Vaqt)",
    "titleEn": "Mock 2.0 Q10: Partial Composite Index Design for Completed Flight Range Lookups",
    "titleRu": "Mock 2.0 Q10: Частичный составной индекс для поиска завершённых рейсов по времени",
    "hint": "Past selektivli `status` ustunini indeks kalitiga emas, qisman indeks (`WHERE status = 'COMPLETED'`) filtriga qo'ying; kalitda avval tenglik (`aircraft_id`), keyin oraliq (`scheduled_departure`) kelishi shart.",
    "hintEn": "Filter low-selectivity `status = 'COMPLETED'` via a partial index `WHERE` predicate, ordering index keys by equality column (`aircraft_id`) first, range (`scheduled_departure`) second.",
    "hintRu": "Вынесите низкоселективный фильтр `status = 'COMPLETED'` в условие `WHERE` частичного индекса, поставив `aircraft_id` перед `scheduled_departure`.",
    "expectedSql": "CREATE INDEX ix_flight_completed_ac_dep ON flight(aircraft_id, scheduled_departure) WHERE status = 'COMPLETED'",
    "taskUz": "`flight` jadvalining (aircraft_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_completed_ac_dep` nomli qisman (partial) indeks yarating (faqat `status` qiymati `'COMPLETED'` ga teng qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `flight`",
    "taskEn": "Create a partial index named `ix_flight_completed_ac_dep` on table `flight` covering (aircraft_id, scheduled_departure) covering only rows where `status` equals `'COMPLETED'`.\n\n📋 **Source Table(s):** `flight`",
    "taskRu": "Создайте частичный индекс с именем `ix_flight_completed_ac_dep` на таблице `flight` по (aircraft_id, scheduled_departure) только для строк, где `status` равно `'COMPLETED'`.\n\n📋 **Исходные таблицы:** `flight`",
    "task": "`flight` jadvalining (aircraft_id, scheduled_departure) ustun(lar)i bo'yicha `ix_flight_completed_ac_dep` nomli qisman (partial) indeks yarating (faqat `status` qiymati `'COMPLETED'` ga teng qatorlari uchun).\n\n📋 **Manba Jadval(lar):** `flight`"
  }
];
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
