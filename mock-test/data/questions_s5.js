/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 5 (201–250)
 * Trilingual (UZ / RU / EN) • Spoiler-Free Tasks & Explicit Sort Requirements
 */
(function (root) {
  const list = [
  {
    "id": 201,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Hech Bir Samolyoti Yo'q Turni Ham Chiqarish (B744)",
    "story": "Mock Q5 kaliti: `aircraft_type` jadvalida `B744` turi bor, lekin flotda bitta ham `B744` yo'q (`INNER JOIN` uni yo'qotadi).",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `registration`. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `type_code` bo'yicha o'sish, teng bo'lsa `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, a.registration FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code ORDER BY t.type_code, a.registration",
    "hint": "`LEFT JOIN aircraft a ON a.type_code = t.type_code` yozing.",
    "tags": [
      "LEFT_JOIN",
      "OUTER_JOIN",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, a.registration FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code ORDER BY t.type_code, a.registration"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `registration`. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `type_code` bo'yicha o'sish, teng bo'lsa `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`LEFT JOIN aircraft a ON a.type_code = t.type_code` yozing.",
    "titleEn": "with no aircraft type also display (B744)",
    "titleRu": "без самолётов тип также вывести (B744)",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, `registration`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `type_code` (ascending), then `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, `registration`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `type_code` (по возрастанию), затем по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`LEFT JOIN aircraft a ON a.type_code = t.type_code` write.",
    "hintRu": "`LEFT JOIN aircraft a ON a.type_code = t.type_code` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 202,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "O'ng Jadvalda Moslik Yo'q Qatorlarni Topish (a.aircraft_id IS NULL)",
    "story": "`LEFT JOIN` + `WHERE right.pk IS NULL` yordamida nafaqaga chiqqan (0 ta samolyotli) turni aniqlaymiz.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`. Shart(lar): `aircraft_id` qiymati ko'rsatilmagan (bo'sh). Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code WHERE a.aircraft_id IS NULL",
    "hint": "`WHERE a.aircraft_id IS NULL` shartini bering.",
    "tags": [
      "LEFT_JOIN",
      "ANTI_JOIN"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code WHERE a.aircraft_id IS NULL"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`. Shart(lar): `aircraft_id` qiymati ko'rsatilmagan (bo'sh). Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`WHERE a.aircraft_id IS NULL` shartini bering.",
    "titleEn": "right table matching absent finding rows (a.aircraft_id IS NULL)",
    "titleRu": "правый таблица подходящий нет поиск строк (a.aircraft_id IS NULL)",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`. Filter conditions: `aircraft_id` is empty (no value recorded). Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`. Условия отбора: `aircraft_id` не заполнено (пустое значение). Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`WHERE a.aircraft_id IS NULL` condition give.",
    "hintRu": "`WHERE a.aircraft_id IS NULL` условие дать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 203,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "COUNT(*) vs COUNT(a.aircraft_id) Tuzog'i!",
    "story": "Agar `COUNT(*)` ishlatsangiz, `B744` ham `1` bo'lib qoladi (chunki NULL qatorni ham sanaydi)! `COUNT(a.aircraft_id)` esa aniq `0` beradi.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`fleet_count`). Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `fleet_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS fleet_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code GROUP BY t.type_code, t.model ORDER BY fleet_count DESC, t.type_code",
    "hint": "`COUNT(*)` emas, `COUNT(a.aircraft_id)` ishlating!",
    "tags": [
      "COUNT_COL",
      "LEFT_JOIN",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS fleet_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code GROUP BY t.type_code, t.model ORDER BY fleet_count DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`fleet_count`). Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `fleet_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`COUNT(*)` emas, `COUNT(a.aircraft_id)` ishlating!",
    "titleEn": "COUNT(*) vs COUNT(a.aircraft_id) trap!",
    "titleRu": "COUNT(*) vs COUNT(a.aircraft_id) ловушка!",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, count of non-NULL `aircraft_id` (`fleet_count`). Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `fleet_count` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, число непустых `aircraft_id` (`fleet_count`). Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `fleet_count` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`COUNT(*)` not, `COUNT(a.aircraft_id)` use!",
    "hintRu": "`COUNT(*)` не, `COUNT(a.aircraft_id)` использовать!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 204,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Filter Tuzog'i: ON Ichidagi Shart vs WHERE",
    "story": "Agar `WHERE a.home_base = 'LHR'` deb yozsangiz, `LEFT JOIN` dagi NULL qatorlar yo'qoladi! Shart `ON` ichida bo'lishi shart.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`lhr_count`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `lhr_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS lhr_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY lhr_count DESC, t.type_code",
    "hint": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`!",
    "tags": [
      "LEFT_JOIN_ON",
      "TRAP",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS lhr_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY lhr_count DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`lhr_count`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `lhr_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`!",
    "titleEn": "Filter trap: ON inside condition vs WHERE",
    "titleRu": "Filter ловушка: ON внутри условие vs WHERE",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, count of non-NULL `aircraft_id` (`lhr_count`). Filter conditions: `home_base` equals 'LHR'. Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `lhr_count` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, число непустых `aircraft_id` (`lhr_count`). Условия отбора: `home_base` равно 'LHR'. Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `lhr_count` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`!",
    "hintRu": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 205,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mamlakatlar va Ulardagi Aeroportlar Soni",
    "story": "Ba'zi mamlakatlarda (`IE` - Ireland) bizning aeroportlarimiz yo'q (`0`). `LEFT JOIN` bilan barchasini ko'ramiz.",
    "taskUz": "`country, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_code`, `country_name`, `airport_code` bo'sh bo'lmaganlar soni (`airport_count`). Qatorlarni `country_code`, `country_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `airport_count` bo'yicha kamayish, teng bo'lsa `country_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country, airport`",
    "expectedSql": "SELECT c.country_code, c.country_name, COUNT(a.airport_code) AS airport_count FROM country c LEFT JOIN airport a ON a.country_code = c.country_code GROUP BY c.country_code, c.country_name ORDER BY airport_count DESC, c.country_code",
    "hint": "`COUNT(a.airport_code)` bilan NULL larni 0 deb sanang.",
    "tags": [
      "LEFT_JOIN",
      "COUNT_COL",
      "COUNTRY"
    ],
    "solutions": [
      "SELECT c.country_code, c.country_name, COUNT(a.airport_code) AS airport_count FROM country c LEFT JOIN airport a ON a.country_code = c.country_code GROUP BY c.country_code, c.country_name ORDER BY airport_count DESC, c.country_code"
    ],
    "task": "`country, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_code`, `country_name`, `airport_code` bo'sh bo'lmaganlar soni (`airport_count`). Qatorlarni `country_code`, `country_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `airport_count` bo'yicha kamayish, teng bo'lsa `country_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country, airport`",
    "explanation": "`COUNT(a.airport_code)` bilan NULL larni 0 deb sanang.",
    "titleEn": "countries and Ulardagi airports count",
    "titleRu": "страны и Ulardagi аэропорты количество",
    "taskEn": "From `country, airport`, output: `country_code`, `country_name`, count of non-NULL `airport_code` (`airport_count`). Group rows by `country_code`, `country_name`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `airport_count` (descending), then `country_code` (ascending).\n\n📋 **Source Table(s):** `country, airport`",
    "taskRu": "Из `country, airport` выведите: `country_code`, `country_name`, число непустых `airport_code` (`airport_count`). Сгруппируйте строки по `country_code`, `country_name`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `airport_count` (по убыванию), затем по `country_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `country, airport`",
    "hintEn": "`COUNT(a.airport_code)` with NULL 0 as count.",
    "hintRu": "`COUNT(a.airport_code)` с NULL 0 как посчитать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 206,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Muhandislar va Bajargan Ta'mirlari Soni",
    "story": "Har bir muhandis (`job_title = 'ENGINEER'`) jami nechta ta'mir hodisasini bajargan?",
    "taskUz": "`employee, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `event_id` bo'sh bo'lmaganlar soni (`maint_count`). Shart(lar): `job_title` qiymati 'ENGINEER' ga teng. Qatorlarni `emp_id`, `last_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `maint_count` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event`",
    "expectedSql": "SELECT e.last_name, COUNT(m.event_id) AS maint_count FROM employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id WHERE e.job_title = 'ENGINEER' GROUP BY e.emp_id, e.last_name ORDER BY maint_count DESC, e.last_name",
    "hint": "`WHERE e.job_title = 'ENGINEER'` chap jadvalga tegishli bo'lgani uchun xavfsiz!",
    "tags": [
      "LEFT_JOIN",
      "ENGINEER",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT e.last_name, COUNT(m.event_id) AS maint_count FROM employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id WHERE e.job_title = 'ENGINEER' GROUP BY e.emp_id, e.last_name ORDER BY maint_count DESC, e.last_name"
    ],
    "task": "`employee, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `event_id` bo'sh bo'lmaganlar soni (`maint_count`). Shart(lar): `job_title` qiymati 'ENGINEER' ga teng. Qatorlarni `emp_id`, `last_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `maint_count` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event`",
    "explanation": "`WHERE e.job_title = 'ENGINEER'` chap jadvalga tegishli bo'lgani uchun xavfsiz!",
    "titleEn": "engineers and execute maintenance count",
    "titleRu": "инженеры и выполнить техобслуживание количество",
    "taskEn": "From `employee, maintenance_event`, output: `last_name`, count of non-NULL `event_id` (`maint_count`). Filter conditions: `job_title` equals 'ENGINEER'. Group rows by `emp_id`, `last_name`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `maint_count` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee, maintenance_event`",
    "taskRu": "Из `employee, maintenance_event` выведите: `last_name`, число непустых `event_id` (`maint_count`). Условия отбора: `job_title` равно 'ENGINEER'. Сгруппируйте строки по `emp_id`, `last_name`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `maint_count` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee, maintenance_event`",
    "hintEn": "`WHERE e.job_title = 'ENGINEER'` left table tegishli with / matching for xavfsiz!",
    "hintRu": "`WHERE e.job_title = 'ENGINEER'` левый таблица tegishli с для xavfsiz!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 207,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Xizmat Ko'rsatmagan Samolyotlar Tekshiruvi (TAS Bazasi)",
    "story": "Barcha `aircraft_type` lar bo'yicha `'TAS'` bazasidagi samolyotlar soni (0 lar bilan).",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`tas_count`). Shart(lar): `home_base` qiymati 'TAS' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `tas_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS tas_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'TAS' GROUP BY t.type_code, t.model ORDER BY tas_count DESC, t.type_code",
    "hint": "`AND a.home_base = 'TAS'` ni `ON` ga yozing.",
    "tags": [
      "LEFT_JOIN_ON",
      "TAS"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS tas_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'TAS' GROUP BY t.type_code, t.model ORDER BY tas_count DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`tas_count`). Shart(lar): `home_base` qiymati 'TAS' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `tas_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`AND a.home_base = 'TAS'` ni `ON` ga yozing.",
    "titleEn": "service show aircraft inspection / check (TAS base)",
    "titleRu": "обслуживание показать самолёты проверка (TAS база)",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, count of non-NULL `aircraft_id` (`tas_count`). Filter conditions: `home_base` equals 'TAS'. Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `tas_count` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, число непустых `aircraft_id` (`tas_count`). Условия отбора: `home_base` равно 'TAS'. Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `tas_count` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base = 'TAS'` to `ON` write.",
    "hintRu": "`AND a.home_base = 'TAS'` к `ON` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 208,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Aeroportlar va Ulardan Boshlanuvchi Yo'nalishlar Soni",
    "story": "Faqat 4 ta hubdan (`LHR`, `MAN`, `TAS`, `DXB`) reyslar uchadi, qolgan 20 ta aeroportda jo'nash yo'nalishi `0`!",
    "taskUz": "`airport, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `route_id` bo'sh bo'lmaganlar soni (`outbound_routes`). Qatorlarni `airport_code`, `city` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `outbound_routes` bo'yicha kamayish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, route`",
    "expectedSql": "SELECT ap.airport_code, ap.city, COUNT(r.route_id) AS outbound_routes FROM airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code GROUP BY ap.airport_code, ap.city ORDER BY outbound_routes DESC, ap.airport_code",
    "hint": "`COUNT(r.route_id)` yozing.",
    "tags": [
      "LEFT_JOIN",
      "ROUTE",
      "AIRPORT"
    ],
    "solutions": [
      "SELECT ap.airport_code, ap.city, COUNT(r.route_id) AS outbound_routes FROM airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code GROUP BY ap.airport_code, ap.city ORDER BY outbound_routes DESC, ap.airport_code"
    ],
    "task": "`airport, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `route_id` bo'sh bo'lmaganlar soni (`outbound_routes`). Qatorlarni `airport_code`, `city` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `outbound_routes` bo'yicha kamayish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, route`",
    "explanation": "`COUNT(r.route_id)` yozing.",
    "titleEn": "airports and Ulardan Boshlanuvchi routes count",
    "titleRu": "аэропорты и Ulardan Boshlanuvchi маршруты количество",
    "taskEn": "From `airport, route`, output: `airport_code`, `city`, count of non-NULL `route_id` (`outbound_routes`). Group rows by `airport_code`, `city`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `outbound_routes` (descending), then `airport_code` (ascending).\n\n📋 **Source Table(s):** `airport, route`",
    "taskRu": "Из `airport, route` выведите: `airport_code`, `city`, число непустых `route_id` (`outbound_routes`). Сгруппируйте строки по `airport_code`, `city`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `outbound_routes` (по убыванию), затем по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport, route`",
    "hintEn": "`COUNT(r.route_id)` write.",
    "hintRu": "`COUNT(r.route_id)` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 209,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Kapitanlar va Ularning Aprel 1–10 Reyslari Soni",
    "story": "Barcha kapitanlar (`job_title = 'CAPTAIN'`) 2025-yil 1–10 aprel oralig'ida nechta COMPLETED parvoz bajargan (0 bo'lsa ham chiqsin)?",
    "taskUz": "`employee, flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `flight_id` bo'sh bo'lmaganlar soni (`flight_count`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Qatorlarni `emp_id`, `first_name`, `last_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `flight_count` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, flight`",
    "expectedSql": "SELECT e.first_name, e.last_name, COUNT(f.flight_id) AS flight_count FROM employee e LEFT JOIN flight f ON f.captain_id = e.emp_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' WHERE e.job_title = 'CAPTAIN' GROUP BY e.emp_id, e.first_name, e.last_name ORDER BY flight_count DESC, e.last_name",
    "hint": "Parvozga oid barcha filtrlar `LEFT JOIN ... ON` ichida turishi shart!",
    "tags": [
      "LEFT_JOIN_ON",
      "CAPTAIN",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, COUNT(f.flight_id) AS flight_count FROM employee e LEFT JOIN flight f ON f.captain_id = e.emp_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' WHERE e.job_title = 'CAPTAIN' GROUP BY e.emp_id, e.first_name, e.last_name ORDER BY flight_count DESC, e.last_name"
    ],
    "task": "`employee, flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `flight_id` bo'sh bo'lmaganlar soni (`flight_count`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng; `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Qatorlarni `emp_id`, `first_name`, `last_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `flight_count` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, flight`",
    "explanation": "Parvozga oid barcha filtrlar `LEFT JOIN ... ON` ichida turishi shart!",
    "titleEn": "captains and their April 1–10 flights count",
    "titleRu": "капитаны и их апрель 1–10 рейсы количество",
    "taskEn": "From `employee, flight`, output: `first_name`, `last_name`, count of non-NULL `flight_id` (`flight_count`). Filter conditions: `job_title` equals 'CAPTAIN'; `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Group rows by `emp_id`, `first_name`, `last_name`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `flight_count` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee, flight`",
    "taskRu": "Из `employee, flight` выведите: `first_name`, `last_name`, число непустых `flight_id` (`flight_count`). Условия отбора: `job_title` равно 'CAPTAIN'; `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Сгруппируйте строки по `emp_id`, `first_name`, `last_name`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `flight_count` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee, flight`",
    "hintEn": "flights oid all filter `LEFT JOIN ... ON` inside must be condition!",
    "hintRu": "рейсы oid все фильтр `LEFT JOIN ... ON` внутри должно находиться условие!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 210,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Menejerlar va Ularning Qo'l Ostidagilar Soni",
    "story": "Har bir `MANAGER` qo'l ostida nechta xodim ishlaydi?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `emp_id` bo'sh bo'lmaganlar soni (`team_size`). Shart(lar): `job_title` qiymati 'MANAGER' ga teng. Qatorlarni `emp_id`, `last_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `team_size` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT m.last_name, COUNT(sub.emp_id) AS team_size FROM employee m LEFT JOIN employee sub ON sub.manager_id = m.emp_id WHERE m.job_title = 'MANAGER' GROUP BY m.emp_id, m.last_name ORDER BY team_size DESC, m.last_name",
    "hint": "Self `LEFT JOIN` ishlating.",
    "tags": [
      "SELF_JOIN",
      "LEFT_JOIN"
    ],
    "solutions": [
      "SELECT m.last_name, COUNT(sub.emp_id) AS team_size FROM employee m LEFT JOIN employee sub ON sub.manager_id = m.emp_id WHERE m.job_title = 'MANAGER' GROUP BY m.emp_id, m.last_name ORDER BY team_size DESC, m.last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `emp_id` bo'sh bo'lmaganlar soni (`team_size`). Shart(lar): `job_title` qiymati 'MANAGER' ga teng. Qatorlarni `emp_id`, `last_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `team_size` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Self `LEFT JOIN` ishlating.",
    "titleEn": "managers and their manual under count",
    "titleRu": "менеджеры и их ручной под количество",
    "taskEn": "From `employee`, output: `last_name`, count of non-NULL `emp_id` (`team_size`). Filter conditions: `job_title` equals 'MANAGER'. Group rows by `emp_id`, `last_name`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `team_size` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, число непустых `emp_id` (`team_size`). Условия отбора: `job_title` равно 'MANAGER'. Сгруппируйте строки по `emp_id`, `last_name`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `team_size` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "Self `LEFT JOIN` use.",
    "hintRu": "Self `LEFT JOIN` использовать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 211,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Maosh Darajasi va Xodimlar Soni ( + BETWEEN)",
    "story": "Har bir `salary_band` ga nechta xodim tushadi?",
    "taskUz": "`salary_band, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `band_name`, `emp_id` bo'sh bo'lmaganlar soni (`emp_count`). Shart(lar): sb.high_salary. Qatorlarni `band_id`, `band_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `band_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `salary_band, employee`",
    "expectedSql": "SELECT sb.band_name, COUNT(e.emp_id) AS emp_count FROM salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name ORDER BY sb.band_id",
    "hint": "`LEFT JOIN ... ON e.salary BETWEEN ...`.",
    "tags": [
      "LEFT_JOIN",
      "SALARY_BAND"
    ],
    "solutions": [
      "SELECT sb.band_name, COUNT(e.emp_id) AS emp_count FROM salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name ORDER BY sb.band_id"
    ],
    "task": "`salary_band, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `band_name`, `emp_id` bo'sh bo'lmaganlar soni (`emp_count`). Shart(lar): sb.high_salary. Qatorlarni `band_id`, `band_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `band_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `salary_band, employee`",
    "explanation": "`LEFT JOIN ... ON e.salary BETWEEN ...`.",
    "titleEn": "salary level and employees count ( + BETWEEN)",
    "titleRu": "зарплата уровень и сотрудники количество ( + BETWEEN)",
    "taskEn": "From `salary_band, employee`, output: `band_name`, count of non-NULL `emp_id` (`emp_count`). Filter conditions: sb.high_salary. Group rows by `band_id`, `band_name`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `band_id` (ascending).\n\n📋 **Source Table(s):** `salary_band, employee`",
    "taskRu": "Из `salary_band, employee` выведите: `band_name`, число непустых `emp_id` (`emp_count`). Условия отбора: sb.high_salary. Сгруппируйте строки по `band_id`, `band_name`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `band_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `salary_band, employee`",
    "hintEn": "`LEFT JOIN ... ON e.salary BETWEEN ...`.",
    "hintRu": "`LEFT JOIN ... ON e.salary BETWEEN ...`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 212,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Samolyotlar va Ularning AOG Hodisalari Soni",
    "story": "Barcha `LHR` samolyotlarida nechta `'AOG'` favqulodda ta'mir sodir bo'lgan (0 lar bilan)?",
    "taskUz": "`aircraft, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `event_id` bo'sh bo'lmaganlar soni (`aog_count`). Shart(lar): `home_base` qiymati 'LHR' ga teng; `event_type` qiymati 'AOG' ga teng. Qatorlarni `aircraft_id`, `registration` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `aog_count` bo'yicha kamayish, teng bo'lsa `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event`",
    "expectedSql": "SELECT a.registration, COUNT(m.event_id) AS aog_count FROM aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id AND m.event_type = 'AOG' WHERE a.home_base = 'LHR' GROUP BY a.aircraft_id, a.registration ORDER BY aog_count DESC, a.registration",
    "hint": "`AND m.event_type = 'AOG'` ni `ON` ichiga qo'ying.",
    "tags": [
      "LEFT_JOIN_ON",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, COUNT(m.event_id) AS aog_count FROM aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id AND m.event_type = 'AOG' WHERE a.home_base = 'LHR' GROUP BY a.aircraft_id, a.registration ORDER BY aog_count DESC, a.registration"
    ],
    "task": "`aircraft, maintenance_event` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, `event_id` bo'sh bo'lmaganlar soni (`aog_count`). Shart(lar): `home_base` qiymati 'LHR' ga teng; `event_type` qiymati 'AOG' ga teng. Qatorlarni `aircraft_id`, `registration` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `aog_count` bo'yicha kamayish, teng bo'lsa `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event`",
    "explanation": "`AND m.event_type = 'AOG'` ni `ON` ichiga qo'ying.",
    "titleEn": "aircraft and their AOG events count",
    "titleRu": "самолёты и их AOG события количество",
    "taskEn": "From `aircraft, maintenance_event`, output: `registration`, count of non-NULL `event_id` (`aog_count`). Filter conditions: `home_base` equals 'LHR'; `event_type` equals 'AOG'. Group rows by `aircraft_id`, `registration`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `aog_count` (descending), then `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft, maintenance_event`",
    "taskRu": "Из `aircraft, maintenance_event` выведите: `registration`, число непустых `event_id` (`aog_count`). Условия отбора: `home_base` равно 'LHR'; `event_type` равно 'AOG'. Сгруппируйте строки по `aircraft_id`, `registration`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `aog_count` (по убыванию), затем по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, maintenance_event`",
    "hintEn": "`AND m.event_type = 'AOG'` `ON` into place / put.",
    "hintRu": "`AND m.event_type = 'AOG'` `ON` внутрь поставьте.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 213,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Ishga Olinmagan Nomzodlar (job_applicant employee)",
    "story": "Nomzodlar orasidan hali `employee` jadvaliga qo'shilmaganlarni `LEFT JOIN` bilan toping.",
    "taskUz": "`job_applicant, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `emp_id` qiymati ko'rsatilmagan (bo'sh). Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "expectedSql": "SELECT ja.first_name, ja.last_name, ja.job_title FROM job_applicant ja LEFT JOIN employee e ON e.first_name = ja.first_name AND e.last_name = ja.last_name WHERE e.emp_id IS NULL ORDER BY ja.last_name",
    "hint": "`WHERE e.emp_id IS NULL` anti-join.",
    "tags": [
      "LEFT_JOIN",
      "ANTI_JOIN",
      "APPLICANT"
    ],
    "solutions": [
      "SELECT ja.first_name, ja.last_name, ja.job_title FROM job_applicant ja LEFT JOIN employee e ON e.first_name = ja.first_name AND e.last_name = ja.last_name WHERE e.emp_id IS NULL ORDER BY ja.last_name"
    ],
    "task": "`job_applicant, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `first_name`, `last_name`, `job_title`. Shart(lar): `emp_id` qiymati ko'rsatilmagan (bo'sh). Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `job_applicant, employee`",
    "explanation": "`WHERE e.emp_id IS NULL` anti-join.",
    "titleEn": "to work not included applicants (job_applicant employee)",
    "titleRu": "на работу не включённые кандидаты (job_applicant employee)",
    "taskEn": "From `job_applicant, employee`, output: `first_name`, `last_name`, `job_title`. Filter conditions: `emp_id` is empty (no value recorded). Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `job_applicant, employee`",
    "taskRu": "Из `job_applicant, employee` выведите: `first_name`, `last_name`, `job_title`. Условия отбора: `emp_id` не заполнено (пустое значение). Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `job_applicant, employee`",
    "hintEn": "`WHERE e.emp_id IS NULL` anti-join.",
    "hintRu": "`WHERE e.emp_id IS NULL` anti-join.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 214,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "ACTIVE Samolyotlar Soni Har Bir Turda",
    "story": "Har bir `aircraft_type` dagi faqat `'ACTIVE'` holatdagi samolyotlar soni (0 bo'lsa ham chiqsin).",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`active_count`). Shart(lar): `status` qiymati 'ACTIVE' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `active_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS active_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.status = 'ACTIVE' GROUP BY t.type_code, t.model ORDER BY active_count DESC, t.type_code",
    "hint": "`AND a.status = 'ACTIVE'` shartini `ON` ichiga qo'ying.",
    "tags": [
      "LEFT_JOIN_ON",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS active_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.status = 'ACTIVE' GROUP BY t.type_code, t.model ORDER BY active_count DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`active_count`). Shart(lar): `status` qiymati 'ACTIVE' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `active_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`AND a.status = 'ACTIVE'` shartini `ON` ichiga qo'ying.",
    "titleEn": "ACTIVE aircraft count each type",
    "titleRu": "ACTIVE самолёты количество для каждого тип",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, count of non-NULL `aircraft_id` (`active_count`). Filter conditions: `status` equals 'ACTIVE'. Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `active_count` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, число непустых `aircraft_id` (`active_count`). Условия отбора: `status` равно 'ACTIVE'. Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `active_count` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.status = 'ACTIVE'` condition `ON` into place / put.",
    "hintRu": "`AND a.status = 'ACTIVE'` условие `ON` внутрь поставьте.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 215,
    "sector": 5,
    "difficulty": "Sektor 5 • Oson",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Ishlab Chiqaruvchi Bo'yicha Umumiy Flot va Jami Xizmatlar",
    "story": "`aircraft_type` dagi barcha turlar uchun `STORED` samolyotlar sonini hisoblang.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `aircraft_id` bo'sh bo'lmaganlar soni (`stored_count`). Shart(lar): `status` qiymati 'STORED' ga teng. Qatorlarni `type_code`, `manufacturer` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `stored_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, COUNT(a.aircraft_id) AS stored_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.status = 'STORED' GROUP BY t.type_code, t.manufacturer ORDER BY stored_count DESC, t.type_code",
    "hint": "`AND a.status = 'STORED'` ni `ON` ga yozing.",
    "tags": [
      "LEFT_JOIN_ON",
      "STORED"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, COUNT(a.aircraft_id) AS stored_count FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.status = 'STORED' GROUP BY t.type_code, t.manufacturer ORDER BY stored_count DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `aircraft_id` bo'sh bo'lmaganlar soni (`stored_count`). Shart(lar): `status` qiymati 'STORED' ga teng. Qatorlarni `type_code`, `manufacturer` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `stored_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`AND a.status = 'STORED'` ni `ON` ga yozing.",
    "titleEn": "manufacturer by overall fleet and total service",
    "titleRu": "производитель по общий флот и итого обслуживание",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, count of non-NULL `aircraft_id` (`stored_count`). Filter conditions: `status` equals 'STORED'. Group rows by `type_code`, `manufacturer`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `stored_count` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, число непустых `aircraft_id` (`stored_count`). Условия отбора: `status` равно 'STORED'. Сгруппируйте строки по `type_code`, `manufacturer`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `stored_count` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.status = 'STORED'` to `ON` write.",
    "hintRu": "`AND a.status = 'STORED'` к `ON` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 216,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Asosi: Baza Bo'yicha Samolyotlar Ro'yxati",
    "story": "Mock Q5 ning ikkinchi asosiy quroli: `STRING_AGG(col, ', ')` bir guruhdagi barcha satrlarni bitta matnga birlashtiradi!",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `home_base`, jami yozuvlar soni (`fleet_count`), alifbo tartibida vergul bilan ro'yxat (`regs`). Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Qatorlarni `home_base` bo'yicha guruhlang. Natijani `home_base` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT home_base, COUNT(*) AS fleet_count, STRING_AGG(registration, ', ') AS regs FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY home_base",
    "hint": "`STRING_AGG(registration, ', ')` yozing.",
    "tags": [
      "STRING_AGG",
      "GROUP_BY",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT home_base, COUNT(*) AS fleet_count, STRING_AGG(registration, ', ') AS regs FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY home_base"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `home_base`, jami yozuvlar soni (`fleet_count`), alifbo tartibida vergul bilan ro'yxat (`regs`). Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Qatorlarni `home_base` bo'yicha guruhlang. Natijani `home_base` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`STRING_AGG(registration, ', ')` yozing.",
    "titleEn": "basics: base by aircraft list",
    "titleRu": "основы: база по самолёты список",
    "taskEn": "From `aircraft`, output: `home_base`, total row count (`fleet_count`), alphabetical comma-separated list (`regs`). Filter conditions: `home_base` is filled in (not empty). Group rows by `home_base`. Sort results by `home_base` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `home_base`, общее число строк (`fleet_count`), список через запятую по алфавиту (`regs`). Условия отбора: `home_base` заполнено (не пустое). Сгруппируйте строки по `home_base`. Отсортируйте результат по `home_base` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`STRING_AGG(registration, ', ')` write.",
    "hintRu": "`STRING_AGG(registration, ', ')` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 217,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Ichida Alifbo Tartiblash (ORDER BY a.registration)",
    "story": "`STRING_AGG` ichida vergul bilan birlashtirilgan qiymatlar alifbo tartibida bo'lishi uchun `ORDER BY` ni qavsning ichiga yozing!",
    "taskUz": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `home_base`, alifbo tartibida vergul bilan ro'yxat (`sorted_regs`). Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Qatorlarni `home_base` bo'yicha guruhlang. Natijani `home_base` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "expectedSql": "SELECT home_base, STRING_AGG(registration, ', ' ORDER BY registration) AS sorted_regs FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY home_base",
    "hint": "`STRING_AGG(registration, ', ' ORDER BY registration)`.",
    "tags": [
      "STRING_AGG",
      "ORDER_BY",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT home_base, STRING_AGG(registration, ', ' ORDER BY registration) AS sorted_regs FROM aircraft WHERE home_base IS NOT NULL GROUP BY home_base ORDER BY home_base"
    ],
    "task": "`aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `home_base`, alifbo tartibida vergul bilan ro'yxat (`sorted_regs`). Shart(lar): `home_base` qiymati kiritilgan (bo'sh emas). Qatorlarni `home_base` bo'yicha guruhlang. Natijani `home_base` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft`",
    "explanation": "`STRING_AGG(registration, ', ' ORDER BY registration)`.",
    "titleEn": "inside alphabetical sort (ORDER BY a.registration)",
    "titleRu": "внутри алфавитный упорядочить (ORDER BY a.registration)",
    "taskEn": "From `aircraft`, output: `home_base`, alphabetical comma-separated list (`sorted_regs`). Filter conditions: `home_base` is filled in (not empty). Group rows by `home_base`. Sort results by `home_base` (ascending).\n\n📋 **Source Table(s):** `aircraft`",
    "taskRu": "Из `aircraft` выведите: `home_base`, список через запятую по алфавиту (`sorted_regs`). Условия отбора: `home_base` заполнено (не пустое). Сгруппируйте строки по `home_base`. Отсортируйте результат по `home_base` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft`",
    "hintEn": "`STRING_AGG(registration, ', ' ORDER BY registration)`.",
    "hintRu": "`STRING_AGG(registration, ', ' ORDER BY registration)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 218,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "((...), '') — NULL Ro'yxatni Bo'sh Satrga Aylantirish",
    "story": "Agar guruhda 0 ta element topilsa, `STRING_AGG` `NULL` qaytaradi. Mock Q5 bo'sh ro'yxat (`''`) talab qiladi!",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `aircraft_id` bo'sh bo'lmaganlar soni (`lgw_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LGW' ga teng. Qatorlarni `type_code` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `lgw_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, COUNT(a.aircraft_id) AS lgw_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LGW' GROUP BY t.type_code ORDER BY lgw_count DESC, t.type_code",
    "hint": "`COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '')`!",
    "tags": [
      "COALESCE",
      "STRING_AGG",
      "MOCK_Q5"
    ],
    "solutions": [
      "SELECT t.type_code, COUNT(a.aircraft_id) AS lgw_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LGW' GROUP BY t.type_code ORDER BY lgw_count DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `aircraft_id` bo'sh bo'lmaganlar soni (`lgw_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LGW' ga teng. Qatorlarni `type_code` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `lgw_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '')`!",
    "titleEn": "((...), '') — NULL list empty Satrga Aylantirish",
    "titleRu": "((...), '') — NULL список пустой Satrga Aylantirish",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, count of non-NULL `aircraft_id` (`lgw_count`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `home_base` equals 'LGW'. Group rows by `type_code`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `lgw_count` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, число непустых `aircraft_id` (`lgw_count`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `home_base` равно 'LGW'. Сгруппируйте строки по `type_code`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `lgw_count` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '')`!",
    "hintRu": "`COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '')`!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 219,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mamlakatlar Bo'yicha Aeroportlar Ro'yxati",
    "story": "Har bir davlatdagi aeroport kodlarini vergul bilan ajratib chiqaring (0 ta aeroportli davlatda bo'sh satr `''`).",
    "taskUz": "`country, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_name`, `airport_code` bo'sh bo'lmaganlar soni (`cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`codes`). Qatorlarni `country_code`, `country_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `cnt` bo'yicha kamayish, teng bo'lsa `country_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country, airport`",
    "expectedSql": "SELECT c.country_name, COUNT(a.airport_code) AS cnt, COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '') AS codes FROM country c LEFT JOIN airport a ON a.country_code = c.country_code GROUP BY c.country_code, c.country_name ORDER BY cnt DESC, c.country_name",
    "hint": "`COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '')`.",
    "tags": [
      "STRING_AGG",
      "LEFT_JOIN",
      "COUNTRY"
    ],
    "solutions": [
      "SELECT c.country_name, COUNT(a.airport_code) AS cnt, COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '') AS codes FROM country c LEFT JOIN airport a ON a.country_code = c.country_code GROUP BY c.country_code, c.country_name ORDER BY cnt DESC, c.country_name"
    ],
    "task": "`country, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_name`, `airport_code` bo'sh bo'lmaganlar soni (`cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`codes`). Qatorlarni `country_code`, `country_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `cnt` bo'yicha kamayish, teng bo'lsa `country_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country, airport`",
    "explanation": "`COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '')`.",
    "titleEn": "countries by airports list",
    "titleRu": "страны по аэропорты список",
    "taskEn": "From `country, airport`, output: `country_name`, count of non-NULL `airport_code` (`cnt`), alphabetical comma-separated list (or '' if none) (`codes`). Group rows by `country_code`, `country_name`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `cnt` (descending), then `country_name` (ascending).\n\n📋 **Source Table(s):** `country, airport`",
    "taskRu": "Из `country, airport` выведите: `country_name`, число непустых `airport_code` (`cnt`), список через запятую по алфавиту (или '') (`codes`). Сгруппируйте строки по `country_code`, `country_name`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `cnt` (по убыванию), затем по `country_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `country, airport`",
    "hintEn": "`COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '')`.",
    "hintRu": "`COALESCE(STRING_AGG(a.airport_code, ', ' ORDER BY a.airport_code), '')`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 220,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Lavozim Bo'yicha Xodimlar Familiyalari Ro'yxati",
    "story": "Har bir `job_title` dagi xodimlar familiyalarini alifbo tartibida bitta satrga jamlaymiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, jami yozuvlar soni (`staff_cnt`), alifbo tartibida vergul bilan ro'yxat (`staff_list`). Qatorlarni `job_title` bo'yicha guruhlang. Natijani `staff_cnt` bo'yicha kamayish, teng bo'lsa `job_title` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT job_title, COUNT(*) AS staff_cnt, STRING_AGG(last_name, ', ' ORDER BY last_name) AS staff_list FROM employee GROUP BY job_title ORDER BY staff_cnt DESC, job_title",
    "hint": "`STRING_AGG(last_name, ', ' ORDER BY last_name)`.",
    "tags": [
      "STRING_AGG",
      "EMPLOYEE"
    ],
    "solutions": [
      "SELECT job_title, COUNT(*) AS staff_cnt, STRING_AGG(last_name, ', ' ORDER BY last_name) AS staff_list FROM employee GROUP BY job_title ORDER BY staff_cnt DESC, job_title"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `job_title`, jami yozuvlar soni (`staff_cnt`), alifbo tartibida vergul bilan ro'yxat (`staff_list`). Qatorlarni `job_title` bo'yicha guruhlang. Natijani `staff_cnt` bo'yicha kamayish, teng bo'lsa `job_title` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`STRING_AGG(last_name, ', ' ORDER BY last_name)`.",
    "titleEn": "job roles by employees last name list",
    "titleRu": "должности по сотрудники фамилия список",
    "taskEn": "From `employee`, output: `job_title`, total row count (`staff_cnt`), alphabetical comma-separated list (`staff_list`). Group rows by `job_title`. Sort results by `staff_cnt` (descending), then `job_title` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `job_title`, общее число строк (`staff_cnt`), список через запятую по алфавиту (`staff_list`). Сгруппируйте строки по `job_title`. Отсортируйте результат по `staff_cnt` (по убыванию), затем по `job_title` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`STRING_AGG(last_name, ', ' ORDER BY last_name)`.",
    "hintRu": "`STRING_AGG(last_name, ', ' ORDER BY last_name)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 221,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Baza Aeroporti Bo'yicha Kapitanlar Ro'yxati",
    "story": "Har bir aeroportda (`LHR`, `MAN`, `TAS`, `LGW`, `EDI`) qaysi kapitanlar joylashgan?",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`cap_count`), to'liq ism (`ism familiya`) (`captains`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Qatorlarni `base_airport` bo'yicha guruhlang. Natijani `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT base_airport, COUNT(*) AS cap_count, STRING_AGG(first_name || ' ' || last_name, '; ' ORDER BY last_name) AS captains FROM employee WHERE job_title = 'CAPTAIN' GROUP BY base_airport ORDER BY base_airport",
    "hint": "`; ` ajratuvchi sifatida `STRING_AGG(..., '; ' ORDER BY last_name)` yozing.",
    "tags": [
      "STRING_AGG",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT base_airport, COUNT(*) AS cap_count, STRING_AGG(first_name || ' ' || last_name, '; ' ORDER BY last_name) AS captains FROM employee WHERE job_title = 'CAPTAIN' GROUP BY base_airport ORDER BY base_airport"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `base_airport`, jami yozuvlar soni (`cap_count`), to'liq ism (`ism familiya`) (`captains`). Shart(lar): `job_title` qiymati 'CAPTAIN' ga teng. Qatorlarni `base_airport` bo'yicha guruhlang. Natijani `base_airport` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "`; ` ajratuvchi sifatida `STRING_AGG(..., '; ' ORDER BY last_name)` yozing.",
    "titleEn": "base airports by captains list",
    "titleRu": "база аэропорты по капитаны список",
    "taskEn": "From `employee`, output: `base_airport`, total row count (`cap_count`), full name (`first_name last_name`) (`captains`). Filter conditions: `job_title` equals 'CAPTAIN'. Group rows by `base_airport`. Sort results by `base_airport` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `base_airport`, общее число строк (`cap_count`), полное имя (`Имя Фамилия`) (`captains`). Условия отбора: `job_title` равно 'CAPTAIN'. Сгруппируйте строки по `base_airport`. Отсортируйте результат по `base_airport` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "`; ` extract as `STRING_AGG(..., '; ' ORDER BY last_name)` write.",
    "hintRu": "`; ` выделить как `STRING_AGG(..., '; ' ORDER BY last_name)` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 222,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Menejerlar va Qo'l Ostidagi Xodimlar Ro'yxati",
    "story": "Har bir menejerga bo'ysunadigan xodimlar familiyalari ro'yxatini tuzamiz.",
    "taskUz": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `emp_id` bo'sh bo'lmaganlar soni (`team_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`team_members`). Shart(lar): `job_title` qiymati 'MANAGER' ga teng. Qatorlarni `emp_id`, `last_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `team_cnt` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT m.last_name, COUNT(s.emp_id) AS team_cnt, COALESCE(STRING_AGG(s.last_name, ', ' ORDER BY s.last_name), '') AS team_members FROM employee m LEFT JOIN employee s ON s.manager_id = m.emp_id WHERE m.job_title = 'MANAGER' GROUP BY m.emp_id, m.last_name ORDER BY team_cnt DESC, m.last_name",
    "hint": "Self `LEFT JOIN` + `COALESCE(STRING_AGG(...), '')`.",
    "tags": [
      "STRING_AGG",
      "SELF_JOIN",
      "LEFT_JOIN"
    ],
    "solutions": [
      "SELECT m.last_name, COUNT(s.emp_id) AS team_cnt, COALESCE(STRING_AGG(s.last_name, ', ' ORDER BY s.last_name), '') AS team_members FROM employee m LEFT JOIN employee s ON s.manager_id = m.emp_id WHERE m.job_title = 'MANAGER' GROUP BY m.emp_id, m.last_name ORDER BY team_cnt DESC, m.last_name"
    ],
    "task": "`employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `emp_id` bo'sh bo'lmaganlar soni (`team_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`team_members`). Shart(lar): `job_title` qiymati 'MANAGER' ga teng. Qatorlarni `emp_id`, `last_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `team_cnt` bo'yicha kamayish, teng bo'lsa `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee`",
    "explanation": "Self `LEFT JOIN` + `COALESCE(STRING_AGG(...), '')`.",
    "titleEn": "managers and manual Ostidagi employees list",
    "titleRu": "менеджеры и ручной Ostidagi сотрудники список",
    "taskEn": "From `employee`, output: `last_name`, count of non-NULL `emp_id` (`team_cnt`), alphabetical comma-separated list (or '' if none) (`team_members`). Filter conditions: `job_title` equals 'MANAGER'. Group rows by `emp_id`, `last_name`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `team_cnt` (descending), then `last_name` (ascending).\n\n📋 **Source Table(s):** `employee`",
    "taskRu": "Из `employee` выведите: `last_name`, число непустых `emp_id` (`team_cnt`), список через запятую по алфавиту (или '') (`team_members`). Условия отбора: `job_title` равно 'MANAGER'. Сгруппируйте строки по `emp_id`, `last_name`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `team_cnt` (по убыванию), затем по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee`",
    "hintEn": "Self `LEFT JOIN` + `COALESCE(STRING_AGG(...), '')`.",
    "hintRu": "Self `LEFT JOIN` + `COALESCE(STRING_AGG(...), '')`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 223,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Parvozlar va Biriktirilgan Ekipaj Ro'yxati",
    "story": "1–5 raqamli parvozlarning bortida kimlar ishlaganini bitta satrda ko'ring.",
    "taskUz": "`flight, crew_assignment, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `emp_id` bo'sh bo'lmaganlar soni (`crew_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`crew_names`). Shart(lar): `flight_id` qiymati 5 dan kichik yoki teng. Qatorlarni `flight_id`, `flight_no` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, crew_assignment, employee`",
    "expectedSql": "SELECT f.flight_no, COUNT(e.emp_id) AS crew_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS crew_names FROM flight f LEFT JOIN crew_assignment ca ON ca.flight_id = f.flight_id LEFT JOIN employee e ON e.emp_id = ca.emp_id WHERE f.flight_id <= 5 GROUP BY f.flight_id, f.flight_no ORDER BY f.flight_id",
    "hint": "Ikkita ketma-ket `LEFT JOIN` ishlating.",
    "tags": [
      "STRING_AGG",
      "LEFT_JOIN",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT f.flight_no, COUNT(e.emp_id) AS crew_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS crew_names FROM flight f LEFT JOIN crew_assignment ca ON ca.flight_id = f.flight_id LEFT JOIN employee e ON e.emp_id = ca.emp_id WHERE f.flight_id <= 5 GROUP BY f.flight_id, f.flight_no ORDER BY f.flight_id"
    ],
    "task": "`flight, crew_assignment, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `flight_no`, `emp_id` bo'sh bo'lmaganlar soni (`crew_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`crew_names`). Shart(lar): `flight_id` qiymati 5 dan kichik yoki teng. Qatorlarni `flight_id`, `flight_no` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `flight_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `flight, crew_assignment, employee`",
    "explanation": "Ikkita ketma-ket `LEFT JOIN` ishlating.",
    "titleEn": "flights and Biriktirilgan crew list",
    "titleRu": "рейсы и Biriktirilgan экипаж список",
    "taskEn": "From `flight, crew_assignment, employee`, output: `flight_no`, count of non-NULL `emp_id` (`crew_cnt`), alphabetical comma-separated list (or '' if none) (`crew_names`). Filter conditions: `flight_id` is less than or equal to 5. Group rows by `flight_id`, `flight_no`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `flight_id` (ascending).\n\n📋 **Source Table(s):** `flight, crew_assignment, employee`",
    "taskRu": "Из `flight, crew_assignment, employee` выведите: `flight_no`, число непустых `emp_id` (`crew_cnt`), список через запятую по алфавиту (или '') (`crew_names`). Условия отбора: `flight_id` меньше или равно 5. Сгруппируйте строки по `flight_id`, `flight_no`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `flight_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `flight, crew_assignment, employee`",
    "hintEn": "two ketma-ket `LEFT JOIN` use.",
    "hintRu": "два ketma-ket `LEFT JOIN` использовать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 224,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Ishlab Chiqaruvchilar Bo'yicha Modellar Ro'yxati",
    "story": "Airbus va Boeing ishlab chiqaradigan barcha modellarni bitta qatorda ko'rsating.",
    "taskUz": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `manufacturer`, jami yozuvlar soni (`type_count`), alifbo tartibida vergul bilan ro'yxat (`models`). Qatorlarni `manufacturer` bo'yicha guruhlang. Natijani `manufacturer` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "expectedSql": "SELECT manufacturer, COUNT(*) AS type_count, STRING_AGG(model, ' | ' ORDER BY model) AS models FROM aircraft_type GROUP BY manufacturer ORDER BY manufacturer",
    "hint": "`STRING_AGG(model, ' | ' ORDER BY model)`.",
    "tags": [
      "STRING_AGG",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT manufacturer, COUNT(*) AS type_count, STRING_AGG(model, ' | ' ORDER BY model) AS models FROM aircraft_type GROUP BY manufacturer ORDER BY manufacturer"
    ],
    "task": "`aircraft_type` jadval(lar)idan quyidagi ustunlarni chiqaring: `manufacturer`, jami yozuvlar soni (`type_count`), alifbo tartibida vergul bilan ro'yxat (`models`). Qatorlarni `manufacturer` bo'yicha guruhlang. Natijani `manufacturer` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type`",
    "explanation": "`STRING_AGG(model, ' | ' ORDER BY model)`.",
    "titleEn": "manufacturerlar by model list",
    "titleRu": "производительlar по модель список",
    "taskEn": "From `aircraft_type`, output: `manufacturer`, total row count (`type_count`), alphabetical comma-separated list (`models`). Group rows by `manufacturer`. Sort results by `manufacturer` (ascending).\n\n📋 **Source Table(s):** `aircraft_type`",
    "taskRu": "Из `aircraft_type` выведите: `manufacturer`, общее число строк (`type_count`), список через запятую по алфавиту (`models`). Сгруппируйте строки по `manufacturer`. Отсортируйте результат по `manufacturer` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type`",
    "hintEn": "`STRING_AGG(model, ' | ' ORDER BY model)`.",
    "hintRu": "`STRING_AGG(model, ' | ' ORDER BY model)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 225,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "(DISTINCT ...) — Takrorlanmas Ro'yxatlar",
    "story": "Agar bir samolyotda bir muhandis bir necha marta ta'mir qilgan bo'lsa, nomini faqat 1 marta chiqarish uchun `DISTINCT` qo'shiladi.",
    "taskUz": "`aircraft, maintenance_event, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`engineers`). Shart(lar): `home_base` qiymati 'TAS' ga teng. Qatorlarni `aircraft_id`, `registration` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event, employee`",
    "expectedSql": "SELECT a.registration, COALESCE(STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name), '') AS engineers FROM aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id LEFT JOIN employee e ON e.emp_id = m.engineer_id WHERE a.home_base = 'TAS' GROUP BY a.aircraft_id, a.registration ORDER BY a.registration",
    "hint": "`STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name)` ishlating.",
    "tags": [
      "STRING_AGG_DISTINCT",
      "LEFT_JOIN"
    ],
    "solutions": [
      "SELECT a.registration, COALESCE(STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name), '') AS engineers FROM aircraft a LEFT JOIN maintenance_event m ON m.aircraft_id = a.aircraft_id LEFT JOIN employee e ON e.emp_id = m.engineer_id WHERE a.home_base = 'TAS' GROUP BY a.aircraft_id, a.registration ORDER BY a.registration"
    ],
    "task": "`aircraft, maintenance_event, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `registration`, alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`engineers`). Shart(lar): `home_base` qiymati 'TAS' ga teng. Qatorlarni `aircraft_id`, `registration` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `registration` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event, employee`",
    "explanation": "`STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name)` ishlating.",
    "titleEn": "(DISTINCT ...) — distinct list",
    "titleRu": "(DISTINCT ...) — уникальный список",
    "taskEn": "From `aircraft, maintenance_event, employee`, output: `registration`, alphabetical comma-separated list (or '' if none) (`engineers`). Filter conditions: `home_base` equals 'TAS'. Group rows by `aircraft_id`, `registration`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `registration` (ascending).\n\n📋 **Source Table(s):** `aircraft, maintenance_event, employee`",
    "taskRu": "Из `aircraft, maintenance_event, employee` выведите: `registration`, список через запятую по алфавиту (или '') (`engineers`). Условия отбора: `home_base` равно 'TAS'. Сгруппируйте строки по `aircraft_id`, `registration`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `registration` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft, maintenance_event, employee`",
    "hintEn": "`STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name)` use.",
    "hintRu": "`STRING_AGG(DISTINCT e.last_name, ', ' ORDER BY e.last_name)` использовать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 226,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Yevropa Mamlakatlari Shaharlari Ro'yxati",
    "story": "Faqat `region = 'Europe'` mamlakatlaridagi aeroport shaharlarini bitta ro'yxatga yig'amiz (0 ta bo'lsa `''`).",
    "taskUz": "`country, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_name`, `airport_code` bo'sh bo'lmaganlar soni (`cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`cities`). Shart(lar): `region` qiymati 'Europe' ga teng. Qatorlarni `country_code`, `country_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `cnt` bo'yicha kamayish, teng bo'lsa `country_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country, airport`",
    "expectedSql": "SELECT c.country_name, COUNT(a.airport_code) AS cnt, COALESCE(STRING_AGG(a.city, ', ' ORDER BY a.city), '') AS cities FROM country c LEFT JOIN airport a ON a.country_code = c.country_code WHERE c.region = 'Europe' GROUP BY c.country_code, c.country_name ORDER BY cnt DESC, c.country_name",
    "hint": "`WHERE c.region = 'Europe'` va `LEFT JOIN`.",
    "tags": [
      "STRING_AGG",
      "LEFT_JOIN",
      "EUROPE"
    ],
    "solutions": [
      "SELECT c.country_name, COUNT(a.airport_code) AS cnt, COALESCE(STRING_AGG(a.city, ', ' ORDER BY a.city), '') AS cities FROM country c LEFT JOIN airport a ON a.country_code = c.country_code WHERE c.region = 'Europe' GROUP BY c.country_code, c.country_name ORDER BY cnt DESC, c.country_name"
    ],
    "task": "`country, airport` jadval(lar)idan quyidagi ustunlarni chiqaring: `country_name`, `airport_code` bo'sh bo'lmaganlar soni (`cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`cities`). Shart(lar): `region` qiymati 'Europe' ga teng. Qatorlarni `country_code`, `country_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `cnt` bo'yicha kamayish, teng bo'lsa `country_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `country, airport`",
    "explanation": "`WHERE c.region = 'Europe'` va `LEFT JOIN`.",
    "titleEn": "Europe countries cities list",
    "titleRu": "Европа страны города список",
    "taskEn": "From `country, airport`, output: `country_name`, count of non-NULL `airport_code` (`cnt`), alphabetical comma-separated list (or '' if none) (`cities`). Filter conditions: `region` equals 'Europe'. Group rows by `country_code`, `country_name`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `cnt` (descending), then `country_name` (ascending).\n\n📋 **Source Table(s):** `country, airport`",
    "taskRu": "Из `country, airport` выведите: `country_name`, число непустых `airport_code` (`cnt`), список через запятую по алфавиту (или '') (`cities`). Условия отбора: `region` равно 'Europe'. Сгруппируйте строки по `country_code`, `country_name`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `cnt` (по убыванию), затем по `country_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `country, airport`",
    "hintEn": "`WHERE c.region = 'Europe'` and `LEFT JOIN`.",
    "hintRu": "`WHERE c.region = 'Europe'` и `LEFT JOIN`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 227,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "4 ta Hubdan Uchuvchi Ichki Yo'nalishlar ( + )",
    "story": "Faqat `LHR, MAN, TAS, DXB` aeroportlaridan boshlanadigan ICHKI (`is_international = FALSE`) yo'nalishlar.",
    "taskUz": "`airport, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `route_id` bo'sh bo'lmaganlar soni (`dom_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`dom_dests`). Shart(lar): `airport_code` ('LHR','MAN','TAS','DXB') lardan biri. Qatorlarni `airport_code` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `dom_count` bo'yicha kamayish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, route`",
    "expectedSql": "SELECT ap.airport_code, COUNT(r.route_id) AS dom_count, COALESCE(STRING_AGG(r.destination_code, ', ' ORDER BY r.destination_code), '') AS dom_dests FROM airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code AND r.is_international = FALSE WHERE ap.airport_code IN ('LHR','MAN','TAS','DXB') GROUP BY ap.airport_code ORDER BY dom_count DESC, ap.airport_code",
    "hint": "`AND r.is_international = FALSE` ni `ON` ichiga yozing!",
    "tags": [
      "LEFT_JOIN_ON",
      "STRING_AGG",
      "ROUTE"
    ],
    "solutions": [
      "SELECT ap.airport_code, COUNT(r.route_id) AS dom_count, COALESCE(STRING_AGG(r.destination_code, ', ' ORDER BY r.destination_code), '') AS dom_dests FROM airport ap LEFT JOIN route r ON r.origin_code = ap.airport_code AND r.is_international = FALSE WHERE ap.airport_code IN ('LHR','MAN','TAS','DXB') GROUP BY ap.airport_code ORDER BY dom_count DESC, ap.airport_code"
    ],
    "task": "`airport, route` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `route_id` bo'sh bo'lmaganlar soni (`dom_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`dom_dests`). Shart(lar): `airport_code` ('LHR','MAN','TAS','DXB') lardan biri. Qatorlarni `airport_code` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `dom_count` bo'yicha kamayish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, route`",
    "explanation": "`AND r.is_international = FALSE` ni `ON` ichiga yozing!",
    "titleEn": "4 ta hub departed inner routes ( + )",
    "titleRu": "4 ta хаб вылетел внутренний маршруты ( + )",
    "taskEn": "From `airport, route`, output: `airport_code`, count of non-NULL `route_id` (`dom_count`), alphabetical comma-separated list (or '' if none) (`dom_dests`). Filter conditions: `airport_code` is one of ('LHR','MAN','TAS','DXB'). Group rows by `airport_code`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `dom_count` (descending), then `airport_code` (ascending).\n\n📋 **Source Table(s):** `airport, route`",
    "taskRu": "Из `airport, route` выведите: `airport_code`, число непустых `route_id` (`dom_count`), список через запятую по алфавиту (или '') (`dom_dests`). Условия отбора: `airport_code` входит в ('LHR','MAN','TAS','DXB'). Сгруппируйте строки по `airport_code`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `dom_count` (по убыванию), затем по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport, route`",
    "hintEn": "`AND r.is_international = FALSE` `ON` into write!",
    "hintRu": "`AND r.is_international = FALSE` `ON` внутрь написать!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 228,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Maosh Darajasidagi Xodimlar Ro'yxati",
    "story": "Har bir `salary_band` ga tegishli xodimlar familiyasini `STRING_AGG` bilan ko'rsating.",
    "taskUz": "`salary_band, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `band_name`, `emp_id` bo'sh bo'lmaganlar soni (`emp_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`staff`). Shart(lar): sb.high_salary. Qatorlarni `band_id`, `band_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `band_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `salary_band, employee`",
    "expectedSql": "SELECT sb.band_name, COUNT(e.emp_id) AS emp_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS staff FROM salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name ORDER BY sb.band_id",
    "hint": "Range `LEFT JOIN` + `STRING_AGG`.",
    "tags": [
      "STRING_AGG",
      "NON_EQUI_JOIN"
    ],
    "solutions": [
      "SELECT sb.band_name, COUNT(e.emp_id) AS emp_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS staff FROM salary_band sb LEFT JOIN employee e ON e.salary BETWEEN sb.low_salary AND sb.high_salary GROUP BY sb.band_id, sb.band_name ORDER BY sb.band_id"
    ],
    "task": "`salary_band, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `band_name`, `emp_id` bo'sh bo'lmaganlar soni (`emp_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`staff`). Shart(lar): sb.high_salary. Qatorlarni `band_id`, `band_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `band_id` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `salary_band, employee`",
    "explanation": "Range `LEFT JOIN` + `STRING_AGG`.",
    "titleEn": "salary level employees list",
    "titleRu": "зарплата уровень сотрудники список",
    "taskEn": "From `salary_band, employee`, output: `band_name`, count of non-NULL `emp_id` (`emp_cnt`), alphabetical comma-separated list (or '' if none) (`staff`). Filter conditions: sb.high_salary. Group rows by `band_id`, `band_name`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `band_id` (ascending).\n\n📋 **Source Table(s):** `salary_band, employee`",
    "taskRu": "Из `salary_band, employee` выведите: `band_name`, число непустых `emp_id` (`emp_cnt`), список через запятую по алфавиту (или '') (`staff`). Условия отбора: sb.high_salary. Сгруппируйте строки по `band_id`, `band_name`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `band_id` (по возрастанию).\n\n📋 **Исходные таблицы:** `salary_band, employee`",
    "hintEn": "Range `LEFT JOIN` + `STRING_AGG`.",
    "hintRu": "Range `LEFT JOIN` + `STRING_AGG`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 229,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Bronlar Bo'yicha Chipta Klasslari Ro'yxati",
    "story": "Bir bron ichida bir nechta chiptalar bo'lishi mumkin (`booking -> ticket`).",
    "taskUz": "`booking, ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_id`, `booking_ref`, `ticket_id` bo'sh bo'lmaganlar soni (`tickets`), alifbo tartibida vergul bilan ro'yxat (`classes`). Qatorlarni `booking_id`, `booking_ref` bo'yicha guruhlang. Natijani `booking_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 10 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, ticket`",
    "expectedSql": "SELECT b.booking_id, b.booking_ref, COUNT(t.ticket_id) AS tickets, STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id) AS classes FROM booking b JOIN ticket t ON t.booking_id = b.booking_id GROUP BY b.booking_id, b.booking_ref ORDER BY b.booking_id LIMIT 10",
    "hint": "`STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id)`.",
    "tags": [
      "STRING_AGG",
      "BOOKING",
      "TICKET"
    ],
    "solutions": [
      "SELECT b.booking_id, b.booking_ref, COUNT(t.ticket_id) AS tickets, STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id) AS classes FROM booking b JOIN ticket t ON t.booking_id = b.booking_id GROUP BY b.booking_id, b.booking_ref ORDER BY b.booking_id LIMIT 10"
    ],
    "task": "`booking, ticket` jadval(lar)idan quyidagi ustunlarni chiqaring: `booking_id`, `booking_ref`, `ticket_id` bo'sh bo'lmaganlar soni (`tickets`), alifbo tartibida vergul bilan ro'yxat (`classes`). Qatorlarni `booking_id`, `booking_ref` bo'yicha guruhlang. Natijani `booking_id` bo'yicha o'sish tartibida saralang. Faqat dastlabki 10 ta qatorni chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, ticket`",
    "explanation": "`STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id)`.",
    "titleEn": "bookings by tickets class list",
    "titleRu": "бронирования по билеты класс список",
    "taskEn": "From `booking, ticket`, output: `booking_id`, `booking_ref`, count of non-NULL `ticket_id` (`tickets`), alphabetical comma-separated list (`classes`). Group rows by `booking_id`, `booking_ref`. Sort results by `booking_id` (ascending). Return only the top 10 rows.\n\n📋 **Source Table(s):** `booking, ticket`",
    "taskRu": "Из `booking, ticket` выведите: `booking_id`, `booking_ref`, число непустых `ticket_id` (`tickets`), список через запятую по алфавиту (`classes`). Сгруппируйте строки по `booking_id`, `booking_ref`. Отсортируйте результат по `booking_id` (по возрастанию). Выведите только первые 10 строк.\n\n📋 **Исходные таблицы:** `booking, ticket`",
    "hintEn": "`STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id)`.",
    "hintRu": "`STRING_AGG(t.fare_class, ', ' ORDER BY t.ticket_id)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 230,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "B77W va B788 Turlari Bo'yicha Baza Ro'yxati",
    "story": "Katta Boeing turlari (`B77W`, `B788`) qaysi bazalarda (`DISTINCT home_base`) turganini chiqaring.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `aircraft_id` bo'sh bo'lmaganlar soni (`total_ac`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`bases`). Shart(lar): `type_code` ('B77W', 'B788') lardan biri. Qatorlarni `type_code` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, COUNT(a.aircraft_id) AS total_ac, COALESCE(STRING_AGG(DISTINCT a.home_base, ', ' ORDER BY a.home_base), '') AS bases FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code WHERE t.type_code IN ('B77W', 'B788') GROUP BY t.type_code ORDER BY t.type_code",
    "hint": "`STRING_AGG` NULL qiymatlarni (`home_base = NULL`) avtomatik o'tkazib yuboradi.",
    "tags": [
      "STRING_AGG_DISTINCT",
      "LEFT_JOIN"
    ],
    "solutions": [
      "SELECT t.type_code, COUNT(a.aircraft_id) AS total_ac, COALESCE(STRING_AGG(DISTINCT a.home_base, ', ' ORDER BY a.home_base), '') AS bases FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code WHERE t.type_code IN ('B77W', 'B788') GROUP BY t.type_code ORDER BY t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `aircraft_id` bo'sh bo'lmaganlar soni (`total_ac`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`bases`). Shart(lar): `type_code` ('B77W', 'B788') lardan biri. Qatorlarni `type_code` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`STRING_AGG` NULL qiymatlarni (`home_base = NULL`) avtomatik o'tkazib yuboradi.",
    "titleEn": "B77W and B788 type by base list",
    "titleRu": "B77W и B788 тип по база список",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, count of non-NULL `aircraft_id` (`total_ac`), alphabetical comma-separated list (or '' if none) (`bases`). Filter conditions: `type_code` is one of ('B77W', 'B788'). Group rows by `type_code`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, число непустых `aircraft_id` (`total_ac`), список через запятую по алфавиту (или '') (`bases`). Условия отбора: `type_code` входит в ('B77W', 'B788'). Сгруппируйте строки по `type_code`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`STRING_AGG` NULL value (`home_base = NULL`) avtomatik convert yuboradi.",
    "hintRu": "`STRING_AGG` NULL значение (`home_base = NULL`) avtomatik перевести yuboradi.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 231,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "2020+ Samolyotlar va Turlari Bo'yicha Ro'yxat (ON Sana Sharti)",
    "story": "Barcha `aircraft_type` larni chiqarib, faqat 2020-yil 1-yanvardan keyin yetkazilgan samolyotlarni hisoblang.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`new_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`new_regs`). Shart(lar): `delivery_date` qiymati `'2020-01-01'` dan katta yoki teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `new_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS new_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS new_regs FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.delivery_date >= DATE '2020-01-01' GROUP BY t.type_code, t.model ORDER BY new_count DESC, t.type_code",
    "hint": "`AND a.delivery_date >= DATE '2020-01-01'` shartini `ON` ichiga yozing!",
    "tags": [
      "LEFT_JOIN_ON",
      "DATE",
      "STRING_AGG"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS new_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS new_regs FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.delivery_date >= DATE '2020-01-01' GROUP BY t.type_code, t.model ORDER BY new_count DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`new_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`new_regs`). Shart(lar): `delivery_date` qiymati `'2020-01-01'` dan katta yoki teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `new_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`AND a.delivery_date >= DATE '2020-01-01'` shartini `ON` ichiga yozing!",
    "titleEn": "2020+ aircraft and type by list (ON count condition)",
    "titleRu": "2020+ самолёты и тип по список (ON посчитать условие)",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, count of non-NULL `aircraft_id` (`new_count`), alphabetical comma-separated list (or '' if none) (`new_regs`). Filter conditions: `delivery_date` is greater than or equal to `'2020-01-01'`. Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `new_count` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, число непустых `aircraft_id` (`new_count`), список через запятую по алфавиту (или '') (`new_regs`). Условия отбора: `delivery_date` больше или равно `'2020-01-01'`. Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `new_count` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.delivery_date >= DATE '2020-01-01'` condition `ON` into write!",
    "hintRu": "`AND a.delivery_date >= DATE '2020-01-01'` условие `ON` внутрь написать!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 232,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Muhandislar va Ta'mir Qilgan Samolyotlari (3-Jadval)",
    "story": "Har bir muhandis (`job_title = 'ENGINEER'`) qaysi samolyot registratsiyalarini ta'mirlagan?",
    "taskUz": "`employee, maintenance_event, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `event_id` bo'sh bo'lmaganlar soni (`jobs`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`planes`). Shart(lar): `job_title` qiymati 'ENGINEER' ga teng. Qatorlarni `emp_id`, `last_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event, aircraft`",
    "expectedSql": "SELECT e.last_name, COUNT(m.event_id) AS jobs, COALESCE(STRING_AGG(DISTINCT a.registration, ', ' ORDER BY a.registration), '') AS planes FROM employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id LEFT JOIN aircraft a ON a.aircraft_id = m.aircraft_id WHERE e.job_title = 'ENGINEER' GROUP BY e.emp_id, e.last_name ORDER BY e.last_name",
    "hint": "`LEFT JOIN` zanjirida ikkala bog'lanish ham `LEFT JOIN` bo'lsin.",
    "tags": [
      "LEFT_JOIN",
      "STRING_AGG_DISTINCT"
    ],
    "solutions": [
      "SELECT e.last_name, COUNT(m.event_id) AS jobs, COALESCE(STRING_AGG(DISTINCT a.registration, ', ' ORDER BY a.registration), '') AS planes FROM employee e LEFT JOIN maintenance_event m ON m.engineer_id = e.emp_id LEFT JOIN aircraft a ON a.aircraft_id = m.aircraft_id WHERE e.job_title = 'ENGINEER' GROUP BY e.emp_id, e.last_name ORDER BY e.last_name"
    ],
    "task": "`employee, maintenance_event, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `last_name`, `event_id` bo'sh bo'lmaganlar soni (`jobs`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`planes`). Shart(lar): `job_title` qiymati 'ENGINEER' ga teng. Qatorlarni `emp_id`, `last_name` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `last_name` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event, aircraft`",
    "explanation": "`LEFT JOIN` zanjirida ikkala bog'lanish ham `LEFT JOIN` bo'lsin.",
    "titleEn": "engineers and maintenance do / make aircraft (3-table)",
    "titleRu": "инженеры и техобслуживание сделайте самолёты (3-табличный)",
    "taskEn": "From `employee, maintenance_event, aircraft`, output: `last_name`, count of non-NULL `event_id` (`jobs`), alphabetical comma-separated list (or '' if none) (`planes`). Filter conditions: `job_title` equals 'ENGINEER'. Group rows by `emp_id`, `last_name`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `last_name` (ascending).\n\n📋 **Source Table(s):** `employee, maintenance_event, aircraft`",
    "taskRu": "Из `employee, maintenance_event, aircraft` выведите: `last_name`, число непустых `event_id` (`jobs`), список через запятую по алфавиту (или '') (`planes`). Условия отбора: `job_title` равно 'ENGINEER'. Сгруппируйте строки по `emp_id`, `last_name`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `last_name` (по возрастанию).\n\n📋 **Исходные таблицы:** `employee, maintenance_event, aircraft`",
    "hintEn": "`LEFT JOIN` chain both bog'lanish also `LEFT JOIN` should be.",
    "hintRu": "`LEFT JOIN` цепочка оба bog'lanish также `LEFT JOIN` должно быть.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 233,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Barcha Samolyot Turlari: MAN Bazasidagi Ro'yxat",
    "story": "Endi Manchester (`'MAN'`) bazasi uchun xuddi Mock Q5 kabi so'rov tuzamiz.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_man`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'MAN' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_man` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_man, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'MAN' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_man DESC, t.type_code",
    "hint": "Mock Q5 shablonida `'MAN'` ishlating.",
    "tags": [
      "MOCK_Q5_DRILL",
      "MAN"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_man, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'MAN' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_man DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_man`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'MAN' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_man` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "Mock Q5 shablonida `'MAN'` ishlating.",
    "titleEn": "all aircraft type: MAN base list",
    "titleRu": "все самолёты тип: MAN база список",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`based_at_man`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `home_base` equals 'MAN'. Group rows by `type_code`, `manufacturer`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_man` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`based_at_man`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `home_base` равно 'MAN'. Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_man` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "Mock Q5 pattern `'MAN'` use.",
    "hintRu": "Mock Q5 шаблон `'MAN'` использовать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 234,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Barcha Samolyot Turlari: TAS Bazasidagi Ro'yxat",
    "story": "Toshkent (`'TAS'`) bazasidagi samolyot turlari taqsimoti.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_tas`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'TAS' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_tas` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_tas, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'TAS' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_tas DESC, t.type_code",
    "hint": "`AND a.home_base = 'TAS'`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "TAS"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_tas, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'TAS' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_tas DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_tas`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'TAS' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_tas` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`AND a.home_base = 'TAS'`.",
    "titleEn": "all aircraft type: TAS base list",
    "titleRu": "все самолёты тип: TAS база список",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`based_at_tas`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `home_base` equals 'TAS'. Group rows by `type_code`, `manufacturer`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_tas` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`based_at_tas`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `home_base` равно 'TAS'. Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_tas` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base = 'TAS'`.",
    "hintRu": "`AND a.home_base = 'TAS'`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 235,
    "sector": 5,
    "difficulty": "Sektor 5 • O'rta",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Barcha Samolyot Turlari: EDI (Edinburgh) Bazasidagi Ro'yxat",
    "story": "Edinburgh (`'EDI'`) bazasi bo'yicha Mock Q5 mashqi.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_edi`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'EDI' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_edi` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_edi, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'EDI' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_edi DESC, t.type_code",
    "hint": "`AND a.home_base = 'EDI'`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "EDI"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_edi, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'EDI' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_edi DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_edi`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'EDI' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_edi` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`AND a.home_base = 'EDI'`.",
    "titleEn": "all aircraft type: EDI (Edinburgh) base list",
    "titleRu": "все самолёты тип: EDI (Edinburgh) база список",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`based_at_edi`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `home_base` equals 'EDI'. Group rows by `type_code`, `manufacturer`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_edi` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`based_at_edi`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `home_base` равно 'EDI'. Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_edi` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base = 'EDI'`.",
    "hintRu": "`AND a.home_base = 'EDI'`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 236,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #1: LHR + ACTIVE Filtrlari ON Ichida",
    "story": "Faqat `'LHR'` da turgan VA holati `'ACTIVE'` bo'lgan samolyotlarni (`MAINTENANCE` emas!) hisoblang.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`active_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng; `status` qiymati 'ACTIVE' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `active_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS active_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.status = 'ACTIVE' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY active_lhr DESC, t.type_code",
    "hint": "Ikkala shart (`home_base = 'LHR'` va `status = 'ACTIVE'`) ham `ON` ichida bo'lishi shart!",
    "tags": [
      "MOCK_Q5_DRILL",
      "LEFT_JOIN_ON"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS active_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.status = 'ACTIVE' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY active_lhr DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`active_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng; `status` qiymati 'ACTIVE' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `active_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "Ikkala shart (`home_base = 'LHR'` va `status = 'ACTIVE'`) ham `ON` ichida bo'lishi shart!",
    "titleEn": "Mock Q5 Prep #1: LHR + ACTIVE filter ON inside",
    "titleRu": "Mock Q5 Подготовка #1: LHR + ACTIVE фильтр ON внутри",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`active_lhr`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `home_base` equals 'LHR'; `status` equals 'ACTIVE'. Group rows by `type_code`, `manufacturer`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `active_lhr` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`active_lhr`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `home_base` равно 'LHR'; `status` равно 'ACTIVE'. Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `active_lhr` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "both condition (`home_base = 'LHR'` and `status = 'ACTIVE'`) also `ON` inside must be condition!",
    "hintRu": "оба условие (`home_base = 'LHR'` и `status = 'ACTIVE'`) также `ON` внутри должно быть условие!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 237,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #2: LGW Bazasi (London Gatwick)",
    "story": "London Gatwick (`'LGW'`) bazasi uchun to'liq 5-savol formati.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lgw`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LGW' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lgw` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lgw, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LGW' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lgw DESC, t.type_code",
    "hint": "`AND a.home_base = 'LGW'`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "LGW"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lgw, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LGW' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lgw DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lgw`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LGW' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lgw` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`AND a.home_base = 'LGW'`.",
    "titleEn": "Mock Q5 Prep #2: LGW base (London Gatwick)",
    "titleRu": "Mock Q5 Подготовка #2: LGW база (London Gatwick)",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`based_at_lgw`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `home_base` equals 'LGW'. Group rows by `type_code`, `manufacturer`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_lgw` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`based_at_lgw`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `home_base` равно 'LGW'. Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_lgw` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base = 'LGW'`.",
    "hintRu": "`AND a.home_base = 'LGW'`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 238,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #3: LHR va MAN Birgalikda (IN ('LHR', 'MAN'))",
    "story": "Barcha `aircraft_type` lar uchun `'LHR'` yoki `'MAN'` bazalaridagi samolyotlar soni va ro'yxati.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`uk_hub_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` ('LHR', 'MAN') lardan biri. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `uk_hub_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS uk_hub_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base IN ('LHR', 'MAN') GROUP BY t.type_code, t.manufacturer, t.model ORDER BY uk_hub_count DESC, t.type_code",
    "hint": "`AND a.home_base IN ('LHR', 'MAN')` ni `ON` ichiga yozing.",
    "tags": [
      "MOCK_Q5_DRILL",
      "IN"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS uk_hub_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base IN ('LHR', 'MAN') GROUP BY t.type_code, t.manufacturer, t.model ORDER BY uk_hub_count DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`uk_hub_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` ('LHR', 'MAN') lardan biri. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `uk_hub_count` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`AND a.home_base IN ('LHR', 'MAN')` ni `ON` ichiga yozing.",
    "titleEn": "Mock Q5 Prep #3: LHR and MAN together (IN ('LHR', 'MAN'))",
    "titleRu": "Mock Q5 Подготовка #3: LHR и MAN совместно (IN ('LHR', 'MAN'))",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`uk_hub_count`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `home_base` is one of ('LHR', 'MAN'). Group rows by `type_code`, `manufacturer`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `uk_hub_count` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`uk_hub_count`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `home_base` входит в ('LHR', 'MAN'). Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `uk_hub_count` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base IN ('LHR', 'MAN')` `ON` into write.",
    "hintRu": "`AND a.home_base IN ('LHR', 'MAN')` `ON` внутрь написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 239,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #4: Qat'iy Teskari Tartib (ORDER BY registration DESC)",
    "story": "`STRING_AGG` ichida ro'yxatni teskari alifbo (`DESC`) bo'yicha yig'ish.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration DESC), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`ORDER BY a.registration DESC` ni `STRING_AGG` ichiga qo'ying.",
    "tags": [
      "MOCK_Q5_DRILL",
      "STRING_AGG"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration DESC), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`ORDER BY a.registration DESC` ni `STRING_AGG` ichiga qo'ying.",
    "titleEn": "Mock Q5 Prep #4: strict reverse order (ORDER BY registration DESC)",
    "titleRu": "Mock Q5 Подготовка #4: строгий обратный порядок (ORDER BY registration DESC)",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, count of non-NULL `aircraft_id` (`based_at_lhr`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `home_base` equals 'LHR'. Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_lhr` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, число непустых `aircraft_id` (`based_at_lhr`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `home_base` равно 'LHR'. Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_lhr` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`ORDER BY a.registration DESC` `STRING_AGG` into place / put.",
    "hintRu": "`ORDER BY a.registration DESC` `STRING_AGG` внутрь поставьте.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 240,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #5: Faqat Boeing Turlari Uchun LHR Hisoboti",
    "story": "Chap jadval (`aircraft_type`) ga tegishli filtr (`WHERE t.manufacturer = 'Boeing'`) bilan LHR taqsimoti.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `manufacturer` qiymati 'Boeing' ga teng; `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' WHERE t.manufacturer = 'Boeing' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`t.manufacturer = 'Boeing'` chap jadval ustuni bo'lgani uchun `WHERE` ga yoziladi.",
    "tags": [
      "MOCK_Q5_DRILL",
      "BOEING"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' WHERE t.manufacturer = 'Boeing' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `manufacturer` qiymati 'Boeing' ga teng; `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`t.manufacturer = 'Boeing'` chap jadval ustuni bo'lgani uchun `WHERE` ga yoziladi.",
    "titleEn": "Mock Q5 Prep #5: only Boeing type for LHR report",
    "titleRu": "Mock Q5 Подготовка #5: только Boeing тип для LHR отчёт",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, count of non-NULL `aircraft_id` (`based_at_lhr`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `manufacturer` equals 'Boeing'; `home_base` equals 'LHR'. Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_lhr` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, число непустых `aircraft_id` (`based_at_lhr`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `manufacturer` равно 'Boeing'; `home_base` равно 'LHR'. Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_lhr` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`t.manufacturer = 'Boeing'` left table columns with / matching for to `WHERE` write.",
    "hintRu": "`t.manufacturer = 'Boeing'` левый таблица столбцы с для к `WHERE` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 241,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #6: Airbus Turlari Uchun LHR Hisoboti",
    "story": "Endi faqat `Airbus` modellari uchun `LHR` dagi soni va registratsiya ro'yxati.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `manufacturer` qiymati 'Airbus' ga teng; `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' WHERE t.manufacturer = 'Airbus' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`WHERE t.manufacturer = 'Airbus'`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "AIRBUS"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' WHERE t.manufacturer = 'Airbus' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `manufacturer` qiymati 'Airbus' ga teng; `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`WHERE t.manufacturer = 'Airbus'`.",
    "titleEn": "Mock Q5 Prep #6: Airbus type for LHR report",
    "titleRu": "Mock Q5 Подготовка #6: Airbus тип для LHR отчёт",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, count of non-NULL `aircraft_id` (`based_at_lhr`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `manufacturer` equals 'Airbus'; `home_base` equals 'LHR'. Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_lhr` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, число непустых `aircraft_id` (`based_at_lhr`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `manufacturer` равно 'Airbus'; `home_base` равно 'LHR'. Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_lhr` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`WHERE t.manufacturer = 'Airbus'`.",
    "hintRu": "`WHERE t.manufacturer = 'Airbus'`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 242,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #7: Bazasi Yo'q (STORED) Samolyotlar Turlar Kesimida",
    "story": "Barcha `aircraft_type` larda `home_base IS NULL` samolyotlar soni va ro'yxatini chiqaring.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`stored_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`stored_regs`). Shart(lar): `home_base` qiymati ko'rsatilmagan (bo'sh). Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `stored_cnt` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS stored_cnt, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS stored_regs FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base IS NULL GROUP BY t.type_code, t.model ORDER BY stored_cnt DESC, t.type_code",
    "hint": "`AND a.home_base IS NULL` shartini `ON` ga yozing.",
    "tags": [
      "MOCK_Q5_DRILL",
      "IS_NULL"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS stored_cnt, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS stored_regs FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base IS NULL GROUP BY t.type_code, t.model ORDER BY stored_cnt DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`stored_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`stored_regs`). Shart(lar): `home_base` qiymati ko'rsatilmagan (bo'sh). Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `stored_cnt` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`AND a.home_base IS NULL` shartini `ON` ga yozing.",
    "titleEn": "Mock Q5 Prep #7: base absent (STORED) aircraft type breakdown",
    "titleRu": "Mock Q5 Подготовка #7: база нет (STORED) самолёты тип разрез",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, count of non-NULL `aircraft_id` (`stored_cnt`), alphabetical comma-separated list (or '' if none) (`stored_regs`). Filter conditions: `home_base` is empty (no value recorded). Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `stored_cnt` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, число непустых `aircraft_id` (`stored_cnt`), список через запятую по алфавиту (или '') (`stored_regs`). Условия отбора: `home_base` не заполнено (пустое значение). Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `stored_cnt` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`AND a.home_base IS NULL` condition to `ON` write.",
    "hintRu": "`AND a.home_base IS NULL` условие к `ON` написать.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 243,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #8: Yevropa Aeroportlari va LHR/MAN Samolyotlar Bazasi",
    "story": "Barcha `GB` aeroportlarida joylashgan `ACTIVE` samolyotlar soni va registratsiyalari (`airport LEFT JOIN aircraft`).",
    "taskUz": "`airport, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `aircraft_id` bo'sh bo'lmaganlar soni (`ac_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`regs`). Shart(lar): `country_code` qiymati 'GB' ga teng; `status` qiymati 'ACTIVE' ga teng. Qatorlarni `airport_code`, `city` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `ac_count` bo'yicha kamayish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, aircraft`",
    "expectedSql": "SELECT ap.airport_code, ap.city, COUNT(a.aircraft_id) AS ac_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS regs FROM airport ap LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE' WHERE ap.country_code = 'GB' GROUP BY ap.airport_code, ap.city ORDER BY ac_count DESC, ap.airport_code",
    "hint": "`LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE'`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "AIRPORT"
    ],
    "solutions": [
      "SELECT ap.airport_code, ap.city, COUNT(a.aircraft_id) AS ac_count, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS regs FROM airport ap LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE' WHERE ap.country_code = 'GB' GROUP BY ap.airport_code, ap.city ORDER BY ac_count DESC, ap.airport_code"
    ],
    "task": "`airport, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `aircraft_id` bo'sh bo'lmaganlar soni (`ac_count`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`regs`). Shart(lar): `country_code` qiymati 'GB' ga teng; `status` qiymati 'ACTIVE' ga teng. Qatorlarni `airport_code`, `city` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `ac_count` bo'yicha kamayish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, aircraft`",
    "explanation": "`LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE'`.",
    "titleEn": "Mock Q5 Prep #8: Europe airports and LHR/MAN aircraft base",
    "titleRu": "Mock Q5 Подготовка #8: Европа аэропорты и LHR/MAN самолёты база",
    "taskEn": "From `airport, aircraft`, output: `airport_code`, `city`, count of non-NULL `aircraft_id` (`ac_count`), alphabetical comma-separated list (or '' if none) (`regs`). Filter conditions: `country_code` equals 'GB'; `status` equals 'ACTIVE'. Group rows by `airport_code`, `city`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `ac_count` (descending), then `airport_code` (ascending).\n\n📋 **Source Table(s):** `airport, aircraft`",
    "taskRu": "Из `airport, aircraft` выведите: `airport_code`, `city`, число непустых `aircraft_id` (`ac_count`), список через запятую по алфавиту (или '') (`regs`). Условия отбора: `country_code` равно 'GB'; `status` равно 'ACTIVE'. Сгруппируйте строки по `airport_code`, `city`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `ac_count` (по убыванию), затем по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport, aircraft`",
    "hintEn": "`LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE'`.",
    "hintRu": "`LEFT JOIN aircraft a ON a.home_base = ap.airport_code AND a.status = 'ACTIVE'`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 244,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #9: Har Bir Aeroportda Ishlovchi Kapitanlar Ro'yxati",
    "story": "Barcha `GB` va `UZ` aeroportlarida nechta `CAPTAIN` ishlaydi va ularning familiyalari ro'yxati (`0` lar bilan)?",
    "taskUz": "`airport, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `emp_id` bo'sh bo'lmaganlar soni (`cap_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`captains`). Shart(lar): `country_code` ('GB', 'UZ') lardan biri; `job_title` qiymati 'CAPTAIN' ga teng. Qatorlarni `airport_code`, `city` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `cap_cnt` bo'yicha kamayish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, employee`",
    "expectedSql": "SELECT ap.airport_code, ap.city, COUNT(e.emp_id) AS cap_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS captains FROM airport ap LEFT JOIN employee e ON e.base_airport = ap.airport_code AND e.job_title = 'CAPTAIN' WHERE ap.country_code IN ('GB', 'UZ') GROUP BY ap.airport_code, ap.city ORDER BY cap_cnt DESC, ap.airport_code",
    "hint": "`AND e.job_title = 'CAPTAIN'` ni `ON` ichiga yozing!",
    "tags": [
      "MOCK_Q5_DRILL",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT ap.airport_code, ap.city, COUNT(e.emp_id) AS cap_cnt, COALESCE(STRING_AGG(e.last_name, ', ' ORDER BY e.last_name), '') AS captains FROM airport ap LEFT JOIN employee e ON e.base_airport = ap.airport_code AND e.job_title = 'CAPTAIN' WHERE ap.country_code IN ('GB', 'UZ') GROUP BY ap.airport_code, ap.city ORDER BY cap_cnt DESC, ap.airport_code"
    ],
    "task": "`airport, employee` jadval(lar)idan quyidagi ustunlarni chiqaring: `airport_code`, `city`, `emp_id` bo'sh bo'lmaganlar soni (`cap_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`captains`). Shart(lar): `country_code` ('GB', 'UZ') lardan biri; `job_title` qiymati 'CAPTAIN' ga teng. Qatorlarni `airport_code`, `city` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `cap_cnt` bo'yicha kamayish, teng bo'lsa `airport_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `airport, employee`",
    "explanation": "`AND e.job_title = 'CAPTAIN'` ni `ON` ichiga yozing!",
    "titleEn": "Mock Q5 Prep #9: each airports Ishlovchi captains list",
    "titleRu": "Mock Q5 Подготовка #9: для каждого аэропорты Ishlovchi капитаны список",
    "taskEn": "From `airport, employee`, output: `airport_code`, `city`, count of non-NULL `emp_id` (`cap_cnt`), alphabetical comma-separated list (or '' if none) (`captains`). Filter conditions: `country_code` is one of ('GB', 'UZ'); `job_title` equals 'CAPTAIN'. Group rows by `airport_code`, `city`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `cap_cnt` (descending), then `airport_code` (ascending).\n\n📋 **Source Table(s):** `airport, employee`",
    "taskRu": "Из `airport, employee` выведите: `airport_code`, `city`, число непустых `emp_id` (`cap_cnt`), список через запятую по алфавиту (или '') (`captains`). Условия отбора: `country_code` входит в ('GB', 'UZ'); `job_title` равно 'CAPTAIN'. Сгруппируйте строки по `airport_code`, `city`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `cap_cnt` (по убыванию), затем по `airport_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `airport, employee`",
    "hintEn": "`AND e.job_title = 'CAPTAIN'` `ON` into write!",
    "hintRu": "`AND e.job_title = 'CAPTAIN'` `ON` внутрь написать!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 245,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #10: Barcha Turlarda Jami Aprel Reyslari Soni (3-Jadval )",
    "story": "Har bir `aircraft_type` da 2025-yil 1–10 aprel oralig'ida nechta `COMPLETED` reys bajarilgan (0 lar bilan)?",
    "taskUz": "`aircraft_type, aircraft, flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `flight_id` bo'sh bo'lmaganlar soni (`apr_flights`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `apr_flights` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft, flight`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(f.flight_id) AS apr_flights FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code LEFT JOIN flight f ON f.aircraft_id = a.aircraft_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' GROUP BY t.type_code, t.model ORDER BY apr_flights DESC, t.type_code",
    "hint": "Ikkita ketma-ket `LEFT JOIN` + `COUNT(f.flight_id)`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "JOIN_3"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(f.flight_id) AS apr_flights FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code LEFT JOIN flight f ON f.aircraft_id = a.aircraft_id AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' GROUP BY t.type_code, t.model ORDER BY apr_flights DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft, flight` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `flight_id` bo'sh bo'lmaganlar soni (`apr_flights`). Shart(lar): `status` qiymati 'COMPLETED' ga teng; `scheduled_departure` qiymati `'2025-04-01'` dan katta yoki teng; `scheduled_departure` qiymati `'2025-04-11'` dan kichik. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `apr_flights` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft, flight`",
    "explanation": "Ikkita ketma-ket `LEFT JOIN` + `COUNT(f.flight_id)`.",
    "titleEn": "Mock Q5 Prep #10: all type total April flights count (3-table )",
    "titleRu": "Mock Q5 Подготовка #10: все тип итого апрель рейсы количество (3-табличный )",
    "taskEn": "From `aircraft_type, aircraft, flight`, output: `type_code`, `model`, count of non-NULL `flight_id` (`apr_flights`). Filter conditions: `status` equals 'COMPLETED'; `scheduled_departure` is greater than or equal to `'2025-04-01'`; `scheduled_departure` is less than `'2025-04-11'`. Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `apr_flights` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft, flight`",
    "taskRu": "Из `aircraft_type, aircraft, flight` выведите: `type_code`, `model`, число непустых `flight_id` (`apr_flights`). Условия отбора: `status` равно 'COMPLETED'; `scheduled_departure` больше или равно `'2025-04-01'`; `scheduled_departure` меньше `'2025-04-11'`. Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `apr_flights` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft, flight`",
    "hintEn": "two ketma-ket `LEFT JOIN` + `COUNT(f.flight_id)`.",
    "hintRu": "два ketma-ket `LEFT JOIN` + `COUNT(f.flight_id)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 246,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #11: LHR da Kamida 1 ta Samolyoti Bor Turlar (HAVING)",
    "story": "Agar `LEFT JOIN` natijasida `HAVING COUNT(a.aircraft_id) > 0` qo'shilsa, 0 bo'lgan turlar olib tashlanadi.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Faqat `aircraft_id` bo'sh bo'lmaganlar soni qiymati 0 dan katta bo'lgan guruhlarni qoldiring. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, STRING_AGG(a.registration, ', ' ORDER BY a.registration) AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model HAVING COUNT(a.aircraft_id) > 0 ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`HAVING COUNT(a.aircraft_id) > 0` qo'shing.",
    "tags": [
      "MOCK_Q5_DRILL",
      "HAVING"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, STRING_AGG(a.registration, ', ' ORDER BY a.registration) AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model HAVING COUNT(a.aircraft_id) > 0 ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Faqat `aircraft_id` bo'sh bo'lmaganlar soni qiymati 0 dan katta bo'lgan guruhlarni qoldiring. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`HAVING COUNT(a.aircraft_id) > 0` qo'shing.",
    "titleEn": "Mock Q5 Prep #11: LHR in at least 1 ta aircraft present type (HAVING)",
    "titleRu": "Mock Q5 Подготовка #11: LHR в не менее 1 ta самолёты есть тип (HAVING)",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`based_at_lhr`), alphabetical comma-separated list (`registrations`). Filter conditions: `home_base` equals 'LHR'. Group rows by `type_code`, `manufacturer`, `model`. Keep only groups where count of non-NULL `aircraft_id` is greater than 0. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_lhr` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`based_at_lhr`), список через запятую по алфавиту (`registrations`). Условия отбора: `home_base` равно 'LHR'. Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Оставьте только группы, где число непустых `aircraft_id` больше 0. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_lhr` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`HAVING COUNT(a.aircraft_id) > 0` add.",
    "hintRu": "`HAVING COUNT(a.aircraft_id) > 0` добавить.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 247,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #12: LHR Samolyotlari Registratsiya + Status Formatda",
    "story": "`STRING_AGG` ichiga murakkab matn `a.registration || ' (' || a.status || ')'` yozish mumkin!",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`reg_status_list`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration), '') AS reg_status_list FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration)`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "STRING_AGG"
    ],
    "solutions": [
      "SELECT t.type_code, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration), '') AS reg_status_list FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`reg_status_list`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration)`.",
    "titleEn": "Mock Q5 Prep #12: LHR aircraft registration + Status in format",
    "titleRu": "Mock Q5 Подготовка #12: LHR самолёты регистрация + Status в формате",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `model`, count of non-NULL `aircraft_id` (`based_at_lhr`), alphabetical comma-separated list (or '' if none) (`reg_status_list`). Filter conditions: `home_base` equals 'LHR'. Group rows by `type_code`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_lhr` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `model`, число непустых `aircraft_id` (`based_at_lhr`), список через запятую по алфавиту (или '') (`reg_status_list`). Условия отбора: `home_base` равно 'LHR'. Сгруппируйте строки по `type_code`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_lhr` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration)`.",
    "hintRu": "`STRING_AGG(a.registration || ' (' || a.status || ')', ', ' ORDER BY a.registration)`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 248,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #13: 2018-yildan Oldingi LHR Samolyotlari",
    "story": "Barcha `aircraft_type` lar uchun `'LHR'` da bazalangan va `delivery_date < DATE '2018-01-01'` bo'lgan eski samolyotlar ro'yxati.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`old_lhr_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng; `delivery_date` qiymati `'2018-01-01'` dan kichik. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `old_lhr_cnt` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS old_lhr_cnt, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.delivery_date < DATE '2018-01-01' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY old_lhr_cnt DESC, t.type_code",
    "hint": "Sana shartini ham `ON` ga joylashtiring.",
    "tags": [
      "MOCK_Q5_DRILL",
      "DATE",
      "LEFT_JOIN_ON"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS old_lhr_cnt, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' AND a.delivery_date < DATE '2018-01-01' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY old_lhr_cnt DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`old_lhr_cnt`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng; `delivery_date` qiymati `'2018-01-01'` dan kichik. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `old_lhr_cnt` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "Sana shartini ham `ON` ga joylashtiring.",
    "titleEn": "Mock Q5 Prep #13: since 2018 previous LHR aircraft",
    "titleRu": "Mock Q5 Подготовка #13: с 2018 г. предыдущий LHR самолёты",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`old_lhr_cnt`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `home_base` equals 'LHR'; `delivery_date` is less than `'2018-01-01'`. Group rows by `type_code`, `manufacturer`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `old_lhr_cnt` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`old_lhr_cnt`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `home_base` равно 'LHR'; `delivery_date` меньше `'2018-01-01'`. Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `old_lhr_cnt` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "count condition also to `ON` joylashtiring.",
    "hintRu": "посчитать условие также к `ON` joylashtiring.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 249,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Tayyorgarlik #14: Nuqta-Vergul Bilan Ajratilgan Ro'yxat ('; ')",
    "story": "Mock Q5 ning vergul o'rniga `; ` bilan ajratilgan ko'rinishi va bo'sh joyda `'NONE'` yozuvi.",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa 'NONE') (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE')`.",
    "tags": [
      "MOCK_Q5_DRILL",
      "COALESCE"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa 'NONE') (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE')`.",
    "titleEn": "Mock Q5 Prep #14: Nuqta-Vergul with list ('; ')",
    "titleRu": "Mock Q5 Подготовка #14: Nuqta-Vergul с выделить список ('; ')",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`based_at_lhr`), alphabetical comma-separated list (or 'NONE' if none) (`registrations`). Filter conditions: `home_base` equals 'LHR'. Group rows by `type_code`, `manufacturer`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_lhr` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`based_at_lhr`), список через запятую по алфавиту (или 'NONE') (`registrations`). Условия отбора: `home_base` равно 'LHR'. Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_lhr` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE')`.",
    "hintRu": "`COALESCE(STRING_AGG(a.registration, '; ' ORDER BY a.registration), 'NONE')`.",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  },
  {
    "id": 250,
    "sector": 5,
    "difficulty": "Sektor 5 • Mock Darajasi",
    "source": "Mock Q5 Prep • W5–W6 Outer Joins & STRING_AGG",
    "title": "Mock Q5 Yakuniy Boss #15: Rasmiy Mock Q5 Rehearsal ('LHR')",
    "story": "Haqiqiy Mock Q5! Barcha 9 ta `aircraft_type` (`B744` ham `0` va `''` bilan!) LHR dagi samolyotlari soni va alifbo tartibidagi vergul-ro'yxati bilan chiqishi shart!",
    "taskUz": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "expectedSql": "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lhr DESC, t.type_code",
    "hint": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`, `COUNT(a.aircraft_id)`, `COALESCE(STRING_AGG(...), '')`!",
    "tags": [
      "MOCK_Q5_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT t.type_code, t.manufacturer, t.model, COUNT(a.aircraft_id) AS based_at_lhr, COALESCE(STRING_AGG(a.registration, ', ' ORDER BY a.registration), '') AS registrations FROM aircraft_type t LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR' GROUP BY t.type_code, t.manufacturer, t.model ORDER BY based_at_lhr DESC, t.type_code"
    ],
    "task": "`aircraft_type, aircraft` jadval(lar)idan quyidagi ustunlarni chiqaring: `type_code`, `manufacturer`, `model`, `aircraft_id` bo'sh bo'lmaganlar soni (`based_at_lhr`), alifbo tartibida vergul bilan ro'yxat (yo'q bo'lsa '') (`registrations`). Shart(lar): `home_base` qiymati 'LHR' ga teng. Qatorlarni `type_code`, `manufacturer`, `model` bo'yicha guruhlang. Mos yozuvi topilmagan qatorlar ham (0 yoki bo'sh qiymat bilan) natijada saqlanishi shart. Natijani `based_at_lhr` bo'yicha kamayish, teng bo'lsa `type_code` bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft`",
    "explanation": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`, `COUNT(a.aircraft_id)`, `COALESCE(STRING_AGG(...), '')`!",
    "titleEn": "Mock Q5 final Boss #15: official Mock Q5 Rehearsal ('LHR')",
    "titleRu": "Mock Q5 итоговый Boss #15: официальный Mock Q5 Rehearsal ('LHR')",
    "taskEn": "From `aircraft_type, aircraft`, output: `type_code`, `manufacturer`, `model`, count of non-NULL `aircraft_id` (`based_at_lhr`), alphabetical comma-separated list (or '' if none) (`registrations`). Filter conditions: `home_base` equals 'LHR'. Group rows by `type_code`, `manufacturer`, `model`. Include all rows from the primary table even if no matching record exists (returning 0 or empty where missing). Sort results by `based_at_lhr` (descending), then `type_code` (ascending).\n\n📋 **Source Table(s):** `aircraft_type, aircraft`",
    "taskRu": "Из `aircraft_type, aircraft` выведите: `type_code`, `manufacturer`, `model`, число непустых `aircraft_id` (`based_at_lhr`), список через запятую по алфавиту (или '') (`registrations`). Условия отбора: `home_base` равно 'LHR'. Сгруппируйте строки по `type_code`, `manufacturer`, `model`. Сохраните все строки основной таблицы, даже если совпадений нет (возвращая 0 или пустое значение). Отсортируйте результат по `based_at_lhr` (по убыванию), затем по `type_code` (по возрастанию).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft`",
    "hintEn": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`, `COUNT(a.aircraft_id)`, `COALESCE(STRING_AGG(...), '')`!",
    "hintRu": "`LEFT JOIN aircraft a ON a.type_code = t.type_code AND a.home_base = 'LHR'`, `COUNT(a.aircraft_id)`, `COALESCE(STRING_AGG(...), '')`!",
    "difficultyEn": "Sector 5 • Medium",
    "difficultyRu": "Сектор 5 • Средний"
  }
];
  root.QUESTIONS_S5 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
